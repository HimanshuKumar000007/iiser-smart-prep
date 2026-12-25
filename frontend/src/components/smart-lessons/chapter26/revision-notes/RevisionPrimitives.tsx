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
  AtomsVisualKey,
} from './types';
import { InlineMath, BlockMath } from '../MathView';

// Native interactive visual modules
import { AlphaScatteringImpactLab } from './visuals/AlphaScatteringImpactLab';
import { AtomicSpectraEmissionLab } from './visuals/AtomicSpectraEmissionLab';
import { BohrOrbitsQuantizationLab } from './visuals/BohrOrbitsQuantizationLab';
import { HydrogenLineSeriesLab } from './visuals/HydrogenLineSeriesLab';
import { DeBroglieStandingWaveLab } from './visuals/DeBroglieStandingWaveLab';

function renderModuleVisual(key: AtomsVisualKey) {
  switch (key) {
    case 'alpha-scattering-impact-lab':
      return <AlphaScatteringImpactLab />;
    case 'atomic-spectra-emission-lab':
      return <AtomicSpectraEmissionLab />;
    case 'bohr-orbits-quantization-lab':
      return <BohrOrbitsQuantizationLab />;
    case 'hydrogen-line-series-lab':
      return <HydrogenLineSeriesLab />;
    case 'de-broglie-standing-wave-lab':
      return <DeBroglieStandingWaveLab />;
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
              IISER IAT · Physics Chapter 26
            </span>
            <span className="text-xs text-white/40 font-mono">
              {totalModules} Modules · ~{totalMinutes} min
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
            Atoms: Comprehensive Revision Notes &amp; Quantum Vault
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Interactive, formula-dense, visual revision notes covering Rutherford alpha scattering,
            atomic spectra &amp; optical fingerprints, Bohr postulates &amp; scaling laws, the five hydrogen spectral series,
            and de Broglie circular standing-wave quantisation.
          </p>
        </div>

        <RevisionProgress completed={completedCount} total={totalModules} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
          <button
            onClick={() => onChangeViewMode('handbook')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'handbook'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Handbook (5 Modules)</span>
          </button>
          <button
            onClick={() => onChangeViewMode('rapid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'rapid'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Master Rapid Revision &amp; Traps</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Search Formulas (/)</span>
          </button>

          <button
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
    <nav className="space-y-1.5 max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
      {modules.map((m, idx) => {
        const isActive = idx === activeIdx;
        const isDone = !!completedMap[m.id];
        const isBkm = !!bookmarkMap[m.id];
        return (
          <button
            key={m.id}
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
    <article className="space-y-6 min-w-0">
      {/* Module Title & Status Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              Module {String(module.number).padStart(2, '0')}
            </span>
            <span className="text-xs text-white/40 font-mono">
              Category: {module.category}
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
          {module.conceptSnapshot}
        </div>
      </div>

      {/* Interactive Visual Tool */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Interactive Physics Laboratory
          </h4>
          {module.visualCaption && (
            <span className="text-[11px] text-white/40 italic hidden sm:inline">
              Live calculation engine &amp; SVG rendering
            </span>
          )}
        </div>
        {renderModuleVisual(module.visualKey)}
      </section>

      {/* Definitions & Theoretical Foundations */}
      {module.definitions.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Formal Definitions &amp; Theoretical Postulates
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.definitions.map((def, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{def.term}</span>
                  {def.symbol && (
                    <span className="text-xs font-mono text-amber-300 px-1.5 py-0.5 rounded bg-amber-500/10">
                      <InlineMath math={def.symbol} />
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{def.definition}</p>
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

      {/* Formula Vault */}
      {module.formulas.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
              Formula Vault &amp; Analytical Equations
            </h4>
            <span className="text-[11px] text-white/40 font-mono">
              Click bookmark icon to save for quick review
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.formulas.map((form) => {
              const isBkm = !!formulaBookmarks[form.id];
              return (
                <div
                  key={form.id}
                  className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 hover:border-amber-400/30 transition shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-white font-heading">{form.title}</span>
                    <button
                      onClick={() => onToggleFormulaBookmark(form.id)}
                      className={`p-1 rounded hover:bg-white/10 transition cursor-pointer ${
                        isBkm ? 'text-amber-400' : 'text-white/30'
                      }`}
                      title={isBkm ? 'Bookmarked' : 'Bookmark formula'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBkm ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 text-amber-300 font-mono text-center overflow-x-auto">
                    <BlockMath math={form.latex} />
                  </div>

                  {form.meaning && (
                    <div className="text-xs text-slate-300 leading-relaxed">
                      <span className="text-white/50 font-mono text-[10px] uppercase mr-1">
                        Physical Meaning:
                      </span>
                      {form.meaning}
                    </div>
                  )}

                  {form.condition && (
                    <div className="text-[11px] font-mono text-emerald-400">
                      Constraint: <InlineMath math={form.condition} />
                    </div>
                  )}

                  {form.commonMistake && (
                    <div className="text-[11px] text-rose-300 bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                      <span className="font-bold text-rose-400">Trap Alert: </span>
                      {form.commonMistake}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Properties & Patterns */}
      {module.propertiesAndPatterns.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Core Physical Properties &amp; IISER IAT Patterns
          </h4>
          <ul className="space-y-2">
            {module.propertiesAndPatterns.map((prop, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                <span>{prop}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Comparison Tables */}
      {module.comparisonTables && module.comparisonTables.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          {module.comparisonTables.map((tbl, tIdx) => (
            <div key={tIdx} className="space-y-2">
              {tbl.title && (
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                  {tbl.title}
                </h4>
              )}
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-xs text-left">
                  <thead className="bg-white/5 border-b border-white/10 font-mono text-white/70">
                    <tr>
                      {tbl.headers.map((h, hIdx) => (
                        <th key={hIdx} className="p-2.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {tbl.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02]">
                        {row.cells.map((cell, cIdx) => (
                          <td key={cIdx} className="p-2.5 text-slate-300 font-mono">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Shortcuts & Problem-Solving Techniques */}
      {module.shortcuts.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            High-Speed Examination Shortcuts &amp; Rapid Ratios
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.shortcuts.map((sc, sIdx) => (
              <div
                key={sIdx}
                className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1.5"
              >
                <div className="text-xs font-bold text-emerald-300 font-heading">{sc.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{sc.technique}</p>
                {sc.latex && (
                  <div className="pt-1 text-center font-mono text-emerald-400 overflow-x-auto max-w-full">
                    <InlineMath math={sc.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Micro Examples */}
      {module.microExamples.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Micro-Examples &amp; Stepped Solutions
          </h4>
          <div className="space-y-3">
            {module.microExamples.map((ex, eIdx) => (
              <div
                key={eIdx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-semibold text-white">
                  <span className="text-cyan-400 font-mono font-bold mr-1.5">
                    Example #{eIdx + 1}:
                  </span>
                  {ex.prompt}
                </div>
                <div className="pl-3 border-l-2 border-cyan-500/40 space-y-1 text-slate-300 font-mono text-[11px]">
                  {ex.steps.map((st, sIdx) => (
                    <div key={sIdx}>{st}</div>
                  ))}
                </div>
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-200 text-[11px] font-mono">
                  Takeaway: {ex.takeaway}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Traps & Pitfalls */}
      {module.traps.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-rose-500/20 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            Concept Traps &amp; Common Examination Pitfalls
          </h4>
          <div className="space-y-2.5">
            {module.traps.map((tr) => (
              <div
                key={tr.id}
                className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs"
              >
                <div className="font-bold text-rose-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  Trap: {tr.trap}
                </div>
                {tr.whyWrong && (
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    <span className="text-rose-400/80 font-semibold font-mono">Why wrong: </span>
                    {tr.whyWrong}
                  </p>
                )}
                <div className="text-emerald-300 font-mono text-[11px] bg-emerald-950/30 p-2 rounded-lg border border-emerald-500/20">
                  <span className="font-bold">Correction: </span>
                  {tr.correction}
                </div>
                {tr.latex && (
                  <div className="text-center font-mono text-cyan-300 pt-0.5 overflow-x-auto max-w-full">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Rapid Recall */}
      {module.rapidRecall.length > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-amber-500/20 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            60-Second Rapid Recall Checklist
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300">
            {module.rapidRecall.map((point, pIdx) => (
              <div
                key={pIdx}
                className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/15 flex items-start gap-2"
              >
                <span className="text-amber-400 font-bold font-mono">✓</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Navigation Footer */}
      <footer className="p-2.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className="px-3 sm:px-4 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed bg-white/5 hover:bg-white/10 text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={onToggleComplete}
          className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
        </button>

        <button
          onClick={onNext}
          disabled={!hasNext}
          className="px-3 sm:px-4 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed bg-white/5 hover:bg-white/10 text-white"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </article>
  );
};
