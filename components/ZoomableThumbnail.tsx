'use client';

import React, { useCallback, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from './LanguageProvider';
import { iconButton } from './styles';

interface ZoomableThumbnailProps {
  src: string;
  alt: string;
  className?: string;
}

// 'hover': the preview follows the pointer over the thumbnail and never takes pointer events,
// so it can't trap the mouse. 'touch': no hover exists, so the preview is a dismissible overlay.
type ZoomMode = 'hover' | 'touch' | null;

export default function ZoomableThumbnail({ src, alt, className = '' }: ZoomableThumbnailProps) {
  const [zoomMode, setZoomMode] = useState<ZoomMode>(null);
  const t = useTranslations();

  const handleMouseEnter = useCallback(() => setZoomMode('hover'), []);
  const handleMouseLeave = useCallback(() => {
    setZoomMode((mode) => (mode === 'hover' ? null : mode));
  }, []);
  const handleClose = useCallback(() => setZoomMode(null), []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    setZoomMode('touch');
  }, []);

  const isHover = zoomMode === 'hover';

  return (
    <>
      <div
        className={`relative cursor-zoom-in overflow-hidden ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
      >
        <Image
          src={src}
          alt={alt}
          width={200}
          height={200}
          className="h-full w-full rounded-md object-cover"
        />
      </div>

      {zoomMode && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center ${isHover ? 'pointer-events-none' : ''}`}
          onClick={isHover ? undefined : handleClose}
        >
          <div className="relative flex items-center justify-center">
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={800}
              className="rounded-lg border border-neutral-300 object-contain shadow-md"
              style={{
                width: '80vw',
                height: '80vh',
                maxWidth: '80vw',
                maxHeight: '80vh',
                opacity: 1,
                backgroundColor: 'white',
              }}
            />
            {!isHover && (
              <button
                type="button"
                className={`absolute top-4 right-4 border border-neutral-300 bg-white dark:border-neutral-300 dark:bg-white dark:text-neutral-500 dark:hover:bg-neutral-100 dark:hover:text-neutral-900 ${iconButton}`}
                onClick={handleClose}
                aria-label={t.fileList.closePreview}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
