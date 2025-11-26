/**
 * Undo/Redo Controls Component
 * Undo and redo buttons
 */

import React from 'react';
import { Undo, Redo } from 'lucide-react';

/**
 * UndoRedoControls component props
 */
export interface UndoRedoControlsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

/**
 * Undo/Redo control buttons
 */
export const UndoRedoControls: React.FC<UndoRedoControlsProps> = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}) => {
  return (
    <div className="flex items-center gap-1 border-l border-gray-200 pl-2">
      {/* Undo Button */}
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        aria-label="Undo"
        title="Undo (Cmd+Z)"
      >
        <Undo className="w-5 h-5" />
      </button>

      {/* Redo Button */}
      <button
        onClick={onRedo}
        disabled={!canRedo}
        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        aria-label="Redo"
        title="Redo (Cmd+Shift+Z)"
      >
        <Redo className="w-5 h-5" />
      </button>
    </div>
  );
};
