name: "TypeScript Component System: Lottie Player with Controls Sub-Component"
description: |

## Purpose
Build a TypeScript-based component system where a primary Lottie Player component uses the Lottie Web library and has a Controls sub-component for playback management. This demonstrates component composition patterns with external library integrations.

## Core Principles
1. **Context is King**: Include ALL necessary documentation, examples, and caveats
2. **Validation Loops**: Provide executable tests/lints the AI can run and fix
3. **Information Dense**: Use keywords and patterns from the codebase
4. **Progressive Success**: Start simple, validate, then enhance

---

## Goal
Create a production-ready component system where users can embed and control Lottie animations. The Player component should handle animation rendering and have a Controls sub-component for play/pause/seek functionality. The system should support TypeScript strict mode and modern bundlers.

## Why
- **Business value**: Provides reusable animation player for web applications
- **Integration**: Demonstrates advanced TypeScript component composition patterns
- **Problems solved**: Reduces manual work for implementing Lottie animations with controls

## What
A component library where:
- Users can embed Lottie animations via a simple API
- Player component renders animations using Lottie Web
- Controls component provides UI for playback management
- Components communicate via events and callbacks
- Fully typed with TypeScript strict mode

### Success Criteria
- [ ] Player component successfully renders Lottie animations
- [ ] Controls component manages playback state
- [ ] Player and Controls components communicate properly
- [ ] All components are fully typed with TypeScript
- [ ] All tests pass and code meets quality standards
- [ ] Bundle size is optimized

## All Needed Context

### Documentation & References
```yaml
# MUST READ - Include these in your context window
- url: https://airbnb.io/lottie/#/web
  why: Core Lottie Web library API
  
- url: https://github.com/airbnb/lottie-web/wiki/Animation-options
  why: Animation configuration and methods
  
- url: https://www.typescriptlang.org/docs/handbook/2/objects.html
  why: TypeScript interface patterns for component props
  
- url: https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent
  why: Custom events for component communication
  
- file: examples/player/player.ts
  why: Pattern for component creation and lifecycle
  
- file: examples/components/controls.ts
  why: Controls component structure and event handling
  
- file: examples/types/index.ts
  why: TypeScript type definitions pattern

- url: https://github.com/LottieFiles/lottie-player
  why: Reference implementation patterns
```

### Current Codebase tree
```bash
.
├── src/
│   ├── index.ts
│   └── utils/
│       └── helpers.ts
├── examples/
│   ├── basic.html
│   └── advanced.html
├── PRPs/
│   └── templates/
│       └── prp_base.md
├── CLAUDE.md
├── package.json
├── tsconfig.json
└── README.md
```

### Desired Codebase tree with files to be added
```bash
.
├── src/
│   ├── index.ts                    # Main exports
│   ├── player/
│   │   ├── index.ts               # Player component export
│   │   ├── player.ts              # Main player logic
│   │   ├── controls.ts            # Controls sub-component
│   │   └── player.types.ts        # Player-specific types
│   ├── types/
│   │   ├── index.ts               # Type exports
│   │   ├── common.types.ts        # Shared types
│   │   └── events.types.ts        # Event types
│   ├── utils/
│   │   ├── index.ts               # Utility exports
│   │   ├── animation.ts           # Animation helpers
│   │   └── dom.ts                 # DOM manipulation helpers
│   └── constants/
│       ├── index.ts               # Constants export
│       └── player.constants.ts    # Player constants
├── tests/
│   ├── setup.ts                   # Test setup
│   ├── player/
│   │   ├── player.test.ts         # Player component tests
│   │   └── controls.test.ts       # Controls component tests
│   ├── utils/
│   │   ├── animation.test.ts      # Animation utility tests
│   │   └── dom.test.ts            # DOM utility tests
│   └── integration/
│       └── player-controls.test.ts # Integration tests
├── examples/
│   ├── basic.html                 # Basic usage example
│   ├── advanced.html              # Advanced usage example
│   └── with-controls.html         # Controls example
├── dist/                          # Build output
├── .env.example                   # Environment template (if needed)
├── package.json                   # Updated dependencies
├── tsconfig.json                  # TypeScript config
├── jest.config.js                 # Jest configuration
├── rollup.config.js               # Bundler config
└── README.md                      # Comprehensive documentation
```

### Known Gotchas & Library Quirks
```typescript
// CRITICAL: Lottie Web must be loaded before initializing player
// CRITICAL: Animation container must have dimensions set before load
// CRITICAL: Memory leaks if animations aren't destroyed properly on unmount
// CRITICAL: Some Lottie features require specific renderer (svg/canvas/html)
// CRITICAL: Event listeners must be removed to prevent memory leaks
// CRITICAL: Always use strict TypeScript mode - no implicit any
// CRITICAL: Custom events must be properly typed for type safety
// CRITICAL: Lottie animation data can be JSON or URL - handle both cases
```

## Implementation Blueprint

### Data models and structure

```typescript
// types/common.types.ts - Core data structures
export type RendererType = 'svg' | 'canvas' | 'html';

export interface LottieAnimationData {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  layers: unknown[];
}

export interface PlayerConfig {
  container: HTMLElement;
  renderer?: RendererType;
  loop?: boolean;
  autoplay?: boolean;
  animationData?: LottieAnimationData;
  path?: string;
  name?: string;
}

export interface PlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  isStopped: boolean;
  currentFrame: number;
  totalFrames: number;
  direction: 1 | -1;
  speed: number;
}

export interface ControlsConfig {
  showPlayPause?: boolean;
  showProgress?: boolean;
  showSpeed?: boolean;
  showLoop?: boolean;
  theme?: 'light' | 'dark';
}

// types/events.types.ts - Event types
export interface PlayerEventMap {
  'player:ready': { totalFrames: number };
  'player:play': { currentFrame: number };
  'player:pause': { currentFrame: number };
  'player:stop': { currentFrame: number };
  'player:frame': { currentFrame: number; totalFrames: number };
  'player:complete': { direction: number };
  'player:error': { error: Error };
}

export type PlayerEventType = keyof PlayerEventMap;
export type PlayerEventHandler<T extends PlayerEventType> = (
  event: CustomEvent<PlayerEventMap[T]>
) => void;
```

### List of tasks to be completed

```yaml
Task 1: Setup Project Configuration
UPDATE package.json:
  - Add dependencies: lottie-web, typescript, jest, @types/jest
  - Add scripts: build, test, lint, type-check
  - Configure module type and exports

CREATE tsconfig.json:
  - Enable strict mode
  - Configure module resolution
  - Set target to ES2020

CREATE jest.config.js:
  - Configure TypeScript support
  - Setup test environment (jsdom)
  - Configure coverage thresholds

Task 2: Implement Type Definitions
CREATE types/common.types.ts:
  - Define PlayerConfig interface
  - Define PlayerState interface
  - Define ControlsConfig interface
  - Export all types

CREATE types/events.types.ts:
  - Define PlayerEventMap interface
  - Define event handler types
  - Use discriminated unions for type safety

Task 3: Create Utility Functions
CREATE utils/animation.ts:
  - Validate animation data structure
  - Calculate frame from time
  - Calculate time from frame
  - Handle animation data loading

CREATE utils/dom.ts:
  - Create element with classes
  - Set element styles
  - Dispatch custom events with proper typing

Task 4: Implement Player Component
CREATE player/player.ts:
  - Initialize Lottie animation
  - Manage player state
  - Implement play/pause/stop methods
  - Emit typed custom events
  - Handle cleanup/destroy

Task 5: Implement Controls Sub-Component
CREATE player/controls.ts:
  - Create controls UI elements
  - Listen to player events
  - Update UI based on player state
  - Dispatch control actions to player
  - Support theming

Task 6: Create Main Exports
CREATE src/index.ts:
  - Export Player class
  - Export Controls class
  - Export all types
  - Export constants
  - Provide factory functions

Task 7: Add Comprehensive Tests
CREATE tests/:
  - Mock Lottie Web library
  - Test player lifecycle
  - Test controls interaction
  - Test event communication
  - Integration tests

Task 8: Create Documentation and Examples
UPDATE README.md:
  - Installation instructions
  - Basic usage examples
  - API documentation
  - TypeScript usage examples

CREATE examples/:
  - Basic player example
  - Player with controls example
  - Advanced configuration example
```

### Per task pseudocode

```typescript
// Task 4: Player Component
export class LottiePlayer extends EventTarget {
  private animation: AnimationItem | null = null;
  private config: Required<PlayerConfig>;
  private state: PlayerState;
  
  constructor(config: PlayerConfig) {
    super();
    
    // PATTERN: Validate config before initialization
    this.config = this.validateAndNormalizeConfig(config);
    this.state = this.createInitialState();
    
    // CRITICAL: Don't initialize until DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }
  
  private async init(): Promise<void> {
    try {
      // GOTCHA: Container must have dimensions
      this.validateContainer(this.config.container);
      
      // PATTERN: Load animation with error handling
      this.animation = lottie.loadAnimation({
        container: this.config.container,
        renderer: this.config.renderer,
        loop: this.config.loop,
        autoplay: this.config.autoplay,
        animationData: this.config.animationData,
        path: this.config.path,
      });
      
      // CRITICAL: Setup event listeners for Lottie events
      this.setupLottieEventListeners();
      
      // PATTERN: Emit typed custom event
      this.dispatchTypedEvent('player:ready', {
        totalFrames: this.animation.totalFrames,
      });
    } catch (error) {
      this.dispatchTypedEvent('player:error', { error: error as Error });
    }
  }
  
  public play(): void {
    if (!this.animation) throw new Error('Animation not loaded');
    
    this.animation.play();
    this.state.isPlaying = true;
    this.state.isPaused = false;
    
    this.dispatchTypedEvent('player:play', {
      currentFrame: this.animation.currentFrame,
    });
  }
  
  public pause(): void {
    if (!this.animation) throw new Error('Animation not loaded');
    
    this.animation.pause();
    this.state.isPlaying = false;
    this.state.isPaused = true;
    
    this.dispatchTypedEvent('player:pause', {
      currentFrame: this.animation.currentFrame,
    });
  }
  
  // CRITICAL: Clean up to prevent memory leaks
  public destroy(): void {
    if (this.animation) {
      this.animation.destroy();
      this.animation = null;
    }
    
    // Remove all event listeners
    this.removeAllEventListeners();
  }
  
  // PATTERN: Type-safe event dispatcher
  private dispatchTypedEvent<T extends PlayerEventType>(
    type: T,
    detail: PlayerEventMap[T]
  ): void {
    const event = new CustomEvent(type, { detail });
    this.dispatchEvent(event);
  }
}

// Task 5: Controls Sub-Component
export class PlayerControls {
  private player: LottiePlayer;
  private container: HTMLElement;
  private config: Required<ControlsConfig>;
  private elements: ControlElements;
  
  constructor(player: LottiePlayer, config?: ControlsConfig) {
    this.player = player;
    this.config = this.normalizeConfig(config);
    
    // PATTERN: Create and inject controls UI
    this.container = this.createControlsContainer();
    this.elements = this.createControlElements();
    
    // CRITICAL: Listen to player events
    this.setupPlayerEventListeners();
    
    // PATTERN: Setup control event handlers
    this.setupControlEventHandlers();
  }
  
  private setupPlayerEventListeners(): void {
    // PATTERN: Type-safe event listeners
    this.player.addEventListener('player:play', ((e: CustomEvent<PlayerEventMap['player:play']>) => {
      this.updatePlayPauseButton('pause');
    }) as EventListener);
    
    this.player.addEventListener('player:pause', ((e: CustomEvent<PlayerEventMap['player:pause']>) => {
      this.updatePlayPauseButton('play');
    }) as EventListener);
    
    this.player.addEventListener('player:frame', ((e: CustomEvent<PlayerEventMap['player:frame']>) => {
      this.updateProgressBar(e.detail.currentFrame, e.detail.totalFrames);
    }) as EventListener);
  }
  
  private setupControlEventHandlers(): void {
    if (this.elements.playPauseButton) {
      this.elements.playPauseButton.addEventListener('click', () => {
        // PATTERN: Delegate to player
        if (this.player.isPlaying()) {
          this.player.pause();
        } else {
          this.player.play();
        }
      });
    }
    
    if (this.elements.progressBar) {
      this.elements.progressBar.addEventListener('input', (e) => {
        const target = e.target as HTMLInputElement;
        const frame = parseFloat(target.value);
        this.player.goToAndStop(frame, true);
      });
    }
  }
  
  // CRITICAL: Clean up event listeners
  public destroy(): void {
    this.removeAllEventListeners();
    this.container.remove();
  }
}
```

### Integration Points
```yaml
PACKAGE_JSON:
  - dependencies:
      - lottie-web: ^5.12.0
      - typescript: ^5.3.0
  - devDependencies:
      - jest: ^29.7.0
      - @types/jest: ^29.5.0
      - ts-jest: ^29.1.0
      - rollup: ^4.0.0
      - @rollup/plugin-typescript: ^11.1.0
  - scripts:
      - build: "rollup -c"
      - test: "jest"
      - lint: "eslint src/**/*.ts"
      - type-check: "tsc --noEmit"
      
TSCONFIG:
  - compilerOptions:
      - strict: true
      - target: ES2020
      - module: ESNext
      - moduleResolution: bundler
      - declaration: true
      - outDir: dist
      
BUILD:
  - Rollup config for UMD and ESM builds
  - Minified and unminified versions
  - Source maps for debugging
```

## Validation Loop

### Level 1: Syntax & Style
```bash
# Run these FIRST - fix any errors before proceeding
npm run lint              # ESLint checking
npm run type-check        # TypeScript compilation check
npm run format            # Prettier formatting

# Expected: No errors. If errors, READ and fix.
```

### Level 2: Unit Tests
```typescript
// tests/player/player.test.ts
describe('LottiePlayer', () => {
  let container: HTMLElement;
  
  beforeEach(() => {
    container = document.createElement('div');
    container.style.width = '400px';
    container.style.height = '400px';
    document.body.appendChild(container);
  });
  
  afterEach(() => {
    document.body.removeChild(container);
  });
  
  it('should initialize with valid config', () => {
    const player = new LottiePlayer({
      container,
      path: '/animations/test.json',
    });
    
    expect(player).toBeInstanceOf(LottiePlayer);
  });
  
  it('should emit player:ready event when loaded', (done) => {
    const player = new LottiePlayer({
      container,
      path: '/animations/test.json',
    });
    
    player.addEventListener('player:ready', ((e: CustomEvent) => {
      expect(e.detail.totalFrames).toBeGreaterThan(0);
      done();
    }) as EventListener);
  });
  
  it('should play and pause animation', () => {
    const player = new LottiePlayer({
      container,
      path: '/animations/test.json',
    });
    
    player.play();
    expect(player.isPlaying()).toBe(true);
    
    player.pause();
    expect(player.isPaused()).toBe(true);
  });
  
  it('should clean up on destroy', () => {
    const player = new LottiePlayer({
      container,
      path: '/animations/test.json',
    });
    
    player.destroy();
    expect(container.children.length).toBe(0);
  });
});

// tests/player/controls.test.ts
describe('PlayerControls', () => {
  let player: LottiePlayer;
  let controls: PlayerControls;
  let container: HTMLElement;
  
  beforeEach(() => {
    container = document.createElement('div');
    container.style.width = '400px';
    container.style.height = '400px';
    document.body.appendChild(container);
    
    player = new LottiePlayer({
      container,
      path: '/animations/test.json',
    });
    
    controls = new PlayerControls(player);
  });
  
  afterEach(() => {
    controls.destroy();
    player.destroy();
    document.body.removeChild(container);
  });
  
  it('should create controls UI', () => {
    const controlsContainer = document.querySelector('.lottie-controls');
    expect(controlsContainer).toBeTruthy();
  });
  
  it('should update UI when player state changes', (done) => {
    player.addEventListener('player:play', () => {
      const playButton = document.querySelector('.play-button');
      expect(playButton?.classList.contains('playing')).toBe(true);
      done();
    });
    
    player.play();
  });
  
  it('should trigger player actions on control click', () => {
    const playButton = document.querySelector('.play-button') as HTMLButtonElement;
    const playSpy = jest.spyOn(player, 'play');
    
    playButton.click();
    expect(playSpy).toHaveBeenCalled();
  });
});
```

```bash
# Run tests iteratively until passing:
npm test -- --verbose --coverage

# If failing: Debug specific test, fix code, re-run

# Check coverage report:
npm run test:coverage
# Aim for >85% coverage
```

### Level 3: Integration Test
```bash
# Build the library
npm run build

# Check bundle size
ls -lh dist/
# Expected: < 50KB gzipped

# Test in browser
npm run dev
# Open http://localhost:3000/examples/with-controls.html

# Expected:
# - Animation loads and renders
# - Play button starts animation
# - Pause button pauses animation
# - Progress bar updates during playback
# - Seek works when dragging progress bar
```

## Final Validation Checklist
- [ ] All tests pass: `npm test`
- [ ] No linting errors: `npm run lint`
- [ ] No type errors: `npm run type-check`
- [ ] Code formatted: `npm run format`
- [ ] Bundle builds successfully: `npm run build`
- [ ] Manual browser test successful
- [ ] Error cases handled gracefully
- [ ] Memory leaks prevented (destroy methods work)
- [ ] Console logs removed or behind debug flag
- [ ] README includes clear usage examples
- [ ] All types properly exported
- [ ] Source maps generated

---

## Anti-Patterns to Avoid
- ❌ Don't forget to destroy Lottie animations on unmount
- ❌ Don't use `any` type - be explicit with types
- ❌ Don't skip event listener cleanup
- ❌ Don't initialize without container dimensions
- ❌ Don't create new patterns when existing ones work
- ❌ Don't ignore TypeScript strict mode errors
- ❌ Don't hardcode values that should be configurable
- ❌ Don't mix CommonJS and ES modules
- ❌ Don't forget to handle loading states and errors

## Confidence Score: 8/10

High confidence due to:
- Clear Lottie Web API documentation
- Well-established component composition patterns
- Strong TypeScript type system
- Comprehensive validation gates

Minor uncertainty on browser compatibility edge cases and animation performance optimization, but documentation provides guidance.