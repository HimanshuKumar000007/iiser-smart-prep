import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const QuadraticFormationLab: React.FC = () => {
  const [r1, setR1] = useState<number>(2);
  const [r2, setR2] = useState<number>(3);
  const [transMode, setTransMode] = useState<'shift' | 'scale' | 'recip' | 'negate' | 'square'>('shift');
  const [k, setK] = useState<number>(2);

  const S = r1 + r2;
  const P = r1 * r2;

  let transR1 = r1;
  let transR2 = r2;
  let transName = '';
  let transRule = '';

  if (transMode === 'shift') {
    transR1 = r1 + k;
    transR2 = r2 + k;
    transName = `Roots shifted by +${k}: α + ${k}, β + ${k}`;
    transRule = `S' = S + 2k, \\quad P' = P + kS + k^2`;
  } else if (transMode === 'scale') {
    transR1 = r1 * k;
    transR2 = r2 * k;
    transName = `Roots scaled by ${k}: ${k}α, ${k}β`;
    transRule = `S' = kS, \\quad P' = k^2 P`;
  } else if (transMode === 'recip') {
    transR1 = r1 !== 0 ? 1 / r1 : 0;
    transR2 = r2 !== 0 ? 1 / r2 : 0;
    transName = 'Reciprocal roots: 1/α, 1/β';
    transRule = `S' = \\frac{S}{P}, \\quad P' = \\frac{1}{P}`;
  } else if (transMode === 'negate') {
    transR1 = -r1;
    transR2 = -r2;
    transName = 'Opposite roots: -α, -β';
    transRule = `S' = -S, \\quad P' = P`;
  } else if (transMode === 'square') {
    transR1 = r1 * r1;
    transR2 = r2 * r2;
    transName = 'Squared roots: α², β²';
    transRule = `S' = S^2 - 2P, \\quad P' = P^2`;
  }

  const S_prime = transR1 + transR2;
  const P_prime = transR1 * transR2;

  const formatEq = (sumVal: number, prodVal: number): string => {
    const sStr = Number(sumVal.toFixed(2)).toString();
    const pStr = Number(prodVal.toFixed(2)).toString();
    const midSign = sumVal >= 0 ? '-' : '+';
    const midPart = Math.abs(sumVal) === 1 ? 'x' : `${Math.abs(Number(sStr))}x`;
    const endSign = prodVal >= 0 ? '+' : '-';
    const endPart = Math.abs(Number(pStr)).toString();
    return `x^2 ${midSign} ${midPart} ${endSign} ${endPart} = 0`;
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Quadratic Formation &amp; Transformed Roots Lab
          </span>
          <span className="text-[11px] text-white/60">
            Construct <InlineMath math="x^2 - Sx + P = 0" /> from base roots and observe transformed root polynomials
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(
            [
              ['shift', 'α + k'],
              ['scale', 'kα'],
              ['recip', '1/α'],
              ['negate', '-α'],
              ['square', 'α²'],
            ] as const
          ).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setTransMode(key)}
              className={`px-2 py-1 rounded text-xs font-mono transition cursor-pointer ${
                transMode === key
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Root Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between">
          <span className="text-white/70">Root α: {r1}</span>
          <input
            type="range"
            min="-5"
            max="5"
            value={r1}
            onChange={(e) => setR1(parseInt(e.target.value, 10))}
            className="w-24 accent-cyan-400"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between">
          <span className="text-white/70">Root β: {r2}</span>
          <input
            type="range"
            min="-5"
            max="5"
            value={r2}
            onChange={(e) => setR2(parseInt(e.target.value, 10))}
            className="w-24 accent-amber-400"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between">
          <span className="text-white/70">Parameter k: {k}</span>
          <input
            type="range"
            min="1"
            max="4"
            value={k}
            onChange={(e) => setK(parseInt(e.target.value, 10))}
            className="w-24 accent-purple-400"
          />
        </div>
      </div>

      {/* Comparison: Base Equation vs Transformed Equation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
        {/* Base Equation */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2">
          <span className="text-[10px] uppercase text-cyan-300 font-bold block">
            Base Equation (Roots α = {r1}, β = {r2}):
          </span>
          <div className="p-2 rounded bg-[#050814] text-center">
            <BlockMath math={formatEq(S, P)} />
          </div>
          <div className="flex items-center justify-between text-white/70 text-[11px]">
            <span>Sum S = {S}</span>
            <span>Product P = {P}</span>
          </div>
        </div>

        {/* Transformed Equation */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-2">
          <span className="text-[10px] uppercase text-amber-300 font-bold block">
            {transName}:
          </span>
          <div className="p-2 rounded bg-[#050814] text-center">
            <BlockMath math={formatEq(S_prime, P_prime)} />
          </div>
          <div className="flex items-center justify-between text-white/70 text-[11px]">
            <span>S' = {Number(S_prime.toFixed(2))}</span>
            <span>P' = {Number(P_prime.toFixed(2))}</span>
          </div>
          <div className="text-[10.5px] text-white/50 pt-1 border-t border-white/5">
            Rule: <InlineMath math={transRule} />
          </div>
        </div>
      </div>
    </div>
  );
};
