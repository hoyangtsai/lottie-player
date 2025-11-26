/**
 * XState event type definitions
 * Uses discriminated union pattern for type safety
 */

import type { AnimationData } from './animation.types';
import type { PlayerType } from './player.types';

/**
 * All possible events that can be sent to the state machine
 * This is a discriminated union where 'type' is the discriminator
 */
export type AppEvent =
  | { type: 'LOAD_ANIMATION'; data: AnimationData; fileName: string }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'STOP' }
  | { type: 'SEEK'; frame: number }
  | { type: 'SET_SPEED'; speed: number }
  | { type: 'TOGGLE_LOOP' }
  | { type: 'SET_ZOOM'; zoom: number }
  | { type: 'CHANGE_LAYOUT'; layout: 'single' | '2-columns' | '4-columns' | 'grid-2x2' }
  | { type: 'CHANGE_PLAYER'; playerId: string; playerType: PlayerType; version: string }
  | { type: 'TOGGLE_PLAYER'; playerId: string }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'PLAYER_READY'; playerId: string; totalFrames: number }
  | { type: 'PLAYER_FRAME'; playerId: string; frame: number }
  | { type: 'PLAYER_COMPLETE'; playerId: string }
  | { type: 'PLAYER_ERROR'; playerId: string; error: Error }
  | { type: 'TOGGLE_TRANSPARENCY' }
  | { type: 'SET_BACKGROUND_COLOR'; color: string }
  | { type: 'ENTER_FULLSCREEN' }
  | { type: 'EXIT_FULLSCREEN' };

/**
 * Extract a specific event type by its type property
 * Example: ExtractEvent<'PLAY'> = { type: 'PLAY' }
 */
export type ExtractEvent<T extends AppEvent['type']> = Extract<AppEvent, { type: T }>;
