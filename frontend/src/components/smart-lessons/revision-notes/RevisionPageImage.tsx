import React, { useState, useEffect, useRef, useMemo } from 'react';
import { RefreshCw, AlertCircle, Eye } from 'lucide-react';
import { RevisionPage, FitMode } from './types';

interface RevisionPageImageProps {
  page: RevisionPage;
  index: number;
  total: number;
  zoomScale?: number;
  fitMode?: FitMode;
  onPageSustainedView?: (pageNum: number) => void;
  isCurrent?: boolean;
  onDoubleTap?: () => void;
}

export function RevisionPageImage({
  page,
  index,
  total,
  zoomScale = 1.0,
  fitMode = 'fit-width',
  onPageSustainedView,
  isCurrent = false,
  onDoubleTap
}: RevisionPageImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // IntersectionObserver for meaningful sustained reading (2 seconds visible)
  useEffect(() => {
    if (!containerRef.current || !onPageSustainedView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (!timerRef.current) {
            timerRef.current = setTimeout(() => {
              onPageSustainedView(page.pageNumber);
            }, 2000);
          }
        } else {
          if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
          }
        }
      },
      { threshold: [0.5] }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [page.pageNumber, onPageSustainedView]);

  const handleRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    setRetryKey((prev) => prev + 1);
  };

  // Determine aspect ratio
  const aspectRatio = page.aspectRatio || (page.width && page.height ? page.width / page.height : 0.714);

  // High-res URL selection when zoomed in
  const imageSource = useMemo(() => {
    if (zoomScale >= 1.25 && page.secureUrl) {
      return page.secureUrl;
    }
    return page.optimizedUrl || page.secureUrl;
  }, [zoomScale, page.secureUrl, page.optimizedUrl]);

  // Compute container and sheet styles based on fitMode & zoomScale
  let containerStyle: React.CSSProperties = {};
  let sheetStyle: React.CSSProperties = {};

  if (fitMode === 'fit-page') {
    // Fits entire page within the viewport without vertical scrolling
    containerStyle = {
      width: '100%',
      maxWidth: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    };
    sheetStyle = {
      maxHeight: 'min(calc(100vh - 160px), 960px)',
      width: 'auto',
      aspectRatio: `${aspectRatio}`
    };
  } else if (fitMode === 'fit-width') {
    // Fits width cleanly to available reader width (up to 880px max on desktop, 100% on mobile)
    containerStyle = {
      width: '100%',
      maxWidth: '880px'
    };
    sheetStyle = {
      width: '100%',
      height: 'auto'
    };
  } else {
    // Manual Zoom percentage (e.g. 50%, 75%, 100%, 125%, 150%, 200%)
    // Scales physical layout box with natural overflow panning. Zero horizontal cropping!
    const baseWidthPx = 860;
    const computedWidthPx = Math.round(baseWidthPx * zoomScale);
    containerStyle = {
      width: `${computedWidthPx}px`,
      maxWidth: 'none',
      minWidth: `${computedWidthPx}px`
    };
    sheetStyle = {
      width: '100%',
      height: 'auto'
    };
  }

  return (
    <div
      ref={containerRef}
      id={`page-container-${page.pageNumber}`}
      onDoubleClick={onDoubleTap}
      className={`relative mx-auto my-3 sm:my-6 transition-all duration-150 ${
        isCurrent ? 'ring-2 ring-cyan-500/50 ring-offset-4 ring-offset-[#060916]' : ''
      }`}
      style={containerStyle}
    >
      {/* Page Header / Counter bar */}
      <div className="flex items-center justify-between pb-2 px-1 text-[11px] font-mono text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400/60" />
          <span className="font-semibold text-white/80">Page {page.pageNumber}</span> of {total}
        </span>
        <span className="hidden sm:inline text-white/40 truncate max-w-[280px]">
          {page.topicTitle}
        </span>
      </div>

      {/* Page Container with White Sheet Appearance */}
      <div
        className="relative bg-white rounded-lg sm:rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] overflow-hidden border border-black/10 mx-auto"
        style={{
          ...sheetStyle,
          aspectRatio: !isLoaded && !hasError && fitMode !== 'fit-page' ? `${aspectRatio}` : undefined,
          minHeight: !isLoaded ? '380px' : undefined
        }}
      >
        {/* Loading Skeleton */}
        {!isLoaded && !hasError && (
          <div className="absolute inset-0 bg-neutral-100 flex flex-col items-center justify-center space-y-3 animate-pulse">
            <div className="w-12 h-12 rounded-xl bg-neutral-300 flex items-center justify-center text-neutral-500">
              <Eye className="w-6 h-6 animate-spin text-neutral-400" />
            </div>
            <span className="text-xs font-mono font-medium text-neutral-500">
              Loading Page {page.pageNumber}...
            </span>
          </div>
        )}

        {/* Error Fallback with Retry */}
        {hasError && (
          <div className="absolute inset-0 bg-neutral-100 flex flex-col items-center justify-center p-6 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-rose-500" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-neutral-800">Failed to load page image</p>
              <p className="text-xs text-neutral-500 max-w-sm">
                The handwritten revision page could not be fetched. Check your internet connection.
              </p>
            </div>
            <button
              onClick={handleRetry}
              className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-900 text-white text-xs font-bold font-heading flex items-center gap-2 cursor-pointer shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Load</span>
            </button>
          </div>
        )}

        {/* The Handwritten Image Delivered from Cloudinary */}
        <img
          key={retryKey}
          src={imageSource}
          alt={page.imageAltText || `Revision page ${page.pageNumber}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`block select-none transition-opacity duration-300 ${
            fitMode === 'fit-page' ? 'h-full w-auto max-h-[min(calc(100vh-160px),960px)] mx-auto object-contain' : 'w-full h-auto'
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Subtle Watermark Badge at page bottom */}
        {isLoaded && (
          <div className="absolute bottom-2 right-2 bg-neutral-900/60 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono text-white/80 pointer-events-none select-none">
            SmartPrep • P{page.pageNumber}
          </div>
        )}
      </div>
    </div>
  );
}
