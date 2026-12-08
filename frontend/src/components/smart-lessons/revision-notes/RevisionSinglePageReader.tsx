import React, { useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check
} from 'lucide-react';
import { RevisionPage, RevisionTopic, FitMode } from './types';
import { RevisionPageImage } from './RevisionPageImage';

interface RevisionSinglePageReaderProps {
  currentPageData: RevisionPage;
  currentPage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  zoomScale: number;
  fitMode: FitMode;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onSetFitMode?: (mode: FitMode) => void;
  onPageSustainedView: (pageNum: number) => void;
  currentTopic: RevisionTopic;
  nextTopic?: RevisionTopic | null;
  prevTopic?: RevisionTopic | null;
  onNextTopic?: () => void;
  onPrevTopic?: () => void;
  onBackToTopics?: () => void;
}

export function RevisionSinglePageReader({
  currentPageData,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  zoomScale,
  fitMode,
  onZoomIn,
  onZoomOut,
  onSetFitMode,
  onPageSustainedView,
  currentTopic,
  nextTopic,
  prevTopic,
  onNextTopic,
  onPrevTopic,
  onBackToTopics
}: RevisionSinglePageReaderProps) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const isLastPage = currentPage >= totalPages;
  const isFirstPage = currentPage <= 1;

  const handleTouchStart = (e: React.TouchEvent) => {
    // Only allow swipe transitions when not manually zoomed in
    if (fitMode === 'manual' && zoomScale > 1.05) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchStartX.current - touchEndX;
    const diffY = touchStartY.current - touchEndY;

    // Ensure horizontal swipe is dominant and significant (> 50px)
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
      if (diffX > 0) {
        if (!isLastPage) {
          onNextPage(); // Swiped left -> Next page
        } else if (onNextTopic && nextTopic) {
          onNextTopic(); // Swiped left on last page -> Next topic
        }
      } else if (diffX < 0) {
        if (!isFirstPage) {
          onPrevPage(); // Swiped right -> Previous page
        } else if (onPrevTopic && prevTopic) {
          onPrevTopic(); // Swiped right on first page -> Previous topic
        }
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleFitToggle = () => {
    if (!onSetFitMode) return;
    onSetFitMode(fitMode === 'fit-page' ? 'fit-width' : 'fit-page');
  };

  return (
    <div
      className="relative w-full max-w-5xl mx-auto flex flex-col items-center py-2 sm:py-4 px-1 sm:px-4 select-none overflow-x-auto touch-pan-x box-border pb-28 sm:pb-12"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* The Single Page Component */}
      <RevisionPageImage
        page={currentPageData}
        index={currentPage - 1}
        total={totalPages}
        zoomScale={zoomScale}
        fitMode={fitMode}
        onPageSustainedView={onPageSustainedView}
        isCurrent={true}
      />

      {/* Prominent Next Topic Card shown on the last page of the topic */}
      {isLastPage && (
        <div className="w-full max-w-[880px] my-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1228] via-[#0E1738] to-[#080D20] border border-cyan-500/30 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300 box-border">
          <div className="flex items-center gap-3 text-center sm:text-left min-w-0">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 justify-center sm:justify-start flex-wrap">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  Topic {currentTopic.topicNumber} Finished
                </span>
                <span className="text-[11px] font-mono text-white/50">
                  Page {totalPages} of {totalPages} completed
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white font-heading mt-1 truncate">
                {currentTopic.topicTitle}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0 justify-center">
            {nextTopic && onNextTopic ? (
              <button
                onClick={onNextTopic}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-xs sm:text-[13px] font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next Topic: Topic {nextTopic.topicNumber} • {nextTopic.topicTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onBackToTopics}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-[13px] font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                <span>Chapter 01 Notes Complete • All Topics</span>
                <Check className="w-4 h-4 stroke-[3]" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Desktop Bottom Page & Topic Navigation Bar */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[880px] mt-4 px-2">
        <div className="flex items-center gap-2">
          {isFirstPage && prevTopic && onPrevTopic ? (
            <button
              onClick={onPrevTopic}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1028] hover:bg-[#11183E] text-white/80 hover:text-white border border-white/10 text-xs font-bold font-heading transition-all cursor-pointer shadow-md"
              title={`Previous Topic: Topic ${prevTopic.topicNumber} (${prevTopic.topicTitle})`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev Topic: T{prevTopic.topicNumber}</span>
            </button>
          ) : (
            <button
              onClick={onPrevPage}
              disabled={isFirstPage}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1028] hover:bg-[#11183E] text-white border border-white/10 text-xs font-bold font-heading disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>
          )}
        </div>

        <span className="text-xs font-mono font-bold text-white/70">
          Page {currentPage} of {totalPages}
        </span>

        <div className="flex items-center gap-2">
          {isLastPage && nextTopic && onNextTopic ? (
            <button
              onClick={onNextTopic}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black text-xs font-extrabold font-heading transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              title={`Advance to Topic ${nextTopic.topicNumber}: ${nextTopic.topicTitle}`}
            >
              <span>Next Topic: T{nextTopic.topicNumber} • {nextTopic.topicTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onNextPage}
              disabled={isLastPage}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1028] hover:bg-[#11183E] text-white border border-white/10 text-xs font-bold font-heading disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-md"
            >
              <span>Next Page</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sticky Floating Navigation Pill */}
      <div className="sm:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 bg-[#090D22]/95 backdrop-blur-md border border-cyan-500/30 px-3 py-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.8)]">
        <button
          onClick={isFirstPage && prevTopic && onPrevTopic ? onPrevTopic : onPrevPage}
          disabled={isFirstPage && (!prevTopic || !onPrevTopic)}
          className="flex items-center justify-center w-10 h-10 rounded-full text-white disabled:opacity-25 hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          aria-label={isFirstPage && prevTopic ? 'Previous Topic' : 'Previous Page'}
        >
          {isFirstPage && prevTopic ? <ArrowLeft className="w-4 h-4 text-cyan-300" /> : <ChevronLeft className="w-5 h-5" />}
        </button>

        {onZoomOut && (
          <button
            onClick={onZoomOut}
            className="flex items-center justify-center w-9 h-9 rounded-full text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={handleFitToggle}
          className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] font-mono font-bold text-cyan-300 hover:bg-white/10 cursor-pointer whitespace-nowrap"
          title="Toggle Fit"
        >
          {currentPage}/{totalPages}
        </button>

        {onZoomIn && (
          <button
            onClick={onZoomIn}
            className="flex items-center justify-center w-9 h-9 rounded-full text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={isLastPage && nextTopic && onNextTopic ? onNextTopic : onNextPage}
          disabled={isLastPage && (!nextTopic || !onNextTopic)}
          className={`flex items-center justify-center w-10 h-10 rounded-full active:scale-95 transition-all cursor-pointer ${
            isLastPage && nextTopic ? 'bg-amber-500 text-black shadow-md' : 'text-white disabled:opacity-25 hover:bg-white/10'
          }`}
          aria-label={isLastPage && nextTopic ? 'Next Topic' : 'Next Page'}
          title={isLastPage && nextTopic ? `Next Topic: Topic ${nextTopic.topicNumber}` : 'Next Page'}
        >
          {isLastPage && nextTopic ? <ArrowRight className="w-4 h-4 stroke-[3]" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}