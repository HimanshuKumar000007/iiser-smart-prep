import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const MiddleTermsRibbonVisual: React.FC = () => {
  const [n, setN] = useState<number>(6);

  const totalTerms = n + 1;
  const isEven = n % 2 === 0;
  const m = Math.floor(n / 2);

  // If n = 2m (even), middle term is T_{m+1}
  // If n = 2m + 1 (odd), middle terms are T_{m+1} and T_{m+2}
  const middleIndices = isEven ? [m] : [m, m + 1];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Binomial Middle Term Ribbon (Horizontal Term Flow)
          </span>
          <span className="text-[11px] text-white/60">
            Even exponent n has 1 middle term; Odd exponent n has 2 symmetric middle terms.
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono bg-[#090D22] px-3 py-1.5 rounded-lg border border-white/10">
          <span className="text-white/70">Exponent n =</span>
          <input
            type="range"
            min={1}
            max={9}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-24 accent-amber-400"
          />
          <strong className="text-amber-300 w-4 text-right">{n}</strong>
        </div>
      </div>

      {/* Horizontal Term Sequence Ribbon */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-white/60">Expansion terms for (a + b)^{n} ({totalTerms} formal terms):</span>
          <span className={isEven ? 'text-amber-300 font-bold' : 'text-cyan-300 font-bold'}>
            {isEven ? '1 Middle Term' : '2 Middle Terms'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 overflow-x-auto py-2">
          {Array.from({ length: totalTerms }).map((_, idx) => {
            const isMid = middleIndices.includes(idx);
            return (
              <div
                key={idx}
                className={`px-3 py-2 rounded-xl text-center font-mono transition-all ${
                  isMid
                    ? isEven
                      ? 'bg-amber-500 text-black font-bold scale-105 shadow-md shadow-amber-500/20'
                      : 'bg-cyan-500 text-black font-bold scale-105 shadow-md shadow-cyan-500/20'
                    : 'bg-[#090D22] text-white/75 border border-white/10'
                }`}
              >
                <div className="text-[10px] opacity-80 uppercase block">Term</div>
                <div className="text-sm font-bold">T_{idx + 1}</div>
                <div className="text-[9.5px] opacity-80">r = {idx}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Formal Middle Term Expression Card */}
      <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 text-xs font-mono space-y-1.5 text-center">
        <span className="text-[10px] uppercase text-white/50 block">Middle Term Formula:</span>
        <div className="overflow-x-auto py-1">
          {isEven ? (
            <BlockMath math={`T_{\\frac{${n}}{2} + 1} = T_{${m + 1}} = {}^{${n}}C_{${m}} a^{${m}} b^{${m}}`} />
          ) : (
            <BlockMath
              math={`T_{\\frac{${n}+1}{2}} = T_{${m + 1}} = {}^{${n}}C_{${m}} a^{${m + 1}} b^{${m}} \\quad \\text{and} \\quad T_{\\frac{${n}+3}{2}} = T_{${m + 2}} = {}^{${n}}C_{${m + 1}} a^{${m}} b^{${m + 1}}`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
