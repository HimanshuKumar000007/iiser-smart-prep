import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { evaluateOutcomeDistribution } from '../../probEngine';

const OUTCOMES = ['ω₁', 'ω₂', 'ω₃', 'ω₄'];

export const AxiomaticDistExplorerLab: React.FC = () => {
  const [weights, setWeights] = useState<number[]>([0.25, 0.25, 0.25, 0.25]);
  const [selectedA, setSelectedA] = useState<number[]>([0, 2]);
  const [distMode, setDistMode] = useState<'equal' | 'weighted'>('equal');

  const check = useMemo(() => evaluateOutcomeDistribution(weights), [weights]);

  const pA = check.valid ? selectedA.reduce((s, i) => s + weights[i], 0) : null;
  const pAc = pA !== null ? Math.max(0, 1 - pA) : null;

  const normalizeWeights = () => {
    const pos = weights.map((w) => Math.max(0, w));
    const s = pos.reduce((a, b) => a + b, 0);
    if (s <= 0) return;
    setWeights(pos.map((w) => Number((w / s).toFixed(4))));
    setDistMode('weighted');
  };

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Axiomatic Probability and Outcome Distribution Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Verify Axioms I–III (pᵢ ≥ 0, Σpᵢ = 1, P(A) = Σ pᵢ) for both classical equally-likely and general weighted probability models.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setWeights([0.25, 0.25, 0.25, 0.25]);
            setSelectedA([0, 2]);
            setDistMode('equal');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setDistMode('equal');
                setWeights([0.25, 0.25, 0.25, 0.25]);
              }}
              className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${distMode === 'equal' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
            >
              Equally Likely (1/4 each)
            </button>
            <button
              type="button"
              onClick={() => setDistMode('weighted')}
              className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${distMode === 'weighted' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
            >
              Weighted Outcomes
            </button>
          </div>

          <div className="space-y-2">
            {OUTCOMES.map((lbl, idx) => (
              <div key={lbl} className="flex items-center gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setSelectedA((p) => (p.includes(idx) ? p.filter((x) => x !== idx) : [...p, idx].sort()))}
                  className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer ${selectedA.includes(idx) ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
                >
                  {lbl} ∈ A
                </button>
                <input
                  type="number"
                  step={0.05}
                  value={weights[idx]}
                  disabled={distMode === 'equal'}
                  onChange={(e) => {
                    const nv = Number(e.target.value);
                    setWeights((p) => p.map((w, i) => (i === idx ? nv : w)));
                  }}
                  className="flex-1 rounded-lg bg-[#070B18] border border-white/15 px-2.5 py-1.5 text-white text-right disabled:opacity-50"
                />
              </div>
            ))}
          </div>

          {!check.valid ? (
            <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{check.error}</span>
              </div>
              <button
                type="button"
                onClick={normalizeWeights}
                className="w-full py-1.5 rounded-lg bg-rose-500/30 hover:bg-rose-500/40 font-bold text-white cursor-pointer"
              >
                Normalize Weights Explicitly (wᵢ / Σw)
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Valid distribution: all pᵢ ≥ 0 and P(S) = Σpᵢ = {check.sum.toFixed(4)} = 1.</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="space-y-2 rounded-2xl bg-[#070B18] border border-white/10 p-4">
            <div className="text-[10.5px] font-mono uppercase text-slate-400">Outcome Probability Distribution</div>
            {OUTCOMES.map((lbl, idx) => {
              const w = Math.max(0, weights[idx]);
              const inA = selectedA.includes(idx);
              return (
                <div key={lbl} className="space-y-1 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className={inA ? 'text-cyan-300 font-bold' : 'text-slate-300'}>{lbl} {inA ? '(in Event A)' : ''}</span>
                    <span className="text-white">{w.toFixed(3)}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                    <div className={`h-full ${inA ? 'bg-cyan-400' : 'bg-slate-500'}`} style={{ width: `${Math.min(100, w * 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
              <div className="text-[10px] font-mono text-cyan-300 uppercase">P(A)</div>
              <div className="text-lg font-extrabold text-white font-mono">{pA !== null ? pA.toFixed(3) : 'Invalid'}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono text-amber-300 uppercase">P(Aᶜ) = 1 − P(A)</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono">{pAc !== null ? pAc.toFixed(3) : 'Invalid'}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">P(S)</div>
              <div className="text-lg font-extrabold text-emerald-300 font-mono">{check.valid ? '1.000' : check.sum.toFixed(3)}</div>
            </div>
          </div>

          <BlockMath math={pA !== null ? String.raw`P(A) = \sum_{\omega_i \in A} p_i = ${pA.toFixed(3)}, \qquad P(A^c) = 1 - ${pA.toFixed(3)} = ${pAc?.toFixed(3)}` : String.raw`\text{Fix weights so } p_i \ge 0 \text{ and } \sum p_i = 1.`} />
        </div>
      </div>
    </div>
  );
};
