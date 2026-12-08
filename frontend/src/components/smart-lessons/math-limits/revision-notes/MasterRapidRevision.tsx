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
  INDETERMINATE_FORMS_MASTER,
  DISCONTINUITY_TAXONOMY_MATRIX,
  LIMITS_DECISION_TREE,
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
  | 'indeterminate-matrix'
  | 'discontinuity-taxonomy'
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
              Limit &amp; Continuity Vault: Indeterminate Matrix, IVT &amp; 36 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'indeterminate-matrix', label: 'C. 7 Indeterminate Forms' },
            { id: 'discontinuity-taxonomy', label: 'D. Discontinuity Matrix' },
            { id: 'decision-tree', label: 'E. Limit Decision Engine' },
            { id: 'traps', label: 'F. 36 Concept Traps' },
            { id: 'recall', label: 'G. 28-Point Exam Checklist' },
            { id: 'high-yield', label: 'H. IISER IAT High-Yield' },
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

      {/* SECTION C: 7 INDETERMINATE FORMS MASTER MATRIX */}
      {(section === 'all' || section === 'indeterminate-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              Section C: 7 Standard Indeterminate Forms Master Reduction Matrix
            </h4>
            <span className="text-[11px] font-mono text-white/40">Complete Reduction Guide</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {INDETERMINATE_FORMS_MASTER.map((row, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-2 hover:border-cyan-500/30 transition text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 font-heading text-sm">
                    Form: {row.form}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    <InlineMath math={row.algebraicStructure} />
                  </span>
                </div>

                <div className="p-2 rounded bg-black/60 border border-white/5 font-mono text-center text-cyan-200">
                  <InlineMath math={row.standardFormula} />
                </div>

                <div className="space-y-1 text-[11px]">
                  <div>
                    <span className="text-emerald-400 font-bold font-sans">Reduction Strategy: </span>
                    <span className="text-slate-300 font-sans">{row.primaryReductionTechnique}</span>
                  </div>
                  <div>
                    <span className="text-rose-400 font-bold font-sans">Common Trap: </span>
                    <span className="text-slate-400 font-sans">{row.warningPitfall}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION D: DISCONTINUITY TAXONOMY MATRIX */}
      {(section === 'all' || section === 'discontinuity-taxonomy') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Section D: 4-Class Discontinuity Taxonomy &amp; Reparability
            </h4>
            <span className="text-[11px] font-mono text-white/40">Classification Matrix</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="py-2.5 pr-3">Discontinuity Class</th>
                  <th className="py-2.5 px-3">LHL / RHL Condition</th>
                  <th className="py-2.5 px-3">Geometric Manifestation</th>
                  <th className="py-2.5 px-3">Reparability</th>
                  <th className="py-2.5 pl-3">Canonical Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {DISCONTINUITY_TAXONOMY_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-3 font-semibold text-white font-heading">{row.kind}</td>
                    <td className="py-3 px-3 text-cyan-200">
                      <InlineMath math={row.definitionLHLRHL} />
                    </td>
                    <td className="py-3 px-3 text-slate-300 font-sans">{row.geometricManifestation}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          row.reparability.startsWith('YES')
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {row.reparability}
                      </span>
                    </td>
                    <td className="py-3 pl-3 text-amber-300">
                      <InlineMath math={row.canonicalExample} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION E: LIMIT DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-sky-400" />
              Section E: 10-Node Limit Evaluation &amp; Resolution Engine
            </h4>
            <span className="text-[11px] font-mono text-white/40">Step-by-Step Problem Classifier</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {LIMITS_DECISION_TREE.map((node) => (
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
                    <div className="text-cyan-200 text-center">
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

      {/* SECTION F: 36 CONCEPT TRAPS */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-300 font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Section F: 36 IISER IAT Conceptual Traps &amp; Pitfalls
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                The most frequent calculation and conceptual traps in calculus entrance exams.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. '0/0', 'floor', 'IVT', 'negative')..."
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

      {/* SECTION G: RAPID RECALL CHECKLIST */}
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
                <div className="p-2 rounded bg-black/50 border border-cyan-500/20 text-center text-cyan-300">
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
