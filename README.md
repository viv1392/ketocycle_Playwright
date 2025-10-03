# KetoCycle Playwright tests

[![CI](https://github.com/viv1392/ketocycle_Playwright/actions/workflows/playwright-ci.yml/badge.svg)](https://github.com/viv1392/ketocycle_Playwright/actions/workflows/playwright-ci.yml)

This repository contains Playwright end-to-end tests for KetoCycle.

## Running tests locally

Install dependencies:

```powershell
npm ci
npx playwright install
```

Run tests:

```powershell
npm test
```

Run tests and generate Allure report:

```powershell
npm run test:ci
npm run allure:generate
npm run allure:open
```

## CI (GitHub Actions)

A GitHub Actions workflow is configured at `.github/workflows/playwright-ci.yml`.
It runs on `push` and `pull_request` to `main`, runs tests across Chromium/Firefox/WebKit, and uploads `playwright-report`, `allure-results` and the generated `allure-report` as build artifacts.

To reproduce the CI locally, run:

```powershell
npm ci; npx playwright install --with-deps; npm run test:ci; npm run allure:generate
```

Viewing artifacts: open the workflow run in GitHub Actions and download the `playwright-report` or `allure-report` artifact to view the HTML report locally.

Replace the CI badge URL above with your repository owner/name to show build status.
