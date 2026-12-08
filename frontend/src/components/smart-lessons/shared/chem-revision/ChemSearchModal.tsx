import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, Bookmark } from 'lucide-react';
import { ChemTopicData, ConceptTrapItem } from './types';
import { InlineMath, FormattedMathText, useSafeIsLight } from './ChemMathView';

interface SearchResultItem {
  id: string;
  kind: 'Formula' | 'Definition' | 'Trap' | 'Shortcut';
  title: string;
  detail: string;
  latex?: string;
  topicIdx?: number;
  moduleId?: string;
  locationLabel: string;
}

interface ChemSearchModalProps {
  topics: ChemTopicData[];
  chapterTraps: ConceptTrapItem[];
  formulaBookmarks: Record<string, boolean>;
  onJump: (topicIdx: number, moduleId?: string) => void;
  onClose: () => void;
}

export const ChemSearchModal: React.FC<ChemSearchModalProps> = ({
  topics,
  chapterTraps,
  formulaBookmarks,
  onJump,
  onClose,
}) => {
  const isLight = useSafeIsLight();
  const [query, setQuery] = useState('');

  const index = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    topics.forEach((topic, tIdx) => {
      topic.modules.forEach((mod) => {
        const loc = `T${topic.number} · Mod ${mod.code}: ${mod.shortTitle}`;
        mod.formulas?.forEach((f) => {
          items.push({
            id: f.id,
            kind: 'Formula',
            title: f.title,
            detail: [f.condition, f.meaning, f.commonMistake].filter(Boolean).join(' '),
            latex: f.latex,
            topicIdx: tIdx,
            moduleId: mod.id,
            locationLabel: loc,
          });
        });
        mod.definitions?.forEach((d, dIdx) => {
          items.push({
            id: `${mod.id}-def-${dIdx}`,
            kind: 'Definition',
            title: d.term,
            detail: d.definition,
            latex: d.symbol,
            topicIdx: tIdx,
            moduleId: mod.id,
            locationLabel: loc,
          });
        });
        mod.shortcuts?.forEach((s) => {
          items.push({
            id: s.id,
            kind: 'Shortcut',
            title: s.title,
            detail: s.technique,
            latex: s.latex,
            topicIdx: tIdx,
            moduleId: mod.id,
            locationLabel: loc,
          });
        });
        mod.traps?.forEach((t) => {
          items.push({
            id: `${mod.id}-${t.id}`,
            kind: 'Trap',
            title: t.trap,
            detail: t.correction,
            latex: t.latex,
            topicIdx: tIdx,
            moduleId: mod.id,
            locationLabel: loc,
          });
        });
      });
    });

    chapterTraps.forEach((t) => {
      items.push({
        id: `chap-${t.id}`,
        kind: 'Trap',
        title: t.trap,
        detail: t.correction,
        latex: t.latex,
        locationLabel: 'Chapter Master Traps',
      });
    });

    return items;
  }, [topics, chapterTraps]);

  const results = useMemo(() => {
    if (!query.trim()) return index.slice(0, 20);
    const q = query.toLowerCase();
    return index.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.detail.toLowerCase().includes(q) ||
        (i.latex && i.latex.toLowerCase().includes(q)) ||
        i.locationLabel.toLowerCase().includes(q)
    );
  }, [index, query]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-2 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-3xl rounded-2xl border shadow-2xl my-auto p-3 sm:p-6 space-y-3 ${
          isLight
            ? 'bg-white border-slate-300 text-slate-900'
            : 'bg-[#090D22] border-cyan-500/30 text-white'
        }`}
      >
        <div
          className={`flex items-center gap-2.5 pb-2.5 border-b ${
            isLight ? 'border-slate-200' : 'border-white/10'
          }`}
        >
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, laws, definitions, traps..."
            autoFocus
            className="w-full min-h-[38px] bg-transparent text-[15px] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-between text-xs font-mono opacity-70">
          <span>{results.length} match{results.length !== 1 ? 'es' : ''}</span>
          <span>Esc to close</span>
        </div>

        <div className="max-h-[65vh] overflow-y-auto space-y-2 pr-0.5">
          {results.map((item) => (
            <div
              key={item.id}
              className={`p-2.5 sm:p-3 rounded-xl border space-y-1.5 text-sm ${
                isLight
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-[#050814] border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] px-2 py-0.5 rounded font-mono font-bold uppercase bg-amber-500/15 text-amber-400 shrink-0">
                    {item.kind}
                  </span>
                  <span className="font-bold truncate text-[15px]">
                    <FormattedMathText text={item.title} />
                  </span>
                  {item.kind === 'Formula' && formulaBookmarks[item.id] && (
                    <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                  )}
                </div>
                {item.topicIdx !== undefined && (
                  <button
                    type="button"
                    onClick={() => {
                      onJump(item.topicIdx!, item.moduleId);
                      onClose();
                    }}
                    className="min-h-[32px] px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-400 font-mono text-xs flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    Jump <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {item.latex && (
                <div className="py-1 text-center overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
              )}

              <p className="opacity-85 line-clamp-2 text-[14px] leading-relaxed">
                <FormattedMathText text={item.detail} />
              </p>
              <div className="text-[11.5px] font-mono opacity-60">{item.locationLabel}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
