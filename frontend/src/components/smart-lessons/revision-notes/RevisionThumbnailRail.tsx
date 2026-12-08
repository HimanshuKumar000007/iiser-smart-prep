import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { RevisionPage } from './types';

interface RevisionThumbnailRailProps {
  pages: RevisionPage[];
  currentPage: number;
  onSelectPage: (pageNum: number) => void;
  isOpen: boolean;
  onClose: () => void;
  viewedPages: number[];
}

export function RevisionThumbnailRail({
  pages,
  currentPage,
  onSelectPage,
  isOpen,
  onClose,
  viewedPages
}: RevisionThumbnailRailProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-72 sm:w-80 bg-[#070B1E]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div>
          <h3 className="text-sm font-bold text-white font-heading">Page Thumbnails</h3>
          <p className="text-[11px] text-white/50 font-mono">
            {pages.length} Pages · {viewedPages.length} Viewed
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Close Thumbnails"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Thumbnails Grid List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 no-scrollbar">
        {pages.map((p) => {
          const isSelected = p.pageNumber === currentPage;
          const isViewed = viewedPages.includes(p.pageNumber);

          return (
            <div
              key={p.pageNumber}
              onClick={() => {
                onSelectPage(p.pageNumber);
              }}
              className={`group flex items-center gap-3 p-2 rounded-xl transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-cyan-500/15 border-cyan-500/50 shadow-md ring-1 ring-cyan-500/40'
                  : 'bg-[#0A0F26] border-white/5 hover:border-white/20 hover:bg-[#0D1432]'
              }`}
            >
              {/* Thumbnail Image Container */}
              <div className="relative w-16 h-22 bg-white rounded-md overflow-hidden shrink-0 shadow-sm border border-black/10">
                <img
                  src={p.thumbnailUrl || p.secureUrl}
                  alt={`Thumbnail page ${p.pageNumber}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top select-none"
                />
                {isViewed && (
                  <div className="absolute top-1 right-1 bg-emerald-500 text-black p-0.5 rounded-full shadow-xs">
                    <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-cyan-300' : 'text-white/90'}`}>
                    Page {p.pageNumber}
                  </span>
                  {isSelected && (
                    <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded">
                      ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-white/50 truncate mt-0.5">
                  {p.topicTitle}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-white/40 font-mono">
                  <span>{Math.round(p.bytes / 1024)} KB</span>
                  <span>•</span>
                  <span>{p.width}x{p.height}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
