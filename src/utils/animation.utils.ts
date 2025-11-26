/**
 * Animation utility functions
 */

import type { AnimationData } from '../types';

/**
 * Validates if an object is valid AnimationData
 * @param data - Unknown data to validate
 * @returns Valid AnimationData object
 * @throws Error if validation fails
 */
export function validateAnimationData(data: unknown): AnimationData {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Animation data must be an object');
  }

  const obj = data as Record<string, unknown>;

  // Check required fields
  const requiredFields = ['v', 'fr', 'ip', 'op', 'w', 'h', 'layers'];
  for (const field of requiredFields) {
    if (!(field in obj)) {
      throw new Error(`Missing required field: ${field}`);
    }
  }

  // Validate types
  if (typeof obj.v !== 'string') {
    throw new Error('Field "v" must be a string');
  }

  if (typeof obj.fr !== 'number') {
    throw new Error('Field "fr" (frame rate) must be a number');
  }

  if (!Array.isArray(obj.layers)) {
    throw new Error('Field "layers" must be an array');
  }

  return obj as AnimationData;
}

/**
 * Calculate frame number from time
 * @param time - Time in seconds
 * @param frameRate - Frame rate (fps)
 * @returns Frame number
 */
export function calculateFrameFromTime(time: number, frameRate: number): number {
  return Math.floor(time * frameRate);
}

/**
 * Calculate time from frame number
 * @param frame - Frame number
 * @param frameRate - Frame rate (fps)
 * @returns Time in seconds
 */
export function calculateTimeFromFrame(frame: number, frameRate: number): number {
  return frame / frameRate;
}

/**
 * Get animation duration in seconds
 * @param animationData - Animation data
 * @returns Duration in seconds
 */
export function getAnimationDuration(animationData: AnimationData): number {
  const frameCount = animationData.op - animationData.ip;
  return calculateTimeFromFrame(frameCount, animationData.fr);
}

/**
 * Get total frames from animation data
 * @param animationData - Animation data
 * @returns Total number of frames
 */
export function getTotalFrames(animationData: AnimationData): number {
  return animationData.op - animationData.ip;
}
