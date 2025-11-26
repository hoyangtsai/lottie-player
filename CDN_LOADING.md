# CDN-Based Loading Strategy

This document explains the CDN-based loading strategy used for the Skottie player in this application.

## Overview

The Skottie player uses a CDN-based loading approach instead of bundling the CanvasKit WASM files with the application. This strategy provides several benefits:

- **Smaller Bundle Size**: Application bundle remains small (~1.1MB)
- **Faster Initial Load**: Users without Skottie don't download WASM
- **Browser Caching**: WASM files cached across sessions
- **Easy Updates**: CDN can serve updated versions without rebuilding

## Why CDN Loading?

### Problem with Bundling

Bundling CanvasKit WASM files with Vite/Webpack creates several issues:

1. **Large Bundle Size**: WASM files add ~2MB to the bundle
2. **Complex Configuration**: Requires special bundler config for WASM
3. **Slow Build Times**: WASM files slow down the build process
4. **Vite Import Resolution**: Vite struggles with deep node_modules imports
5. **All Users Pay**: Even users who never use Skottie download WASM

### Solution: Dynamic CDN Loading

Instead of bundling, we:

1. Load CanvasKit JavaScript from CDN via script injection
2. Let CanvasKit load its WASM files from the same CDN
3. Cache everything in the browser for subsequent uses
4. Only load when Skottie is actually selected

## Implementation Details

### Script Injection

```typescript
// Create script element
const script = document.createElement('script');
script.src = 'https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/canvaskit.js';

// Wait for load
await new Promise<void>((resolve, reject) => {
  script.onload = () => resolve();
  script.onerror = () => reject(new Error('Failed to load CanvasKit script'));
  document.head.appendChild(script);
});

// CanvasKitInit is now globally available
const CanvasKitInit = (window as any).CanvasKitInit;
```

### WASM File Loading

```typescript
const ck = await CanvasKitInit({
  locateFile: (file: string) => {
    // WASM files loaded from same CDN
    return `https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/${file}`;
  },
});
```

### Singleton Pattern

```typescript
// Global cache
let canvasKitInstance: CanvasKit | null = null;
let canvasKitPromise: Promise<CanvasKit> | null = null;

// Reuse existing instance or promise
if (canvasKitInstance) return canvasKitInstance;
if (canvasKitPromise) return canvasKitPromise;

// Start new initialization
canvasKitPromise = initializeCanvasKit();
```

## Loading Flow

### First Time

```
User selects Skottie
         ↓
Check if CanvasKit loaded → [No]
         ↓
Show "Loading Skottie..." message
         ↓
Inject <script> tag for CanvasKit JS (~400KB)
         ↓
Download from CDN (1-2 seconds)
         ↓
Script executes, CanvasKitInit available
         ↓
Call CanvasKitInit() → Downloads WASM (~2MB)
         ↓
WASM downloads from CDN (1-2 seconds)
         ↓
CanvasKit initialized and cached
         ↓
Create Skottie animation
         ↓
Render to Canvas
         ↓
Ready to play!
```

**Total first-load time**: 2-4 seconds (one-time)

### Subsequent Uses

```
User selects Skottie
         ↓
Check if CanvasKit loaded → [Yes]
         ↓
Use cached instance (instant)
         ↓
Create Skottie animation
         ↓
Render to Canvas
         ↓
Ready to play!
```

**Total time**: <100ms (instant)

## CDN Details

### CDN Provider: unpkg.com

- **URL**: https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/
- **Reliability**: 99.9% uptime, global CDN
- **Performance**: Edge caching, fast worldwide
- **Free**: No costs for OSS packages
- **Version Locking**: @0.40.0 ensures consistency

### Files Loaded

1. **canvaskit.js** (~400KB) - JavaScript wrapper
2. **canvaskit.wasm** (~2MB) - WebAssembly binary

### Browser Caching

Both files are cached by the browser with standard HTTP caching headers:

- **Cache-Control**: Public, long-lived
- **Typical Duration**: 1 year
- **Storage**: Browser cache (no localStorage needed)

## Performance Impact

### Application Bundle

| Component | Size | Notes |
|-----------|------|-------|
| Application JS | ~1.1MB | Includes lottie-web, dotlottie-web, React, XState |
| Application CSS | ~13KB | Tailwind CSS |
| **Total** | **~1.1MB** | Without CanvasKit |

CanvasKit is NOT included in the bundle.

### Skottie First Load

| Resource | Size | Duration | Frequency |
|----------|------|----------|-----------|
| CanvasKit JS | ~400KB | 1-2s | One-time |
| CanvasKit WASM | ~2MB | 1-2s | One-time |
| **Total** | **~2.4MB** | **2-4s** | **One-time** |

### Skottie Subsequent Loads

| Resource | Size | Duration | Frequency |
|----------|------|----------|-----------|
| Cache hit | 0KB | <100ms | Every time |

## Network Requirements

### Internet Connection Needed

- **Initial Load**: Yes (to download from CDN)
- **Subsequent Loads**: No (uses browser cache)
- **Offline Mode**: Not supported for first load

### Bandwidth Usage

- **First user visit with Skottie**: +2.4MB
- **First user visit without Skottie**: 0MB
- **Return visits**: 0MB (cached)

### CDN Availability

If unpkg.com is unavailable:
- Skottie player will fail to load
- Error message shown to user
- Other players (lottie-web, dotlottie-web) unaffected

## Alternatives Considered

### 1. Bundle with Application

❌ **Rejected**
- Adds 2MB to every user's download
- Slows down build process
- Complicates Vite configuration
- Users who never use Skottie still pay the cost

### 2. Use npm Import

❌ **Rejected**
- Vite can't resolve deep node_modules paths
- Import error: "Failed to resolve import"
- Requires complex bundler configuration
- Still bundles WASM files

### 3. Copy to Public Folder

⚠️ **Possible but Not Chosen**
- Requires manual file copying
- Increases repository size
- Harder to update versions
- More maintenance overhead

### 4. CDN Loading (Chosen)

✅ **Selected**
- Zero bundle impact
- No build complexity
- Easy to update
- Browser caching
- Only loads when needed

## Migration to Local Bundling

If you need to bundle locally (e.g., for offline use):

### Step 1: Copy WASM Files

```bash
mkdir -p public/canvaskit
cp node_modules/canvaskit-wasm/bin/full/* public/canvaskit/
```

### Step 2: Update SkottiePlayer.tsx

```typescript
// Change script.src to local path
script.src = '/canvaskit/canvaskit.js';

// Change locateFile
locateFile: (file: string) => {
  return `/canvaskit/${file}`;
}
```

### Step 3: Update Build

Add to `.gitignore` if files are large:
```
public/canvaskit/*.wasm
```

Or commit them if you want offline support in production.

## Security Considerations

### CDN Trust

- **unpkg.com**: Trusted, widely used CDN for npm packages
- **Package Integrity**: Specific version (@0.40.0) locked
- **HTTPS Only**: All resources loaded over HTTPS
- **No Credentials**: No API keys or sensitive data

### Content Security Policy

If you have CSP enabled, add:

```
script-src 'self' https://unpkg.com;
connect-src 'self' https://unpkg.com;
```

### Subresource Integrity (SRI)

For additional security, you can add SRI hashes:

```typescript
script.integrity = 'sha384-...'; // Add SRI hash
script.crossOrigin = 'anonymous';
```

## Monitoring and Debugging

### Check Loading Status

Open browser console:

```javascript
// Check if CanvasKit loaded
console.log(window.CanvasKitInit); // Should be a function

// Check cache status
// Network tab → Filter by "canvaskit" → Check cache status
```

### Common Issues

1. **"Loading Skottie..." stuck**
   - Check Network tab for failed requests
   - Verify internet connection
   - Check firewall/proxy settings

2. **"Failed to initialize CanvasKit"**
   - Browser console shows detailed error
   - Check WebAssembly support
   - Try different browser

3. **Slow loading**
   - Network speed issue
   - CDN temporarily slow
   - Check Network tab for timing

## Best Practices

### Development

- **Cache Busting**: Use version numbers in CDN URL
- **Error Handling**: Always catch CDN failures
- **Loading States**: Show clear feedback to users
- **Fallback**: Consider fallback to other players

### Production

- **Monitor CDN**: Set up alerts for CDN availability
- **Version Locking**: Don't use @latest, lock to specific version
- **Browser Testing**: Test on all supported browsers
- **Performance**: Monitor load times with analytics

## Summary

The CDN-based loading strategy provides:

✅ **Smaller Bundle**: Application stays at ~1.1MB
✅ **Faster Initial Load**: No WASM for non-Skottie users
✅ **Better Performance**: Browser caching across sessions
✅ **Simpler Build**: No complex WASM bundler config
✅ **Easy Updates**: Change CDN version number
✅ **On-Demand**: Only loads when Skottie is selected

Trade-offs:

⚠️ **Internet Required**: First load needs connection
⚠️ **CDN Dependency**: Relies on unpkg.com availability
⚠️ **Slight Delay**: 2-4 seconds on first Skottie use

Overall, the benefits far outweigh the trade-offs for this use case.

---

**Last Updated**: 2025-01-XX
**CanvasKit Version**: 0.40.0
**CDN Provider**: unpkg.com