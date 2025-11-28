/**
 * Skottie Player Component
 * Wrapper for CanvasKit/Skottie WASM-based player with dynamic version loading
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { BasePlayerProps } from '../../types';
import {
  loadPlayerVersion,
  getPreinstalledVersion,
  NPM_PACKAGE_NAMES,
} from '../../utils/playerLoader.utils';

// CanvasKit types
interface CanvasKit {
  MakeManagedAnimation: (data: string) => ManagedAnimation | null;
  MakeSurface: (canvas: HTMLCanvasElement) => Surface | null;
  currentContext: () => void;
  setCurrentContext: (ctx: number) => void;
}

interface ManagedAnimation {
  size: () => { fWidth: number; fHeight: number };
  duration: () => number;
  fps: () => number;
  render: (surface: Surface, t: number) => void;
  delete: () => void;
}

interface Surface {
  getCanvas: () => Canvas;
  requestAnimationFrame: (callback: (canvas: Canvas) => void) => void;
  flush: () => void;
  delete: () => void;
}

interface Canvas {
  clear: (color: Float32Array) => void;
  // Add other canvas methods as needed
}

/**
 * Extended props with version support
 */
interface SkottiePlayerProps extends BasePlayerProps {
  version: string;
}

// Cache for CanvasKit instances by version
const canvasKitCache = new Map<string, CanvasKit>();
const canvasKitPromiseCache = new Map<string, Promise<CanvasKit>>();

/**
 * Initialize CanvasKit WASM module for a specific version
 */
async function initCanvasKit(version: string): Promise<CanvasKit> {
  // Return existing instance if already loaded
  const cached = canvasKitCache.get(version);
  if (cached) {
    return cached;
  }

  // Return existing promise if initialization is in progress
  const existingPromise = canvasKitPromiseCache.get(version);
  if (existingPromise) {
    return existingPromise;
  }

  // Start initialization
  const loadPromise = (async () => {
    try {
      // Use shared loader for CDN loading
      const ck = await loadPlayerVersion('skottie', version);
      
      if (ck) {
        canvasKitCache.set(version, ck);
        return ck;
      }

      // For pre-installed version, load directly (as loadPlayerVersion returns null)
      const preinstalled = getPreinstalledVersion('skottie');
      if (version === preinstalled) {
        // Load CanvasKit from CDN for pre-installed version too
        // (CanvasKit WASM is always loaded from CDN due to bundling issues)
        const script = document.createElement('script');
        const packageName = NPM_PACKAGE_NAMES['skottie'];
        script.src = `https://unpkg.com/${packageName}@${version}/bin/full/canvaskit.js`;
        
        await new Promise<void>((resolve, reject) => {
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load CanvasKit script'));
          document.head.appendChild(script);
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const CanvasKitInit = (window as any).CanvasKitInit;
        
        if (!CanvasKitInit) {
          throw new Error('CanvasKitInit not found after loading script');
        }

        const canvasKit = await CanvasKitInit({
          locateFile: (file: string) => {
            return `https://unpkg.com/${packageName}@${version}/bin/full/${file}`;
          },
        });

        canvasKitCache.set(version, canvasKit);
        return canvasKit;
      }

      throw new Error('Failed to load CanvasKit');
    } catch (error) {
      canvasKitPromiseCache.delete(version); // Reset on error so we can retry
      throw new Error(`Failed to initialize CanvasKit: ${error}`);
    }
  })();

  canvasKitPromiseCache.set(version, loadPromise);
  return loadPromise;
}

/**
 * SkottiePlayer component
 * Renders Lottie animations using Skottie (Skia-based WASM player)
 * Supports dynamic version loading from CDN
 */
export const SkottiePlayer = React.memo<SkottiePlayerProps>(({
  id,
  animationData,
  isPlaying,
  currentFrame,
  speed,
  loop,
  version,
  onReady,
  onFrame,
  onComplete,
  onError,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<ManagedAnimation | null>(null);
  const surfaceRef = useRef<Surface | null>(null);
  const frameLoopRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [loadedVersion, setLoadedVersion] = useState<string>(version);
  const totalFramesRef = useRef<number>(0);
  const fpsRef = useRef<number>(60);

  /**
   * Load CanvasKit and create animation
   */
  useEffect(() => {
    if (!canvasRef.current || !animationData) return;

    let mounted = true;

    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        setUsingFallback(false);

        let CanvasKit: CanvasKit;

        try {
          // Initialize CanvasKit with requested version
          CanvasKit = await initCanvasKit(version);
          setLoadedVersion(version);
        } catch (versionError) {
          // Fallback to pre-installed version
          const fallbackVersion = getPreinstalledVersion('skottie');
          console.warn(
            `Failed to load CanvasKit v${version}, falling back to pre-installed v${fallbackVersion}:`,
            versionError
          );
          CanvasKit = await initCanvasKit(fallbackVersion);
          setLoadedVersion(fallbackVersion);
          setUsingFallback(true);
        }
        
        if (!mounted || !canvasRef.current) return;

        // Create surface
        const surface = CanvasKit.MakeSurface(canvasRef.current);
        if (!surface) {
          throw new Error('Failed to create CanvasKit surface');
        }
        surfaceRef.current = surface;

        // Create Skottie animation
        const animationString = typeof animationData === 'string' 
          ? animationData 
          : JSON.stringify(animationData);
        
        const animation = CanvasKit.MakeManagedAnimation(animationString);
        if (!animation) {
          throw new Error('Failed to create Skottie animation');
        }
        animationRef.current = animation;

        // Get animation properties
        const duration = animation.duration(); // in seconds
        const fps = animation.fps();
        const totalFrames = Math.floor(duration * fps);

        fpsRef.current = fps;
        totalFramesRef.current = totalFrames;

        if (mounted) {
          setIsLoading(false);
          onReady(id, totalFrames);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        console.error('Skottie initialization error:', err);
        if (mounted) {
          setError(errorMessage);
          setIsLoading(false);
          onError(id, new Error(errorMessage));
        }
      }
    })();

    // Cleanup
    return () => {
      mounted = false;
      if (animationRef.current) {
        animationRef.current.delete();
        animationRef.current = null;
      }
      if (surfaceRef.current) {
        surfaceRef.current.delete();
        surfaceRef.current = null;
      }
    };
  }, [animationData, id, version, onReady, onError]);

  /**
   * Render frame
   */
  const renderFrame = useCallback(() => {
    if (!animationRef.current || !surfaceRef.current) return;

    try {
      const animation = animationRef.current;
      const surface = surfaceRef.current;
      const duration = animation.duration();

      // Calculate normalized time (0 to 1)
      let normalizedTime = currentTimeRef.current / duration;
      
      // Handle looping
      if (normalizedTime >= 1) {
        if (loop) {
          normalizedTime = normalizedTime % 1;
          currentTimeRef.current = normalizedTime * duration;
        } else {
          normalizedTime = 1;
          currentTimeRef.current = duration;
          onComplete(id);
          return;
        }
      }

      // Render the frame
      const canvas = surface.getCanvas();
      canvas.clear(new Float32Array([1, 1, 1, 0])); // Clear with transparent
      animation.render(surface, normalizedTime);
      surface.flush();

      // Report current frame
      const frame = Math.floor(normalizedTime * totalFramesRef.current);
      onFrame(id, frame);
    } catch (err) {
      console.error('Skottie render error:', err);
      onError(id, err as Error);
    }
  }, [id, loop, onComplete, onFrame, onError]);

  /**
   * Animation loop for playback
   */
  useEffect(() => {
    if (!isPlaying || !animationRef.current) {
      cancelAnimationFrame(frameLoopRef.current);
      return;
    }

    startTimeRef.current = performance.now() - (currentTimeRef.current * 1000);

    const animate = (timestamp: number): void => {
      if (!isPlaying) return;

      const elapsed = (timestamp - startTimeRef.current) / 1000; // Convert to seconds
      currentTimeRef.current = elapsed * speed;

      renderFrame();

      if (isPlaying) {
        frameLoopRef.current = requestAnimationFrame(animate);
      }
    };

    frameLoopRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameLoopRef.current);
    };
  }, [isPlaying, speed, renderFrame]);

  /**
   * Handle seeking
   */
  useEffect(() => {
    if (isPlaying || !animationRef.current || !surfaceRef.current) return;

    const duration = animationRef.current.duration();
    const normalizedTime = currentFrame / totalFramesRef.current;
    currentTimeRef.current = normalizedTime * duration;

    renderFrame();
  }, [currentFrame, isPlaying, renderFrame]);

  /**
   * Render canvas or loading/error state
   */
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-red-50 text-red-600 p-4">
        <div className="text-center">
          <p className="font-medium">Skottie Error</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-500 mx-auto mb-2"></div>
          <p className="text-sm">Loading Skottie v{version}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      {usingFallback && (
        <div className="absolute top-1 right-1 text-xs text-amber-600 bg-amber-50 px-1 rounded">
          fallback v{loadedVersion}
        </div>
      )}
    </div>
  );
});

SkottiePlayer.displayName = 'SkottiePlayer';