import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { RevisionModuleData } from './types';
import { STANDARD_FUNCTIONS_CATALOG } from './visuals/standardFunctionsData';
import { InlineMath } from '../MathView';

interface SearchResultItem {
  id: string;
  kind: 'Formula' | 'Definition' | 'Trap' | 'Function';
  title: string;
  detail: string;
  latex?: string;
  moduleIdx: number;
  moduleLabel: string;
}

interface FormulaSearchPanelProps {
  modules: RevisionModuleData[];
  formulaBookmarks: Record<string, boolean>;
  onJumpToModule: (moduleIdx: number) => void;
  onClose: () => void;
}

export const FormulaSearchPanel: React.FC<FormulaSearchPanelProps> = ({
  modules,
  formulaBookmarks,
  onJumpToModule,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  const index = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    modules.forEach((mod, mIdx) => {
      const mLabel = `Mod ${String(mod.number).padStart(2, '0')}: ${mod.shortTitle}`;
      mod.formulas.forEach((f) => {
        items.push({
          id: f.id,
          kind: 'Formula',
          title: f.title,
          detail: [f.condition, f.meaning].filter(Boolean).join(' '),
          latex: f.latex,
          moduleIdx: mIdx,
          moduleLabel: mLabel,
        });
      });
      mod.definitions.forEach((d, dIdx) => {
        items.push({
          id: `${mod.id}-def-${dIdx}`,
          kind: 'Definition',
          title: d.term,
          detail: d.definition,
          latex: d.symbol,
          moduleIdx: mIdx,
          moduleLabel: mLabel,
        });
      });
      mod.traps.forEach((t) => {
        items.push({
          id: t.id,
          kind: 'Trap',
          title: t.trap,
          detail: t.correction,
          moduleIdx: mIdx,
          moduleLabel: mLabel,
        });
      });
    });

    STANDARD_FUNCTIONS_CATALOG.forEach((fn) => {
      items.push({
        id: `fn-${fn.id}`,
        kind: 'Function',
        title: fn.name,
        detail: `Domain: ${fn.domainLatex}, Range: ${fn.rangeLatex}, Symmetry: ${fn.symmetry}`,
        latex: fn.expressionLatex,
        moduleIdx: 12, // Module 13
        moduleLabel: 'Mod 13: Standard Graphs',
      });
    });

    return items;
  }, [modules]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          (item.latex && item.latex.toLowerCase().includes(q)) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [index, query]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/40 shadow-2xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 bg-[#050814] border border-white/15 rounded-xl px-3 py-2">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, identities, definitions, traps, or standard functions (e.g., De Morgan, floor, injective)..."
            className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none"
            autoFocus
          />
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
          aria-label="Close formula search"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {results.length === 0 ? (
          <div className="p-6 text-center text-xs text-white/50">
            No matching formulas, definitions, or functions found for "{query}".
          </div>
        ) : (
          results.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onJumpToModule(item.moduleIdx);
                onClose();
              }}
              className="w-full text-left p-3 rounded-xl bg-[#050814] hover:bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition cursor-pointer"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase ${
                      item.kind === 'Formula'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : item.kind === 'Trap'
                        ? 'bg-rose-500/20 text-rose-300'
                        : item.kind === 'Function'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {item.kind}
                  </span>
                  <span className="text-xs font-semibold text-white truncate">{item.title}</span>
                  {formulaBookmarks[item.id] && (
                    <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                  )}
                </div>
                {item.latex && (
                  <div className="text-xs overflow-x-auto">
                    <InlineMath math={item.latex} />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 text-[11px] font-mono text-amber-300 shrink-0">
                <span>{item.moduleLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
