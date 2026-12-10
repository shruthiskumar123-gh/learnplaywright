# Learn Playwright

Playwright end-to-end test suite for learning browser automation against the OrangeHRM demo application.

## Prerequisites

- Node.js LTS
- npm

## Setup

Install project dependencies:

```powershell
npm ci
npx playwright install
```

On Windows, install the required system dependencies with:

```powershell
npx playwright install --with-deps
```

## Run tests

Run the complete test suite:

```powershell
npx playwright test
```

Run tests in a single browser:

```powershell
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run one test file:

```powershell
npx playwright test tests/login/login.spec.js
npx playwright test tests/jobCategory/jobCategory.spec.js --project=chromium
```

Run tests interactively:

```powershell
npx playwright test --ui
npx playwright test --headed
```

Open the latest HTML report:

```powershell
npx playwright show-report
```

## Test coverage

The suite is organized under `tests/` and includes examples for:

- Login and authentication scenarios
- Employee management
- User management
- Leave requests
- Claim requests
- Job titles
- Recruitment vacancies
- Buzz newsfeed posts
- OrangeHRM job category creation using JSON test data
- Playwright documentation navigation

Shared test data is stored in `testdata/`. The project uses the demo credentials for the OrangeHRM open-source application.

## Project structure

```text
.github/workflows/  GitHub Actions CI workflow
testdata/           Shared JSON test data
tests/              Playwright test specifications
playwright.config.js Browser projects and test configuration
package.json        npm dependencies and project metadata
```

## Configuration

`playwright.config.js` discovers tests from `tests/` and runs Chromium, Firefox, and WebKit projects. It also enables traces on the first retry and generates an HTML report.

- Local retries: 3
- CI retries: 2
- CI workers: 1
- HTML output: `playwright-report/`

## Continuous integration

The GitHub Actions workflow installs Node.js and browser dependencies, runs the test suite, and uploads the Playwright HTML report as an artifact.
