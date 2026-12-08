import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

const FACTORIAL_TABLE: Array<{ n: number; val: number; primeFactors: string; zeros: number }> = [
  { n: 0, val: 1, primeFactors: '1', zeros: 0 },
  { n: 1, val: 1, primeFactors: '1', zeros: 0 },
  { n: 2, val: 2, primeFactors: '2^1', zeros: 0 },
  { n: 3, val: 6, primeFactors: '2^1 \\cdot 3^1', zeros: 0 },
  { n: 4, val: 24, primeFactors: '2^3 \\cdot 3^1', zeros: 0 },
  { n: 5, val: 120, primeFactors: '2^3 \\cdot 3^1 \\cdot 5^1', zeros: 1 },
  { n: 6, val: 720, primeFactors: '2^4 \\cdot 3^2 \\cdot 5^1', zeros: 1 },
  { n: 7, val: 5040, primeFactors: '2^4 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1', zeros: 1 },
  { n: 8, val: 40320, primeFactors: '2^7 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1', zeros: 1 },
  { n: 9, val: 362880, primeFactors: '2^7 \\cdot 3^4 \\cdot 5^1 \\cdot 7^1', zeros: 1 },
  { n: 10, val: 3628800, primeFactors: '2^8 \\cdot 3^4 \\cdot 5^2 \\cdot 7^1', zeros: 2 },
];

export const FactorialExpansionVisual: React.FC = () => {
  const [selectedN, setSelectedN] = useState<number>(5);
  const active = FACTORIAL_TABLE[selectedN] || FACTORIAL_TABLE[5];

  // Legendre trailing zeros for any input n
  const computeTrailingZeros = (num: number) => {
    let count = 0;
    let power = 5;
    while (power <= num) {
      count += Math.floor(num / power);
      power *= 5;
    }
    return count;
  };

  const [legendreN, setLegendreN] = useState<number>(100);
  const zeros100 = computeTrailingZeros(legendreN);

  return (
    <div className="space-y-4">
      {/* Interactive Factorial Product Expansion */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            Factorial Expansion &amp; Cancellation Visualizer
          </span>
          <div className="flex flex-wrap gap-1">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                onClick={() => setSelectedN(num)}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  selectedN === num
                    ? 'bg-amber-500 text-black'
                    : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
                }`}
              >
                {num}!
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-white/50 block mb-1">Product Expansion</span>
            <div className="font-mono text-sm text-white font-bold truncate">
              {active.n === 0 ? '0! = 1 (by empty product convention)' : `${active.n}! = ${Array.from({ length: active.n }, (_, i) => active.n - i).join(' × ')}`}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">Evaluated Value</span>
            <div className="font-mono text-sm text-cyan-300 font-bold">
              {active.val.toLocaleString()}
            </div>
            <span className="text-[10px] text-white/50 font-mono">Trailing zeros: {active.zeros}</span>
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-emerald-300 block mb-1">Prime Factorization</span>
            <div className="overflow-x-auto py-0.5">
              <InlineMath math={active.primeFactors} />
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#090D22] border border-amber-500/25 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-mono text-white/80">
            Cancellation Shortcut: <InlineMath math={`\\frac{${active.n + 2}!}{${active.n}!} = (${active.n + 2})(${active.n + 1}) = ${(active.n + 2) * (active.n + 1)}`} />
          </span>
          <span className="text-amber-300 text-[11px] font-mono">Expand only the difference terms!</span>
        </div>
      </div>

      {/* Legendre Formula for Trailing Zeros */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
              Legendre's Formula — Trailing Zeros in <InlineMath math="n!" />
            </span>
            <span className="text-[11px] text-white/60">
              Exponent of 5 strictly controls trailing zeros: <InlineMath math="E_5(n!) = \sum_{k=1}^\infty \lfloor n / 5^k \rfloor" />.
            </span>
          </div>

          <label className="flex items-center gap-2 text-xs font-mono bg-[#090D22] px-3 py-1.5 rounded-lg border border-white/10">
            <span className="text-white/70">n =</span>
            <input
              type="number"
              min={1}
              max={1000}
              value={legendreN}
              onChange={(e) => setLegendreN(Math.max(1, Math.min(1000, Number(e.target.value))))}
              className="w-16 bg-transparent text-amber-300 font-bold focus:outline-none"
            />
          </label>
        </div>

        <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-xs font-mono">
          <div className="text-white/85">
            <InlineMath
              math={`E_5(${legendreN}!) = \\lfloor ${legendreN}/5 \\rfloor + \\lfloor ${legendreN}/25 \\rfloor + \\lfloor ${legendreN}/125 \\rfloor + \\lfloor ${legendreN}/625 \\rfloor`}
            />
          </div>
          <div className="text-emerald-300 font-bold text-sm">
            = {Math.floor(legendreN / 5)} + {Math.floor(legendreN / 25)} + {Math.floor(legendreN / 125)} + {Math.floor(legendreN / 625)} = {zeros100} trailing zeros
          </div>
          <p className="text-[11px] text-white/65 font-sans">
            Because factor 2 appears far more abundantly than factor 5 in any consecutive integer product, the count of 10s ($2 \times 5$) is determined completely by the exponent of 5.
          </p>
        </div>
      </div>
    </div>
  );
};
