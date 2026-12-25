import React from 'react';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  Layers,
  ArrowRight,
  TrendingUp,
  Target,
  BookOpen,
  Sigma,
  AlertTriangle
} from 'lucide-react';
import katex from 'katex';
import { CHAPTER_META, CONCEPTS } from './chapter1Data';
import { ExtendedTabType } from './LearningTabs';

interface SummaryTabProps {
  onSelectTab?: (tab: ExtendedTabType) => void;
  onSelectConcept?: (index: number) => void;
  onMarkChapterDone?: () => void;
  isChapterCompleted?: boolean;
}

export function SummaryTab({
  onSelectTab,
  onSelectConcept,
  onMarkChapterDone,
  isChapterCompleted
}: SummaryTabProps) {
  const renderKatex = (latex: string) => {
    try {
      return { __html: katex.renderToString(latex, { throwOnError: false }) };
    } catch {
      return { __html: latex };
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ── Executive Chapter Summary Card ───────────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#10152C] via-[#0B0E20] to-[#070916] border border-cyan-500/30 shadow-2xl space-y-5 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-heading flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                EXECUTIVE CHAPTER SUMMARY
              </span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/20">
                IISER IAT Essential
              </span>
            </div>
            <h1 className="text-[23.3px] sm:text-[29.1px] font-black text-white tracking-tight font-heading">
              Units, Measurements & Error Analysis
            </h1>
            <p className="text-[13px] sm:text-[14px] text-white/70 max-w-4xl leading-relaxed">
              Complete high-yield revision summary distilling all {CONCEPTS.length} modules — fundamental SI units, significant figures, dimensional analysis, error propagation laws, and precision instrument least-count formulas — into a concise briefing.
            </p>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <span className="text-[11px] text-white/50 uppercase font-bold">Exam Yield</span>
            <span className="px-3 py-1 rounded-xl text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              1-2 Qs (4–8 Marks)
            </span>
          </div>
        </div>

        {/* 4 Summary Stat Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <span className="text-[11px] text-white/50 block font-medium">Concepts Covered</span>
            <span className="text-lg font-black text-white font-mono">{CONCEPTS.length} Modules</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <span className="text-[11px] text-white/50 block font-medium">Core Formulas</span>
            <span className="text-lg font-black text-cyan-400 font-mono">18 Equations</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <span className="text-[11px] text-white/50 block font-medium">Revision Time</span>
            <span className="text-lg font-black text-violet-400 font-mono">15 Minutes</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
            <span className="text-[11px] text-white/50 block font-medium">Exam Weightage</span>
            <span className="text-lg font-black text-amber-400 font-mono">High Scoring</span>
          </div>
        </div>
      </div>

      {/* ── 6 Core High-Yield Modules Summary ─────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Master Summary by Topic</span>
          </h2>
          <span className="text-[11.5px] text-white/40">{CONCEPTS.length} Pillars</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONCEPTS.map((concept, idx) => (
            <div
              key={concept.id}
              className="p-5 rounded-2xl bg-[#0C1022] border border-white/10 hover:border-white/20 transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md text-[10.5px] font-bold bg-white/5 text-cyan-300 font-heading border border-white/5">
                  Concept {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-white/40 font-mono">{concept.duration}</span>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                {concept.title}
              </h3>

              <p className="text-[12.5px] text-white/60 line-clamp-2 leading-relaxed">
                {concept.summary}
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-white/5 text-[11.5px]">
                <button
                  onClick={() => {
                    onSelectConcept?.(idx);
                    onSelectTab?.('read');
                  }}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>Detailed Read</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  onClick={() => onSelectTab?.('notes')}
                  className="text-violet-400 hover:text-violet-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <AlertTriangle className="w-3 h-3" />
                  <span>Notes</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick Formula Checklist Table ─────────────────────────────────── */}
      <div className="p-6 rounded-3xl bg-[#090C1B] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sigma className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white font-heading">
              Must-Memorize Exam Formulas
            </h3>
          </div>
          <button
            onClick={() => onSelectTab?.('formulas')}
            className="text-[12px] font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Full Formulas Tab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-white/50 uppercase">Unit Conversion</span>
            <div className="font-mono text-cyan-300" dangerouslySetInnerHTML={renderKatex('n_1 u_1 = n_2 u_2')} />
            <p className="text-[11px] text-white/40">Smaller unit means larger numerical value.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-white/50 uppercase">Error Propagation (Power Law)</span>
            <div className="font-mono text-cyan-300" dangerouslySetInnerHTML={renderKatex('X = A^p B^q / C^r \\implies \\%\\Delta X = p(\\%A) + q(\\%B) + r(\\%C)')} />
            <p className="text-[11px] text-white/40">Powers always multiply relative error.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-white/50 uppercase">Vernier Least Count</span>
            <div className="font-mono text-cyan-300" dangerouslySetInnerHTML={renderKatex('\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{1}{n}\\,\\text{MSD}')} />
            <p className="text-[11px] text-white/40">Usually 0.1 mm or 0.01 cm.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-white/50 uppercase">True Instrument Reading</span>
            <div className="font-mono text-cyan-300" dangerouslySetInnerHTML={renderKatex('\\text{True} = \\text{Observed} - (\\pm \\text{Zero Error})')} />
            <p className="text-[11px] text-white/40">Subtract positive error; add negative error.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
