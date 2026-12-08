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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
      <div className="w-full max-w-2xl bg-[#090D22] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-[#0c1228]">
          <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, definitions, traps (e.g. slope, ellipse, latus rectum, distance)..."
            className="w-full bg-transparent text-white text-sm outline-none placeholder-white/40 font-mono"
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
            className="px-2.5 py-1 text-xs rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Results Count & Badges */}
        <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between text-[11px] font-mono text-white/40 bg-black/20">
          <span>{filtered.length} entries matching</span>
          <span>Press Esc to close</span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-white/40 text-xs">
              No matching mathematical formulas or definitions found.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.04] transition space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                        item.kind === 'Formula'
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : item.kind === 'Trap'
                          ? 'bg-rose-500/20 text-rose-300'
                          : item.kind === 'Shortcut'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {item.kind}
                    </span>
                    <span className="text-xs font-bold text-white font-heading">
                      {item.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.latex && (
                      <button
                        onClick={() => handleCopy(item.id, item.latex!)}
                        className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10 transition cursor-pointer"
                        title="Copy LaTeX formula"
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    {item.moduleIdx !== undefined && (
                      <button
                        onClick={() => {
                          onJumpToModule(item.moduleIdx!);
                          onClose();
                        }}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 flex items-center gap-1 cursor-pointer"
                      >
                        <span>{item.moduleLabel}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {item.latex && (
                  <div className="p-2 rounded bg-black/40 border border-white/5 overflow-x-auto text-xs text-center font-mono">
                    <InlineMath math={item.latex} />
                  </div>
                )}

                {item.detail && (
                  <p className="text-[11px] text-slate-300 leading-relaxed">{item.detail}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
