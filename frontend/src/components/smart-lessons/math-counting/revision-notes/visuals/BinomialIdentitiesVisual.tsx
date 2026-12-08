import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const BinomialIdentitiesVisual: React.FC = () => {
  const [xVal, setXVal] = useState<number>(0.02);
  const approxN = 5;

  // (1 + x)^n actual vs approx
  const exact = Math.pow(1 + xVal, approxN);
  const approx1 = 1 + approxN * xVal;
  const approx2 = 1 + approxN * xVal + (approxN * (approxN - 1) / 2) * Math.pow(xVal, 2);

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Binomial Approximation &amp; Remainder Arithmetic Studio
          </span>
          <span className="text-[11px] text-white/60">
            For small |x| ≪ 1: (1 + x)ⁿ ≈ 1 + nx; plus modular remainder identification.
          </span>
        </div>
      </div>

      {/* Approximation Slider & Comparison */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-3 text-xs font-mono">
        <div className="flex items-center justify-between">
          <span className="text-cyan-300 font-bold">Small-x Linear &amp; Quadratic Approximation for (1 + x)⁵</span>
          <span className="text-white/70">x = {xVal.toFixed(3)}</span>
        </div>

        <input
          type="range"
          min={0.005}
          max={0.08}
          step={0.005}
          value={xVal}
          onChange={(e) => setXVal(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
          <div className="p-2.5 rounded-lg bg-[#050814] border border-white/10">
            <span className="text-[10px] text-white/50 block">Exact (1 + x)⁵</span>
            <div className="text-sm font-bold text-white mt-1">{exact.toFixed(6)}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#050814] border border-white/10">
            <span className="text-[10px] text-cyan-300 block">1st Order: 1 + 5x</span>
            <div className="text-sm font-bold text-cyan-300 mt-1">{approx1.toFixed(6)}</div>
            <span className="text-[9.5px] text-white/50">Diff: {Math.abs(exact - approx1).toFixed(6)}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#050814] border border-emerald-500/30">
            <span className="text-[10px] text-emerald-300 block">2nd Order: 1 + 5x + 10x²</span>
            <div className="text-sm font-bold text-emerald-300 mt-1">{approx2.toFixed(6)}</div>
            <span className="text-[9.5px] text-emerald-400">Diff: {Math.abs(exact - approx2).toFixed(7)}</span>
          </div>
        </div>
      </div>

      {/* Remainder Arithmetic Technique */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-2 text-xs">
        <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">
          Divisibility &amp; Modular Remainder Pattern
        </span>
        <div className="font-mono text-white/85">
          <InlineMath math="7^{100} \\pmod{25} = (49)^{50} = (50 - 1)^{50} = \sum_{r=0}^{50} {}^{50}C_r (50)^{50-r} (-1)^r" />
        </div>
        <p className="text-white/70 font-sans leading-relaxed pt-1">
          Every term with power of 50 is divisible by $50 \implies$ divisible by $25$, leaving ONLY the last term $(-1)^{50} = 1$. Hence $7^{100} \equiv 1 \pmod{25}$.
        </p>
      </div>
    </div>
  );
};
