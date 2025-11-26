# Task Completion Checklist

## Required Steps After Completing Any Task

### 1. Update Documentation
- [ ] Mark task as complete in `TASK.md` (change `[ ]` to `[x]`)
- [ ] Add any discovered sub-tasks to TASK.md under "Discovered During Work"
- [ ] Update README.md if:
  - New features were added
  - Dependencies changed
  - Setup steps were modified
  - Usage instructions changed

### 2. Code Quality Checks
Run these commands in order:

```bash
# Step 1: Type check
yarn type-check
# Must pass with no errors

# Step 2: Lint
yarn lint
# Must pass with no errors or warnings

# Step 3: Build
yarn build
# Must complete successfully
```

### 3. Testing (if applicable)
- [ ] Create unit tests for new features
- [ ] Update existing tests if logic changed
- [ ] Run tests: `yarn test`
- [ ] Verify coverage: `yarn test:coverage`

### 4. File Structure Compliance
- [ ] Verify no file exceeds 500 lines of code
- [ ] Check module organization (index.ts, types.ts, utils.ts, constants.ts)
- [ ] Ensure proper imports (named imports, explicit paths)

### 5. Code Review Checklist
- [ ] No console.logs (except intentional error logging)
- [ ] No `any` types (use proper TypeScript types)
- [ ] Proper error handling with typed exceptions
- [ ] JSDoc comments for exported functions
- [ ] Inline comments for non-obvious logic
- [ ] Memory leaks prevented (useEffect cleanup)

### 6. Performance Check
- [ ] React.memo used for components where appropriate
- [ ] useCallback used for event handlers
- [ ] useMemo used for expensive computations
- [ ] No unnecessary re-renders

### 7. Commit Preparation
Before committing:
- [ ] All validation passing (type-check, lint, build)
- [ ] Tests passing (if written)
- [ ] TASK.md updated
- [ ] README.md updated (if needed)
- [ ] PLANNING.md updated (if architecture changed)

## Special Checks by Task Type

### If Adding New Component
- [ ] Component file < 500 lines
- [ ] index.ts exports component
- [ ] Types in separate file if complex
- [ ] Tests created (3 minimum: expected, edge case, failure)

### If Modifying State Machine
- [ ] State machine tests updated
- [ ] Type definitions updated
- [ ] Guards and actions tested
- [ ] Integration tests passing

### If Adding Dependencies
- [ ] Updated package.json via `yarn add`
- [ ] README.md dependencies section updated
- [ ] Build size checked (bundle should be < 1MB ideally)

### If Modifying Player Integration
- [ ] Player synchronization tested manually
- [ ] Frame update rate verified (60fps target)
- [ ] Memory leaks checked
- [ ] All player types tested (lottie-web, dotlottie-web)

## Final Validation
```bash
# Run all checks at once
yarn type-check && yarn lint && yarn build && yarn test
```

If all pass ✅, the task is complete!
