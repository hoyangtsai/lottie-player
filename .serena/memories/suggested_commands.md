# Suggested Commands

## Package Management
```bash
# Install dependencies
yarn install

# Add a new package
yarn add <package-name>

# Add a dev dependency
yarn add -D <package-name>
```

## Development
```bash
# Start development server (runs on http://localhost:5173)
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## Code Quality
```bash
# Run ESLint (check for code issues)
yarn lint

# Run TypeScript type checker (without emitting files)
yarn type-check
```

## Testing
```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test --watch

# Run tests with UI
yarn test:ui

# Generate coverage report
yarn test:coverage
```

## Task Completion Workflow
After completing a task, run these commands in order:
```bash
# 1. Type check
yarn type-check

# 2. Lint code
yarn lint

# 3. Run tests (if applicable)
yarn test

# 4. Build to verify no build errors
yarn build
```

## Git Commands (Darwin/macOS)
```bash
# Check status
git status

# Stage changes
git add .

# Commit changes
git commit -m "message"

# View diff
git diff

# View commit history
git log --oneline

# Create branch
git checkout -b branch-name
```

## File System Commands (Darwin/macOS)
```bash
# List files
ls -la

# Find files
find . -name "*.ts"

# Search in files (use Grep tool instead)
grep -r "pattern" src/

# View file
cat filename

# Change directory
cd path/to/directory

# Print working directory
pwd
```

## Project-Specific Workflow
1. **Before starting work**: Read PLANNING.md and TASK.md
2. **During work**: Update TASK.md with progress
3. **After completing task**: 
   - Run type-check, lint, test, build
   - Mark task complete in TASK.md
   - Update README.md if needed
   - Check file line counts (must be < 500 lines)
