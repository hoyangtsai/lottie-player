/**
 * Player Version Loader Utilities
 * Handles dynamic loading of player libraries from CDN and npm registry version fetching
 */

import type { PlayerType, PlayerVersion } from '../types';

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
const CDN_ENTRY_FILES: Record<PlayerType, string> = {
  'lottie-web': 'build/player/lottie.min.js',
  'dotlottie-web': 'dist/index.js',
  'skottie': 'bin/full/canvaskit.js',
};

/**
 * Global variable names exposed by each library when loaded via CDN
 * Note: dotlottie-web is an ES module and uses dynamic import instead
 */
const GLOBAL_VAR_NAMES: Record<PlayerType, string> = {
  'lottie-web': 'lottie',
  'dotlottie-web': '', // ES module - uses dynamic import
  'skottie': 'CanvasKitInit',
};

/**
 * Whether the player type uses ES modules (requires dynamic import)
 */
const IS_ES_MODULE: Record<PlayerType, boolean> = {
  'lottie-web': false,
  'dotlottie-web': true,
  'skottie': false,
};

/**
 * Cache for fetched version lists (avoids re-fetching on type switch)
 */
const versionListCache = new Map<PlayerType, PlayerVersion[]>();

/**
 * Cache for loaded player modules (allows quick re-selection)
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const loadedModulesCache = new Map<string, Promise<any>>();

/**
 * Track loaded script elements for cleanup
 */
const loadedScripts = new Map<string, HTMLScriptElement>();

/**
 * Build CDN URL for a specific package version
 */
export function buildCdnUrl(playerType: PlayerType, version: string): string {
  const packageName = NPM_PACKAGE_NAMES[playerType];
  const entryFile = CDN_ENTRY_FILES[playerType];
  return `https://unpkg.com/${packageName}@${version}/${entryFile}`;
}

/**
 * Check if a version string is a pre-release (contains -alpha, -beta, -rc, etc.)
 */
function isPreRelease(version: string): boolean {
  return /[-]/.test(version);
}

/**
 * Compare semantic versions for sorting (descending order)
 */
function compareVersions(a: string, b: string): number {
  const partsA = a.split('.').map(Number);
  const partsB = b.split('.').map(Number);
  
  for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
    const numA = partsA[i] || 0;
    const numB = partsB[i] || 0;
    if (numA !== numB) {
      return numB - numA; // Descending order
    }
  }
  return 0;
}

/**
 * Fetch available versions from npm registry
 * Returns latest 10 stable versions (excludes pre-releases)
 */
export async function fetchAvailableVersions(playerType: PlayerType): Promise<PlayerVersion[]> {
  // Check cache first
  const cached = versionListCache.get(playerType);
  if (cached) {
    return cached;
  }

  const packageName = NPM_PACKAGE_NAMES[playerType];
  const preinstalledVersion = PREINSTALLED_VERSIONS[playerType];
  
  try {
    const response = await fetch(`https://registry.npmjs.org/${packageName}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch versions: ${response.statusText}`);
    }
    
    const data = await response.json();
    const allVersions = Object.keys(data.versions || {});
    
    // Filter out pre-releases and sort by version (descending)
    const stableVersions = allVersions
      .filter(v => !isPreRelease(v))
      .sort(compareVersions)
      .slice(0, 10);
    
    // Build PlayerVersion objects
    const versions: PlayerVersion[] = stableVersions.map(version => ({
      type: playerType,
      version,
      label: version === preinstalledVersion ? `${version} (local)` : version,
      isLocal: version === preinstalledVersion,
      cdnUrl: version === preinstalledVersion ? undefined : buildCdnUrl(playerType, version),
    }));
    
    // Ensure pre-installed version is at the top if not already included
    const hasPreinstalled = versions.some(v => v.version === preinstalledVersion);
    if (!hasPreinstalled) {
      versions.unshift({
        type: playerType,
        version: preinstalledVersion,
        label: `${preinstalledVersion} (local)`,
        isLocal: true,
      });
    } else {
      // Move pre-installed to top
      const preinstalledIndex = versions.findIndex(v => v.version === preinstalledVersion);
      if (preinstalledIndex > 0) {
        const [preinstalled] = versions.splice(preinstalledIndex, 1);
        versions.unshift(preinstalled);
      }
    }
    
    // Cache the result
    versionListCache.set(playerType, versions);
    
    return versions;
  } catch (error) {
    console.warn(`Failed to fetch versions for ${packageName}:`, error);
    
    // Return only pre-installed version on error
    const fallbackVersions: PlayerVersion[] = [{
      type: playerType,
      version: preinstalledVersion,
      label: `${preinstalledVersion} (local)`,
      isLocal: true,
    }];
    
    versionListCache.set(playerType, fallbackVersions);
    return fallbackVersions;
  }
}

/**
 * Generate a cache key for a specific player type and version
 */
function getCacheKey(playerType: PlayerType, version: string): string {
  return `${playerType}@${version}`;
}

/**
 * Load a player library from CDN
 * Returns a promise that resolves to the loaded module
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loadPlayerVersion(playerType: PlayerType, version: string): Promise<any> {
  const cacheKey = getCacheKey(playerType, version);
  
  // Check if this version is already loaded or loading
  const cached = loadedModulesCache.get(cacheKey);
  if (cached) {
    return cached;
  }
  
  // For pre-installed versions, return null (caller should use bundled import)
  if (version === PREINSTALLED_VERSIONS[playerType]) {
    return Promise.resolve(null);
  }
  
  const cdnUrl = buildCdnUrl(playerType, version);
  
  const loadPromise = (async () => {
    // For ES modules (dotlottie-web), use dynamic import
    if (IS_ES_MODULE[playerType]) {
      try {
        const module = await import(/* @vite-ignore */ cdnUrl);
        return module;
      } catch (error) {
        throw new Error(`Failed to load ${playerType} v${version} from CDN: ${error}`);
      }
    }
    
    // For script-based modules, use script injection
    const globalVarName = GLOBAL_VAR_NAMES[playerType];
    
    // Create and load script
    const script = document.createElement('script');
    script.src = cdnUrl;
    script.async = true;
    
    await new Promise<void>((resolve, reject) => {
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load ${playerType} v${version} from CDN`));
      document.head.appendChild(script);
    });
    
    // Store script reference for cleanup
    loadedScripts.set(cacheKey, script);
    
    // Get the loaded module from global scope
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const module = (window as any)[globalVarName];
    
    if (!module) {
      throw new Error(`${globalVarName} not found after loading script`);
    }
    
    // For CanvasKit, we need to initialize it
    if (playerType === 'skottie') {
      const CanvasKitInit = module;
      const canvasKit = await CanvasKitInit({
        locateFile: (file: string) => {
          const packageName = NPM_PACKAGE_NAMES['skottie'];
          return `https://unpkg.com/${packageName}@${version}/bin/full/${file}`;
        },
      });
      return canvasKit;
    }
    
    return module;
  })();
  
  // Cache the loading promise
  loadedModulesCache.set(cacheKey, loadPromise);
  
  // On error, remove from cache so we can retry
  loadPromise.catch(() => {
    loadedModulesCache.delete(cacheKey);
  });
  
  return loadPromise;
}

/**
 * Unload a previously loaded player version
 * Removes script tag and clears cache entry
 */
export function unloadPlayerVersion(playerType: PlayerType, version: string): void {
  const cacheKey = getCacheKey(playerType, version);
  
  // Don't unload pre-installed versions
  if (version === PREINSTALLED_VERSIONS[playerType]) {
    return;
  }
  
  // Remove script element
  const script = loadedScripts.get(cacheKey);
  if (script && script.parentNode) {
    script.parentNode.removeChild(script);
    loadedScripts.delete(cacheKey);
  }
  
  // Clear from module cache
  loadedModulesCache.delete(cacheKey);
  
  // Clear global variable (optional, may cause issues if other code depends on it)
  // const globalVarName = GLOBAL_VAR_NAMES[playerType];
  // delete (window as any)[globalVarName];
}

/**
 * Check if a version is the pre-installed (bundled) version
 */
export function isPreinstalledVersion(playerType: PlayerType, version: string): boolean {
  return version === PREINSTALLED_VERSIONS[playerType];
}

/**
 * Get pre-installed version for a player type
 */
export function getPreinstalledVersion(playerType: PlayerType): string {
  return PREINSTALLED_VERSIONS[playerType];
}

/**
 * Clear all caches (useful for testing or forced refresh)
 */
export function clearAllCaches(): void {
  versionListCache.clear();
  
  // Unload all loaded scripts
  loadedScripts.forEach((script) => {
    if (script.parentNode) {
      script.parentNode.removeChild(script);
    }
  });
  loadedScripts.clear();
  loadedModulesCache.clear();
}
