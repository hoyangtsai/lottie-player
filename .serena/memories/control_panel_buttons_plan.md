# Control Panel Buttons Implementation Plan

## Overview
Adding 3 new buttons to SettingsControls in ControlPanel:
1. Fullscreen Button - Makes entire app fullscreen
2. Transparency Toggle Button - Shows/hides CSS checkerboard pattern
3. Background Color Button - Opens color picker for player slot background

## Key Constraints Confirmed
- Fullscreen affects entire app (all 4 slots + controls)
- Transparency and color are GLOBAL controls (all 4 player slots simultaneously)
- Checkerboard is CSS pattern, NOT true transparency
- Animation canvas stays opaque, only outer PlayerSlot div shows checkerboard
- Button pattern: `w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100`
- Current SettingsControls is in `/src/components/ControlPanel/SettingsControls.tsx` (lines 50-61)
- PlayerSlot outer div has `bg-white` (line 129 in PlayerSlot.tsx)
- Player container div has `bg-gray-50` (line 166 in PlayerSlot.tsx)

## Architecture Changes Required

### 1. State Management (appMachine.ts + types)

**Add to PlaybackState interface** (state.types.ts):
```typescript
showTransparency: boolean;      // Checkerboard pattern visible
backgroundColor: string;        // Hex color for player slots
isFullscreen: boolean;         // Fullscreen mode active
```

**Add to AppEvent union** (events.types.ts):
```typescript
| { type: 'TOGGLE_TRANSPARENCY' }
| { type: 'SET_BACKGROUND_COLOR'; color: string }
| { type: 'ENTER_FULLSCREEN' }
| { type: 'EXIT_FULLSCREEN' }
```

**Add constants** (app.constants.ts):
```typescript
export const DEFAULT_BACKGROUND_COLOR = '#ffffff';  // white
export const CHECKERBOARD_PATTERN = 'linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb), linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)';
export const CHECKERBOARD_SIZE = '8px';
```

### 2. State Machine Actions (appMachine.ts)

Add 4 new actions:
```typescript
toggleTransparency: assign(({ context }) => ({
  ...context,
  present: {
    ...context.present,
    playback: {
      ...context.present.playback,
      showTransparency: !context.present.playback.showTransparency,
    },
  },
}))

setBackgroundColor: assign(({ context, event }) => {
  if (event.type !== 'SET_BACKGROUND_COLOR') return context;
  return {
    ...context,
    present: {
      ...context.present,
      playback: {
        ...context.present.playback,
        backgroundColor: event.color,
      },
    },
  };
})

enterFullscreen: assign(({ context }) => ({
  ...context,
  present: {
    ...context.present,
    playback: {
      ...context.present.playback,
      isFullscreen: true,
    },
  },
}))

exitFullscreen: assign(({ context }) => ({
  ...context,
  present: {
    ...context.present,
    playback: {
      ...context.present.playback,
      isFullscreen: false,
    },
  },
}))
```

### 3. New Component: DisplayControls.tsx

Create `/src/components/ControlPanel/DisplayControls.tsx` with 3 buttons:
- Fullscreen button (fullscreen icon SVG)
- Transparency toggle button (checkerboard icon SVG)
- Background color button (color picker - native HTML input type="color")

Props interface:
```typescript
export interface DisplayControlsProps {
  showTransparency: boolean;
  backgroundColor: string;
  isFullscreen: boolean;
  onToggleTransparency: () => void;
  onSetBackgroundColor: (color: string) => void;
  onToggleFullscreen: () => void;
}
```

Button styling consistent with existing buttons:
- `w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100`
- Transparency button: active state when showTransparency=true (like loop button)
- Background color button: disabled when showTransparency=true
- Color picker uses native HTML input (no external dependencies)

### 4. Update SettingsControls.tsx

Replace SettingsControls with composite component that includes:
- Loop button (existing)
- Speed dropdown (existing)
- Display controls section with 3 new buttons

Structure:
```typescript
export const SettingsControls: React.FC<SettingsControlsProps> = ({
  loop,
  speed,
  showTransparency,
  backgroundColor,
  isFullscreen,
  onToggleLoop,
  onSetSpeed,
  onToggleTransparency,
  onSetBackgroundColor,
  onToggleFullscreen,
}) => {
  return (
    <div className="flex items-center gap-2">
      {/* Loop and Speed - existing */}
      
      {/* Separator */}
      <div className="w-px h-6 bg-gray-200" />
      
      {/* New Display Controls */}
      <DisplayControls
        showTransparency={showTransparency}
        backgroundColor={backgroundColor}
        isFullscreen={isFullscreen}
        onToggleTransparency={onToggleTransparency}
        onSetBackgroundColor={onSetBackgroundColor}
        onToggleFullscreen={onToggleFullscreen}
      />
    </div>
  );
};
```

### 5. Update ControlPanel.tsx

Add handler callbacks:
```typescript
const handleToggleTransparency = useCallback(() => {
  send({ type: 'TOGGLE_TRANSPARENCY' });
}, [send]);

const handleSetBackgroundColor = useCallback((color: string) => {
  send({ type: 'SET_BACKGROUND_COLOR', color });
}, [send]);

const handleToggleFullscreen = useCallback(() => {
  if (document.fullscreenElement) {
    send({ type: 'EXIT_FULLSCREEN' });
    document.exitFullscreen().catch(() => {});
  } else {
    send({ type: 'ENTER_FULLSCREEN' });
    document.documentElement.requestFullscreen().catch((err) => {
      console.error('Failed to enter fullscreen:', err);
    });
  }
}, [send]);
```

Pass to SettingsControls:
```typescript
<SettingsControls
  loop={playbackState.loop}
  speed={playbackState.speed}
  showTransparency={playbackState.showTransparency}
  backgroundColor={playbackState.backgroundColor}
  isFullscreen={playbackState.isFullscreen}
  onToggleLoop={handleToggleLoop}
  onSetSpeed={handleSetSpeed}
  onToggleTransparency={handleToggleTransparency}
  onSetBackgroundColor={handleSetBackgroundColor}
  onToggleFullscreen={handleToggleFullscreen}
/>
```

### 6. Update PlayerSlot.tsx

Modify outer div className logic to conditionally apply styles:
```typescript
<div 
  className={`border border-gray-300 p-4 flex flex-col gap-3 h-full ${
    showTransparency 
      ? 'bg-repeat' 
      : 'bg-white'
  }`}
  style={showTransparency ? {
    backgroundImage: CHECKERBOARD_PATTERN,
    backgroundSize: CHECKERBOARD_SIZE,
  } : {
    backgroundColor: backgroundColor,
  }}
>
```

Add props to PlayerSlot interface:
```typescript
showTransparency: boolean;
backgroundColor: string;
```

### 7. Update PlayerGrid.tsx

Pass transparency and color props to each PlayerSlot:
```typescript
<PlayerSlot
  config={player}
  animationData={animationData}
  playbackState={playbackState}
  showTransparency={showTransparency}
  backgroundColor={backgroundColor}
  onPlayerChange={onPlayerChange}
  // ... other props
/>
```

Add props to PlayerGrid interface:
```typescript
showTransparency: boolean;
backgroundColor: string;
```

### 8. Update App.tsx

Pass state down to PlayerGrid:
```typescript
<PlayerGrid
  // ... existing props
  showTransparency={present.playback.showTransparency}
  backgroundColor={present.playback.backgroundColor}
/>
```

Handle fullscreen state changes:
```typescript
useEffect(() => {
  const handleFullscreenChange = () => {
    if (!document.fullscreenElement) {
      send({ type: 'EXIT_FULLSCREEN' });
    }
  };
  
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
}, [send]);
```

Handle fullscreen CSS (add to App.tsx or index.css):
```css
body.fullscreen {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

:fullscreen {
  background-color: #f3f4f6;
  width: 100%;
  height: 100%;
}
```

---

## File Structure Summary

### Files to Modify:
1. `/src/types/state.types.ts` - Add new state fields
2. `/src/types/events.types.ts` - Add new event types
3. `/src/constants/app.constants.ts` - Add color and pattern constants
4. `/src/machines/appMachine.ts` - Add action handlers
5. `/src/components/ControlPanel/SettingsControls.tsx` - Add new props, update JSX
6. `/src/components/ControlPanel/ControlPanel.tsx` - Add callbacks, pass props
7. `/src/components/PlayerSlot/PlayerSlot.tsx` - Add styling logic
8. `/src/components/PlayerGrid/PlayerGrid.tsx` - Pass props to PlayerSlot
9. `/src/App.tsx` - Pass state, handle fullscreen lifecycle

### Files to Create:
1. `/src/components/ControlPanel/DisplayControls.tsx` - New button component

---

## Implementation Steps (Sequential)

### Step 1: Type System (No breaking changes)
1. Update state.types.ts with new fields
2. Update events.types.ts with new event types
3. Add constants to app.constants.ts

### Step 2: State Machine (No breaking changes)
1. Update initial state in appMachine.ts
2. Add action handlers to appMachine setup
3. Add event handlers to machine transitions

### Step 3: Create DisplayControls Component
1. Create new file with 3 buttons
2. Implement SVG icons
3. Style matching existing patterns

### Step 4: Update SettingsControls Component
1. Update interface with new props
2. Restructure JSX to include DisplayControls
3. Add visual separator

### Step 5: Connect Components (Data flow)
1. Update ControlPanel.tsx with callbacks
2. Update PlayerSlot.tsx with styling
3. Update PlayerGrid.tsx to pass props
4. Update App.tsx to manage state and fullscreen

### Step 6: Testing
1. Test transparency toggle (checkerboard appears/disappears)
2. Test color picker (background changes for all slots)
3. Test fullscreen (entire app goes fullscreen, including controls)
4. Test button interactions and state persistence
5. Test edge cases (browser fullscreen not supported, color edge cases)

---

## Implementation Details

### DisplayControls Button Icons

**Fullscreen Icon SVG** (expand/maximize):
```xml
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M3 3h4v2H5v2H3V3m10 0h4v4h-2V5h-2V3M5 15v-2H3v4h4v-2H5m10 0v2h2v-4h-4v2h2z" fill="currentColor"/>
</svg>
```

**Transparency Toggle Icon** (checkerboard/pattern):
```xml
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
  <!-- Draw checkerboard pattern -->
  <rect x="2" y="2" width="4" height="4" fill="#d1d5db"/>
  <rect x="6" y="2" width="4" height="4" fill="#9ca3af"/>
  <rect x="10" y="2" width="4" height="4" fill="#d1d5db"/>
  <rect x="14" y="2" width="4" height="4" fill="#9ca3af"/>
  <!-- ... continue pattern for full 20x20 -->
</svg>
```

**Color Picker Icon** (palette):
```xml
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M10.5 2C5.81 2 2 5.81 2 10.5c0 2.34.93 4.46 2.44 6.03.94.79 2.17 1.42 3.56 1.73 1.39.31 2.77.24 4-. 44 1.23 1.23 1.23.87 2.49.79 3.88.48 1.39-.31 2.62-.94 3.56-1.73 1.51-1.57 2.44-3.69 2.44-6.03C18.88 5.81 15.19 2 10.5 2zm0 15.5c-.27 0-.54-.02-.81-.06C6.18 17 3.5 14.37 3.5 10.5c0-2.04.71-3.89 1.90-5.37.71-.93 1.62-1.75 2.66-2.34C9.09 2.38 9.8 2 10.5 2c3.87 0 7 3.13 7 7s-3.13 7-7 7z" fill="currentColor"/>
</svg>
```

### Color Picker Implementation

Use native HTML5 input[type="color"]:
```typescript
<input
  type="color"
  value={backgroundColor}
  onChange={(e) => onSetBackgroundColor(e.target.value)}
  className="w-10 h-10 rounded cursor-pointer border-0 p-0"
  title="Background color"
  aria-label="Background color picker"
  disabled={showTransparency}
/>
```

### Checkerboard CSS Pattern

```typescript
const CHECKERBOARD_PATTERN = `
  linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb), 
  linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)
`;
const CHECKERBOARD_SIZE = '8px';

// Usage in style:
{
  backgroundImage: CHECKERBOARD_PATTERN,
  backgroundSize: CHECKERBOARD_SIZE,
  backgroundColor: 'transparent',
}
```

---

## Edge Cases & Handling

### Fullscreen API Not Supported
- Wrap in try-catch
- Log error to console
- Gracefully degrade (button still visible but doesn't enter fullscreen)
- Button state might be out of sync if user manually exits fullscreen via ESC key

### Color Picker Edge Cases
- Disabled when transparency is ON (UI constraint)
- Default color: white (#ffffff)
- Color persists in state across animations
- Color hex value always lowercase in state

### Transparency Toggle Edge Cases
- When enabled: shows checkerboard, disables color picker
- When disabled: returns to background color
- Default: OFF (no checkerboard)
- All 4 slots affected simultaneously

### Fullscreen Exit
- User can press ESC key to exit fullscreen
- Need to listen to fullscreenchange event to sync state
- Button visual state should update even if user manually exits

---

## Testing Strategy

### Unit Tests (Vitest)
- Test action dispatching for each button
- Test state transitions
- Test prop passing through component hierarchy
- Test localStorage persistence (if needed)

### Component Tests
- Test DisplayControls button rendering
- Test button click handlers
- Test disabled state of color picker
- Test SVG icon rendering

### Integration Tests
- Test full flow: click transparency → checkerboard appears on all slots
- Test full flow: select color → all slots change color
- Test full flow: click fullscreen → app enters fullscreen mode
- Test keyboard shortcut ESC exits fullscreen

### Manual Testing
- Visual verification of checkerboard pattern
- Color picker functionality
- Fullscreen behavior across browsers
- State persistence with undo/redo

---

## Success Criteria

- All 3 buttons visible in ControlPanel next to speed menu
- Fullscreen button toggles app fullscreen (entire app, all controls)
- Transparency button toggles checkerboard pattern on all 4 player slots
- Color picker changes background of all player slots (disabled when transparent)
- State persists through animations and player switches
- TypeScript strict mode compliance
- All files under 500 lines
- No console errors
- Tests passing for new code
- ESLint passing
