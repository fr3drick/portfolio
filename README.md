# Portfolio

Welcome to my personal portfolio project!
This website doubles as my resume.

## Overview

A static site built with [Astro](https://astro.build/) and tested with [Playwright](https://playwright.dev/).

- `src/pages/index.astro`: the landing page at `/`, with a short introduction and contact links
- `src/pages/qa.astro`: the QA page at `/qa`, including the introduction and contact text
- `src/pages/devops.astro`: the DevOps page at `/devops`
- `src/data/content.js`: contact details, and the QA page's jobs, projects and certifications
- `src/data/devops.js`: the DevOps page's jobs, projects, skills, certifications and education
- `src/styles/global.css`: all styling
- `tests/`: navigation, layout, accessibility and page weight tests

## Getting Started

You need [Node.js](https://nodejs.org/) 22.23.4 or later.

```bash
npm install
npm run dev
```

To build the site into `build/` and serve the result:

```bash
npm run build
npm run preview
```

Set `SITE_URL` (for example `https://example.com`) when building, so that shared links show a preview image.

## Tests

```bash
npx playwright install chromium
npm test
```

Stop any running preview first with `npx astro preview stop`, because Astro allows only one per project.

GitHub Actions runs the tests on pull requests into `main` and on every push to `main`. Pushes to other branches don't start a run. Runs on `main` publish a summary to the `ci-results` branch, and the site footer shows it. If that summary can't be loaded, the footer shows `src/data/test-results.json` instead. To refresh that file after a local run, use `npm run test:report`.

## Deployment

### Webhook Listener Setup

The server uses [webhook](https://github.com/adnanh/webhook) to receive GitHub events, managed with `pm2`. It only redeploys for pushes to `main` that carry a valid GitHub signature. The listener accepts local connections only, and Apache passes requests to it over HTTPS.

1. Generate a secret with `openssl rand -hex 32`. Don't commit it.
2. In the site's HTTPS virtual host, add this line above the `ProxyPass /` line, because Apache uses the first match:

   ```apache
   ProxyPass /hooks/redeploy-portfolio http://127.0.0.1:9000/hooks/redeploy-portfolio
   ```

   Then run `sudo apache2ctl configtest && sudo systemctl reload apache2`.
3. In the GitHub webhook settings:
   - Set **Payload URL** to `https://efeirubor.name.ng/hooks/redeploy-portfolio`.
   - Set **Content type** to `application/json`.
   - Paste the secret into **Secret**.
   - Keep **SSL verification** enabled.
4. Start the listener with the same secret:

```bash
export PORTFOLIO_WEBHOOK_SECRET='your-secret'
export SITE_URL='https://efeirubor.name.ng'
pm2 delete portfolio-webhook
pm2 start webhook --name "portfolio-webhook" -- -hooks $HOME/portfolio/hooks.json -template -ip 127.0.0.1 -port 9000 -hotreload -verbose
pm2 save
```

- `-template` is required, because `hooks.json` reads the secret from the environment.
- `-ip 127.0.0.1` keeps the listener off the public internet. Don't open port `9000` in the firewall.
- `SITE_URL` is passed on to the redeploy script. Without it, shared links lose their preview image.

### Redeploy Script

`scripts/redeploy-portfolio.sh` pulls `main`, installs dependencies with `npm ci`, builds the site and restarts the `portfolio` process, which serves `build/` on port `3000`. It stops at the first error, leaving the running process in place.
