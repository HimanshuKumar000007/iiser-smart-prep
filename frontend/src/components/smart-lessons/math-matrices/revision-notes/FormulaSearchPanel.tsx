import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { RevisionModuleData } from './types';
import {
  SECTION_A_FUNDAMENTALS,
  SECTION_B_ALGEBRA,
  SECTION_E_MINORS_COFACTORS,
  SECTION_F_INVERSE,
  SECTION_G_APPLICATIONS,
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
    SECTION_A_FUNDAMENTALS.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Master Fundamentals',
      });
    });

    SECTION_B_ALGEBRA.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Algebra Vault',
      });
    });

    SECTION_E_MINORS_COFACTORS.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Minors & Adjoint Vault',
      });
    });

    SECTION_F_INVERSE.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Inverse Vault',
      });
    });

    SECTION_G_APPLICATIONS.forEach((f) => {
      items.push({
        id: `master-${f.id}`,
        kind: 'Formula',
        title: f.title,
        detail: [f.condition, f.meaning].filter(Boolean).join(' '),
        latex: f.latex,
        moduleLabel: 'Applications Vault',
      });
    });

    return items;
  }, [modules]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // If empty query, show bookmarked items first, or first 12 items
      const bookmarked = index.filter((it) => !!formulaBookmarks[it.id]);
      return bookmarked.length > 0 ? bookmarked : index.slice(0, 10);
    }
    return index
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.detail.toLowerCase().includes(q) ||
          it.kind.toLowerCase().includes(q) ||
          (it.latex && it.latex.toLowerCase().includes(q))
      )
      .slice(0, 25);
  }, [index, query, formulaBookmarks]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#090D22] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="p-3 sm:p-4 border-b border-white/10 flex items-center gap-3 bg-[#060916]">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, properties, cofactors, adjoints, Cramer's rule... (e.g., 'det(kA)', 'skew', 'inverse')"
            className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none font-sans"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-white/40 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/70 hover:text-white cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 sm:p-4 overflow-y-auto space-y-2.5 flex-1 divide-y divide-white/5">
          {results.length === 0 ? (
            <div className="text-center py-8 text-white/40 font-mono text-xs">
              No matching matrix formulas, properties, or definitions found for "{query}".
            </div>
          ) : (
            results.map((item) => {
              const isMarked = !!formulaBookmarks[item.id];
              return (
                <div
                  key={item.id}
                  className="pt-2.5 first:pt-0 flex flex-col gap-1.5 group hover:bg-white/[0.02] p-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          item.kind === 'Formula'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : item.kind === 'Trap'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : item.kind === 'Shortcut'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {item.kind}
                      </span>
                      <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-white/40">{item.moduleLabel}</span>
                      {isMarked && <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400" />}
                      {item.moduleIdx !== undefined && (
                        <button
                          onClick={() => {
                            onJumpToModule(item.moduleIdx!);
                            onClose();
                          }}
                          className="px-2 py-0.5 rounded bg-white/5 hover:bg-amber-500 hover:text-black border border-white/10 text-[10px] font-mono text-white/70 flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <span>Jump</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {item.latex && (
                    <div className="text-xs text-amber-200/90 font-mono overflow-x-auto py-1">
                      <InlineMath math={item.latex} />
                    </div>
                  )}

                  {item.detail && (
                    <p className="text-[11.5px] text-white/60 leading-relaxed font-sans line-clamp-2">
                      {item.detail}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Quick Tips */}
        <div className="p-3 bg-[#060916] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/40">
          <span>Search index includes all 15 modules &amp; master revision vaults</span>
          <span>Press ESC or click Jump</span>
        </div>
      </div>
    </div>
  );
};
