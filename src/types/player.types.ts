/**
 * Player-related type definitions
 */

import type { AnimationData } from './animation.types';

/**
 * Supported player types
 */
export type PlayerType = 'lottie-web' | 'dotlottie-web' | 'skottie';

/**
 * Player version information
 */
export interface PlayerVersion {
  type: PlayerType;
  version: string;
  label: string;
  isLocal: boolean;
  cdnUrl?: string;
}

/**
 * Player configuration
 */
export interface PlayerConfig {
  id: string;
  type: PlayerType;
  version: string;
  enabled: boolean;
}

/**
 * Player instance (runtime representation)
 */
export interface PlayerInstance {
  id: string;
  config: PlayerConfig;
  animationRef: unknown;
  containerRef: HTMLElement | null;
}

/**
 * Base props for all player components
 * This interface ensures a consistent API across different player implementations
 */
export interface BasePlayerProps {
  id: string;
  animationData: AnimationData | null;
  isPlaying: boolean;
  isPaused: boolean;
  currentFrame: number;
  totalFrames: number;
  speed: number;
  loop: boolean;
  onReady: (id: string, totalFrames: number) => void;
  onFrame: (id: string, frame: number) => void;
  onComplete: (id: string) => void;
  onError: (id: string, error: Error) => void;
}

/**
 * Player handle interface for ref forwarding
 * Allows parent components to imperatively control players
 */
export interface PlayerHandle {
  play: () => void;
  pause: () => void;
  stop: () => void;
  seek: (frame: number) => void;
  setSpeed: (speed: number) => void;
}
