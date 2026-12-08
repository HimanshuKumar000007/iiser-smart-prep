import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const LineAngleExplorer: React.FC = () => {
  const [m1, setM1] = useState<number>(0.5);
  const [c1, setC1] = useState<number>(0);
  const [m2, setM2] = useState<number>(-2);
  const [c2, setC2] = useState<number>(1);

  // Check parallel or perpendicular
  const isParallel = Math.abs(m1 - m2) < 1e-5;
  const isPerp = Math.abs(1 + m1 * m2) < 1e-4;

  let acuteAngleDeg = 0;
  if (isParallel) {
    acuteAngleDeg = 0;
  } else if (isPerp) {
    acuteAngleDeg = 90;
  } else {
    const tanTheta = Math.abs((m2 - m1) / (1 + m1 * m2));
    acuteAngleDeg = (Math.atan(tanTheta) * 180) / Math.PI;
  }
  const obtuseAngleDeg = 180 - acuteAngleDeg;

  // Intersection point
  let ix = 0;
  let iy = 0;
  if (!isParallel) {
    ix = (c2 - c1) / (m1 - m2);
    iy = m1 * ix + c1;
  }

  // Presets
  const setPreset = (type: 'parallel' | 'perp' | 'angle45') => {
    if (type === 'parallel') {
      setM1(1); setC1(-1); setM2(1); setC2(2);
    } else if (type === 'perp') {
      setM1(0.5); setC1(-1); setM2(-2); setC2(1);
    } else if (type === 'angle45') {
      setM1(0); setC1(0); setM2(1); setC2(0);
    }
  };

  // Svg mapping: [-5, 5] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 34;
  const toSvgY = (y: number) => 130 - y * 34;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Angle Between Two Straight Lines</h4>
          <p className="text-xs text-slate-400">
            Acute angle <InlineMath math="\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|" />
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setPreset('parallel')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-cyan-300 border border-slate-700"
          >
            Parallel (m₁ = m₂)
          </button>
          <button
            onClick={() => setPreset('perp')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-emerald-300 border border-slate-700"
          >
            Perpendicular (m₁m₂ = -1)
          </button>
          <button
            onClick={() => setPreset('angle45')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-amber-300 border border-slate-700"
          >
            θ = 45°
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />

          {/* Line 1 (Sky Blue) */}
          <line
            x1={toSvgX(-5)}
            y1={toSvgY(m1 * -5 + c1)}
            x2={toSvgX(5)}
            y2={toSvgY(m1 * 5 + c1)}
            stroke="#38bdf8"
            strokeWidth="2"
          />

          {/* Line 2 (Purple/Rose) */}
          <line
            x1={toSvgX(-5)}
            y1={toSvgY(m2 * -5 + c2)}
            x2={toSvgX(5)}
            y2={toSvgY(m2 * 5 + c2)}
            stroke="#ec4899"
            strokeWidth="2"
          />

          {/* Intersection Point */}
          {!isParallel && Math.abs(ix) <= 5 && Math.abs(iy) <= 4 && (
            <g>
              <circle cx={toSvgX(ix)} cy={toSvgY(iy)} r="5" fill="#f59e0b" />
              <text x={toSvgX(ix) + 8} y={toSvgY(iy) - 8} fill="#fbbf24" fontSize="10" fontWeight="bold">
                I({fmtNum(ix, 1)}, {fmtNum(iy, 1)})
              </text>
            </g>
          )}

          {/* Line labels */}
          <text x={toSvgX(3.5)} y={toSvgY(m1 * 3.5 + c1) - 8} fill="#38bdf8" fontSize="10" fontWeight="bold">
            L₁: m₁ = {fmtNum(m1)}
          </text>
          <text x={toSvgX(-3.5)} y={toSvgY(m2 * -3.5 + c2) - 8} fill="#ec4899" fontSize="10" fontWeight="bold">
            L₂: m₂ = {fmtNum(m2)}
          </text>
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Line Parameters</div>
          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between text-sky-400">
                <span>Line 1: Slope m₁ = {fmtNum(m1)}, c₁ = {c1}</span>
              </div>
              <input type="range" min="-3" max="3" step="0.25" value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full accent-sky-400" />
            </div>
            <div>
              <div className="flex justify-between text-pink-400">
                <span>Line 2: Slope m₂ = {fmtNum(m2)}, c₂ = {c2}</span>
              </div>
              <input type="range" min="-3" max="3" step="0.25" value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-pink-400" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Angle & Condition Verdict</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Acute Angle θ:</span>
            <span className="text-amber-300 font-bold">{fmtNum(acuteAngleDeg, 1)}°</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Obtuse Angle (180° - θ):</span>
            <span className="text-slate-200">{fmtNum(obtuseAngleDeg, 1)}°</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">1 + m₁m₂:</span>
            <span className={`font-bold ${isPerp ? 'text-emerald-400' : 'text-slate-200'}`}>
              {fmtNum(1 + m1 * m2, 2)} {isPerp ? '(Perpendicular!)' : ''}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Relationship:</span>
            <span className="font-sans font-semibold">
              {isParallel ? (
                <span className="text-cyan-400">Parallel Lines (m₁ = m₂)</span>
              ) : isPerp ? (
                <span className="text-emerald-400">Perpendicular (θ = 90°)</span>
              ) : (
                <span className="text-slate-300">Intersecting Lines</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
