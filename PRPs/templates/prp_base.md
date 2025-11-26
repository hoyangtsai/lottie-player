name: "Base PRP Template v2 - Context-Rich with Validation Loops"
description: |

## Purpose
Template optimized for AI agents to implement features with sufficient context and self-validation capabilities to achieve working code through iterative refinement.

## Core Principles
1. **Context is King**: Include ALL necessary documentation, examples, and caveats
2. **Validation Loops**: Provide executable tests/lints the AI can run and fix
3. **Information Dense**: Use keywords and patterns from the codebase
4. **Progressive Success**: Start simple, validate, then enhance
5. **Global rules**: Be sure to follow all rules in CLAUDE.md

---

## Goal
[What needs to be built - be specific about the end state and desires]

## Why
- [Business value and user impact]
- [Integration with existing features]
- [Problems this solves and for whom]

## What
[User-visible behavior and technical requirements]

### Success Criteria
- [ ] [Specific measurable outcomes]

## All Needed Context

### Documentation & References (list all context needed to implement the feature)
```yaml
# MUST READ - Include these in your context window
- url: [Official API docs URL]
  why: [Specific sections/methods you'll need]
  
- file: [path/to/example.ts]
  why: [Pattern to follow, gotchas to avoid]
  
- doc: [Library documentation URL] 
  section: [Specific section about common pitfalls]
  critical: [Key insight that prevents common errors]

- docfile: [PRPs/ai_docs/file.md]
  why: [docs that the user has pasted in to the project]

```

### Current Codebase tree (run `tree` in the root of the project) to get an overview of the codebase
```bash

```

### Desired Codebase tree with files to be added and responsibility of file
```bash

```

### Known Gotchas of our codebase & Library Quirks
```typescript
// CRITICAL: [Library name] requires [specific setup]
// Example: React components must use hooks in the correct order
// Example: This API doesn't support batch operations over 100 records
// Example: We use TypeScript strict mode and all functions must have explicit return types
```

## Implementation Blueprint

### Data models and structure

Create the core data models and types to ensure type safety and consistency.
```typescript
Examples: 
 - TypeScript interfaces
 - Type aliases
 - Zod schemas for runtime validation
 - Enums and constants
 - Class definitions with proper typing

```

### list of tasks to be completed to fullfill the PRP in the order they should be completed

```yaml
Task 1:
MODIFY src/existing-module.ts:
  - FIND pattern: "class OldImplementation"
  - INJECT after line containing "constructor"
  - PRESERVE existing method signatures

CREATE src/new-feature.ts:
  - MIRROR pattern from: src/similar-feature.ts
  - MODIFY class name and core logic
  - KEEP error handling pattern identical

...(...)

Task N:
...

```


### Per task pseudocode as needed added to each task
```typescript

// Task 1
// Pseudocode with CRITICAL details - don't write entire code
async function newFeature(param: string): Promise<Result> {
  // PATTERN: Always validate input first (see src/validators.ts)
  const validated = validateInput(param); // throws ValidationError
  
  try {
    // GOTCHA: This library requires connection pooling
    const connection = await getConnection(); // see src/db/pool.ts
    
    // PATTERN: Use existing retry decorator
    const result = await retryWithBackoff(
      async () => {
        // CRITICAL: API returns 429 if >10 req/sec
        await rateLimiter.acquire();
        return await externalApi.call(validated);
      },
      { attempts: 3, backoff: 'exponential' }
    );
    
    // PATTERN: Standardized response format
    return formatResponse(result); // see src/utils/responses.ts
  } catch (error) {
    // PATTERN: Structured error handling
    throw new FeatureError('Failed to process request', { cause: error });
  }
}
```

### Integration Points
```yaml
DATABASE:
  - migration: "Add column 'feature_enabled' to users table"
  - index: "CREATE INDEX idx_feature_lookup ON users(feature_id)"
  
CONFIG:
  - add to: config/settings.ts
  - pattern: "export const FEATURE_TIMEOUT = parseInt(process.env.FEATURE_TIMEOUT ?? '30', 10);"
  
ROUTES:
  - add to: src/api/routes.ts  
  - pattern: "app.use('/feature', featureRouter);"

PACKAGE_JSON:
  - add dependencies: ["library-name@^1.2.3"]
  - add scripts: ["test:feature": "jest tests/feature"]
```

## Validation Loop

### Level 1: Syntax & Style
```bash
# Run these FIRST - fix any errors before proceeding
npm run lint               # ESLint checking
npm run lint:fix          # Auto-fix what's possible
npm run type-check        # TypeScript type checking
npm run format            # Prettier formatting

# Expected: No errors. If errors, READ the error and fix.
```

### Level 2: Unit Tests each new feature/file/function use existing test patterns
```typescript
// CREATE new-feature.test.ts with these test cases:
describe('newFeature', () => {
  it('should handle valid input successfully', async () => {
    const result = await newFeature('valid_input');
    expect(result.status).toBe('success');
  });

  it('should throw ValidationError for invalid input', async () => {
    await expect(newFeature('')).rejects.toThrow(ValidationError);
  });

  it('should handle API timeouts gracefully', async () => {
    jest.spyOn(externalApi, 'call').mockRejectedValue(new TimeoutError());
    
    const result = await newFeature('valid');
    expect(result.status).toBe('error');
    expect(result.message).toContain('timeout');
  });

  it('should respect rate limits', async () => {
    const spy = jest.spyOn(rateLimiter, 'acquire');
    await newFeature('valid');
    expect(spy).toHaveBeenCalled();
  });
});
```

```bash
# Run and iterate until passing:
npm test -- new-feature.test.ts --verbose
# If failing: Read error, understand root cause, fix code, re-run (never mock to pass)

# Check coverage:
npm run test:coverage
# Aim for >80% coverage on new code
```

### Level 3: Integration Test
```bash
# Start the development server
npm run dev

# Test the endpoint
curl -X POST http://localhost:3000/feature \
  -H "Content-Type: application/json" \
  -d '{"param": "test_value"}'

# Expected: {"status": "success", "data": {...}}
# If error: Check browser console or server logs for stack trace
```

## Final validation Checklist
- [ ] All tests pass: `npm test`
- [ ] No linting errors: `npm run lint`
- [ ] No type errors: `npm run type-check`
- [ ] Code formatted: `npm run format`
- [ ] Manual test successful: [specific curl/command]
- [ ] Error cases handled gracefully
- [ ] Console logs are informative but not verbose
- [ ] Documentation/README updated if needed
- [ ] Types are properly exported from index.ts

---

## Anti-Patterns to Avoid
- ❌ Don't create new patterns when existing ones work
- ❌ Don't skip validation because "it should work"  
- ❌ Don't ignore failing tests - fix them
- ❌ Don't use `any` type - be explicit with types
- ❌ Don't hardcode values that should be in config
- ❌ Don't catch all exceptions without re-throwing or logging
- ❌ Don't mix CommonJS and ES modules syntax
- ❌ Don't forget to export types and functions properly