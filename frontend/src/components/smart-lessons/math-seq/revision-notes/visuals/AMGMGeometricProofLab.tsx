import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, amGmPairComparison } from '../../seqEngine';

export const AMGMGeometricProofLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(7);
  const [optK, setOptK] = useState<number>(9);
  const [optX, setOptX] = useState<number>(3);

  const comp = amGmPairComparison(a, b);
  const AM = comp?.A || 0;
  const GM = comp?.G || 0;

  // Geometry: Diameter D = a + b, Radius R = (a+b)/2 = AM
  // Center is at x = R. Split point H is at x = a.
  // Distance from center O to H: |a - R| = |a - (a+b)/2| = |a - b|/2.
  // In right triangle OHP: OP = R (radius = AM), OH = |a - b|/2, HP = sqrt(OP² - OH²) = sqrt(ab) = GM!
  // Scale so diameter D spans 320 px (from x = 40 to 360)
  const D = a + b;
  const scale = 320 / D;
  const cx = 40 + (D / 2) * scale;
  const cy = 180;
  const rSvg = (D / 2) * scale;
  const hx = 40 + a * scale;
  const hy = cy - GM * scale;

  // Optimization expression: f(x) = x + k/x
  const optVal = optX + optK / optX;
  const optMin = 2 * Math.sqrt(optK);
  const minAt = Math.sqrt(optK);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">The Classical Semicircle Proof of <InlineMath math="A \ge G" /></h4>
          <p className="text-xs text-slate-400">
            Radius = <InlineMath math="\frac{a+b}{2}" /> (Hypotenuse), Altitude = <InlineMath math="\sqrt{ab}" /> (Leg) <InlineMath math="\implies A \ge G" />
          </p>
        </div>
        <button
          onClick={() => { setA(5); setB(5); }}
          className="px-2.5 py-1 text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-md font-medium"
        >
          Equality Case (a = b = 5)
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/220] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 220" className="w-full h-full select-none">
          {/* Diameter baseline */}
          <line x1={40} y1={cy} x2={360} y2={cy} stroke="#475569" strokeWidth="2" />

          {/* Semicircle */}
          <path
            d={`M 40 ${cy} A ${rSvg} ${rSvg} 0 0 1 360 ${cy}`}
            fill="rgba(56, 189, 248, 0.08)"
            stroke="#38bdf8"
            strokeWidth="2"
          />

          {/* Center O */}
          <circle cx={cx} cy={cy} r="4" fill="#94a3b8" />
          <text x={cx} y={cy + 16} fill="#94a3b8" fontSize="10" textAnchor="middle">Center O</text>

          {/* Radius segment to apex of altitude P */}
          <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 2" />

          {/* Altitude segment HP (The Geometric Mean) */}
          <line x1={hx} y1={cy} x2={hx} y2={hy} stroke="#10b981" strokeWidth="3" />
          <circle cx={hx} cy={hy} r="4.5" fill="#10b981" />
          <circle cx={hx} cy={cy} r="4" fill="#f43f5e" />

          {/* Labels */}
          <text x={hx - 6} y={(cy + hy) / 2} fill="#34d399" fontSize="10.5" textAnchor="end" fontWeight="bold">
            GM = √({a}×{b}) = {fmtNum(GM, 2)}
          </text>
          <text x={(cx + hx) / 2 + 10} y={(cy + hy) / 2 - 10} fill="#fbbf24" fontSize="10" fontWeight="bold">
            Radius (AM) = {fmtNum(AM, 2)}
          </text>

          {/* Segments a and b */}
          <text x={(40 + hx) / 2} y={cy + 15} fill="#38bdf8" fontSize="10" textAnchor="middle">a = {a}</text>
          <text x={(hx + 360) / 2} y={cy + 15} fill="#38bdf8" fontSize="10" textAnchor="middle">b = {b}</text>
        </svg>
      </div>

      {/* Controls & Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-3">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Adjust Numbers a &amp; b</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-sky-400">Segment a: {a}</span>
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
              <span className="text-cyan-400">Segment b: {b}</span>
              <input
                type="range"
                min="1"
                max="10"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Inequality Quantities</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Arithmetic Mean A:</span>
            <span className="text-amber-300 font-bold">({a} + {b})/2 = {fmtNum(AM, 3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Geometric Mean G:</span>
            <span className="text-emerald-300 font-bold">√({a} × {b}) = {fmtNum(GM, 3)}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Difference A - G:</span>
            <span className="text-slate-200">{fmtNum(AM - GM, 4)} {comp?.isEqual ? '(Equal!)' : '(A > G)'}</span>
          </div>
        </div>
      </div>

      {/* Optimization Tool: Minimizing x + k/x */}
      <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-xs space-y-2">
        <span className="text-amber-300 font-bold font-heading">
          High-Yield IISER Application: Minimizing <InlineMath math="f(x) = x + \frac{k}{x}" /> for <InlineMath math="x > 0" />
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 font-mono text-[11px]">
          <div>
            <div className="flex justify-between text-cyan-300">
              <span>Constant k: {optK}</span>
              <span>Test x: {optX}</span>
            </div>
            <div className="flex gap-2 mt-1">
              <input type="range" min="1" max="16" value={optK} onChange={(e) => setOptK(Number(e.target.value))} className="w-full accent-cyan-400" />
              <input type="range" min="1" max="10" step="0.5" value={optX} onChange={(e) => setOptX(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          </div>
          <div className="space-y-1 pl-2 border-l border-slate-800">
            <div>Current value: {optX} + {optK}/{optX} = <span className="text-sky-300 font-bold">{fmtNum(optVal, 2)}</span></div>
            <div className="text-emerald-300 font-bold">
              Minimum by AM–GM: 2√{optK} = {fmtNum(optMin, 2)} (when x = √{optK} = {fmtNum(minAt, 2)})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
