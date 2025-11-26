/**
 * File Uploader Component
 * Handles animation file uploads with validation
 */

import React, { useCallback, useRef, useState } from 'react';
import { parseAnimationFile } from '../../utils';
import type { AnimationData } from '../../types';

/**
 * FileUploader component props
 */
export interface FileUploaderProps {
  onLoad: (data: AnimationData, fileName: string) => void;
}

/**
 * File uploader component
 */
export const FileUploader: React.FC<FileUploaderProps> = ({ onLoad }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * Handle file selection
   */
  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      setError(null);
      setLoading(true);

      try {
        const data = await parseAnimationFile(file);
        onLoad(data, file.name);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load file');
      } finally {
        setLoading(false);
        // Reset input so the same file can be selected again
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    },
    [onLoad]
  );

  /**
   * Trigger file input click
   */
  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="mb-6">
      <input
        ref={fileInputRef}
        type="file"
        accept=".lottie,.json"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload animation file"
      />

      <button
        onClick={handleClick}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Loading...' : 'Load Animation'}
      </button>

      {error && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}
    </div>
  );
};
