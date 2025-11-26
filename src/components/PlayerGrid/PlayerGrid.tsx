/**
 * Player Grid Component
 * Dynamic grid layout for displaying multiple players
 */

import React from 'react';
import { PlayerSlot } from '../PlayerSlot';
import type { PlayerConfig, AnimationData, PlayerType, PlaybackState } from '../../types';
import type { LayoutType } from '../ControlPanel/LayoutControls';

/**
 * PlayerGrid component props
 */
export interface PlayerGridProps {
  players: PlayerConfig[];
  animationData: AnimationData | null;
  playbackState: PlaybackState;
  layout: LayoutType;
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
 * Get grid layout configuration based on layout type
 */
const getLayoutConfig = (layout: LayoutType) => {
  switch (layout) {
    case 'single':
      return {
        gridCols: 'grid-cols-1',
        gridRows: 'grid-rows-1',
        playerCount: 1,
      };
    case '2-columns':
      return {
        gridCols: 'grid-cols-2',
        gridRows: 'grid-rows-1',
        playerCount: 2,
      };
    case '4-columns':
      return {
        gridCols: 'grid-cols-4',
        gridRows: 'grid-rows-1',
        playerCount: 4,
      };
    case 'grid-2x2':
      return {
        gridCols: 'grid-cols-2',
        gridRows: 'grid-rows-2',
        playerCount: 4,
      };
    default:
      return {
        gridCols: 'grid-cols-2',
        gridRows: 'grid-rows-2',
        playerCount: 4,
      };
  }
};

/**
 * Dynamic grid of player slots
 */
export const PlayerGrid: React.FC<PlayerGridProps> = ({
  players,
  animationData,
  playbackState,
  layout,
  onPlayerChange,
  onPlayerReady,
  onPlayerFrame,
  onPlayerComplete,
  onPlayerError,
  onLoad,
  showTransparency,
  backgroundColor,
}) => {
  const layoutConfig = getLayoutConfig(layout);
  const visiblePlayers = players.slice(0, layoutConfig.playerCount);

  return (
    <div className={`grid ${layoutConfig.gridCols} ${layoutConfig.gridRows} gap-0 w-full h-full`}>
      {visiblePlayers.map((player) => (
        <PlayerSlot
          key={player.id}
          config={player}
          animationData={animationData}
          playbackState={playbackState}
          onPlayerChange={onPlayerChange}
          onPlayerReady={onPlayerReady}
          onPlayerFrame={onPlayerFrame}
          onPlayerComplete={onPlayerComplete}
          onPlayerError={onPlayerError}
          onLoad={onLoad}
          showTransparency={showTransparency}
          backgroundColor={backgroundColor}
        />
      ))}
    </div>
  );
};
