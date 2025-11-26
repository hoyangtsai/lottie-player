# Code Style and Conventions

## TypeScript Configuration
- **Strict Mode**: Enabled (`strict: true`)
- **No Unused Locals**: Enabled (`noUnusedLocals: true`)
- **No Unused Parameters**: Enabled (`noUnusedParameters: true`)
- **No Fallthrough Cases**: Enabled (`noFallthroughCasesInSwitch: true`)
- **Target**: ES2020
- **Module**: ESNext with Bundler resolution
- **JSX**: react-jsx

## ESLint Configuration
- **Format**: ESLint v9 flat config (eslint.config.js)
- **Extends**: 
  - @eslint/js recommended
  - typescript-eslint recommended
- **Plugins**:
  - react-hooks (recommended rules)
  - react-refresh
- **Files**: `**/*.{ts,tsx}`
- **Ignore**: `dist/`

## File Structure Rules (from CLAUDE.md)
1. **500 Line Limit**: No file can exceed 500 lines of code
2. **Module Organization**: Each component has:
   - `index.ts` - Main exports and component definition
   - `types.ts` - Type definitions and interfaces (if needed)
   - `utils.ts` - Helper functions (if needed)
   - `constants.ts` - Constants and configuration (if needed)

## Naming Conventions
- **Components**: PascalCase (e.g., `PlayerSlot.tsx`)
- **Files**: PascalCase for components, kebab-case for utils
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Types/Interfaces**: PascalCase with descriptive suffixes (e.g., `BasePlayerProps`, `AppEvent`)
- **Discriminated Unions**: Use `type` field for event types

## Code Style Guidelines
- **Imports**: Named imports preferred, explicit paths
- **Variables**: Prefer `const` over `let`, avoid `var`
- **Modern ES6+**: Arrow functions, destructuring, async/await
- **JSDoc Comments**: Required for exported functions and complex logic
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
  ```
- **Inline Comments**: Use `// Reason:` for non-obvious code explaining WHY, not WHAT

## TypeScript Best Practices
- **Avoid `any`**: Use proper type annotations
- **Explicit Return Types**: All functions should have explicit return types
- **Strict Null Checks**: Handle null/undefined explicitly
- **Type Safety**: Use discriminated unions for events and state

## Component Patterns
- **React.memo**: Used for player components to prevent re-renders
- **useCallback**: Memoize event handlers passed to children
- **useMemo**: Memoize expensive computations (when needed)
- **Cleanup**: Proper useEffect cleanup to prevent memory leaks

## Testing Conventions
- **Location**: `/tests` folder or colocated with source files
- **Framework**: Vitest with React Testing Library
- **Required Tests**:
  - 1 test for expected use
  - 1 edge case
  - 1 failure case
- **Coverage Thresholds**: 80% (lines, functions, branches, statements)

## Documentation Requirements
- Update README.md when features added or dependencies change
- Comment non-obvious code for mid-level developer understanding
- Keep TASK.md updated with task progress
