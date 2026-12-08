import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, pointLineDistanceInfo, parallelLinesDistance } from '../../coordEngine';

export const PointLineDistanceLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(4);
  const [c1, setC1] = useState<number>(-12);
  const [c2, setC2] = useState<number>(8);

  const [px, setPx] = useState<number>(2);
  const [py, setPy] = useState<number>(4);

  const [isParallelMode, setIsParallelMode] = useState<boolean>(false);

  const line1 = { A: a, B: b, C: c1 };
  const point = { x: px, y: py };
  const info = pointLineDistanceInfo(point, line1);
  const distParallel = parallelLinesDistance(a, b, c1, c2);

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  // Line 1 endpoints
  let x1L = -6, y1L = Math.abs(b) > 1e-5 ? -(a * -6 + c1) / b : 0;
  let x1R = 6, y1R = Math.abs(b) > 1e-5 ? -(a * 6 + c1) / b : 0;
  if (Math.abs(b) <= 1e-5) {
    x1L = -c1 / a; x1R = -c1 / a; y1L = -5; y1R = 5;
  }

  // Line 2 endpoints (parallel)
  let x2L = -6, y2L = Math.abs(b) > 1e-5 ? -(a * -6 + c2) / b : 0;
  let x2R = 6, y2R = Math.abs(b) > 1e-5 ? -(a * 6 + c2) / b : 0;
  if (Math.abs(b) <= 1e-5) {
    x2L = -c2 / a; x2R = -c2 / a; y2L = -5; y2R = 5;
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Point-Line & Parallel Lines Distance</h4>
          <p className="text-xs text-slate-400">
            Perpendicular distance <InlineMath math="d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}" />
          </p>
        </div>
        <button
          onClick={() => setIsParallelMode(!isParallelMode)}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            isParallelMode ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {isParallelMode ? 'Mode: Parallel Lines' : 'Mode: Point to Line'}
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />

          {/* Line 1 */}
          <line x1={toSvgX(x1L)} y1={toSvgY(y1L)} x2={toSvgX(x1R)} y2={toSvgY(y1R)} stroke="#38bdf8" strokeWidth="2.5" />

          {isParallelMode ? (
            /* Parallel Line 2 */
            <g>
              <line x1={toSvgX(x2L)} y1={toSvgY(y2L)} x2={toSvgX(x2R)} y2={toSvgY(y2R)} stroke="#34d399" strokeWidth="2.5" strokeDasharray="5 3" />
              <text x={30} y={30} fill="#38bdf8" fontSize="10" fontWeight="bold">
                L₁: {a}x + {b}y + ({c1}) = 0
              </text>
              <text x={30} y={46} fill="#34d399" fontSize="10" fontWeight="bold">
                L₂: {a}x + {b}y + ({c2}) = 0
              </text>
            </g>
          ) : (
            /* Point and perpendicular line segment */
            info && (
              <g>
                <circle cx={toSvgX(px)} cy={toSvgY(py)} r="5" fill="#f43f5e" />
                <text x={toSvgX(px) + 8} y={toSvgY(py) - 6} fill="#fb7185" fontSize="11" fontWeight="bold">
                  P({px}, {py})
                </text>

                {/* Perpendicular drop to foot N */}
                <line
                  x1={toSvgX(px)}
                  y1={toSvgY(py)}
                  x2={toSvgX(info.foot.x)}
                  y2={toSvgY(info.foot.y)}
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <circle cx={toSvgX(info.foot.x)} cy={toSvgY(info.foot.y)} r="4" fill="#fbbf24" />
                <text x={toSvgX(info.foot.x) + 6} y={toSvgY(info.foot.y) + 12} fill="#fbbf24" fontSize="10">
                  N({fmtNum(info.foot.x, 1)}, {fmtNum(info.foot.y, 1)})
                </text>
              </g>
            )
          )}
        </svg>
      </div>

      {/* Sliders & Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">
            {isParallelMode ? 'Parallel Lines Coefficients' : 'Point & Line Inputs'}
          </div>
          <div className="space-y-1">
            <span className="text-sky-400 font-medium">Line: {a}x + {b}y + ({c1}) = 0</span>
            <div className="grid grid-cols-3 gap-1">
              <input type="range" min="1" max="5" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400" />
              <input type="range" min="1" max="5" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-sky-400" />
              <input type="range" min="-15" max="15" value={c1} onChange={(e) => setC1(Number(e.target.value))} className="w-full accent-sky-400" />
            </div>
          </div>

          {isParallelMode ? (
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <span className="text-emerald-400 font-medium">Parallel Line C₂: {c2}</span>
              <input type="range" min="-15" max="15" value={c2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-emerald-400" />
            </div>
          ) : (
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <span className="text-rose-400 font-medium">Point P(x₀, y₀): ({px}, {py})</span>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min="-5" max="5" value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-rose-400" />
                <input type="range" min="-4" max="4" value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-rose-400" />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Distance Analysis</div>
          {isParallelMode ? (
            <>
              <div className="flex justify-between">
                <span className="text-slate-400">|C₁ - C₂|:</span>
                <span className="text-slate-200">|{c1} - {c2}| = {Math.abs(c1 - c2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">√(A² + B²):</span>
                <span className="text-slate-200">√({a}² + {b}²) = {fmtNum(Math.hypot(a, b))}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800">
                <span className="text-emerald-400 font-sans font-semibold">Distance d:</span>
                <span className="text-emerald-300 font-bold text-sm">{fmtNum(distParallel!)} units</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between">
                <span className="text-slate-400">|Ax₀ + By₀ + C|:</span>
                <span className="text-slate-200">|{a}({px}) + {b}({py}) + ({c1})| = {Math.abs(a * px + b * py + c1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Foot Coordinates N:</span>
                <span className="text-amber-300 font-bold">
                  {info ? `(${fmtNum(info.foot.x, 2)}, ${fmtNum(info.foot.y, 2)})` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800">
                <span className="text-amber-400 font-sans font-semibold">Perpendicular Distance:</span>
                <span className="text-amber-300 font-bold text-sm">
                  {info ? `${fmtNum(info.distance)} units` : '0'}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
