import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { RevisionModuleData } from './types';
import {
  VECTOR_FUNDAMENTALS_SHEET,
  DOT_PRODUCT_VAULT,
  CROSS_PRODUCT_VAULT,
  PROJECTION_VAULT,
} from './data/masterRevisionData';
import { InlineMath } from '../MathView';

interface SearchResultItem {
  id: string;
  kind: 'Formula' | 'Definition' | 'Trap' | 'Shortcut';
  title: string;
  detail: string;
  latex?: string;
  moduleIdx?: number;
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
          detail: [f.condition, f.meaning, f.commonMistake].filter(Boolean).join(' '),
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
      mod.shortcuts.forEach((s, sIdx) => {
        items.push({
          id: `${mod.id}-short-${sIdx}`,
          kind: 'Shortcut',
          title: s.title,
          detail: s.technique,
          latex: s.latex,
          moduleIdx: mIdx,
          moduleLabel: mLabel,
        });
      });
    });

    // Also include items from Master Revision data
    VECTOR_FUNDAMENTALS_SHEET.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Master Fundamentals',
      });
    });

    DOT_PRODUCT_VAULT.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Master Dot Product',
      });
    });

    CROSS_PRODUCT_VAULT.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Master Cross Product',
      });
    });

    PROJECTION_VAULT.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Master Projections',
      });
    });

    return items;
  }, [modules]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 30);
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        (item.latex && item.latex.toLowerCase().includes(q)) ||
        item.kind.toLowerCase().includes(q) ||
        item.moduleLabel.toLowerCase().includes(q)
    );
  }, [index, query]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/40 shadow-2xl space-y-4">
      {/* Search Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-sm font-bold text-white font-mono">
          <Search className="w-4 h-4 text-cyan-400" />
          <span>Vector Formula &amp; Concept Live Search</span>
        </div>
        <button
          onClick={onClose}
          className="text-white/40 hover:text-white p-1 rounded-lg transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Input Field */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search formulas, dot product, cross product, section formula, projections, traps..."
          className="w-full bg-[#050814] border border-white/15 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 font-mono outline-none transition"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-2.5 text-white/40 hover:text-white text-xs font-mono"
          >
            Clear
          </button>
        )}
      </div>

      {/* Search Stats */}
      <div className="flex items-center justify-between text-[11px] font-mono text-white/40">
        <span>Found {filtered.length} matching items</span>
        <span>Esc to close</span>
      </div>

      {/* Results List */}
      <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-xs font-mono text-white/40">
            No matching vector concepts or formulas found for "{query}".
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-[#050814] border border-white/5 hover:border-cyan-500/30 transition flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      item.kind === 'Formula'
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                        : item.kind === 'Definition'
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : item.kind === 'Trap'
                        ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.kind}
                  </span>
                  <span className="text-xs font-bold text-white font-mono">{item.title}</span>
                </div>

                <div className="flex items-center gap-2">
                  {formulaBookmarks[item.id] && (
                    <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />
                  )}
                  {item.moduleIdx !== undefined && (
                    <button
                      onClick={() => onJumpToModule(item.moduleIdx!)}
                      className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Jump</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              {item.latex && (
                <div className="py-1 overflow-x-auto text-xs text-cyan-200">
                  <InlineMath math={item.latex} />
                </div>
              )}

              {item.detail && (
                <p className="text-[11px] text-white/60 leading-relaxed font-sans">{item.detail}</p>
              )}

              <span className="text-[10px] text-white/35 font-mono">{item.moduleLabel}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
