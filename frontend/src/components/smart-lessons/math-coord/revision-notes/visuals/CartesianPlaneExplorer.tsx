import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import {
  pointDistance,
  midpoint,
  sectionPoint,
  classifyQuadrant,
  fmtNum,
} from '../../coordEngine';

export const CartesianPlaneExplorer: React.FC = () => {
  const [x1, setX1] = useState<number>(-3);
  const [y1, setY1] = useState<number>(2);
  const [x2, setX2] = useState<number>(4);
  const [y2, setY2] = useState<number>(-2);
  const [mRatio, setMRatio] = useState<number>(2);
  const [nRatio, setNRatio] = useState<number>(1);
  const [isExternal, setIsExternal] = useState<boolean>(false);
  const [showTriangle, setShowTriangle] = useState<boolean>(false);
  const [x3, setX3] = useState<number>(1);
  const [y3, setY3] = useState<number>(4);

  const p1 = { x: x1, y: y1 };
  const p2 = { x: x2, y: y2 };
  const p3 = { x: x3, y: y3 };

  const dist = pointDistance(p1, p2);
  const mid = midpoint(p1, p2);
  const sec = sectionPoint(p1, p2, mRatio, nRatio, isExternal);

  // Triangle area = 1/2 | x1(y2 - y3) + x2(y3 - y1) + x3(y1 - y2) |
  const triArea = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2;

  // Coordinate plane mapping: [-7, 7] -> [20, 380]
  const toSvgX = (x: number) => 200 + x * 24;
  const toSvgY = (y: number) => 130 - y * 24;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Cartesian Plane & Section Formula Explorer</h4>
          <p className="text-xs text-slate-400">Drag or adjust coordinates to compute distance, midpoint, section point & area</p>
        </div>
        <button
          onClick={() => setShowTriangle(!showTriangle)}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            showTriangle ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {showTriangle ? 'Hide Triangle (3rd Point)' : 'Show Triangle (3rd Point)'}
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Grid lines */}
          {[-6, -4, -2, 2, 4, 6].map((i) => (
            <React.Fragment key={i}>
              <line x1={toSvgX(i)} y1={10} x2={toSvgX(i)} y2={250} stroke="#334155" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1={20} y1={toSvgY(i)} x2={380} y2={toSvgY(i)} stroke="#334155" strokeWidth="0.75" strokeDasharray="3 3" />
            </React.Fragment>
          ))}

          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#64748b" strokeWidth="1.5" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#64748b" strokeWidth="1.5" />
          <text x={385} y={134} fill="#94a3b8" fontSize="11" textAnchor="start">x</text>
          <text x={204} y={18} fill="#94a3b8" fontSize="11">y</text>
          <text x={192} y={142} fill="#64748b" fontSize="9">O</text>

          {/* Triangle Fill if enabled */}
          {showTriangle && (
            <polygon
              points={`${toSvgX(x1)},${toSvgY(y1)} ${toSvgX(x2)},${toSvgY(y2)} ${toSvgX(x3)},${toSvgY(y3)}`}
              fill="rgba(245, 158, 11, 0.12)"
              stroke="rgba(245, 158, 11, 0.6)"
              strokeWidth="1.2"
              strokeDasharray="4 2"
            />
          )}

          {/* Line segment AB */}
          <line
            x1={toSvgX(x1)}
            y1={toSvgY(y1)}
            x2={toSvgX(x2)}
            y2={toSvgY(y2)}
            stroke="#38bdf8"
            strokeWidth="2"
          />

          {/* Point A */}
          <circle cx={toSvgX(x1)} cy={toSvgY(y1)} r="5" fill="#38bdf8" />
          <text x={toSvgX(x1) - 8} y={toSvgY(y1) - 8} fill="#38bdf8" fontSize="11" fontWeight="bold">
            A({x1}, {y1})
          </text>

          {/* Point B */}
          <circle cx={toSvgX(x2)} cy={toSvgY(y2)} r="5" fill="#06b6d4" />
          <text x={toSvgX(x2) + 8} y={toSvgY(y2) + 14} fill="#06b6d4" fontSize="11" fontWeight="bold">
            B({x2}, {y2})
          </text>

          {/* Midpoint M */}
          <circle cx={toSvgX(mid.x)} cy={toSvgY(mid.y)} r="4" fill="#a855f7" />
          <text x={toSvgX(mid.x) + 6} y={toSvgY(mid.y) - 6} fill="#c084fc" fontSize="9.5">
            M({fmtNum(mid.x)}, {fmtNum(mid.y)})
          </text>

          {/* Section point P */}
          {sec && (
            <>
              <circle cx={toSvgX(sec.x)} cy={toSvgY(sec.y)} r="4.5" fill="#10b981" />
              <text x={toSvgX(sec.x) + 6} y={toSvgY(sec.y) + 12} fill="#34d399" fontSize="10" fontWeight="bold">
                P({fmtNum(sec.x)}, {fmtNum(sec.y)}) [{mRatio}:{nRatio}]
              </text>
            </>
          )}

          {/* Point C if triangle shown */}
          {showTriangle && (
            <>
              <circle cx={toSvgX(x3)} cy={toSvgY(y3)} r="5" fill="#f59e0b" />
              <text x={toSvgX(x3) + 8} y={toSvgY(y3) - 8} fill="#fbbf24" fontSize="11" fontWeight="bold">
                C({x3}, {y3})
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Controls & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Point Coordinates</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sky-400">Point A: ({x1}, {y1})</label>
              <div className="flex gap-1 mt-0.5">
                <input
                  type="range"
                  min="-6"
                  max="6"
                  value={x1}
                  onChange={(e) => setX1(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={y1}
                  onChange={(e) => setY1(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>
            </div>
            <div>
              <label className="text-cyan-400">Point B: ({x2}, {y2})</label>
              <div className="flex gap-1 mt-0.5">
                <input
                  type="range"
                  min="-6"
                  max="6"
                  value={x2}
                  onChange={(e) => setX2(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={y2}
                  onChange={(e) => setY2(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          </div>

          <div className="pt-1 border-t border-slate-800 flex items-center justify-between">
            <span className="text-slate-400">Section Ratio <InlineMath math="m:n" />:</span>
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-mono">{mRatio} : {nRatio}</span>
              <button
                onClick={() => setMRatio(Math.max(1, (mRatio % 4) + 1))}
                className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 rounded text-[11px]"
              >
                m++
              </button>
              <button
                onClick={() => setNRatio(Math.max(1, (nRatio % 4) + 1))}
                className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 rounded text-[11px]"
              >
                n++
              </button>
              <button
                onClick={() => setIsExternal(!isExternal)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  isExternal ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {isExternal ? 'External (-n)' : 'Internal (+n)'}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Computed Quantities</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Distance AB:</span>
            <span className="text-sky-300 font-bold">{fmtNum(dist)} <span className="text-[10px] text-slate-500 font-normal">units</span></span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Midpoint M:</span>
            <span className="text-purple-300 font-bold">({fmtNum(mid.x)}, {fmtNum(mid.y)})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Section Point P:</span>
            <span className="text-emerald-300 font-bold">
              {sec ? `(${fmtNum(sec.x)}, ${fmtNum(sec.y)})` : 'undefined (m=n external)'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Point A Quadrant:</span>
            <span className="text-amber-300 text-[11px]">{classifyQuadrant(p1)}</span>
          </div>
          {showTriangle && (
            <div className="flex justify-between pt-1 border-t border-slate-800">
              <span className="text-amber-400">Area of ΔABC:</span>
              <span className="text-amber-300 font-bold">{fmtNum(triArea)} sq units</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
