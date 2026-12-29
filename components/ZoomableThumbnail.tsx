'use client';

import React, { useCallback, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from './LanguageProvider';
import { iconButton } from './styles';

interface ZoomableThumbnailProps {
  src: string;
  alt: string;
  fit: 'contain' | 'cover';
  className?: string;
}

// Mouse previews let pointer events pass through. Tap and keyboard previews stay open.
type ZoomMode = 'hover' | 'pinned' | null;

export default function ZoomableThumbnail({ src, alt, fit, className = '' }: ZoomableThumbnailProps) {
  const [zoomMode, setZoomMode] = useState<ZoomMode>(null);
  const t = useTranslations();

  const handlePointerEnter = useCallback((event: React.PointerEvent) => {
    if (event.pointerType === 'mouse') setZoomMode('hover');
  }, []);
  const handlePointerLeave = useCallback(() => {
    setZoomMode((mode) => (mode === 'hover' ? null : mode));
  }, []);
  const handleClose = useCallback(() => setZoomMode(null), []);

  const isHover = zoomMode === 'hover';

  return (
    <>
      <button
        type="button"
        className={`${iconButton} relative cursor-zoom-in overflow-hidden ${className}`}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={() => setZoomMode((mode) => mode ?? 'pinned')}
        onKeyDown={(event) => {
          if (event.key === 'Escape') handleClose();
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={200}
          height={200}
          className={`h-full w-full rounded-md ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </button>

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
