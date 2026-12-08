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
  MatrixVisualKey,
} from './types';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

// Native interactive visual modules
import { MatrixOrderExplorer } from './visuals/MatrixOrderExplorer';
import { MatrixTypeExplorer } from './visuals/MatrixTypeExplorer';
import { MatrixOperationsLab } from './visuals/MatrixOperationsLab';
import { MatrixMultiplicationLab } from './visuals/MatrixMultiplicationLab';
import { MatrixTransposeExplorer } from './visuals/MatrixTransposeExplorer';
import { ElementaryOperationsLab } from './visuals/ElementaryOperationsLab';
import { InvertibilityVisualizer } from './visuals/InvertibilityVisualizer';
import { DeterminantCalculatorLab } from './visuals/DeterminantCalculatorLab';
import { DeterminantPropertyLab } from './visuals/DeterminantPropertyLab';
import { MinorCofactorExplorer } from './visuals/MinorCofactorExplorer';
import { TriangleAreaLab } from './visuals/TriangleAreaLab';
import { AdjointInverseLab } from './visuals/AdjointInverseLab';
import { GaussJordanLab } from './visuals/GaussJordanLab';
import { LinearSystemSolverLab } from './visuals/LinearSystemSolverLab';
import { CombinedMatrixLab } from './visuals/CombinedMatrixLab';

function renderModuleVisual(key: MatrixVisualKey) {
  switch (key) {
    case 'matrix-order-explorer':
      return <MatrixOrderExplorer />;
    case 'matrix-type-explorer':
      return <MatrixTypeExplorer />;
    case 'matrix-operations-lab':
      return <MatrixOperationsLab />;
    case 'matrix-multiplication-lab':
      return <MatrixMultiplicationLab />;
    case 'matrix-transpose-explorer':
      return <MatrixTransposeExplorer />;
    case 'elementary-operations-lab':
      return <ElementaryOperationsLab />;
    case 'invertibility-visualizer':
      return <InvertibilityVisualizer />;
    case 'determinant-calculator-lab':
      return <DeterminantCalculatorLab />;
    case 'determinant-property-lab':
      return <DeterminantPropertyLab />;
    case 'minor-cofactor-explorer':
      return <MinorCofactorExplorer />;
    case 'triangle-area-lab':
      return <TriangleAreaLab />;
    case 'adjoint-inverse-lab':
      return <AdjointInverseLab />;
    case 'gauss-jordan-lab':
      return <GaussJordanLab />;
    case 'linear-system-solver-lab':
      return <LinearSystemSolverLab />;
    case 'combined-matrix-lab':
      return <CombinedMatrixLab />;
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
    <div className="relative rounded-2xl bg-gradient-to-b from-[#0B1028] to-[#060916] border border-white/10 p-4 sm:p-6 shadow-2xl mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase">
              IISER IAT Mathematics · Chapter 06
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
              Revision Notes
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight">
            Matrices & Determinants
          </h2>
          <p className="text-xs sm:text-sm text-white/60 max-w-2xl leading-relaxed font-sans">
            Comprehensive formula recall, elementary operations, cofactor algebra, adjoint inversions, and linear systems tailored for IISER IAT.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-mono text-white/50">
            <span className="flex items-center gap-1 text-white/70">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              {totalModules} Modules
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-white/70">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />~{totalMinutes} mins total
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completedCount} Completed
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <RevisionProgress completed={completedCount} total={totalModules} />

          <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => onChangeViewMode('handbook')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-heading flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'handbook'
                  ? 'bg-amber-500 text-black font-bold shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Handbook</span>
            </button>
            <button
              onClick={() => onChangeViewMode('rapid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-heading flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'rapid'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Rapid Revision</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onToggleSearch}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                showSearch
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 hover:text-white border-white/10 hover:bg-white/10'
              }`}
              title="Search formulas and concepts"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={onToggleBookmarkedFilter}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                onlyBookmarked
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-white/5 text-white/70 hover:text-white border-white/10 hover:bg-white/10'
              }`}
              title={onlyBookmarked ? 'Show all modules' : 'Show bookmarked modules only'}
            >
              <Bookmark className={`w-4 h-4 ${onlyBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ModuleNavigation: React.FC<{
  modules: RevisionModuleData[];
  activeIdx: number;
  onSelect: (idx: number) => void;
  completedMap: Record<string, boolean>;
  bookmarkMap: Record<string, boolean>;
}> = ({ modules, activeIdx, onSelect, completedMap, bookmarkMap }) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar scroll-smooth">
      {modules.map((m, idx) => {
        const isSelected = idx === activeIdx;
        const isDone = !!completedMap[m.id];
        const isMarked = !!bookmarkMap[m.id];

        return (
          <button
            key={m.id}
            onClick={() => onSelect(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-heading flex items-center gap-2 transition-all cursor-pointer shrink-0 whitespace-nowrap select-none border ${
              isSelected
                ? 'bg-amber-500 text-black border-amber-400 shadow-md font-bold'
                : isDone
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
                : 'bg-[#090D22] text-white/70 hover:text-white border-white/10 hover:bg-white/5'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0 ${
                isSelected
                  ? 'bg-black text-amber-400 font-bold'
                  : isDone
                  ? 'bg-emerald-500 text-black font-bold'
                  : 'bg-white/10 text-white/60'
              }`}
            >
              {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : m.number}
            </span>
            <span>{m.shortTitle}</span>
            {isMarked && <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400 ml-0.5" />}
          </button>
        );
      })}
    </div>
  );
};

export const DefinitionBlock: React.FC<{ def: DefinitionItem }> = ({ def }) => (
  <div className="p-3 sm:p-3.5 rounded-xl bg-[#090D22] border border-white/5 hover:border-white/15 transition-all space-y-1">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-bold text-white text-xs sm:text-[13px] font-heading flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
        {def.term}
      </span>
      {def.symbol && (
        <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
          <InlineMath math={def.symbol} />
        </span>
      )}
    </div>
    <p className="text-xs text-white/75 leading-relaxed font-sans pl-3.5">{def.definition}</p>
    {def.condition && (
      <div className="text-[11px] font-mono text-amber-300/90 pl-3.5 pt-0.5 flex items-center gap-1.5">
        <span className="text-white/40">Condition:</span>
        <InlineMath math={def.condition} />
      </div>
    )}
  </div>
);

export const FormulaBlock: React.FC<{
  formula: FormulaItem;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}> = ({ formula, isBookmarked = false, onToggleBookmark }) => (
  <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-b from-[#0B1028] to-[#070A18] border border-amber-500/20 hover:border-amber-500/40 transition-all space-y-2 shadow-lg">
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs sm:text-[13px] font-bold text-amber-300 font-heading flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        {formula.title}
      </span>
      {onToggleBookmark && (
        <button
          onClick={() => onToggleBookmark(formula.id)}
          className="text-white/40 hover:text-amber-400 transition-colors p-1 cursor-pointer"
          title={isBookmarked ? 'Remove formula bookmark' : 'Bookmark formula'}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
        </button>
      )}
    </div>

    <div className="my-1.5">
      <BlockMath math={formula.latex} />
    </div>

    {formula.meaning && (
      <p className="text-xs text-white/70 leading-relaxed font-sans">{formula.meaning}</p>
    )}

    {formula.condition && (
      <div className="text-[11px] font-mono text-cyan-300/90 flex items-center gap-1.5 bg-cyan-950/20 p-2 rounded border border-cyan-800/30">
        <span className="text-white/40">Condition:</span>
        <InlineMath math={formula.condition} />
      </div>
    )}

    {formula.commonMistake && (
      <div className="text-[11px] font-sans text-rose-300/90 flex items-start gap-1.5 bg-rose-950/20 p-2 rounded border border-rose-800/30">
        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
        <span>
          <strong className="text-rose-400 font-mono">Common Mistake:</strong> {formula.commonMistake}
        </span>
      </div>
    )}
  </div>
);

export const PropertyTable: React.FC<{ table: PropertyTableData }> = ({ table }) => (
  <div className="space-y-2">
    {table.title && (
      <h5 className="text-xs font-bold text-white/80 font-heading">{table.title}</h5>
    )}
    <div className="overflow-x-auto rounded-xl border border-white/10 no-scrollbar">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="bg-white/5 border-b border-white/10">
            {table.headers.map((h, i) => (
              <th key={i} className="py-2.5 px-3 font-mono font-bold text-amber-400 text-[11px]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
              {row.cells.map((cell, cIdx) => {
                const isLatex = row.isLatexCell?.[cIdx];
                return (
                  <td key={cIdx} className="py-2 px-3 text-white/80 text-[11.5px] font-sans">
                    {isLatex ? <InlineMath math={cell} /> : cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const SmartShortcut: React.FC<{ shortcut: ShortcutItem }> = ({ shortcut }) => (
  <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-1">
    <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase tracking-wider">
      <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
      <span>Smart Shortcut: {shortcut.title}</span>
    </div>
    <p className="text-xs text-amber-200/90 leading-relaxed font-sans">{shortcut.technique}</p>
    {shortcut.latex && (
      <div className="pt-1">
        <BlockMath math={shortcut.latex} />
      </div>
    )}
  </div>
);

export const MicroExample: React.FC<{ example: MicroExampleItem; index: number }> = ({
  example,
  index,
}) => (
  <div className="p-3.5 sm:p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs">
    <div className="flex items-center gap-2">
      <span className="w-5 h-5 rounded-md bg-cyan-500/20 text-cyan-300 font-mono text-[10px] flex items-center justify-center font-bold">
        E{index + 1}
      </span>
      <span className="font-bold text-white font-heading">{example.prompt}</span>
    </div>

    <div className="space-y-1.5 pl-7 border-l-2 border-white/10 ml-2.5 my-2">
      {example.steps.map((st, sIdx) => (
        <div key={sIdx} className="text-white/70 text-[11.5px] leading-relaxed">
          <span className="font-mono text-cyan-400 mr-1.5">•</span>
          {st}
        </div>
      ))}
    </div>

    <div className="p-2 rounded-lg bg-emerald-950/20 border border-emerald-800/30 text-[11px] text-emerald-200/90 leading-relaxed font-sans">
      <strong className="text-emerald-400 font-mono">Exam Takeaway:</strong> {example.takeaway}
    </div>
  </div>
);

export const ConceptTrap: React.FC<{ trap: ConceptTrapItem }> = ({ trap }) => (
  <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-rose-950/30 to-[#070A18] border border-rose-500/30 space-y-2">
    <div className="flex items-center gap-2 text-rose-400 font-mono font-bold text-xs">
      <Flame className="w-4 h-4 text-rose-500 shrink-0" />
      <span>Conceptual Trap: {trap.trap}</span>
    </div>
    {trap.whyWrong && (
      <p className="text-xs text-white/70 leading-relaxed font-sans pl-6">
        <strong className="text-rose-300 font-mono">Why aspirants err:</strong> {trap.whyWrong}
      </p>
    )}
    <div className="text-xs text-emerald-300 font-sans pl-6 flex items-start gap-1.5">
      <span className="text-emerald-400 font-mono font-bold">✓ Correction:</span>
      <span>{trap.correction}</span>
    </div>
    {trap.latex && (
      <div className="pl-6 pt-1">
        <InlineMath math={trap.latex} />
      </div>
    )}
  </div>
);

export const RapidRecall: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2.5">
    <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase tracking-wider">
      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
      <span>Rapid Recall Checklist</span>
    </div>
    <ul className="space-y-1.5 text-xs text-white/80 font-sans">
      {items.map((it, idx) => (
        <li key={idx} className="flex items-start gap-2 leading-relaxed">
          <span className="text-cyan-400 font-mono font-bold mt-0.5">•</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const RevisionModule: React.FC<{
  module: RevisionModuleData;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  formulaBookmarkMap: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}> = ({
  module,
  isCompleted,
  onToggleComplete,
  isBookmarked,
  onToggleBookmark,
  onPrev,
  onNext,
  formulaBookmarkMap,
  onToggleFormulaBookmark,
}) => {
  return (
    <article className="space-y-6">
      {/* Module Title Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
              MODULE {module.number < 10 ? `0${module.number}` : module.number}
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">
              {module.category}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                module.priority === 'Very High'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}
            >
              Priority: {module.priority}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">{module.title}</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleBookmark(module.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-white/5 text-white/60 hover:text-white border-white/10'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            onClick={() => onToggleComplete(module.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-md shadow-emerald-500/20'
                : 'bg-white/5 text-white/70 hover:text-white border-white/10'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
          </button>
        </div>
      </div>

      {/* Concept Snapshot */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 via-[#070A18] to-transparent border-l-4 border-cyan-400 border border-white/5 space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
          Concept Snapshot
        </span>
        <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed font-sans">
          {module.conceptSnapshot}
        </p>
      </div>

      {/* Visual Component */}
      <div className="space-y-2">
        {renderModuleVisual(module.visualKey)}
        {module.visualCaption && (
          <p className="text-[11px] font-mono text-white/45 text-center italic">
            {module.visualCaption}
          </p>
        )}
      </div>

      {/* Essential Definitions */}
      {module.definitions.length > 0 && (
        <section className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded bg-amber-400" />
            Essential Definitions & Notations
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {module.definitions.map((def, idx) => (
              <DefinitionBlock key={idx} def={def} />
            ))}
          </div>
        </section>
      )}

      {/* Formula Vault */}
      {module.formulas.length > 0 && (
        <section className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Formula Vault & Mathematical Conditions
          </h4>
          <div className="space-y-3">
            {module.formulas.map((formula) => (
              <FormulaBlock
                key={formula.id}
                formula={formula}
                isBookmarked={!!formulaBookmarkMap[formula.id]}
                onToggleBookmark={onToggleFormulaBookmark}
              />
            ))}
          </div>
        </section>
      )}

      {/* Comparison Tables */}
      {module.comparisonTables && module.comparisonTables.length > 0 && (
        <section className="space-y-3">
          {module.comparisonTables.map((tbl, idx) => (
            <PropertyTable key={idx} table={tbl} />
          ))}
        </section>
      )}

      {/* Properties and Patterns */}
      {module.propertiesAndPatterns.length > 0 && (
        <section className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
            Properties & Recurring Mathematical Patterns
          </h4>
          <ul className="space-y-1.5 text-xs text-white/80 font-sans">
            {module.propertiesAndPatterns.map((p, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-cyan-400 font-mono">▸</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Smart Shortcuts */}
      {module.shortcuts.length > 0 && (
        <section className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Smart Exam Shortcuts
          </h4>
          <div className="space-y-2.5">
            {module.shortcuts.map((sc, idx) => (
              <SmartShortcut key={idx} shortcut={sc} />
            ))}
          </div>
        </section>
      )}

      {/* Micro Worked Examples */}
      {module.microExamples.length > 0 && (
        <section className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded bg-emerald-400" />
            Micro Solved Illustrations
          </h4>
          <div className="space-y-3">
            {module.microExamples.map((ex, idx) => (
              <MicroExample key={idx} example={ex} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Conceptual Traps */}
      {module.traps.length > 0 && (
        <section className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold flex items-center gap-2">
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            Conceptual Traps & Common Fallacies
          </h4>
          <div className="space-y-3">
            {module.traps.map((tr) => (
              <ConceptTrap key={tr.id} trap={tr} />
            ))}
          </div>
        </section>
      )}

      {/* Rapid Recall */}
      {module.rapidRecall.length > 0 && <RapidRecall items={module.rapidRecall} />}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer font-heading"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Module</span>
          </button>
        ) : (
          <div />
        )}

        {onNext ? (
          <button
            onClick={onNext}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 hover:brightness-110 transition-all cursor-pointer font-heading"
          >
            <span>Next Module</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </article>
  );
};
