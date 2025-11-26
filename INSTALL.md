# Installation Guide

Complete installation and setup instructions for the Multi-Player Lottie Synchronization System.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0.0 or higher
- **Yarn**: Package manager (recommended) or npm
- **Git**: For cloning the repository (optional)

### Verify Prerequisites

```bash
node --version  # Should be v18.0.0 or higher
yarn --version  # Should be 1.22.0 or higher
```

## Installation Steps

### Step 1: Clone or Download the Project

If you have Git:
```bash
git clone <repository-url>
cd lottie-player
```

Or download and extract the project files manually.

### Step 2: Install Dependencies

Install all required packages including the newly added Skottie support:

```bash
yarn install
```

This will install:
- **React & React DOM** (18.3.1) - UI framework
- **TypeScript** (5.6.2) - Type safety
- **XState** (5.24.0) - State management
- **lottie-web** (5.13.0) - Primary Lottie player
- **@lottiefiles/dotlottie-react** (0.17.8) - DotLottie player
- **canvaskit-wasm** (0.40.0) - Skottie/WASM player
- **Tailwind CSS** (4.1.17) - Styling
- **Vite** (6.0.5) - Build tool
- **Vitest** (4.0.14) - Testing framework
- All development dependencies

**Installation time**: 2-5 minutes depending on your internet connection.

### Step 3: Verify Installation

Check that all dependencies are installed correctly:

```bash
# Check for any missing dependencies
yarn check

# Run TypeScript type checking
yarn type-check

# Run linting
yarn lint
```

All commands should complete without errors.

## Running the Application

### Development Mode

Start the development server:

```bash
yarn dev
```

The application will be available at:
```
http://localhost:5173
```

The dev server features:
- Hot Module Replacement (HMR)
- Fast refresh for React components
- TypeScript compilation
- Instant feedback on code changes

### Production Build

Build the application for production:

```bash
yarn build
```

Build output will be in the `dist/` directory.

Preview the production build locally:

```bash
yarn preview
```

## First Time Usage

### 1. Load an Animation

1. Open the application in your browser
2. Click "Load Animation" button in the header
3. Select a `.json` or `.lottie` file
4. Animation will load in all player slots

### 2. Test Skottie Player

**Important**: The first time you select the Skottie player:
- WASM files (~2MB) will be downloaded from CDN
- You'll see "Loading Skottie..." message for 1-3 seconds
- This is a one-time download (cached afterwards)

To test Skottie:
1. Select "skottie" from any player type dropdown
2. Wait for WASM to load (first time only)
3. Animation should render on Canvas

See [SKOTTIE_SETUP.md](./SKOTTIE_SETUP.md) for detailed Skottie information.

### 3. Test Other Players

- **lottie-web**: Select from dropdown, no extra setup needed
- **dotlottie-web**: Select from dropdown, works with .lottie and .json files

## Package Structure

After installation, your project will have:

```
lottie-player/
├── node_modules/          # Installed dependencies (~500MB)
├── dist/                  # Production build output (after build)
├── src/                   # Source code
│   ├── components/        # React components
│   │   └── players/       # Player wrappers (including SkottiePlayer)
│   ├── machines/          # XState state machines
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   └── constants/         # Configuration constants
├── public/                # Static assets
├── tests/                 # Test files
├── package.json           # Dependencies and scripts
├── yarn.lock              # Locked dependency versions
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── README.md              # Project documentation
```

## Available Scripts

All available commands:

```bash
# Development
yarn dev              # Start development server (port 5173)
yarn build            # Build for production
yarn preview          # Preview production build

# Code Quality
yarn lint             # Run ESLint
yarn type-check       # Run TypeScript compiler (no emit)

# Testing
yarn test             # Run tests in watch mode
yarn test:ui          # Run tests with UI
yarn test:coverage    # Generate coverage report
```

## Troubleshooting Installation

### Yarn Installation Issues

**Problem**: `yarn: command not found`

**Solution**:
```bash
npm install -g yarn
```

### Node Version Issues

**Problem**: Node version too old

**Solution**: Install or update Node.js
- Using nvm (recommended):
  ```bash
  nvm install 18
  nvm use 18
  ```
- Or download from: https://nodejs.org/

### Dependency Installation Fails

**Problem**: Network errors or timeout

**Solution**:
```bash
# Clear yarn cache
yarn cache clean

# Try again
yarn install

# Or use npm as fallback
npm install
```

### Port Already in Use

**Problem**: `Port 5173 is already in use`

**Solution**:
- Kill the process using port 5173
- Or Vite will automatically try the next available port

### Build Errors

**Problem**: TypeScript or build errors

**Solution**:
```bash
# Clean build artifacts
rm -rf dist/
rm -rf node_modules/
rm tsconfig.app.tsbuildinfo
rm tsconfig.node.tsbuildinfo

# Reinstall
yarn install

# Rebuild
yarn build
```

## Browser Requirements

Ensure your browser supports:
- **WebAssembly** (for Skottie player)
- **ES6+** JavaScript
- **HTML5 Canvas**

Minimum browser versions:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Notes

### Bundle Size

The production build includes:
- Main JavaScript bundle: ~1.1MB (includes all 3 player libraries)
- CSS: ~13KB
- Total initial load: ~1.1MB

### Skottie WASM Loading

- **First load**: Additional ~2MB download from CDN
- **Subsequent loads**: Cached by browser
- **Loading time**: 1-3 seconds (one-time)
- **CDN**: Uses unpkg.com for WASM files

## Next Steps

After successful installation:

1. ✅ Read [README.md](./README.md) for feature overview
2. ✅ See [PLANNING.md](./PLANNING.md) for architecture details
3. ✅ Check [SKOTTIE_SETUP.md](./SKOTTIE_SETUP.md) for Skottie specifics
4. ✅ Review [TASK.md](./TASK.md) for development history
5. ✅ Start development with `yarn dev`

## Getting Help

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting-installation) section above
2. Review browser console for errors
3. Check that all prerequisites are met
4. Verify internet connection for CDN resources

## Summary

You should now have:
- ✅ All dependencies installed
- ✅ Development server running
- ✅ All 3 player types available (lottie-web, dotlottie-web, skottie)
- ✅ Build and test tools configured

The application is ready to use for comparing Lottie animations across different player implementations!

---

**Last Updated**: 2025-01-XX
**Node Version**: 18.0.0+
**Package Manager**: Yarn 1.22.0+