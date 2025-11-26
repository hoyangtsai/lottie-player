/**
 * Lottie Web Player Component
 * Wrapper for lottie-web library
 */

import React, { useEffect, useRef } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';
import type { BasePlayerProps } from '../../types';

/**
 * LottieWebPlayer component
 * Renders Lottie animations using the lottie-web library
 */
export const LottieWebPlayer = React.memo<BasePlayerProps>(({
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
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const frameLoopRef = useRef<number>(0);

  /**
   * Load animation when data changes
   */
  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    try {
      // Destroy previous animation if exists
      if (animationRef.current) {
        animationRef.current.destroy();
      }

      // Load new animation
      animationRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false, // We control loop manually
        autoplay: false,
        animationData,
      });

      // Listen to Lottie events
      animationRef.current.addEventListener('DOMLoaded', () => {
        try {
          if (animationRef.current) {
            onReady(id, animationRef.current.totalFrames);
          }
        } catch (error) {
          onError(id, error as Error);
        }
      });

      animationRef.current.addEventListener('complete', () => {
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
  }, [animationData, id, onReady, onComplete, onError]);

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

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
    />
  );
});

LottieWebPlayer.displayName = 'LottieWebPlayer';
