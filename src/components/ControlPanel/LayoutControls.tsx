/**
 * Layout Controls Component
 * Radio buttons for switching between different player layouts
 */

import React from 'react';
import { Columns2, Columns4, Grid2x2, Square } from 'lucide-react';

/**
 * Layout type options
 */
export type LayoutType = 'single' | '2-columns' | '4-columns' | 'grid-2x2';

/**
 * LayoutControls component props
 */
export interface LayoutControlsProps {
  currentLayout: LayoutType;
  onLayoutChange: (layout: LayoutType) => void;
}

/**
 * Layout controls with radio buttons
 */
export const LayoutControls: React.FC<LayoutControlsProps> = ({
  currentLayout,
  onLayoutChange,
}) => {
  return (
    <div className="flex items-center gap-1 shrink-0">
      {/* Single Player */}
      <button
        type="button"
        onClick={() => onLayoutChange('single')}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          currentLayout === 'single'
            ? 'bg-transparent'
            : 'bg-transparent hover:bg-gray-100'
        }`}
        style={currentLayout === 'single' ? { color: '#00ddb3' } : { color: '#6b7280' }}
        title="Single player"
        aria-label="Single player layout"
      >
        <Square />
      </button>

      {/* 2 Columns */}
      <button
        type="button"
        onClick={() => onLayoutChange('2-columns')}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          currentLayout === '2-columns'
            ? 'bg-transparent'
            : 'bg-transparent hover:bg-gray-100'
        }`}
        style={currentLayout === '2-columns' ? { color: '#00ddb3' } : { color: '#6b7280' }}
        title="2 columns"
        aria-label="2 columns layout"
      >
        <Columns2 />
      </button>

      {/* 4 Columns */}
      <button
        type="button"
        onClick={() => onLayoutChange('4-columns')}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          currentLayout === '4-columns'
            ? 'bg-transparent'
            : 'bg-transparent hover:bg-gray-100'
        }`}
        style={currentLayout === '4-columns' ? { color: '#00ddb3' } : { color: '#6b7280' }}
        title="4 columns"
        aria-label="4 columns layout"
      >
        <Columns4 className="" />
      </button>

      {/* 2x2 Grid */}
      <button
        type="button"
        onClick={() => onLayoutChange('grid-2x2')}
        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
          currentLayout === 'grid-2x2'
            ? 'bg-transparent'
            : 'bg-transparent hover:bg-gray-100'
        }`}
        style={currentLayout === 'grid-2x2' ? { color: '#00ddb3' } : { color: '#6b7280' }}
        title="2x2 grid"
        aria-label="2x2 grid layout"
      >
        <Grid2x2 />
      </button>
    </div>
  );
};
