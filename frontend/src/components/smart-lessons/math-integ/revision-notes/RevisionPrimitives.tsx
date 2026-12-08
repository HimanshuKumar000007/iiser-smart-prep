import React from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Zap,
  Flame,
  Search,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  RevisionModuleData,
  IntegVisualKey,
} from './types';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

// 12 Interactive Visual Labs
import { AntiderivativeFamilyLab } from './visuals/AntiderivativeFamilyLab';
import { BasicTrigExpIntegralsLab } from './visuals/BasicTrigExpIntegralsLab';
import { SubstitutionPipelineLab } from './visuals/SubstitutionPipelineLab';
import { TrigIdentityReductionLab } from './visuals/TrigIdentityReductionLab';
import { PartialFractionDecompLab } from './visuals/PartialFractionDecompLab';
import { IntegrationByPartsILATELab } from './visuals/IntegrationByPartsILATELab';
import { QuadraticRadicalFormsLab } from './visuals/QuadraticRadicalFormsLab';
import { RiemannSumLimitLab } from './visuals/RiemannSumLimitLab';
import { FTCAccumulationLab } from './visuals/FTCAccumulationLab';
import { KingsPropertySymmetryLab } from './visuals/KingsPropertySymmetryLab';
import { DefiniteModulusSplitLab } from './visuals/DefiniteModulusSplitLab';
import { AreaBetweenCurvesLab } from './visuals/AreaBetweenCurvesLab';

function renderModuleVisual(key: IntegVisualKey, moduleId: string) {
  switch (key) {
    case 'antiderivative-family-lab':
      return <AntiderivativeFamilyLab />;
    case 'basic-trig-exp-integrals-lab':
      return (
        <BasicTrigExpIntegralsLab
          key={moduleId}
          initialCategory={
            moduleId === 'integ-mod-02'
              ? 'algebraic'
              : moduleId === 'integ-mod-03'
              ? 'trig-exp'
              : 'all'
          }
        />
      );
    case 'substitution-pipeline-lab':
      return <SubstitutionPipelineLab />;
    case 'trig-identity-reduction-lab':
      return <TrigIdentityReductionLab />;
    case 'partial-fraction-decomp-lab':
      return <PartialFractionDecompLab />;
    case 'integration-by-parts-ilate-lab':
      return <IntegrationByPartsILATELab />;
    case 'quadratic-radical-forms-lab':
      return (
        <QuadraticRadicalFormsLab
          key={moduleId}
          initialTab={moduleId === 'integ-mod-09' ? 'trig-sub' : 'forms'}
        />
      );
    case 'riemann-sum-limit-lab':
      return <RiemannSumLimitLab />;
    case 'ftc-accumulation-lab':
      return <FTCAccumulationLab />;
    case 'kings-property-symmetry-lab':
      return <KingsPropertySymmetryLab />;
    case 'definite-modulus-split-lab':
      return <DefiniteModulusSplitLab />;
    case 'area-between-curves-lab':
      return <AreaBetweenCurvesLab />;
    default:
      return null;
  }
}

export const RevisionProgress: React.FC<{ completed: number; total: number }> = ({
  completed,
  total,
}) => {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="text-right font-mono">
        <span className="text-[10px] text-white/45 uppercase block">Revision Progress</span>
        <span className="text-xs font-bold text-amber-300">
          {completed}/{total} modules ({pct}%)
        </span>
      </div>
      <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export interface ChapterHeaderProps {
  totalModules: number;
  totalMinutes: number;
  completedCount: number;
  bookmarkCount: number;
  viewMode: 'handbook' | 'rapid';
  onChangeViewMode: (mode: 'handbook' | 'rapid') => void;
  onOpenSearch: () => void;
  onlyBookmarked: boolean;
  onToggleOnlyBookmarked: () => void;
  onToggleMobileToc: () => void;
}

export const RevisionChapterHeader: React.FC<ChapterHeaderProps> = ({
  totalModules,
  totalMinutes,
  completedCount,
  bookmarkCount,
  viewMode,
  onChangeViewMode,
  onOpenSearch,
  onlyBookmarked,
  onToggleOnlyBookmarked,
  onToggleMobileToc,
}) => {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#0c1228] to-[#070b18] border border-cyan-500/20 shadow-xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              IISER IAT · Mathematics Chapter 12
            </span>
            <span className="text-xs text-white/40 font-mono">
              {totalModules} Modules · ~{totalMinutes} min
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
            Integration &amp; Applications: Revision Notes &amp; Integral Vault
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Interactive, formula-dense, graph-oriented revision notes covering antiderivatives, substitution,
            partial fractions, ILATE, the 9 standard forms, Riemann sums, FTC &amp; Leibniz, King&apos;s symmetries, and area between curves.
          </p>
        </div>

        <RevisionProgress completed={completedCount} total={totalModules} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
          <button
            type="button"
            onClick={() => onChangeViewMode('handbook')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'handbook'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Handbook ({totalModules} Mods)</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('rapid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'rapid'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Rapid Revision &amp; Traps</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Search Formulas (/)</span>
          </button>

          <button
            type="button"
            onClick={onToggleOnlyBookmarked}
            className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer border ${
              onlyBookmarked
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-amber-300' : ''}`} />
            <span>Bookmarked ({bookmarkCount})</span>
          </button>

          <button
            type="button"
            onClick={onToggleMobileToc}
            className="md:hidden px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs cursor-pointer"
          >
            TOC
          </button>
        </div>
      </div>
    </div>
  );
};

export interface ModuleNavProps {
  modules: RevisionModuleData[];
  activeIdx: number;
  completedMap: Record<string, boolean>;
  bookmarkMap: Record<string, boolean>;
  onSelect: (idx: number) => void;
}

export const ModuleNavigation: React.FC<ModuleNavProps> = ({
  modules,
  activeIdx,
  completedMap,
  bookmarkMap,
  onSelect,
}) => {
  return (
    <nav aria-label="Revision Modules Table of Contents" className="space-y-1.5 max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
      {modules.map((m, idx) => {
        const isActive = idx === activeIdx;
        const isDone = !!completedMap[m.id];
        const isBkm = !!bookmarkMap[m.id];
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelect(idx)}
            className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer ${
              isActive
                ? 'bg-gradient-to-r from-cyan-950/70 to-slate-900 border-cyan-500/50 shadow-md'
                : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'
            }`}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 rounded-lg text-[11px] font-mono flex items-center justify-center font-bold mt-0.5 ${
                isDone
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-white/5 text-white/50'
              }`}
            >
              {isDone ? <Check className="w-3.5 h-3.5" /> : String(m.number).padStart(2, '0')}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-xs font-semibold truncate ${
                    isActive ? 'text-white' : 'text-slate-300'
                  }`}
                >
                  {m.shortTitle}
                </span>
                {isBkm && <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400 flex-shrink-0" />}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-white/40 font-mono flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" /> {m.estimatedMinutes}m
                </span>
                <span
                  className={`text-[9px] px-1 py-0.2 rounded font-mono ${
                    m.priority === 'Very High'
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  {m.priority}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </nav>
  );
};

export interface ModuleViewProps {
  module: RevisionModuleData;
  isCompleted: boolean;
  isBookmarked: boolean;
  formulaBookmarks: Record<string, boolean>;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onToggleFormulaBookmark: (fId: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const RevisionModule: React.FC<ModuleViewProps> = ({
  module,
  isCompleted,
  isBookmarked,
  formulaBookmarks,
  onToggleComplete,
  onToggleBookmark,
  onToggleFormulaBookmark,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  return (
    <div className="space-y-6">
      {/* Module Title & Status Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              Module {String(module.number).padStart(2, '0')}
            </span>
            <span className="text-xs text-white/40 font-mono">
              {module.category}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-mono font-medium ${
                module.priority === 'Very High'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'bg-sky-500/20 text-sky-300'
              }`}
            >
              Priority: {module.priority}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`p-2 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer border ${
                isBookmarked
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-300' : ''}`} />
              <span className="hidden sm:inline">Bookmark</span>
            </button>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                isCompleted
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/30'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
          {module.title}
        </h3>

        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 leading-relaxed">
          <span className="font-bold text-cyan-300 font-heading mr-1">Concept Snapshot:</span>
          <FormattedMathText text={module.conceptSnapshot} />
        </div>
      </div>

      {/* Interactive Visual Tool */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Interactive Integration &amp; Area Lab
          </h4>
          {module.visualCaption && (
            <span className="text-[11px] text-white/40 italic hidden sm:inline">
              {module.visualCaption}
            </span>
          )}
        </div>
        {renderModuleVisual(module.visualKey, module.id)}
      </section>

      {/* Definitions & Formal Notation */}
      {module.definitions.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Formal Definitions &amp; Integral Criteria
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.definitions.map((def, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-xs font-bold text-white font-heading">{def.term}</span>
                  {def.symbol && (
                    <span className="text-xs font-mono text-amber-300 px-1.5 py-0.5 rounded bg-amber-500/10 max-w-full overflow-x-auto">
                      <InlineMath math={def.symbol} />
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <FormattedMathText text={def.definition} />
                </p>
                {def.condition && (
                  <div className="text-[11px] font-mono text-emerald-300">
                    Condition: <InlineMath math={def.condition} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Mathematical Formulas */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            Core Standard Integrals &amp; Theorems
          </h4>
          <span className="text-[11px] font-mono text-white/40">
            {module.formulas.length} Essential Relations
          </span>
        </div>

        <div className="space-y-3">
          {module.formulas.map((f) => (
            <div
              key={f.id}
              className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2 hover:border-cyan-500/30 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-heading">{f.title}</span>
                <button
                  type="button"
                  onClick={() => onToggleFormulaBookmark(f.id)}
                  className="text-white/40 hover:text-amber-400 transition cursor-pointer p-0.5"
                  title="Bookmark formula"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      formulaBookmarks[f.id] ? 'fill-amber-400 text-amber-400' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 overflow-x-auto text-center font-mono">
                <BlockMath math={f.latex} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs pt-1">
                {f.meaning && (
                  <div className="text-slate-300">
                    <span className="text-cyan-400 font-semibold font-sans">Meaning: </span>
                    <FormattedMathText text={f.meaning} />
                  </div>
                )}
                {f.condition && (
                  <div className="text-emerald-300 font-mono">
                    <span className="text-slate-400 font-sans font-semibold">Valid when: </span>
                    <InlineMath math={f.condition} />
                  </div>
                )}
              </div>

              {f.commonMistake && (
                <div className="text-[11px] p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold">Common Trap: </strong>
                    <FormattedMathText text={f.commonMistake} />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Properties, Structural Patterns & Comparison Tables */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4">
        <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
          Key Theorems, Properties &amp; Decision Patterns
        </h4>

        {module.comparisonTables && module.comparisonTables.length > 0 && (
          <div className="space-y-3">
            {module.comparisonTables.map((tbl, tIdx) => (
              <div key={tIdx} className="rounded-xl bg-[#090D22] border border-white/10 overflow-hidden">
                {tbl.title && (
                  <div className="px-3.5 py-2 border-b border-white/10 bg-black/30 text-xs font-bold text-cyan-200 font-heading">
                    {tbl.title}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-amber-300 font-mono">
                        {tbl.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-2 px-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.02]">
                          {row.cells.map((cell, cIdx) => (
                            <td key={cIdx} className="py-2.5 px-3 text-slate-300">
                              {row.isLatexCell?.[cIdx] ? (
                                <InlineMath math={cell} />
                              ) : (
                                <FormattedMathText text={cell} />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        <ul className="space-y-2 text-xs text-slate-300">
          {module.propertiesAndPatterns.map((prop, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
              <span className="leading-relaxed">
                <FormattedMathText text={prop} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Speed Shortcuts & Mental Math */}
      {module.shortcuts.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-amber-500/20 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            10-Second Exam Shortcuts &amp; Mental Tricks
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.shortcuts.map((sc, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-black/40 border border-amber-500/20 space-y-1.5"
              >
                <div className="text-xs font-bold text-amber-300 font-heading">{sc.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <FormattedMathText text={sc.technique} />
                </p>
                {sc.latex && (
                  <div className="text-xs font-mono text-cyan-300 pt-1 overflow-x-auto">
                    <InlineMath math={sc.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Micro Step-by-Step Examples */}
      {module.microExamples.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Step-by-Step Micro Examples
          </h4>
          <div className="space-y-3">
            {module.microExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-semibold text-white font-heading">
                  <FormattedMathText text={ex.prompt} />
                </div>
                <div className="space-y-1.5 pl-3 border-l-2 border-cyan-500/40 text-slate-300">
                  {ex.steps.map((st, sIdx) => (
                    <div key={sIdx}>
                      <FormattedMathText text={st} />
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-emerald-300 font-semibold pt-1">
                  Takeaway: <FormattedMathText text={ex.takeaway} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Common Exam Traps */}
      {module.traps.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            Conceptual Traps &amp; Pitfalls for IISER IAT
          </h4>
          <div className="space-y-2.5">
            {module.traps.map((tr) => (
              <div
                key={tr.id}
                className="p-3 rounded-xl bg-black/40 border border-rose-500/20 text-xs space-y-1"
              >
                <div className="text-rose-300 font-semibold flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                  <span>
                    Trap: <FormattedMathText text={tr.trap} />
                  </span>
                </div>
                {tr.whyWrong && (
                  <div className="text-slate-400 pl-3">
                    <span className="text-rose-400/80 font-medium">Why it fails: </span>
                    <FormattedMathText text={tr.whyWrong} />
                  </div>
                )}
                <div className="text-emerald-300 pl-3">
                  <span className="text-emerald-400 font-medium">Correction: </span>
                  <FormattedMathText text={tr.correction} />
                </div>
                {tr.latex && (
                  <div className="pl-3 font-mono text-cyan-300 pt-0.5 overflow-x-auto">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Rapid Recall Bullet List */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
          Rapid Recall (Pre-Exam Checklist)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 font-mono">
          {module.rapidRecall.map((rec, idx) => (
            <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-black/30 border border-white/5">
              <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                <FormattedMathText text={rec} />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Module Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
            hasPrev
              ? 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
              : 'opacity-30 cursor-not-allowed text-white/40'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Module</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
            hasNext
              ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/30'
              : 'opacity-30 cursor-not-allowed text-white/40'
          }`}
        >
          <span>Next Module</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
