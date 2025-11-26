/**
 * File handling utility functions
 */

import type { AnimationData } from '../types';
import { MAX_FILE_SIZE, ACCEPTED_FILE_EXTENSIONS } from '../constants';
import { validateAnimationData } from './animation.utils';

/**
 * Validates a file for animation upload
 * @param file - File to validate
 * @returns True if valid
 * @throws Error if validation fails
 */
export async function validateFile(file: File): Promise<boolean> {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(
      `File size (${(file.size / 1024 / 1024).toFixed(2)}MB) exceeds maximum allowed size (${MAX_FILE_SIZE / 1024 / 1024}MB)`
    );
  }

  // Check file extension
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!ACCEPTED_FILE_EXTENSIONS.includes(extension)) {
    throw new Error(
      `File type "${extension}" is not supported. Accepted types: ${ACCEPTED_FILE_EXTENSIONS.join(', ')}`
    );
  }

  return true;
}

/**
 * Parse animation file and extract data
 * @param file - File to parse
 * @returns Animation data
 * @throws Error if parsing fails
 */
export async function parseAnimationFile(file: File): Promise<AnimationData> {
  // First validate the file
  await validateFile(file);

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const data = JSON.parse(text);

        // Validate the parsed data
        const validatedData = validateAnimationData(data);
        resolve(validatedData);
      } catch (error) {
        reject(
          new Error(
            `Failed to parse animation file: ${error instanceof Error ? error.message : 'Unknown error'}`
          )
        );
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
}

/**
 * Format file size to human-readable string
 * @param bytes - File size in bytes
 * @returns Formatted string (e.g., "2.5 MB")
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}
