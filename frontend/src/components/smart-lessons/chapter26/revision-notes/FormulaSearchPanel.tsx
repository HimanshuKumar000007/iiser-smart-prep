import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark, Copy, Check } from 'lucide-react';
import { RevisionModuleData } from './types';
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

  const results = useMemo(() => {
    if (!query.trim()) return index.slice(0, 18);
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
      <div className="w-full max-w-3xl rounded-2xl bg-[#090D22] border border-cyan-500/30 shadow-2xl overflow-hidden my-auto space-y-4 p-4 sm:p-6">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all formulas, definitions, traps, shortcuts... (e.g. 'Rydberg', 'closest approach', 'Balmer', 'Larmor')"
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-white/40 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-white/40 hover:text-white text-xs cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center text-xs text-white/50 font-mono">
          <span>
            {results.length} item{results.length !== 1 ? 's' : ''} found
          </span>
          <span className="hidden sm:inline">Press Esc or click × to close</span>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto space-y-2.5 pr-1">
          {results.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-400 font-mono">
              No matching atomic physics terms found for &quot;{query}&quot;. Try searching for &quot;radius&quot;, &quot;energy&quot;, &quot;spectral&quot;, or &quot;de Broglie&quot;.
            </div>
          ) : (
            results.map((item) => {
              const isBkm = item.kind === 'Formula' && !!formulaBookmarks[item.id];
              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.04] transition space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                          item.kind === 'Formula'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : item.kind === 'Definition'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : item.kind === 'Trap'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {item.kind}
                      </span>
                      <span className="text-xs font-bold text-white font-heading">
                        {item.title}
                      </span>
                      {isBkm && (
                        <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400 flex-shrink-0" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.latex && (
                        <button
                          onClick={() => handleCopy(item.id, item.latex || '')}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition cursor-pointer"
                          title="Copy LaTeX"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                      {item.moduleIdx !== undefined && (
                        <button
                          onClick={() => {
                            onJumpToModule(item.moduleIdx!);
                            onClose();
                          }}
                          className="p-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition cursor-pointer flex items-center gap-0.5 text-[10px] font-mono px-2"
                        >
                          <span>Go to</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {item.latex && (
                    <div className="p-2 rounded bg-black/40 border border-white/5 text-center font-mono text-xs text-amber-300 overflow-x-auto">
                      <InlineMath math={item.latex} />
                    </div>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {item.detail}
                  </p>

                  <div className="text-[10px] text-white/40 font-mono">
                    {item.moduleLabel}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
