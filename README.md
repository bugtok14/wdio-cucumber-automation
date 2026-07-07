# wdio-cucumber-framework-NodeJS

Template project to run WebdriverIO tests with [Cucumber](https://cucumber.io/) and brings **true** [BDD](http://en.wikipedia.org/wiki/Behavior-driven_development) to JavaScript. Instead of writing complicated test code that only developers can understand, Cucumber maps an ordinary language to code and allows to start with the test process in the early stages of your product development.

## Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Quick Start](#quick-start)
4. [Project Structure](#project-structure)
5. [Architecture](#architecture)
6. [Configuration](#configuration)
7. [Running Tests](#running-tests)
8. [Element Locators](#element-locators)
9. [Step Definitions](#step-definitions)
10. [Hooks & Lifecycle](#hooks--lifecycle)
11. [Unit Testing](#unit-testing)
12. [Troubleshooting](#troubleshooting)
13. [Advanced](#advanced)
14. [Contributing](#contributing)
15. [License](#license)

---

## Overview

- Super simple setup
- Full integration with [WebdriverIO](http://webdriver.io/)
- Easy integration with cloud services
- Integration of WebdriverIO's Multiremote functionality
- Easy to run tests in parallel

---

## Prerequisites

### System Requirements
- Node.js v18.20.2 or higher (v22.12.0 is fully supported)
- NPM v9+
- Git v2.3+
- OS: macOS, Linux, or Windows (WSL2 recommended)

### Local Browser Setup
- Chrome, Firefox, or Safari installed locally
- WebdriverIO v9 manages browser drivers automatically for local execution

### Development Tools
- Code editor (VS Code recommended)
- ESLint + TypeScript support
- Git for version control

### Installation Steps
1. Clone repo
2. Install Node.js v18.20.2
3. Run `npm install`
4. Verify with `npm run test:lint`

### Verification
```bash
npm install
npm run test:lint
npm run test:unit
```

---

## Quick Start

### Initial Setup (5 minutes)

```bash
# 1. Clone repository
git clone https://github.com/bugtok14/wdio-cucumber-framework-NodeJS.git
cd wdio-cucumber-framework-NodeJS

# 2. Install Node.js v18.20.2 (if not installed)
nvm install v18.20.2
nvm use v18.20.2

# 3. Install dependencies
npm install
```

### Verify Unit Tests (1 minute)

```bash
npm run test:unit
```

### Configure Local Execution

WebdriverIO manages browser drivers automatically for local execution using `@wdio/local-runner`. 
Ensure your `wdio.conf.ts` has the `browserName` configured to your installed browser (e.g., `chrome`, `firefox`).

Example configuration snippet in `wdio.conf.ts`:
```typescript
export const config = {
    // ...
    runner: 'local',
    capabilities: [{
        maxInstances: 1,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        // 'goog:chromeOptions': {
        //     args: ['--headless', '--disable-gpu'] // Optional: Run headlessly
        // }
    }],
    // ...
}
```

### Run First Test (2 minutes)

```bash
npm run test:features
```

---

## Project Structure

*This section will be expanded in the future. For now, key directories include:*
- `/src/features/`: Contains Gherkin feature files.
- `/src/step-definitions/`: Contains Cucumber step definitions.

---

## Architecture

*This section will be expanded in the future to detail the framework architecture.*

---

## Configuration

To configure your tests, checkout the `wdio.conf.ts` file in your test directory. It comes with a bunch of documented options you can choose from.

### Environment-specific configurations

You can setup multiple configs for specific environments. Let's say you want to have a different `baseUrl` for your local and pre-deploy tests. Use the `wdio.conf.ts` to set all general configs (like mochaOpts) that don't change. They act as default values. For each different environment you can create a new config with the following name scheme:

```txt
wdio.<ENVIRONMENT>.conf.ts
```

Now you can create a specific config for your pre-deploy tests:

**wdio.STAGING.conf.ts**
```typescript
import { config as baseConfig } from './wdio.conf.js';

export const config = {
    ...baseConfig,
    baseUrl: 'http://staging.example.com'
};
```

Your environment-specific config file will get merged into the default config file and overwrites the values you set.
To run a test in a specific environment just add the desired configuration file as the first parameter:

```bash
npx wdio wdio.STAGING.conf.ts
```

---

## Running Tests

Start the local web server:

```bash
npm run test
```

To run your tests just call the [WDIO runner](http://webdriver.io/guide/testrunner/gettingstarted.html):

```bash
npm run wdio
```

*please note* The WDIO runner uses the configuration file `wdio.conf.ts` by default.

### Running single feature
Sometimes it's useful to only execute a single feature file, to do so use the following command:

```bash
npx wdio wdio.conf.ts --spec ./src/features/select.feature
```

### Using tags

If you want to run only specific tests you can mark your features with tags. These tags will be placed before each feature like so:

```gherkin
@Tag
Feature: ...
```

To run only the tests with specific tag(s) use the `--cucumberOpts.tagExpression=` parameter like so:

```bash
npx wdio wdio.conf.ts --cucumberOpts.tagExpression='@Tag or @AnotherTag'
```

For more tag options please see the [Cucumber.js documentation](https://docs.cucumber.io/tag-expressions/)

### Pending test

If you have failing or unimplemented tests you can mark them as "Pending" so they will get skipped.

```gherkin
// skip whole feature file
@Pending
Feature: ...

// only skip a single scenario
@Pending
Scenario: ...
```

---

## Element Locators

*This section will be expanded to detail common WebdriverIO selector strategies used in this project.*

---

## Step Definitions

Tests are written in [Gherkin syntax](https://cucumber.io/docs/gherkin/)
that means that you write down what's supposed to happen in a real language. All test files are located in
`./src/features/*` and have the file ending `.feature`. You will already find some test files in that
directory. They should demonstrate, how tests could look like. Just create a new file and write your first
test.

**myFirstTest.feature**
```gherkin
Feature:
    In order to keep my product stable
    As a developer or product manager
    I want to make sure that everything works as expected

Scenario: Check title of website after search
    Given I open the url "http://google.com"
    When I set "WebdriverIO" to the inputfield "#lst-ib"
    And I press "Enter"
    Then I expect that the title is "WebdriverIO - Google Search"

Scenario: Another test
    Given ...
```

This test opens the browser and navigates them to google.com to check if the title contains the search
query after doing a search. As you can see, it is pretty simple and understandable for everyone.

### Adding new steps and snippets

The predefined snippets allow you to do a lot of common things but you might need extra snippets which
are better aligned with your aims. To do so you will find all step definitions in `./src/step-definitions`. They
are separated in `given`, `when` and `then`.

You define your snippet using regular expressions. This is pretty powerful as it allows you to create complex
sentences with multiple options. Everything that's within `"([^"]*)?"` gets captured and appended to the
callback. The last argument is always a callback function that you need to call when your step is done.
You can access the browser and your WebdriverIO instance with `browser`.

To assert values this boilerplate project uses WebdriverIOs embedded assertion library called [expect-webdriverio](https://www.npmjs.com/package/expect-webdriverio).

---

## Hooks & Lifecycle

*This section will be expanded to detail WebdriverIO and Cucumber lifecycle hooks (e.g., `beforeSession`, `beforeScenario`, etc.).*

---

## Unit Testing

*This section will be expanded to detail how to run unit tests with Jest.*

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `node: command not found` | Install Node.js v18.20.2 from https://nodejs.org or use NVM |
| `npm install` fails | Clear cache: `npm cache clean --force` then retry |
| Module not found errors | Run `rm -rf node_modules package-lock.json` then `npm install` |
| TypeScript errors | Verify `tsconfig.json` exists; run `npx tsc --noEmit` |
| ESLint failures | Run `npm run test:lint -- --fix` for auto-fix |
| Port already in use | Change port in `wdio.conf.ts` or kill existing process |
| Permission denied on scripts | Run `chmod +x *.sh` if needed; use `npm run` prefix |

---

## Advanced

### Comments

You can add additional descriptive comments in your feature files.

```gherkin
###
  This is a
  block comment
###
Feature: As a bystander
    I can watch bottles falling from a wall
    So that I can be mildly amused

# This is a single line comment
Scenario: check if username is present
    Given I login as "roboter" with password "test123"
    Then the username "roboter" should be present in the header
```

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## License

Please see the [LICENSE](./LICENSE) file for more details.