/**
 * Application-wide constants
 */

import type { PlaybackState } from '../types';

/**
 * Default playback state
 */
export const DEFAULT_PLAYBACK_STATE: PlaybackState = {
  isPlaying: false,
  isPaused: false,
  isStopped: true,
  currentFrame: 0,
  totalFrames: 0,
  speed: 1,
  loop: false,
  direction: 1,
  showTransparency: false,
  backgroundColor: '#ffffff',
  isFullscreen: false,
};

/**
 * Maximum number of history states to keep for undo/redo
 * Limiting this prevents memory issues with large state objects
 */
export const MAX_HISTORY_SIZE = 50;

/**
 * Maximum file size for animation uploads (in bytes)
 * 10MB limit
 */
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

/**
 * Accepted file extensions for animation uploads
 */
export const ACCEPTED_FILE_EXTENSIONS = ['.lottie', '.json'];

/**
 * Speed options for playback
 */
export const SPEED_OPTIONS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

/**
 * Default zoom level (100%)
 */
export const DEFAULT_ZOOM = 100;

/**
 * Zoom options
 */
export const ZOOM_OPTIONS = [50, 75, 100, 125, 150, 200];

/**
 * Display settings
 */
export const DEFAULT_BACKGROUND_COLOR = '#ffffff';
export const CHECKERBOARD_SIZE = 8; // 8x8px squares
export const CHECKERBOARD_PATTERN = `repeating-conic-gradient(#e5e7eb 0% 25%, transparent 0% 50%) 0 0 / ${CHECKERBOARD_SIZE * 2}px ${CHECKERBOARD_SIZE * 2}px`;
