import React from 'react';
import { BookOpen, CheckCircle2, ArrowRight, Sparkles, Clock, Check } from 'lucide-react';
import { ChapterRevisionNotes, RevisionTopic, ReadingProgressState } from './types';

interface RevisionTopicOverviewProps {
  notesData: ChapterRevisionNotes;
  progress: ReadingProgressState;
  onOpenTopic: (topicId: string, pageNum?: number) => void;
}

export function RevisionTopicOverview({
  notesData,
  progress,
  onOpenTopic
}: RevisionTopicOverviewProps) {
  const totalPagesInChapter = notesData.topics.reduce((acc, t) => acc + t.totalPages, 0);

  // Calculate total pages viewed across chapter
  const totalPagesViewed = Object.values(progress.viewedPagesByTopic || {}).reduce(
    (acc, arr) => acc + (arr ? arr.length : 0),
    0
  );
  const overallPercentage = totalPagesInChapter > 0 ? Math.round((totalPagesViewed / totalPagesInChapter) * 100) : 0;

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 pb-12 sm:pb-16">
      {/* Header Banner - Exact Chapter 2 Universal Design */}
      <div className="p-3.5 sm:p-8 rounded-xl sm:rounded-3xl bg-gradient-to-br from-[#0F142E] via-[#0A0E22] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-3 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p-1.5 sm:p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span className="text-[11px] sm:text-xs font-bold font-mono tracking-wider uppercase text-cyan-400">
              Revision Notes
            </span>
            <span className="text-white/30">•</span>
            <span className="text-[11px] sm:text-xs font-mono text-white/60">
              {totalPagesInChapter} Handwritten Pages · {notesData.topics.length} Topics
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
            {notesData.chapterTitle} — Original Handwritten Revision Notes
          </h1>
          <p className="text-xs sm:text-[14px] text-[#A6B4D0] leading-relaxed max-w-3xl">
            High-yield ranker revision notes scanned directly in original ink. Master definitions, dimensional tables, error calculations, and key IAT traps across all 5 syllabus topics.
          </p>

          {/* Overall Reading Progress Bar */}
          <div className="pt-2 max-w-md space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">Overall Reading Progress</span>
              <span className="font-bold text-cyan-300">
                {totalPagesViewed} / {totalPagesInChapter} Pages ({overallPercentage}%)
              </span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500 rounded-full"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Topics List Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm sm:text-base font-bold text-white font-heading uppercase tracking-wider text-white/80">
            Chapter Topics ({notesData.topics.length})
          </h2>
          <span className="text-xs text-white/40 font-mono">
            Select a topic to start reading
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
          {notesData.topics.map((topic) => {
            const viewedList = progress.viewedPagesByTopic?.[topic.topicId] || [];
            const viewedCount = viewedList.length;
            const isCompleted = viewedCount >= topic.totalPages && topic.totalPages > 0;
            const progressPercent = topic.totalPages > 0 ? Math.round((viewedCount / topic.totalPages) * 100) : 0;
            const lastPage = progress.lastPageByTopic?.[topic.topicId] || 1;
            const hasStarted = viewedCount > 0;

            // Accent theme based on topic index
            const accentColors = [
              { border: 'border-cyan-500/30', badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30', btn: 'bg-cyan-500 text-black' },
              { border: 'border-violet-500/30', badge: 'bg-violet-500/20 text-violet-300 border-violet-500/30', btn: 'bg-violet-500 text-white' },
              { border: 'border-amber-500/30', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30', btn: 'bg-amber-500 text-black' },
              { border: 'border-emerald-500/30', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', btn: 'bg-emerald-500 text-black' },
              { border: 'border-rose-500/30', badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30', btn: 'bg-rose-500 text-white' }
            ];
            const color = accentColors[(topic.topicNumber - 1) % accentColors.length];

            return (
              <div
                key={topic.topicId}
                className={`group p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#080D20] border ${
                  isCompleted ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-white/10 hover:border-white/20'
                } transition-all duration-200 hover:shadow-xl relative overflow-hidden`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Topic Info */}
                  <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs sm:text-sm shrink-0 border ${
                        isCompleted
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : color.badge
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : String(topic.topicNumber).padStart(2, '0')}
                    </div>

                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                          {topic.topicTitle}
                        </h3>
                        {isCompleted && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-semibold flex items-center gap-1">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                            Completed
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-white/50 font-mono">
                        <span>{topic.totalPages} handwritten pages</span>
                        <span>•</span>
                        <span>{viewedCount} of {topic.totalPages} viewed ({progressPercent}%)</span>
                      </div>

                      {/* Small progress line */}
                      <div className="w-full max-w-xs h-1.5 bg-white/5 rounded-full overflow-hidden mt-1.5 border border-white/5">
                        <div
                          className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => onOpenTopic(topic.topicId, hasStarted ? lastPage : 1)}
                      className="px-4 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/10 hover:bg-cyan-500 hover:text-black text-white text-xs font-bold font-heading flex items-center gap-1.5 transition-all cursor-pointer border border-white/10 hover:border-cyan-400 active:scale-95 shadow-md"
                    >
                      <span>{hasStarted ? `Continue (Page ${lastPage})` : 'Read Notes'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
