/**
 * usePlayerVersions Hook
 * Fetches and caches player versions from npm registry
 */

import { useState, useEffect, useCallback } from 'react';
import type { PlayerType, PlayerVersion } from '../types';
import { fetchAvailableVersions, getPreinstalledVersion } from '../utils/playerLoader.utils';
import { getPlayerVersions } from '../constants';

interface UsePlayerVersionsResult {
  versions: PlayerVersion[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Hook to fetch and manage player versions for a specific player type
 * Uses cached version list to avoid re-fetching on type switch
 */
export function usePlayerVersions(playerType: PlayerType): UsePlayerVersionsResult {
  const [versions, setVersions] = useState<PlayerVersion[]>(() => {
    // Initialize with static fallback versions
    return getPlayerVersions(playerType);
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchVersions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const fetchedVersions = await fetchAvailableVersions(playerType);
      setVersions(fetchedVersions);
    } catch (err) {
      console.warn(`Failed to fetch versions for ${playerType}:`, err);
      setError(err instanceof Error ? err : new Error('Failed to fetch versions'));
      
      // Fallback to static versions with pre-installed marked
      const preinstalledVersion = getPreinstalledVersion(playerType);
      const staticVersions = getPlayerVersions(playerType);
      
      // Ensure we have at least the pre-installed version
      if (staticVersions.length === 0) {
        setVersions([{
          type: playerType,
          version: preinstalledVersion,
          label: `${preinstalledVersion} (local)`,
          isLocal: true,
        }]);
      } else {
        setVersions(staticVersions);
      }
    } finally {
      setIsLoading(false);
    }
  }, [playerType]);

  useEffect(() => {
    fetchVersions();
  }, [fetchVersions]);

  const refetch = useCallback(() => {
    fetchVersions();
  }, [fetchVersions]);

  return {
    versions,
    isLoading,
    error,
    refetch,
  };
}
