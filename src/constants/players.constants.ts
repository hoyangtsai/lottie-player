/**
 * Player-related constants
 */

import type { PlayerVersion, PlayerConfig, PlayerType } from '../types';

/**
 * NPM package names for each player type
 */
export const NPM_PACKAGE_NAMES: Record<PlayerType, string> = {
  'lottie-web': 'lottie-web',
  'dotlottie-web': '@lottiefiles/dotlottie-web',
  'skottie': 'canvaskit-wasm',
};

/**
 * Pre-installed versions bundled with the application
 */
export const PREINSTALLED_VERSIONS: Record<PlayerType, string> = {
  'lottie-web': '5.13.0',
  'dotlottie-web': '0.17.8',
  'skottie': '0.40.0',
};

/**
 * CDN entry files for each player type
 */
export const CDN_ENTRY_FILES: Record<PlayerType, string> = {
  'lottie-web': 'build/player/lottie.min.js',
  'dotlottie-web': 'dist/index.js',
  'skottie': 'bin/full/canvaskit.js',
};

/**
 * Build CDN URL for unpkg.com
 */
export function buildCdnUrl(playerType: PlayerType, version: string): string {
  const packageName = NPM_PACKAGE_NAMES[playerType];
  const entryFile = CDN_ENTRY_FILES[playerType];
  return `https://unpkg.com/${packageName}@${version}/${entryFile}`;
}

/**
 * Available player versions (static fallback, replaced by dynamic fetching)
 * Maps player type to available versions
 */
export const PLAYER_VERSIONS: Record<string, PlayerVersion[]> = {
  'lottie-web': [
    { type: 'lottie-web', version: '5.13.0', label: '5.13.0 (local)', isLocal: true },
    { type: 'lottie-web', version: '5.12.2', label: '5.12.2', isLocal: false, cdnUrl: buildCdnUrl('lottie-web', '5.12.2') },
    { type: 'lottie-web', version: '5.11.0', label: '5.11.0', isLocal: false, cdnUrl: buildCdnUrl('lottie-web', '5.11.0') },
  ],
  'dotlottie-web': [
    { type: 'dotlottie-web', version: '0.17.8', label: '0.17.8 (local)', isLocal: true },
    { type: 'dotlottie-web', version: '0.57.0', label: '0.57.0', isLocal: false, cdnUrl: buildCdnUrl('dotlottie-web', '0.57.0') },
    { type: 'dotlottie-web', version: '0.56.0', label: '0.56.0', isLocal: false, cdnUrl: buildCdnUrl('dotlottie-web', '0.56.0') },
  ],
  'skottie': [
    { type: 'skottie', version: '0.40.0', label: '0.40.0 (local)', isLocal: true },
    { type: 'skottie', version: '0.39.1', label: '0.39.1', isLocal: false, cdnUrl: buildCdnUrl('skottie', '0.39.1') },
  ],
};

/**
 * Default player configurations for the 4 player slots
 * Uses pre-installed (local) versions by default
 */
export const DEFAULT_PLAYERS: PlayerConfig[] = [
  {
    id: 'player-1',
    type: 'lottie-web',
    version: PREINSTALLED_VERSIONS['lottie-web'],
    enabled: true,
  },
  {
    id: 'player-2',
    type: 'skottie',
    version: PREINSTALLED_VERSIONS['skottie'],
    enabled: true,
  },
  {
    id: 'player-3',
    type: 'dotlottie-web',
    version: PREINSTALLED_VERSIONS['dotlottie-web'],
    enabled: true,
  },
  {
    id: 'player-4',
    type: 'lottie-web',
    version: PREINSTALLED_VERSIONS['lottie-web'],
    enabled: true,
  },
];

/**
 * Get versions for a specific player type (static fallback)
 */
export function getPlayerVersions(type: string): PlayerVersion[] {
  return PLAYER_VERSIONS[type] || [];
}

/**
 * Get default version for a player type (returns pre-installed version)
 */
export function getDefaultVersion(type: string): string {
  const playerType = type as PlayerType;
  return PREINSTALLED_VERSIONS[playerType] || '1.0.0';
}

/**
 * Check if a version is the pre-installed (bundled) version
 */
export function isPreinstalledVersion(type: string, version: string): boolean {
  const playerType = type as PlayerType;
  return PREINSTALLED_VERSIONS[playerType] === version;
}
