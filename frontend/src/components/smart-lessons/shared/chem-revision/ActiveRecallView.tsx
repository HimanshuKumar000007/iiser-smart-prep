import React, { useState, useMemo } from 'react';
import {
  Brain,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Filter,
} from 'lucide-react';
import { ActiveRecallCategory, ActiveRecallPrompt, ChemTopicData } from './types';
import { BlockMath, FormattedMathText, useSafeIsLight } from './ChemMathView';

export type RecallStatus = 'remembered' | 'needs_revision';

interface ActiveRecallViewProps {
  topics: ChemTopicData[];
  prompts: ActiveRecallPrompt[];
  recallState: Record<string, RecallStatus>;
  onMarkStatus: (id: string, status: RecallStatus) => void;
  onResetAll: () => void;
}

export const ActiveRecallView: React.FC<ActiveRecallViewProps> = ({
  topics,
  prompts,
  recallState,
  onMarkStatus,
  onResetAll,
}) => {
  const isLight = useSafeIsLight();
  const [selectedTopicNum, setSelectedTopicNum] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ActiveRecallCategory>('All');
  const [onlyNeedsRevision, setOnlyNeedsRevision] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const categories = useMemo<('All' | ActiveRecallCategory)[]>(() => {
    const seen = new Set<ActiveRecallCategory>();
    prompts.forEach((p) => seen.add(p.category));
    return ['All', ...Array.from(seen)];
  }, [prompts]);

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      if (selectedTopicNum !== 'all' && p.topicNumber !== selectedTopicNum) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (onlyNeedsRevision && recallState[p.id] !== 'needs_revision') return false;
      return true;
    });
  }, [prompts, selectedTopicNum, selectedCategory, onlyNeedsRevision, recallState]);

  const rememberedCount = prompts.filter((p) => recallState[p.id] === 'remembered').length;
  const needsRevCount = prompts.filter((p) => recallState[p.id] === 'needs_revision').length;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-[900px] space-y-4 sm:space-y-5">
      {/* Canvas-Flush Controls Header */}
      <div
        className={`pb-4 border-b md:p-5 md:rounded-2xl md:border space-y-3 ${
          isLight
            ? 'border-emerald-200 text-slate-900 md:bg-white md:shadow-sm'
            : 'border-emerald-500/25 text-white md:bg-[#090D22] md:shadow-xl'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <span
              className={`text-xs font-mono font-bold flex items-center gap-1.5 ${
                isLight ? 'text-emerald-700' : 'text-emerald-300'
              }`}
            >
              <Brain className="w-4 h-4 shrink-0" />
              Active Recall Mode · Retrieve Before Viewing
            </span>
            <h3 className="text-[19px] min-[360px]:text-[21px] md:text-[24px] font-bold font-heading mt-0.5 leading-snug">
              Concept, Law &amp; Formula Reconstruction
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Remembered: {rememberedCount}/{prompts.length}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-400 border border-rose-500/30">
              Review: {needsRevCount}
            </span>
            <button
              type="button"
              onClick={() => {
                setRevealedIds({});
                onResetAll();
              }}
              className={`min-h-[36px] px-2.5 py-1 rounded-lg border flex items-center gap-1 cursor-pointer ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-white/5 border-white/10 text-white/80 hover:text-white'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Stacked Responsive Filter Controls */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:flex md:flex-wrap items-center gap-2 text-[13px]">
          <div className="min-w-0 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 opacity-70 shrink-0 hidden md:block" />
            <select
              value={String(selectedTopicNum)}
              onChange={(e) =>
                setSelectedTopicNum(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              aria-label="Filter by topic"
              className={`w-full md:w-auto min-h-[40px] px-2.5 py-1.5 rounded-lg border ${
                isLight
                  ? 'bg-slate-50 border-slate-300 text-slate-900'
                  : 'bg-[#050814] border-white/15 text-white'
              }`}
            >
              <option value="all">All {topics.length} Topics</option>
              {topics.map((t) => (
                <option key={t.id} value={t.number}>
                  {String(t.number).padStart(2, '0')} · {t.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value as 'All' | ActiveRecallCategory)
            }
            aria-label="Filter by recall category"
            className={`w-full md:w-auto min-h-[40px] px-2.5 py-1.5 rounded-lg border ${
              isLight
                ? 'bg-slate-50 border-slate-300 text-slate-900'
                : 'bg-[#050814] border-white/15 text-white'
            }`}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyNeedsRevision((p) => !p)}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg border font-mono cursor-pointer ${
              onlyNeedsRevision
                ? 'bg-rose-500 text-white border-rose-400 font-bold'
                : isLight
                ? 'bg-slate-50 border-slate-200 text-slate-700'
                : 'bg-white/5 border-white/10 text-white/80'
            }`}
          >
            Needs Revision ({needsRevCount})
          </button>

          <button
            type="button"
            onClick={() => {
              const allVisible = filtered.every((f) => revealedIds[f.id]);
              const next: Record<string, boolean> = { ...revealedIds };
              filtered.forEach((f) => {
                next[f.id] = !allVisible;
              });
              setRevealedIds(next);
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg border font-mono cursor-pointer md:ml-auto ${
              isLight
                ? 'bg-slate-100 border-slate-300 text-slate-800'
                : 'bg-white/5 border-white/10 text-cyan-300'
            }`}
          >
            Toggle Reveal All
          </button>
        </div>
      </div>

      {/* Prompt Cards — Single Level */}
      {filtered.length === 0 ? (
        <div
          className={`p-6 rounded-xl border text-center text-[15px] font-mono ${
            isLight
              ? 'bg-white border-slate-200 text-slate-500'
              : 'bg-[#090D22] border-white/10 text-white/60'
          }`}
        >
          No recall cards match the current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {filtered.map((item) => {
            const isRevealed = !!revealedIds[item.id];
            const status = recallState[item.id];
            return (
              <div
                key={item.id}
                className={`p-3 sm:p-4 rounded-xl border flex flex-col justify-between gap-3 transition ${
                  status === 'remembered'
                    ? isLight
                      ? 'bg-emerald-50/75 border-emerald-300'
                      : 'bg-emerald-950/20 border-emerald-500/35'
                    : status === 'needs_revision'
                    ? isLight
                      ? 'bg-rose-50/75 border-rose-300'
                      : 'bg-rose-950/20 border-rose-500/35'
                    : isLight
                    ? 'bg-white border-slate-200'
                    : 'bg-[#090D22] border-white/10'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 font-bold">
                      Topic {String(item.topicNumber).padStart(2, '0')} · {item.category}
                    </span>
                    {item.isExtension && (
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                        Extension
                      </span>
                    )}
                  </div>

                  <p className="text-[15px] min-[360px]:text-base font-semibold leading-[1.6]">
                    <FormattedMathText text={item.prompt} />
                  </p>

                  {item.hint && !isRevealed && (
                    <p className="text-[13px] opacity-75 italic">
                      Hint: <FormattedMathText text={item.hint} />
                    </p>
                  )}

                  {isRevealed && (
                    <div
                      className={`pt-2.5 border-t space-y-2 text-[15px] leading-[1.65] ${
                        isLight ? 'border-slate-200 text-slate-800' : 'border-white/15 text-white/90'
                      }`}
                    >
                      <div>
                        <FormattedMathText text={item.answer} />
                      </div>
                      {item.answerLatex && <BlockMath math={item.answerLatex} />}
                    </div>
                  )}
                </div>

                {/* Controls: Full-Width Reveal on Mobile */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/10 text-[13px]">
                  <button
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    className={`w-full sm:w-auto min-h-[42px] px-3 py-2 rounded-xl font-mono font-semibold flex items-center justify-center gap-1.5 border cursor-pointer ${
                      isRevealed
                        ? isLight
                          ? 'bg-slate-200 border-slate-300 text-slate-800'
                          : 'bg-white/10 border-white/15 text-white'
                        : 'bg-amber-500 text-black border-amber-400 font-bold'
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-4 h-4" /> Hide Answer
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" /> Reveal Answer
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 sm:flex items-center gap-1.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => onMarkStatus(item.id, 'needs_revision')}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-lg font-mono border cursor-pointer text-center ${
                        status === 'needs_revision'
                          ? 'bg-rose-500 text-white border-rose-400 font-bold'
                          : isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-rose-50'
                          : 'bg-white/5 border-white/10 text-white/75 hover:text-rose-300'
                      }`}
                    >
                      Revise
                    </button>
                    <button
                      type="button"
                      onClick={() => onMarkStatus(item.id, 'remembered')}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-lg font-mono border flex items-center justify-center gap-1 cursor-pointer ${
                        status === 'remembered'
                          ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                          : isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-emerald-50'
                          : 'bg-white/5 border-white/10 text-white/75 hover:text-emerald-300'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Got it
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
