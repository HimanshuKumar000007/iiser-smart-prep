import React, { useMemo, useState } from 'react';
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
} from 'lucide-react';
import {
  STANDARD_INTEGRALS_VAULT,
  DEFINITE_PROPERTIES_MATRIX,
  INTEG_DECISION_TREE,
  CONCEPT_TRAPS_MASTER,
  RAPID_RECALL_CHECKLIST,
  HIGH_YIELD_IAT_PATTERNS,
} from './data/masterRevisionData';
import { InlineMath, FormattedMathText } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'standard-vault'
  | 'definite-matrix'
  | 'decision-tree'
  | 'traps'
  | 'recall'
  | 'high-yield';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = ({
  formulaBookmarks,
  onToggleFormulaBookmark,
}) => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [vaultFilter, setVaultFilter] = useState<'all' | 'Basic & Algebraic' | 'Trig & Logarithmic' | '9 Standard Quadratic/Radical'>('all');
  const [trapQuery, setTrapQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const filteredVault = useMemo(
    () =>
      vaultFilter === 'all'
        ? STANDARD_INTEGRALS_VAULT
        : STANDARD_INTEGRALS_VAULT.filter((r) => r.group === vaultFilter),
    [vaultFilter]
  );

  const filteredTraps = useMemo(
    () =>
      CONCEPT_TRAPS_MASTER.filter(
        (t) =>
          t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
          t.correction.toLowerCase().includes(trapQuery.toLowerCase()) ||
          (t.whyWrong && t.whyWrong.toLowerCase().includes(trapQuery.toLowerCase()))
      ),
    [trapQuery]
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
              Integral Calculus &amp; Areas Vault: 9 Standard Forms, P0–P8 Matrix &amp; {CONCEPT_TRAPS_MASTER.length} Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'standard-vault', label: 'C. Standard & 9 Forms Vault' },
            { id: 'definite-matrix', label: 'D. Definite Properties (P0–P8)' },
            { id: 'decision-tree', label: 'E. Technique Decision Engine' },
            { id: 'traps', label: `F. ${CONCEPT_TRAPS_MASTER.length} Concept Traps` },
            { id: 'recall', label: `G. ${RAPID_RECALL_CHECKLIST.length}-Point Exam Checklist` },
            { id: 'high-yield', label: 'H. IISER IAT High-Yield' },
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

      {/* SECTION C: COMPLETE BASIC & 9 STANDARD FORMS INTEGRAL VAULT */}
      {(section === 'all' || section === 'standard-vault') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              Section C: Standard Integrals &amp; 9 Quadratic/Radical Forms Vault ({filteredVault.length})
            </h4>
            <div className="flex flex-wrap gap-1">
              {(['all', 'Basic & Algebraic', 'Trig & Logarithmic', '9 Standard Quadratic/Radical'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setVaultFilter(g)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
                    vaultFilter === g
                      ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200 font-bold'
                      : 'bg-black/40 border-white/10 text-slate-300'
                  }`}
                >
                  {g === 'all' ? 'All Groups' : g}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Integrand f(x)</th>
                  <th className="py-2.5 px-3">Antiderivative ∫ f(x)dx</th>
                  <th className="py-2.5 px-3">Domain / Condition</th>
                  <th className="py-2.5 px-3">Exam Trap &amp; Note</th>
                  <th className="py-2.5 pl-2 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredVault.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-mono text-cyan-200 whitespace-nowrap">
                      <InlineMath math={row.integrandLatex} />
                    </td>
                    <td className="py-3 px-3 font-mono text-amber-200 whitespace-nowrap">
                      <InlineMath math={row.antiderivativeLatex} />
                    </td>
                    <td className="py-3 px-3 font-mono text-emerald-300 whitespace-nowrap">
                      <InlineMath math={row.domainCondition} />
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <FormattedMathText text={row.examTrap} />
                    </td>
                    <td className="py-3 pl-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(row.id, row.antiderivativeLatex)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
                          title="Copy LaTeX"
                        >
                          {copiedId === row.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFormulaBookmark(row.id)}
                          className="p-1 text-white/40 hover:text-amber-400 cursor-pointer"
                          title="Bookmark integral"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[row.id] ? 'fill-amber-400 text-amber-400' : ''}`} />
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

      {/* SECTION D: 8+ ESSENTIAL DEFINITE INTEGRAL PROPERTIES MATRIX */}
      {(section === 'all' || section === 'definite-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section D: Definite Integral Properties Matrix (P0–P8 incl. King&apos;s &amp; Queen&apos;s)
            </h4>
            <span className="text-[11px] font-mono text-white/40">Symmetry &amp; Invariance Reference</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-2">Code</th>
                  <th className="py-2.5 px-3">Property Name</th>
                  <th className="py-2.5 px-3">Identity</th>
                  <th className="py-2.5 px-3">Validity</th>
                  <th className="py-2.5 pl-3">IISER IAT Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {DEFINITE_PROPERTIES_MATRIX.map((row) => (
                  <tr key={row.code} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-2 font-mono font-bold text-amber-300">{row.code}</td>
                    <td className="py-3 px-3 font-semibold text-white font-heading">{row.name}</td>
                    <td className="py-3 px-3 font-mono text-cyan-200">
                      <InlineMath math={row.formulaLatex} />
                    </td>
                    <td className="py-3 px-3 font-mono text-emerald-300">
                      <InlineMath math={row.condition} />
                    </td>
                    <td className="py-3 pl-3 text-slate-300">
                      <FormattedMathText text={row.iiserApplication} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION E: TECHNIQUE SELECTION DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section E: 7-Step Integration Technique Selection Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">Substitution vs Parts vs Partial Fractions vs Trig Sub</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {INTEG_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-semibold text-white font-heading flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>{node.question}</span>
                </div>
                <p className="text-[11px] text-slate-300">{node.detail}</p>

                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/25 space-y-1.5 font-mono">
                    <div className="text-amber-300 font-bold font-heading">
                      Route: {node.recommendation.technique}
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
                Section F: {CONCEPT_TRAPS_MASTER.length} IISER IAT Integration &amp; Area Conceptual Traps
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Filter traps by keyword (e.g. &quot;ln|x|&quot;, &quot;pole&quot;, &quot;bounds&quot;, &quot;tangent&quot;, &quot;area&quot;, &quot;ILATE&quot;).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps..."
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

          <div className="space-y-2.5">
            {filteredTraps.map((tr) => (
              <div
                key={tr.id}
                className="p-3.5 rounded-xl bg-black/40 border border-rose-500/20 text-xs space-y-1.5 hover:border-rose-500/40 transition"
              >
                <div className="text-rose-300 font-semibold flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 flex-shrink-0 mt-1.5" />
                  <span>
                    Trap: <FormattedMathText text={tr.trap} />
                  </span>
                </div>

                {tr.whyWrong && (
                  <div className="text-slate-400 pl-4">
                    <span className="text-rose-400/80 font-medium font-sans">Why it fails: </span>
                    <FormattedMathText text={tr.whyWrong} />
                  </div>
                )}

                <div className="text-emerald-300 pl-4">
                  <span className="text-emerald-400 font-medium font-sans">Correction: </span>
                  <FormattedMathText text={tr.correction} />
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
                <span className="leading-relaxed">
                  <FormattedMathText text={item} />
                </span>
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
