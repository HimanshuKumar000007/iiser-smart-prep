import React, { useState } from 'react';
import { Layers, RefreshCw, Sparkles, Check, Sliders, Calculator } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

function computeNCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - i + 1)) / i;
  return Math.round(c);
}

export function BinomialExpansionBuilder() {
  const [n, setN] = useState<number>(4);
  const [expansionType, setExpansionType] = useState<'plus' | 'minus' | 'one_plus_x' | 'one_minus_x'>('plus');
  const [coeffA, setCoeffA] = useState<number>(1);
  const [coeffB, setCoeffB] = useState<number>(1);

  const handleReset = () => {
    setN(4);
    setExpansionType('plus');
    setCoeffA(1);
    setCoeffB(1);
  };

  // Generate terms
  const terms = Array.from({ length: n + 1 }).map((_, r) => {
    const nCr = computeNCr(n, r);
    const powerA = n - r;
    const powerB = r;
    const sign = (expansionType === 'minus' || expansionType === 'one_minus_x') && r % 2 === 1 ? -1 : 1;
    const numericalCoeff = sign * nCr * Math.pow(coeffA, powerA) * Math.pow(coeffB, powerB);

    return {
      r,
      nCr,
      powerA,
      powerB,
      sign,
      numericalCoeff,
    };
  });

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Binomial Theorem Expansion & Term Engine
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Expansion Type Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setExpansionType('plus')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              expansionType === 'plus'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            (a + b)ⁿ
          </button>
          <button
            onClick={() => setExpansionType('minus')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              expansionType === 'minus'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            (a − b)ⁿ (Alternating)
          </button>
          <button
            onClick={() => setExpansionType('one_plus_x')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              expansionType === 'one_plus_x'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            (1 + x)ⁿ
          </button>
          <button
            onClick={() => setExpansionType('one_minus_x')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              expansionType === 'one_minus_x'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            (1 − x)ⁿ
          </button>
        </div>

        {/* Sliders for Index n and Coefficients */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/70">Binomial Power (n):</span>
              <span className="font-bold text-amber-300 text-base">{n}</span>
            </div>
            <input
              type="range"
              min={0}
              max={7}
              value={n}
              onChange={(e) => setN(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[11px] text-white/40 font-mono block">
              Total Terms = n + 1 = <strong className="text-white/80">{n + 1}</strong>
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/70">Coefficient of 1st Term:</span>
              <span className="font-bold text-cyan-300 text-base">{coeffA}</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              value={coeffA}
              onChange={(e) => setCoeffA(parseInt(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <span className="text-[11px] text-white/40 font-mono block">
              Leading multiplier
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/70">Coefficient of 2nd Term:</span>
              <span className="font-bold text-emerald-300 text-base">{coeffB}</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              value={coeffB}
              onChange={(e) => setCoeffB(parseInt(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <span className="text-[11px] text-white/40 font-mono block">
              Second multiplier
            </span>
          </div>
        </div>

        {/* Full Symbolic Expansion Banner */}
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-white/40 border-b border-white/5 pb-2">
            <span>Expanded Algebraic Expression</span>
            <span className="text-amber-400">Total Terms: {n + 1}</span>
          </div>
          <div className="py-2 overflow-x-auto text-center">
            <div className="inline-block text-amber-300 font-mono text-sm sm:text-base leading-relaxed">
              {terms.map((t, idx) => {
                const isFirst = idx === 0;
                const signStr = isFirst ? (t.numericalCoeff < 0 ? '− ' : '') : (t.numericalCoeff < 0 ? ' − ' : ' + ');
                const absCoeff = Math.abs(t.numericalCoeff);
                const coeffStr = absCoeff === 1 && (t.powerA > 0 || t.powerB > 0) ? '' : absCoeff;

                let varStr = '';
                if (expansionType === 'plus' || expansionType === 'minus') {
                  if (t.powerA > 0) varStr += `a${t.powerA > 1 ? `^{${t.powerA}}` : ''}`;
                  if (t.powerB > 0) varStr += `b${t.powerB > 1 ? `^{${t.powerB}}` : ''}`;
                } else {
                  if (t.powerB > 0) varStr += `x${t.powerB > 1 ? `^{${t.powerB}}` : ''}`;
                }

                return (
                  <span key={idx}>
                    <InlineMath math={`${signStr}${coeffStr}${varStr || '1'}`} />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Table of Terms */}
        <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
          <span className="text-xs font-mono uppercase text-white/50 block font-bold">
            Term Breakdown Table (General Term T_{'{r+1}'})
          </span>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-white/40">
                  <th className="py-2 px-3">Term</th>
                  <th className="py-2 px-3">Index r</th>
                  <th className="py-2 px-3">Binomial Coeff ⁿCᵣ</th>
                  <th className="py-2 px-3">Powers (aⁿ⁻ʳ, bʳ)</th>
                  <th className="py-2 px-3 text-right">Simplified Coefficient</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {terms.map((t) => (
                  <tr key={t.r} className="hover:bg-white/[0.02]">
                    <td className="py-2 px-3 font-bold text-amber-300">T_{t.r + 1}</td>
                    <td className="py-2 px-3 text-white/70">{t.r}</td>
                    <td className="py-2 px-3 text-cyan-300">
                      <InlineMath math={`{}^{${n}}C_{${t.r}} = ${t.nCr}`} />
                    </td>
                    <td className="py-2 px-3 text-white/60">
                      a^{t.powerA} · b^{t.powerB} (Sum = {t.powerA + t.powerB})
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-white">
                      {t.numericalCoeff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
