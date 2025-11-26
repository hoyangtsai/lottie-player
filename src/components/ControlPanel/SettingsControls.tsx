/**
 * Settings Controls Component
 * Loop, speed, and zoom controls
 */

import React from 'react';
import { Repeat } from 'lucide-react';
import { SPEED_OPTIONS } from '../../constants';
import { DisplayControls } from './DisplayControls';

/**
 * SettingsControls component props
 */
export interface SettingsControlsProps {
  loop: boolean;
  speed: number;
  zoom?: number;
  onToggleLoop: () => void;
  onSetSpeed: (speed: number) => void;
  onSetZoom?: (zoom: number) => void;
  showTransparency: boolean;
  backgroundColor: string;
  isFullscreen: boolean;
  onToggleTransparency: () => void;
  onSetBackgroundColor: (color: string) => void;
  onToggleFullscreen: () => void;
}

/**
 * Settings controls
 */
export const SettingsControls: React.FC<SettingsControlsProps> = ({
  loop,
  speed,
  onToggleLoop,
  onSetSpeed,
  showTransparency,
  backgroundColor,
  isFullscreen,
  onToggleTransparency,
  onSetBackgroundColor,
  onToggleFullscreen,
}) => {
  return (
    <div className="flex items-center gap-2">
      {/* Loop Toggle */}
      <button
        onClick={onToggleLoop}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          loop ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
        }`}
        aria-label="Toggle loop"
        title="Loop"
      >
        <Repeat className="w-5 h-5" />
      </button>

      {/* Speed Control */}
      <select
        value={speed}
        onChange={(e) => onSetSpeed(parseFloat(e.target.value))}
        className="px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Playback speed"
      >
        {SPEED_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}x
          </option>
        ))}
      </select>

      {/* Separator */}
      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Display Controls */}
      <DisplayControls
        showTransparency={showTransparency}
        backgroundColor={backgroundColor}
        isFullscreen={isFullscreen}
        onToggleTransparency={onToggleTransparency}
        onSetBackgroundColor={onSetBackgroundColor}
        onToggleFullscreen={onToggleFullscreen}
      />
    </div>
  );
};
