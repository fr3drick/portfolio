# Portfolio

Welcome to my personal portfolio project!
This website doubles as my resume.

## Overview

A static site built with [Astro](https://astro.build/) and tested with [Playwright](https://playwright.dev/).

- `src/data/content.js`: jobs, projects, certifications and contact details
- `src/pages/index.astro`: the page itself, including the introduction and contact text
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

GitHub Actions runs the tests on pull requests and on every push to `main`. Runs on `main` publish a summary to the `ci-results` branch, and the site footer shows it. If that summary can't be loaded, the footer shows `src/data/test-results.json` instead. To refresh that file after a local run, use `npm run test:report`.

## Deployment

### Webhook Listener Setup

The server uses [webhook](https://github.com/adnanh/webhook) to receive GitHub events, managed with `pm2`. It only redeploys for pushes to `main` that carry a valid GitHub signature.

1. Generate a secret with `openssl rand -hex 32`. Don't commit it.
2. In the GitHub webhook settings, paste it into **Secret** and set **Content type** to `application/json`.
3. Start the listener with the same secret:

```bash
export PORTFOLIO_WEBHOOK_SECRET='your-secret'
pm2 delete portfolio-webhook
pm2 start webhook --name "portfolio-webhook" -- -hooks $HOME/portfolio/hooks.json -template -port 9000 -hotreload -verbose
pm2 save
```

`-template` is required, because `hooks.json` reads the secret from the environment. The server must accept inbound traffic on port `9000`.

### Moving a server from the old version

Do this once, by hand, after the redesign is merged:

1. Check that `node -v` is 22.23.4 or later.
2. In `$HOME/portfolio`, run `git status`. If only the mode of `scripts/redeploy-portfolio.sh` has changed, run `git checkout scripts/redeploy-portfolio.sh`.
3. Run `git pull origin main`, then `scripts/redeploy-portfolio.sh`.
4. Restart the webhook listener as shown above. Until then, the old listener keeps accepting unsigned requests.

### Redeploy Script

`scripts/redeploy-portfolio.sh` pulls `main`, installs dependencies with `npm ci`, builds the site and restarts the `portfolio` process, which serves `build/` on port `3000`. It stops at the first error, leaving the running process in place.
