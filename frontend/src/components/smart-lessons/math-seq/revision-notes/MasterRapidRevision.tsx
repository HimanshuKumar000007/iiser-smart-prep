import React, { useState } from 'react';
import {
  Flame,
  AlertTriangle,
  Bookmark,
  Copy,
  Check,
  Zap,
  Sparkles,
  GitFork,
  CheckCircle2,
  ListCheck,
} from 'lucide-react';
import {
  PROGRESSION_COMPARISON_MATRIX,
  SPECIAL_SERIES_FORMULA_VAULT,
  SERIES_DECISION_TREE,
  CONCEPT_TRAPS_MASTER,
  RAPID_RECALL_CHECKLIST,
  HIGH_YIELD_IAT_PATTERNS,
} from './data/masterRevisionData';
import { InlineMath, BlockMath } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'progression-comparison'
  | 'special-series'
  | 'means-inequality'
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
              Sequences &amp; Series Vault: Progression Matrix, AM–GM &amp; 36 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'progression-comparison', label: 'C. Progression Matrix' },
            { id: 'special-series', label: 'D. Special Series Vault' },
            { id: 'means-inequality', label: 'E. Means & AM–GM' },
            { id: 'decision-tree', label: 'F. Decision Engine' },
            { id: 'traps', label: 'G. 36 Concept Traps' },
            { id: 'recall', label: 'H. 28-Point Exam Checklist' },
            { id: 'high-yield', label: 'I. IISER IAT High-Yield' },
          ].map((tab) => (
            <button
              key={tab.id}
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

      {/* SECTION C: PROGRESSION COMPARISON MATRIX */}
      {(section === 'all' || section === 'progression-comparison') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              Section C: Master Progression Matrix (A.P., G.P., H.P., A.G.P.)
            </h4>
            <span className="text-[11px] font-mono text-white/40">9 Key Dimensions</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Aspect</th>
                  <th className="py-2.5 px-3">Arithmetic (A.P.)</th>
                  <th className="py-2.5 px-3">Geometric (G.P.)</th>
                  <th className="py-2.5 px-3">Harmonic (H.P.)</th>
                  <th className="py-2.5 pl-3">Arithmetico-Geometric (A.G.P.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {PROGRESSION_COMPARISON_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-semibold text-white font-heading">{row.aspect}</td>
                    <td className="py-3 px-3 text-cyan-200">
                      <InlineMath math={row.apDetails} />
                    </td>
                    <td className="py-3 px-3 text-emerald-300">
                      <InlineMath math={row.gpDetails} />
                    </td>
                    <td className="py-3 px-3 text-amber-300">
                      <InlineMath math={row.hpDetails} />
                    </td>
                    <td className="py-3 pl-3 text-rose-300">
                      <InlineMath math={row.agpDetails} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: SPECIAL SERIES VAULT */}
      {(section === 'all' || section === 'special-series') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section D: Special Series Formula Vault &amp; Nicomachus Gnomons
            </h4>
            <span className="text-[11px] font-mono text-white/40">11 High-Yield Series</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SPECIAL_SERIES_FORMULA_VAULT.map((sf, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 hover:border-cyan-500/30 transition text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white font-heading">{sf.seriesName}</span>
                  <button
                    onClick={() => handleCopy(`spec-${idx}`, sf.closedFormFormula)}
                    className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10 cursor-pointer transition font-mono text-[10px] flex items-center gap-1"
                    title="Copy formula"
                  >
                    {copiedId === `spec-${idx}` ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedId === `spec-${idx}` ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="p-2 rounded bg-black/50 border border-white/5 font-mono text-center text-cyan-300">
                  <InlineMath math={sf.sigmaNotation} />
                </div>

                <div className="p-2 rounded bg-black/70 border border-cyan-500/20 font-mono text-center text-amber-300 font-bold">
                  <InlineMath math={sf.closedFormFormula} />
                </div>

                <div className="text-[11px] text-slate-300 space-y-1 pt-1">
                  <div>
                    <span className="text-emerald-400 font-semibold font-sans">Geometric Idea: </span>
                    {sf.geometricProofIdea}
                  </div>
                  <div>
                    <span className="text-cyan-400 font-semibold font-sans">Exam Application: </span>
                    {sf.highYieldApplication}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION E: MEANS & AM-GM INEQUALITY */}
      {(section === 'all' || section === 'means-inequality') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Section E: Means Hierarchy, AM–GM–HM Chain &amp; Optimization
            </h4>
            <span className="text-[11px] font-mono text-white/40">A &ge; G &ge; H</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-2">
              <div className="font-bold text-emerald-300 font-heading">Two-Variable Hierarchy</div>
              <div className="p-2.5 rounded bg-black/60 text-center font-mono text-white">
                <BlockMath math="\frac{a+b}{2} \ge \sqrt{ab} \ge \frac{2ab}{a+b}" />
              </div>
              <p className="text-[11px] text-slate-300">
                Equality holds if and only if <InlineMath math="a = b" />. Also satisfies the identity{' '}
                <InlineMath math="G^2 = A \cdot H" />.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
              <div className="font-bold text-cyan-300 font-heading">Quadratic Roots from Means</div>
              <div className="p-2.5 rounded bg-black/60 text-center font-mono text-white">
                <BlockMath math="x^2 - 2Ax + G^2 = 0" />
              </div>
              <p className="text-[11px] text-slate-300">
                If A and G are the A.M. and G.M. of two positive numbers a and b, then{' '}
                <InlineMath math="a, b = A \pm \sqrt{A^2 - G^2}" />.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
              <div className="font-bold text-amber-300 font-heading">Optimal Splitting Rule</div>
              <div className="p-2.5 rounded bg-black/60 text-center font-mono text-white">
                <BlockMath math="\frac{a_1 x}{p_1} = \frac{a_2 y}{p_2} = \dots" />
              </div>
              <p className="text-[11px] text-slate-300">
                To maximize <InlineMath math="x^p y^q" /> given <InlineMath math="ax + by = C" />, split terms so each equal component achieves identical value.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* SECTION F: DECISION TREE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section F: 10-Node Progression Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">Step-by-Step Problem Classifier</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SERIES_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-semibold text-white font-heading flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {node.question}
                </div>
                <p className="text-[11px] text-slate-300">{node.detail}</p>

                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/25 space-y-1.5">
                    <div className="text-amber-300 font-bold font-heading">
                      Recommended: {node.recommendation.technique}
                    </div>
                    <div className="font-mono text-cyan-200 text-center">
                      <InlineMath math={node.recommendation.formulaLatex} />
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {node.recommendation.example}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: 36 CONCEPT TRAPS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section G: 36 IISER IAT Conceptual Traps &amp; Pitfalls
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                The most frequent mistakes made in competitive mathematics exams.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g., 'S_0', 'ratio', 'negative')..."
                className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-white/40 text-xs focus:outline-none focus:border-rose-400"
              />
              {trapQuery && (
                <button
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
                  <div className="pl-4 font-mono text-cyan-300 pt-0.5">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION H: RAPID RECALL CHECKLIST */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <ListCheck className="w-4 h-4 text-amber-400" />
              Section H: 28-Point Pre-Exam Rapid Recall Checklist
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

      {/* SECTION I: HIGH-YIELD IAT QUESTION ARCHETYPES */}
      {(section === 'all' || section === 'high-yield') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-400" />
              Section I: High-Yield IISER IAT Question Archetypes &amp; Blueprints
            </h4>
            <span className="text-[11px] font-mono text-white/40">Exam Problem Blueprints</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {HIGH_YIELD_IAT_PATTERNS.map((p, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-bold text-white font-heading">{p.title}</div>
                <p className="text-[11px] text-slate-300">{p.description}</p>
                <div className="p-2 rounded bg-black/50 border border-cyan-500/20 font-mono text-center text-cyan-300">
                  <InlineMath math={p.formula} />
                </div>
                <div className="text-[11px] text-amber-300 font-medium">
                  Fast Strategy: {p.technique}
                </div>
                <div className="text-[10px] text-white/40 font-mono">
                  Exam Frequency: {p.frequency}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
