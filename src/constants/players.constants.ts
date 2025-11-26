/**
 * Player-related constants
 */

import type { PlayerVersion, PlayerConfig } from '../types';

/**
 * Available player versions
 * Maps player type to available versions
 */
export const PLAYER_VERSIONS: Record<string, PlayerVersion[]> = {
  'lottie-web': [
    { type: 'lottie-web', version: '5.13.0', label: '5.13.0' },
    { type: 'lottie-web', version: '5.12.2', label: '5.12.2' },
    { type: 'lottie-web', version: '5.11.0', label: '5.11.0' },
  ],
  'dotlottie-web': [
    { type: 'dotlottie-web', version: '0.57.0', label: '0.57.0' },
    { type: 'dotlottie-web', version: '0.56.0', label: '0.56.0' },
  ],
  'skottie': [
    { type: 'skottie', version: '0.40.0', label: '0.40.0' },
    { type: 'skottie', version: '0.39.1', label: '0.39.1' },
  ],
};

/**
 * Default player configurations for the 4 player slots
 */
export const DEFAULT_PLAYERS: PlayerConfig[] = [
  {
    id: 'player-1',
    type: 'lottie-web',
    version: '5.12.2',
    enabled: true,
  },
  {
    id: 'player-2',
    type: 'skottie',
    version: '0.39.1',
    enabled: true,
  },
  {
    id: 'player-3',
    type: 'lottie-web',
    version: '5.12.2',
    enabled: true,
  },
  {
    id: 'player-4',
    type: 'lottie-web',
    version: '5.12.2',
    enabled: true,
  },
];

/**
 * Get versions for a specific player type
 */
export function getPlayerVersions(type: string): PlayerVersion[] {
  return PLAYER_VERSIONS[type] || [];
}

/**
 * Get default version for a player type
 */
export function getDefaultVersion(type: string): string {
  const versions = getPlayerVersions(type);
  return versions.length > 0 ? versions[0].version : '1.0.0';
}
