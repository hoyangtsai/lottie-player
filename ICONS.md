# Lucide Icons Usage

This document lists all Lucide React icons used in the application and their locations.

## Icon Library

**Package**: `lucide-react` v0.555.0  
**Website**: https://lucide.dev  
**License**: ISC (Free to use)

## Icons Used

### Playback Controls (`PlaybackControls.tsx`)

| Icon | Usage | Component | Styling |
|------|-------|-----------|---------|
| `Play` | Play button when animation is paused/stopped | PlaybackControls | `fill-gray-600 stroke-gray-600` |
| `Pause` | Pause button when animation is playing | PlaybackControls | `fill-gray-600 stroke-gray-600` |
| `Square` | Stop button to stop and reset animation | PlaybackControls | `fill-gray-600 stroke-gray-600` |

### Undo/Redo Controls (`UndoRedoControls.tsx`)

| Icon | Usage | Component |
|------|-------|-----------|
| `Undo` | Undo last action (Cmd+Z) | UndoRedoControls |
| `Redo` | Redo action (Cmd+Shift+Z) | UndoRedoControls |

### Settings Controls (`SettingsControls.tsx`)

| Icon | Usage | Component |
|------|-------|-----------|
| `Repeat` | Toggle loop on/off | SettingsControls |

### Display Controls (`DisplayControls.tsx`)

| Icon | Usage | Component | Styling |
|------|-------|-----------|---------|
| `Maximize` | Enter fullscreen mode | DisplayControls | Default stroke |
| `Minimize` | Exit fullscreen mode | DisplayControls | Default stroke |
| `Grid3x3` | Toggle transparency checkerboard | DisplayControls | Default stroke |
| `Droplet` | Background color picker button | DisplayControls | `stroke-gray-600` |

### Player Slot (`PlayerSlot.tsx`)

| Icon | Usage | Component |
|------|-------|-----------|
| `Upload` | Upload animation file prompt | PlayerSlot |

### Layout Controls (`LayoutControls.tsx`)

**Note**: Layout controls use a mix of Lucide and custom SVG icons:
- Single player - Custom SVG (1x1 rectangle)
- 2 columns - Lucide `Columns2` icon
- 4 columns - Custom SVG (4 vertical columns)
- 2x2 grid - Custom SVG (2x2 grid)

Custom SVG icons are kept for specific layout patterns not available in Lucide.

## Icon Styling

All Lucide icons in this project use consistent sizing:

```tsx
<IconName className="w-5 h-5" />
```

This translates to:
- Width: 20px
- Height: 20px
- Stroke width: 2 (Lucide default)

### Special Cases

**Playback Icons (Play, Pause, Square)**:
- Use both fill and stroke with same color (`fill-gray-600 stroke-gray-600`)
- Creates solid filled appearance for better visibility
- Matches traditional media player control styling

**Droplet Icon (Background Color)**: 
- Uses gray stroke color (`stroke-gray-600`) for consistent visibility
- No fill, only stroke outline
- Disabled and shows reduced opacity when transparency mode is enabled

## Benefits of Lucide Icons

1. **Consistent Design**: All icons follow the same design language
2. **Lightweight**: Tree-shakeable - only imported icons are bundled
3. **Accessible**: Proper SVG attributes for accessibility
4. **Customizable**: Easy to style with Tailwind classes
5. **Open Source**: Free to use with ISC license
6. **Well-maintained**: Active community and regular updates

## Adding New Icons

To add a new icon from Lucide:

1. Browse icons at https://lucide.dev
2. Import the icon component:
   ```tsx
   import { IconName } from 'lucide-react';
   ```
3. Use with consistent sizing:
   ```tsx
   <IconName className="w-5 h-5" />
   ```

## Icon Alternatives Considered

Before choosing Lucide, we considered:
- **Heroicons**: Great alternative, similar style
- **Feather Icons**: Original inspiration for Lucide
- **Phosphor Icons**: More comprehensive but heavier
- **Font Awesome**: Too heavy for our needs
- **Material Icons**: Different design language

Lucide was chosen for its balance of quality, size, and design consistency.

---

**Last Updated**: 2025-01-XX  
**Lucide Version**: 0.555.0