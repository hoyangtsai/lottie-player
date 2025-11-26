/**
 * Skottie Player Component
 * Wrapper for CanvasKit/Skottie WASM-based player
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { BasePlayerProps } from '../../types';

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

// Global CanvasKit instance
let canvasKitInstance: CanvasKit | null = null;
let canvasKitPromise: Promise<CanvasKit> | null = null;

/**
 * Initialize CanvasKit WASM module
 */
async function initCanvasKit(): Promise<CanvasKit> {
  // Return existing instance if already loaded
  if (canvasKitInstance) {
    return canvasKitInstance;
  }

  // Return existing promise if initialization is in progress
  if (canvasKitPromise) {
    return canvasKitPromise;
  }

  // Start initialization
  canvasKitPromise = (async () => {
    try {
      // Load CanvasKit from CDN to avoid Vite bundling issues
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/canvaskit.js';
      
      // Wait for script to load
      await new Promise<void>((resolve, reject) => {
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load CanvasKit script'));
        document.head.appendChild(script);
      });

      // CanvasKitInit is now available globally
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const CanvasKitInit = (window as any).CanvasKitInit;
      
      if (!CanvasKitInit) {
        throw new Error('CanvasKitInit not found after loading script');
      }

      const ck = await CanvasKitInit({
        locateFile: (file: string) => {
          // Use CDN for WASM files
          return `https://unpkg.com/canvaskit-wasm@0.40.0/bin/full/${file}`;
        },
      });

      canvasKitInstance = ck;
      return ck;
    } catch (error) {
      canvasKitPromise = null; // Reset on error so we can retry
      throw new Error(`Failed to initialize CanvasKit: ${error}`);
    }
  })();

  return canvasKitPromise;
}

/**
 * SkottiePlayer component
 * Renders Lottie animations using Skottie (Skia-based WASM player)
 */
export const SkottiePlayer = React.memo<BasePlayerProps>(({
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<ManagedAnimation | null>(null);
  const surfaceRef = useRef<Surface | null>(null);
  const frameLoopRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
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

        // Initialize CanvasKit
        const CanvasKit = await initCanvasKit();
        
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
  }, [animationData, id, onReady, onError]);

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
          <p className="text-sm">Loading Skottie...</p>
        </div>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  );
});

SkottiePlayer.displayName = 'SkottiePlayer';