/**
 * DotLottie Player Component
 * Wrapper for @lottiefiles/dotlottie-react library
 */

import React, { useEffect, useRef, useCallback } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { DotLottie } from '@lottiefiles/dotlottie-web';
import type { BasePlayerProps } from '../../types';

/**
 * DotLottiePlayer component
 * Renders Lottie animations using the dotlottie-react library
 */
export const DotLottiePlayer = React.memo<BasePlayerProps>(({
  id,
  animationData,
  isPlaying,
  currentFrame,
  speed,
  loop,
  onReady,
  onFrame,
  onComplete,
}) => {
  const dotLottieRef = useRef<DotLottie | null>(null);
  const frameLoopRef = useRef<number>(0);

  /**
   * Handle dotLottie ready event
   */
  const handleLoad = useCallback(() => {
    if (dotLottieRef.current) {
      const totalFrames = dotLottieRef.current.totalFrames || 100;
      onReady(id, totalFrames);
    }
  }, [id, onReady]);

  /**
   * Monitor playback for completion
   */
  useEffect(() => {
    if (!dotLottieRef.current) return;

    const checkComplete = (): void => {
      if (dotLottieRef.current && !loop) {
        const current = dotLottieRef.current.currentFrame || 0;
        const total = dotLottieRef.current.totalFrames || 100;

        if (current >= total - 1 && isPlaying) {
          onComplete(id);
        }
      }
    };

    const interval = setInterval(checkComplete, 100);
    return () => clearInterval(interval);
  }, [id, onComplete, loop, isPlaying]);

  /**
   * Sync playback state
   */
  useEffect(() => {
    if (!dotLottieRef.current) return;

    if (isPlaying) {
      dotLottieRef.current.play();

      // Report frame updates
      const updateFrame = (): void => {
        if (dotLottieRef.current && isPlaying) {
          const frame = Math.floor(dotLottieRef.current.currentFrame || 0);
          onFrame(id, frame);
          frameLoopRef.current = requestAnimationFrame(updateFrame);
        }
      };

      frameLoopRef.current = requestAnimationFrame(updateFrame);
    } else {
      dotLottieRef.current.pause();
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
    if (dotLottieRef.current && !isPlaying) {
      dotLottieRef.current.setFrame(currentFrame);
    }
  }, [currentFrame, isPlaying]);

  /**
   * Sync speed
   */
  useEffect(() => {
    if (dotLottieRef.current) {
      dotLottieRef.current.setSpeed(speed);
    }
  }, [speed]);

  /**
   * Sync loop
   */
  useEffect(() => {
    if (dotLottieRef.current) {
      dotLottieRef.current.setLoop(loop);
    }
  }, [loop]);

  // If no animation data, show placeholder
  if (!animationData) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
        <span>No animation loaded</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <DotLottieReact
        data={animationData}
        loop={loop}
        autoplay={false}
        speed={speed}
        dotLottieRefCallback={(ref) => {
          dotLottieRef.current = ref;
        }}
        onLoad={handleLoad}
      />
    </div>
  );
});

DotLottiePlayer.displayName = 'DotLottiePlayer';
