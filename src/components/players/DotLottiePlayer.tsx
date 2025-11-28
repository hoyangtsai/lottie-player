/**
 * DotLottie Player Component
 * Wrapper for @lottiefiles/dotlottie-react library with dynamic version loading
 */

import React, { useEffect, useRef, useCallback, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { DotLottie } from '@lottiefiles/dotlottie-web';
import type { BasePlayerProps } from '../../types';
import {
  loadPlayerVersion,
  isPreinstalledVersion,
  getPreinstalledVersion,
} from '../../utils/playerLoader.utils';

/**
 * Extended props with version support
 */
interface DotLottiePlayerProps extends BasePlayerProps {
  version: string;
}

/**
 * DotLottiePlayer component
 * Renders Lottie animations using the dotlottie-react library
 * Supports dynamic version loading from CDN
 */
export const DotLottiePlayer = React.memo<DotLottiePlayerProps>(({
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
  const dotLottieRef = useRef<DotLottie | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameLoopRef = useRef<number>(0);
  const [isLoadingVersion, setIsLoadingVersion] = useState(false);
  const [useLocalVersion, setUseLocalVersion] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cdnModule, setCdnModule] = useState<any>(null);

  /**
   * Load the appropriate dotlottie-web version
   */
  useEffect(() => {
    const loadVersion = async () => {
      // If using pre-installed version, use bundled React component
      if (isPreinstalledVersion('dotlottie-web', version)) {
        setUseLocalVersion(true);
        setUsingFallback(false);
        setCdnModule(null);
        return;
      }

      // Load from CDN
      setIsLoadingVersion(true);
      try {
        const module = await loadPlayerVersion('dotlottie-web', version);
        if (module) {
          setCdnModule(module);
          setUseLocalVersion(false);
          setUsingFallback(false);
        } else {
          setUseLocalVersion(true);
        }
      } catch (error) {
        console.warn(
          `Failed to load dotlottie-web v${version} from CDN, falling back to pre-installed v${getPreinstalledVersion('dotlottie-web')}:`,
          error
        );
        setUseLocalVersion(true);
        setUsingFallback(true);
      } finally {
        setIsLoadingVersion(false);
      }
    };

    loadVersion();
  }, [version]);

  /**
   * Initialize CDN-loaded dotlottie instance
   */
  useEffect(() => {
    if (useLocalVersion || !cdnModule || !canvasRef.current || !animationData) return;

    const initCdnPlayer = async () => {
      try {
        // Clean up previous instance
        if (dotLottieRef.current) {
          dotLottieRef.current.destroy();
          dotLottieRef.current = null;
        }

        // Create new DotLottie instance from CDN module
        const DotLottieClass = cdnModule.DotLottie || cdnModule.default?.DotLottie || cdnModule;
        
        if (typeof DotLottieClass !== 'function') {
          throw new Error('DotLottie constructor not found in CDN module');
        }

        const instance = new DotLottieClass({
          canvas: canvasRef.current,
          data: animationData,
          loop,
          autoplay: false,
          speed,
        });

        dotLottieRef.current = instance;

        // Wait for load
        instance.addEventListener('load', () => {
          const totalFrames = instance.totalFrames || 100;
          onReady(id, totalFrames);
        });

      } catch (error) {
        console.warn('Failed to initialize CDN dotlottie player:', error);
        onError(id, error as Error);
        // Fallback to local version
        setUseLocalVersion(true);
        setUsingFallback(true);
      }
    };

    initCdnPlayer();

    return () => {
      if (dotLottieRef.current && !useLocalVersion) {
        dotLottieRef.current.destroy();
        dotLottieRef.current = null;
      }
    };
  }, [cdnModule, useLocalVersion, animationData, loop, speed, id, onReady, onError]);

  /**
   * Handle dotLottie ready event (for local version)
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

  // Show loading spinner while loading CDN version
  if (isLoadingVersion) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
        <span className="ml-2 text-sm text-gray-500">Loading v{version}...</span>
      </div>
    );
  }

  // If no animation data, show placeholder
  if (!animationData) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
        <span>No animation loaded</span>
      </div>
    );
  }

  // Use CDN-loaded version with canvas
  if (!useLocalVersion && cdnModule) {
    return (
      <div className="w-full h-full relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
        {usingFallback && (
          <div className="absolute top-1 right-1 text-xs text-amber-600 bg-amber-50 px-1 rounded">
            fallback
          </div>
        )}
      </div>
    );
  }

  // Use local React component version
  return (
    <div className="w-full h-full relative">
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
      {usingFallback && (
        <div className="absolute top-1 right-1 text-xs text-amber-600 bg-amber-50 px-1 rounded">
          fallback
        </div>
      )}
    </div>
  );
});

DotLottiePlayer.displayName = 'DotLottiePlayer';
