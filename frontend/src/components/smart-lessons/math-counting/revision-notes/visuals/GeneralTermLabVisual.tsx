import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const GeneralTermLabVisual: React.FC = () => {
  // Preset expressions for coefficient extraction
  const [preset, setPreset] = useState<'standard' | 'radical' | 'constant'>('constant');

  // n and target power k
  const n = preset === 'constant' ? 9 : 8;
  const p = preset === 'constant' ? 2 : 1; // 2x^2
  const q = preset === 'constant' ? -1 : -1; // 1/x

  // T_{r+1} in (ax^p + bx^q)^n => power of x is p(n - r) + q*r = pn - (p - q)r
  // For constant in (2x^2 - 1/x)^9: p=2, q=-1 => 2(9-r) - r = 18 - 3r = 0 => r = 6
  const [selectedR, setSelectedR] = useState<number>(6);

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

  const currentPower = 2 * (9 - selectedR) - selectedR;
  const coeff = nCr(9, selectedR) * Math.pow(2, 9 - selectedR) * Math.pow(-1, selectedR);

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            General Term &amp; Coefficient Extraction Lab
          </span>
          <span className="text-[11px] text-white/60">
            Step-by-step coefficient extraction for <InlineMath math="\left(2x^2 - \frac{1}{x}\right)^9" />.
          </span>
        </div>
      </div>

      {/* Algebraic General Term Formula Box */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center">
        <span className="text-[10px] font-mono uppercase text-amber-300 block">General Term Master Form:</span>
        <div className="overflow-x-auto py-1">
          <BlockMath math="T_{r+1} = {}^nC_r a^{n-r} b^r = {}^9C_r (2x^2)^{9-r} \left(-\frac{1}{x}\right)^r = {}^9C_r \\cdot 2^{9-r} (-1)^r x^{18 - 3r}" />
        </div>
      </div>

      {/* Interactive Slider for r */}
      <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2.5 text-xs font-mono">
        <div className="flex items-center justify-between">
          <span className="text-white/70">Select Term Index r (Term #{selectedR + 1}):</span>
          <span className="text-cyan-300 font-bold text-sm">r = {selectedR} (T_{selectedR + 1})</span>
        </div>

        <input
          type="range"
          min={0}
          max={9}
          value={selectedR}
          onChange={(e) => setSelectedR(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />

        <div className="flex justify-between text-[10px] text-white/40">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={i === selectedR ? 'text-amber-300 font-bold' : ''}>
              r={i}
            </span>
          ))}
        </div>
      </div>

      {/* Dynamic Term Telemetry */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] text-white/50 uppercase block">Power of x</span>
          <div className="text-lg text-white font-bold my-0.5">
            18 − 3({selectedR}) = {currentPower}
          </div>
          {currentPower === 0 && (
            <span className="text-[10px] text-emerald-300 font-bold block">
              ★ Constant Term (Independent of x)!
            </span>
          )}
        </div>

        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] text-white/50 uppercase block">Binomial Coefficient</span>
          <div className="text-lg text-amber-300 font-bold my-0.5">
            ⁹C_{selectedR} = {nCr(9, selectedR)}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] text-white/50 uppercase block">Total Numerical Coefficient</span>
          <div className={`text-lg font-bold my-0.5 ${coeff >= 0 ? 'text-cyan-300' : 'text-rose-300'}`}>
            {coeff}
          </div>
        </div>
      </div>
    </div>
  );
};
