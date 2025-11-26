/**
 * Progress Bar Component
 * Seek slider and frame counter
 */

import React, { useCallback } from 'react';

/**
 * ProgressBar component props
 */
export interface ProgressBarProps {
  currentFrame: number;
  totalFrames: number;
  onSeek: (frame: number) => void;
}

/**
 * Progress bar with seek slider
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentFrame,
  totalFrames,
  onSeek,
}) => {
  /**
   * Handle slider input
   */
  const handleSliderChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const frame = parseInt(event.target.value, 10);
      onSeek(frame);
    },
    [onSeek]
  );

  return (
    <div className="flex-1 flex items-center gap-4">
      {/* Seek Slider */}
      <input
        type="range"
        min="0"
        max={totalFrames || 100}
        value={currentFrame}
        onChange={handleSliderChange}
        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        aria-label="Seek"
      />

      {/* Frame Counter */}
      <div className="text-sm text-gray-600 font-mono min-w-[80px] text-right">
        {currentFrame} / {totalFrames}
      </div>
    </div>
  );
};
