import { useState, useEffect } from 'react';
import { Award, CheckCircle2, Circle, ArrowRight, Zap, Check, Sparkles, Flame, BookmarkCheck } from 'lucide-react';
import { SIXTY_SECOND_RECALL, MASTERY_CHECKLIST_ITEMS } from './siDetailedReadData';

interface SiMasterSummaryCardProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  hasNextConcept: boolean;
}

export function SiMasterSummaryCard({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: SiMasterSummaryCardProps) {
  const [checkedItems, setCheckedItems] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('si_mastery_checklist');
      if (saved) return JSON.parse(saved);
      return new Array(MASTERY_CHECKLIST_ITEMS.length).fill(false);
    } catch {
      return new Array(MASTERY_CHECKLIST_ITEMS.length).fill(false);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('si_mastery_checklist', JSON.stringify(checkedItems));
    } catch {
      // storage unavailable
    }
  }, [checkedItems]);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => {
      const updated = [...prev];
      updated[idx] = !updated[idx];
      return updated;
    });
  };

  const completedChecks = checkedItems.filter(Boolean).length;
  const allChecked = completedChecks === MASTERY_CHECKLIST_ITEMS.length;

  return (
    <div className="space-y-6 my-8 animate-in fade-in duration-300">
      {/* ── 60-Second Recall Card (Exam Blitz Card) ─────────────────────── */}
      <div className="rounded-3xl border-2 border-violet-500/40 bg-gradient-to-br from-[#121A38] via-[#0E152D] to-[#0A0E22] p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        {/* Glow corner */}
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-wrap gap-2 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20 font-heading">
                SmartPrep Blitz Sheet
              </span>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-white font-heading mt-0.5">
                SI Units — 60-Second Recall
              </h3>
            </div>
          </div>
          <span className="text-[11px] font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            Quick Pre-Exam Scan
          </span>
        </div>

        {/* 60-Second Recall Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 relative z-10">
          {SIXTY_SECOND_RECALL.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-[#070A18]/80 border border-white/5 space-y-1 hover:border-white/15 transition-all"
            >
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                {item.label}
              </span>
              <p className="text-[12.5px] font-mono text-white/90 leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Interactive Mastery Self-Assessment Checklist ──────────────── */}
      <div className="rounded-2xl border border-white/10 bg-[#0C1226] p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <BookmarkCheck className="w-5 h-5 text-emerald-400" />
            <h4 className="text-[14.5px] font-bold text-white font-heading">
              Concept Mastery Self-Assessment ({completedChecks} / {MASTERY_CHECKLIST_ITEMS.length})
            </h4>
          </div>
          <span className="text-[11px] font-medium text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/20">
            {allChecked ? '100% Mastered' : 'Check off items you have mastered'}
          </span>
        </div>

        <div className="space-y-2">
          {MASTERY_CHECKLIST_ITEMS.map((text, idx) => {
            const isChecked = !!checkedItems[idx];
            return (
              <button
                key={idx}
                onClick={() => toggleCheck(idx)}
                className={`w-full text-left p-3 rounded-xl border text-[13px] flex items-center gap-3 transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                    : 'bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-emerald-500 text-[#060916]'
                      : 'border border-white/30 bg-transparent'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'line-through text-emerald-300/80' : ''}>
                  {text}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Completion Actions Banner ──────────────────────────────────── */}
      <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/30 via-[#0E142B] to-cyan-950/20 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h4 className="text-[15px] font-bold text-white font-heading">
              Ready to Advance?
            </h4>
          </div>
          <p className="text-[12.5px] text-white/60">
            Mark this topic complete to update your chapter progress tracker and unlock the next lesson.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={onToggleComplete}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer shadow-md font-heading ${
              isCompleted
                ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-white/50'}`} />
            <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-[13px] transition-all cursor-pointer shadow-lg shadow-cyan-500/20 font-heading"
            >
              <span>Next Concept</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
