import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark, Copy, Check } from 'lucide-react';
import { RevisionModuleData } from './types';
import { InlineMath, FormattedMathText } from '../MathView';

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
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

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
          latex: t.latex,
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

    return items;
  }, [modules]);

  const filtered = useMemo(() => {
    if (!query.trim()) return index.slice(0, 40);
    const q = query.toLowerCase();
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        (item.latex && item.latex.toLowerCase().includes(q)) ||
        item.moduleLabel.toLowerCase().includes(q)
    );
  }, [index, query]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-3xl rounded-2xl bg-[#090D22] border border-cyan-500/40 shadow-2xl overflow-hidden mt-6 sm:mt-12 space-y-0">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-[#0c122e]">
          <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order, degree, integrating factor, Bernoulli, homogeneous, cooling, orthogonal (e.g. 'y = vx', 'mu', 'd(y/x)')..."
            className="flex-1 bg-transparent border-0 text-white placeholder-white/40 focus:outline-none text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-white/40 hover:text-white text-xs cursor-pointer px-1.5 py-0.5 rounded bg-white/5"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Filter Counts */}
        <div className="px-4 py-2 border-b border-white/5 bg-black/40 flex items-center justify-between text-[11px] font-mono text-white/40">
          <span>{filtered.length} matches found</span>
          <span>Press ESC or click X to close</span>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-white/40 font-mono">
              No matching differential equation relation found for &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((item) => {
              const isBookmarked = formulaBookmarks[item.id];
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase shrink-0 ${
                          item.kind === 'Formula'
                            ? 'bg-rose-500/20 text-rose-300'
                            : item.kind === 'Trap'
                            ? 'bg-amber-500/20 text-amber-300'
                            : item.kind === 'Shortcut'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-sky-500/20 text-sky-300'
                        }`}
                      >
                        {item.kind}
                      </span>
                      <span className="text-xs font-bold text-white font-heading truncate">
                        <FormattedMathText text={item.title} />
                      </span>
                      {isBookmarked && (
                        <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400 flex-shrink-0" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.latex && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.latex!)}
                          className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer transition font-mono"
                          title="Copy LaTeX"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedId === item.id ? 'Copied' : 'LaTeX'}</span>
                        </button>
                      )}

                      {item.moduleIdx !== undefined && (
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToModule(item.moduleIdx!);
                            onClose();
                          }}
                          className="px-2 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-[10px] text-cyan-200 flex items-center gap-1 cursor-pointer transition font-mono"
                        >
                          <span>{item.moduleLabel.split(':')[0]}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {item.latex && (
                    <div className="p-2 rounded-lg bg-black/50 border border-white/5 text-center font-mono text-xs overflow-x-auto text-amber-300">
                      <InlineMath math={item.latex} />
                    </div>
                  )}

                  <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                    <FormattedMathText text={item.detail} />
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
