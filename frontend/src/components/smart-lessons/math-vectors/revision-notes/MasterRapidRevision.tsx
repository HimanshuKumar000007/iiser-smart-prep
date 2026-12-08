import React, { useState } from 'react';
import { CheckCircle2, Flame, AlertTriangle, Bookmark, Copy, Check, GitFork, ArrowRight, Zap } from 'lucide-react';
import {
  VECTOR_FUNDAMENTALS_SHEET,
  ADDITION_SCALAR_VAULT,
  SECTION_FORMULA_SHEET,
  DOT_PRODUCT_VAULT,
  CROSS_PRODUCT_VAULT,
  PROJECTION_VAULT,
  DOT_VS_CROSS_MASTER_TABLE,
  VECTOR_DECISION_TREE,
  HIGH_PRIORITY_TRAPS,
  FINAL_RAPID_RECALL,
} from './data/masterRevisionData';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'fundamentals'
  | 'addition'
  | 'section'
  | 'dot'
  | 'cross'
  | 'projections'
  | 'matrix'
  | 'decision'
  | 'traps'
  | 'recall';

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

  const filteredTraps = HIGH_PRIORITY_TRAPS.filter(
    (t) =>
      t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
      t.correction.toLowerCase().includes(trapQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Section Jump Pills */}
      <div className="p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold block">
              Master Rapid Revision Section · 10–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Consolidated Vector Master Tables, Formula Vaults &amp; 32 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Sections' },
            { id: 'fundamentals', label: 'A. Fundamentals' },
            { id: 'addition', label: 'B. Addition & Scalar' },
            { id: 'section', label: 'C. Section Formula' },
            { id: 'dot', label: 'D. Dot Product' },
            { id: 'cross', label: 'E. Cross Product' },
            { id: 'projections', label: 'F. Projections' },
            { id: 'matrix', label: 'G. Dot vs Cross Matrix' },
            { id: 'decision', label: 'H. Decision Tree' },
            { id: 'traps', label: 'I. 32 Conceptual Traps' },
            { id: 'recall', label: 'J. Final Rapid Recall' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id as RapidSectionTab)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition cursor-pointer ${
                section === tab.id
                  ? 'bg-cyan-500 text-black font-bold shadow-md'
                  : 'bg-white/5 border border-white/5 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION A: VECTOR FUNDAMENTALS CHEAT SHEET */}
      {(section === 'all' || section === 'fundamentals') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                Section A · Core Foundations
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Vector Fundamentals Cheat Sheet
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">10 Essential Formulas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {VECTOR_FUNDAMENTALS_SHEET.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-cyan-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
                {f.condition && (
                  <div className="text-[10px] font-mono text-cyan-300/80 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                    Valid: <FormattedMathText text={f.condition} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION B: ADDITION & SCALAR MULTIPLICATION VAULT */}
      {(section === 'all' || section === 'addition') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                Section B · Operations &amp; Laws
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Vector Addition &amp; Scalar Multiplication Formula Vault
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">8 Core Identities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ADDITION_SCALAR_VAULT.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-cyan-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION C: SECTION FORMULA CHEAT SHEET */}
      {(section === 'all' || section === 'section') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                Section C · Division of Line Segments
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Section Formula &amp; Centroid Cheat Sheet
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">6 Core Formulas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_FORMULA_SHEET.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-amber-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION D: DOT PRODUCT FORMULA VAULT */}
      {(section === 'all' || section === 'dot') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                Section D · Scalar Product
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Dot Product Formula Vault &amp; Identities
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">10 Core Formulas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DOT_PRODUCT_VAULT.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-cyan-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION E: CROSS PRODUCT FORMULA VAULT */}
      {(section === 'all' || section === 'cross') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-pink-400 font-bold block">
                Section E · Vector Product
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Cross Product Formula Vault &amp; Areas
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">10 Core Formulas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CROSS_PRODUCT_VAULT.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-pink-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION F: PROJECTION FORMULA VAULT */}
      {(section === 'all' || section === 'projections') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                Section F · Orthogonal Decomposition
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Projection Formula Vault &amp; Components
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">6 Core Formulas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PROJECTION_VAULT.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#060916] border border-white/5 hover:border-cyan-500/30 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/35 hover:text-amber-400 transition"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && (
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">{f.meaning}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: DOT VS CROSS PRODUCT MASTER TABLE */}
      {(section === 'all' || section === 'matrix') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                Section G · Master Comparative Matrix
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Dot Product versus Cross Product Master Table
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">10 Comparative Aspects</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-white/5 text-white/90 border-b border-white/10">
                  <th className="p-3 font-bold">Property / Aspect</th>
                  <th className="p-3 font-bold text-cyan-400">Dot Product (a · b)</th>
                  <th className="p-3 font-bold text-pink-400">Cross Product (a × b)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {DOT_VS_CROSS_MASTER_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-3 font-bold text-white/90">{row.property}</td>
                    <td className="p-3 text-cyan-300">{row.dotProduct}</td>
                    <td className="p-3 text-pink-300">{row.crossProduct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION H: VECTOR FORMULA DECISION TREE */}
      {(section === 'all' || section === 'decision') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                Section H · Problem-Solving Decision Tree
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Instant Vector Formula Selection Guide
              </h4>
            </div>
            <span className="text-xs font-mono text-white/40">10 Decision Branches</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {VECTOR_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-4 rounded-xl bg-[#060916] border border-white/5 hover:border-amber-500/30 transition space-y-2"
              >
                <div className="flex items-start gap-2">
                  <GitFork className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-xs font-bold text-white font-mono">{node.question}</span>
                </div>
                <p className="text-[11px] text-white/50 font-sans pl-6">{node.detail}</p>
                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1.5 ml-6">
                    <span className="text-[10px] font-mono font-bold text-amber-300 uppercase block">
                      Recommended: {node.recommendation.technique}
                    </span>
                    <div className="overflow-x-auto text-xs text-white">
                      <InlineMath math={node.recommendation.formulaLatex} />
                    </div>
                    <p className="text-[10px] text-white/60 font-sans">
                      {node.recommendation.example}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION I: HIGH-PRIORITY CONCEPTUAL TRAPS (≥ 30 TRAPS) */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-rose-400 font-bold block">
                Section I · High-Priority Traps &amp; Counterexamples
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                32 High-Yield Conceptual Vector Traps
              </h4>
            </div>
            <div className="relative">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. projection, dot, zero)..."
                className="bg-[#050814] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/35 font-mono outline-none focus:border-rose-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredTraps.map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2 text-xs"
              >
                <div className="flex items-start gap-2 text-rose-300 font-mono font-bold">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{t.trap}</span>
                </div>
                {t.whyWrong && (
                  <p className="text-white/60 text-[11px] font-sans pl-6 leading-relaxed">
                    <strong>Why it fails:</strong> {t.whyWrong}
                  </p>
                )}
                <div className="p-2 rounded-lg bg-black/40 border border-white/5 text-emerald-300 font-mono text-[11px] ml-6">
                  <strong>Correction:</strong> {t.correction}
                  {t.latex && (
                    <div className="pt-1">
                      <InlineMath math={t.latex} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION J: FINAL RAPID RECALL */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-gradient-to-br from-[#090D22] to-[#0D1535] border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">
                Section J · Final Pre-Exam Checklist
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Final Rapid Recall Checklist (22 Crucial Takeaways)
              </h4>
            </div>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-white/80">
            {FINAL_RAPID_RECALL.map((bullet, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span className="leading-relaxed">
                  <FormattedMathText text={bullet} />
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
