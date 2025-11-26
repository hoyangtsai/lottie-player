/**
 * Main Application Component
 * Integrates XState machine with all UI components
 */

import { useEffect, useCallback, useState } from 'react';
import { useMachine } from '@xstate/react';
import { appMachine } from './machines';
import { Header } from './components/Header';
import { PlayerGrid } from './components/PlayerGrid';
import { ControlPanel } from './components/ControlPanel';
import type { LayoutType } from './components/ControlPanel/LayoutControls';
import type { AnimationData, PlayerType } from './types';

/**
 * Main App component
 */
function App(): JSX.Element {
  const [state, send] = useMachine(appMachine);
  const [layout, setLayout] = useState<LayoutType>('grid-2x2');

  // Extract derived state
  const { present } = state.context;
  const canUndo = state.can({ type: 'UNDO' });
  const canRedo = state.can({ type: 'REDO' });

  /**
   * Handle animation file load
   */
  const handleLoad = useCallback(
    (data: AnimationData, fileName: string) => {
      send({ type: 'LOAD_ANIMATION', data, fileName });
    },
    [send]
  );

  /**
   * Handle player type/version change
   */
  const handlePlayerChange = useCallback(
    (playerId: string, playerType: PlayerType, version: string) => {
      send({ type: 'CHANGE_PLAYER', playerId, playerType, version });
    },
    [send]
  );

  /**
   * Handle player ready event
   */
  const handlePlayerReady = useCallback(
    (playerId: string, totalFrames: number) => {
      send({ type: 'PLAYER_READY', playerId, totalFrames });
    },
    [send]
  );

  /**
   * Handle player frame update
   */
  const handlePlayerFrame = useCallback(
    (playerId: string, frame: number) => {
      send({ type: 'PLAYER_FRAME', playerId, frame });
    },
    [send]
  );

  /**
   * Handle player complete event
   */
  const handlePlayerComplete = useCallback(
    (playerId: string) => {
      send({ type: 'PLAYER_COMPLETE', playerId });
    },
    [send]
  );

  /**
   * Handle player error
   */
  const handlePlayerError = useCallback(
    (playerId: string, error: Error) => {
      send({ type: 'PLAYER_ERROR', playerId, error });
      console.error(`Player ${playerId} error:`, error);
    },
    [send]
  );

  /**
   * Keyboard shortcuts
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      // Undo: Cmd+Z or Ctrl+Z
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();

        if (e.shiftKey) {
          // Redo: Cmd+Shift+Z or Ctrl+Shift+Z
          send({ type: 'REDO' });
        } else {
          // Undo
          send({ type: 'UNDO' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [send]);

  /**
   * Sync fullscreen state with browser fullscreen API
   */
  useEffect(() => {
    const handleFullscreenChange = (): void => {
      const isCurrentlyFullscreen = !!document.fullscreenElement;

      // Sync state with actual fullscreen status
      if (isCurrentlyFullscreen && !present.playback.isFullscreen) {
        send({ type: 'ENTER_FULLSCREEN' });
      } else if (!isCurrentlyFullscreen && present.playback.isFullscreen) {
        send({ type: 'EXIT_FULLSCREEN' });
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [present.playback.isFullscreen, send]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content Area - Contains PlayerGrid and ControlPanel */}
      <div className="flex-1 flex flex-col overflow-hidden min-h-0">
        {/* Player Grid - Fills remaining space after ControlPanel */}
        <div className="flex-1 min-h-0">
          <PlayerGrid
            players={present.players}
            animationData={present.animation?.data || null}
            playbackState={present.playback}
            layout={layout}
            onPlayerChange={handlePlayerChange}
            onPlayerReady={handlePlayerReady}
            onPlayerFrame={handlePlayerFrame}
            onPlayerComplete={handlePlayerComplete}
            onPlayerError={handlePlayerError}
            onLoad={handleLoad}
            showTransparency={present.playback.showTransparency}
            backgroundColor={present.playback.backgroundColor}
          />
        </div>

        {/* Control Panel - Fixed height 80px */}
        <div className="h-20 shrink-0">
          <ControlPanel
            playbackState={present.playback}
            canUndo={canUndo}
            canRedo={canRedo}
            layout={layout}
            onLayoutChange={setLayout}
            send={send}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
