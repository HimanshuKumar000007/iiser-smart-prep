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
  Layers,
  Atom,
} from 'lucide-react';
import {
  BOHR_SCALING_MATRIX,
  SPECTRAL_SERIES_MASTER,
  ATOMS_DECISION_TREE,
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
  | 'scaling-matrix'
  | 'spectral-series'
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
  const [checkedRecall, setCheckedRecall] = useState<Record<number, boolean>>({});

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const toggleRecall = (idx: number) => {
    setCheckedRecall((prev) => ({ ...prev, [idx]: !prev[idx] }));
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
              Atoms Quantum Vault: Scaling Laws, Spectral Limits &amp; 36 Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Vaults' },
            { id: 'scaling-matrix', label: 'C. 14 Bohr Scaling Parameters' },
            { id: 'spectral-series', label: 'D. Spectral Series Master Table' },
            { id: 'decision-tree', label: 'E. Atomic Decision Engine' },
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

      {/* SECTION C: 14 BOHR SCALING PARAMETERS MASTER MATRIX */}
      {(section === 'all' || section === 'scaling-matrix') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                Section C · Core Quantum Mechanics
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                <Atom className="w-4 h-4 text-cyan-400" />
                Bohr Model 14-Parameter Master Scaling Matrix
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Exact power laws for n and Z
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-xs text-left">
              <thead className="bg-white/5 border-b border-white/10 font-mono text-white/70">
                <tr>
                  <th className="p-2.5">Physical Parameter</th>
                  <th className="p-2.5">Symbol</th>
                  <th className="p-2.5">Analytical Formula</th>
                  <th className="p-2.5 text-cyan-300">n-Dependence</th>
                  <th className="p-2.5 text-amber-300">Z-Dependence</th>
                  <th className="p-2.5 text-emerald-300">Hydrogen Ground (n=1, Z=1)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {BOHR_SCALING_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="p-2.5 font-sans font-bold text-white">{row.parameter}</td>
                    <td className="p-2.5 text-amber-300">
                      <InlineMath math={row.symbol} />
                    </td>
                    <td className="p-2.5 text-slate-300">
                      <InlineMath math={row.formula} />
                    </td>
                    <td className="p-2.5 text-cyan-300 font-bold">
                      <InlineMath math={row.nDependence} />
                    </td>
                    <td className="p-2.5 text-amber-300 font-bold">
                      <InlineMath math={row.zDependence} />
                    </td>
                    <td className="p-2.5 text-emerald-300">
                      <InlineMath math={row.hGroundValue} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION D: SPECTRAL SERIES MASTER TABLE */}
      {(section === 'all' || section === 'spectral-series') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-amber-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                Section D · Spectroscopy Vault
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                Spectral Series Master Classification &amp; Extreme Limits
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Lyman, Balmer, Paschen, Brackett, Pfund, Humphreys
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-xs text-left">
              <thead className="bg-white/5 border-b border-white/10 font-mono text-white/70">
                <tr>
                  <th className="p-2.5">Series Name</th>
                  <th className="p-2.5">Base n₁</th>
                  <th className="p-2.5">Upper Levels n₂</th>
                  <th className="p-2.5">EM Spectrum Region</th>
                  <th className="p-2.5 text-cyan-300">Longest λ (First Line)</th>
                  <th className="p-2.5 text-violet-300">Shortest λ (Series Limit)</th>
                  <th className="p-2.5 text-emerald-300">Photon Energy Span</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {SPECTRAL_SERIES_MASTER.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="p-2.5 font-sans font-bold text-white">
                      <div>{row.series}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{row.discoverer}</div>
                    </td>
                    <td className="p-2.5 text-amber-400 font-bold">n₁ = {row.lowerLevel}</td>
                    <td className="p-2.5 text-slate-300">{row.upperLevels}</td>
                    <td className="p-2.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          row.spectralRegion.includes('Ultraviolet')
                            ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                            : row.spectralRegion.includes('Visible')
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {row.spectralRegion}
                      </span>
                    </td>
                    <td className="p-2.5 text-cyan-300">{row.longestWavelength}</td>
                    <td className="p-2.5 text-violet-300 font-bold">{row.seriesLimit}</td>
                    <td className="p-2.5 text-emerald-300">{row.energySpan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION E: ATOMIC PHYSICS PROBLEM-SOLVING DECISION ENGINE */}
      {(section === 'all' || section === 'decision-tree') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                Section E · Strategy Engine
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                <GitFork className="w-4 h-4 text-cyan-400" />
                Atomic Physics Problem-Solving Decision Engine
              </h4>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(ATOMS_DECISION_TREE)
              .filter(([_, node]) => node.recommendation)
              .map(([key, node]) => (
                <div
                  key={key}
                  className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5 text-xs"
                >
                  <div className="font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {node.question}
                  </div>
                  <p className="text-slate-400 text-[11px]">{node.detail}</p>
                  {node.recommendation && (
                    <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/20 space-y-1.5 font-mono">
                      <div className="text-cyan-300 font-bold">
                        Strategy: {node.recommendation.technique}
                      </div>
                      <div className="text-center text-amber-300 py-1 overflow-x-auto">
                        <BlockMath math={node.recommendation.formulaLatex} />
                      </div>
                      <div className="text-[10px] text-slate-300">
                        Exam Example: {node.recommendation.example}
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
        <section className="p-5 rounded-2xl bg-[#070A18] border border-rose-500/20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider block">
                Section F · Error Diagnostics
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                36 High-Yield Concept Traps &amp; Examination Pitfalls
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => setTrapQuery(e.target.value)}
                placeholder="Filter traps (e.g. 'Balmer', 'Larmor', 'closest approach')..."
                className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-rose-500/50 w-64"
              />
              {trapQuery && (
                <button
                  onClick={() => setTrapQuery('')}
                  className="text-xs text-white/50 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[750px] overflow-y-auto pr-1">
            {filteredTraps.map((tr) => (
              <div
                key={tr.id}
                className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-rose-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
                    Trap: {tr.trap}
                  </div>
                  <button
                    onClick={() => handleCopy(tr.id, `${tr.trap}\nCorrection: ${tr.correction}`)}
                    className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition cursor-pointer flex-shrink-0"
                    title="Copy Trap"
                  >
                    {copiedId === tr.id ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>

                {tr.whyWrong && (
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    <span className="text-rose-400/80 font-mono font-semibold">Why wrong: </span>
                    {tr.whyWrong}
                  </p>
                )}

                <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 font-mono text-[11px]">
                  <span className="font-bold">Correction: </span>
                  {tr.correction}
                </div>

                {tr.latex && (
                  <div className="text-center font-mono text-cyan-300 pt-0.5">
                    <InlineMath math={tr.latex} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: 28-POINT PRE-EXAM RAPID RECALL CHECKLIST */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-amber-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                Section G · Final Memory Consolidation
              </span>
              <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                <ListCheck className="w-4 h-4 text-amber-400" />
                28-Point Pre-Exam Rapid Recall Checklist
              </h4>
            </div>
            <div className="text-xs text-amber-300 font-mono">
              {Object.values(checkedRecall).filter(Boolean).length} / {RAPID_RECALL_CHECKLIST.length} Mastered
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {RAPID_RECALL_CHECKLIST.map((point, idx) => {
              const isChecked = !!checkedRecall[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleRecall(idx)}
                  className={`p-2.5 rounded-xl border transition cursor-pointer flex items-start gap-2.5 select-none ${
                    isChecked
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] text-slate-300'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 transition ${
                      isChecked
                        ? 'bg-emerald-500 border-emerald-400 text-black'
                        : 'border-white/20'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION H: IISER IAT HIGH-YIELD QUESTION ARCHETYPES */}
      {(section === 'all' || section === 'high-yield') && (
        <section className="p-5 rounded-2xl bg-[#070A18] border border-cyan-500/20 space-y-4">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
              Section H · Examination Blueprints
            </span>
            <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              IISER IAT High-Yield Question Archetypes
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HIGH_YIELD_IAT_PATTERNS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs"
              >
                <div className="font-bold text-cyan-300 font-heading text-sm">
                  {item.title}
                </div>
                <p className="text-slate-300 leading-relaxed">{item.description}</p>
                <div className="p-2.5 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-cyan-200 font-mono text-[11px]">
                  <span className="font-bold text-cyan-400">Winning Method: </span>
                  {item.keyMethod}
                </div>
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px]">
                  <span className="font-bold text-amber-400">Trap Alert: </span>
                  {item.trapAlert}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
