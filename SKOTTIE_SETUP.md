# Skottie Player Setup Guide

This guide explains how to set up and use the Skottie player in the Multi-Player Lottie Synchronization System.

## What is Skottie?

Skottie is a high-performance Lottie player built on top of Skia's CanvasKit (a WebAssembly port of Google's Skia graphics library). It provides:

- **High Performance**: WASM-based rendering using Skia
- **Accurate Rendering**: Same rendering engine used in Android and Chrome
- **Canvas-based**: Renders to HTML5 Canvas element
- **Full Lottie Support**: Comprehensive Lottie specification support

## Installation

The `canvaskit-wasm` package reference has been added to `package.json` for documentation purposes. However, the actual CanvasKit library is loaded directly from CDN at runtime - no local installation is required.

To install project dependencies:

```bash
yarn install
```

**Note**: CanvasKit WASM files are loaded from CDN (unpkg.com), not bundled with the application.

## How It Works

### Architecture

1. **CDN-Based Loading**: CanvasKit JavaScript and WASM files loaded from unpkg.com CDN
2. **Script Injection**: Dynamically loads CanvasKit script into page on first use
3. **Singleton Pattern**: CanvasKit WASM module is loaded once and shared across all Skottie player instances
4. **No Bundling**: WASM files not included in build, keeping bundle size small
5. **Canvas Rendering**: Renders animations to HTML5 Canvas element

### Loading Flow

```
User selects Skottie player
         ↓
SkottiePlayer component mounts
         ↓
Check if CanvasKit already loaded
         ↓
    [No] → Load CanvasKit script from CDN
         ↓
         → Download WASM files (~2MB, one-time)
         ↓
Initialize CanvasKit
         ↓
Create Skottie animation
         ↓
Render to Canvas
```

## Usage

### Selecting Skottie Player

1. Open the application
2. In any player slot, select "skottie" from the player type dropdown
3. Select a version (e.g., "0.40.0")
4. Load a .json Lottie animation file

### First Load Behavior

On the **first time** a Skottie player is used:
- You'll see "Loading Skottie..." message
- WASM files (~2MB) are downloaded from CDN
- This takes 1-3 seconds depending on connection
- Subsequent uses are instant (WASM cached)

### Supported Features

✅ **Supported**:
- Play/Pause/Stop controls
- Seeking (scrubbing timeline)
- Speed control (0.25x to 2x)
- Looping
- Frame-accurate playback
- Synchronized playback with other players

⚠️ **Limitations**:
- Larger bundle size due to WASM (~2MB initial download)
- Requires WebAssembly support (all modern browsers)
- Canvas-based rendering (not DOM/SVG)

## File Format Support

Skottie supports:
- ✅ `.json` - Standard Lottie JSON format
- ❌ `.lottie` - Not directly supported (use DotLottieWeb for .lottie files)

## Performance

### Bundle Impact
- **No package bundling**: All files loaded from CDN
- **Initial script load**: ~400KB JavaScript from CDN
- **WASM download**: ~2MB (loaded from CDN on first use)
- **Runtime memory**: Varies by animation complexity
- **Build size impact**: Zero - not included in bundle

### Rendering Performance
- **Pros**: Hardware-accelerated Canvas rendering
- **Pros**: Optimized WASM execution
- **Cons**: Slightly higher memory usage than lottie-web

### When to Use Skottie

Use Skottie when you need:
- Maximum rendering performance
- Pixel-perfect accuracy
- Complex animations with many layers
- Consistent rendering across platforms

Use lottie-web when you need:
- Smaller bundle size
- DOM manipulation of animation elements
- SVG rendering for accessibility

## Troubleshooting

### "Loading Skottie..." stuck

**Cause**: WASM files not downloading from CDN

**Solution**:
1. Check internet connection
2. Check browser console for network errors
3. Verify CDN is accessible: https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/
4. Clear browser cache and reload

### "Failed to initialize CanvasKit"

**Cause**: WASM loading or initialization error

**Solution**:
1. Check browser console for detailed error
2. Ensure browser supports WebAssembly
3. Try a different browser (Chrome, Firefox, Safari, Edge)
4. Check if content security policy blocks WASM

### "Failed to create Skottie animation"

**Cause**: Invalid or incompatible Lottie JSON

**Solution**:
1. Verify the JSON file is valid Lottie format
2. Try the same file with lottie-web player
3. Check browser console for specific error details
4. Some advanced Lottie features may not be supported

### Animation not rendering

**Cause**: Canvas sizing or initialization issue

**Solution**:
1. Check browser console for errors
2. Reload the page
3. Try uploading the animation again
4. Switch to different player and back to Skottie

## Browser Support

### Minimum Requirements
- WebAssembly support (all modern browsers)
- HTML5 Canvas support
- ES6+ JavaScript

### Tested Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Not Supported
- ❌ Internet Explorer (no WebAssembly)
- ❌ Very old mobile browsers

## Development

### Modifying SkottiePlayer

The SkottiePlayer component is located at:
```
src/components/players/SkottiePlayer.tsx
```

Key implementation details:
- Loads CanvasKit from CDN via script injection
- Script URL: `https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/canvaskit.js`
- Singleton pattern for CanvasKit instance
- Canvas-based rendering with requestAnimationFrame
- Proper cleanup in useEffect for memory management

### Testing

To test Skottie player:
1. Start dev server: `yarn dev`
2. Select Skottie in any player slot
3. Load a test animation
4. Verify playback, controls, and synchronization

### CDN Configuration

CanvasKit script and WASM files are loaded from:
```
https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/
```

To change CDN version, modify the script URL in `SkottiePlayer.tsx`:

```typescript
// Change version in script.src
script.src = 'https://unpkg.com/canvaskit-wasm@0.39.0/bin/full/canvaskit.js';

// And in locateFile
locateFile: (file: string) => {
  return `https://unpkg.com/canvaskit-wasm@0.39.0/bin/full/${file}`;
}
```

To use local files (requires bundler configuration), copy WASM files to public folder and update paths accordingly.

## Resources

- **CanvasKit Documentation**: https://skia.org/user/modules/canvaskit
- **Skia Project**: https://skia.org/
- **NPM Package**: https://www.npmjs.com/package/canvaskit-wasm
- **GitHub**: https://github.com/google/skia

## Summary

Skottie player is now fully integrated and provides:
- ✅ High-performance WASM-based rendering
- ✅ Full synchronization with other players
- ✅ All playback controls (play, pause, seek, speed, loop)
- ✅ Automatic CDN-based WASM loading
- ✅ Proper error handling and loading states

The player is production-ready and can handle complex Lottie animations with excellent performance.

---

**Last Updated**: 2025-01-XX
**Version**: 1.0.0
**CanvasKit Version**: 0.40.0