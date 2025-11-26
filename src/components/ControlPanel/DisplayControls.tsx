/**
 * Display Controls Component
 * Transparency, background color, and fullscreen controls
 */

import React, { useRef } from 'react';
import { Maximize, Minimize, Droplet } from 'lucide-react';

export interface DisplayControlsProps {
  showTransparency: boolean;
  backgroundColor: string;
  isFullscreen: boolean;
  onToggleTransparency: () => void;
  onSetBackgroundColor: (color: string) => void;
  onToggleFullscreen: () => void;
}

/**
 * Display control buttons
 */
export const DisplayControls: React.FC<DisplayControlsProps> = ({
  showTransparency,
  backgroundColor,
  isFullscreen,
  onToggleTransparency,
  onSetBackgroundColor,
  onToggleFullscreen,
}) => {
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleColorButtonClick = () => {
    if (!showTransparency && colorInputRef.current) {
      colorInputRef.current.click();
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Fullscreen Toggle */}
      <button
        onClick={onToggleFullscreen}
        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
      >
        {isFullscreen ? (
          <Minimize className="w-5 h-5" />
        ) : (
          <Maximize className="w-5 h-5" />
        )}
      </button>

      {/* Transparency Toggle */}
      <button
        onClick={onToggleTransparency}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          showTransparency ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
        }`}
        aria-label="Toggle transparency"
        title="Transparency"
      >
	      <svg width="20" height="20" viewBox="0 0 15 15" fill="none">
	        <path
	          opacity="1"
	          fillRule="evenodd"
	          clipRule="evenodd"
	          d="M0 0H3V3H0V0ZM6 3H3V6H0V9H3V12H0V15H3V12H6V15H9V12H12V15H15V12H12V9H15V6H12V3H15V0H12V3H9V0H6V3ZM6 6V3H9V6H6ZM6 9H3V6H6V9ZM9 9V6H12V9H9ZM9 9H6V12H9V9Z"
	          fill="#000000"
	        />
	      </svg>
      </button>

      {/* Background Color Picker */}
      <div className="relative">
        <input
          ref={colorInputRef}
          type="color"
          value={backgroundColor}
          onChange={(e) => onSetBackgroundColor(e.target.value)}
          disabled={showTransparency}
          className="absolute inset-0 w-10 h-10 opacity-0 cursor-pointer"
          aria-label="Background color"
        />
        <button
          onClick={handleColorButtonClick}
          disabled={showTransparency}
          className={`w-10 h-10 flex items-center justify-center rounded transition-colors pointer-events-none ${
            showTransparency ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
          }`}
          style={{ color: showTransparency ? undefined : backgroundColor }}
          aria-label="Background color"
          title="Background Color"
        >
          <Droplet className="w-5 h-5 stroke-gray-600" />
        </button>
      </div>
    </div>
  );
};
