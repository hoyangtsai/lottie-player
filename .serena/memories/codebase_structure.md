# Codebase Structure

## Directory Overview

```
/Users/hoyang/Code/lottie-player/
├── .claude/                    # Claude Code configuration
├── .git/                       # Git repository
├── .serena/                    # Serena MCP server data
├── assets/                     # Static assets
├── dist/                       # Build output
├── examples/                   # Example files
├── node_modules/               # Dependencies
├── PRPs/                       # Pull request proposals
├── public/                     # Public static files
├── src/                        # Source code (main application)
├── tests/                      # Test files
├── CLAUDE.md                   # Project conventions (MUST FOLLOW)
├── PLANNING.md                 # Architecture and design doc
├── TASK.md                     # Task tracking
├── README.md                   # User documentation
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript config (references)
├── tsconfig.app.json           # App TypeScript config
├── tsconfig.node.json          # Node TypeScript config
├── eslint.config.js            # ESLint configuration
├── vitest.config.ts            # Vitest test configuration
├── vite.config.ts              # Vite build configuration
└── postcss.config.js           # PostCSS configuration
```

## Source Directory Structure (`src/`)

```
src/
├── components/                 # React components
│   ├── Header/                # App header
│   │   ├── Header.tsx
│   │   └── index.ts
│   ├── FileUploader/          # File upload component
│   │   ├── FileUploader.tsx
│   │   └── index.ts
│   ├── PlayerSlot/            # Individual player container
│   │   ├── PlayerSlot.tsx
│   │   └── index.ts
│   ├── PlayerGrid/            # 2x2 grid layout
│   │   ├── PlayerGrid.tsx
│   │   └── index.ts
│   ├── ControlPanel/          # Composite control panel
│   │   ├── ControlPanel.tsx
│   │   ├── PlaybackControls.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── SettingsControls.tsx
│   │   ├── UndoRedoControls.tsx
│   │   └── index.ts
│   └── players/               # Player wrappers
│       ├── LottieWebPlayer.tsx    # lottie-web wrapper
│       ├── DotLottiePlayer.tsx    # dotlottie-web wrapper
│       └── index.ts
│
├── machines/                  # XState state machines
│   ├── appMachine.ts         # Main application machine
│   └── index.ts
│
├── types/                     # TypeScript type definitions
│   ├── animation.types.ts    # Animation-related types
│   ├── events.types.ts       # Event discriminated unions
│   ├── player.types.ts       # Player types and interfaces
│   ├── state.types.ts        # State machine types
│   └── index.ts
│
├── utils/                     # Utility functions
│   ├── animation.utils.ts    # Animation helpers
│   ├── file.utils.ts         # File validation/processing
│   ├── sync.utils.ts         # Synchronization helpers
│   └── index.ts
│
├── constants/                 # App constants
│   ├── app.constants.ts      # App-level constants
│   ├── players.constants.ts  # Player configurations
│   └── index.ts
│
├── App.tsx                    # Main app component
├── main.tsx                   # Entry point
├── index.css                  # Global styles (Tailwind)
└── vite-env.d.ts             # Vite type definitions
```

## Key Files Description

### Root Level
- **CLAUDE.md**: Project rules and conventions - MUST be followed for all work
- **PLANNING.md**: Architecture decisions, design rationale, implementation strategy
- **TASK.md**: Task tracking with phases, progress, and discovered work
- **README.md**: User-facing documentation with setup, usage, and features

### Component Organization Pattern
Each component follows this structure:
- `ComponentName.tsx` - Main component implementation
- `index.ts` - Exports (named export from component)
- `types.ts` - Type definitions (if complex, otherwise inline)
- `utils.ts` - Helper functions (if needed)
- `constants.ts` - Component-specific constants (if needed)

### State Management
- `machines/appMachine.ts` - XState v5 machine with:
  - State definitions (idle, loaded with substates)
  - Event handlers
  - Actions and guards
  - Undo/redo implementation

### Type System
- `types/` - Organized by concern:
  - `animation.types.ts` - AnimationData, AnimationInfo
  - `events.types.ts` - Discriminated union AppEvent
  - `player.types.ts` - PlayerType, PlayerVersion, BasePlayerProps
  - `state.types.ts` - AppState, AppContext, PlaybackState

### Utilities
- `animation.utils.ts` - Frame calculations, validation
- `file.utils.ts` - File validation, size checks (10MB limit)
- `sync.utils.ts` - Player synchronization helpers

### Constants
- `app.constants.ts` - App-level configuration
- `players.constants.ts` - Player type/version mappings

## File Size Compliance
✅ All files are under 500 lines per CLAUDE.md requirements

## Import Strategy
- Barrel exports via `index.ts` files
- Named imports preferred
- Explicit paths
- No circular dependencies
