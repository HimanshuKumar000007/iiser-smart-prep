import React, { useState } from 'react';
import { CheckCircle2, Flame, AlertTriangle, Bookmark, Copy, Check, GitFork, ArrowRight, Zap, Sparkles } from 'lucide-react';
import {
  SECTION_A_FUNDAMENTALS,
  SECTION_B_ALGEBRA,
  SECTION_C_ELEMENTARY_OPS,
  SECTION_D_DETERMINANTS,
  SECTION_E_MINORS_COFACTORS,
  SECTION_F_INVERSE,
  SECTION_G_APPLICATIONS,
  DECISION_TREE_NODES,
  MASTER_CONCEPT_TRAPS,
  MASTER_RAPID_RECALL,
} from './data/masterRevisionData';
import { InlineMath, BlockMath } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'fundamentals'
  | 'algebra'
  | 'elementary'
  | 'determinants'
  | 'minors'
  | 'inverse'
  | 'applications'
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

  const filteredTraps = MASTER_CONCEPT_TRAPS.filter(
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
              Consolidated Matrix &amp; Determinant Vaults, 17 Properties &amp; 32 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Sections' },
            { id: 'fundamentals', label: 'A. Fundamentals' },
            { id: 'algebra', label: 'B. Matrix Algebra' },
            { id: 'elementary', label: 'C. Elementary Ops' },
            { id: 'determinants', label: 'D. 17 Det Properties' },
            { id: 'minors', label: 'E. Minors & Adjoint' },
            { id: 'inverse', label: 'F. Inverse Matrix' },
            { id: 'applications', label: 'G. Applications & Linear' },
            { id: 'decision', label: 'H. Decision Tree' },
            { id: 'traps', label: 'I. 32 Conceptual Traps' },
            { id: 'recall', label: 'J. Final Rapid Recall' },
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

      {/* SECTION A: MATRIX FUNDAMENTALS CHEAT SHEET */}
      {(section === 'all' || section === 'fundamentals') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              A. Matrix Fundamentals Cheat Sheet
            </h4>
            <span className="text-[11px] font-mono text-white/40">4 Core Foundations</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_A_FUNDAMENTALS.map((item) => (
              <div key={item.id} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="text-white/40 hover:text-amber-400 cursor-pointer p-0.5"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'fill-amber-400 text-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="font-mono text-xs text-amber-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                {item.meaning && <p className="text-[11px] text-white/60 font-sans">{item.meaning}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION B: MATRIX ALGEBRA FORMULA VAULT */}
      {(section === 'all' || section === 'algebra') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-cyan-400" />
              B. Matrix Algebra & Transpose Vault
            </h4>
            <span className="text-[11px] font-mono text-white/40">6 Core Identities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_B_ALGEBRA.map((item) => (
              <div key={item.id} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="text-white/40 hover:text-cyan-400 cursor-pointer p-0.5"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'fill-cyan-400 text-cyan-400' : ''}`} />
                  </button>
                </div>
                <div className="font-mono text-xs text-cyan-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                {item.meaning && <p className="text-[11px] text-white/60 font-sans">{item.meaning}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION C: ELEMENTARY OPERATIONS MASTER TABLE */}
      {(section === 'all' || section === 'elementary') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              C. Elementary Operations Master Table
            </h4>
            <span className="text-[11px] font-mono text-white/40">6 ERO / ECO Rules</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-amber-400 font-mono text-[11px]">
                  <th className="py-2.5 px-3">Operation</th>
                  <th className="py-2.5 px-3">Notation</th>
                  <th className="py-2.5 px-3">Effect on det(A)</th>
                  <th className="py-2.5 px-3">Condition</th>
                  <th className="py-2.5 px-3">Key Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-[11.5px] text-white/80">
                {SECTION_C_ELEMENTARY_OPS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-2 px-3 font-semibold text-white">{row.operation}</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">
                      <InlineMath math={row.notation} />
                    </td>
                    <td className="py-2 px-3 font-mono text-amber-300">{row.detEffect}</td>
                    <td className="py-2 px-3 text-white/60 font-mono">{row.validCondition}</td>
                    <td className="py-2 px-3 text-white/70">{row.application}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: DETERMINANT FORMULA VAULT (ALL 17 PROPERTIES) */}
      {(section === 'all' || section === 'determinants') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-cyan-400" />
              D. Master Determinant Formula Vault (Properties 01 to 17)
            </h4>
            <span className="text-[11px] font-mono text-white/40">17 Universal Identities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_D_DETERMINANTS.map((item) => (
              <div key={item.propNum} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">
                    {item.propNum}: {item.title}
                  </span>
                </div>
                <div className="font-mono text-xs text-amber-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                <p className="text-[11px] text-white/70 font-sans">{item.meaning}</p>
                <div className="text-[10px] text-rose-300/80 font-mono pt-0.5">
                  Trap: {item.cautiousTrap}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION E: MINOR, COFACTOR AND ADJOINT CHEAT SHEET */}
      {(section === 'all' || section === 'minors') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              E. Minor, Cofactor &amp; Adjoint Cheat Sheet
            </h4>
            <span className="text-[11px] font-mono text-white/40">8 Master Identities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_E_MINORS_COFACTORS.map((item) => (
              <div key={item.id} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="text-white/40 hover:text-amber-400 cursor-pointer p-0.5"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'fill-amber-400 text-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="font-mono text-xs text-pink-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                {item.meaning && <p className="text-[11px] text-white/60 font-sans">{item.meaning}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION F: INVERSE MATRIX FORMULA VAULT */}
      {(section === 'all' || section === 'inverse') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-emerald-400" />
              F. Inverse Matrix Formula Vault
            </h4>
            <span className="text-[11px] font-mono text-white/40">6 Core Identities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_F_INVERSE.map((item) => (
              <div key={item.id} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="text-white/40 hover:text-emerald-400 cursor-pointer p-0.5"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'fill-emerald-400 text-emerald-400' : ''}`} />
                  </button>
                </div>
                <div className="font-mono text-xs text-emerald-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                {item.meaning && <p className="text-[11px] text-white/60 font-sans">{item.meaning}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: APPLICATIONS CHEAT SHEET */}
      {(section === 'all' || section === 'applications') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded bg-cyan-400" />
              G. Applications &amp; Linear Systems Cheat Sheet
            </h4>
            <span className="text-[11px] font-mono text-white/40">5 Practical Formulations</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SECTION_G_APPLICATIONS.map((item) => (
              <div key={item.id} className="p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="text-white/40 hover:text-cyan-400 cursor-pointer p-0.5"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'fill-cyan-400 text-cyan-400' : ''}`} />
                  </button>
                </div>
                <div className="font-mono text-xs text-cyan-300 py-1 overflow-x-auto">
                  <InlineMath math={item.latex} />
                </div>
                {item.meaning && <p className="text-[11px] text-white/60 font-sans">{item.meaning}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION H: MATRIX FORMULA SELECTION DECISION TREE */}
      {(section === 'all' || section === 'decision') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <GitFork className="w-4 h-4 text-amber-400" />
              H. Matrix Problem Diagnostic Decision Tree
            </h4>
            <span className="text-[11px] font-mono text-white/40">Interactive 10-Node Flow</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DECISION_TREE_NODES.filter((n) => n.recommendation).map((node) => (
              <div key={node.id} className="p-3.5 bg-[#090D22] rounded-xl border border-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-300 font-heading">
                    {node.question}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono text-[10px]">
                    {node.recommendation?.technique}
                  </span>
                </div>
                <p className="text-xs text-white/70 font-sans">{node.detail}</p>
                <div className="p-2 rounded bg-black/40 border border-white/5 text-center font-mono text-xs text-amber-300">
                  <InlineMath math={node.recommendation!.formulaLatex} />
                </div>
                <p className="text-[11px] text-white/50 font-mono">
                  Example: {node.recommendation?.example}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION I: HIGH-PRIORITY CONCEPTUAL TRAPS (32 TRAPS) */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-white/10 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <h4 className="text-sm font-bold text-rose-400 font-heading flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-500" />
                I. High-Priority Conceptual Traps (32 Essential Pitfalls)
              </h4>
              <span className="text-[11px] font-mono text-white/40">
                Curated IISER IAT / JEE Pitfalls &amp; Mathematical Exceptions
              </span>
            </div>

            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter 32 traps... (e.g. 'cancellation', 'skew', 'power')"
              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none font-sans w-full sm:w-64"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredTraps.map((tr) => (
              <div
                key={tr.id}
                className="p-3.5 rounded-xl bg-gradient-to-r from-rose-950/20 to-[#090D22] border border-rose-500/25 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 font-mono">
                    {tr.id.toUpperCase()}: {tr.trap}
                  </span>
                  <button
                    onClick={() => handleCopy(tr.id, `${tr.trap} -> Correction: ${tr.correction}`)}
                    className="text-white/40 hover:text-white p-1 cursor-pointer"
                    title="Copy trap summary"
                  >
                    {copiedId === tr.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {tr.whyWrong && (
                  <p className="text-[11.5px] text-white/70 font-sans leading-relaxed">
                    <strong className="text-rose-300 font-mono">Fallacy:</strong> {tr.whyWrong}
                  </p>
                )}
                <div className="text-[11.5px] text-emerald-300 font-sans flex items-start gap-1">
                  <span className="text-emerald-400 font-mono font-bold shrink-0">✓ Correct:</span>
                  <span>{tr.correction}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION J: FINAL RAPID RECALL */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              J. Final Pre-Exam Rapid Recall Checklist (26 Axioms)
            </h4>
            <span className="text-[11px] font-mono text-white/40">5-Min Memory Refresh</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
            {MASTER_RAPID_RECALL.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-black/30 border border-white/5">
                <span className="text-cyan-400 font-mono font-bold mt-0.5">•</span>
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
