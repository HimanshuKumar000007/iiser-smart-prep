import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const SlopeInclinationLab: React.FC = () => {
  const [x1, setX1] = useState<number>(-2);
  const [y1, setY1] = useState<number>(-1);
  const [x2, setX2] = useState<number>(3);
  const [y2, setY2] = useState<number>(2);

  const dx = x2 - x1;
  const dy = y2 - y1;
  const isVertical = Math.abs(dx) < 1e-6;
  const slope = isVertical ? null : dy / dx;

  let inclinationDeg = 0;
  if (isVertical) {
    inclinationDeg = 90;
  } else {
    inclinationDeg = (Math.atan(slope!) * 180) / Math.PI;
    if (inclinationDeg < 0) inclinationDeg += 180;
  }

  // Presets
  const applyPreset = (type: 'acute' | 'obtuse' | 'horizontal' | 'vertical') => {
    switch (type) {
      case 'acute':
        setX1(-2); setY1(-1); setX2(3); setY2(2);
        break;
      case 'obtuse':
        setX1(-2); setY1(3); setX2(3); setY2(-1);
        break;
      case 'horizontal':
        setX1(-3); setY1(1); setX2(3); setY2(1);
        break;
      case 'vertical':
        setX1(1); setY1(-3); setX2(1); setY2(3);
        break;
    }
  };

  // Svg mapping: [-5, 5] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 34;
  const toSvgY = (y: number) => 130 - y * 34;

  // X-intercept for inclination arc
  const xInt = isVertical ? x1 : (slope !== 0 ? x1 - y1 / slope! : null);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Slope & Inclination of a Straight Line</h4>
          <p className="text-xs text-slate-400">
            Slope <InlineMath math="m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1}" />, inclination <InlineMath math="\theta \in [0^\circ, 180^\circ)" />
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => applyPreset('acute')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-sky-300 border border-slate-700"
          >
            Acute (m &gt; 0)
          </button>
          <button
            onClick={() => applyPreset('obtuse')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-rose-300 border border-slate-700"
          >
            Obtuse (m &lt; 0)
          </button>
          <button
            onClick={() => applyPreset('horizontal')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-emerald-300 border border-slate-700"
          >
            Horiz (m = 0)
          </button>
          <button
            onClick={() => applyPreset('vertical')}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-amber-300 border border-slate-700"
          >
            Vert (m undef)
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#475569" strokeWidth="1.2" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#475569" strokeWidth="1.2" />
          <text x={382} y={134} fill="#64748b" fontSize="10">x</text>
          <text x={204} y={18} fill="#64748b" fontSize="10">y</text>

          {/* Extended line across screen */}
          {isVertical ? (
            <line x1={toSvgX(x1)} y1={10} x2={toSvgX(x1)} y2={250} stroke="#f59e0b" strokeWidth="2.5" />
          ) : (
            <line
              x1={toSvgX(-5)}
              y1={toSvgY(y1 + slope! * (-5 - x1))}
              x2={toSvgX(5)}
              y2={toSvgY(y1 + slope! * (5 - x1))}
              stroke={slope! >= 0 ? '#38bdf8' : '#f43f5e'}
              strokeWidth="2.5"
            />
          )}

          {/* Slope Triangle (Run & Rise) */}
          {!isVertical && Math.abs(slope!) > 1e-4 && (
            <g opacity="0.7">
              {/* Horizontal run */}
              <line
                x1={toSvgX(x1)}
                y1={toSvgY(y1)}
                x2={toSvgX(x2)}
                y2={toSvgY(y1)}
                stroke="#64748b"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {/* Vertical rise */}
              <line
                x1={toSvgX(x2)}
                y1={toSvgY(y1)}
                x2={toSvgX(x2)}
                y2={toSvgY(y2)}
                stroke="#64748b"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text x={(toSvgX(x1) + toSvgX(x2)) / 2} y={toSvgY(y1) + 14} fill="#94a3b8" fontSize="9.5" textAnchor="middle">
                Δx = {fmtNum(dx)}
              </text>
              <text x={toSvgX(x2) + 8} y={(toSvgY(y1) + toSvgY(y2)) / 2} fill="#94a3b8" fontSize="9.5">
                Δy = {fmtNum(dy)}
              </text>
            </g>
          )}

          {/* Inclination Angle Arc if intercept is within range */}
          {xInt !== null && xInt >= -4 && xInt <= 4 && (
            <g>
              <circle cx={toSvgX(xInt)} cy={130} r="3" fill="#fbbf24" />
              <path
                d={`M ${toSvgX(xInt) + 24} 130 A 24 24 0 0 0 ${toSvgX(xInt) + 24 * Math.cos(-inclinationDeg * Math.PI / 180)} ${130 + 24 * Math.sin(-inclinationDeg * Math.PI / 180)}`}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <text x={toSvgX(xInt) + 30} y={122} fill="#fbbf24" fontSize="10" fontWeight="bold">
                θ = {Math.round(inclinationDeg)}°
              </text>
            </g>
          )}

          {/* Point 1 */}
          <circle cx={toSvgX(x1)} cy={toSvgY(y1)} r="5" fill="#38bdf8" />
          <text x={toSvgX(x1) - 6} y={toSvgY(y1) - 8} fill="#38bdf8" fontSize="10" fontWeight="bold">
            P₁({x1}, {y1})
          </text>

          {/* Point 2 */}
          <circle cx={toSvgX(x2)} cy={toSvgY(y2)} r="5" fill="#a855f7" />
          <text x={toSvgX(x2) + 6} y={toSvgY(y2) + 14} fill="#c084fc" fontSize="10" fontWeight="bold">
            P₂({x2}, {y2})
          </text>
        </svg>
      </div>

      {/* Sliders & Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Adjust Points P₁ and P₂</div>
          <div className="space-y-1.5">
            <div>
              <span className="text-sky-400">P₁ Coordinates: ({x1}, {y1})</span>
              <div className="flex gap-2 mt-0.5">
                <input type="range" min="-4" max="4" value={x1} onChange={(e) => setX1(Number(e.target.value))} className="w-full accent-sky-400" />
                <input type="range" min="-3" max="3" value={y1} onChange={(e) => setY1(Number(e.target.value))} className="w-full accent-sky-400" />
              </div>
            </div>
            <div>
              <span className="text-purple-400">P₂ Coordinates: ({x2}, {y2})</span>
              <div className="flex gap-2 mt-0.5">
                <input type="range" min="-4" max="4" value={x2} onChange={(e) => setX2(Number(e.target.value))} className="w-full accent-purple-400" />
                <input type="range" min="-3" max="3" value={y2} onChange={(e) => setY2(Number(e.target.value))} className="w-full accent-purple-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Analysis & Properties</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Slope m:</span>
            <span className={`font-bold ${isVertical ? 'text-amber-400' : slope! >= 0 ? 'text-sky-300' : 'text-rose-400'}`}>
              {isVertical ? 'Undefined (vertical)' : fmtNum(slope!)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Inclination Angle θ:</span>
            <span className="text-amber-300 font-bold">{fmtNum(inclinationDeg, 1)}°</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Nature of Slope:</span>
            <span className="text-emerald-300">
              {isVertical
                ? 'Vertical line (θ = 90°)'
                : slope === 0
                ? 'Horizontal line (θ = 0°)'
                : slope! > 0
                ? 'Acute inclination (0° < θ < 90°)'
                : 'Obtuse inclination (90° < θ < 180°)'}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Δy / Δx:</span>
            <span className="text-slate-200">{dy} / {dx}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
