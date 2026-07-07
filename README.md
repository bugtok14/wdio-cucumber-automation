# WebdriverIO + Cucumber Test Suite (Assignment)

## Assignment Deliverables

### 1. How to install and run the suite
1. **Prerequisites**: Node.js v18+ and `npm`.
2. **Install**: Run `npm install` in the project root.
3. **Run UI Tests**: Run `npm run test:ui` (executes all UI scenarios mapped in the `wdio.test.suites.json` file).
4. **Run specific tags**: Run `npm run test:tags:smoke` to run only happy-path tests, or `npm run test:tags:ui` for all UI tests.

### 2. Which tools were chosen and why
- **WebdriverIO (v9)**: Chosen for its seamless integration with the JavaScript ecosystem, modern headless Chrome support, and out-of-the-box Cucumber plugin.
- **Cucumber (BDD)**: Allows writing tests in plain English Gherkin syntax. This makes tests highly readable for stakeholders and separates test logic from test execution.
- **JSON-based Locator Map**: Instead of traditional Page Object Models, this suite uses centralized JSON dictionary mapping (`src/maps/`) combined with a dynamic locator resolver. This allows complete reusability of step definitions without constantly writing new JavaScript for new elements.

### 3. What was tested at the UI layer vs. the API layer (and why)
- **UI Layer**: Tested the critical end-to-end user journeys (Happy Path: Login -> Cart -> Checkout) and important UI-specific validation failures (Unhappy Path: Locked out authentication, and missing form validation at checkout).
- **Reasoning**: UI tests are inherently slow and more brittle than API tests. Therefore, the UI layer is reserved only for critical flows that a human user would actually see and experience. All heavy CRUD operations (Create, Read, Update, Delete) are pushed to the API layer for speed and stability.

### 4. What would be added or changed with more time
- **Cross-browser execution**: Extend the configuration to run in parallel against Firefox and Safari.
- **Visual Regression Testing**: Add a tool like Percy or WebdriverIO Visual Service to catch CSS/Layout regressions.
- **CI/CD Integration**: Add a GitHub Actions workflow to run the suite automatically on every Pull Request.
- **Data seeding**: Integrate an API to setup and tear down user states before/after tests dynamically instead of relying on hardcoded SwagLabs accounts.

### 5. Where AI tooling was used, accepted, and corrected
- **Used**: Used Claude/Gemini to quickly refactor generic WDIO templates into a modular, mapped-locator framework.
- **Accepted**: Accepted the suggested BDD framework structure, the step-definition abstraction pattern, and the idea of splitting tests into distinct feature files (`authentication_and_login.feature`, etc.).
- **Corrected**: Had to explicitly intervene and debug Chrome's native UI pop-ups (the "Save Password" bubble) which was intercepting WebdriverIO clicks. AI initially suggested testing different locators, but human debugging revealed the need for `--guest` and `--disable-save-password-bubble` Chrome arguments in the `wdio.conf.ts` file to prevent the browser overlay from eating clicks.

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

### Run UI Tests (2 minutes)

```bash
npm run test:ui
```