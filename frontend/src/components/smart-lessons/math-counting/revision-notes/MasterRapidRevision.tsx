import React, { useState } from 'react';
import { CheckCircle2, Flame, AlertTriangle, Bookmark, Copy, Check, GitFork, ArrowRight } from 'lucide-react';
import {
  CHEAT_SHEET_COUNTING,
  CHEAT_SHEET_COMBINATIONS,
  CHEAT_SHEET_BINOMIAL,
  PERMUTATION_VS_COMBINATION_GUIDE,
  DECISION_TREE_NODES,
  HIGH_PRIORITY_TRAPS_30,
  FINAL_RAPID_RECALL,
} from './data/masterRevisionData';
import { InlineMath, BlockMath, FormattedMathText } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab =
  | 'all'
  | 'counting'
  | 'perm-comb'
  | 'comb-identities'
  | 'binomial'
  | 'decision-tree'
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

  const filteredTraps = HIGH_PRIORITY_TRAPS_30.filter(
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
              Master Rapid Revision Section · 8–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Consolidated Formula Vault, P vs C Guide, Decision Tree &amp; 30 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All Sections (A–G)'],
              ['counting', 'A. Counting Principles & Permutations'],
              ['perm-comb', 'B. Permutations vs Combinations Guide'],
              ['comb-identities', 'C. Combination Identity Vault'],
              ['binomial', 'D. Binomial Theorem Cheat Sheet'],
              ['decision-tree', 'E. Strategy Decision Tree'],
              ['traps', 'F. 30 High-Priority Traps'],
              ['recall', 'G. Final Recall Checklist'],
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

      {/* SECTION A: Counting Principles & Permutations */}
      {(section === 'all' || section === 'counting') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold">
              SECTION A
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Counting Principles, Factorials &amp; Permutations
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEAT_SHEET_COUNTING.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white/90">{f.title}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(f.id, f.latex)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white cursor-pointer"
                      title="Copy LaTeX"
                    >
                      {copiedId === f.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onToggleFormulaBookmark(f.id)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-amber-300 cursor-pointer"
                      title="Bookmark"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#090D22] border border-white/5 overflow-x-auto">
                  <BlockMath math={f.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION B: Permutations vs Combinations Comparison Guide */}
      {(section === 'all' || section === 'perm-comb') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold">
              SECTION B
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Permutations vs Combinations: Comprehensive Decision Matrix
            </h4>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#050814] text-white/60 font-mono border-b border-white/15">
                  <th className="py-2.5 px-3 whitespace-nowrap">Criterion</th>
                  <th className="py-2.5 px-3 text-cyan-300">Permutations ($^nP_r$)</th>
                  <th className="py-2.5 px-3 text-emerald-300">Combinations ($^nC_r$)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#050814]/50">
                {PERMUTATION_VS_COMBINATION_GUIDE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 px-3 font-mono font-semibold text-white/80 whitespace-nowrap">
                      {row.criterion}
                    </td>
                    <td className="py-2.5 px-3 text-white/85">
                      {row.permutation.includes('^n') ? (
                        <InlineMath math={row.permutation} />
                      ) : (
                        <FormattedMathText text={row.permutation} />
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-white/85">
                      {row.combination.includes('^n') ? (
                        <InlineMath math={row.combination} />
                      ) : (
                        <FormattedMathText text={row.combination} />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION C: Combination Identity Vault */}
      {(section === 'all' || section === 'comb-identities') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
              SECTION C
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Combination Identity Vault, Stars &amp; Bars, and Derangements
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEAT_SHEET_COMBINATIONS.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white/90">{f.title}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(f.id, f.latex)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white cursor-pointer"
                      title="Copy LaTeX"
                    >
                      {copiedId === f.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onToggleFormulaBookmark(f.id)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-amber-300 cursor-pointer"
                      title="Bookmark"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#090D22] border border-white/5 overflow-x-auto">
                  <BlockMath math={f.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION D: Binomial Theorem Cheat Sheet */}
      {(section === 'all' || section === 'binomial') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-xs font-bold">
              SECTION D
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Binomial Theorem Master Cheat Sheet
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEAT_SHEET_BINOMIAL.map((f) => (
              <div
                key={f.id}
                className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white/90">{f.title}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(f.id, f.latex)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-white cursor-pointer"
                      title="Copy LaTeX"
                    >
                      {copiedId === f.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onToggleFormulaBookmark(f.id)}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-amber-300 cursor-pointer"
                      title="Bookmark"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          formulaBookmarks[f.id] ? 'text-amber-400 fill-amber-400' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#090D22] border border-white/5 overflow-x-auto">
                  <BlockMath math={f.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION E: Counting Strategy Decision Tree */}
      {(section === 'all' || section === 'decision-tree') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5" /> SECTION E
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Counting Strategy Decision Tree &amp; Diagnostic Guide
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DECISION_TREE_NODES.filter((n) => n.recommendation).map((node) => (
              <div
                key={node.id}
                className="p-4 rounded-xl bg-[#050814] border border-cyan-500/20 space-y-2 text-xs"
              >
                <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  <span>{node.recommendation!.technique}</span>
                </div>
                <p className="text-white/75">{node.detail}</p>
                <div className="p-2 rounded bg-[#090D22] border border-white/5 text-[11px] overflow-x-auto">
                  <BlockMath math={node.recommendation!.formulaLatex} />
                </div>
                <div className="text-[11px] text-amber-300/90 font-mono">
                  Example: {node.recommendation!.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION F: 30 High-Priority Conceptual Traps */}
      {(section === 'all' || section === 'traps') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-xs font-bold">
                SECTION F
              </span>
              <h4 className="text-base font-bold text-white font-heading">
                30 High-Priority Conceptual Traps &amp; Exam Blunders
              </h4>
            </div>
            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter traps (e.g. '0!', 'circle', 'stars', 'middle')..."
              className="px-3 py-1.5 rounded-lg bg-[#050814] border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-rose-400 font-mono w-full sm:w-64"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredTraps.map((t, idx) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5 text-xs"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-rose-200 font-semibold">
                      <span className="font-mono text-[10.5px] text-rose-300/70 mr-1.5">
                        #{idx + 1}
                      </span>
                      {t.trap}
                    </div>
                    <div className="text-white/80 leading-relaxed">
                      <strong className="text-emerald-300 font-mono text-[10.5px] uppercase mr-1.5">
                        Fix:
                      </strong>
                      {t.correction}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION G: Final Rapid Recall */}
      {(section === 'all' || section === 'recall') && (
        <div className="p-5 rounded-2xl bg-[#090D22]/90 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> SECTION G
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Final Pre-Exam Rapid Recall Checklist
            </h4>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-white/85">
            {FINAL_RAPID_RECALL.map((bullet, idx) => (
              <li
                key={idx}
                className="p-3 rounded-xl bg-[#050814] border border-white/5 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <FormattedMathText text={bullet} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
