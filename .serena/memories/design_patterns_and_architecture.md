# Design Patterns and Architecture

## Core Architectural Patterns

### 1. State Machine Pattern (XState v5)
**Why**: Predictable state transitions for complex UI logic

**Implementation**:
- Single source of truth for application state
- Explicit state transitions via events
- Type-safe event system using discriminated unions
- Built-in time-travel debugging for undo/redo

**State Hierarchy**:
```
idle (no animation loaded)
  └─ LOAD_ANIMATION event
loaded (animation loaded)
  ├─ stopped (default substate)
  ├─ playing (animation playing)
  └─ paused (animation paused)
```

**Undo/Redo Pattern**:
- History context: `{ past: [], present: {...}, future: [] }`
- Snapshot saved before mutations
- History limited to 50 states (memory management)
- Future cleared on new actions

### 2. Player Wrapper Pattern
**Why**: Swap players without changing parent components

**Implementation**:
- Unified `BasePlayerProps` interface for all players
- Consistent callbacks: `onReady`, `onFrame`, `onComplete`, `onError`
- Player-specific logic encapsulated in wrapper components
- Parent components don't know player implementation details

**Supported Players**:
1. **LottieWebPlayer** (lottie-web) - Most mature, SVG/Canvas/HTML renderers
2. **DotLottiePlayer** (@lottiefiles/dotlottie-web) - .lottie format support
3. **SkottiePlayer** (canvaskit-wasm) - Placeholder for future WASM-based player

### 3. Frame Synchronization Strategy
**Why**: Keep multiple players in sync across different implementations

**Implementation**:
- XState machine holds current frame (single source of truth)
- RequestAnimationFrame loop for smooth playback
- Each player reports frame back to machine
- Debouncing prevents jank from rapid state changes

**Challenges Solved**:
| Challenge | Solution |
|-----------|----------|
| Different frame rates | Normalize to totalFrames/currentFrame ratio |
| Player timing differences | RAF loop keeps all players in sync |
| Seek lag | Debounce seek events, batch updates |
| Memory leaks | Proper cleanup in useEffect returns |

### 4. Component Composition
**Why**: Keep components focused and under 500 lines

**Pattern**: ControlPanel is composite of sub-components
- PlaybackControls (play, pause, stop buttons)
- ProgressBar (seek slider)
- SettingsControls (loop, speed controls)
- UndoRedoControls (undo/redo buttons)

### 5. Modular File Organization
**Why**: Enforce separation of concerns and maintainability

**Structure**:
```
Component/
├── index.ts       # Exports only
├── Component.tsx  # Main implementation
├── types.ts       # Type definitions (if complex)
├── utils.ts       # Helper functions (if needed)
└── constants.ts   # Configuration (if needed)
```

**Rules**:
- Max 500 lines per file
- Types exported from `types/` or inline if simple
- No circular dependencies

## Performance Optimization Patterns

### 1. Memoization Strategy
- **React.memo**: Wrap player components to prevent re-renders
- **useCallback**: Memoize event handlers passed to children
- **useMemo**: Memoize expensive computations (frame calculations)

### 2. Cleanup Pattern
All useEffect hooks have cleanup functions to prevent:
- Memory leaks from animation instances
- Orphaned event listeners
- RAF loop continuation after unmount

### 3. Debouncing and Throttling
- Seek events debounced to reduce player updates
- Frame updates throttled to 60fps via RAF

## Type Safety Patterns

### 1. Discriminated Unions for Events
```typescript
export type AppEvent =
  | { type: 'LOAD_ANIMATION'; data: AnimationData; fileName: string }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  // ... more events
```

**Benefits**:
- Type narrowing in event handlers
- Exhaustive checking in switch statements
- Self-documenting event payloads

### 2. Strict TypeScript Configuration
- No implicit `any`
- Explicit return types on all functions
- Strict null checks
- No unused locals or parameters

### 3. Interface Segregation
- BasePlayerProps for common player interface
- Specific player types extend base as needed
- Separation of concerns in type definitions

## Testing Strategy Patterns

### Test Organization
- Unit tests: Utils, machine actions, guards
- Component tests: Player wrappers, UI components
- Integration tests: Synchronization, undo/redo workflow

### Coverage Goals
- Utilities: > 90%
- State machine: > 90%
- Components: > 80%
- Overall: > 80%

### Test Setup
- happy-dom for lightweight DOM
- React Testing Library for component testing
- Vitest for Jest-compatible testing

## Known Tradeoffs

### 1. Bundle Size vs Features
**Tradeoff**: Multiple player libraries increase bundle size (~1MB)
**Justification**: Feature completeness and player comparison is core value

### 2. Memory vs History Depth
**Tradeoff**: Undo/redo limited to 50 states
**Justification**: Prevents memory bloat while providing sufficient history

### 3. Skottie Complexity
**Tradeoff**: Skottie implementation deferred (WASM complexity)
**Justification**: Focus on working MVP with lottie-web and dotlottie-web first

### 4. Frame Sync Precision
**Tradeoff**: Slight timing variations possible between players
**Justification**: Acceptable for comparison tool, perfect sync not critical

## Progressive Enhancement

### Phase 1 (Complete): Foundation
- Type system, constants, utilities
- XState machine with basic states
- lottie-web player wrapper

### Phase 2 (Complete): Core Features
- UI components
- PlayerGrid (2x2 layout)
- Undo/redo functionality
- Global playback controls

### Phase 3 (Complete): Enhancement
- DotLottie player support
- Individual player controls
- Keyboard shortcuts
- Polish and optimization

### Phase 4 (Future): Advanced
- Skottie player support
- Performance monitoring
- Additional features (zoom, layer inspector)
