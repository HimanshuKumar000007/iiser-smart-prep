import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const RootCoefficientExplorer: React.FC = () => {
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(-5);
  const [c, setC] = useState<number>(6);

  const S = -b / a;
  const P = c / a;

  // Symmetric expressions
  const sumSq = S * S - 2 * P; // α² + β²
  const sumCube = S * S * S - 3 * P * S; // α³ + β³
  const diffSq = S * S - 4 * P; // (α - β)²
  const recipSum = P !== 0 ? S / P : null; // 1/α + 1/β
  const ratioSum = P !== 0 ? (S * S - 2 * P) / P : null; // α/β + β/α

  // Newton recurrence for power sums: U_n = α^n + β^n
  const u1 = S;
  const u2 = sumSq;
  const u3 = S * u2 - P * u1;
  const u4 = S * u3 - P * u2;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Root-Coefficient (Vieta) &amp; Symmetric Expressions Explorer
          </span>
          <span className="text-[11px] text-white/60">
            Evaluate all symmetric functions of roots <InlineMath math="\alpha, \beta" /> instantly using <InlineMath math="S = -b/a" /> and <InlineMath math="P = c/a" /> without solving the equation
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span>Preset:</span>
          <button
            onClick={() => {
              setA(1);
              setB(-5);
              setC(6);
            }}
            className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
          >
            (1, -5, 6)
          </button>
          <button
            onClick={() => {
              setA(2);
              setB(3);
              setC(-7);
            }}
            className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
          >
            (2, 3, -7)
          </button>
        </div>
      </div>

      {/* Sliders for a, b, c */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between text-xs font-mono">
          <span className="text-white/70">a: {a}</span>
          <input
            type="range"
            min="1"
            max="4"
            value={a}
            onChange={(e) => setA(parseInt(e.target.value, 10))}
            className="w-24 accent-cyan-400"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between text-xs font-mono">
          <span className="text-white/70">b: {b}</span>
          <input
            type="range"
            min="-8"
            max="8"
            value={b}
            onChange={(e) => setB(parseInt(e.target.value, 10))}
            className="w-24 accent-amber-400"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between text-xs font-mono">
          <span className="text-white/70">c: {c}</span>
          <input
            type="range"
            min="-10"
            max="10"
            value={c}
            onChange={(e) => setC(parseInt(e.target.value, 10))}
            className="w-24 accent-emerald-400"
          />
        </div>
      </div>

      {/* Primary Sum & Product Vault */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1">
          <span className="text-[10px] font-mono uppercase text-white/50 block">Sum of Roots (S)</span>
          <div className="text-cyan-300 font-mono text-base font-bold">
            S = α + β = -({b})/{a} = {Number(S.toFixed(2))}
          </div>
          <span className="text-[10.5px] font-mono text-white/60">Formula: -b/a</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-1">
          <span className="text-[10px] font-mono uppercase text-white/50 block">Product of Roots (P)</span>
          <div className="text-amber-300 font-mono text-base font-bold">
            P = αβ = ({c})/{a} = {Number(P.toFixed(2))}
          </div>
          <span className="text-[10.5px] font-mono text-white/60">Formula: c/a</span>
        </div>
      </div>

      {/* Symmetric Expressions Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">α² + β² = S² - 2P</span>
          <div className="text-white font-bold text-sm">{Number(sumSq.toFixed(2))}</div>
          <span className="text-[10px] text-white/60">({S.toFixed(1)})² - 2({P.toFixed(1)})</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">α³ + β³ = S³ - 3PS</span>
          <div className="text-white font-bold text-sm">{Number(sumCube.toFixed(2))}</div>
          <span className="text-[10px] text-white/60">S(S² - 3P)</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">(α - β)² = S² - 4P</span>
          <div className="text-white font-bold text-sm">{Number(diffSq.toFixed(2))}</div>
          <span className="text-[10px] text-white/60">Equals D/a²</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">1/α + 1/β = S/P</span>
          <div className="text-white font-bold text-sm">
            {recipSum !== null ? Number(recipSum.toFixed(2)) : 'Undefined'}
          </div>
          <span className="text-[10px] text-white/60">Valid when P ≠ 0</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">α/β + β/α = (S²-2P)/P</span>
          <div className="text-white font-bold text-sm">
            {ratioSum !== null ? Number(ratioSum.toFixed(2)) : 'Undefined'}
          </div>
          <span className="text-[10px] text-white/60">(α² + β²) / αβ</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
          <span className="text-white/50 block text-[10px]">α⁴ + β⁴ (Newton U₄)</span>
          <div className="text-white font-bold text-sm">{Number(u4.toFixed(2))}</div>
          <span className="text-[10px] text-white/60">S U₃ - P U₂</span>
        </div>
      </div>
    </div>
  );
};
