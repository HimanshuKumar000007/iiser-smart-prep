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
  DefinitionItem,
  FormulaItem,
  PropertyTableData,
  ShortcutItem,
  MicroExampleItem,
  ConceptTrapItem,
  TrigVisualKey,
} from './types';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

// Native interactive visual modules
import { AngleConverterVisual } from './visuals/AngleConverterVisual';
import { UnitCircleExplorer } from './visuals/UnitCircleExplorer';
import { StandardValuesASTCVisual } from './visuals/StandardValuesASTCVisual';
import { PythagoreanIdentitiesVisual } from './visuals/PythagoreanIdentitiesVisual';
import { CompoundAnglesVisual } from './visuals/CompoundAnglesVisual';
import { DoubleHalfAngleVisual } from './visuals/DoubleHalfAngleVisual';
import { ProductSumVisual } from './visuals/ProductSumVisual';
import { TrigGraphExplorer } from './visuals/TrigGraphExplorer';
import { GraphTransformationLab } from './visuals/GraphTransformationLab';
import { TrigEquationVisualizer } from './visuals/TrigEquationVisualizer';
import { AuxiliaryAngleExplorer } from './visuals/AuxiliaryAngleExplorer';
import { PrincipalValueExplorer } from './visuals/PrincipalValueExplorer';
import { InverseTrigIdentitiesVisual } from './visuals/InverseTrigIdentitiesVisual';
import { InverseReflectionLab } from './visuals/InverseReflectionLab';
import { AdvancedTrigLab } from './visuals/AdvancedTrigLab';

function renderModuleVisual(key: TrigVisualKey) {
  switch (key) {
    case 'angle-converter':
      return <AngleConverterVisual />;
    case 'unit-circle-explorer':
      return <UnitCircleExplorer />;
    case 'standard-values-astc':
      return <StandardValuesASTCVisual />;
    case 'pythagorean-identities':
      return <PythagoreanIdentitiesVisual />;
    case 'compound-angles':
      return <CompoundAnglesVisual />;
    case 'double-half-angle':
      return <DoubleHalfAngleVisual />;
    case 'product-sum':
      return <ProductSumVisual />;
    case 'trig-graph-explorer':
      return <TrigGraphExplorer />;
    case 'graph-transformation-lab':
      return <GraphTransformationLab />;
    case 'trig-equation-visualizer':
      return <TrigEquationVisualizer />;
    case 'auxiliary-angle-explorer':
      return <AuxiliaryAngleExplorer />;
    case 'principal-value-explorer':
      return <PrincipalValueExplorer />;
    case 'inverse-trig-identities':
      return <InverseTrigIdentitiesVisual />;
    case 'inverse-reflection-lab':
      return <InverseReflectionLab />;
    case 'advanced-trig-lab':
      return <AdvancedTrigLab />;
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
          className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export const RevisionChapterHeader: React.FC<{
  totalModules: number;
  totalMinutes: number;
  completedCount: number;
  viewMode: 'handbook' | 'rapid';
  onChangeViewMode: (mode: 'handbook' | 'rapid') => void;
  showSearch: boolean;
  onToggleSearch: () => void;
  onlyBookmarked: boolean;
  onToggleBookmarkedFilter: () => void;
  bookmarkCount: number;
}> = ({
  totalModules,
  totalMinutes,
  completedCount,
  viewMode,
  onChangeViewMode,
  showSearch,
  onToggleSearch,
  onlyBookmarked,
  onToggleBookmarkedFilter,
  bookmarkCount,
}) => {
  return (
    <header className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Mathematics · Chapter 04
            </span>
            <span className="text-xs text-white/40 font-mono">• IISER IAT Revision</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight">
            Trigonometric Functions
          </h2>
          <p className="text-xs sm:text-sm text-white/60 max-w-2xl font-sans leading-relaxed">
            High-yield, text-based revision handbook covering circular measures, exact standard values, fundamental identities, analytical waveforms, general solutions, and principal inverse trigonometric branches.
          </p>
        </div>

        <RevisionProgress completed={completedCount} total={totalModules} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs font-mono">
        <div className="flex items-center gap-4 text-white/50">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>{totalModules} Modules</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>~{totalMinutes} mins total</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Toggle */}
          <button
            onClick={onToggleSearch}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition cursor-pointer ${
              showSearch
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>

          {/* Bookmarks Filter */}
          <button
            onClick={onToggleBookmarkedFilter}
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition cursor-pointer ${
              onlyBookmarked
                ? 'bg-amber-500/20 text-amber-300 border-amber-400/50 font-bold'
                : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>Saved ({bookmarkCount})</span>
          </button>

          {/* View Mode Toggle */}
          <div className="p-0.5 rounded-xl bg-white/5 border border-white/10 flex items-center">
            <button
              onClick={() => onChangeViewMode('handbook')}
              className={`px-3 py-1 rounded-lg transition font-mono text-xs ${
                viewMode === 'handbook'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Handbook
            </button>
            <button
              onClick={() => onChangeViewMode('rapid')}
              className={`px-3 py-1 rounded-lg transition font-mono text-xs flex items-center gap-1 ${
                viewMode === 'rapid'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Zap className="w-3 h-3" />
              <span>Rapid Recall</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export const ModuleNavigation: React.FC<{
  modules: RevisionModuleData[];
  activeIdx: number;
  completedMap: Record<string, boolean>;
  bookmarkedMap: Record<string, boolean>;
  onSelect: (idx: number) => void;
}> = ({ modules, activeIdx, completedMap, bookmarkedMap, onSelect }) => {
  return (
    <nav className="p-2 sm:p-2.5 rounded-2xl bg-[#090D22] border border-white/10 space-y-1">
      {modules.map((m, idx) => {
        const isActive = idx === activeIdx;
        const isDone = !!completedMap[m.id];
        const isSaved = !!bookmarkedMap[m.id];

        return (
          <button
            key={m.id}
            onClick={() => onSelect(idx)}
            className={`w-full p-2.5 rounded-xl text-left transition flex items-center justify-between gap-2 cursor-pointer ${
              isActive
                ? 'bg-amber-500/15 border border-amber-400/40 text-white shadow-sm'
                : 'hover:bg-white/5 border border-transparent text-white/70 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-6 h-6 rounded-lg text-center leading-6 text-[11px] font-mono font-bold shrink-0 ${
                  isActive
                    ? 'bg-amber-400 text-black'
                    : isDone
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-white/5 text-white/50'
                }`}
              >
                {String(m.number).padStart(2, '0')}
              </span>
              <div className="truncate">
                <span className="text-xs font-semibold block truncate leading-tight">
                  {m.shortTitle}
                </span>
                <span className="text-[10px] text-white/40 font-mono block">
                  ~{m.estimatedMinutes} min · {m.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {isSaved && <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />}
              {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
          </button>
        );
      })}
    </nav>
  );
};

export const SectionHeading: React.FC<{ num: string; label: string }> = ({ num, label }) => (
  <div className="flex items-center gap-2.5 pt-2 pb-1 border-b border-white/10">
    <span className="w-6 h-6 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-mono font-bold flex items-center justify-center shrink-0">
      {num}
    </span>
    <h3 className="text-sm sm:text-base font-bold text-white tracking-wide font-heading">
      {label}
    </h3>
  </div>
);

export const ConceptSnapshot: React.FC<{ text: string }> = ({ text }) => (
  <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 shadow-sm leading-relaxed text-xs sm:text-sm text-white/80">
    <FormattedMathText text={text} />
  </div>
);

export const DefinitionBlock: React.FC<{ items: DefinitionItem[] }> = ({ items }) => (
  <div className="grid grid-cols-1 gap-2.5">
    {items.map((d, idx) => (
      <div key={idx} className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            {d.term}
          </span>
          {d.symbol && (
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10.5px] text-amber-300">
              <InlineMath math={d.symbol} />
            </span>
          )}
        </div>
        <p className="text-xs text-white/70 leading-relaxed font-sans">
          <FormattedMathText text={d.definition} />
        </p>
        {d.condition && (
          <span className="text-[11px] font-mono text-white/45 block pt-0.5">
            Condition: <FormattedMathText text={d.condition} />
          </span>
        )}
      </div>
    ))}
  </div>
);

export const FormulaBlock: React.FC<{
  formula: FormulaItem;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}> = ({ formula, isBookmarked = false, onToggleBookmark }) => (
  <div className="p-4 rounded-xl bg-[#070B1E] border border-white/10 hover:border-amber-400/30 transition-all space-y-2 relative group">
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-bold font-mono text-white/85">
        {formula.title}
      </span>
      {onToggleBookmark && (
        <button
          onClick={() => onToggleBookmark(formula.id)}
          className="text-white/40 hover:text-amber-400 transition p-1 cursor-pointer"
          title="Bookmark formula"
        >
          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'text-amber-400 fill-amber-400' : ''}`} />
        </button>
      )}
    </div>

    <div className="py-1">
      <BlockMath math={formula.latex} />
    </div>

    {formula.meaning && (
      <p className="text-[11.5px] text-white/60 leading-relaxed">
        <FormattedMathText text={formula.meaning} />
      </p>
    )}

    {formula.condition && (
      <div className="text-[11px] font-mono text-cyan-300/80 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
        Valid when: <FormattedMathText text={formula.condition} />
      </div>
    )}

    {formula.commonMistake && (
      <div className="text-[11px] font-mono text-rose-300/80 bg-rose-500/10 px-2.5 py-1 rounded-md border border-rose-500/20 flex items-start gap-1.5">
        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
        <span>Trap: {formula.commonMistake}</span>
      </div>
    )}
  </div>
);

export const PropertyTable: React.FC<{ table: PropertyTableData }> = ({ table }) => (
  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#090D22]">
    {table.title && (
      <div className="px-3.5 py-2 bg-white/5 border-b border-white/10 text-xs font-mono font-bold text-amber-300">
        {table.title}
      </div>
    )}
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-white/5 border-b border-white/10">
            {table.headers.map((h, idx) => (
              <th key={idx} className="p-2.5 font-mono text-[11px] uppercase tracking-wider text-white/70">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 font-mono">
          {table.rows.map((r, rIdx) => (
            <tr key={rIdx} className="hover:bg-white/5 transition-colors">
              {r.cells.map((c, cIdx) => (
                <td key={cIdx} className="p-2.5 text-white/80">
                  {r.isLatexCell && r.isLatexCell[cIdx] ? (
                    <InlineMath math={c} />
                  ) : (
                    <FormattedMathText text={c} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const SmartShortcut: React.FC<{ items: ShortcutItem[] }> = ({ items }) => (
  <div className="grid grid-cols-1 gap-2.5">
    {items.map((s, idx) => (
      <div key={idx} className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 space-y-1.5">
        <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-bold">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>{s.title}</span>
        </div>
        <p className="text-xs text-white/75 leading-relaxed font-sans">
          <FormattedMathText text={s.technique} />
        </p>
        {s.latex && (
          <div className="pt-1">
            <BlockMath math={s.latex} />
          </div>
        )}
      </div>
    ))}
  </div>
);

export const MicroExample: React.FC<{ items: MicroExampleItem[] }> = ({ items }) => (
  <div className="space-y-3">
    {items.map((ex, idx) => (
      <div key={idx} className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
            Ex
          </span>
          <span className="text-xs font-bold text-white">
            <FormattedMathText text={ex.prompt} />
          </span>
        </div>

        <div className="space-y-1.5 pl-7 border-l border-white/10 ml-2.5 py-1 text-xs text-white/70 font-mono">
          {ex.steps.map((st, sIdx) => (
            <div key={sIdx} className="leading-relaxed">
              <FormattedMathText text={st} />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-amber-300 bg-amber-500/5 px-2.5 py-1 rounded-lg border border-amber-500/15">
          <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Takeaway: <FormattedMathText text={ex.takeaway} /></span>
        </div>
      </div>
    ))}
  </div>
);

export const ConceptTrap: React.FC<{ items: ConceptTrapItem[] }> = ({ items }) => (
  <div className="grid grid-cols-1 gap-2.5">
    {items.map((t) => (
      <div key={t.id} className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-1.5">
        <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-bold">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
          <span>Trap: <FormattedMathText text={t.trap} /></span>
        </div>

        {t.whyWrong && (
          <p className="text-xs text-white/60 leading-relaxed font-sans">
            <strong>Why students fall for it:</strong> <FormattedMathText text={t.whyWrong} />
          </p>
        )}

        <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-xs text-emerald-300 font-mono">
          <strong>Correct Thinking:</strong> <FormattedMathText text={t.correction} />
          {t.latex && (
            <div className="pt-1">
              <InlineMath math={t.latex} />
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);

export const RapidRecall: React.FC<{ bullets: string[] }> = ({ bullets }) => (
  <div className="p-4 rounded-xl bg-gradient-to-br from-[#090D22] to-[#0D1535] border border-white/10 space-y-2">
    <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
      <Zap className="w-3.5 h-3.5 text-amber-400" />
      <span>Rapid Recall Essentials</span>
    </div>
    <ul className="space-y-1.5 text-xs text-white/75 font-mono">
      {bullets.map((b, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
          <span className="leading-relaxed">
            <FormattedMathText text={b} />
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export const RevisionModule: React.FC<{
  mod: RevisionModuleData;
  totalModules: number;
  isCompleted: boolean;
  isBookmarked: boolean;
  formulaBookmarks: Record<string, boolean>;
  onToggleComplete: () => void;
  onToggleModuleBookmark: () => void;
  onToggleFormulaBookmark: (formulaId: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
}> = ({
  mod,
  totalModules,
  isCompleted,
  isBookmarked,
  formulaBookmarks,
  onToggleComplete,
  onToggleModuleBookmark,
  onToggleFormulaBookmark,
  onPrev,
  onNext,
}) => {
  return (
    <article className="p-5 sm:p-7 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Module Header */}
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module {String(mod.number).padStart(2, '0')} / {totalModules}
            </span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">
              {mod.priority} Priority
            </span>
            <span className="text-xs text-white/40 font-mono">~{mod.estimatedMinutes} mins</span>
          </div>

          <h2 className="text-lg sm:text-2xl font-extrabold text-white font-heading">
            {mod.title}
          </h2>
          <span className="text-xs font-mono text-white/50 block">Category: {mod.category}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleModuleBookmark}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono border flex items-center gap-1.5 transition cursor-pointer ${
              isBookmarked
                ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            {isBookmarked ? 'Saved' : 'Save'}
          </button>

          <button
            onClick={onToggleComplete}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border flex items-center gap-1.5 transition cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 text-black border-emerald-400'
                : 'bg-white/5 border-white/15 text-white/85 hover:bg-white/10'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            {isCompleted ? 'Revised' : 'Mark Revised'}
          </button>
        </div>
      </header>

      {/* 01. Concept Snapshot */}
      <section className="space-y-2">
        <SectionHeading num="01" label="Concept Snapshot" />
        <ConceptSnapshot text={mod.conceptSnapshot} />
      </section>

      {/* 02. Essential Definitions */}
      {mod.definitions.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="02" label="Essential Definitions" />
          <DefinitionBlock items={mod.definitions} />
        </section>
      )}

      {/* 03. Formula Vault */}
      {mod.formulas.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="03" label="Formula Vault" />
          <div className="grid grid-cols-1 gap-3">
            {mod.formulas.map((f) => (
              <FormulaBlock
                key={f.id}
                formula={f}
                isBookmarked={!!formulaBookmarks[f.id]}
                onToggleBookmark={onToggleFormulaBookmark}
              />
            ))}
          </div>
        </section>
      )}

      {/* 04. Visual Understanding */}
      <section className="space-y-2">
        <SectionHeading num="04" label="Visual Understanding" />
        {renderModuleVisual(mod.visualKey)}
      </section>

      {/* 05. Properties and Patterns */}
      {(mod.propertiesAndPatterns.length > 0 || (mod.comparisonTables?.length ?? 0) > 0) && (
        <section className="space-y-3">
          <SectionHeading num="05" label="Properties and Patterns" />
          {mod.comparisonTables?.map((tbl, idx) => (
            <PropertyTable key={idx} table={tbl} />
          ))}
          {mod.propertiesAndPatterns.length > 0 && (
            <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-2 text-xs text-white/80">
              {mod.propertiesAndPatterns.map((prop, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <FormattedMathText text={prop} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 06. Smart Shortcuts */}
      {mod.shortcuts.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="06" label="Smart Shortcuts" />
          <SmartShortcut items={mod.shortcuts} />
        </section>
      )}

      {/* 07. Micro Worked Examples */}
      {mod.microExamples.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="07" label="Micro Worked Examples" />
          <MicroExample items={mod.microExamples} />
        </section>
      )}

      {/* 08. Conceptual Traps */}
      {mod.traps.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="08" label="Conceptual Traps" />
          <ConceptTrap items={mod.traps} />
        </section>
      )}

      {/* 09. Rapid Recall */}
      {mod.rapidRecall.length > 0 && (
        <section className="space-y-2">
          <SectionHeading num="09" label="Rapid Recall" />
          <RapidRecall bullets={mod.rapidRecall} />
        </section>
      )}

      {/* Module Footer Navigation */}
      <footer className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
        <button
          onClick={onPrev}
          disabled={!onPrev}
          className="px-3.5 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/80 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Module
        </button>

        <button
          onClick={onNext}
          disabled={!onNext}
          className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 bg-amber-500 text-black hover:bg-amber-400 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          Next Module
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </article>
  );
};
