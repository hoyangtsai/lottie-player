# Multi-Player Lottie Synchronization System - Planning Document

## Architecture Overview

This document outlines the architecture decisions, design rationale, and implementation strategy for the multi-player Lottie synchronization system.

## System Architecture

### High-Level Design

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                             │
│                    (Main Container)                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           XState Machine (appMachine)               │   │
│  │  - Manages global application state                 │   │
│  │  - Handles undo/redo with history snapshots         │   │
│  │  - Coordinates player synchronization               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │    Header     │  │ FileUploader │  │ ControlPanel │    │
│  └───────────────┘  └──────────────┘  └──────────────┘    │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              PlayerGrid (2x2 Grid)                  │   │
│  │  ┌────────────┐  ┌────────────┐                     │   │
│  │  │ PlayerSlot │  │ PlayerSlot │                     │   │
│  │  │  - Type    │  │  - Type    │                     │   │
│  │  │  - Version │  │  - Version │                     │   │
│  │  │  - Player  │  │  - Player  │                     │   │
│  │  └────────────┘  └────────────┘                     │   │
│  │  ┌────────────┐  ┌────────────┐                     │   │
│  │  │ PlayerSlot │  │ PlayerSlot │                     │   │
│  │  └────────────┘  └────────────┘                     │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## State Management Design

### XState v5 Machine

We use XState v5 for state management with the following rationale:

1. **Predictable State Transitions**: State machines make complex UI logic explicit and testable
2. **Time-Travel Debugging**: Built-in support for undo/redo through context history
3. **Type Safety**: Excellent TypeScript integration with full type inference
4. **Scalability**: Can handle complex async workflows and edge cases

### State Machine Structure

```
┌──────┐
│ idle │  (No animation loaded)
└───┬──┘
    │ LOAD_ANIMATION
    ▼
┌────────┐
│ loaded │  (Animation loaded, has substates)
└────┬───┘
     │
     ├─► stopped  (default)
     ├─► playing  (animation playing)
     └─► paused   (animation paused)
```

### Undo/Redo Implementation

- **History Context**: `{ past: [], present: {...}, future: [] }`
- **Snapshot on Actions**: Save state before mutations
- **History Limit**: Keep last 50 states to prevent memory issues
- **Clear Future**: On new action, clear future states

## Player Integration Strategy

### Supported Players

1. **lottie-web** (Primary)
   - Most mature and feature-complete
   - SVG/Canvas/HTML renderer options
   - Largest community support

2. **@lottiefiles/dotlottie-web** (Secondary)
   - Supports .lottie format
   - Modern player with additional features
   - Official LottieFiles implementation

3. **Skottie/CanvasKit** (Tertiary - Future)
   - High-performance WASM-based player
   - Skia rendering engine
   - More complex integration (async WASM loading)

### Player Wrapper Pattern

Each player is wrapped in a React component with a unified interface:

```typescript
interface BasePlayerProps {
  id: string;
  animationData: AnimationData | null;
  isPlaying: boolean;
  currentFrame: number;
  speed: number;
  loop: boolean;
  onReady: (id: string, totalFrames: number) => void;
  onFrame: (id: string, frame: number) => void;
  onComplete: (id: string) => void;
  onError: (id: string, error: Error) => void;
}
```

This abstraction allows:
- Swapping players without changing parent components
- Consistent API across different player implementations
- Easier testing with mocks

## Synchronization Strategy

### Frame Synchronization

1. **Single Source of Truth**: XState machine holds current frame
2. **RequestAnimationFrame**: Update loop for smooth playback
3. **Frame Reporting**: Each player reports its frame back to machine
4. **Debouncing**: Prevent jank from rapid state changes

### Challenges and Solutions

| Challenge | Solution |
|-----------|----------|
| Different frame rates | Normalize to totalFrames/currentFrame ratio |
| Player timing differences | Use RAF loop to keep all players in sync |
| Seek lag | Debounce seek events, batch updates |
| Memory leaks | Proper cleanup in useEffect returns |

## Component Modularity

### File Organization

Following CLAUDE.md rules:
- **Max 500 lines per file**
- **Module structure**: Each component has index.ts, component.tsx, types.ts
- **Separation of concerns**: Utils, constants, and types in separate files

### Component Breakdown

```
components/
├── Header/           (Simple - title and close button)
├── FileUploader/     (File input with validation)
├── PlayerGrid/       (2x2 grid layout)
├── PlayerSlot/       (Individual player container with controls)
├── players/          (Player wrappers)
│   ├── LottieWebPlayer.tsx
│   ├── DotLottiePlayer.tsx
│   └── SkottiePlayer.tsx (future)
└── ControlPanel/     (Composite of sub-components)
    ├── PlaybackControls.tsx
    ├── ProgressBar.tsx
    ├── SettingsControls.tsx
    └── UndoRedoControls.tsx
```

## Type System Design

### Discriminated Unions

Events use TypeScript discriminated unions for type safety:

```typescript
export type AppEvent =
  | { type: 'LOAD_ANIMATION'; data: AnimationData; fileName: string }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  // ...
```

### Strict Mode Compliance

- All functions have explicit return types
- No implicit 'any' allowed
- Strict null checks enabled
- Proper error handling with typed exceptions

## Performance Considerations

### Optimization Strategies

1. **React.memo**: Wrap player components to prevent unnecessary re-renders
2. **useCallback**: Memoize event handlers passed to children
3. **useMemo**: Memoize expensive computations (if needed)
4. **Cleanup**: Proper effect cleanup to prevent memory leaks

### Performance Targets

- Initial load: < 1s
- Player switch: < 500ms
- Frame update: 60fps (16.6ms per frame)
- Bundle size: < 1MB (main chunk)

## Testing Strategy

### Test Coverage Goals

- Utilities: > 90%
- State machine: > 90%
- Components: > 80%
- Overall: > 80%

### Test Types

1. **Unit Tests**: Utils, machine actions, guards
2. **Component Tests**: Player wrappers, UI components
3. **Integration Tests**: Player synchronization, undo/redo workflow
4. **Manual Tests**: Browser testing with real animations

## Progressive Implementation

### Phase 1: Foundation (MVP)
- [x] Setup and configuration
- [x] Type system
- [ ] Constants and utilities
- [ ] XState machine with basic states
- [ ] lottie-web player wrapper

### Phase 2: Core Features
- [ ] UI components (Header, FileUploader, ControlPanel)
- [ ] PlayerGrid and PlayerSlot
- [ ] Undo/redo functionality
- [ ] Global playback controls

### Phase 3: Enhancement
- [ ] DotLottie player support
- [ ] Individual player controls
- [ ] Keyboard shortcuts
- [ ] Polish and optimization

### Phase 4: Advanced (Future)
- [ ] Skottie player support
- [ ] Performance monitoring
- [ ] Additional features (speed control, zoom)

## Known Limitations and Tradeoffs

1. **Skottie Complexity**: WASM loading is async and more complex - implement last
2. **Frame Sync Precision**: Different players may have slight timing variations
3. **Memory Usage**: History snapshots increase memory - limit to 50
4. **Bundle Size**: Multiple player libraries increase bundle size

## Success Metrics

- All core features working without errors
- Smooth synchronization across players
- Undo/redo working correctly
- No memory leaks
- TypeScript strict mode with no errors
- All tests passing
- Clean, maintainable code structure

## Future Enhancements

1. Multiple animation support (load different animations per player)
2. Export comparison videos
3. Performance metrics dashboard
4. Additional player types
5. Custom timeline controls
6. Animation layer inspector

---

**Last Updated**: 2025-11-26
**Version**: 0.1.0
**Status**: In Development
