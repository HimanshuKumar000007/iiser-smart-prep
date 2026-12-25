import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Award,
  Check,
  CheckCircle2,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Circle,
  Layers,
  X
} from 'lucide-react';
import { CHAPTER_META } from './chapter1Data';

interface LessonHeaderProps {
  progressPercentage: number;
  isCompleted: boolean;
  onBack: () => void;
  onMarkComplete: () => void;
  onPrevConcept?: () => void;
  onNextConcept?: () => void;
  currentConceptIndex?: number;
  totalConcepts?: number;
  onToggleOutline?: () => void;
}

export function LessonHeader({
  progressPercentage,
  isCompleted,
  onBack,
  onMarkComplete,
  onPrevConcept,
  onNextConcept,
  currentConceptIndex = 0,
  totalConcepts = 6,
  onToggleOutline,
}: LessonHeaderProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isWhatLearnOpen, setIsWhatLearnOpen] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);

  // Show chapter completion banner ONLY when all concepts in Chapter 1 are completed (100% progress)
  const showCompletionBanner = !isBannerDismissed && (progressPercentage >= 100);

  return (
    <div className="space-y-4 sm:space-y-5 pb-5 sm:pb-6 border-b border-white/10">
      {/* ── Top Navigation Row (Matching Reference Architecture) ───────────── */}
      <div className="flex items-center justify-between gap-2.5 flex-wrap">
        {/* Left Group: Back Pill + Navigation Arrows + Breadcrumb */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] sm:text-[12px] font-bold bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all cursor-pointer shadow-sm font-heading"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          {/* Quick Concept Prev / Next Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={onPrevConcept}
              disabled={currentConceptIndex <= 0}
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer"
              title="Previous Concept"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onNextConcept}
              disabled={currentConceptIndex >= totalConcepts - 1}
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer"
              title="Next Concept"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Breadcrumb: PHYSICS • PHYSICS PART - 1 */}
          <div className="text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wider text-white/50 font-heading">
            <span>PHYSICS</span>
            <span className="mx-1.5 text-white/30">•</span>
            <span>PHYSICS PART - 1</span>
          </div>
        </div>

        {/* Right Group: Bookmark + Yield + Syllabus Outline */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="inline-flex items-center text-[11px] sm:text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 font-heading">
            High Scoring
          </span>
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`h-7 w-7 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                : 'border-white/10 bg-white/5 text-white/50 hover:text-cyan-400 hover:border-cyan-500/30'
            }`}
            title="Bookmark lesson"
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-cyan-400' : ''}`} />
          </button>
          {onToggleOutline && (
            <button
              onClick={onToggleOutline}
              className="h-7 w-7 rounded-xl border border-white/10 bg-white/5 text-violet-400 hover:text-white hover:border-violet-500/30 flex items-center justify-center transition-all cursor-pointer"
              title="Syllabus Modules Outline"
            >
              <Layers className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ── Main Chapter Title (97% scale) ───────────────────────────── */}
      <div>
        <h1 className="text-[23.3px] sm:text-[31px] lg:text-[38.8px] font-black text-white tracking-tight font-heading leading-tight">
          {CHAPTER_META.title}
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-white/70 max-w-4xl mt-1.5 leading-relaxed">
          {CHAPTER_META.description}
        </p>
      </div>

      {/* ── Full-Width Progress Rail & Mark Complete (Reference Architecture) ─ */}
      <div className="flex items-center gap-4 pt-1">
        <div className="flex-1 space-y-1">
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(6,182,212,0.5)]"
              style={{ width: `${Math.max(5, progressPercentage)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[12.5px] sm:text-[12px] font-mono font-bold text-white/60">
            {Math.round((progressPercentage / 100) * totalConcepts)}/{totalConcepts}
          </span>

          <button
            onClick={onMarkComplete}
            className={`flex items-center gap-1.5 text-[12.5px] sm:text-[12px] font-extrabold px-3 py-1.5 rounded-full transition-all shadow-sm cursor-pointer whitespace-nowrap font-heading ${
              isCompleted
                ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/50 shadow-emerald-500/20'
                : 'bg-white/5 border border-white/15 text-white/80 hover:bg-white/10 hover:border-cyan-500/40'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Module Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-3.5 w-3.5 text-white/40" />
                <span>Mark Module Complete</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Completion Banner (Directly from User's Reference Screenshot!) ──── */}
      {showCompletionBanner && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-teal-950/30 to-[#0C1226] border border-emerald-500/30 shadow-[0_4px_20px_rgba(16,185,129,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-emerald-300 font-heading block">
                Congratulations! You have completed all {totalConcepts} modules in Chapter 1.
              </span>
              <span className="text-xs text-white/60">
                All foundational concepts mastered! Ready for High-Yield Practice and Mock Tests.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {!isCompleted ? (
              <>
                <button
                  onClick={() => setIsBannerDismissed(true)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Not yet
                </button>
                <button
                  onClick={() => {
                    onMarkComplete();
                    setIsBannerDismissed(true);
                  }}
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer font-heading"
                >
                  Mark done
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsBannerDismissed(true)}
                className="p-1 rounded-lg text-white/40 hover:text-white"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Expandable Learning Outcomes (Accordion) ───────────────────────── */}
      <div className="pt-1">
        <button
          onClick={() => setIsWhatLearnOpen(!isWhatLearnOpen)}
          className="flex items-center justify-between w-full p-2.5 sm:p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-[11.5px] sm:text-[12px] font-bold text-white/80 group-hover:text-cyan-400 transition-colors font-heading">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>What You'll Master in Chapter 01 (6 Learning Modules)</span>
          </div>
          {isWhatLearnOpen ? (
            <ChevronUp className="h-4 w-4 text-white/40" />
          ) : (
            <ChevronDown className="h-4 w-4 text-white/40" />
          )}
        </button>

        {isWhatLearnOpen && (
          <div className="mt-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 text-xs text-white/70 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Physical Quantities, Numerical Values and Unit Conversion Invariance (n₁u₁ = n₂u₂)',
                '7 SI Base Dimensions and 2 Supplementary Units (radian, steradian)',
                'Dimensional Analysis, Principle of Homogeneity, and Deduction of Physical Laws',
                'Significant Figures, Rules for Zeros, and Precision Rounding in Arithmetic',
                'Combination of Errors in Sums, Differences, Products, Quotients, and Powers',
                'Precision Measuring Instruments: Vernier Caliper & Micrometer Screw Gauge Zero Errors'
              ].map((outcome, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
