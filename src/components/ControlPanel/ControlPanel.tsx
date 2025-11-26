/**
 * Control Panel Component
 * Main control panel composing all sub-controls
 */

import React, { useCallback } from 'react';
import { LayoutControls, type LayoutType } from './LayoutControls';
import { PlaybackControls } from './PlaybackControls';
import { ProgressBar } from './ProgressBar';
import { SettingsControls } from './SettingsControls';
import { UndoRedoControls } from './UndoRedoControls';
import type { PlaybackState, AppEvent } from '../../types';

/**
 * ControlPanel component props
 */
export interface ControlPanelProps {
  playbackState: PlaybackState;
  canUndo: boolean;
  canRedo: boolean;
  layout: LayoutType;
  onLayoutChange: (layout: LayoutType) => void;
  send: (event: AppEvent) => void;
}

/**
 * Main control panel
 */
export const ControlPanel: React.FC<ControlPanelProps> = ({
  playbackState,
  canUndo,
  canRedo,
  layout,
  onLayoutChange,
  send,
}) => {
  const handleLayoutChange = useCallback(
    (newLayout: LayoutType) => {
      onLayoutChange(newLayout);
      send({ type: 'CHANGE_LAYOUT', layout: newLayout });
    },
    [onLayoutChange, send]
  );

  const handlePlay = useCallback(() => {
    send({ type: 'PLAY' });
  }, [send]);

  const handlePause = useCallback(() => {
    send({ type: 'PAUSE' });
  }, [send]);

  const handleStop = useCallback(() => {
    send({ type: 'STOP' });
  }, [send]);

  const handleSeek = useCallback(
    (frame: number) => {
      send({ type: 'SEEK', frame });
    },
    [send]
  );

  const handleToggleLoop = useCallback(() => {
    send({ type: 'TOGGLE_LOOP' });
  }, [send]);

  const handleSetSpeed = useCallback(
    (speed: number) => {
      send({ type: 'SET_SPEED', speed });
    },
    [send]
  );

  const handleToggleTransparency = useCallback(() => {
    send({ type: 'TOGGLE_TRANSPARENCY' });
  }, [send]);

  const handleSetBackgroundColor = useCallback(
    (color: string) => {
      send({ type: 'SET_BACKGROUND_COLOR', color });
    },
    [send]
  );

  const handleToggleFullscreen = useCallback(() => {
    if (!playbackState.isFullscreen) {
      // Request fullscreen - state will be synced by fullscreenchange event in App.tsx
      document.documentElement.requestFullscreen()
        .catch((err) => {
          console.error('Fullscreen error:', err);
        });
    } else {
      // Exit fullscreen - state will be synced by fullscreenchange event in App.tsx
      if (document.fullscreenElement) {
        document.exitFullscreen()
          .catch((err) => {
            console.error('Exit fullscreen error:', err);
          });
      }
    }
  }, [playbackState.isFullscreen]);

  const handleUndo = useCallback(() => {
    send({ type: 'UNDO' });
  }, [send]);

  const handleRedo = useCallback(() => {
    send({ type: 'REDO' });
  }, [send]);

  return (
    <div className="w-full h-full bg-white border-t border-gray-200 px-4 flex items-center shadow-lg">
      <div className="w-full flex items-center gap-4">
        <LayoutControls
          currentLayout={layout}
          onLayoutChange={handleLayoutChange}
        />

        <PlaybackControls
          isPlaying={playbackState.isPlaying}
          onPlay={handlePlay}
          onPause={handlePause}
          onStop={handleStop}
        />

        <ProgressBar
          currentFrame={playbackState.currentFrame}
          totalFrames={playbackState.totalFrames}
          onSeek={handleSeek}
        />

        <SettingsControls
          loop={playbackState.loop}
          speed={playbackState.speed}
          onToggleLoop={handleToggleLoop}
          onSetSpeed={handleSetSpeed}
          showTransparency={playbackState.showTransparency}
          backgroundColor={playbackState.backgroundColor}
          isFullscreen={playbackState.isFullscreen}
          onToggleTransparency={handleToggleTransparency}
          onSetBackgroundColor={handleSetBackgroundColor}
          onToggleFullscreen={handleToggleFullscreen}
        />

        <UndoRedoControls
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
        />
      </div>
    </div>
  );
};
