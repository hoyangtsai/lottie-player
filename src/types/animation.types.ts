/**
 * Animation data type definitions
 * Based on Lottie JSON schema
 */

/**
 * Lottie animation data structure
 * This is a simplified version - actual Lottie JSON has many more fields
 */
export interface AnimationData {
  v: string; // Version
  fr: number; // Frame rate
  ip: number; // In point (start frame)
  op: number; // Out point (end frame)
  w: number; // Width
  h: number; // Height
  nm: string; // Name
  ddd?: number; // 3D flag
  assets?: unknown[]; // Assets array
  layers: unknown[]; // Layers array
  [key: string]: unknown; // Allow additional properties
}

/**
 * Animation file metadata
 */
export interface AnimationFile {
  name: string;
  size: number;
  data: AnimationData;
}
