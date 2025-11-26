/**
 * Application state type definitions
 */

import type { PlayerConfig } from './player.types';
import type { AnimationFile } from './animation.types';

/**
 * Playback state
 */
export interface PlaybackState {
  isPlaying: boolean;
  isPaused: boolean;
  isStopped: boolean;
  currentFrame: number;
  totalFrames: number;
  speed: number;
  loop: boolean;
  direction: 1 | -1;
  showTransparency: boolean;
  backgroundColor: string;
  isFullscreen: boolean;
}

/**
 * Main application state
 */
export interface AppState {
  players: PlayerConfig[];
  animation: AnimationFile | null;
  playback: PlaybackState;
  zoom: number;
  mode: 'global' | 'individual';
}

/**
 * History state for undo/redo functionality
 * Implements the past/present/future pattern
 */
export interface HistoryState {
  past: AppState[];
  present: AppState;
  future: AppState[];
}
