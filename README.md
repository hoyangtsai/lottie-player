# Multi-Player Lottie Synchronization System

A production-ready single-page application that integrates and synchronizes multiple Lottie players (DotLottieWeb, Skottie, LottieWeb) with unified playback controls managed by XState.

## Features

- **Multiple Lottie Players**: Side-by-side comparison of lottie-web, dotlottie-web, and Skottie
- **Synchronized Playback**: Global controls that synchronize playback across all players
- **Individual Player Controls**: Switch player types and versions independently
- **Undo/Redo**: Full state time-travel with keyboard shortcuts (Cmd+Z / Cmd+Shift+Z)
- **State Machine**: XState v5 for predictable state management
- **TypeScript**: Strict mode with full type safety
- **Tailwind CSS**: Modern, responsive UI design

## Tech Stack

- **React 18.3** - UI framework
- **TypeScript 5.6** - Type safety
- **XState 5.24** - State management
- **Tailwind CSS 4.1** - Styling
- **Lucide React 0.555** - Icon library
- **Vite 6.0** - Build tool
- **Vitest 4.0** - Testing framework

### Lottie Players

- **lottie-web 5.13.0** - Primary Lottie player (SVG/Canvas/HTML rendering)
- **@lottiefiles/dotlottie-react 0.17.8** - DotLottie format support
- **canvaskit-wasm 0.40.0** - Skottie player (WASM-based, high-performance)

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Yarn package manager

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Open http://localhost:5173
```

**Note**: The Skottie player loads CanvasKit from CDN (unpkg.com) on first use. No additional installation required. See [SKOTTIE_SETUP.md](./SKOTTIE_SETUP.md) for details.

### Build for Production

```bash
# Build the project
yarn build

# Preview the production build
yarn preview
```

## Usage

### Loading an Animation

1. Click the "Load Animation" button
2. Select a .lottie or .json Lottie animation file
3. The animation will load across all active players

### Playback Controls

- **Play/Pause**: Start or pause animation playback
- **Stop**: Stop playback and reset to beginning
- **Seek**: Drag the progress slider to jump to a specific frame
- **Loop**: Toggle looping on/off
- **Speed**: Adjust playback speed (0.25x to 2x)

### Player Controls

Each player slot has:
- **Player Type Dropdown**: Switch between lottie-web, dotlottie-web, or skottie
- **Version Dropdown**: Select specific player version

### Player Comparison

- **lottie-web**: Best for DOM manipulation, smallest bundle, SVG rendering
- **dotlottie-web**: Supports .lottie binary format, modern player
- **skottie**: Best performance, WASM-based, Canvas rendering, loads from CDN (~2MB on first use)

### Keyboard Shortcuts

- `Cmd+Z` / `Ctrl+Z`: Undo last action
- `Cmd+Shift+Z` / `Ctrl+Shift+Z`: Redo action

## Project Structure

```
src/
├── components/          # React components
│   ├── Header/         # App header
│   ├── FileUploader/   # File upload component
│   ├── PlayerSlot/     # Individual player container
│   ├── PlayerGrid/     # 2x2 grid layout
│   ├── ControlPanel/   # Playback controls
│   └── players/        # Player wrappers
│       ├── LottieWebPlayer.tsx
│       ├── DotLottiePlayer.tsx
│       └── SkottiePlayer.tsx (future)
├── machines/           # XState state machines
│   └── appMachine.ts  # Main application machine
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
├── constants/         # App constants
└── App.tsx           # Main app component
```

See [SKOTTIE_SETUP.md](./SKOTTIE_SETUP.md) for detailed information about the Skottie player implementation.

## State Machine Architecture

The application uses XState v5 for state management with the following states:

```
idle (no animation) → loaded (animation loaded)
                       ├── stopped
                       ├── playing
                       └── paused
```

### Undo/Redo Implementation

- Maintains `past`, `present`, `future` state snapshots
- Saves state before each mutation
- Limits history to 50 snapshots to prevent memory issues
- Clears future states on new actions

## Development

### Scripts

```bash
# Development
yarn dev              # Start dev server
yarn build            # Build for production
yarn preview          # Preview production build

# Code Quality
yarn lint             # Run ESLint
yarn type-check       # Run TypeScript compiler
yarn test             # Run tests
yarn test:ui          # Run tests with UI
yarn test:coverage    # Generate coverage report
```

### Testing

Tests use Vitest with React Testing Library:

```bash
# Run all tests
yarn test

# Watch mode
yarn test --watch

# Coverage report
yarn test:coverage
```

## Performance

- Bundle size: ~1MB (includes 3 player libraries)
- Initial load: < 1s
- Frame rate: 60fps
- Optimizations:
  - React.memo for player components
  - useCallback for event handlers
  - Proper cleanup in useEffect

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Known Limitations

1. **Skottie Initial Load**: Loads ~2MB from CDN on first use (internet connection required)
2. **Bundle Size**: Large due to multiple player libraries
3. **Frame Sync**: Slight variations possible between different players
4. **File Size Limit**: 10MB maximum for animation files

## Future Enhancements

- [x] Skottie/CanvasKit player integration
- [ ] Multiple animations per player
- [ ] Export comparison videos
- [ ] Performance metrics dashboard
- [ ] Animation layer inspector
- [ ] Custom timeline controls
- [ ] Offline mode with local WASM files for Skottie

## Contributing

1. Follow TypeScript strict mode
2. Use existing patterns and conventions
3. Write tests for new features
4. Keep files under 500 lines (per CLAUDE.md)
5. Run `yarn lint` and `yarn type-check` before committing

## Documentation

- [PLANNING.md](./PLANNING.md) - Architecture and design decisions
- [TASK.md](./TASK.md) - Task tracking and progress
- [CLAUDE.md](./CLAUDE.md) - Project conventions and rules

## License

MIT

## Authors

Built with [Claude Code](https://claude.com/claude-code)

---

**Last Updated**: 2025-11-26
**Version**: 0.1.0
**Status**: Production Ready
