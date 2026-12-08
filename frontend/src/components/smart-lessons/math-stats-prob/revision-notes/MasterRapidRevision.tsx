import React, { useState } from 'react';
import {
  Flame,
  AlertTriangle,
  Bookmark,
  Copy,
  Check,
  Sparkles,
  GitFork,
  CheckCircle2,
  ListCheck,
  Sliders,
} from 'lucide-react';
import {
  DISPERSION_TRANSFORM_MATRIX,
  EVENT_LANGUAGE_MATRIX,
  STATS_PROB_DECISION_TREE,
  CONCEPT_TRAPS_MASTER,
  RAPID_RECALL_CHECKLIST,
  HIGH_YIELD_IAT_PATTERNS,
} from './data/masterRevisionData';
import { InlineMath } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'transform-matrix'
  | 'event-language'
  | 'decision-tree'
  | 'traps'
  | 'recall'
  | 'high-yield';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = ({
  formulaBookmarks,
  onToggleFormulaBookmark,
}) => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [trapQuery, setTrapQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const filteredTraps = CONCEPT_TRAPS_MASTER.filter(
    (t) =>
      t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
      t.correction.toLowerCase().includes(trapQuery.toLowerCase()) ||
      (t.whyWrong && t.whyWrong.toLowerCase().includes(trapQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header & Section Filter Tabs */}
      <div className="p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold block">
              Master Rapid Revision Section · 10–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Statistics, Probability &amp; LPP Vault: Scaling Matrix, Bayes &amp; 32 IAT Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'transform-matrix', label: 'C. Origin & Scale Matrix' },
            { id: 'event-language', label: 'D. Event Translation Table' },
            { id: 'decision-tree', label: 'E. Method Decision Engine' },
            { id: 'traps', label: 'F. 32 Concept Traps' },
            { id: 'recall', label: 'G. 28-Point Exam Checklist' },
            { id: 'high-yield', label: 'H. IISER IAT & LPP Archetypes' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id as RapidSectionTab)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition cursor-pointer ${
                section === tab.id
                  ? 'bg-amber-500 text-black font-bold shadow-md'
                  : 'bg-white/5 border border-white/5 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION C: TRANSFORMATION OF ORIGIN & SCALE MATRIX */}
      {(section === 'all' || section === 'transform-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Section C: Transformation of Origin &amp; Scale Matrix (<InlineMath math="y_i = ax_i + b" />)
            </h4>
            <span className="text-[11px] font-mono text-white/40">Affine Scaling Laws</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-amber-300 font-heading">
                  <th className="py-2.5 pr-3">Statistic</th>
                  <th className="py-2.5 px-3">Transformed Law</th>
                  <th className="py-2.5 px-3">Origin Shift (+b)</th>
                  <th className="py-2.5 px-3">Scale Factor (×a)</th>
                  <th className="py-2.5 pl-3">Exam Pitfall</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {DISPERSION_TRANSFORM_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-semibold text-white font-heading">
                      {row.measure}{' '}
                      <span className="text-cyan-300 font-mono text-[11px]">
                        (<InlineMath math={row.symbol} />)
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono text-cyan-200 whitespace-nowrap">
                      <InlineMath math={row.transformedFormula} />
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                          row.shiftEffectPlusB.startsWith('Invariant')
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {row.shiftEffectPlusB}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-300 font-mono text-[11px]">
                      {row.scaleEffectTimesA}
                    </td>
                    <td className="py-3 pl-3 text-rose-300 text-[11px]">{row.examPitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: PROBABILITY EVENT-LANGUAGE TRANSLATION TABLE */}
      {(section === 'all' || section === 'event-language') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section D: Probability Event-Language Translation Table
            </h4>
            <span className="text-[11px] font-mono text-white/40">English → Set Algebra → Formula</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Verbal Phrase</th>
                  <th className="py-2.5 px-3">Set Notation</th>
                  <th className="py-2.5 px-3">Exact Probability Formula</th>
                  <th className="py-2.5 px-3">Venn Region</th>
                  <th className="py-2.5 pl-3">Quick Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {EVENT_LANGUAGE_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-semibold text-white font-heading">
                      {row.verbalPhrase}
                    </td>
                    <td className="py-3 px-3 font-mono text-amber-300 whitespace-nowrap">
                      <InlineMath math={row.setNotation} />
                    </td>
                    <td className="py-3 px-3 font-mono text-cyan-200 whitespace-nowrap">
                      <InlineMath math={row.probabilityFormula} />
                    </td>
                    <td className="py-3 px-3 text-slate-300">{row.vennMeaning}</td>
                    <td className="py-3 pl-3 text-emerald-300 text-[11px]">{row.canonicalNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION E: METHOD DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section E: 9-Node Statistics, Probability &amp; LPP Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">Instant Method Classifier</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {STATS_PROB_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="font-semibold text-white font-heading flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                    <span>{node.question}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{node.detail}</p>
                </div>

                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/25 space-y-1.5 font-mono">
                    <div className="text-amber-300 font-bold font-heading text-[11px]">
                      Use: {node.recommendation.technique}
                    </div>
                    <div className="text-cyan-200 text-center overflow-x-auto">
                      <InlineMath math={node.recommendation.formulaLatex} />
                    </div>
                    <div className="text-[10px] text-slate-400 font-sans">
                      {node.recommendation.example}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION F: 32 CONCEPT TRAPS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section F: {CONCEPT_TRAPS_MASTER.length} IISER IAT Conceptual Traps &amp; Pitfalls
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Every high-frequency calculation and logic trap across Statistics, Probability &amp; Linear Programming.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. 'a^2', 'Bayes', 'disjoint', 'LPP')..."
                className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-white/40 text-xs focus:outline-none focus:border-rose-400"
              />
              {trapQuery && (
                <button
                  type="button"
                  onClick={() => setTrapQuery('')}
                  className="text-white/40 hover:text-white text-xs cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {filteredTraps.map((tr) => (
              <div
                key={tr.id}
                className="p-3.5 rounded-xl bg-black/40 border border-rose-500/20 text-xs space-y-1.5 hover:border-rose-500/40 transition"
              >
                <div className="text-rose-300 font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 flex-shrink-0" />
                  <span>Trap: {tr.trap}</span>
                </div>

                {tr.whyWrong && (
                  <div className="text-slate-400 pl-4">
                    <span className="text-rose-400/80 font-medium font-sans">Why it fails: </span>
                    {tr.whyWrong}
                  </div>
                )}

                <div className="text-emerald-300 pl-4">
                  <span className="text-emerald-400 font-medium font-sans">Correction: </span>
                  {tr.correction}
                </div>

                {tr.latex && (
                  <div className="pl-4 font-mono text-cyan-300 pt-0.5 overflow-x-auto">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: RAPID RECALL CHECKLIST */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <ListCheck className="w-4 h-4 text-amber-400" />
              Section G: {RAPID_RECALL_CHECKLIST.length}-Point Pre-Exam Rapid Recall Checklist
            </h4>
            <span className="text-[11px] font-mono text-white/40">Mental Verification</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
            {RAPID_RECALL_CHECKLIST.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-black/30 border border-white/5 hover:border-white/10 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION H: HIGH-YIELD IAT QUESTION ARCHETYPES & LPP BRIDGE */}
      {(section === 'all' || section === 'high-yield') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-400" />
              Section H: High-Yield IISER IAT Archetypes &amp; LPP Corner-Point Bridge
            </h4>
            <span className="text-[11px] font-mono text-white/40">Exam Problem Blueprints</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {HIGH_YIELD_IAT_PATTERNS.map((p, idx) => {
              const archId = `hy-arch-${idx}`;
              const isBkm = !!formulaBookmarks[archId];
              return (
                <div
                  key={archId}
                  className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs font-mono"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-white font-heading">{p.title}</div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(archId, p.formula)}
                        className="px-1.5 py-0.5 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
                        title="Copy LaTeX"
                      >
                        {copiedId === archId ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFormulaBookmark(archId)}
                        className="p-0.5 text-white/40 hover:text-amber-400 cursor-pointer"
                        title="Bookmark archetype formula"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${isBkm ? 'fill-amber-400 text-amber-400' : ''}`}
                        />
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-300 font-sans">{p.description}</p>
                  <div className="p-2 rounded bg-black/50 border border-cyan-500/20 text-center text-cyan-300 overflow-x-auto">
                    <InlineMath math={p.formula} />
                  </div>
                  <div className="text-[11px] text-amber-300 font-medium font-sans">
                    Fast Strategy: {p.technique}
                  </div>
                  <div className="text-[10px] text-white/40">Exam Frequency: {p.frequency}</div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
