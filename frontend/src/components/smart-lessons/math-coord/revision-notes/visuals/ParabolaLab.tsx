import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum, parabolaProperties, sampleParabola, ParabolaOrientation } from '../../coordEngine';

export const ParabolaLab: React.FC = () => {
  const [orientation, setOrientation] = useState<ParabolaOrientation>('right');
  const [a, setA] = useState<number>(1.5);

  const info = parabolaProperties(a, orientation, 0, 0);
  const pts = info ? sampleParabola(info, 3.2, 80) : [];

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  let pathD = '';
  if (pts.length > 0) {
    pathD = pts.reduce((acc, p, idx) => {
      const sx = toSvgX(p.x);
      const sy = toSvgY(p.y);
      return idx === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
    }, '');
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">The 4 Standard Forms of the Parabola</h4>
          <p className="text-xs text-slate-400">
            Eccentricity <InlineMath math="e = 1" />, Distance to Focus = Distance to Directrix (<InlineMath math="SP = PM" />)
          </p>
        </div>
        {/* Orientation Switcher */}
        <div className="flex gap-1">
          {(
            [
              ['right', 'y² = 4ax'],
              ['left', 'y² = -4ax'],
              ['up', 'x² = 4ay'],
              ['down', 'x² = -4ay'],
            ] as [ParabolaOrientation, string][]
          ).map(([ori, label]) => (
            <button
              key={ori}
              onClick={() => setOrientation(ori)}
              className={`px-2 py-0.5 text-xs rounded-md font-medium transition-colors ${
                orientation === ori
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />
          <text x={382} y={134} fill="#64748b" fontSize="10">x</text>
          <text x={204} y={18} fill="#64748b" fontSize="10">y</text>

          {/* Parabola Curve */}
          {pathD && <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />}

          {info && (
            <>
              {/* Directrix line */}
              {info.orientation === 'right' || info.orientation === 'left' ? (
                <line
                  x1={toSvgX(info.directrix.C === 0 ? 0 : -info.directrix.C / info.directrix.A)}
                  y1={10}
                  x2={toSvgX(info.directrix.C === 0 ? 0 : -info.directrix.C / info.directrix.A)}
                  y2={250}
                  stroke="#f43f5e"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              ) : (
                <line
                  x1={20}
                  y1={toSvgY(-info.directrix.C / info.directrix.B)}
                  x2={380}
                  y2={toSvgY(-info.directrix.C / info.directrix.B)}
                  stroke="#f43f5e"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}

              {/* Focus S */}
              <circle cx={toSvgX(info.focus.x)} cy={toSvgY(info.focus.y)} r="5" fill="#f59e0b" />
              <text
                x={toSvgX(info.focus.x) + 8}
                y={toSvgY(info.focus.y) + 4}
                fill="#fbbf24"
                fontSize="10"
                fontWeight="bold"
              >
                S({fmtNum(info.focus.x)}, {fmtNum(info.focus.y)})
              </text>

              {/* Latus Rectum chord */}
              <line
                x1={toSvgX(info.latusEndpoints[0].x)}
                y1={toSvgY(info.latusEndpoints[0].y)}
                x2={toSvgX(info.latusEndpoints[1].x)}
                y2={toSvgY(info.latusEndpoints[1].y)}
                stroke="#10b981"
                strokeWidth="2"
              />
              <circle cx={toSvgX(info.latusEndpoints[0].x)} cy={toSvgY(info.latusEndpoints[0].y)} r="3.5" fill="#10b981" />
              <circle cx={toSvgX(info.latusEndpoints[1].x)} cy={toSvgY(info.latusEndpoints[1].y)} r="3.5" fill="#10b981" />

              {/* Vertex */}
              <circle cx={200} cy={130} r="4.5" fill="#38bdf8" />
              <text x={192} y={146} fill="#38bdf8" fontSize="10">V(0,0)</text>
            </>
          )}
        </svg>
      </div>

      {/* Parameter Slider & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Focal Parameter</div>
          <div>
            <div className="flex justify-between text-amber-400">
              <span>Parameter a: {a}</span>
              <span className="font-mono">Latus Rectum 4a = {4 * a}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.25"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-full accent-amber-400 mt-1"
            />
          </div>
          <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            Notice that distance between Focus and Vertex is <span className="text-amber-300">a</span>, and distance between Vertex and Directrix is also <span className="text-amber-300">a</span>.
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Parabola Specification</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Focus Coordinates:</span>
            <span className="text-amber-300 font-bold">
              ({fmtNum(info?.focus.x || 0)}, {fmtNum(info?.focus.y || 0)})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Equation of Directrix:</span>
            <span className="text-rose-400 font-bold">{info?.directrixText}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Axis of Symmetry:</span>
            <span className="text-slate-200">{info?.axisText}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-emerald-400 font-sans font-semibold">Length of Latus Rectum:</span>
            <span className="text-emerald-300 font-bold">{info?.latusRectum} units</span>
          </div>
        </div>
      </div>
    </div>
  );
};
