import React, { Suspense } from 'react';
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
  Copy,
} from 'lucide-react';
import {
  RevisionModuleData,
  DefinitionItem,
  FormulaItem,
  PropertyTableData,
  ShortcutItem,
  MicroExampleItem,
  ConceptTrapItem,
  ModuleVisualKey,
} from './types';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

// Lightweight static & lazy visual imports so initial page stays fast
import { SetSymbolsVisual } from './visuals/SetSymbolsVisual';
import { PowerSetHierarchyVisual } from './visuals/PowerSetHierarchyVisual';
import { IntervalNumberLine } from './visuals/IntervalNumberLine';
import { SetAlgebraLogicVisual } from './visuals/SetAlgebraLogicVisual';
import { VennDiagramExplorer } from './visuals/VennDiagramExplorer';
import { CartesianProductPlot } from './visuals/CartesianProductPlot';
import { RelationMatrixDiagram } from './visuals/RelationMatrixDiagram';
import { EquivalencePartitionVisual } from './visuals/EquivalencePartitionVisual';
import { DomainRangeToolkitVisual } from './visuals/DomainRangeToolkitVisual';
import { FunctionMappingDiagram } from './visuals/FunctionMappingDiagram';
import { CompositionInverseVisual } from './visuals/CompositionInverseVisual';
import { FunctionAlgebraVisual } from './visuals/FunctionAlgebraVisual';

const StandardFunctionsGallery = React.lazy(() =>
  import('./visuals/StandardFunctionsGallery').then((m) => ({ default: m.StandardFunctionsGallery }))
);
const GraphTransformationLab = React.lazy(() =>
  import('./visuals/GraphTransformationLab').then((m) => ({ default: m.GraphTransformationLab }))
);

function renderModuleVisual(key: ModuleVisualKey) {
  switch (key) {
    case 'set-symbols':
      return <SetSymbolsVisual />;
    case 'power-set':
      return <PowerSetHierarchyVisual />;
    case 'intervals':
      return <IntervalNumberLine />;
    case 'set-logic':
      return <SetAlgebraLogicVisual />;
    case 'venn-explorer':
      return <VennDiagramExplorer />;
    case 'cartesian-grid':
      return <CartesianProductPlot />;
    case 'relation-matrix':
      return <RelationMatrixDiagram />;
    case 'equivalence-partition':
      return <EquivalencePartitionVisual />;
    case 'domain-toolkit':
      return <DomainRangeToolkitVisual />;
    case 'function-mapping':
      return <FunctionMappingDiagram />;
    case 'composition-inverse':
      return <CompositionInverseVisual />;
    case 'function-algebra':
      return <FunctionAlgebraVisual />;
    case 'standard-functions':
      return (
        <Suspense fallback={<div className="p-6 text-xs font-mono text-white/50">Loading 17-function coordinate gallery...</div>}>
          <StandardFunctionsGallery />
        </Suspense>
      );
    case 'graph-transformations':
      return (
        <Suspense fallback={<div className="p-6 text-xs font-mono text-white/50">Loading Graph Transformation Lab...</div>}>
          <GraphTransformationLab />
        </Suspense>
      );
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

interface RevisionChapterHeaderProps {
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
}

export const RevisionChapterHeader: React.FC<RevisionChapterHeaderProps> = ({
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
    <div className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            <span>SMARTPREP / MATHEMATICS / CHAPTER 01</span>
            <span className="text-white/30">•</span>
            <span className="text-cyan-300 flex items-center gap-1">
              <Clock className="w-3 h-3" /> ~{totalMinutes} min full review
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
            Sets and Logic
          </h2>
          <p className="text-xs sm:text-sm text-white/60 max-w-2xl leading-relaxed">
            Revision Notes · {totalModules} structured modules + Master Rapid Revision Sheets. Built for rapid formula recall, graphical intuition, and IISER IAT conceptual precision.
          </p>
        </div>

        <RevisionProgress completed={completedCount} total={totalModules} />
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/10">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onChangeViewMode('handbook')}
            className={`px-3 py-1.5 rounded-xl text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'handbook'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            14 Revision Modules
          </button>
          <button
            onClick={() => onChangeViewMode('rapid')}
            className={`px-3 py-1.5 rounded-xl text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'rapid'
                ? 'bg-cyan-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Master Rapid Revision (A–F)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onToggleSearch}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition cursor-pointer ${
              showSearch
                ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            Formula &amp; Trap Search
          </button>
          <button
            onClick={onToggleBookmarkedFilter}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition cursor-pointer ${
              onlyBookmarked
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Bookmarked ({bookmarkCount})
          </button>
        </div>
      </div>
    </div>
  );
};

interface ModuleNavigationProps {
  modules: RevisionModuleData[];
  activeIdx: number;
  completedMap: Record<string, boolean>;
  bookmarkedMap: Record<string, boolean>;
  onSelect: (idx: number) => void;
}

export const ModuleNavigation: React.FC<ModuleNavigationProps> = ({
  modules,
  activeIdx,
  completedMap,
  bookmarkedMap,
  onSelect,
}) => {
  return (
    <nav aria-label="Revision Modules Table of Contents" className="space-y-1.5">
      {modules.map((mod, idx) => {
        const isActive = idx === activeIdx;
        const isDone = !!completedMap[mod.id];
        const isBookmarked = !!bookmarkedMap[mod.id];
        return (
          <button
            key={mod.id}
            onClick={() => onSelect(idx)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs transition flex items-center justify-between gap-2 cursor-pointer border ${
              isActive
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-200 font-semibold'
                : isDone
                ? 'bg-emerald-500/5 border-emerald-500/20 text-white/80 hover:bg-emerald-500/10'
                : 'bg-[#090D22]/80 border-white/10 text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-5 h-5 rounded-md font-mono text-[10px] flex items-center justify-center shrink-0 ${
                  isActive
                    ? 'bg-amber-500 text-black font-bold'
                    : isDone
                    ? 'bg-emerald-500/25 text-emerald-300'
                    : 'bg-white/10 text-white/60'
                }`}
              >
                {isDone ? <Check className="w-3 h-3" /> : String(mod.number).padStart(2, '0')}
              </span>
              <span className="truncate">{mod.shortTitle}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {isBookmarked && <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />}
              {mod.priority === 'Very High' && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/20">
                  VH
                </span>
              )}
            </div>
          </button>
        );
      })}
    </nav>
  );
};

export const ConceptSnapshot: React.FC<{ text: string }> = ({ text }) => (
  <div className="p-4 rounded-xl bg-[#090D22] border-l-2 border-l-amber-400 border border-white/10">
    <div className="text-xs sm:text-[13.5px] text-white/85 leading-relaxed">
      <FormattedMathText text={text} />
    </div>
  </div>
);

export const DefinitionBlock: React.FC<{ items: DefinitionItem[] }> = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {items.map((def) => (
      <div key={def.term} className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-white">{def.term}</span>
          {def.symbol && (
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono">
              <InlineMath math={def.symbol} />
            </span>
          )}
        </div>
        <p className="text-xs text-white/75 leading-relaxed">
          <FormattedMathText text={def.definition} />
        </p>
        {def.condition && (
          <p className="text-[11px] text-amber-300/80 font-mono">{def.condition}</p>
        )}
      </div>
    ))}
  </div>
);

export const FormulaBlock: React.FC<{
  formula: FormulaItem;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}> = ({ formula, isBookmarked, onToggleBookmark }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(formula.latex).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-cyan-300">{formula.title}</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            title="Copy LaTeX"
            className="p-1 rounded-md bg-white/5 hover:bg-white/10 text-white/55 hover:text-white cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => onToggleBookmark(formula.id)}
            title="Bookmark formula"
            className="p-1 rounded-md bg-white/5 hover:bg-white/10 text-white/55 hover:text-amber-300 cursor-pointer"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'text-amber-400 fill-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/5 overflow-x-auto">
        <BlockMath math={formula.latex} />
      </div>

      {(formula.condition || formula.meaning || formula.commonMistake) && (
        <div className="space-y-1 text-[11.5px]">
          {formula.condition && (
            <div className="text-amber-300/90 font-mono">Condition: {formula.condition}</div>
          )}
          {formula.meaning && <div className="text-white/70">{formula.meaning}</div>}
          {formula.commonMistake && (
            <div className="text-rose-300/90">Avoid: {formula.commonMistake}</div>
          )}
        </div>
      )}
    </div>
  );
};

export const PropertyTable: React.FC<{ table: PropertyTableData }> = ({ table }) => (
  <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-2.5">
    {table.title && (
      <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
        {table.title}
      </span>
    )}
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-white/15 text-white/55 font-mono">
            {table.headers.map((h) => (
              <th key={h} className="py-2 px-3 whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-white/[0.02]">
              {row.cells.map((cell, cIdx) => (
                <td key={cIdx} className="py-2 px-3 align-top text-white/80">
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
);

export const SmartShortcut: React.FC<{ items: ShortcutItem[] }> = ({ items }) => (
  <div className="space-y-2.5">
    {items.map((s) => (
      <div
        key={s.title}
        className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/25 space-y-1.5"
      >
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
          <Zap className="w-3.5 h-3.5" />
          <span>{s.title}</span>
        </div>
        {s.latex && (
          <div className="p-2 rounded bg-[#050814] overflow-x-auto">
            <BlockMath math={s.latex} />
          </div>
        )}
        <p className="text-xs text-white/80 leading-relaxed">
          <FormattedMathText text={s.technique} />
        </p>
      </div>
    ))}
  </div>
);

export const MicroExample: React.FC<{ items: MicroExampleItem[] }> = ({ items }) => (
  <div className="space-y-3">
    {items.map((ex, idx) => (
      <div
        key={idx}
        className="p-4 rounded-xl bg-[#050814] border border-cyan-500/25 space-y-2 text-xs"
      >
        <div className="font-semibold text-white">
          <span className="text-cyan-300 font-mono mr-2">EX {idx + 1}:</span>
          <FormattedMathText text={ex.prompt} />
        </div>
        <ol className="list-decimal list-inside space-y-1 text-white/75 pl-1">
          {ex.steps.map((st, sIdx) => (
            <li key={sIdx}>
              <FormattedMathText text={st} />
            </li>
          ))}
        </ol>
        <div className="pt-1.5 border-t border-white/10 text-amber-300/90">
          <strong className="font-mono text-[10px] uppercase mr-1.5">Takeaway:</strong>
          <FormattedMathText text={ex.takeaway} />
        </div>
      </div>
    ))}
  </div>
);

export const ConceptTrap: React.FC<{ items: ConceptTrapItem[] }> = ({ items }) => (
  <div className="space-y-2.5">
    {items.map((t) => (
      <div
        key={t.id}
        className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/25 space-y-1.5 text-xs"
      >
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-rose-200 font-semibold">
              <FormattedMathText text={t.trap} />
            </div>
            <div className="text-white/80 leading-relaxed">
              <strong className="text-emerald-300 font-mono text-[10.5px] uppercase mr-1.5">
                Correction:
              </strong>
              <FormattedMathText text={t.correction} />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const RapidRecall: React.FC<{ bullets: string[] }> = ({ bullets }) => (
  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-2">
    <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-300">
      <Flame className="w-4 h-4" />
      Rapid Recall Before Exam
    </div>
    <ul className="space-y-1.5 text-xs text-white/85">
      {bullets.map((b, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <FormattedMathText text={b} />
          </span>
        </li>
      ))}
    </ul>
  </div>
);

interface RevisionModuleProps {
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
}

const SectionHeading: React.FC<{ num: string; label: string }> = ({ num, label }) => (
  <div className="flex items-center gap-2 pt-2">
    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10.5px] text-amber-300 font-bold">
      {num}
    </span>
    <h4 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-white/90">
      {label}
    </h4>
  </div>
);

export const RevisionModule: React.FC<RevisionModuleProps> = ({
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
    <article className="p-5 sm:p-6 rounded-2xl bg-[#090D22]/90 border border-white/10 shadow-xl space-y-5">
      {/* Module Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-amber-300 font-bold">
              Module {String(mod.number).padStart(2, '0')} / {totalModules}
            </span>
            <span className="text-white/30">•</span>
            <span className="text-cyan-300 uppercase">{mod.category}</span>
            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70">
              Priority: {mod.priority}
            </span>
            <span className="text-white/45">~{mod.estimatedMinutes} min</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            {mod.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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
