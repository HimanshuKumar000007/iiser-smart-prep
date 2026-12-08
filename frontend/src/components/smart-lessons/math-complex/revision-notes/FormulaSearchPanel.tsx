import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { RevisionModuleData } from './types';
import { ROOT_DECISION_TREE, GEOMETRY_MASTER_ROWS } from './data/masterRevisionData';
import { InlineMath } from '../MathView';

interface SearchResultItem {
  id: string;
  kind: 'Formula' | 'Definition' | 'Trap' | 'Shortcut' | 'Strategy' | 'Geometry';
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

    // Root Decision Tree items
    ROOT_DECISION_TREE.filter((n) => n.recommendation).forEach((node) => {
      items.push({
        id: node.id,
        kind: 'Strategy',
        title: node.recommendation!.technique,
        detail: `${node.detail} Example: ${node.recommendation!.example}`,
        latex: node.recommendation!.formulaLatex,
        moduleLabel: 'Root Decision Guide',
      });
    });

    // Geometry Transformations
    GEOMETRY_MASTER_ROWS.forEach((geom, idx) => {
      items.push({
        id: `geom-${idx}`,
        kind: 'Geometry',
        title: geom.meaning,
        detail: `${geom.transformation}. Modulus: ${geom.modulusImpact}. Argument: ${geom.argumentImpact}`,
        latex: geom.expression,
        moduleLabel: 'Complex Geometry Table',
      });
    });

    return items;
  }, [modules]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter((item) => {
        return (
          item.title.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          (item.latex && item.latex.toLowerCase().includes(q))
        );
      })
      .slice(0, 30);
  }, [query, index]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4 shadow-2xl">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-cyan-300" />
          <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
            Complex Numbers, Quadratics &amp; Inequalities Search
          </h4>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. 'Argand', 'discriminant', 'Vieta', 'sign reversal', 'polar', 'modulus', 'conjugate'..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#050814] border border-white/15 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 font-mono"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-2.5 text-xs text-white/50 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {query && (
        <div className="text-[11px] font-mono text-white/50">
          Showing {results.length} match{results.length === 1 ? '' : 'es'} for "{query}"
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {results.map((r) => {
            const isBookmarked = r.kind === 'Formula' && !!formulaBookmarks[r.id];
            return (
              <div
                key={r.id}
                className="p-3 rounded-xl bg-[#050814] border border-white/10 hover:border-cyan-400/40 transition flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                        r.kind === 'Formula'
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/25'
                          : r.kind === 'Definition'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                          : r.kind === 'Trap'
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/25'
                          : r.kind === 'Shortcut'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                          : 'bg-purple-500/15 text-purple-300 border border-purple-500/25'
                      }`}
                    >
                      {r.kind}
                    </span>
                    <span className="text-white/40 font-mono text-[10.5px]">{r.moduleLabel}</span>
                    {isBookmarked && (
                      <span className="flex items-center gap-0.5 text-amber-400 text-[10px] font-mono">
                        <Bookmark className="w-3 h-3 fill-amber-400" /> Saved
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-white">{r.title}</div>
                  {r.latex && (
                    <div className="p-1.5 rounded bg-[#090D22] border border-white/5 overflow-x-auto text-[11px]">
                      <InlineMath math={r.latex} />
                    </div>
                  )}
                  <p className="text-white/70 text-[11.5px] line-clamp-2 leading-relaxed">
                    {r.detail}
                  </p>
                </div>

                {r.moduleIdx !== undefined && (
                  <button
                    onClick={() => onJumpToModule(r.moduleIdx!)}
                    className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-white/70 hover:text-cyan-200 border border-white/10 flex items-center gap-1 font-mono text-[10.5px] shrink-0 cursor-pointer"
                  >
                    Jump <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {query && results.length === 0 && (
        <div className="p-8 text-center text-xs font-mono text-white/50">
          No matching formulas, definitions, traps, or strategies found. Try keywords like 'discriminant', 'Vieta', 'Argand', 'modulus', 'polar', or 'inequality'.
        </div>
      )}
    </div>
  );
};
