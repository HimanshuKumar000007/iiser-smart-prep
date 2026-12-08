import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum, circleFromGeneral } from '../../coordEngine';

export const CircleEquationLab: React.FC = () => {
  const [h, setH] = useState<number>(1);
  const [k, setK] = useState<number>(2);
  const [r, setR] = useState<number>(3);

  // Derived general form coefficients:
  // x² + y² + 2gx + 2fy + c = 0
  // g = -h, f = -k, c = h² + k² - r²
  const g = -h;
  const f = -k;
  const c = h * h + k * k - r * r;

  const info = circleFromGeneral(g, f, c);

  // Intercepts on axes
  const xIntDisc = g * g - c;
  const yIntDisc = f * f - c;
  const xIntLength = xIntDisc > 0 ? 2 * Math.sqrt(xIntDisc) : 0;
  const yIntLength = yIntDisc > 0 ? 2 * Math.sqrt(yIntDisc) : 0;

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="mb-3">
        <h4 className="text-sm font-bold text-amber-300">Circle: Standard & General Equations</h4>
        <p className="text-xs text-slate-400">
          Standard: <InlineMath math="(x - h)^2 + (y - k)^2 = r^2" /> &nbsp;|&nbsp; General: <InlineMath math="x^2 + y^2 + 2gx + 2fy + c = 0" />
        </p>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />
          <text x={382} y={134} fill="#64748b" fontSize="10">x</text>
          <text x={204} y={18} fill="#64748b" fontSize="10">y</text>

          {/* Circle */}
          {info.status === 'real' && info.r && (
            <circle
              cx={toSvgX(h)}
              cy={toSvgY(k)}
              r={info.r * 26}
              fill="rgba(56, 189, 248, 0.12)"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
          )}

          {/* Center */}
          <circle cx={toSvgX(h)} cy={toSvgY(k)} r="4.5" fill="#f59e0b" />
          <text x={toSvgX(h) + 6} y={toSvgY(k) - 6} fill="#fbbf24" fontSize="10" fontWeight="bold">
            C({h}, {k}) = (-g, -f)
          </text>

          {/* Radius segment */}
          {info.status === 'real' && info.r && (
            <g>
              <line
                x1={toSvgX(h)}
                y1={toSvgY(k)}
                x2={toSvgX(h + info.r)}
                y2={toSvgY(k)}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <text x={toSvgX(h + info.r / 2)} y={toSvgY(k) - 4} fill="#fbbf24" fontSize="9.5">
                r = {fmtNum(info.r)}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Sliders & Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Center & Radius Controls</div>
          <div className="space-y-1.5">
            <div>
              <span className="text-amber-400">Center (h, k): ({h}, {k})</span>
              <div className="grid grid-cols-2 gap-2 mt-0.5">
                <input type="range" min="-4" max="4" value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-amber-400" />
                <input type="range" min="-3" max="3" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-sky-400">Radius r: {r}</span>
              <input type="range" min="1" max="5" step="0.5" value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-sky-400" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">General Form Conversions</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Parameters g, f, c:</span>
            <span className="text-slate-200">g = {g}, f = {f}, c = {c}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Discriminant g² + f² - c:</span>
            <span className="text-emerald-300 font-bold">{g * g + f * f - c} &gt; 0 (Real)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">X-Intercept 2√(g² - c):</span>
            <span className="text-sky-300">{xIntDisc >= 0 ? `${fmtNum(xIntLength)} units` : 'No x-intercept'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Y-Intercept 2√(f² - c):</span>
            <span className="text-sky-300">{yIntDisc >= 0 ? `${fmtNum(yIntLength)} units` : 'No y-intercept'}</span>
          </div>
          <div className="pt-1 border-t border-slate-800 text-[10.5px] font-sans text-amber-200">
            General: x² + y² {2 * g >= 0 ? '+ ' + 2 * g : '- ' + Math.abs(2 * g)}x {2 * f >= 0 ? '+ ' + 2 * f : '- ' + Math.abs(2 * f)}y {c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} = 0
          </div>
        </div>
      </div>
    </div>
  );
};
