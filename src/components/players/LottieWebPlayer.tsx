/**
 * Lottie Web Player Component
 * Wrapper for lottie-web library with dynamic version loading
 */

import React, { useEffect, useRef, useState } from 'react';
import lottieLocal, { type AnimationItem } from 'lottie-web';
import type { BasePlayerProps } from '../../types';
import {
  loadPlayerVersion,
  isPreinstalledVersion,
  getPreinstalledVersion,
} from '../../utils/playerLoader.utils';

/**
 * Extended props with version support
 */
interface LottieWebPlayerProps extends BasePlayerProps {
  version: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type LottieModule = any;

/**
 * LottieWebPlayer component
 * Renders Lottie animations using the lottie-web library
 * Supports dynamic version loading from CDN
 */
export const LottieWebPlayer = React.memo<LottieWebPlayerProps>(({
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
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const frameLoopRef = useRef<number>(0);
  const [lottieModule, setLottieModule] = useState<LottieModule | null>(null);
  const [isLoadingVersion, setIsLoadingVersion] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);

  /**
   * Load the appropriate lottie-web version
   */
  useEffect(() => {
    const loadVersion = async () => {
      // If using pre-installed version, use bundled import
      if (isPreinstalledVersion('lottie-web', version)) {
        setLottieModule(lottieLocal);
        setUsingFallback(false);
        return;
      }

      // Load from CDN
      setIsLoadingVersion(true);
      try {
        const module = await loadPlayerVersion('lottie-web', version);
        if (module) {
          setLottieModule(module);
          setUsingFallback(false);
        } else {
          // loadPlayerVersion returns null for pre-installed
          setLottieModule(lottieLocal);
        }
      } catch (error) {
        console.warn(
          `Failed to load lottie-web v${version} from CDN, falling back to pre-installed v${getPreinstalledVersion('lottie-web')}:`,
          error
        );
        setLottieModule(lottieLocal);
        setUsingFallback(true);
      } finally {
        setIsLoadingVersion(false);
      }
    };

    loadVersion();
  }, [version]);

  /**
   * Load animation when data or module changes
   */
  useEffect(() => {
    if (!containerRef.current || !animationData || !lottieModule || isLoadingVersion) return;

    try {
      // Destroy previous animation if exists
      if (animationRef.current) {
        animationRef.current.destroy();
      }

      // Load new animation
      const animation = lottieModule.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false, // We control loop manually
        autoplay: false,
        animationData,
      });
      animationRef.current = animation;

      // Listen to Lottie events
      animation.addEventListener('DOMLoaded', () => {
        try {
          if (animationRef.current) {
            onReady(id, animationRef.current.totalFrames);
          }
        } catch (error) {
          onError(id, error as Error);
        }
      });

      animation.addEventListener('complete', () => {
        try {
          onComplete(id);
        } catch (error) {
          onError(id, error as Error);
        }
      });

    } catch (error) {
      onError(id, error as Error);
    }

    // Cleanup on unmount
    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
        animationRef.current = null;
      }
    };
  }, [animationData, id, lottieModule, isLoadingVersion, onReady, onComplete, onError]);

  /**
   * Sync playback state
   */
  useEffect(() => {
    if (!animationRef.current) return;

    if (isPlaying) {
      animationRef.current.play();

      // Report frame updates using requestAnimationFrame
      const updateFrame = (): void => {
        if (animationRef.current && isPlaying) {
          const frame = Math.floor(animationRef.current.currentFrame);
          onFrame(id, frame);
          frameLoopRef.current = requestAnimationFrame(updateFrame);
        }
      };

      frameLoopRef.current = requestAnimationFrame(updateFrame);
    } else {
      animationRef.current.pause();
      cancelAnimationFrame(frameLoopRef.current);
    }

    return () => {
      cancelAnimationFrame(frameLoopRef.current);
    };
  }, [isPlaying, id, onFrame]);

  /**
   * Sync current frame (for seeking)
   */
  useEffect(() => {
    if (animationRef.current && !isPlaying) {
      animationRef.current.goToAndStop(currentFrame, true);
    }
  }, [currentFrame, isPlaying]);

  /**
   * Sync speed
   */
  useEffect(() => {
    if (animationRef.current) {
      animationRef.current.setSpeed(speed);
    }
  }, [speed]);

  /**
   * Sync loop
   */
  useEffect(() => {
    if (animationRef.current) {
      animationRef.current.loop = loop;
    }
  }, [loop]);

  // Show loading spinner while loading CDN version
  if (isLoadingVersion) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
        <span className="ml-2 text-sm text-gray-500">Loading v{version}...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <div
        ref={containerRef}
        className="w-full h-full"
      />
      {usingFallback && (
        <div className="absolute top-1 right-1 text-xs text-amber-600 bg-amber-50 px-1 rounded">
          fallback
        </div>
      )}
    </div>
  );
});

LottieWebPlayer.displayName = 'LottieWebPlayer';
