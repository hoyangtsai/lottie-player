/**
 * Main application state machine
 * Manages global state with undo/redo functionality
 */

import { setup, assign } from 'xstate';
import type { AppEvent, AppState, HistoryState } from '../types';
import { DEFAULT_PLAYERS, DEFAULT_PLAYBACK_STATE, MAX_HISTORY_SIZE } from '../constants';

/**
 * Initial application state
 */
const initialState: AppState = {
  players: DEFAULT_PLAYERS,
  animation: null,
  playback: DEFAULT_PLAYBACK_STATE,
  zoom: 100,
  mode: 'global',
};

/**
 * Initial context with history for undo/redo
 */
const initialContext: HistoryState = {
  past: [],
  present: initialState,
  future: [],
};

/**
 * Application state machine
 */
export const appMachine = setup({
  types: {
    context: {} as HistoryState,
    events: {} as AppEvent,
  },

  actions: {
    /**
     * Save current state to history before mutation
     */
    saveSnapshot: assign(({ context }) => ({
      past: [...context.past, context.present].slice(-MAX_HISTORY_SIZE),
      present: context.present,
      future: [],
    })),

    /**
     * Load animation data
     */
    loadAnimation: assign(({ context, event }) => {
      if (event.type !== 'LOAD_ANIMATION') return context;

      return {
        ...context,
        present: {
          ...context.present,
          animation: {
            name: event.fileName,
            size: 0,
            data: event.data,
          },
          playback: {
            ...context.present.playback,
            totalFrames: event.data.op - event.data.ip,
            currentFrame: 0,
          },
        },
      };
    }),

    /**
     * Start playback
     */
    play: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: true,
          isPaused: false,
          isStopped: false,
        },
      },
    })),

    /**
     * Pause playback
     */
    pause: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: false,
          isPaused: true,
        },
      },
    })),

    /**
     * Stop playback
     */
    stop: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isPlaying: false,
          isPaused: false,
          isStopped: true,
          currentFrame: 0,
        },
      },
    })),

    /**
     * Seek to specific frame
     */
    seek: assign(({ context, event }) => {
      if (event.type !== 'SEEK') return context;

      const { totalFrames } = context.present.playback;
      const clampedFrame = Math.max(0, Math.min(event.frame, totalFrames));

      return {
        ...context,
        present: {
          ...context.present,
          playback: {
            ...context.present.playback,
            currentFrame: clampedFrame,
          },
        },
      };
    }),

    /**
     * Set playback speed
     */
    setSpeed: assign(({ context, event }) => {
      if (event.type !== 'SET_SPEED') return context;

      return {
        ...context,
        present: {
          ...context.present,
          playback: {
            ...context.present.playback,
            speed: event.speed,
          },
        },
      };
    }),

    /**
     * Toggle loop
     */
    toggleLoop: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          loop: !context.present.playback.loop,
        },
      },
    })),

    /**
     * Toggle transparency mode
     */
    toggleTransparency: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          showTransparency: !context.present.playback.showTransparency,
        },
      },
    })),

    /**
     * Set background color
     */
    setBackgroundColor: assign(({ context, event }) => {
      if (event.type !== 'SET_BACKGROUND_COLOR') return context;
      const newContext = {
        ...context,
        present: {
          ...context.present,
          playback: {
            ...context.present.playback,
            backgroundColor: event.color,
          },
        },
      };
      return newContext;
    }),

    /**
     * Enter fullscreen mode
     */
    enterFullscreen: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isFullscreen: true,
        },
      },
    })),

    /**
     * Exit fullscreen mode
     */
    exitFullscreen: assign(({ context }) => ({
      ...context,
      present: {
        ...context.present,
        playback: {
          ...context.present.playback,
          isFullscreen: false,
        },
      },
    })),

    /**
     * Set zoom level
     */
    setZoom: assign(({ context, event }) => {
      if (event.type !== 'SET_ZOOM') return context;

      return {
        ...context,
        present: {
          ...context.present,
          zoom: event.zoom,
        },
      };
    }),

    /**
     * Change player type/version
     */
    changePlayer: assign(({ context, event }) => {
      if (event.type !== 'CHANGE_PLAYER') return context;

      const { playerId, playerType, version } = event;

      return {
        ...context,
        present: {
          ...context.present,
          players: context.present.players.map((player) =>
            player.id === playerId
              ? { ...player, type: playerType, version }
              : player
          ),
        },
      };
    }),

    /**
     * Toggle player enabled state
     */
    togglePlayer: assign(({ context, event }) => {
      if (event.type !== 'TOGGLE_PLAYER') return context;

      return {
        ...context,
        present: {
          ...context.present,
          players: context.present.players.map((player) =>
            player.id === event.playerId
              ? { ...player, enabled: !player.enabled }
              : player
          ),
        },
      };
    }),

    /**
     * Handle player ready event
     */
    playerReady: assign(({ context, event }) => {
      if (event.type !== 'PLAYER_READY') return context;

      // Update total frames if this is the first player to load
      if (context.present.playback.totalFrames === 0) {
        return {
          ...context,
          present: {
            ...context.present,
            playback: {
              ...context.present.playback,
              totalFrames: event.totalFrames,
            },
          },
        };
      }

      return context;
    }),

    /**
     * Handle player frame update
     */
    playerFrame: assign(({ context, event }) => {
      if (event.type !== 'PLAYER_FRAME') return context;

      // Only update if playing
      if (context.present.playback.isPlaying) {
        return {
          ...context,
          present: {
            ...context.present,
            playback: {
              ...context.present.playback,
              currentFrame: event.frame,
            },
          },
        };
      }

      return context;
    }),

    /**
     * Handle player complete event
     */
    playerComplete: assign(({ context, event }) => {
      if (event.type !== 'PLAYER_COMPLETE') return context;

      // If not looping, pause playback
      if (!context.present.playback.loop) {
        return {
          ...context,
          present: {
            ...context.present,
            playback: {
              ...context.present.playback,
              isPlaying: false,
              isPaused: true,
            },
          },
        };
      }

      return context;
    }),

    /**
     * Handle player error event
     */
    playerError: assign(({ context, event }) => {
      if (event.type !== 'PLAYER_ERROR') return context;

      // Log error and pause playback
      console.error(`Player ${event.playerId} error:`, event.error);

      return {
        ...context,
        present: {
          ...context.present,
          playback: {
            ...context.present.playback,
            isPlaying: false,
            isPaused: true,
          },
        },
      };
    }),

    /**
     * Undo - restore from past
     */
    undo: assign(({ context }) => {
      const previous = context.past[context.past.length - 1];
      if (!previous) return context;

      return {
        past: context.past.slice(0, -1),
        present: previous,
        future: [context.present, ...context.future],
      };
    }),

    /**
     * Redo - restore from future
     */
    redo: assign(({ context }) => {
      const next = context.future[0];
      if (!next) return context;

      return {
        past: [...context.past, context.present],
        present: next,
        future: context.future.slice(1),
      };
    }),
  },

  guards: {
    /**
     * Check if undo is possible
     */
    canUndo: ({ context }) => context.past.length > 0,

    /**
     * Check if redo is possible
     */
    canRedo: ({ context }) => context.future.length > 0,

    /**
     * Check if animation is loaded
     */
    hasAnimation: ({ context }) => context.present.animation !== null,
  },
}).createMachine({
  id: 'app',
  initial: 'idle',
  context: initialContext,

  states: {
    /**
     * Idle state - no animation loaded
     */
    idle: {
      on: {
        LOAD_ANIMATION: {
          target: 'loaded',
          actions: ['saveSnapshot', 'loadAnimation'],
        },
        TOGGLE_TRANSPARENCY: {
          actions: ['saveSnapshot', 'toggleTransparency'],
        },
        SET_BACKGROUND_COLOR: {
          actions: ['saveSnapshot', 'setBackgroundColor'],
        },
        ENTER_FULLSCREEN: {
          actions: 'enterFullscreen',
        },
        EXIT_FULLSCREEN: {
          actions: 'exitFullscreen',
        },
        UNDO: {
          guard: 'canUndo',
          actions: ['undo'],
        },
        REDO: {
          guard: 'canRedo',
          actions: ['redo'],
        },
      },
    },

    /**
     * Loaded state - animation loaded, has playback substates
     */
    loaded: {
      initial: 'stopped',

      on: {
        LOAD_ANIMATION: {
          target: 'loaded',
          actions: ['saveSnapshot', 'loadAnimation'],
        },
        CHANGE_PLAYER: {
          actions: ['saveSnapshot', 'changePlayer'],
        },
        TOGGLE_PLAYER: {
          actions: ['saveSnapshot', 'togglePlayer'],
        },
        SET_SPEED: {
          actions: ['saveSnapshot', 'setSpeed'],
        },
        TOGGLE_LOOP: {
          actions: ['saveSnapshot', 'toggleLoop'],
        },
        TOGGLE_TRANSPARENCY: {
          actions: ['saveSnapshot', 'toggleTransparency'],
        },
        SET_BACKGROUND_COLOR: {
          actions: ['saveSnapshot', 'setBackgroundColor'],
        },
        ENTER_FULLSCREEN: {
          actions: 'enterFullscreen',
        },
        EXIT_FULLSCREEN: {
          actions: 'exitFullscreen',
        },
        SET_ZOOM: {
          actions: ['saveSnapshot', 'setZoom'],
        },
        PLAYER_READY: {
          actions: ['playerReady'],
        },
        PLAYER_FRAME: {
          actions: ['playerFrame'],
        },
        PLAYER_COMPLETE: {
          actions: ['playerComplete'],
        },
        PLAYER_ERROR: {
          actions: ['playerError'],
        },
        UNDO: {
          guard: 'canUndo',
          actions: ['undo'],
        },
        REDO: {
          guard: 'canRedo',
          actions: ['redo'],
        },
      },

      states: {
        /**
         * Stopped - animation at beginning
         */
        stopped: {
          on: {
            PLAY: {
              target: 'playing',
              actions: ['saveSnapshot', 'play'],
            },
          },
        },

        /**
         * Playing - animation is playing
         */
        playing: {
          on: {
            PAUSE: {
              target: 'paused',
              actions: ['saveSnapshot', 'pause'],
            },
            STOP: {
              target: 'stopped',
              actions: ['saveSnapshot', 'stop'],
            },
            SEEK: {
              actions: ['saveSnapshot', 'seek'],
            },
          },
        },

        /**
         * Paused - animation paused at current frame
         */
        paused: {
          on: {
            PLAY: {
              target: 'playing',
              actions: ['saveSnapshot', 'play'],
            },
            STOP: {
              target: 'stopped',
              actions: ['saveSnapshot', 'stop'],
            },
            SEEK: {
              actions: ['saveSnapshot', 'seek'],
            },
          },
        },
      },
    },
  },
});
