name: "Multi-Player Lottie Synchronization System with XState"
description: |

## Purpose
Build a production-ready single-page application that integrates and synchronizes multiple Lottie players (DotLottieWeb, Skottie, LottieWeb) with unified playback controls managed by XState. The system demonstrates advanced state management, component composition, and real-time synchronization across multiple independent animation players.

## Core Principles
1. **Context is King**: Include ALL necessary documentation, examples, and caveats
2. **Validation Loops**: Provide executable tests/lints the AI can run and fix
3. **Information Dense**: Use keywords and patterns from the codebase
4. **Progressive Success**: Start simple, validate, then enhance
5. **Global rules**: Follow all rules in CLAUDE.md

---

## Goal
Create a single-page React application where users can:
- Load .lottie animation files
- View animations simultaneously across multiple players (DotLottieWeb, Skottie, LottieWeb)
- Control playback (play, pause, stop, seek, loop, speed) globally or individually
- Switch between different player types and versions dynamically
- Undo/redo any actions taken (state time-travel)
- See real-time synchronization across all active players

## Why
- **Business value**: Demonstrates ability to compare different Lottie rendering engines side-by-side
- **User impact**: Enables developers/designers to test animation compatibility across players
- **Integration**: Shows advanced XState patterns for complex state orchestration
- **Problems solved**: Eliminates manual testing across different Lottie players and versions

## What
A responsive web application with:
- 2x2 grid layout displaying 4 independent Lottie players
- Per-player controls for selecting player type (lottie-web, dotlottie-web, skottie) and version
- Global playback control panel with play/pause, seek, loop, speed, zoom controls
- Real-time frame counter and progress indicator
- Undo/redo functionality for all state changes
- File upload for loading .lottie animations
- TypeScript strict mode with full type safety
- Tailwind CSS for modern, responsive UI

### Success Criteria
- [ ] All three player types (LottieWeb, DotLottieWeb, Skottie) successfully render animations
- [ ] Global playback controls synchronize all players simultaneously
- [ ] Individual player controls work independently without affecting others
- [ ] Undo/redo correctly restores previous application states
- [ ] State machine properly manages all transitions and edge cases
- [ ] File upload loads and distributes animations to all players
- [ ] UI is responsive and matches the provided mockup design
- [ ] All tests pass and code meets quality standards
- [ ] No memory leaks when switching players or animations

## All Needed Context

### Documentation & References
```yaml
# MUST READ - Include these in your context window

# XState v5 Documentation
- url: https://stately.ai/blog/2023-12-01-xstate-v5
  why: XState v5 core concepts, new API, TypeScript improvements

- url: https://stately.ai/docs/xstate-react
  why: @xstate/react hooks (useMachine, useActorRef, useSelector)

- url: https://stately.ai/blog/2024-02-12-xstate-react-global-state
  why: Global state management patterns with XState and React

- url: https://dev.to/robertbroersma/undo-redo-in-react-using-xstate-23j8
  why: Undo/redo implementation pattern using XState context history

# Lottie Player Libraries
- url: https://www.npmjs.com/package/lottie-web
  why: lottie-web v5.13.0 API documentation and usage patterns

- url: https://developers.lottiefiles.com/docs/dotlottie-player/dotlottie-web/
  why: DotLottie Web player documentation and integration guide

- url: https://www.npmjs.com/package/@lottiefiles/dotlottie-react
  why: React wrapper for dotLottie player with TypeScript support

- url: https://skia.org/docs/user/modules/skottie/
  why: Skottie (Skia + Lottie) player documentation

- url: https://www.npmjs.com/package/canvaskit-wasm
  why: CanvasKit WASM for Skottie integration (includes animation player)

# Synchronization Patterns
- url: https://stackoverflow.com/questions/57808628/is-there-a-way-to-keep-two-or-more-video-elements-synchronized-using-react
  why: Pattern for lifting state to synchronize multiple media players

- url: https://www.bocoup.com/blog/html5-video-synchronizing-playback-of-two-videos
  why: Synchronization techniques using requestAnimationFrame

# TypeScript & React Patterns
- url: https://www.typescriptlang.org/docs/handbook/2/objects.html
  why: TypeScript interface patterns for component props

- url: https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent
  why: Custom events for component communication

# Reference Implementation
- file: PRPs/EXAMPLE_multi_agent_prp.md
  why: Example PRP showing component composition and event handling patterns

- file: PRPs/templates/prp_base.md
  why: Template structure and validation loop patterns

# UI/UX Reference
- file: UI.png
  why: Visual mockup showing 2x2 grid layout with unified controls
```

### Current Codebase Tree
```bash
.
├── CLAUDE.md                    # Project conventions and rules
├── examples/                    # (empty - to be populated)
├── index.html                   # Vite HTML entry point
├── INITIAL.md                   # Feature requirements document
├── package.json                 # Dependencies (React 18.3, Tailwind v4)
├── postcss.config.js           # PostCSS configuration
├── PRPs/                        # PRP documentation
│   ├── EXAMPLE_multi_agent_prp.md
│   └── templates/
│       └── prp_base.md
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx                 # Basic placeholder app
│   ├── index.css               # Tailwind imports
│   ├── main.tsx                # React entry point
│   └── vite-env.d.ts          # Vite type definitions
├── tsconfig.app.json           # App TypeScript config
├── tsconfig.json               # Root TypeScript config
├── tsconfig.node.json          # Node TypeScript config
├── UI.png                      # UI mockup
├── vite.config.ts             # Vite configuration
└── yarn.lock
```

### Desired Codebase Tree with Files to be Added
```bash
.
├── src/
│   ├── main.tsx                           # Entry point (existing)
│   ├── index.css                          # Global styles (existing)
│   ├── vite-env.d.ts                     # Vite types (existing)
│   │
│   ├── App.tsx                            # Main app component with state machine
│   │
│   ├── components/
│   │   ├── PlayerGrid/
│   │   │   ├── index.ts                  # Exports
│   │   │   ├── PlayerGrid.tsx            # 2x2 grid container
│   │   │   └── PlayerGrid.types.ts       # Grid types
│   │   │
│   │   ├── PlayerSlot/
│   │   │   ├── index.ts                  # Exports
│   │   │   ├── PlayerSlot.tsx            # Individual player slot
│   │   │   ├── PlayerSlot.types.ts       # Slot types
│   │   │   └── PlayerSlot.utils.ts       # Helper functions
│   │   │
│   │   ├── players/
│   │   │   ├── index.ts                  # All player exports
│   │   │   ├── LottieWebPlayer.tsx       # lottie-web wrapper
│   │   │   ├── DotLottiePlayer.tsx       # dotlottie-web wrapper
│   │   │   ├── SkottiePlayer.tsx         # Skottie/CanvasKit wrapper
│   │   │   ├── BasePlayer.types.ts       # Shared player interface
│   │   │   └── players.utils.ts          # Player utilities
│   │   │
│   │   ├── ControlPanel/
│   │   │   ├── index.ts                  # Exports
│   │   │   ├── ControlPanel.tsx          # Main control panel
│   │   │   ├── PlaybackControls.tsx      # Play/pause/stop buttons
│   │   │   ├── ProgressBar.tsx           # Seek slider and frame counter
│   │   │   ├── SettingsControls.tsx      # Loop, speed, zoom controls
│   │   │   ├── UndoRedoControls.tsx      # Undo/redo buttons
│   │   │   └── ControlPanel.types.ts     # Control types
│   │   │
│   │   ├── FileUploader/
│   │   │   ├── index.ts                  # Exports
│   │   │   ├── FileUploader.tsx          # File upload component
│   │   │   └── FileUploader.types.ts     # Upload types
│   │   │
│   │   └── Header/
│   │       ├── index.ts                  # Exports
│   │       └── Header.tsx                # App header with title
│   │
│   ├── machines/
│   │   ├── index.ts                      # Machine exports
│   │   ├── appMachine.ts                 # Main application state machine
│   │   ├── appMachine.types.ts           # Machine types
│   │   ├── actions.ts                    # XState actions
│   │   ├── guards.ts                     # XState guards
│   │   └── services.ts                   # XState services/actors
│   │
│   ├── types/
│   │   ├── index.ts                      # All type exports
│   │   ├── player.types.ts               # Player-related types
│   │   ├── animation.types.ts            # Animation data types
│   │   ├── state.types.ts                # Application state types
│   │   └── events.types.ts               # Event types
│   │
│   ├── utils/
│   │   ├── index.ts                      # Utility exports
│   │   ├── animation.utils.ts            # Animation helpers
│   │   ├── sync.utils.ts                 # Synchronization utilities
│   │   └── file.utils.ts                 # File handling utilities
│   │
│   └── constants/
│       ├── index.ts                      # Constant exports
│       ├── players.constants.ts          # Player versions and configs
│       └── app.constants.ts              # App-wide constants
│
├── tests/
│   ├── setup.ts                          # Test setup and mocks
│   ├── components/
│   │   ├── PlayerGrid.test.tsx
│   │   ├── PlayerSlot.test.tsx
│   │   ├── ControlPanel.test.tsx
│   │   └── players/
│   │       ├── LottieWebPlayer.test.tsx
│   │       ├── DotLottiePlayer.test.tsx
│   │       └── SkottiePlayer.test.tsx
│   ├── machines/
│   │   └── appMachine.test.ts            # State machine tests
│   ├── utils/
│   │   ├── animation.utils.test.ts
│   │   ├── sync.utils.test.ts
│   │   └── file.utils.test.ts
│   └── integration/
│       ├── synchronization.test.tsx      # Sync integration tests
│       └── undo-redo.test.tsx            # Undo/redo integration tests
│
├── public/
│   ├── vite.svg
│   └── sample-animations/                # Sample .lottie files for testing
│       └── test-animation.lottie
│
├── PLANNING.md                           # Architecture and design decisions
├── TASK.md                               # Task tracking
├── README.md                             # Updated with usage instructions
├── package.json                          # Updated dependencies
├── tsconfig.json                         # TypeScript strict mode config
├── vite.config.ts                        # Vite with test config
├── vitest.config.ts                      # Vitest configuration
└── .env.example                          # Environment variable template
```

### Known Gotchas & Library Quirks
```typescript
// CRITICAL: XState v5 Breaking Changes
// - useMachine() is now an alias for useActor()
// - Actions are in predictable order by default
// - Actor refs must be explicitly started for global state: actor.start()
// - TypeScript inference is much better - avoid manual type annotations when possible

// CRITICAL: Lottie Web Player Requirements
// - Container must have explicit width/height before loadAnimation()
// - Always call animation.destroy() to prevent memory leaks
// - Some features require specific renderer (svg/canvas/html)
// - Animation data can be JSON object or URL path - handle both
// - loadAnimation() is asynchronous - wait for 'DOMLoaded' event

// CRITICAL: DotLottie Web Player
// - Uses .lottie format (different from .json)
// - Supports multiple animations in one file
// - Must use @lottiefiles/dotlottie-react wrapper for React
// - Different API than lottie-web - check documentation

// CRITICAL: Skottie / CanvasKit
// - WASM module loads asynchronously - must wait for ready state
// - Requires canvas element (not div like lottie-web)
// - Different API surface than lottie-web
// - Memory management is more complex with WASM
// - May not support all Lottie features (check compatibility)

// CRITICAL: Synchronization Challenges
// - Different players have different frame rates and timing
// - Use requestAnimationFrame for smooth synchronization
// - Maintain single source of truth in XState machine
// - Debounce rapid state changes to prevent jank
// - Each player needs individual ref to call methods

// CRITICAL: TypeScript Strict Mode
// - All functions must have explicit return types
// - No implicit 'any' allowed
// - Strict null checks enabled
// - Use discriminated unions for player types

// CRITICAL: Undo/Redo Implementation
// - Store state snapshots in machine context (past/present/future)
// - Limit history size to prevent memory issues (default: 50)
// - Deep clone state to prevent mutations
// - Clear future states when new action is performed

// CRITICAL: React Best Practices
// - Use React.memo() for player components to prevent unnecessary re-renders
// - useCallback for event handlers passed to children
// - useMemo for expensive computations
// - Clean up effects and event listeners in useEffect cleanup

// CRITICAL: File Upload Validation
// - Validate file extension (.lottie or .json)
// - Validate file size (limit to 10MB)
// - Validate JSON structure before loading
// - Handle parse errors gracefully with user feedback

// CRITICAL: Module Length Rule (from CLAUDE.md)
// - Never create files longer than 500 lines
// - Split large components into sub-modules
// - Use index.ts for clean exports
```

## Implementation Blueprint

### Data Models and Structure

```typescript
// types/player.types.ts - Player type definitions
export type PlayerType = 'lottie-web' | 'dotlottie-web' | 'skottie';

export interface PlayerVersion {
  type: PlayerType;
  version: string;
  label: string;
}

export interface PlayerConfig {
  id: string;
  type: PlayerType;
  version: string;
  enabled: boolean;
}

export interface PlayerInstance {
  id: string;
  config: PlayerConfig;
  animationRef: any; // Player-specific animation instance
  containerRef: HTMLElement | null;
}

export interface BasePlayerProps {
  id: string;
  animationData: AnimationData | null;
  isPlaying: boolean;
  isPaused: boolean;
  currentFrame: number;
  totalFrames: number;
  speed: number;
  loop: boolean;
  onReady: (id: string, totalFrames: number) => void;
  onFrame: (id: string, frame: number) => void;
  onComplete: (id: string) => void;
  onError: (id: string, error: Error) => void;
}

// types/animation.types.ts - Animation data structures
export interface AnimationData {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  ddd: number;
  assets: unknown[];
  layers: unknown[];
}

export interface AnimationFile {
  name: string;
  size: number;
  data: AnimationData;
}

// types/state.types.ts - Application state
export interface PlaybackState {
  isPlaying: boolean;
  isPaused: boolean;
  isStopped: boolean;
  currentFrame: number;
  totalFrames: number;
  speed: number;
  loop: boolean;
  direction: 1 | -1;
}

export interface AppState {
  players: PlayerConfig[];
  animation: AnimationFile | null;
  playback: PlaybackState;
  zoom: number;
  mode: 'global' | 'individual';
}

export interface HistoryState {
  past: AppState[];
  present: AppState;
  future: AppState[];
}

// types/events.types.ts - XState event types
export type AppEvent =
  | { type: 'LOAD_ANIMATION'; data: AnimationData; fileName: string }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'STOP' }
  | { type: 'SEEK'; frame: number }
  | { type: 'SET_SPEED'; speed: number }
  | { type: 'TOGGLE_LOOP' }
  | { type: 'SET_ZOOM'; zoom: number }
  | { type: 'CHANGE_PLAYER'; playerId: string; playerType: PlayerType; version: string }
  | { type: 'TOGGLE_PLAYER'; playerId: string }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'PLAYER_READY'; playerId: string; totalFrames: number }
  | { type: 'PLAYER_FRAME'; playerId: string; frame: number }
  | { type: 'PLAYER_COMPLETE'; playerId: string }
  | { type: 'PLAYER_ERROR'; playerId: string; error: Error };
```

### List of Tasks to be Completed (in order)

```yaml
Task 1: Project Setup and Configuration
UPDATE package.json:
  - Add dependencies:
    - xstate: ^5.18.0
    - @xstate/react: ^4.1.0
    - lottie-web: ^5.13.0
    - @lottiefiles/dotlottie-react: latest
    - canvaskit-wasm: ^0.40.0
  - Add devDependencies:
    - vitest: ^2.0.0
    - @testing-library/react: ^14.0.0
    - @testing-library/user-event: ^14.5.0
    - @vitest/ui: ^2.0.0
    - happy-dom: ^12.10.0
  - Add scripts:
    - test: "vitest"
    - test:ui: "vitest --ui"
    - test:coverage: "vitest --coverage"

CREATE vitest.config.ts:
  - Configure React testing environment
  - Setup happy-dom for DOM simulation
  - Configure coverage thresholds (>80%)

CREATE PLANNING.md:
  - Document architecture decisions
  - State machine design rationale
  - Player integration approach
  - Synchronization strategy

CREATE TASK.md:
  - Initialize with current date
  - Add main feature tasks

Task 2: Create Type Definitions
CREATE types/player.types.ts:
  - Define PlayerType union type
  - Define PlayerConfig interface
  - Define BasePlayerProps interface
  - Export all player-related types

CREATE types/animation.types.ts:
  - Define AnimationData interface (Lottie JSON structure)
  - Define AnimationFile interface
  - Export all animation types

CREATE types/state.types.ts:
  - Define PlaybackState interface
  - Define AppState interface
  - Define HistoryState interface with past/present/future
  - Export all state types

CREATE types/events.types.ts:
  - Define discriminated union for all AppEvent types
  - Use TypeScript 'type' discriminator pattern
  - Export AppEvent and individual event types

CREATE types/index.ts:
  - Re-export all types from type modules
  - Provide single import point

Task 3: Create Constants and Utilities
CREATE constants/players.constants.ts:
  - Define available player types and versions
  - Define default player configurations
  - Export PLAYER_VERSIONS map

CREATE constants/app.constants.ts:
  - Define default playback state
  - Define history size limit (50)
  - Define max file size (10MB)
  - Export all constants

CREATE utils/animation.utils.ts:
  - validateAnimationData(data: unknown): AnimationData
  - calculateFrameFromTime(time: number, frameRate: number): number
  - calculateTimeFromFrame(frame: number, frameRate: number): number
  - Export all utilities

CREATE utils/sync.utils.ts:
  - createSyncLoop(callback: FrameRequestCallback): number
  - cancelSyncLoop(id: number): void
  - debounce<T>(fn: T, delay: number): T
  - Export all utilities

CREATE utils/file.utils.ts:
  - validateFile(file: File): Promise<boolean>
  - parseAnimationFile(file: File): Promise<AnimationData>
  - Export all utilities

CREATE utils/index.ts:
  - Re-export all utilities

Task 4: Build XState Machine
CREATE machines/actions.ts:
  - loadAnimation action
  - play action
  - pause action
  - stop action
  - seek action
  - setSpeed action
  - toggleLoop action
  - changePlayer action
  - undo action (restore from past)
  - redo action (restore from future)
  - Export all actions

CREATE machines/guards.ts:
  - canUndo guard (check past.length > 0)
  - canRedo guard (check future.length > 0)
  - hasAnimation guard
  - Export all guards

CREATE machines/appMachine.types.ts:
  - Define machine context interface
  - Define machine events type
  - Export machine types

CREATE machines/appMachine.ts:
  - Define initial context with HistoryState
  - Define states: idle, loaded, playing, paused, stopped
  - Define transitions for all events
  - Implement snapshot logic for undo/redo
  - Use setup() for actions and guards
  - Export configured machine

CREATE machines/index.ts:
  - Export appMachine
  - Export machine types

Task 5: Create Player Component Wrappers
CREATE components/players/BasePlayer.types.ts:
  - Define shared BasePlayerProps interface
  - Define PlayerHandle interface (methods to expose via ref)
  - Export types

CREATE components/players/LottieWebPlayer.tsx:
  - Accept BasePlayerProps
  - Use lottie.loadAnimation() with proper config
  - Implement play, pause, stop, seek methods
  - Listen to Lottie events (DOMLoaded, enterFrame, complete)
  - Call props callbacks (onReady, onFrame, onComplete, onError)
  - Implement destroy cleanup in useEffect
  - Use React.memo for optimization
  - Export component

CREATE components/players/DotLottiePlayer.tsx:
  - Accept BasePlayerProps
  - Use @lottiefiles/dotlottie-react DotLottieReact component
  - Implement playback control methods
  - Handle dotLottie-specific events
  - Export component

CREATE components/players/SkottiePlayer.tsx:
  - Accept BasePlayerProps
  - Load CanvasKit WASM module
  - Initialize Skottie animation on canvas
  - Implement playback methods using Skottie API
  - Handle WASM lifecycle and cleanup
  - Export component

CREATE components/players/players.utils.ts:
  - getPlayerComponent(type: PlayerType): React.ComponentType
  - Helper functions for player management
  - Export utilities

CREATE components/players/index.ts:
  - Export all player components
  - Export BasePlayerProps and utilities

Task 6: Create UI Components
CREATE components/Header/Header.tsx:
  - Render app title "Multi-player test"
  - Render close button
  - Style with Tailwind CSS
  - Export component

CREATE components/FileUploader/FileUploader.types.ts:
  - Define FileUploaderProps interface
  - Export types

CREATE components/FileUploader/FileUploader.tsx:
  - Render file input (accept .lottie, .json)
  - Validate file on change
  - Parse file and call onLoad callback
  - Show error states
  - Style with Tailwind CSS
  - Export component

CREATE components/PlayerSlot/PlayerSlot.types.ts:
  - Define PlayerSlotProps interface
  - Export types

CREATE components/PlayerSlot/PlayerSlot.tsx:
  - Render player type selector dropdown
  - Render version selector dropdown
  - Render player component based on type
  - Pass playback state to player
  - Handle player events and bubble to parent
  - Style with Tailwind CSS (border, padding)
  - Export component

CREATE components/PlayerGrid/PlayerGrid.types.ts:
  - Define PlayerGridProps interface
  - Export types

CREATE components/PlayerGrid/PlayerGrid.tsx:
  - Render 2x2 grid layout (CSS Grid)
  - Map over 4 player slots
  - Pass player configs and playback state
  - Handle player change events
  - Style with Tailwind CSS
  - Export component

CREATE components/ControlPanel/ControlPanel.types.ts:
  - Define ControlPanelProps interface
  - Export types

CREATE components/ControlPanel/PlaybackControls.tsx:
  - Render play/pause button
  - Render stop button
  - Send PLAY/PAUSE/STOP events to machine
  - Style with Tailwind CSS
  - Export component

CREATE components/ControlPanel/ProgressBar.tsx:
  - Render range slider for seeking
  - Render frame counter (e.g., "18 / 32")
  - Handle slider input (send SEEK event)
  - Update slider value from playback state
  - Style with Tailwind CSS
  - Export component

CREATE components/ControlPanel/SettingsControls.tsx:
  - Render loop toggle button
  - Render speed control (1x button with dropdown)
  - Render zoom controls
  - Send events to machine
  - Style with Tailwind CSS
  - Export component

CREATE components/ControlPanel/UndoRedoControls.tsx:
  - Render undo button (disabled when canUndo is false)
  - Render redo button (disabled when canRedo is false)
  - Send UNDO/REDO events to machine
  - Style with Tailwind CSS
  - Export component

CREATE components/ControlPanel/ControlPanel.tsx:
  - Compose all sub-controls
  - Render horizontal layout at bottom
  - Pass state and send function from machine
  - Style with Tailwind CSS (fixed bottom bar)
  - Export component

Task 7: Integrate State Machine in App
UPDATE src/App.tsx:
  - Import appMachine from machines
  - Use useMachine() hook from @xstate/react
  - Destructure state and send from actor
  - Render Header component
  - Render FileUploader with LOAD_ANIMATION handler
  - Render PlayerGrid with state and send
  - Render ControlPanel with state and send
  - Implement layout with Tailwind CSS
  - Handle undo/redo keyboard shortcuts (Cmd+Z, Cmd+Shift+Z)

Task 8: Implement Synchronization Logic
UPDATE machines/actions.ts:
  - Add synchronization logic in play action
  - Update all players' currentFrame in sync
  - Use requestAnimationFrame pattern

CREATE utils/sync.utils.ts enhancements:
  - syncAllPlayers(players: PlayerInstance[], frame: number): void
  - calculateFrameSync(players: PlayerInstance[]): number
  - Handle frame rate differences between players

UPDATE components/PlayerSlot/PlayerSlot.tsx:
  - Subscribe to sync events
  - Update player via ref when receiving sync updates

Task 9: Add Unit Tests
CREATE tests/setup.ts:
  - Configure vitest globals
  - Mock lottie-web
  - Mock canvaskit-wasm
  - Mock dotlottie-react
  - Setup test utilities

CREATE tests/utils/animation.utils.test.ts:
  - Test validateAnimationData with valid/invalid data
  - Test frame/time conversion functions
  - Aim for >90% coverage

CREATE tests/utils/sync.utils.test.ts:
  - Test debounce functionality
  - Test sync loop creation/cancellation

CREATE tests/utils/file.utils.test.ts:
  - Test file validation (size, extension)
  - Test file parsing

CREATE tests/machines/appMachine.test.ts:
  - Test initial state
  - Test LOAD_ANIMATION transition
  - Test PLAY/PAUSE/STOP transitions
  - Test UNDO/REDO functionality
  - Test guards (canUndo, canRedo)
  - Test history state snapshots

CREATE tests/components/players/LottieWebPlayer.test.tsx:
  - Test component renders
  - Test loadAnimation called with correct config
  - Test play/pause/stop methods
  - Test event callbacks (onReady, onFrame)
  - Test cleanup on unmount

CREATE tests/components/ControlPanel.test.tsx:
  - Test buttons render correctly
  - Test button clicks send correct events
  - Test disabled states (undo/redo)

CREATE tests/integration/synchronization.test.tsx:
  - Test multiple players receive same playback commands
  - Test frame synchronization across players

CREATE tests/integration/undo-redo.test.tsx:
  - Test undo restores previous state
  - Test redo restores future state
  - Test undo/redo with multiple actions

Task 10: Polish and Documentation
UPDATE README.md:
  - Add project overview
  - Add installation instructions
  - Add usage examples
  - Add architecture diagram (text-based)
  - Document state machine states and transitions
  - Document player integration approach
  - Add development commands
  - Add testing instructions

CREATE .env.example:
  - Add any environment variables (if needed)

UPDATE PLANNING.md:
  - Document final architecture
  - Add lessons learned
  - Add performance optimization notes

UPDATE TASK.md:
  - Mark all tasks as completed
  - Add discovered tasks if any

Add sample animation:
  - Download or create a sample .lottie file
  - Place in public/sample-animations/
  - Update README with sample file info

Task 11: Final Validation and Cleanup
Run validation loop (see below):
  - Fix all linting errors
  - Fix all type errors
  - Ensure all tests pass
  - Check bundle size
  - Manual testing in browser

Code review:
  - Check for files >500 lines (split if needed)
  - Remove console.logs
  - Remove unused imports
  - Ensure all components use React.memo where appropriate
  - Ensure all callbacks use useCallback
  - Ensure cleanup in all useEffects
```

### Pseudocode for Key Components

```typescript
// machines/appMachine.ts
import { setup, assign } from 'xstate';
import type { AppEvent, AppState, HistoryState } from '../types';

const initialState: AppState = {
  players: [
    { id: 'player-1', type: 'lottie-web', version: '5.12.2', enabled: true },
    { id: 'player-2', type: 'skottie', version: '0.39.1', enabled: true },
    { id: 'player-3', type: 'lottie-web', version: '5.12.2', enabled: true },
    { id: 'player-4', type: 'lottie-web', version: '5.12.2', enabled: true },
  ],
  animation: null,
  playback: {
    isPlaying: false,
    isPaused: false,
    isStopped: true,
    currentFrame: 0,
    totalFrames: 0,
    speed: 1,
    loop: false,
    direction: 1,
  },
  zoom: 100,
  mode: 'global',
};

const initialContext: HistoryState = {
  past: [],
  present: initialState,
  future: [],
};

export const appMachine = setup({
  types: {
    context: {} as HistoryState,
    events: {} as AppEvent,
  },
  actions: {
    // PATTERN: Save state to history before mutation
    saveSnapshot: assign(({ context }) => ({
      past: [...context.past, context.present].slice(-50), // Keep last 50
      present: context.present,
      future: [], // Clear future on new action
    })),

    // PATTERN: Load animation and update present state
    loadAnimation: assign(({ context, event }) => {
      if (event.type !== 'LOAD_ANIMATION') return context;

      return {
        ...context,
        present: {
          ...context.present,
          animation: {
            name: event.fileName,
            size: 0,
            data: event.data,
          },
        },
      };
    }),

    // PATTERN: Update playback state
    play: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: true,
          isPaused: false,
          isStopped: false,
        },
      },
    })),

    pause: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: false,
          isPaused: true,
        },
      },
    })),

    stop: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: false,
          isPaused: false,
          isStopped: true,
          currentFrame: 0,
        },
      },
    })),

    seek: assign(({ context, event }) => {
      if (event.type !== 'SEEK') return context;

      return {
        ...context,
        present: {
          ...context.present,
          playback: {
            ...context.present.playback,
            currentFrame: event.frame,
          },
        },
      };
    }),

    // PATTERN: Undo - restore from past
    undo: assign(({ context }) => {
      const previous = context.past[context.past.length - 1];
      if (!previous) return context;

      return {
        past: context.past.slice(0, -1),
        present: previous,
        future: [context.present, ...context.future],
      };
    }),

    // PATTERN: Redo - restore from future
    redo: assign(({ context }) => {
      const next = context.future[0];
      if (!next) return context;

      return {
        past: [...context.past, context.present],
        present: next,
        future: context.future.slice(1),
      };
    }),
  },

  guards: {
    canUndo: ({ context }) => context.past.length > 0,
    canRedo: ({ context }) => context.future.length > 0,
    hasAnimation: ({ context }) => context.present.animation !== null,
  },
}).createMachine({
  id: 'app',
  initial: 'idle',
  context: initialContext,

  states: {
    idle: {
      on: {
        LOAD_ANIMATION: {
          target: 'loaded',
          actions: ['saveSnapshot', 'loadAnimation'],
        },
      },
    },

    loaded: {
      initial: 'stopped',

      on: {
        LOAD_ANIMATION: {
          target: 'loaded',
          actions: ['saveSnapshot', 'loadAnimation'],
        },
        CHANGE_PLAYER: {
          actions: ['saveSnapshot', 'changePlayer'],
        },
        UNDO: {
          guard: 'canUndo',
          actions: ['undo'],
        },
        REDO: {
          guard: 'canRedo',
          actions: ['redo'],
        },
      },

      states: {
        stopped: {
          on: {
            PLAY: {
              target: 'playing',
              actions: ['saveSnapshot', 'play'],
            },
          },
        },

        playing: {
          on: {
            PAUSE: {
              target: 'paused',
              actions: ['saveSnapshot', 'pause'],
            },
            STOP: {
              target: 'stopped',
              actions: ['saveSnapshot', 'stop'],
            },
            SEEK: {
              actions: ['saveSnapshot', 'seek'],
            },
          },
        },

        paused: {
          on: {
            PLAY: {
              target: 'playing',
              actions: ['saveSnapshot', 'play'],
            },
            STOP: {
              target: 'stopped',
              actions: ['saveSnapshot', 'stop'],
            },
            SEEK: {
              actions: ['saveSnapshot', 'seek'],
            },
          },
        },
      },
    },
  },
});


// components/players/LottieWebPlayer.tsx
import React, { useEffect, useRef, useCallback } from 'react';
import lottie, { AnimationItem } from 'lottie-web';
import type { BasePlayerProps } from './BasePlayer.types';

export const LottieWebPlayer = React.memo<BasePlayerProps>(({
  id,
  animationData,
  isPlaying,
  currentFrame,
  speed,
  loop,
  onReady,
  onFrame,
  onComplete,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const frameLoopRef = useRef<number>(0);

  // PATTERN: Load animation on mount
  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    try {
      // CRITICAL: Destroy previous animation before loading new one
      if (animationRef.current) {
        animationRef.current.destroy();
      }

      animationRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false, // We'll control loop manually
        autoplay: false,
        animationData,
      });

      // PATTERN: Listen to Lottie events
      animationRef.current.addEventListener('DOMLoaded', () => {
        if (animationRef.current) {
          onReady(id, animationRef.current.totalFrames);
        }
      });

      animationRef.current.addEventListener('complete', () => {
        onComplete(id);
      });

    } catch (error) {
      onError(id, error as Error);
    }

    // CRITICAL: Cleanup on unmount
    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
        animationRef.current = null;
      }
    };
  }, [animationData, id, onReady, onComplete, onError]);

  // PATTERN: Sync playback state
  useEffect(() => {
    if (!animationRef.current) return;

    if (isPlaying) {
      animationRef.current.play();

      // PATTERN: Report frame updates using requestAnimationFrame
      const updateFrame = () => {
        if (animationRef.current && isPlaying) {
          const frame = Math.floor(animationRef.current.currentFrame);
          onFrame(id, frame);
          frameLoopRef.current = requestAnimationFrame(updateFrame);
        }
      };

      frameLoopRef.current = requestAnimationFrame(updateFrame);
    } else {
      animationRef.current.pause();
      cancelAnimationFrame(frameLoopRef.current);
    }

    return () => {
      cancelAnimationFrame(frameLoopRef.current);
    };
  }, [isPlaying, id, onFrame]);

  // PATTERN: Sync current frame (for seeking)
  useEffect(() => {
    if (animationRef.current && !isPlaying) {
      animationRef.current.goToAndStop(currentFrame, true);
    }
  }, [currentFrame, isPlaying]);

  // PATTERN: Sync speed
  useEffect(() => {
    if (animationRef.current) {
      animationRef.current.setSpeed(speed);
    }
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{ minHeight: '200px' }}
    />
  );
});

LottieWebPlayer.displayName = 'LottieWebPlayer';


// components/ControlPanel/ControlPanel.tsx
import React, { useCallback } from 'react';
import { PlaybackControls } from './PlaybackControls';
import { ProgressBar } from './ProgressBar';
import { SettingsControls } from './SettingsControls';
import { UndoRedoControls } from './UndoRedoControls';
import type { ControlPanelProps } from './ControlPanel.types';

export const ControlPanel: React.FC<ControlPanelProps> = ({
  playbackState,
  canUndo,
  canRedo,
  send,
}) => {
  const handlePlay = useCallback(() => {
    send({ type: 'PLAY' });
  }, [send]);

  const handlePause = useCallback(() => {
    send({ type: 'PAUSE' });
  }, [send]);

  const handleStop = useCallback(() => {
    send({ type: 'STOP' });
  }, [send]);

  const handleSeek = useCallback((frame: number) => {
    send({ type: 'SEEK', frame });
  }, [send]);

  const handleUndo = useCallback(() => {
    send({ type: 'UNDO' });
  }, [send]);

  const handleRedo = useCallback(() => {
    send({ type: 'REDO' });
  }, [send]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
      <div className="max-w-screen-xl mx-auto flex items-center gap-4">
        <PlaybackControls
          isPlaying={playbackState.isPlaying}
          onPlay={handlePlay}
          onPause={handlePause}
          onStop={handleStop}
        />

        <ProgressBar
          currentFrame={playbackState.currentFrame}
          totalFrames={playbackState.totalFrames}
          onSeek={handleSeek}
        />

        <SettingsControls
          loop={playbackState.loop}
          speed={playbackState.speed}
          onToggleLoop={() => send({ type: 'TOGGLE_LOOP' })}
          onSetSpeed={(speed) => send({ type: 'SET_SPEED', speed })}
        />

        <UndoRedoControls
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
        />
      </div>
    </div>
  );
};


// App.tsx - Main integration
import { useMachine } from '@xstate/react';
import { appMachine } from './machines/appMachine';
import { Header } from './components/Header';
import { FileUploader } from './components/FileUploader';
import { PlayerGrid } from './components/PlayerGrid';
import { ControlPanel } from './components/ControlPanel';

function App() {
  const [state, send] = useMachine(appMachine);

  // PATTERN: Extract derived state
  const { present } = state.context;
  const canUndo = state.can({ type: 'UNDO' });
  const canRedo = state.can({ type: 'REDO' });

  // PATTERN: Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          send({ type: 'REDO' });
        } else {
          send({ type: 'UNDO' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [send]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header />

      <div className="flex-1 p-6 overflow-auto">
        <FileUploader
          onLoad={(data, fileName) => {
            send({ type: 'LOAD_ANIMATION', data, fileName });
          }}
        />

        <PlayerGrid
          players={present.players}
          animation={present.animation}
          playbackState={present.playback}
          onPlayerChange={(playerId, playerType, version) => {
            send({ type: 'CHANGE_PLAYER', playerId, playerType, version });
          }}
          onPlayerReady={(playerId, totalFrames) => {
            send({ type: 'PLAYER_READY', playerId, totalFrames });
          }}
        />
      </div>

      <ControlPanel
        playbackState={present.playback}
        canUndo={canUndo}
        canRedo={canRedo}
        send={send}
      />
    </div>
  );
}
```

### Integration Points

```yaml
PACKAGE_JSON:
  - dependencies:
      - react: ^18.3.1
      - react-dom: ^18.3.1
      - xstate: ^5.18.0
      - "@xstate/react": ^4.1.0
      - lottie-web: ^5.13.0
      - "@lottiefiles/dotlottie-react": ^1.0.0
      - canvaskit-wasm: ^0.40.0
  - devDependencies:
      - "@vitejs/plugin-react": ^4.3.4
      - typescript: ~5.6.2
      - vite: ^6.0.5
      - vitest: ^2.0.0
      - "@testing-library/react": ^14.0.0
      - "@testing-library/user-event": ^14.5.0
      - "@vitest/ui": ^2.0.0
      - happy-dom: ^12.10.0
      - "@tailwindcss/postcss": ^4.1.17
      - tailwindcss: ^4.1.17
  - scripts:
      - dev: "vite"
      - build: "tsc -b && vite build"
      - preview: "vite preview"
      - test: "vitest"
      - test:ui: "vitest --ui"
      - test:coverage: "vitest --coverage"
      - lint: "eslint ."
      - type-check: "tsc --noEmit"

TSCONFIG:
  - compilerOptions:
      - strict: true
      - target: ES2020
      - module: ESNext
      - moduleResolution: bundler
      - jsx: react-jsx
      - skipLibCheck: true
      - esModuleInterop: true
      - allowImportingTsExtensions: true
      - resolveJsonModule: true
      - isolatedModules: true
      - noEmit: true

VITE_CONFIG:
  - Add test configuration for vitest
  - Configure path aliases if needed

VITEST_CONFIG:
  - environment: happy-dom
  - globals: true
  - coverage provider: v8
  - coverage thresholds: 80%
```

## Validation Loop

### Level 1: Syntax & Style
```bash
# Run these FIRST - fix any errors before proceeding
yarn lint              # ESLint checking
yarn type-check        # TypeScript type checking

# Expected: No errors. If errors, READ the error message and fix.
```

### Level 2: Unit Tests
```bash
# Run tests iteratively until passing
yarn test

# Check coverage
yarn test:coverage

# Expected: All tests pass, >80% coverage
# If failing: Read error, understand root cause, fix code, re-run
```

```typescript
// Example test structure - tests/machines/appMachine.test.ts
import { describe, it, expect } from 'vitest';
import { createActor } from 'xstate';
import { appMachine } from '../../src/machines/appMachine';

describe('appMachine', () => {
  it('should start in idle state', () => {
    const actor = createActor(appMachine);
    actor.start();

    expect(actor.getSnapshot().value).toBe('idle');
    expect(actor.getSnapshot().context.present.animation).toBeNull();
  });

  it('should transition to loaded state when animation is loaded', () => {
    const actor = createActor(appMachine);
    actor.start();

    const mockData = { v: '5.5.0', fr: 30, ip: 0, op: 60 } as any;
    actor.send({ type: 'LOAD_ANIMATION', data: mockData, fileName: 'test.json' });

    expect(actor.getSnapshot().value).toEqual({ loaded: 'stopped' });
    expect(actor.getSnapshot().context.present.animation).not.toBeNull();
  });

  it('should handle PLAY transition', () => {
    const actor = createActor(appMachine);
    actor.start();

    const mockData = { v: '5.5.0', fr: 30, ip: 0, op: 60 } as any;
    actor.send({ type: 'LOAD_ANIMATION', data: mockData, fileName: 'test.json' });
    actor.send({ type: 'PLAY' });

    expect(actor.getSnapshot().value).toEqual({ loaded: 'playing' });
    expect(actor.getSnapshot().context.present.playback.isPlaying).toBe(true);
  });

  it('should support undo/redo', () => {
    const actor = createActor(appMachine);
    actor.start();

    const mockData = { v: '5.5.0', fr: 30, ip: 0, op: 60 } as any;
    actor.send({ type: 'LOAD_ANIMATION', data: mockData, fileName: 'test.json' });

    const beforePlay = actor.getSnapshot().context.present;
    actor.send({ type: 'PLAY' });

    // Undo should restore previous state
    actor.send({ type: 'UNDO' });
    expect(actor.getSnapshot().context.present).toEqual(beforePlay);

    // Redo should restore playing state
    actor.send({ type: 'REDO' });
    expect(actor.getSnapshot().context.present.playback.isPlaying).toBe(true);
  });

  it('should not allow undo when past is empty', () => {
    const actor = createActor(appMachine);
    actor.start();

    const snapshot = actor.getSnapshot();
    expect(snapshot.can({ type: 'UNDO' })).toBe(false);
  });
});
```

### Level 3: Integration Test
```bash
# Start the development server
yarn dev

# Open browser to http://localhost:5173

# Manual test checklist:
# 1. Upload a .lottie or .json file
# 2. Verify all 4 players load the animation
# 3. Click Play - all players should play in sync
# 4. Click Pause - all players should pause
# 5. Drag seek slider - all players should seek to same frame
# 6. Change player type in one slot - verify new player loads
# 7. Click Undo - verify state reverts
# 8. Click Redo - verify state moves forward
# 9. Test keyboard shortcuts (Cmd+Z, Cmd+Shift+Z)
# 10. Check console for errors or warnings

# Expected: All functionality works smoothly with no errors
```

### Level 4: Build Validation
```bash
# Build the production bundle
yarn build

# Preview the production build
yarn preview

# Check bundle size
ls -lh dist/assets/

# Expected:
# - Build succeeds with no errors
# - Bundle size is reasonable (<1MB for main chunk)
# - Preview works identically to dev mode
```

## Final Validation Checklist
- [ ] All tests pass: `yarn test`
- [ ] No linting errors: `yarn lint`
- [ ] No type errors: `yarn type-check`
- [ ] Build succeeds: `yarn build`
- [ ] Manual browser test successful (all checklist items)
- [ ] All players load and render animations
- [ ] Global controls synchronize all players
- [ ] Individual player controls work correctly
- [ ] Undo/redo functionality works
- [ ] File upload validation works (size, format)
- [ ] No console errors or warnings
- [ ] No memory leaks (players destroyed on unmount)
- [ ] Responsive layout works on different screen sizes
- [ ] README.md updated with complete usage instructions
- [ ] PLANNING.md documents architecture decisions
- [ ] TASK.md tracks all completed tasks
- [ ] No files exceed 500 lines (split if needed)
- [ ] All components use proper TypeScript types
- [ ] All effects have proper cleanup
- [ ] Performance is acceptable (no jank during playback)

---

## Anti-Patterns to Avoid
- ❌ Don't create new patterns when existing ones work
- ❌ Don't skip validation because "it should work"
- ❌ Don't ignore failing tests - fix them
- ❌ Don't use `any` type - be explicit with types
- ❌ Don't hardcode values that should be in config/constants
- ❌ Don't catch all exceptions without re-throwing or logging
- ❌ Don't forget to destroy/cleanup player instances
- ❌ Don't mutate state directly - always use immutable updates
- ❌ Don't skip undo/redo snapshot when state changes
- ❌ Don't forget to export types from index.ts files
- ❌ Don't mix CommonJS and ES modules syntax
- ❌ Don't create files longer than 500 lines (see CLAUDE.md)
- ❌ Don't add console.logs in production code
- ❌ Don't skip React.memo for expensive components
- ❌ Don't forget useCallback for handlers passed to children
- ❌ Don't skip cleanup in useEffect hooks
- ❌ Don't assume player APIs are identical - they have different methods
- ❌ Don't load WASM modules synchronously - always handle async loading
- ❌ Don't skip file validation - always validate before parsing

---

## Confidence Score: 7/10

**High confidence due to:**
- Clear XState v5 documentation with React patterns
- Well-documented Lottie player libraries
- Established component composition patterns
- Strong TypeScript type system
- Comprehensive validation gates
- Clear UI mockup for reference

**Medium uncertainty on:**
- Skottie/CanvasKit WASM integration complexity (less mature than lottie-web)
- Frame synchronization precision across different players (may require fine-tuning)
- Performance with 4 simultaneous players (may need optimization)
- Edge cases with different animation file formats
- Undo/redo performance with large state snapshots (may need optimization)

**Mitigation strategies:**
- Start with lottie-web and dotlottie-web first (better docs)
- Implement Skottie last with more research/testing
- Use requestAnimationFrame for smooth synchronization
- Implement debouncing for rapid state changes
- Limit history size to 50 snapshots
- Add performance monitoring during development
- Progressive enhancement approach (basic features first)

The PRP provides sufficient context for one-pass implementation of core features, with clear fallback strategies for complex areas.