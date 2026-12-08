import React, { useState } from 'react';
import { CheckCircle2, Flame, AlertTriangle, Bookmark, Copy, Check, GitFork, ArrowRight, Zap } from 'lucide-react';
import {
  ANGLE_CONVERSION_SHEET,
  STANDARD_TRIG_TABLE,
  MASTER_IDENTITY_VAULT,
  GRAPH_PROPERTIES_TABLE,
  EQUATION_CHEAT_SHEET,
  DECISION_TREE,
  INVERSE_TRIG_TABLE,
  INVERSE_IDENTITY_VAULT,
  MASTER_CONCEPT_TRAPS,
  FINAL_RAPID_RECALL,
} from './data/masterRevisionData';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'angles'
  | 'values'
  | 'identities'
  | 'graphs'
  | 'equations'
  | 'inverse-table'
  | 'inverse-vault'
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
              Consolidated Trigonometric Master Tables, Identity Vaults &amp; 38 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All Sections (A–I)'],
              ['angles', 'A. Angle Conversions'],
              ['values', 'B. Standard Values (16 Angles)'],
              ['identities', 'C. Identity Vault'],
              ['graphs', 'D. Graph Properties'],
              ['equations', 'E. Equations & Decision Guide'],
              ['inverse-table', 'F. Inverse Master Table'],
              ['inverse-vault', 'G. Inverse Identity Vault'],
              ['traps', 'H. 38 Priority Traps'],
              ['recall', 'I. Final Recall'],
            ] as [RapidSectionTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSection(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer border ${
                section === id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION A: Angle Conversion Cheat Sheet */}
      {(section === 'all' || section === 'angles') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold">
              SECTION A
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Angle Conversion &amp; Circular Measure Cheat Sheet
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ANGLE_CONVERSION_SHEET.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition space-y-1.5 font-mono text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white/90">{f.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(f.id)}
                    className="text-white/40 hover:text-amber-400 transition cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={f.latex} />
                </div>
                {f.meaning && <p className="text-[11px] text-white/60 font-sans">{f.meaning}</p>}
                {f.condition && <div className="text-[10px] text-cyan-300/80">Valid: {f.condition}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION B: Standard Trigonometric Value Table */}
      {(section === 'all' || section === 'values') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold">
                SECTION B
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                Standard Trigonometric Values (Exact Radicals Across All Quadrants)
              </h4>
            </div>
            <span className="text-xs font-mono text-white/50 hidden sm:inline">16 Standard Angles</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#060916]">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-white/70 text-[11px]">
                  <th className="p-2.5">Angle (°)</th>
                  <th className="p-2.5">Radian</th>
                  <th className="p-2.5 text-pink-400">sin θ</th>
                  <th className="p-2.5 text-cyan-400">cos θ</th>
                  <th className="p-2.5 text-amber-400">tan θ</th>
                  <th className="p-2.5 text-purple-400">cosec θ</th>
                  <th className="p-2.5 text-emerald-400">sec θ</th>
                  <th className="p-2.5 text-teal-400">cot θ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/85">
                {STANDARD_TRIG_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-2.5 font-bold text-white">{row.deg}</td>
                    <td className="p-2.5 text-white/70"><InlineMath math={row.rad} /></td>
                    <td className="p-2.5 text-pink-300"><InlineMath math={row.sin} /></td>
                    <td className="p-2.5 text-cyan-300"><InlineMath math={row.cos} /></td>
                    <td className="p-2.5 text-amber-300">
                      {row.tan === 'Undef' ? <span className="text-rose-400 font-bold">Undef</span> : <InlineMath math={row.tan} />}
                    </td>
                    <td className="p-2.5 text-purple-300">
                      {row.csc === 'Undef' ? <span className="text-rose-400 font-bold">Undef</span> : <InlineMath math={row.csc} />}
                    </td>
                    <td className="p-2.5 text-emerald-300">
                      {row.sec === 'Undef' ? <span className="text-rose-400 font-bold">Undef</span> : <InlineMath math={row.sec} />}
                    </td>
                    <td className="p-2.5 text-teal-300">
                      {row.cot === 'Undef' ? <span className="text-rose-400 font-bold">Undef</span> : <InlineMath math={row.cot} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION C: Master Identity Vault */}
      {(section === 'all' || section === 'identities') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 font-mono text-xs font-bold">
              SECTION C
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Master Trigonometric Identity Vault
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MASTER_IDENTITY_VAULT.map((miv) => (
              <div
                key={miv.id}
                className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-pink-400/40 transition space-y-1.5 font-mono text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white/90">{miv.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(miv.id)}
                    className="text-white/40 hover:text-amber-400 transition cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[miv.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={miv.latex} />
                </div>
                {miv.meaning && <p className="text-[11px] text-white/60 font-sans">{miv.meaning}</p>}
                {miv.condition && <div className="text-[10px] text-pink-300/80">Valid: {miv.condition}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION D: Graph Properties Master Table */}
      {(section === 'all' || section === 'graphs') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
              SECTION D
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Trigonometric Functions Graph Properties Table
            </h4>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#060916]">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-white/70 text-[11px]">
                  <th className="p-2.5">Function</th>
                  <th className="p-2.5">Domain</th>
                  <th className="p-2.5">Range</th>
                  <th className="p-2.5">Period</th>
                  <th className="p-2.5">Symmetry</th>
                  <th className="p-2.5">Zeros</th>
                  <th className="p-2.5">Asymptotes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/85">
                {GRAPH_PROPERTIES_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-2.5 font-bold text-amber-300"><InlineMath math={row.fn} /></td>
                    <td className="p-2.5 text-white/70"><InlineMath math={row.domain} /></td>
                    <td className="p-2.5 text-cyan-300"><InlineMath math={row.range} /></td>
                    <td className="p-2.5 text-emerald-300"><InlineMath math={row.period} /></td>
                    <td className="p-2.5 text-white/80">{row.symmetry}</td>
                    <td className="p-2.5 text-purple-300"><InlineMath math={row.zeros} /></td>
                    <td className="p-2.5 text-rose-300">
                      {row.asymptotes === 'None' ? <span className="text-white/40">None</span> : <InlineMath math={row.asymptotes} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION E: Equation Cheat Sheet & Decision Guide */}
      {(section === 'all' || section === 'equations') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-xs font-bold">
              SECTION E
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Trigonometric Equation Cheat Sheet &amp; Decision Protocol
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EQUATION_CHEAT_SHEET.map((eq) => (
              <div
                key={eq.id}
                className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5 font-mono text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white/90">{eq.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(eq.id)}
                    className="text-white/40 hover:text-amber-400 transition cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[eq.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={eq.latex} />
                </div>
              </div>
            ))}
          </div>

          {/* Decision Tree Flow */}
          <div className="p-4 rounded-xl bg-[#060916] border border-white/10 space-y-2.5 font-mono text-xs">
            <span className="text-amber-400 font-bold block flex items-center gap-1.5">
              <GitFork className="w-3.5 h-3.5" />
              Strategic Equation-Solving Workflow
            </span>
            <div className="space-y-1.5 text-white/80">
              {DECISION_TREE.map((node, idx) => (
                <div key={node.id} className="p-2 rounded bg-white/5 border border-white/5 flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">{idx + 1}.</span>
                  <div>
                    <span className="font-bold text-white">{node.question}</span>
                    <p className="text-[11px] text-white/50">{node.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION F: Inverse Trigonometric Master Table */}
      {(section === 'all' || section === 'inverse-table') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono text-xs font-bold">
              SECTION F
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Inverse Trigonometric Master Table (NCERT Standard Conventions)
            </h4>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#060916]">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-white/70 text-[11px]">
                  <th className="p-2.5">Function</th>
                  <th className="p-2.5">Domain</th>
                  <th className="p-2.5">Principal Range</th>
                  <th className="p-2.5">Monotonicity</th>
                  <th className="p-2.5">Symmetry Rule</th>
                  <th className="p-2.5">Sample Values</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/85">
                {INVERSE_TRIG_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-2.5 font-bold text-cyan-300"><InlineMath math={row.fn} /></td>
                    <td className="p-2.5 text-white/70"><InlineMath math={row.domain} /></td>
                    <td className="p-2.5 text-amber-300"><InlineMath math={row.range} /></td>
                    <td className="p-2.5 text-emerald-300">{row.monotonicity}</td>
                    <td className="p-2.5 text-pink-300"><InlineMath math={row.oddEven} /></td>
                    <td className="p-2.5 text-white/80"><InlineMath math={row.keyValues} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION G: Inverse Trigonometric Identity Vault */}
      {(section === 'all' || section === 'inverse-vault') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-bold">
              SECTION G
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Inverse Trigonometric Identity Vault
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {INVERSE_IDENTITY_VAULT.map((iiv) => (
              <div
                key={iiv.id}
                className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/40 transition space-y-1.5 font-mono text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white/90">{iiv.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(iiv.id)}
                    className="text-white/40 hover:text-amber-400 transition cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[iiv.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="py-1">
                  <BlockMath math={iiv.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION H: 38 High-Priority Conceptual Traps */}
      {(section === 'all' || section === 'traps') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-rose-500/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-xs font-bold">
                SECTION H
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>38 High-Priority Conceptual Traps &amp; Exam Pitfalls</span>
              </h4>
            </div>

            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter 38 traps..."
              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-white/40 font-mono outline-none focus:border-rose-400/50 w-full sm:w-60"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredTraps.map((t, idx) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl bg-white/5 border border-rose-500/20 hover:border-rose-400/50 transition space-y-1.5 font-mono text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-rose-400 font-bold block text-[11.5px]">
                    #{idx + 1}. {t.trap}
                  </span>
                  <button
                    onClick={() => handleCopy(t.id, `${t.trap} -> ${t.correction}`)}
                    className="text-white/30 hover:text-white transition p-1"
                    title="Copy trap summary"
                  >
                    {copiedId === t.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {t.whyWrong && (
                  <p className="text-[11px] text-white/60 font-sans leading-relaxed">
                    <strong>Why students fall for it:</strong> {t.whyWrong}
                  </p>
                )}

                <div className="p-2 rounded-lg bg-black/40 border border-white/5 text-[11px] text-emerald-300">
                  <strong>Correct Thinking:</strong> {t.correction}
                  {t.latex && (
                    <div className="pt-1">
                      <InlineMath math={t.latex} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION I: Final Rapid Recall */}
      {(section === 'all' || section === 'recall') && (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#090D22] to-[#0D1535] border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold">
              SECTION I
            </span>
            <h4 className="text-base font-bold text-white font-heading flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Final Rapid Recall Checklist</span>
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-white/80">
            {FINAL_RAPID_RECALL.map((bullet, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <FormattedMathText text={bullet} />
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
