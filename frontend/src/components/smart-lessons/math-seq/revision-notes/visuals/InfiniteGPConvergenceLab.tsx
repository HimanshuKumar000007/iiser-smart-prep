import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum, analyzeInfiniteGP, recurringDecimalFraction } from '../../seqEngine';

export const InfiniteGPConvergenceLab: React.FC = () => {
  const [a, setA] = useState<number>(4);
  const [r, setR] = useState<number>(0.5);
  const [recurringDigits, setRecurringDigits] = useState<string>('3');

  const analysis = analyzeInfiniteGP(a, r);
  const fractionInfo = recurringDecimalFraction(recurringDigits);

  // Remainder at step n=5: R_5 = S_inf - S_5
  const remainder5 = analysis.converges && analysis.infiniteSum !== null
    ? (a * Math.pow(r, 5)) / (1 - r)
    : null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Infinite GP Convergence &amp; Recurring Decimals</h4>
          <p className="text-xs text-slate-400">
            Converges <InlineMath math="\iff |r| < 1" /> with sum <InlineMath math="S_\infty = \frac{a}{1 - r}" />
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setR(0.5)}
            className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-emerald-300"
          >
            r = 0.5 (Decay)
          </button>
          <button
            onClick={() => setR(-0.5)}
            className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-cyan-300"
          >
            r = -0.5 (Alternating)
          </button>
          <button
            onClick={() => setR(1.2)}
            className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-rose-300"
          >
            r = 1.2 (Diverges)
          </button>
        </div>
      </div>

      {/* Convergence Line Visualizer: Real line interval [-2, 2] */}
      <div className="relative w-full aspect-[400/120] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3 p-3">
        <svg viewBox="0 0 400 120" className="w-full h-full select-none">
          {/* Axis line */}
          <line x1={30} y1={60} x2={370} y2={60} stroke="#475569" strokeWidth="2" />

          {/* Convergence Zone: x in [-1, 1] => map [-2, 2] to [30, 370] */}
          {/* -1 is at 30 + (1/4)*340 = 115; +1 is at 30 + (3/4)*340 = 285 */}
          <rect
            x={115}
            y={48}
            width={170}
            height={24}
            fill="rgba(16, 185, 129, 0.2)"
            stroke="#10b981"
            strokeWidth="1.5"
            rx="4"
          />
          <text x={200} y={40} fill="#34d399" fontSize="10" textAnchor="middle" fontWeight="bold">
            Convergence Zone: |r| &lt; 1
          </text>

          {/* Divergence Zones */}
          <text x={70} y={40} fill="#f43f5e" fontSize="9" textAnchor="middle">
            Diverges (r ≤ -1)
          </text>
          <text x={330} y={40} fill="#f43f5e" fontSize="9" textAnchor="middle">
            Diverges (r ≥ 1)
          </text>

          {/* Ticks at -1, 0, 1 */}
          <line x1={115} y1={55} x2={115} y2={65} stroke="#fff" strokeWidth="2" />
          <text x={115} y={80} fill="#fff" fontSize="10" textAnchor="middle">-1</text>

          <line x1={200} y1={55} x2={200} y2={65} stroke="#94a3b8" strokeWidth="1.5" />
          <text x={200} y={80} fill="#94a3b8" fontSize="10" textAnchor="middle">0</text>

          <line x1={285} y1={55} x2={285} y2={65} stroke="#fff" strokeWidth="2" />
          <text x={285} y={80} fill="#fff" fontSize="10" textAnchor="middle">+1</text>

          {/* Selected r indicator */}
          {/* Map r from [-2, 2] to [30, 370] */}
          {(() => {
            const rx = 30 + ((r + 2) / 4) * 340;
            const clampedRx = Math.max(35, Math.min(365, rx));
            return (
              <g>
                <circle cx={clampedRx} cy={60} r="6" fill={analysis.converges ? '#10b981' : '#f43f5e'} />
                <text
                  x={clampedRx}
                  y={105}
                  fill={analysis.converges ? '#34d399' : '#fb7185'}
                  fontSize="11"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  r = {r}
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-3">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Infinite GP Controls</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-sky-400">First Term a: {a}</span>
              <input
                type="range"
                min="1"
                max="10"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-sky-400 mt-1"
              />
            </div>
            <div>
              <span className="text-cyan-400">Common Ratio r: {r}</span>
              <input
                type="range"
                min="-1.5"
                max="1.5"
                step="0.1"
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Convergence Verdict</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Status:</span>
            <span className={analysis.converges ? 'text-emerald-300 font-bold' : 'text-rose-400 font-bold'}>
              {analysis.statusLabel}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Infinite Sum S_∞:</span>
            <span className="text-amber-300 font-bold text-sm">
              {analysis.infiniteSum !== null ? fmtNum(analysis.infiniteSum, 4) : 'Undefined / Diverges'}
            </span>
          </div>
          {remainder5 !== null && (
            <div className="flex justify-between pt-1 border-t border-slate-800 text-[11px]">
              <span className="text-slate-400">Remainder Error after n=5:</span>
              <span className="text-cyan-300 font-bold">R₅ = {fmtNum(remainder5, 4)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bonus Application: Recurring Decimals to Fractions */}
      <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-xs space-y-1">
        <span className="text-amber-300 font-bold font-heading">Application: Recurring Decimal to Exact Fraction</span>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-slate-400 font-mono">0.</span>
          <input
            type="text"
            value={recurringDigits}
            onChange={(e) => setRecurringDigits(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className="w-24 px-2 py-0.5 bg-black/50 border border-white/10 rounded font-mono text-cyan-300 text-center"
            placeholder="3"
          />
          <span className="text-slate-400 font-mono">repeating =</span>
          {fractionInfo && (
            <span className="text-emerald-300 font-mono font-bold">
              {fractionInfo.numerator.toString()} / {fractionInfo.denominator.toString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
