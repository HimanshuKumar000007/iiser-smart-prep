import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const BinomialExpansionBuilder: React.FC = () => {
  const [n, setN] = useState<number>(4);
  const [sign, setSign] = useState<'+' | '-'>('+');

  const nCr = (n: number, r: number): number => {
    if (r < 0 || r > n) return 0;
    let num = 1;
    let den = 1;
    for (let i = 0; i < r; i++) {
      num *= n - i;
      den *= i + 1;
    }
    return Math.round(num / den);
  };

  const terms = Array.from({ length: n + 1 }, (_, r) => {
    const coeff = nCr(n, r);
    const aPow = n - r;
    const bPow = r;
    const isNeg = sign === '-' && r % 2 === 1;

    let aTerm = aPow === 0 ? '' : aPow === 1 ? 'a' : `a^{${aPow}}`;
    let bTerm = bPow === 0 ? '' : bPow === 1 ? 'b' : `b^{${bPow}}`;
    const coeffStr = coeff === 1 && (aTerm || bTerm) ? '' : `${coeff}`;
    const signPrefix = r === 0 ? (isNeg ? '-' : '') : isNeg ? ' - ' : ' + ';

    return {
      r,
      coeff,
      aPow,
      bPow,
      rendered: `${signPrefix}${coeffStr}${aTerm}${bTerm}`,
      termLabel: `T_{${r + 1}}`,
    };
  });

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Binomial Expansion Builder — <InlineMath math={`(a ${sign} b)^${n}`} />
          </span>
          <span className="text-[11px] text-white/60">
            Total terms: n + 1 = {n + 1}. In each term, exponent of a decreases while exponent of b increases, maintaining constant sum n.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSign('+')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              sign === '+' ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            (a + b)ⁿ
          </button>
          <button
            onClick={() => setSign('-')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              sign === '-' ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            (a − b)ⁿ
          </button>
        </div>
      </div>

      {/* Exponent Slider */}
      <div className="flex items-center justify-between bg-[#090D22] px-4 py-2 rounded-xl border border-white/10 text-xs font-mono">
        <span className="text-white/70">Binomial Exponent n:</span>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={6}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-36 accent-amber-400"
          />
          <strong className="text-amber-300 text-sm w-4">{n}</strong>
        </div>
      </div>

      {/* Full Expansion Box */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center">
        <span className="text-[10px] font-mono uppercase text-white/50 block">Algebraic Expansion:</span>
        <div className="overflow-x-auto py-1">
          <BlockMath math={`(a ${sign} b)^{${n}} = ${terms.map((t) => t.rendered).join('')}`} />
        </div>
      </div>

      {/* Term-by-Term Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center font-mono text-xs">
        {terms.map((t) => (
          <div key={t.r} className="p-2.5 rounded-lg bg-[#050814] border border-white/10 space-y-1">
            <span className="text-[10px] text-cyan-300 font-bold block">{t.termLabel}</span>
            <div className="text-sm text-amber-300 font-bold">
              {sign === '-' && t.r % 2 === 1 ? -t.coeff : t.coeff}
            </div>
            <div className="text-[10px] text-white/60">
              a^{t.aPow} · b^{t.bPow}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
