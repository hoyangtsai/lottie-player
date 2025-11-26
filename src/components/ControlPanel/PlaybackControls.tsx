/**
 * Playback Controls Component
 * Play/Pause/Stop buttons
 */

import React from 'react';
import { Play, Pause, Square } from 'lucide-react';

/**
 * PlaybackControls component props
 */
export interface PlaybackControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
}

/**
 * Playback control buttons
 */
export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  onPlay,
  onPause,
  onStop,
}) => {
  return (
    <div className="flex items-center gap-1">
      {/* Play/Pause Button */}
      <button
        onClick={isPlaying ? onPause : onPlay}
        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 fill-gray-600 stroke-gray-600" />
        ) : (
          <Play className="w-5 h-5 fill-gray-600 stroke-gray-600" />
        )}
      </button>

      {/* Stop Button */}
      <button
        onClick={onStop}
        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
        aria-label="Stop"
      >
        <Square className="w-5 h-5 fill-gray-600 stroke-gray-600" />
      </button>
    </div>
  );
};
