/**
 * Player Slot Component
 * Individual player container with type/version selectors
 */

import React, { useCallback, useRef } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { LottieWebPlayer, DotLottiePlayer, SkottiePlayer } from '../players';
import { CHECKERBOARD_PATTERN, getDefaultVersion } from '../../constants';
import { parseAnimationFile } from '../../utils';
import { usePlayerVersions } from '../../hooks';
import type { PlayerConfig, AnimationData, PlayerType, PlaybackState } from '../../types';

/**
 * PlayerSlot component props
 */
export interface PlayerSlotProps {
  config: PlayerConfig;
  animationData: AnimationData | null;
  playbackState: PlaybackState;
  onPlayerChange: (playerId: string, playerType: PlayerType, version: string) => void;
  onPlayerReady: (playerId: string, totalFrames: number) => void;
  onPlayerFrame: (playerId: string, frame: number) => void;
  onPlayerComplete: (playerId: string) => void;
  onPlayerError: (playerId: string, error: Error) => void;
  onLoad: (data: AnimationData, fileName: string) => void;
  showTransparency: boolean;
  backgroundColor: string;
}

/**
 * Player slot with controls
 */
export const PlayerSlot: React.FC<PlayerSlotProps> = ({
  config,
  animationData,
  playbackState,
  onPlayerChange,
  onPlayerReady,
  onPlayerFrame,
  onPlayerComplete,
  onPlayerError,
  onLoad,
  showTransparency,
  backgroundColor,
}) => {
  const { versions, isLoading: isLoadingVersions } = usePlayerVersions(config.type);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handle player type change - reset to pre-installed version
   */
  const handleTypeChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const newType = event.target.value as PlayerType;
      // Reset to pre-installed (default) version when changing type
      const defaultVersion = getDefaultVersion(newType);
      onPlayerChange(config.id, newType, defaultVersion);
    },
    [config.id, onPlayerChange]
  );

  /**
   * Handle version change
   */
  const handleVersionChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      onPlayerChange(config.id, config.type, event.target.value);
    },
    [config.id, config.type, onPlayerChange]
  );

  /**
   * Handle file upload click
   */
  const handleUploadClick = useCallback(() => {
    if (!animationData && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [animationData]);

  /**
   * Handle file selection
   */
  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      try {
        const data = await parseAnimationFile(file);
        onLoad(data, file.name);
      } catch (error) {
        console.error('File upload error:', error);
        alert((error as Error).message);
      }

      // Reset input so same file can be selected again
      event.target.value = '';
    },
    [onLoad]
  );

  /**
   * Render appropriate player component
   */
  const renderPlayer = (): React.ReactNode => {
    const playerProps = {
      id: config.id,
      animationData,
      isPlaying: playbackState.isPlaying,
      isPaused: playbackState.isPaused,
      currentFrame: playbackState.currentFrame,
      totalFrames: playbackState.totalFrames,
      speed: playbackState.speed,
      loop: playbackState.loop,
      version: config.version,
      onReady: onPlayerReady,
      onFrame: onPlayerFrame,
      onComplete: onPlayerComplete,
      onError: onPlayerError,
    };

    switch (config.type) {
      case 'lottie-web':
        return <LottieWebPlayer {...playerProps} />;
      case 'dotlottie-web':
        return <DotLottiePlayer {...playerProps} />;
      case 'skottie':
        return <SkottiePlayer {...playerProps} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="border border-gray-300 p-4 flex flex-col gap-3 h-full"
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.lottie"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Player type and version selectors */}
      <div className="flex gap-2 shrink-0">
        <select
          value={config.type}
          onChange={handleTypeChange}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="lottie-web">lottie-web</option>
          <option value="dotlottie-web">dotlottie-web</option>
          <option value="skottie">skottie</option>
        </select>

        <select
          value={config.version}
          onChange={handleVersionChange}
          disabled={isLoadingVersions}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isLoadingVersions ? (
            <option>Loading...</option>
          ) : (
            versions.map((v) => (
              <option key={v.version} value={v.version}>
                {v.label}
              </option>
            ))
          )}
        </select>
        {isLoadingVersions && (
          <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
        )}
      </div>

      {/* Player container */}
      <div
        className={`flex-1 rounded-md overflow-hidden min-h-[200px] ${
          !animationData ? 'cursor-pointer hover:bg-gray-100 transition-colors' : ''
        }`}
        style={{
          background: showTransparency ? CHECKERBOARD_PATTERN : backgroundColor,
        }}
        onClick={handleUploadClick}
      >
        {!animationData ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-3">
            <Upload className="w-16 h-16" />
            <div className="text-center">
              <p className="font-medium text-gray-600">Click to upload</p>
              <p className="text-sm text-gray-400 mt-1">.json or .lottie</p>
            </div>
          </div>
        ) : (
          renderPlayer()
        )}
      </div>
    </div>
  );
};
