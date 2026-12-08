import React, { useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { RevisionPage, RevisionTopic, FitMode } from './types';
import { RevisionPageImage } from './RevisionPageImage';

interface RevisionContinuousReaderProps {
  pages: RevisionPage[];
  currentPage: number;
  zoomScale: number;
  fitMode: FitMode;
  onPageSustainedView: (pageNum: number) => void;
  onVisiblePageChange: (pageNum: number) => void;
  currentTopic: RevisionTopic;
  nextTopic?: RevisionTopic | null;
  prevTopic?: RevisionTopic | null;
  onNextTopic?: () => void;
  onPrevTopic?: () => void;
  onBackToTopics?: () => void;
}

export function RevisionContinuousReader({
  pages,
  currentPage,
  zoomScale,
  fitMode,
  onPageSustainedView,
  onVisiblePageChange,
  currentTopic,
  nextTopic,
  prevTopic,
  onNextTopic,
  onPrevTopic,
  onBackToTopics
}: RevisionContinuousReaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isUserScrollingRef = useRef(false);

  // Track scroll position to update current page number
  useEffect(() => {
    const handleScroll = () => {
      if (isUserScrollingRef.current) return;

      const pageElements = pages.map((p) => ({
        pageNum: p.pageNumber,
        el: document.getElementById(`page-container-${p.pageNumber}`)
      }));

      const scrollMid = window.scrollY + window.innerHeight / 3;

      for (const item of pageElements) {
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + rect.height;
          if (scrollMid >= top && scrollMid <= bottom) {
            onVisiblePageChange(item.pageNum);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pages, onVisiblePageChange]);

  return (
    <div
      ref={containerRef}
      className="w-full flex flex-col items-center py-2 sm:py-6 px-1 sm:px-4 overflow-x-auto touch-pan-x box-border"
    >
      {pages.map((page, index) => (
        <RevisionPageImage
          key={page.imagePublicId || page.pageNumber}
          page={page}
          index={index}
          total={pages.length}
          zoomScale={zoomScale}
          fitMode={fitMode}
          onPageSustainedView={onPageSustainedView}
          isCurrent={page.pageNumber === currentPage}
        />
      ))}

      {/* End of Continuous Reading: Next Topic Milestone Card */}
      <div className="w-full max-w-[880px] my-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0C1228] via-[#0E1738] to-[#080D20] border border-cyan-500/30 shadow-2xl flex flex-col items-center text-center space-y-4 animate-in fade-in duration-300 box-border">
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
          <Sparkles className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 inline-block">
            Topic {currentTopic.topicNumber} Notes Completed
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            {currentTopic.topicTitle}
          </h3>
          <p className="text-xs sm:text-[13px] text-white/60 max-w-md mx-auto">
            You have reviewed all {pages.length} handwritten pages for this topic.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          {prevTopic && onPrevTopic && (
            <button
              onClick={onPrevTopic}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-semibold font-heading flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev: Topic {prevTopic.topicNumber}</span>
            </button>
          )}

          {nextTopic && onNextTopic ? (
            <button
              onClick={onNextTopic}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-xs sm:text-[13.5px] font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-amber-500/20"
            >
              <span>Continue to Topic {nextTopic.topicNumber}: {nextTopic.topicTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onBackToTopics}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-[13.5px] font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-emerald-500/20"
            >
              <span>Chapter 01 Complete • Back to All Topics</span>
              <Check className="w-4 h-4 stroke-[3]" />
            </button>
          )}

          {onBackToTopics && nextTopic && (
            <button
              onClick={onBackToTopics}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-semibold font-heading transition-colors cursor-pointer"
            >
              All Topics
            </button>
          )}
        </div>
      </div>
    </div>
  );
}