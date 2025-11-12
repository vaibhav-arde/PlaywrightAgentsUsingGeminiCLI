# Playwright Test Automation Framework Documentation

This document provides a comprehensive overview of the Playwright test automation framework used in this project. 

This document defines the structure, conventions, and expectations for generating **Playwright automation tests** using  **TypeScript** .

It ensures that the generated tests are consistent, modular, maintainable, and adhere to the **Page Object Model (POM)** pattern.

The LLM should use this file as a **planning guide** before generating code, ensuring that all output aligns with this architecture.

## Table of Contents

- [Folder Structure](#folder-structure)
- [Page Object Model (POM)](#page-object-model-pom)
- [Fixtures](#fixtures)
- [Test Data Management](#test-data-management)
- [Writing Tests](#writing-tests)
- [Running Tests](#running-tests)
- [Reporting](#reporting)
- [Helpers and Utilities](#helpers-and-utilities)
- [Continuous Integration (CI)](#continuous-integration-ci)
- [Coding Conventions](#coding-conventions)

## Folder Structure

The `apps/web-client-e2e` directory contains all the files related to the Playwright test automation framework.

```
apps/web-client-e2e/
├───selectors/
│   ├───components/
│   └───pages/
├───src/
│   ├───basetest.ts
│   ├───tests/
│   ├───test-data/
│   ├───helper.ts
│   ├───db-helper.ts
│   └───...
├───playwright.config.ts
└───...
```

- **`selectors/`**: This directory contains the Page Object Model (POM) files.
  - **`components/`**: This directory contains reusable page components that are used across multiple pages (e.g., `button.component.ts`, `new-grid.component.ts`).
  - **`pages/`**: This directory contains the page objects for each page in the application, organized by module (e.g., `controlled-documents`, `user-learning`).
- **`src/`**: This directory contains the test scripts and helper files.
  - **`basetest.ts`**: This file extends the base Playwright `test` object with custom fixtures for page objects and test data. It also extends `expect` with custom matchers.
  - **`tests/`**: This directory contains the test scripts, organized by module and sub-module (e.g., `controlled-document/new-document-initiation/e2e`).
  - **`test-data/`**: This directory contains files related to test data management.
  - **`helper.ts`**: This file contains reusable helper functions used across the framework.
  - **`db-helper.ts`**: This file contains helper functions for interacting with the database.
- **`playwright.config.ts`**: This file contains the Playwright configuration for the project, including reporters, projects, and web server settings.

## Page Object Model (POM)

The framework uses the Page Object Model (POM) pattern to create a separation between the test logic and the page-specific code.

- **Page Objects**: Each page in the application has a corresponding page object in the `selectors/pages/` directory. Page objects encapsulate the selectors and methods for interacting with the page.
- **Page Components**: Reusable components that are shared across multiple pages (e.g., headers, footers, grids) are defined in the `selectors/components/` directory.
- **Base Page**: A `BasePage` class (defined in `selectors/pages/common/base.page.ts`) is used to define common functionality that is shared across all page objects.

### Example of a Page Object

```typescript
// selectors/pages/controlled-documents/admin-settings/departments.page.ts

import { BasePage } from '@celito.clients.e2e/selectors/pages/common/base.page';
// ...

export class ControlledDepartmentsPage extends BasePage {
  async navigateTo(method: NavigationMethod = NavigationMethod.API, screenshot = false) {
    // ...
  }

  async createNewDepartmentWithActiveStatus(screenshot = false) {
    // ...
  }

  // ...
}
```

## Fixtures

The framework uses custom fixtures to provide page objects and test data to the tests. This is a powerful feature of Playwright that helps to reduce boilerplate code in the tests.

- **`basetest.ts`**: This file is the central point for fixtures. It extends the base Playwright `test` object with custom fixtures for all page objects and test data classes.
- **`selectors/pages/page.fixture.ts`**: This file defines the fixtures for the page objects. Each page object has a corresponding fixture that initializes it.
- **`src/test-data/test-data.fixture.ts`**: This file defines the fixtures for the test data classes.

### Example of using fixtures in a test

```typescript
// src/tests/controlled-document/functional/admin-settings/department/tc-19604.spec.ts

import { test } from '@celito.clients.e2e/src/basetest';
// ...

test(
  '[19604] Verify the Rendering Department section under admin settings',
  { tag: ['@ControlledDocs', '@Functional'] },

  async ({ loginPage, controlledDocumentAdminSettingsPage }) => {
    // ...
  }
);
```

In the example above, the `loginPage` and `controlledDocumentAdminSettingsPage` fixtures are automatically injected into the test function, providing ready-to-use instances of the corresponding page objects.

### Custom `expect` Matcher

The framework also extends Playwright's `expect` with custom matchers. For example, `toBeCRUDEditable` is a custom matcher defined in `src/basetest.ts` to check if a form field is editable.

## Test Data Management

The framework has a structured approach to managing test data.

- **`src/test-data/`**: This directory contains files for generating and managing test data, organized by module.
- **`test-data.fixture.ts`**: This file defines fixtures for test data classes, making them available in tests.
- **Test Data Classes**: Classes like `ControlledDocsFormTestData` and `CourseTestData` are responsible for providing test data for specific modules. They can provide default data and allow overriding specific fields for different test scenarios.

## Writing Tests

Tests are written in TypeScript and follow the structure provided by Playwright.

- **Test Files**: Test files are located in the `src/tests/` directory and have the `.spec.ts` extension.
- **`test` function**: Each test is defined using the `test` function imported from `src/basetest.ts`.
- **`step` function**: The `step` function is used to divide tests into logical blocks, which improves readability and provides better reporting.
- **Fixtures**: Fixtures are used to access page objects and test data within the tests.
- **Assertions**: Playwright's `expect` function, along with custom matchers, is used for assertions.

### Example of a Test

The test file `src/tests/controlled-document/new-document-initiation/e2e/tc-21927.spec.ts` is a good example of how to write a test in this framework. It demonstrates the use of fixtures, page objects, test data, and the `step` function.

## Running Tests

Tests are organized into "projects" in the `playwright.config.ts` file. This allows for running specific sets of tests.

### Running a specific project

```bash
npx playwright test --project="run-tests"
```

### Running all tests

```bash
npx playwright test
```

The following projects are defined in `playwright.config.ts`:

- `onboard-users`
- `storage-state`
- `user-learning-permissions`
- `run-tests`
- `cd-admin-settings`
- `workflow-builder`

## Reporting

The `playwright.config.ts` file is configured with multiple reporters to generate different types of test reports.

- **`line`**: Default reporter, prints a single line for each test.
- **`junit`**: Generates a `results.xml` file, which can be used by CI/CD systems.
- **`html`**: Generates a detailed HTML report with screenshots, traces, and videos.

## Helpers and Utilities

The framework includes helper files with reusable functions.

- **`src/helper.ts`**: Contains various utility functions, such as `getAccessToken`, `getFormattedDate`, and functions for interacting with workflows.
- **`src/db-helper.ts`**: Contains functions for database interactions, which can be used for test setup, teardown, and verification.

## Coding Conventions

- **Use Page Objects**: Always use page objects to interact with the application. Do not use selectors directly in the tests.
- **Use Fixtures**: Use fixtures to access page objects and test data in the tests.
- **Use Steps**: Use the `step` function to divide the tests into logical steps. This improves readability and reporting.
- **Use High-Level Methods**: Create high-level methods in the page objects to encapsulate complex interactions. This makes the tests more readable and less brittle.
- **Follow the existing coding style**: Follow the existing coding style and conventions used in the project.
