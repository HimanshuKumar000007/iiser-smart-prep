import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Sparkles,
  FileText,
  HelpCircle,
  AlertCircle,
  Printer,
  Award,
  Layers,
  ArrowRight,
  Sigma
} from 'lucide-react';
import { CONCEPTS } from './chapter1Data';

interface LessonRightSidebarProps {
  currentConceptIndex: number;
  completedConcepts: boolean[];
  onSelectConcept: (index: number) => void;
  onNavigateToQuiz: () => void;
  onNavigateToFormulas?: () => void;
  onDownloadNotes: () => void;
  onAskDoubt?: () => void;
}

export function LessonRightSidebar({
  currentConceptIndex,
  completedConcepts,
  onSelectConcept,
  onNavigateToQuiz,
  onNavigateToFormulas,
  onDownloadNotes,
  onAskDoubt,
}: LessonRightSidebarProps) {
  const completedCount = completedConcepts.filter(Boolean).length;
  const totalCount = CONCEPTS.length;
  const outlinePercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* ── 1. Lesson Outline Card (NEST Timeline Pattern) ───────────────── */}
      <div className="bg-[#0C1022] rounded-3xl p-6 border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            <h3 className="text-base font-extrabold text-white font-heading">
              Lesson Outline
            </h3>
          </div>
          <span className="text-[11px] font-bold text-violet-300 font-mono tabular-nums bg-violet-950/40 px-2 py-0.5 rounded border border-violet-500/20">
            {completedCount}/{totalCount} Done
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-medium text-white/50">
              {completedCount} of {totalCount} Topics Completed
            </span>
            <span className="font-black text-cyan-400 font-mono tabular-nums">{outlinePercent}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full transition-all duration-500 shadow-sm shadow-cyan-400/30"
              style={{ width: `${outlinePercent}%` }}
            />
          </div>
        </div>

        {/* Timeline Topic Items with vertical connecting line */}
        <div className="relative pl-3 space-y-4 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-white/10">
          {CONCEPTS.map((concept, idx) => {
            const isCompleted = completedConcepts[idx];
            const isCurrent = idx === currentConceptIndex;

            return (
              <button
                key={concept.id}
                onClick={() => onSelectConcept(idx)}
                className="relative w-full flex items-start gap-3.5 text-left group cursor-pointer transition-transform hover:translate-x-0.5"
              >
                {/* Number/Check Circle */}
                <div
                  className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-black shadow-sm shadow-emerald-500/30'
                      : isCurrent
                      ? 'bg-gradient-to-tr from-violet-600 to-cyan-500 text-white ring-4 ring-cyan-500/20 shadow-md shadow-cyan-500/20'
                      : 'bg-[#12172F] text-white/40 border border-white/10 group-hover:border-white/30 group-hover:text-white/70'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-black stroke-[2.5]" />
                  ) : (
                    <span className="font-mono tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  )}
                </div>

                {/* Text Content */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[12.5px] font-semibold leading-snug truncate transition-colors ${
                        isCurrent
                          ? 'text-cyan-300 font-bold'
                          : isCompleted
                          ? 'text-white/80'
                          : 'text-white/50 group-hover:text-white/80'
                      }`}
                    >
                      {concept.title}
                    </span>
                    <span className="text-[10px] text-white/30 font-mono shrink-0 ml-1">
                      {concept.duration}
                    </span>
                  </div>

                  {isCurrent && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-violet-400 uppercase tracking-wider mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                      <span>Currently Reading</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. Quick Actions Card (NEST Action Card Pattern) ─────────────── */}
      <div className="bg-[#0C1022] rounded-3xl p-6 border border-white/10 shadow-xl space-y-4">
        <h4 className="text-[13px] font-bold uppercase tracking-wider text-white/90 font-heading">
          Quick Actions
        </h4>

        <div className="space-y-2.5">
          {/* Practice Quiz Action */}
          <button
            onClick={onNavigateToQuiz}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-violet-600/30 to-cyan-500/20 border border-violet-500/30 hover:border-violet-400 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-300 group-hover:scale-105 transition-transform">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[12.5px] font-bold text-white block leading-tight font-heading">
                  Practice Questions
                </span>
                <span className="text-[10.5px] text-cyan-300/80">
                  10 Curated IAT Problems
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all" />
          </button>

          {/* Formulas Sheet Action */}
          {onNavigateToFormulas && (
            <button
              onClick={onNavigateToFormulas}
              className="w-full flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 text-left transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                  <Sigma className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[12.5px] font-semibold text-white/90 block leading-tight font-heading">
                    Formula Cheat Sheet
                  </span>
                  <span className="text-[10.5px] text-cyan-300/80">
                    KaTeX Equations & Units
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
            </button>
          )}

          {/* Download Notes Action */}
          <button
            onClick={onDownloadNotes}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-white/70 group-hover:scale-105 transition-transform">
                <Printer className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[12.5px] font-semibold text-white/90 block leading-tight font-heading">
                  Download / Print Notes
                </span>
                <span className="text-[10.5px] text-white/40">
                  Full PDF Formula Sheet
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
          </button>

          {/* AI Doubt Solver Action */}
          <button
            onClick={onAskDoubt}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[12.5px] font-semibold text-white/90 block leading-tight font-heading">
                  AI Doubt Solver
                </span>
                <span className="text-[10.5px] text-cyan-400/80">
                  Instant step-by-step help
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      {/* ── 3. Exam Blueprint Card (NEST Exam Pattern) ──────────────────── */}
      <div className="bg-[#0C1022] rounded-3xl p-6 border border-white/10 shadow-xl space-y-3.5">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          <h4 className="text-[13px] font-bold text-white font-heading">
            IISER IAT Blueprint
          </h4>
        </div>

        <div className="space-y-2 text-[12px]">
          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-white/50">Marking Pattern</span>
            <span className="font-mono font-bold text-emerald-400">+4 / -1</span>
          </div>
          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-white/50">Expected Questions</span>
            <span className="font-semibold text-white">1–2 Questions</span>
          </div>
          <div className="flex items-center justify-between py-1.5 border-b border-white/5">
            <span className="text-white/50">Average Weightage</span>
            <span className="font-semibold text-amber-300">6% – 8%</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#080B1A] border border-amber-500/20 text-[11px] text-amber-200/80 leading-relaxed">
          <strong>Key Focus Areas:</strong> Vernier/Screw Gauge zero error corrections, combination of fractional errors, and dimensional deduction of constants.
        </div>
      </div>
    </div>
  );
}
