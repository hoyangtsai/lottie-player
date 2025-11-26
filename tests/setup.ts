/**
 * Vitest setup file for test environment configuration
 */

import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock lottie-web
vi.mock('lottie-web', () => ({
  default: {
    loadAnimation: vi.fn(() => ({
      play: vi.fn(),
      pause: vi.fn(),
      stop: vi.fn(),
      destroy: vi.fn(),
      goToAndStop: vi.fn(),
      setSpeed: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      totalFrames: 100,
      currentFrame: 0,
    })),
  },
}));

// Mock @lottiefiles/dotlottie-react
vi.mock('@lottiefiles/dotlottie-react', () => ({
  DotLottieReact: vi.fn(() => null),
}));

// Mock canvaskit-wasm (will be used when Skottie player is implemented)
vi.mock('canvaskit-wasm', () => ({
  default: vi.fn(),
}));
