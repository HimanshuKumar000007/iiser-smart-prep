import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { BayesCategoryInput, computeBayesPartition } from '../../probEngine';

const DEFAULT_PART: BayesCategoryInput[] = [
  { id: 'B1', label: 'Machine M₁ (B₁)', prior: 0.6, likelihood: 0.02 },
  { id: 'B2', label: 'Machine M₂ (B₂)', prior: 0.4, likelihood: 0.05 },
];

export const TotalProbPartitionLab: React.FC = () => {
  const [categories, setCategories] = useState<BayesCategoryInput[]>(DEFAULT_PART);

  const res = useMemo(() => computeBayesPartition(categories), [categories]);

  const normalizePriors = () => {
    const pos = categories.map((c) => Math.max(0, c.prior));
    const s = pos.reduce((a, b) => a + b, 0);
    if (s <= 0) return;
    setCategories(categories.map((c, i) => ({ ...c, prior: Number((pos[i] / s).toFixed(4)) })));
  };

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 12
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Total Probability and Partition Studio
          </h3>
          <p className="text-xs text-slate-400">
            Configure 2–5 partition categories B₁…Bₙ, verify priors sum to 1, and inspect each P(Bᵢ)P(A | Bᵢ) contribution to P(A).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCategories(DEFAULT_PART)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-2.5">
          {categories.map((cat, idx) => (
            <div key={cat.id} className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={cat.label}
                  onChange={(e) => setCategories((p) => p.map((c, i) => (i === idx ? { ...c, label: e.target.value } : c)))}
                  className="bg-transparent font-bold text-white border-b border-white/10 focus:outline-none flex-1"
                />
                {categories.length > 2 && (
                  <button type="button" onClick={() => setCategories((p) => p.filter((_, i) => i !== idx))} className="text-rose-300 hover:text-rose-200 cursor-pointer" aria-label="Remove category">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 block">Prior P(Bᵢ)</span>
                  <input type="number" step={0.05} min={0} max={1} value={cat.prior} onChange={(e) => setCategories((p) => p.map((c, i) => (i === idx ? { ...c, prior: Number(e.target.value) } : c)))} className="w-full mt-0.5 rounded-lg bg-[#050814] border border-white/15 px-2 py-1 text-cyan-300" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Conditional P(A | Bᵢ)</span>
                  <input type="number" step={0.01} min={0} max={1} value={cat.likelihood} onChange={(e) => setCategories((p) => p.map((c, i) => (i === idx ? { ...c, likelihood: Number(e.target.value) } : c)))} className="w-full mt-0.5 rounded-lg bg-[#050814] border border-white/15 px-2 py-1 text-amber-300" />
                </div>
              </div>
            </div>
          ))}

          {categories.length < 5 && (
            <button
              type="button"
              onClick={() => setCategories((p) => [...p, { id: `B${p.length + 1}`, label: `Category B${p.length + 1}`, prior: 0.1, likelihood: 0.1 }])}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Category (max 5)
            </button>
          )}

          {!res.valid && res.error && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{res.error}</span>
              </div>
              {Math.abs(res.priorSum - 1) > 1e-4 && (
                <button type="button" onClick={normalizePriors} className="w-full py-1.5 rounded-lg bg-rose-500/30 font-bold text-white cursor-pointer">
                  Normalize Priors (P(Bᵢ) / ΣP)
                </button>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl bg-[#070B18] border border-white/10 p-4 space-y-2.5 text-xs font-mono">
            <div className="text-[10.5px] uppercase text-slate-400">Weighted Contributions P(Bᵢ ∩ A) = P(Bᵢ)·P(A | Bᵢ)</div>
            {res.categories.map((c) => {
              const share = res.totalEvidenceProb > 0 ? (c.jointProb / res.totalEvidenceProb) * 100 : 0;
              return (
                <div key={c.id} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-white">{c.label}</span>
                    <span className="text-cyan-300">{c.jointProb.toFixed(4)} ({share.toFixed(1)}% of A)</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-cyan-400" style={{ width: `${Math.min(100, share)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
              <div className="text-[10px] font-mono text-emerald-300 uppercase">Total P(A)</div>
              <div className="text-xl font-extrabold text-white font-mono">{res.valid ? res.totalEvidenceProb.toFixed(4) : 'Invalid'}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Total P(Aᶜ) = 1 − P(A)</div>
              <div className="text-xl font-extrabold text-amber-300 font-mono">{res.valid ? (1 - res.totalEvidenceProb).toFixed(4) : 'Invalid'}</div>
            </div>
          </div>

          {res.valid && (
            <BlockMath math={String.raw`P(A) = \sum_{i} P(B_i)P(A \mid B_i) = \boxed{${res.totalEvidenceProb.toFixed(4)}}`} />
          )}
        </div>
      </div>
    </div>
  );
};
