import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const CombinationSelectionVisual: React.FC = () => {
  const [n, setN] = useState<number>(5);
  const [r, setR] = useState<number>(3);

  const safeR = Math.min(r, n);

  // Compute nPr and nCr
  const computeCombinatorics = () => {
    let p = 1;
    for (let i = 0; i < safeR; i++) p *= n - i;

    let rFact = 1;
    for (let i = 1; i <= safeR; i++) rFact *= i;

    const c = Math.round(p / rFact);
    return { p, c, rFact };
  };

  const { p, c, rFact } = computeCombinatorics();

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
            Permutations vs Combinations — The Structural Bridge
          </span>
          <span className="text-[11px] text-white/60">
            Every unordered selection of r items creates exactly r! distinct ordered permutations: <InlineMath math="{}^nP_r = {}^nC_r \times r!" />.
          </span>
        </div>
      </div>

      {/* Sliders for n and r */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Total items (n):</span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={2}
              max={7}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-24 accent-amber-400"
            />
            <strong className="text-amber-300 w-4 text-right">{n}</strong>
          </div>
        </label>
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Selected items (r):</span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={n}
              value={safeR}
              onChange={(e) => setR(Number(e.target.value))}
              className="w-24 accent-emerald-400"
            />
            <strong className="text-emerald-300 w-4 text-right">{safeR}</strong>
          </div>
        </label>
      </div>

      {/* Side-by-side Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        {/* Permutation */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1">
          <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">
            Permutations (Order Matters)
          </span>
          <div className="text-2xl font-mono font-bold text-white">{p}</div>
          <div className="text-xs font-mono text-amber-300">
            <InlineMath math={`{}^{${n}}P_{${safeR}} = \\frac{${n}!}{${n - safeR}!}`} />
          </div>
        </div>

        {/* Combination */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-1">
          <span className="text-[10px] font-mono uppercase text-emerald-300 font-bold block">
            Combinations (Order Irrelevant)
          </span>
          <div className="text-2xl font-mono font-bold text-white">{c}</div>
          <div className="text-xs font-mono text-emerald-300">
            <InlineMath math={`{}^{${n}}C_{${safeR}} = \\frac{${n}!}{${safeR}!(${n - safeR}!)}`} />
          </div>
        </div>

        {/* Structural Link */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1">
          <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold block">
            Arrangements per Group
          </span>
          <div className="text-2xl font-mono font-bold text-white">{rFact}</div>
          <div className="text-xs font-mono text-cyan-300">
            <InlineMath math={`r! = ${safeR}! = ${rFact}`} />
          </div>
        </div>
      </div>

      {/* Concrete Concrete Visual Illustration */}
      <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs">
        <span className="text-[10px] font-mono uppercase text-white/50 block">Micro-Illustration for r = 3 (e.g. A, B, C):</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
          <div className="p-2.5 rounded-lg bg-[#050814] border border-emerald-500/20 text-emerald-300">
            1 Combination: {'{A, B, C}'}
          </div>
          <div className="p-2.5 rounded-lg bg-[#050814] border border-amber-500/20 text-amber-300">
            6 Permutations: ABC, ACB, BAC, BCA, CAB, CBA
          </div>
        </div>
      </div>
    </div>
  );
};
