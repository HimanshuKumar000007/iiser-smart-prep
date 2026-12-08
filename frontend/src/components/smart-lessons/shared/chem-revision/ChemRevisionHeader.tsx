import React from 'react';
import {
  Zap,
  BookOpen,
  Brain,
  Search,
  Bookmark,
  Highlighter,
  LayoutDashboard,
  Clock,
  Menu,
} from 'lucide-react';
import { RevisionMode } from './types';
import { useSafeIsLight } from './ChemMathView';

export interface ChemRevisionHeaderProps {
  subject: string;
  chapterNumber: number;
  chapterTitle: string;
  topicCount: number;
  moduleCount: number;
  totalMinutes: number;
  completedModulesCount: number;
  bookmarkCount: number;
  highlightCount: number;
  viewMode: RevisionMode;
  onChangeViewMode: (mode: RevisionMode) => void;
  showMasterOverview: boolean;
  onToggleMasterOverview: () => void;
  filterMode: 'all' | 'bookmarked' | 'highlighted';
  onChangeFilterMode: (filter: 'all' | 'bookmarked' | 'highlighted') => void;
  onOpenSearch: () => void;
  onToggleMobileToc: () => void;
}

export const ChemRevisionHeader: React.FC<ChemRevisionHeaderProps> = ({
  subject,
  chapterNumber,
  chapterTitle,
  topicCount,
  moduleCount,
  totalMinutes,
  completedModulesCount,
  bookmarkCount,
  highlightCount,
  viewMode,
  onChangeViewMode,
  showMasterOverview,
  onToggleMasterOverview,
  filterMode,
  onChangeFilterMode,
  onOpenSearch,
  onToggleMobileToc,
}) => {
  const isLight = useSafeIsLight();
  const pct = moduleCount > 0 ? Math.round((completedModulesCount / moduleCount) * 100) : 0;

  return (
    <div
      className={`w-full min-w-0 py-2.5 md:p-5 md:rounded-2xl border-b md:border space-y-2.5 md:space-y-4 ${
        isLight
          ? 'border-slate-200 text-slate-900 md:bg-white md:shadow-sm'
          : 'border-white/10 text-white md:bg-gradient-to-br md:from-[#0c1228] md:to-[#070b18] md:border-amber-500/20 md:shadow-xl'
      }`}
    >
      {/* Compact Metadata + Utility Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${
                isLight
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              }`}
            >
              {subject} · Ch {String(chapterNumber).padStart(2, '0')}
            </span>
            <span className={`text-[12px] font-mono flex items-center gap-1 ${isLight ? 'text-cyan-700' : 'text-cyan-300'}`}>
              <Clock className="w-3.5 h-3.5" /> ~{totalMinutes}m
            </span>
            <span className={`hidden sm:inline text-xs font-mono ${isLight ? 'text-slate-500' : 'text-white/55'}`}>
              · {topicCount} Topics · {moduleCount} Modules
            </span>
          </div>

          <h2 className="hidden md:block text-2xl font-extrabold font-heading tracking-tight">
            {chapterTitle} — Revision Notes
          </h2>
        </div>

        {/* Progress + Utility Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex items-center gap-2 pr-1">
            <span
              className={`text-[12px] font-mono font-bold ${
                isLight ? 'text-amber-700' : 'text-amber-300'
              }`}
            >
              {completedModulesCount}/{moduleCount} ({pct}%)
            </span>
            <div
              className={`hidden sm:block w-20 h-2 rounded-full overflow-hidden ${
                isLight ? 'bg-slate-200' : 'bg-white/10'
              }`}
            >
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onChangeFilterMode(filterMode === 'bookmarked' ? 'all' : 'bookmarked')
            }
            className={`min-h-[36px] px-2 py-1 rounded-lg text-[12px] font-mono border transition cursor-pointer flex items-center gap-1 ${
              filterMode === 'bookmarked'
                ? 'bg-amber-500/20 border-amber-400 text-amber-400 font-bold'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
            title="Filter by Bookmarked Modules"
            aria-label="Filter by bookmarked modules"
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${filterMode === 'bookmarked' ? 'fill-amber-400' : ''}`}
            />
            <span>{bookmarkCount}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeFilterMode(filterMode === 'highlighted' ? 'all' : 'highlighted')
            }
            className={`hidden sm:flex min-h-[36px] px-2 py-1 rounded-lg text-[12px] font-mono border transition cursor-pointer items-center gap-1 ${
              filterMode === 'highlighted'
                ? 'bg-yellow-500/20 border-yellow-400 text-yellow-500 font-bold'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
            title="Filter by Personal Highlights"
            aria-label="Filter by personal highlights"
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>{highlightCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[12px] font-mono border transition cursor-pointer flex items-center gap-1.5 ${
              isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
            }`}
            aria-label="Search formulas and traps"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Search (/)</span>
          </button>
        </div>
      </div>

      {/* Mode Segmented Control + Quick Sheet Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        {/* Equal-width 3-column Segmented Control */}
        <div
          className={`grid grid-cols-3 w-full sm:w-auto sm:min-w-[380px] p-1 rounded-xl border ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-black/40 border-white/10'
          }`}
          role="tablist"
          aria-label="Universal Revision Modes"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'quick'}
            onClick={() => onChangeViewMode('quick')}
            className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-lg text-[13px] font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              viewMode === 'quick'
                ? 'bg-amber-500 text-black font-bold shadow-sm'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Quick</span>
            <span className="hidden sm:inline">Quick Revision</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'complete'}
            onClick={() => onChangeViewMode('complete')}
            className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-lg text-[13px] font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              viewMode === 'complete'
                ? 'bg-cyan-500 text-black font-bold shadow-sm'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Complete</span>
            <span className="hidden sm:inline">Complete Revision</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'recall'}
            onClick={() => onChangeViewMode('recall')}
            className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-lg text-[13px] font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              viewMode === 'recall'
                ? 'bg-emerald-500 text-black font-bold shadow-sm'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Brain className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Recall</span>
            <span className="hidden sm:inline">Active Recall</span>
          </button>
        </div>

        {/* Overview & Topic Sheet Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onToggleMasterOverview}
            className={`flex-1 sm:flex-initial min-h-[38px] px-3 py-1.5 rounded-xl text-[13px] font-semibold border transition cursor-pointer flex items-center justify-center gap-1.5 ${
              showMasterOverview
                ? isLight
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-indigo-500/25 text-indigo-200 border-indigo-400/50'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'bg-white/5 border-white/10 text-white/80 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Formula Vault &amp; Traps</span>
            <span className="hidden sm:inline">Chapter Master Overview</span>
          </button>

          <button
            type="button"
            onClick={onToggleMobileToc}
            aria-label="Open topics list"
            className={`lg:hidden min-h-[38px] px-3 py-1.5 rounded-xl text-[13px] font-semibold border cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
              isLight
                ? 'bg-slate-100 border-slate-300 text-slate-800'
                : 'bg-white/10 border-white/15 text-white'
            }`}
          >
            <Menu className="w-4 h-4" />
            <span>Topics</span>
          </button>
        </div>
      </div>
    </div>
  );
};
