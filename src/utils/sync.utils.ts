/**
 * Synchronization utility functions
 */

/**
 * Create a synchronization loop using requestAnimationFrame
 * @param callback - Function to call on each frame
 * @returns Animation frame ID
 */
export function createSyncLoop(callback: FrameRequestCallback): number {
  return requestAnimationFrame(callback);
}

/**
 * Cancel a synchronization loop
 * @param id - Animation frame ID to cancel
 */
export function cancelSyncLoop(id: number): void {
  cancelAnimationFrame(id);
}

/**
 * Debounce function to limit how often a function can fire
 * @param fn - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * Throttle function to limit execution frequency
 * @param fn - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;

  return function (this: unknown, ...args: Parameters<T>): void {
    const now = Date.now();

    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}
