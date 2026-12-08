import React, { useState } from 'react';
import {
  Flame,
  AlertTriangle,
  Sparkles,
  GitFork,
  CheckCircle2,
  ListCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  ORDER_DEGREE_RULES_MATRIX,
  FIRST_ORDER_METHODS_MASTER,
  EXACT_DIFFERENTIALS_MASTER,
  ODE_DECISION_TREE,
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
  | 'order-degree'
  | 'methods-matrix'
  | 'decision-tree'
  | 'traps'
  | 'recall'
  | 'high-yield';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = () => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [trapQuery, setTrapQuery] = useState('');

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
              Master Rapid Revision Vault · 10–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Differential Equations Vault: Order/Degree, 1st-Order Methods &amp; {CONCEPT_TRAPS_MASTER.length} Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'order-degree', label: 'C. Order & Degree Rules' },
            { id: 'methods-matrix', label: 'D. 1st-Order Methods & Exact' },
            { id: 'decision-tree', label: 'E. ODE Decision Engine' },
            { id: 'traps', label: `F. ${CONCEPT_TRAPS_MASTER.length} Concept Traps` },
            { id: 'recall', label: `G. ${RAPID_RECALL_CHECKLIST.length}-Point Checklist` },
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

      {/* SECTION C: ORDER & DEGREE DISQUALIFICATION MATRIX */}
      {(section === 'all' || section === 'order-degree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Section C: Order &amp; Degree Rules &amp; Disqualification Matrix
            </h4>
            <span className="text-[11px] font-mono text-white/40">Polynomial Gate</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Differential Equation</th>
                  <th className="py-2.5 px-3">Order</th>
                  <th className="py-2.5 px-3">Degree</th>
                  <th className="py-2.5 px-3">Linearity</th>
                  <th className="py-2.5 pl-3">Diagnostic Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {ORDER_DEGREE_RULES_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 text-cyan-200">
                      <InlineMath math={row.equationLatex} />
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-white">{row.order}</td>
                    <td className="py-3 px-3 font-mono">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.degreeLabel === 'Not defined'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {row.degreeLabel}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      <span
                        className={
                          row.linearity === 'Linear' ? 'text-emerald-300 font-bold' : 'text-slate-300'
                        }
                      >
                        {row.linearity}
                      </span>
                    </td>
                    <td className="py-3 pl-3 text-slate-300 leading-relaxed">
                      <FormattedMathText text={row.whyRuleApplies} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: 1ST-ORDER SOLUTION FORMS & EXACT DIFFERENTIALS */}
      {(section === 'all' || section === 'methods-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section D: 1st-Order Solution Forms &amp; Exact Differentials Vault
            </h4>
            <span className="text-[11px] font-mono text-white/40">8 Solution Families</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {FIRST_ORDER_METHODS_MASTER.map((row, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2 hover:border-cyan-500/30 transition text-xs"
              >
                <div className="font-bold text-amber-300 font-heading text-sm">
                  <FormattedMathText text={row.method} />
                </div>

                <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-cyan-200 overflow-x-auto">
                  <InlineMath math={row.canonicalForm} />
                </div>

                <div className="p-2 rounded bg-black/40 border border-white/5 text-center text-emerald-300 overflow-x-auto">
                  <InlineMath math={row.solutionFormula} />
                </div>

                <div className="space-y-1 text-[11px]">
                  <div className="text-slate-300">
                    <span className="text-cyan-400 font-semibold">Transform / I.F.: </span>
                    <InlineMath math={row.integratingFactorOrSub} />
                  </div>
                  <div className="text-rose-300/90">
                    <span className="text-rose-400 font-bold">Key Guard: </span>
                    <FormattedMathText text={row.keyGuard} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Exact Differential Cheat Table */}
          <div className="pt-2 space-y-2">
            <h5 className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
              Exact Differential Inspection Reference (10-Second Shortcuts)
            </h5>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]">
              <table className="w-full text-xs text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="border-b border-white/10 text-emerald-300 font-heading">
                    <th className="py-2 px-3">Differential Group</th>
                    <th className="py-2 px-3">Multiply / Divide By</th>
                    <th className="py-2 px-3">Exact Differential</th>
                    <th className="py-2 px-3">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {EXACT_DIFFERENTIALS_MASTER.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="py-2 px-3 text-cyan-200"><InlineMath math={item.group} /></td>
                      <td className="py-2 px-3 text-amber-300"><InlineMath math={item.divisor} /></td>
                      <td className="py-2 px-3 text-emerald-300"><InlineMath math={item.exact} /></td>
                      <td className="py-2 px-3 text-slate-300"><FormattedMathText text={item.note} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* SECTION E: ODE DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section E: 8-Node First-Order ODE Decision Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">Step-by-Step Router</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ODE_DECISION_TREE.map((node) => (
              <div
                key={node.id}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-semibold text-white font-heading flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                  <span><FormattedMathText text={node.question} /></span>
                </div>
                <p className="text-[11px] text-slate-300">
                  <FormattedMathText text={node.detail} />
                </p>

                {node.recommendation && (
                  <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/25 space-y-1.5 font-mono">
                    <div className="text-amber-300 font-bold font-heading">
                      <FormattedMathText text={`Recommended: ${node.recommendation.technique}`} />
                    </div>
                    <div className="text-cyan-200 text-center overflow-x-auto">
                      <InlineMath math={node.recommendation.formulaLatex} />
                    </div>
                    <div className="text-[10px] text-slate-400 font-sans">
                      <FormattedMathText text={node.recommendation.example} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION F: 28 CONCEPT TRAPS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section F: {CONCEPT_TRAPS_MASTER.length} IISER IAT Differential Equations Traps
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Every high-frequency algebra, domain, sign, and classification mistake in ODEs.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. 'radical', 'P(x)', 'g(y)', 'C', 'cooling')..."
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
                <div className="text-rose-300 font-semibold flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 flex-shrink-0 mt-1.5" />
                  <span>Trap: <FormattedMathText text={tr.trap} /></span>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300">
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
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs"
              >
                <div className="font-bold text-white font-heading">
                  <FormattedMathText text={p.title} />
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  <FormattedMathText text={p.description} />
                </p>
                <div className="p-2 rounded bg-black/50 border border-cyan-500/20 text-center text-cyan-300 overflow-x-auto">
                  <InlineMath math={p.formula} />
                </div>
                <div className="text-[11px] text-amber-300 font-medium leading-relaxed">
                  Fast Strategy: <FormattedMathText text={p.technique} />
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
