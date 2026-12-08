import React from 'react';
import { Flame, Clock, Award, Play, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { CHAPTER_META } from './chapter1Data';

interface ChapterHeaderProps {
  progressPercentage: number;
  completedConceptsCount: number;
  currentConceptTitle: string;
  onContinueLearning: () => void;
}

export function ChapterHeader({
  progressPercentage,
  completedConceptsCount,
  currentConceptTitle,
  onContinueLearning
}: ChapterHeaderProps) {
  // SVG circular calculation
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  return (
    <div className="relative rounded-2xl bg-[#0B0F24] border border-white/10 p-5 sm:p-6 shadow-xl transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column (8 cols): Title & Metadata */}
        <div className="lg:col-span-8 space-y-3">
          {/* Kicker & Badges */}
          <div className="flex items-center flex-wrap gap-2.5">
            <span className="text-[11px] font-bold tracking-wider uppercase text-cyan-400 bg-cyan-950/40 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
              {CHAPTER_META.subject} · Chapter {String(CHAPTER_META.chapterNumber).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-bold tracking-wider uppercase text-rose-400 bg-rose-950/40 px-2.5 py-0.5 rounded-md border border-rose-500/20 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              {CHAPTER_META.weightageLabel}
            </span>
            <span className="text-[11px] font-medium text-white/50 bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              {CHAPTER_META.revisionTime}
            </span>
          </div>

          {/* Main Title & Description */}
          <div className="space-y-1">
            <h1 className="text-[19.4px] sm:text-[23.3px] lg:text-[29.1px] font-extrabold text-white tracking-tight leading-tight">
              {CHAPTER_META.title}
            </h1>
            <p className="text-[13px] sm:text-[14px] text-white/70 max-w-4xl leading-relaxed">
              {CHAPTER_META.description}
            </p>
          </div>

          {/* Compact Exam Importance & CTA Row */}
          <div className="flex items-center flex-wrap gap-4 pt-1 text-[12px]">
            <div className="flex items-center gap-1.5 text-amber-300/90 font-medium">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{CHAPTER_META.examImportance}</span>
            </div>

            <button
              onClick={onContinueLearning}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-[13px] shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Continue Learning</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column (4 cols): Minimal Progress Card */}
        <div className="lg:col-span-4 flex items-center justify-start lg:justify-end">
          <div className="w-full sm:w-auto min-w-[240px] p-4 rounded-xl bg-[#070A18] border border-white/5 flex items-center gap-4">
            {/* Circular Progress Indicator */}
            <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-white/10"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-cyan-400 transition-all duration-700 ease-out"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[15px] font-black font-mono text-white leading-none">
                  {progressPercentage}%
                </span>
                <span className="text-[9px] text-white/40 uppercase tracking-tighter mt-0.5">
                  Done
                </span>
              </div>
            </div>

            {/* Progress Text */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">
                Chapter Progress
              </span>
              <div className="text-[13px] font-semibold text-white">
                {completedConceptsCount} of {CHAPTER_META.totalConcepts} Concepts
              </div>
              <div className="text-[11.5px] text-violet-300/80 truncate max-w-[150px]">
                {currentConceptTitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
