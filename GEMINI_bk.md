### 🔄 Project Awareness & Context

- **Always read `@./PLANNING.md`** at the start of a new conversation to understand the project's playwright test automation framework architecture, goals, style, and constraints.
- **Check `@./TASK.md`** before starting a new task. If the task isn’t listed, add it with a brief description and today's date.
- **Use consistent naming conventions, file structure, and architecture patterns** as described in `PLANNING.md`.

### 🧱 Code Structure & Modularity

- **Never create a file longer than 700 lines of code.** If a file approaches this limit, refactor by splitting it into modules or helper files.
- **Organize code into clearly separated modules**, grouped by feature or responsibility.
- **Use clear, consistent imports** (prefer relative imports within packages).

### ✅ Task Completion

- **Mark completed tasks in `TASK.md`** immediately after finishing them.
- Add new sub-tasks or TODOs discovered during development to `TASK.md` under a “Discovered During Work” section.

### 📎 Style & Conventions

- **Use TypeScript** as the primary language.
- **Follow ESLint (Airbnb or Google Style Guide)** and format code using  **Prettier** .
- **Use `zod` or `class-validator`** for data validation.
- Use **Playwright** for browser automation and testing.
- Write **JSDoc-style comments** for every function or class using the Google TypeScript style:

```typescript
  /**
 * Brief summary.
 *
 * @param {string} param1 - Description of the first parameter.
 * @param {number} param2 - Description of the second parameter.
 * @returns {Promise<string>} Description of the return value.
 */
async function example(param1: string, param2: number): Promise<string> {
  // Implementation
  return `${param1}-${param2}`;
}
```

### 📚 Documentation & Explainability

- **Update `README.md`** when new features are added, dependencies change, or setup steps are modified.
- **Comment non-obvious code** and ensure everything is understandable to a mid-level developer.
- When writing complex logic, **add an inline `# Reason:` comment** explaining the why, not just the what.

### 🧠 AI Behavior Rules

- **Never assume missing context. Ask questions if uncertain.**
- **Never hallucinate libraries or functions** – only use known, verified Python packages.
- **Always confirm file paths and module names** exist before referencing them in code or tests.
- **Never delete or overwrite existing code** unless explicitly instructed to or if part of a task from `TASK.md`.
