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
  BookMarked,
} from 'lucide-react';
import {
  STANDARD_DERIVATIVES_VAULT,
  DIFF_DECISION_TREE,
  AOD_TESTS_MATRIX,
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
  | 'derivatives-vault'
  | 'decision-tree'
  | 'aod-matrix'
  | 'traps'
  | 'recall'
  | 'high-yield';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = ({
  formulaBookmarks,
  onToggleFormulaBookmark,
}) => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [vaultCat, setVaultCat] = useState<string>('All');
  const [trapQuery, setTrapQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const filteredVault =
    vaultCat === 'All'
      ? STANDARD_DERIVATIVES_VAULT
      : STANDARD_DERIVATIVES_VAULT.filter((r) => r.category === vaultCat);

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
              Master Rapid Revision Section · 10–15 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Differentiation &amp; AoD Vault: Derivatives Matrix, Decision Engine &amp; 34 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'derivatives-vault', label: 'C. Standard Derivatives Vault' },
            { id: 'decision-tree', label: 'D. Differentiation Engine' },
            { id: 'aod-matrix', label: 'E. AoD Extrema & Geometry' },
            { id: 'traps', label: 'F. 34 Concept Traps' },
            { id: 'recall', label: 'G. 28-Point Checklist' },
            { id: 'high-yield', label: 'H. IISER IAT Archetypes' },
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

      {/* SECTION C: STANDARD DERIVATIVES VAULT */}
      {(section === 'all' || section === 'derivatives-vault') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-amber-400" />
              Section C: Standard Derivatives Vault &amp; Domain Constraints
            </h4>
            <div className="flex flex-wrap gap-1">
              {['All', 'Algebraic', 'Trigonometric', 'Inverse Trig', 'Exp & Log'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVaultCat(cat)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                    vaultCat === cat
                      ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Category</th>
                  <th className="py-2.5 px-3">Function f(x)</th>
                  <th className="py-2.5 px-3">Derivative f&apos;(x)</th>
                  <th className="py-2.5 px-3">Differentiability Domain</th>
                  <th className="py-2.5 px-3">IISER Note</th>
                  <th className="py-2.5 pl-2 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredVault.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-white/60">{row.category}</td>
                    <td className="py-2.5 px-3 text-white font-mono">
                      <InlineMath math={row.fnLatex} />
                    </td>
                    <td className="py-2.5 px-3 text-cyan-200 font-mono">
                      <InlineMath math={row.derivLatex} />
                    </td>
                    <td className="py-2.5 px-3 text-emerald-300 font-mono">
                      <InlineMath math={row.domainCondition} />
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 font-sans">{row.specialNote}</td>
                    <td className="py-2.5 pl-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(row.id, `\\frac{d}{dx}(${row.fnLatex}) = ${row.derivLatex}`)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white cursor-pointer"
                          title="Copy LaTeX"
                        >
                          {copiedId === row.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFormulaBookmark(row.id)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-amber-300 cursor-pointer"
                          title="Bookmark derivative"
                        >
                          <Bookmark
                            className={`w-3 h-3 ${
                              formulaBookmarks[row.id] ? 'fill-amber-400 text-amber-400' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: DIFFERENTIATION METHOD DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section D: Differentiation Method Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">6-Step Technique Classifier</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DIFF_DECISION_TREE.map((node) => (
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
                  <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/25 space-y-1.5 font-mono">
                    <div className="text-amber-300 font-bold font-heading">
                      Recommended: {node.recommendation.technique}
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

      {/* SECTION E: AOD GEOMETRY & EXTREMA COMPARISON MATRIX */}
      {(section === 'all' || section === 'aod-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section E: AoD Geometry, Monotonicity &amp; Extrema Comparison Matrix
            </h4>
            <span className="text-[11px] font-mono text-white/40">Master Diagnostics</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Theorem / Test</th>
                  <th className="py-2.5 px-3">Condition</th>
                  <th className="py-2.5 px-3">Geometric Outcome</th>
                  <th className="py-2.5 px-3">Edge Case / Failure</th>
                  <th className="py-2.5 pl-3">Canonical Benchmark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {AOD_TESTS_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-semibold text-white font-heading">{row.topic}</td>
                    <td className="py-3 px-3 text-cyan-200 font-mono">
                      <InlineMath math={row.conditionLatex} />
                    </td>
                    <td className="py-3 px-3 text-slate-300 font-sans">{row.geometricOutcome}</td>
                    <td className="py-3 px-3 text-rose-300 font-sans">{row.edgeCaseWarning}</td>
                    <td className="py-3 pl-3 text-amber-300 font-mono">
                      <InlineMath math={row.canonicalExampleLatex} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION F: 34 CONCEPT TRAPS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section F: 34 IISER IAT Conceptual Traps &amp; Pitfalls
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                High-frequency errors across differentiability, parametric y&quot;, Rolle/LMVT, and optimization.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. 'arcsec', 'Rolle', 'x^4', 'union')..."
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
                  <div className="pl-4 font-mono text-cyan-300 pt-0.5">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: 28-POINT RAPID RECALL CHECKLIST */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <ListCheck className="w-4 h-4 text-amber-400" />
              Section G: 28-Point Pre-Exam Rapid Recall Checklist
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

      {/* SECTION H: HIGH-YIELD IAT QUESTION ARCHETYPES */}
      {(section === 'all' || section === 'high-yield') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-400" />
              Section H: High-Yield IISER IAT Question Archetypes &amp; Blueprints
            </h4>
            <span className="text-[11px] font-mono text-white/40">Exam Problem Blueprints</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {HIGH_YIELD_IAT_PATTERNS.map((p, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs font-mono"
              >
                <div className="font-bold text-white font-heading">{p.title}</div>
                <p className="text-[11px] text-slate-300 font-sans">{p.description}</p>
                <div className="p-2 rounded bg-black/50 border border-cyan-500/20 text-center text-cyan-300 overflow-x-auto">
                  <InlineMath math={p.formula} />
                </div>
                <div className="text-[11px] text-amber-300 font-medium font-sans">
                  Fast Strategy: {p.technique}
                </div>
                <div className="text-[10px] text-white/40">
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
