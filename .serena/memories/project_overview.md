# Project Overview

## Purpose
Multi-Player Lottie Synchronization System - A production-ready single-page application that integrates and synchronizes multiple Lottie players with unified playback controls managed by XState.

## Key Features
- **Multiple Lottie Players**: Side-by-side comparison of lottie-web, dotlottie-web, and Skottie (placeholder)
- **Synchronized Playback**: Global controls that synchronize playback across all players in a 2x2 grid
- **Individual Player Controls**: Switch player types and versions independently per slot
- **Undo/Redo**: Full state time-travel with keyboard shortcuts (Cmd+Z / Cmd+Shift+Z)
- **State Machine**: XState v5 for predictable state management with history snapshots (50 states)
- **TypeScript**: Strict mode with full type safety, no implicit any
- **Tailwind CSS**: Modern, responsive UI design

## Current Status
✅ **COMPLETE** - All core features implemented
- All validation passing (TypeScript, ESLint, Build)
- Tests setup created but test writing is pending
- Ready for manual testing and production deployment

## Architecture Highlights
1. **XState v5 State Machine**: Manages global application state with undo/redo
2. **Player Wrapper Pattern**: Unified interface for different Lottie implementations
3. **Strict Modular Structure**: All files < 500 lines, components organized with index/types/utils/constants
4. **Frame Synchronization**: RequestAnimationFrame loop keeps all players in sync

## State Machine States
- **idle**: No animation loaded
- **loaded**: Animation loaded (has substates)
  - stopped: Default state
  - playing: Animation playing
  - paused: Animation paused

## Key Documentation Files
- **PLANNING.md**: Architecture and design decisions
- **TASK.md**: Task tracking and progress
- **CLAUDE.md**: Project conventions and rules (MUST FOLLOW)
- **README.md**: User-facing documentation
