# WebdriverIO + Cucumber Test Suite (Assignment)

## Assignment Deliverables

### 1. How to install and run the suite
1. **Prerequisites**: Node.js v18+ and `npm`.
2. **Install**: Run `npm install` in the project root.
3. **Run UI Tests**: Run `npm run test:ui` (executes all UI scenarios).
4. **Run API Tests**: Run `npm run test:api` (executes all API scenarios).
5. **Run by Tag**: Run `npm run test:tags:smoke` to run only happy-path/smoke tests.
6. **Run a Single Feature File**: Run `node e2e.js --spec ./<path_to_feature_file>` (using custom helper script) to execute a specific test file.

### 2. Which tools were chosen and why
- **WebdriverIO (v9)**: Chosen for its seamless integration with the JavaScript ecosystem, modern headless Chrome support, and out-of-the-box Cucumber plugin.
- **Cucumber (BDD)**: Allows writing tests in plain English Gherkin syntax. This makes tests highly readable for stakeholders and separates test logic from test execution.
- **Axios**: Chosen as a lightweight, promise-based HTTP client for the API testing layer.
- **JSON-based Locator & Payload Maps**: Instead of traditional Page Object Models, this suite uses centralized JSON dictionary mapping (`src/maps/`) and API payload templates (`src/utilities/services/templates/`). This allows complete reusability of step definitions without constantly writing new JavaScript.

### 3. What was tested at the UI layer vs. the API layer (and why)
- **UI Layer**: Tested the critical end-to-end user journeys (Happy Path: Login -> Cart -> Checkout) and important UI-specific validation failures (Unhappy Path: Locked out authentication, and missing form validation at checkout).
- **API Layer**: Tested the full backend CRUD lifecycle of the `Restful-Booker` application (Authentication, Create Booking, Get Booking, Update Booking, and Delete Booking).
- **Reasoning**: UI tests are inherently slow and more brittle than API tests. Therefore, the UI layer is reserved only for critical flows that a human user would actually see and experience. All heavy logic, state setup, and data validation are pushed to the API layer for maximum speed and stability.

### 4. What would be added or changed with more time
- **Cross-browser execution**: Extend the configuration to run in parallel against Firefox and Safari.
- **Visual Regression Testing**: Add a tool like Percy or WebdriverIO Visual Service to catch CSS/Layout regressions.
- **CI/CD Integration**: Add a GitHub Actions workflow to run the suite automatically on every Pull Request.
- **Dynamic Data Generation**: Integrate libraries like `faker.js` to randomly generate unique payloads per API test instead of relying on static JSON files.

### 5. Where AI tooling was used, accepted, and corrected
- **Used**: Used Claude/Gemini to quickly refactor generic WDIO templates into a modular, mapped-locator framework, and to structure the API testing service layer.
- **Accepted**: Accepted the BDD framework structure, the shared state pattern (`sharedState.ts`), and the separation of step definitions (`given.ts`, `when.ts`, `then.ts`).
- **Corrected**: 
  - **Browser Pop-ups**: Had to explicitly intervene and debug Chrome's native UI pop-ups (the "Save Password" bubble) which was intercepting WebdriverIO clicks. AI initially suggested testing different locators, but human debugging revealed the need for `--headless`, `--guest`, and `--disable-save-password-bubble` Chrome arguments in the `wdio.conf.ts` file to prevent the browser overlay from eating clicks.
  - **API Architecture**: AI initially placed raw API request logic into a generic `api.ts` step definition file. This was corrected by abstracting the API calls into a dedicated service layer (`RestfulBookerService`) and strictly categorizing the Cucumber steps into standard `given.ts`, `when.ts`, and `then.ts` files to maintain clean BDD separation of concerns.

### 6. Security Considerations (Assessment Note)
**Note on Credentials:** For the purpose of this assessment and to provide a seamless "clone-and-run" experience for the reviewer, the `admin`/`password123` credentials for Restful-Booker have been committed in the `.env.json` file. 

**In a real-world enterprise production environment, this is strictly avoided. Instead, I would:**
1. Keep all sensitive data out of the repository using `.gitignore`.
2. Pass credentials dynamically at runtime via a CI/CD Secrets Manager (e.g., GitHub Actions Secrets).
3. Alternatively, encrypt the `.env.json` file using an algorithm like `AES-256` via `crypto-js`, committing only the ciphertexts to the repo, and injecting a single master decryption key via the CI/CD pipeline at runtime.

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

---

## Quick Start & Execution Guide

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

### How to Run Tests

#### 1. Run Test Suites
You can run pre-configured suites defined in `wdio.test.suites.json`.
```bash
# Run all UI tests
npm run test:ui

# Run all API tests
npm run test:api
```

#### 2. Run a Single Feature File (Using e2e.js Helper)
You can use the custom `e2e.js` helper script to easily target and execute a single specific feature file.
```bash
node e2e.js --spec ./src/features/api/02_create_booking.feature
```

#### 3. Run by Cucumber Tags
If you have tagged specific scenarios (e.g. `@smoke`, `@ui`), you can run them directly by passing the tag expression:
```bash
# Using the pre-configured npm script
npm run test:tags:smoke

# Or manually running through WDIO CLI
npx wdio run wdio.conf.ts --cucumberOpts.tagExpression="@smoke"
```

#### 4. Run by WDIO Suite Tags
If you have defined specific suites inside `wdio.conf.ts` or `wdio.test.suites.json`, you can invoke them via:
```bash
npx wdio run wdio.conf.ts --suite ui
npx wdio run wdio.conf.ts --suite api
```