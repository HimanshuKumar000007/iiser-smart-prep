import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type EqType = 'sin' | 'cos' | 'tan';

export const TrigEquationVisualizer: React.FC = () => {
  const [eqType, setEqType] = useState<EqType>('sin');
  const [k, setK] = useState<number>(0.5);

  const hasSolution = eqType === 'tan' || Math.abs(k) <= 1;

  // Find principal roots in [0, 2pi]
  const roots: number[] = [];
  if (hasSolution) {
    if (eqType === 'sin') {
      const alpha = Math.asin(k);
      const r1 = ((alpha % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const r2 = (((Math.PI - alpha) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      roots.push(r1);
      if (Math.abs(r1 - r2) > 1e-4) roots.push(r2);
      roots.sort((a, b) => a - b);
    } else if (eqType === 'cos') {
      const alpha = Math.acos(k);
      const r1 = alpha;
      const r2 = 2 * Math.PI - alpha;
      roots.push(r1);
      if (Math.abs(r1 - r2) > 1e-4) roots.push(r2);
      roots.sort((a, b) => a - b);
    } else {
      const alpha = Math.atan(k);
      const r1 = ((alpha % Math.PI) + Math.PI) % Math.PI;
      const r2 = r1 + Math.PI;
      roots.push(r1);
      if (r2 < 2 * Math.PI) roots.push(r2);
      roots.sort((a, b) => a - b);
    }
  }

  // SVG parameters
  const svgW = 340;
  const svgH = 180;
  const cx = 30; // 0 rad
  const cy = svgH / 2;
  const scaleX = (svgW - 50) / (2 * Math.PI);
  const scaleY = 38;

  const toSvgX = (x: number) => cx + x * scaleX;
  const toSvgY = (y: number) => cy - y * scaleY;

  // Build function curve
  const curvePoints: string[] = [];
  const steps = 100;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 2 * Math.PI;
    let y = 0;
    if (eqType === 'sin') y = Math.sin(x);
    else if (eqType === 'cos') y = Math.cos(x);
    else y = Math.tan(x);

    if (Math.abs(y) <= 2.2) {
      curvePoints.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)}`);
    }
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Equation Solver Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Trigonometric Equations, Intersections & General Solutions
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => { setEqType('sin'); setK(0.5); }}
            className={`px-2 py-0.5 rounded transition-all ${
              eqType === 'sin' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            sin x = k
          </button>
          <button
            onClick={() => { setEqType('cos'); setK(0.5); }}
            className={`px-2 py-0.5 rounded transition-all ${
              eqType === 'cos' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            cos x = k
          </button>
          <button
            onClick={() => { setEqType('tan'); setK(1); }}
            className={`px-2 py-0.5 rounded transition-all ${
              eqType === 'tan' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            tan x = k
          </button>
        </div>
      </div>

      {/* Slider for constant k */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Constant Target Value (k):</span>
          <span className="text-amber-300 font-bold">k = {k.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min={eqType === 'tan' ? '-2' : '-1.3'}
          max={eqType === 'tan' ? '2' : '1.3'}
          step="0.05"
          value={k}
          onChange={(e) => setK(parseFloat(e.target.value))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-white/40">
          <span>{eqType === 'tan' ? '-2.0' : '-1.3'}</span>
          <span>0.0</span>
          <span>{eqType === 'tan' ? '+2.0' : '+1.3'}</span>
        </div>
      </div>

      {/* Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-40 select-none">
            {/* Coordinate Axes */}
            <line x1="20" y1={cy} x2={svgW - 10} y2={cy} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
            <line x1={cx} y1="15" x2={cx} y2={svgH - 15} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

            {/* X-axis labels: 0, pi, 2pi */}
            <text x={cx} y={cy + 13} fill="#ffffff" fillOpacity="0.4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">0</text>
            <text x={toSvgX(Math.PI)} y={cy + 13} fill="#ffffff" fillOpacity="0.4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">π</text>
            <text x={toSvgX(2 * Math.PI)} y={cy + 13} fill="#ffffff" fillOpacity="0.4" fontSize="8.5" textAnchor="middle" fontFamily="monospace">2π</text>

            {/* Target line y = k */}
            <line
              x1="20"
              y1={toSvgY(k)}
              x2={svgW - 10}
              y2={toSvgY(k)}
              stroke="#EC4899"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <text x={svgW - 8} y={toSvgY(k) - 4} fill="#F472B6" fontSize="9.5" textAnchor="end" fontFamily="monospace">
              y = {k.toFixed(2)}
            </text>

            {/* Trig curve */}
            <path d={curvePoints.join(' ')} fill="none" stroke="#06B6D4" strokeWidth="2.2" />

            {/* Intersection dots */}
            {hasSolution &&
              roots.map((r, idx) => (
                <g key={idx}>
                  <circle cx={toSvgX(r)} cy={toSvgY(k)} r="5" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.5" />
                  <text
                    x={toSvgX(r)}
                    y={toSvgY(k) + (k >= 0 ? 16 : -8)}
                    fill="#FDE68A"
                    fontSize="9.5"
                    fontWeight="bold"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    {((r * 180) / Math.PI).toFixed(0)}°
                  </text>
                </g>
              ))}
          </svg>
        </div>

        {/* Diagnostic Results */}
        <div className="md:col-span-5 space-y-2 font-mono text-xs">
          {!hasSolution ? (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 space-y-1">
              <span className="font-bold block text-sm">No Real Solutions!</span>
              <p className="text-[11px] text-white/70">
                For <InlineMath math="y = \sin x" /> or <InlineMath math="\cos x" />, range is strictly <InlineMath math="[-1, 1]" />. Since <InlineMath math={`|k| = ${Math.abs(k).toFixed(2)} > 1`} />, the horizontal line never intersects the wave.
              </p>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <span className="text-amber-400 font-bold block text-[11px]">
                Solutions in Interval [0, 2π):
              </span>
              <div className="space-y-1 text-white">
                {roots.map((r, idx) => (
                  <div key={idx} className="flex justify-between p-1.5 rounded bg-white/5">
                    <span>Root x_{idx + 1}:</span>
                    <span className="text-cyan-300 font-bold">
                      {((r * 180) / Math.PI).toFixed(1)}° ({r.toFixed(3)} rad)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* General Solution Formulas */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-white/80 space-y-1">
            <span className="text-cyan-400 font-bold block">Standard General Solution:</span>
            {eqType === 'sin' && (
              <div><InlineMath math="x = n\pi + (-1)^n \alpha, \quad n \in \mathbb{Z}" /></div>
            )}
            {eqType === 'cos' && (
              <div><InlineMath math="x = 2n\pi \pm \alpha, \quad n \in \mathbb{Z}" /></div>
            )}
            {eqType === 'tan' && (
              <div><InlineMath math="x = n\pi + \alpha, \quad n \in \mathbb{Z}" /></div>
            )}
            <div className="text-[10px] text-white/50">where α is the principal solution.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
