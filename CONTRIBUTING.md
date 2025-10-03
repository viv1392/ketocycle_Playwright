# Contributing

Thanks for contributing! This document explains how to run tests locally and how CI is configured.

## Local development

1. Install dependencies

```powershell
npm ci
npx playwright install
```

2. Run tests

```powershell
npm test
```

3. Run tests in CI mode (list reporter) and generate Allure results

```powershell
npm run test:ci
npm run allure:generate
```

4. Open Allure report locally

```powershell
npm run allure:open
```

## CI details

- Workflow: `.github/workflows/playwright-ci.yml`
- Triggers: `push` and `pull_request` to `main`
- Matrix: `chromium`, `firefox`, `webkit`
- Artifacts produced:
  - `playwright-report` (HTML report produced by Playwright)
  - `allure-results` (raw Allure JSON & attachments)
  - `allure-report` (generated HTML Allure report)

To reproduce a failing CI run locally, download the `allure-results` artifact from the GitHub Actions run and place it into the repository root `allure-results` directory, then run:

```powershell
npm run allure:generate
npm run allure:open
```

## Publishing the report

On successful runs to `main`, the CI will automatically publish the aggregated Allure HTML report to GitHub Pages at:

```
https://viv1392.github.io/ketocycle_Playwright/
```

(Allow a minute for GitHub Pages to update after deployment.)

## Best practices

- Keep tests deterministic and avoid hard-coded waits; use Playwright's built-in waiting and `expect` assertions.
- Attach screenshots and console logs on failure.
- Mark long-running end-to-end tests with `@e2e` tag or place them in a separate folder if needed.

***
If you'd like, I can also add a GitHub Pages status badge to the README pointing at the deployed Allure report.
