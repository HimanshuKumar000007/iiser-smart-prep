import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  LayoutList,
  Columns,
  Grid,
  ArrowLeft,
  ChevronsUpDown,
  Maximize,
  SlidersHorizontal,
  Check,
  Minimize
} from 'lucide-react';
import { ReadingMode, RevisionTopic, FitMode } from './types';

interface RevisionReaderToolbarProps {
  readingMode: ReadingMode;
  onToggleReadingMode: (mode: ReadingMode) => void;
  currentPage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onSelectPage: (pageNum: number) => void;
  zoomScale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onSetZoomScale: (scale: number) => void;
  fitMode: FitMode;
  onSetFitMode: (mode: FitMode) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isThumbnailOpen: boolean;
  onToggleThumbnail: () => void;
  topics: RevisionTopic[];
  currentTopic: RevisionTopic;
  onSelectTopic: (topicId: string) => void;
  onBackToTopics: () => void;
}

const ZOOM_PRESETS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

export function RevisionReaderToolbar({
  readingMode,
  onToggleReadingMode,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onSelectPage,
  zoomScale,
  onZoomIn,
  onZoomOut,
  onSetZoomScale,
  fitMode,
  onSetFitMode,
  isFullscreen,
  onToggleFullscreen,
  isThumbnailOpen,
  onToggleThumbnail,
  topics,
  currentTopic,
  onSelectTopic,
  onBackToTopics
}: RevisionReaderToolbarProps) {
  const [isPageJumpOpen, setIsPageJumpOpen] = useState(false);
  const [isZoomMenuOpen, setIsZoomMenuOpen] = useState(false);

  const pageJumpRef = useRef<HTMLDivElement>(null);
  const zoomMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pageJumpRef.current && !pageJumpRef.current.contains(e.target as Node)) {
        setIsPageJumpOpen(false);
      }
      if (zoomMenuRef.current && !zoomMenuRef.current.contains(e.target as Node)) {
        setIsZoomMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFitToggle = () => {
    if (fitMode === 'fit-page') {
      onSetFitMode('fit-width');
    } else {
      onSetFitMode('fit-page');
    }
  };

  return (
    <div className="sticky top-0 z-30 w-full bg-[#060916]/95 backdrop-blur-md border-b border-white/10 px-2 sm:px-4 py-2 shadow-xl">
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2 box-border">
        {/* Left Side: Back to Topics & Topic Selector */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            onClick={onBackToTopics}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-semibold font-heading transition-colors cursor-pointer shrink-0"
            title="Back to Topics Overview"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden md:inline">All Topics</span>
            <span className="inline md:hidden text-[11px]">Topics</span>
          </button>

          {/* Topic Dropdown Switcher */}
          <div className="relative group shrink-0">
            <select
              value={currentTopic.topicId}
              onChange={(e) => onSelectTopic(e.target.value)}
              aria-label="Select topic"
              className="appearance-none bg-[#0B1028] hover:bg-[#101738] text-cyan-300 border border-cyan-500/30 rounded-xl px-2.5 py-1.5 pr-6 sm:pr-7 text-xs font-semibold font-heading cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400 max-w-[110px] xs:max-w-[140px] sm:max-w-[200px] md:max-w-[240px] truncate"
            >
              {topics.map((t) => (
                <option key={t.topicId} value={t.topicId} className="bg-[#0B1028] text-white">
                  T{t.topicNumber}: {t.topicTitle} ({t.totalPages}p)
                </option>
              ))}
            </select>
            <ChevronsUpDown className="w-3.5 h-3.5 text-cyan-400 absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Center: Page Navigation & Quick Page Jump */}
        <div ref={pageJumpRef} className="relative flex items-center gap-0.5 sm:gap-1 bg-[#090D22] border border-white/10 p-0.5 sm:p-1 rounded-xl shrink-0">
          <button
            onClick={onPrevPage}
            disabled={currentPage <= 1}
            className={`p-1 sm:p-1.5 rounded-lg transition-colors cursor-pointer ${
              currentPage <= 1
                ? 'opacity-30 cursor-not-allowed text-white/40'
                : 'hover:bg-white/10 text-white/80 hover:text-white'
            }`}
            title="Previous Page (Left Arrow or 'k')"
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Clickable Page Counter for Quick Jump */}
          <button
            onClick={() => setIsPageJumpOpen((prev) => !prev)}
            className="px-1.5 sm:px-2 py-0.5 rounded hover:bg-white/10 text-xs font-mono font-bold text-white/90 whitespace-nowrap cursor-pointer transition-colors"
            title="Click to jump to any page"
          >
            {currentPage} <span className="text-white/40 font-normal">/ {totalPages}</span>
          </button>

          <button
            onClick={onNextPage}
            disabled={currentPage >= totalPages}
            className={`p-1 sm:p-1.5 rounded-lg transition-colors cursor-pointer ${
              currentPage >= totalPages
                ? 'opacity-30 cursor-not-allowed text-white/40'
                : 'hover:bg-white/10 text-white/80 hover:text-white'
            }`}
            title="Next Page (Right Arrow or 'j')"
            aria-label="Next Page"
          >
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Quick Page Jump Popover */}
          {isPageJumpOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 sm:w-60 bg-[#0B1028] border border-cyan-500/30 rounded-2xl p-3 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-heading">
                  Jump to Page
                </span>
                <span className="text-[10px] font-mono text-white/50">{totalPages} pages</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 max-h-48 overflow-y-auto p-0.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      onSelectPage(num);
                      setIsPageJumpOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      num === currentPage
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-md'
                        : 'bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/5'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Zoom, Fit, Mode & Fullscreen */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Zoom Controls Pill */}
          <div ref={zoomMenuRef} className="relative flex items-center gap-0.5 bg-[#090D22] border border-white/10 p-0.5 sm:p-1 rounded-xl">
            <button
              onClick={onZoomOut}
              disabled={fitMode === 'manual' && zoomScale <= 0.5}
              className="p-1 sm:p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer"
              title="Zoom Out (-)"
              aria-label="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            {/* Clickable Zoom Percentage Button */}
            <button
              onClick={() => setIsZoomMenuOpen((prev) => !prev)}
              className="px-1 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold text-cyan-300 hover:text-cyan-200 cursor-pointer rounded hover:bg-white/5"
              title="Zoom options"
            >
              {fitMode === 'fit-page' ? 'Fit P' : fitMode === 'fit-width' ? 'Fit W' : `${Math.round(zoomScale * 100)}%`}
            </button>

            <button
              onClick={onZoomIn}
              disabled={fitMode === 'manual' && zoomScale >= 2.0}
              className="p-1 sm:p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer"
              title="Zoom In (+)"
              aria-label="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {/* Zoom Presets Dropdown */}
            {isZoomMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-44 bg-[#0B1028] border border-cyan-500/30 rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 px-2 py-1 font-heading">
                  Fit Options
                </div>
                <button
                  onClick={() => {
                    onSetFitMode('fit-width');
                    setIsZoomMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-heading font-medium cursor-pointer transition-colors ${
                    fitMode === 'fit-width' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <span>Fit to Width</span>
                  {fitMode === 'fit-width' && <Check className="w-3 h-3 text-cyan-400" />}
                </button>
                <button
                  onClick={() => {
                    onSetFitMode('fit-page');
                    setIsZoomMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-heading font-medium cursor-pointer transition-colors ${
                    fitMode === 'fit-page' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <span>Fit Whole Page</span>
                  {fitMode === 'fit-page' && <Check className="w-3 h-3 text-cyan-400" />}
                </button>

                <div className="h-px bg-white/10 my-1.5" />
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 px-2 py-1 font-heading">
                  Zoom Levels
                </div>
                {ZOOM_PRESETS.map((scale) => (
                  <button
                    key={scale}
                    onClick={() => {
                      onSetZoomScale(scale);
                      setIsZoomMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                      fitMode === 'manual' && zoomScale === scale
                        ? 'bg-amber-500/20 text-amber-300 font-bold'
                        : 'text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <span>{Math.round(scale * 100)}%</span>
                    {fitMode === 'manual' && zoomScale === scale && <Check className="w-3 h-3 text-amber-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dedicated One-Click Fit Button */}
          <button
            onClick={handleFitToggle}
            className={`hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-semibold font-heading transition-colors cursor-pointer border ${
              fitMode === 'fit-page'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-white/5 text-white/70 hover:text-white border-white/10 hover:bg-white/10'
            }`}
            title={fitMode === 'fit-page' ? 'Switch to Fit Width' : 'Fit Entire Page'}
          >
            <Maximize className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{fitMode === 'fit-page' ? 'Fit Page' : 'Fit Width'}</span>
          </button>

          {/* Reading Mode Switcher (Continuous vs Single) */}
          <div className="hidden xs:flex items-center p-0.5 rounded-xl bg-[#090D22] border border-white/10">
            <button
              onClick={() => onToggleReadingMode('single')}
              className={`p-1.5 rounded-lg text-xs font-heading transition-all cursor-pointer ${
                readingMode === 'single'
                  ? 'bg-cyan-500 text-black shadow-xs font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
              title="Single Page Mode"
              aria-label="Single Page Mode"
            >
              <Columns className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onToggleReadingMode('continuous')}
              className={`p-1.5 rounded-lg text-xs font-heading transition-all cursor-pointer ${
                readingMode === 'continuous'
                  ? 'bg-cyan-500 text-black shadow-xs font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
              title="Continuous Vertical Scroll Mode"
              aria-label="Continuous Vertical Scroll Mode"
            >
              <LayoutList className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Thumbnails Drawer Toggle */}
          <button
            onClick={onToggleThumbnail}
            className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-semibold font-heading flex items-center gap-1.5 transition-colors cursor-pointer border ${
              isThumbnailOpen
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-white/5 text-white/70 hover:text-white border-white/10 hover:bg-white/10'
            }`}
            title="Toggle Page Thumbnails"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Pages</span>
          </button>

          {/* Fullscreen Focus Mode */}
          <button
            onClick={onToggleFullscreen}
            className={`p-1.5 sm:p-1.5 rounded-xl text-xs transition-colors cursor-pointer border ${
              isFullscreen
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-white/5 text-white/70 hover:text-white border-white/10 hover:bg-white/10'
            }`}
            title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Fullscreen Focus Mode'}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}