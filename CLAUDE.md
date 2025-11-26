### 🔄 Project Awareness & Context
- **Always read `PLANNING.md`** at the start of a new conversation to understand the project's architecture, goals, style, and constraints.
- **Check `TASK.md`** before starting a new task. If the task isn't listed, add it with a brief description and today's date.
- **Use consistent naming conventions, file structure, and architecture patterns** as described in `PLANNING.md`.

### 🧱 Code Structure & Modularity
- **Never create a file longer than 500 lines of code.** If a file approaches this limit, refactor by splitting it into modules or helper files.
- **Organize code into clearly separated modules**, grouped by feature or responsibility.
  For components this looks like:
    - `index.ts` - Main exports and component definition
    - `types.ts` - Type definitions and interfaces
    - `utils.ts` - Helper functions and utilities
    - `constants.ts` - Constants and configuration
- **Use clear, consistent imports** (prefer named imports and explicit paths).
- **Use environment variables** with proper TypeScript typing (e.g., via `process.env` or a config module).

### 🧪 Testing & Reliability
- **Always create unit tests for new features** (functions, classes, components, etc).
- **After updating any logic**, check whether existing unit tests need to be updated. If so, do it.
- **Tests should live in a `/tests` or `__tests__` folder** or colocated with source files.
  - Include at least:
    - 1 test for expected use
    - 1 edge case
    - 1 failure case
- **Use Jest, Vitest, or the project's existing test framework**.

### ✅ Task Completion
- **Mark completed tasks in `TASK.md`** immediately after finishing them.
- Add new sub-tasks or TODOs discovered during development to `TASK.md` under a "Discovered During Work" section.

### 📎 Style & Conventions
- **Use TypeScript** as the primary language.
- **Follow the project's ESLint/Prettier configuration**.
- **Use strict TypeScript settings** with proper type annotations (avoid `any` when possible).
- **Prefer const over let**, avoid `var`.
- **Use modern ES6+ features**: arrow functions, destructuring, async/await, etc.
- Write **JSDoc comments for exported functions and complex logic**:
  ```typescript
  /**
   * Brief summary of the function.
   * 
   * @param param1 - Description of parameter
   * @returns Description of return value
   * @example
   * ```ts
   * example('foo');
   * ```
   */
  function example(param1: string): string {
    // implementation
  }
  ```

### 📚 Documentation & Explainability
- **Update `README.md`** when new features are added, dependencies change, or setup steps are modified.
- **Comment non-obvious code** and ensure everything is understandable to a mid-level developer.
- When writing complex logic, **add an inline `// Reason:` comment** explaining the why, not just the what.

### 🧠 AI Behavior Rules
- **Never assume missing context. Ask questions if uncertain.**
- **Never hallucinate libraries or functions** – only use known, verified npm packages.
- **Always confirm file paths and module names** exist before referencing them in code or tests.
- **Never delete or overwrite existing code** unless explicitly instructed to or if part of a task from `TASK.md`.