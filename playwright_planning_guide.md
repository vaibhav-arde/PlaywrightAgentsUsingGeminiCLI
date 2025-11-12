# Playwright Test Generation Planning Guide

This document serves as a **planning guide** for LLMs generating Playwright automation tests using TypeScript. Follow this guide step-by-step before writing any code to ensure consistency, maintainability, and adherence to the Page Object Model (POM) pattern.

## 🎯 Planning Checklist

Before generating any test code, complete the following planning steps:

### 1. Understand the Test Requirement

- [ ] What is the test objective?
- [ ] What module does this test belong to? (e.g., Controlled Documents, User Learning)
- [ ] Is this a functional, E2E, or integration test?
- [ ] What are the test tags? (e.g., `@ControlledDocs`, `@Functional`)

### 2. Identify Required Page Objects

- [ ] Which pages will the test interact with?
- [ ] Do these page objects already exist in `selectors/pages/`?
- [ ] If not, which page objects need to be created?
- [ ] Are there reusable components needed from `selectors/components/`?

### 3. Determine Fixtures Needed

- [ ] Which page object fixtures are required? (e.g., `loginPage`, `controlledDocumentAdminSettingsPage`)
- [ ] Are test data fixtures needed? (e.g., `controlledDocsFormTestData`, `courseTestData`)
- [ ] Are these fixtures already defined in `basetest.ts`?

### 4. Plan Test Data Requirements

- [ ] What test data is needed for this test?
- [ ] Can default test data be used from test data classes?
- [ ] Do any fields need to be overridden for this specific test?
- [ ] Is dynamic data generation required?
- [ ] Does test data need to be cleaned up after the test?

### 5. Define Test Structure

- [ ] What are the logical steps of this test?
- [ ] How should these steps be organized using `test.step()`?
- [ ] What are the key assertions at each step?
- [ ] Are screenshots needed at specific points?

### 6. Consider Pre-requisites and Setup

- [ ] Does the test require user authentication?
- [ ] Are there database setup requirements?
- [ ] Do any API calls need to be made for test setup?
- [ ] Are there dependencies on other tests or data?

---

## 📁 File Naming and Location Conventions

### Test Files

**Location**: `src/tests/{module}/{test-type}/{sub-module}/`

**Naming Pattern**: `tc-{test-id}.spec.ts`

**Examples**:

- `src/tests/controlled-document/functional/admin-settings/department/tc-19604.spec.ts`
- `src/tests/controlled-document/new-document-initiation/e2e/tc-21927.spec.ts`
- `src/tests/user-learning/course-management/functional/tc-12345.spec.ts`

### Page Objects

**Location**: `selectors/pages/{module}/{sub-module}/`

**Naming Pattern**: `{page-name}.page.ts`

**Examples**:

- `selectors/pages/controlled-documents/admin-settings/departments.page.ts`
- `selectors/pages/user-learning/course-details.page.ts`
- `selectors/pages/common/login.page.ts`

### Page Components

**Location**: `selectors/components/`

**Naming Pattern**: `{component-name}.component.ts`

**Examples**:

- `selectors/components/button.component.ts`
- `selectors/components/new-grid.component.ts`
- `selectors/components/modal.component.ts`

---

## 🏗️ Test Structure Template

```typescript
import { test } from '@celito.clients.e2e/src/basetest';
// Import any additional utilities if needed

test(
  '[TEST_ID] Test Description',
  { tag: ['@Module', '@TestType'] },
  
  async ({ fixture1, fixture2, testDataFixture }) => {
  
    await test.step('Step 1: Description', async () => {
      // Step implementation
      // Assertions
    });
  
    await test.step('Step 2: Description', async () => {
      // Step implementation
      // Assertions
    });
  
    await test.step('Step 3: Description', async () => {
      // Step implementation
      // Assertions
    });
  
  }
);
```

---

## 🎨 Page Object Structure Template

```typescript
import { BasePage } from '@celito.clients.e2e/selectors/pages/common/base.page';
import { Page } from '@playwright/test';

export class YourPageName extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Selectors as private properties
  private readonly selectorName = 'selector-value';
  
  // Navigation method
  async navigateTo(method: NavigationMethod = NavigationMethod.API, screenshot = false) {
    // Implementation
  }
  
  // High-level action methods
  async performAction(parameters) {
    // Implementation with meaningful steps
  }
  
  // Assertion/verification methods
  async verifyElement(expectedValue) {
    // Implementation
  }
}
```

---

## ✅ Code Generation Rules

### DO:

- ✅ **Always** use fixtures for page objects and test data
- ✅ **Always** use `test.step()` to organize test logic
- ✅ **Always** import from `@celito.clients.e2e/src/basetest`
- ✅ **Always** extend `BasePage` for page objects
- ✅ **Always** use high-level methods from page objects (no direct selectors in tests)
- ✅ **Always** include test ID in square brackets in test name
- ✅ **Always** add appropriate tags for test categorization
- ✅ **Always** use meaningful step descriptions
- ✅ **Always** follow existing naming conventions
- ✅ **Always** handle async operations with `await`
- ✅ **Always** use Playwright's `expect` for assertions
- ✅ **Always** consider using custom matchers like `toBeCRUDEditable`

### DON'T:

- ❌ **Never** use selectors directly in test files
- ❌ **Never** hardcode test data in test files (use test data classes)
- ❌ **Never** create page object instances manually (use fixtures)
- ❌ **Never** skip using `test.step()` for multi-step tests
- ❌ **Never** forget to add test tags
- ❌ **Never** use `any` type without good reason
- ❌ **Never** create duplicate page objects
- ❌ **Never** mix test logic with page object logic
- ❌ **Never** forget to handle navigation in page objects
- ❌ **Never** ignore TypeScript type checking

---

## 🔄 Workflow for Test Generation

### Phase 1: Analysis

1. Read and understand the test requirement
2. Identify module and test type
3. Determine test complexity (simple, medium, complex)

### Phase 2: Planning

1. List all required page objects
2. List all required fixtures
3. Define test data requirements
4. Outline test steps in plain English
5. Identify key assertions

### Phase 3: Check Existing Code

1. Verify if page objects exist
2. Verify if fixtures are registered
3. Verify if test data classes exist
4. Check for similar existing tests for reference

### Phase 4: Code Generation

1. Create/update page objects if needed
2. Register fixtures if new page objects created
3. Create test data class if needed
4. Write the test following the template
5. Ensure all imports are correct

### Phase 5: Validation

1. Check TypeScript syntax
2. Verify fixture usage
3. Verify step organization
4. Verify assertions are meaningful
5. Verify naming conventions followed

---

## 📊 Common Patterns

### Authentication Pattern

```typescript
await test.step('Login', async () => {
  await loginPage.navigateTo();
  await loginPage.login(username, password);
});
```

### Navigation Pattern

```typescript
await test.step('Navigate to page', async () => {
  await pageName.navigateTo(NavigationMethod.API);
  // or NavigationMethod.UI
});
```

### Form Submission Pattern

```typescript
await test.step('Fill and submit form', async () => {
  await pageName.fillFormField('fieldName', testData.value);
  await pageName.submitForm();
  await pageName.verifySuccessMessage();
});
```

### Assertion Pattern

```typescript
await test.step('Verify expected state', async () => {
  await expect(page.locator('selector')).toBeVisible();
  await expect(page.locator('selector')).toHaveText('Expected Text');
  await expect(page.locator('selector')).toBeCRUDEditable(); // Custom matcher
});
```

---

## 🎓 Best Practices

### Test Organization

- Group related tests in the same directory
- Use descriptive test names that explain what is being tested
- Keep tests independent (no dependencies between tests)
- Use test.describe() for grouping related tests

### Page Objects

- Keep page objects focused on a single page
- Use private properties for selectors
- Create high-level methods that represent user actions
- Don't expose low-level implementation details

### Test Data

- Use test data classes for data generation
- Keep test data separate from test logic
- Make test data reusable across tests
- Use factories or builders for complex test data

### Maintainability

- Follow DRY (Don't Repeat Yourself) principle
- Extract common logic into helper methods
- Use constants for magic values
- Add comments for complex logic only (code should be self-documenting)

---

## 🚀 Example: Complete Test Generation Process

### Requirement

"Create a test to verify that a user can create a new department in the Controlled Documents admin settings"

### Step 1: Analysis

- Test ID: TC-19604
- Module: Controlled Documents
- Sub-module: Admin Settings > Departments
- Test Type: Functional
- Tags: `@ControlledDocs`, `@Functional`

### Step 2: Planning

**Required Page Objects:**

- `LoginPage` (exists)
- `ControlledDocumentAdminSettingsPage` (exists)
- `ControlledDepartmentsPage` (may need to create)

**Required Fixtures:**

- `loginPage`
- `controlledDocumentAdminSettingsPage`
- `controlledDocsFormTestData`

**Test Steps:**

1. Login to application
2. Navigate to admin settings
3. Navigate to departments section
4. Create new department
5. Verify department is created

**Test Data:**

- Department name (generated)
- Department status (active/inactive)

### Step 3: Generate Code

Based on the planning, generate the test file and any required page objects following the templates provided above.

---

## 📝 Final Checklist Before Code Generation

- [ ] All requirements clearly understood
- [ ] File locations determined
- [ ] Naming conventions confirmed
- [ ] Required fixtures identified
- [ ] Test data strategy defined
- [ ] Test steps outlined
- [ ] Page objects planned/identified
- [ ] Assertions identified
- [ ] Code templates reviewed
- [ ] Ready to generate clean, maintainable code

---

## 🔗 Quick Reference Links

**Key Files:**

- `src/basetest.ts` - Custom fixtures and matchers
- `playwright.config.ts` - Test configuration
- `selectors/pages/page.fixture.ts` - Page object fixtures
- `src/test-data/test-data.fixture.ts` - Test data fixtures

**Common Imports:**

```typescript
import { test } from '@celito.clients.e2e/src/basetest';
import { expect } from '@playwright/test';
import { BasePage } from '@celito.clients.e2e/selectors/pages/common/base.page';
```

---

**Remember**: This is a planning document. Always complete the planning phase before generating any code. Consistency and maintainability are more important than speed.
