import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const CirclePropertiesLab: React.FC = () => {
  const [r, setR] = useState<number>(3);
  const [lineM, setLineM] = useState<number>(0.75);
  const [lineC, setLineC] = useState<number>(2.5);
  const [px, setPx] = useState<number>(4);
  const [py, setPy] = useState<number>(3);

  // Perpendicular distance from origin to line y = mx + c => mx - y + c = 0
  const distCenter = Math.abs(lineC) / Math.sqrt(1 + lineM * lineM);
  const isSecant = distCenter < r - 1e-4;
  const isTangent = Math.abs(distCenter - r) <= 1e-3;
  const isOutside = distCenter > r + 1e-3;
  const chordLength = isSecant ? 2 * Math.sqrt(r * r - distCenter * distCenter) : 0;

  // Power of point P(px, py)
  const s1 = px * px + py * py - r * r;
  const pointDist = Math.hypot(px, py);
  const tangentLength = s1 > 0 ? Math.sqrt(s1) : null;

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  // Line endpoints on bounding box
  const xLeft = -6;
  const yLeft = lineM * xLeft + lineC;
  const xRight = 6;
  const yRight = lineM * xRight + lineC;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Circle Chords, Tangents & Power of a Point</h4>
          <p className="text-xs text-slate-400">
            Chord length <InlineMath math="2\sqrt{r^2 - d^2}" />, Tangent length <InlineMath math="\sqrt{S_1}" />
          </p>
        </div>
        <button
          onClick={() => setLineC(r * Math.sqrt(1 + lineM * lineM))}
          className="px-2.5 py-1 text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-md font-medium"
        >
          Snap to Tangent Condition (d = r)
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />

          {/* Circle */}
          <circle cx={200} cy={130} r={r * 26} fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="2" />
          <circle cx={200} cy={130} r="4" fill="#64748b" />
          <text x={192} y={144} fill="#64748b" fontSize="10">O(0,0)</text>

          {/* Secant / Tangent line */}
          <line
            x1={toSvgX(xLeft)}
            y1={toSvgY(yLeft)}
            x2={toSvgX(xRight)}
            y2={toSvgY(yRight)}
            stroke={isTangent ? '#10b981' : isSecant ? '#f59e0b' : '#64748b'}
            strokeWidth="2.2"
          />

          {/* Perpendicular from center to line */}
          {/* Foot on line: mx - y + c = 0 => foot x = -m*c/(1+m^2), y = c/(1+m^2) */}
          <line
            x1={200}
            y1={130}
            x2={toSvgX((-lineM * lineC) / (1 + lineM * lineM))}
            y2={toSvgY(lineC / (1 + lineM * lineM))}
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />

          {/* Point P */}
          <circle cx={toSvgX(px)} cy={toSvgY(py)} r="5" fill="#f43f5e" />
          <text x={toSvgX(px) + 8} y={toSvgY(py) - 6} fill="#fb7185" fontSize="10" fontWeight="bold">
            P({px}, {py})
          </text>

          {/* Tangent from P if outside */}
          {s1 > 0 && (
            <line
              x1={toSvgX(px)}
              y1={toSvgY(py)}
              x2={200}
              y2={130}
              stroke="#f43f5e"
              strokeWidth="1"
              strokeDasharray="4 2"
            />
          )}
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Controls</div>
          <div className="space-y-1">
            <span className="text-sky-400">Line: y = {fmtNum(lineM)}x + ({fmtNum(lineC)})</span>
            <div className="grid grid-cols-2 gap-2">
              <input type="range" min="-2" max="2" step="0.25" value={lineM} onChange={(e) => setLineM(Number(e.target.value))} className="w-full accent-sky-400" />
              <input type="range" min="-6" max="6" step="0.25" value={lineC} onChange={(e) => setLineC(Number(e.target.value))} className="w-full accent-sky-400" />
            </div>
          </div>
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <span className="text-rose-400">Point P: ({px}, {py})</span>
            <div className="grid grid-cols-2 gap-2">
              <input type="range" min="-6" max="6" value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-rose-400" />
              <input type="range" min="-6" max="6" value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-rose-400" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Geometric Properties</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Dist to Center d:</span>
            <span className="text-amber-300 font-bold">{fmtNum(distCenter)} units (r = {r})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Line Nature:</span>
            <span className="font-bold uppercase text-[11px]">
              {isTangent ? (
                <span className="text-emerald-400">Tangent (d = r)</span>
              ) : isSecant ? (
                <span className="text-amber-300">Secant (Chord = {fmtNum(chordLength)})</span>
              ) : (
                <span className="text-slate-400">Non-intersecting (d &gt; r)</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Point P Position:</span>
            <span className={s1 > 0 ? 'text-rose-400' : s1 === 0 ? 'text-emerald-400' : 'text-sky-300'}>
              {s1 > 0 ? 'Outside Circle (S₁ > 0)' : s1 === 0 ? 'On Circle (S₁ = 0)' : 'Inside Circle (S₁ < 0)'}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Length of Tangent √S₁:</span>
            <span className="text-emerald-300 font-bold">
              {tangentLength !== null ? `${fmtNum(tangentLength)} units` : 'No real tangent (Inside)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
