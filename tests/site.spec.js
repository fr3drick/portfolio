import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const resumes = ['/qa', '/devops'];
const pages = ['/', ...resumes];
const liveResults = '**/ci-results/test-results.json';

// Tests must not depend on GitHub being reachable.
test.beforeEach(async ({ page }) => {
  await page.route(liveResults, (route) => route.fulfill({ status: 404 }));
});

test.describe('Content and navigation', () => {
  for (const path of resumes) {
    test(`every menu link on ${path} leads to a visible section`, async ({ page }) => {
      await page.goto(path);
      const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
      const count = await links.count();
      expect(count).toBeGreaterThan(0);

      for (let i = 0; i < count; i++) {
        await links.nth(i).click();
        const { hash, pathname } = new URL(page.url());
        expect(pathname).toBe(path);
        await expect(page.locator(hash)).toBeInViewport();
      }
    });
  }

  for (const path of resumes) {
    test(`the contact button on ${path} opens an email to Fredrick`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('link', { name: 'Email me about a role' })).toHaveAttribute(
        'href',
        /^mailto:fredrickirubor@gmail\.com\?subject=.+/,
      );
    });
  }

  for (const path of resumes) {
    test(`project, certificate and test run links on ${path} open in a new tab`, async ({ page }) => {
      await page.goto(path);
      const links = page.locator('#projects a, #certifications a, .results a');
      expect(await links.count()).toBeGreaterThan(0);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener');
        await expect(link).toHaveAccessibleName(/, opens in a new tab$/);
      }
    });
  }

  test('the landing page links to email, LinkedIn and GitHub', async ({ page }) => {
    await page.goto('/');
    const main = page.getByRole('main');
    await expect(main.locator('a[href="mailto:fredrickirubor@gmail.com"]')).toBeVisible();
    await expect(main.locator('a[href^="https://linkedin.com/in/"]')).toBeVisible();
    await expect(main.locator('a[href^="https://github.com/"]')).toBeVisible();
  });

  test('every page has its own title and colour', async ({ page }) => {
    const seen = [];
    for (const path of pages) {
      await page.goto(path);
      const colour = await page.locator('.hero').evaluate((hero) => getComputedStyle(hero).backgroundColor);
      seen.push({ title: await page.title(), colour });
    }
    expect(new Set(seen.map(({ title }) => title)).size).toBe(pages.length);
    expect(new Set(seen.map(({ colour }) => colour)).size).toBe(pages.length);
  });


  test('unknown addresses show the not found page', async ({ page }) => {
    const response = await page.goto('/no-such-page');
    expect(response.status()).toBe(404);
    await expect(page.getByRole('link', { name: 'Go to the home page' })).toBeVisible();
  });
});

test.describe('Layout', () => {
  test('regression bars are drawn to scale', async ({ page }) => {
    await page.goto('/qa');
    const widths = await page
      .locator('.bar')
      .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
    const minutes = [1080, 45, 2880, 30];
    expect(widths).toHaveLength(minutes.length);
    widths.forEach((width, i) => {
      expect(Math.abs(width / widths[2] - minutes[i] / 2880)).toBeLessThan(0.002);
    });
  });

  test('the pipeline bars on the DevOps page are drawn to scale', async ({ page }) => {
    await page.goto('/devops');
    const [before, after] = await page
      .locator('.bar')
      .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
    expect(Math.abs(after / before - 45 / 1080)).toBeLessThan(0.002);
  });

  for (const path of resumes) {
    test(`sections on ${path} have clear space between them`, async ({ page }) => {
      await page.goto(path);
      const gaps = await page.locator('main > *').evaluateAll((blocks) =>
        blocks
          .slice(1)
          .map((block, i) => block.getBoundingClientRect().top - blocks[i].getBoundingClientRect().bottom),
      );
      expect(gaps.length).toBeGreaterThan(0);
      for (const gap of gaps) expect(gap).toBeGreaterThanOrEqual(60);
    });
  }

  for (const path of pages) {
    for (const width of [320, 768, 1440]) {
      test(`nothing on ${path} overflows at ${width}px wide`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBe(0);
      });
    }
  }
});

test.describe('Accessibility', () => {
  for (const path of [...pages, '/no-such-page']) {
    test(`no WCAG A or AA violations found on ${path}`, async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations).toEqual([]);
    });
  }

  test('keyboard users can skip to the content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });
});

test.describe('Performance', () => {
  for (const path of pages) {
    test(`${path} loads in under 200 KB`, async ({ page }) => {
      let bytes = 0;
      page.on('response', async (response) => {
        if (response.url().startsWith('http://localhost')) {
          bytes += (await response.body().catch(() => Buffer.alloc(0))).length;
        }
      });
      await page.goto(path, { waitUntil: 'networkidle' });
      expect(bytes).toBeGreaterThan(0);
      expect(bytes).toBeLessThan(200 * 1024);
    });
  }
});

test.describe('Published test results', () => {
  test('newer results from CI replace the built-in ones', async ({ page }) => {
    await page.unroute(liveResults);
    await page.route(liveResults, (route) =>
      route.fulfill({
        json: {
          finishedAt: '2030-01-02T10:00:00Z',
          runUrl: 'https://github.com/fr3drick/portfolio/actions/runs/1',
          groups: [
            { name: 'Layout', passed: 3, failed: 0 },
            { name: 'Accessibility', passed: 1, failed: 2 },
          ],
        },
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
    await page.goto('/qa');
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText('2 January 2030');
    await expect(footer).toContainText('3 passed');
    await expect(footer).toContainText('2 failed');
    await expect(footer.getByRole('link', { name: 'See the full run, opens in a new tab' })).toBeVisible();
  });
});
