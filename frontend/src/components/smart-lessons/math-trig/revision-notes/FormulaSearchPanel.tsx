import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { RevisionModuleData } from './types';
import {
  MASTER_IDENTITY_VAULT,
  INVERSE_IDENTITY_VAULT,
  GRAPH_PROPERTIES_TABLE,
  INVERSE_TRIG_TABLE,
} from './data/masterRevisionData';
import { InlineMath } from '../MathView';

interface SearchResultItem {
  id: string;
  kind: 'Formula' | 'Definition' | 'Trap' | 'Shortcut' | 'Graph' | 'Inverse';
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

    // Master Identity items
    MASTER_IDENTITY_VAULT.forEach((iv) => {
      items.push({
        id: iv.id,
        kind: 'Formula',
        title: iv.title,
        detail: iv.meaning || '',
        latex: iv.latex,
        moduleLabel: 'Master Identity Vault',
      });
    });

    // Graph Properties
    GRAPH_PROPERTIES_TABLE.forEach((gp, idx) => {
      items.push({
        id: `gp-${idx}`,
        kind: 'Graph',
        title: `Graph of ${gp.fn}`,
        detail: `Domain: ${gp.domain}, Range: ${gp.range}, Period: ${gp.period}, Zeros: ${gp.zeros}, Asymptotes: ${gp.asymptotes}`,
        latex: gp.fn,
        moduleLabel: 'Graph Properties Table',
      });
    });

    // Inverse Trig Properties
    INVERSE_TRIG_TABLE.forEach((it, idx) => {
      items.push({
        id: `it-${idx}`,
        kind: 'Inverse',
        title: `Inverse: ${it.fn}`,
        detail: `Domain: ${it.domain}, Range: ${it.range}, Monotonicity: ${it.monotonicity}, Key Values: ${it.keyValues}`,
        latex: it.fn,
        moduleLabel: 'Inverse Trig Master Table',
      });
    });

    return items;
  }, [modules]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        (item.latex && item.latex.toLowerCase().includes(q))
    );
  }, [query, index]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/15 shadow-2xl space-y-3">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 flex-1">
          <Search className="w-4 h-4 text-amber-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, definitions, traps, identities, inverse functions..."
            className="w-full bg-transparent border-0 outline-none text-xs sm:text-sm text-white placeholder-white/40 font-mono"
            autoFocus
          />
        </div>
        <button
          onClick={onClose}
          className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/5 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-white/50 px-1">
        <span>
          {query.trim()
            ? `Found ${results.length} matches for "${query}"`
            : `Type any keyword (e.g., "Pythagorean", "ASTC", "tan⁻¹", "auxiliary", "phase shift")`}
        </span>
        <span className="text-white/40">ESC or click X to close</span>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {results.map((res) => {
          const isSaved = formulaBookmarks[res.id];
          return (
            <div
              key={res.id}
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition flex items-start justify-between gap-3 group"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    {res.kind}
                  </span>
                  <span className="text-xs font-bold text-white truncate font-mono">
                    {res.title}
                  </span>
                </div>

                {res.latex && (
                  <div className="py-0.5 text-xs">
                    <InlineMath math={res.latex} />
                  </div>
                )}

                {res.detail && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans line-clamp-2">
                    {res.detail}
                  </p>
                )}

                <span className="text-[10px] font-mono text-white/40 block">
                  {res.moduleLabel}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0 pt-1">
                {isSaved && <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                {res.moduleIdx !== undefined && (
                  <button
                    onClick={() => {
                      onJumpToModule(res.moduleIdx!);
                      onClose();
                    }}
                    className="px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-mono hover:bg-amber-500 hover:text-black transition flex items-center gap-1 cursor-pointer"
                  >
                    <span>Jump</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
