import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, hyperbolaProperties, sampleHyperbolaBranches, Point2D } from '../../coordEngine';

export const HyperbolaLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(2);
  const [tParam, setTParam] = useState<number>(1);
  const [isRectangular, setIsRectangular] = useState<boolean>(false);

  // If rectangular hyperbola, a = b
  const effA = isRectangular ? 2.5 : a;
  const effB = isRectangular ? 2.5 : b;

  const info = hyperbolaProperties(effA, effB, 'horizontal', 0, 0);
  const branches: [Point2D[], Point2D[]] = info
    ? sampleHyperbolaBranches(info, 1.8, 60)
    : [[], []];

  // Point on right branch: (a*cosh(t), b*sinh(t))
  const px = effA * Math.cosh(tParam);
  const py = effB * Math.sinh(tParam);

  const f1 = info?.foci[0] || { x: 0, y: 0 };
  const f2 = info?.foci[1] || { x: 0, y: 0 };
  const d1 = Math.hypot(px - f1.x, py - f1.y);
  const d2 = Math.hypot(px - f2.x, py - f2.y);
  const diffDist = Math.abs(d1 - d2); // Should equal 2a!

  // Svg mapping: [-8, 8] x [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 22;
  const toSvgY = (y: number) => 130 - y * 22;

  let pathRight = '';
  branches[0].forEach((p, idx) => {
    pathRight += idx === 0 ? `M ${toSvgX(p.x)} ${toSvgY(p.y)}` : ` L ${toSvgX(p.x)} ${toSvgY(p.y)}`;
  });

  let pathLeft = '';
  branches[1].forEach((p, idx) => {
    pathLeft += idx === 0 ? `M ${toSvgX(p.x)} ${toSvgY(p.y)}` : ` L ${toSvgX(p.x)} ${toSvgY(p.y)}`;
  });

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Hyperbola: Two Disconnected Branches & Asymptotes</h4>
          <p className="text-xs text-slate-400">
            Eccentricity <InlineMath math="e = \frac{c}{a} > 1" />, Focal Difference <InlineMath math="|SP - S'P| = 2a" />
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsRectangular(!isRectangular)}
            className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
              isRectangular ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isRectangular ? 'Mode: Rectangular (a = b)' : 'Set Rectangular (e = √2)'}
          </button>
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

          {/* Asymptotes y = ±(b/a)x */}
          {info && (
            <g>
              <line
                x1={toSvgX(-7)}
                y1={toSvgY((-effB / effA) * -7)}
                x2={toSvgX(7)}
                y2={toSvgY((-effB / effA) * 7)}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <line
                x1={toSvgX(-7)}
                y1={toSvgY((effB / effA) * -7)}
                x2={toSvgX(7)}
                y2={toSvgY((effB / effA) * 7)}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x={toSvgX(5.5)} y={toSvgY((effB / effA) * 5.5) - 6} fill="#64748b" fontSize="9">
                y = (b/a)x
              </text>
            </g>
          )}

          {/* Two Disconnected Branches */}
          {pathRight && <path d={pathRight} fill="none" stroke="#38bdf8" strokeWidth="2.5" />}
          {pathLeft && <path d={pathLeft} fill="none" stroke="#38bdf8" strokeWidth="2.5" />}

          {/* Directrices */}
          {info && (
            <>
              <line x1={toSvgX(-effA / info.e)} y1={10} x2={toSvgX(-effA / info.e)} y2={250} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
              <line x1={toSvgX(effA / info.e)} y1={10} x2={toSvgX(effA / info.e)} y2={250} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
            </>
          )}

          {/* Foci S and S' */}
          {info && (
            <>
              <circle cx={toSvgX(f1.x)} cy={toSvgY(f1.y)} r="4.5" fill="#f59e0b" />
              <text x={toSvgX(f1.x) - 12} y={toSvgY(f1.y) + 14} fill="#fbbf24" fontSize="10" fontWeight="bold">S'</text>
              <circle cx={toSvgX(f2.x)} cy={toSvgY(f2.y)} r="4.5" fill="#f59e0b" />
              <text x={toSvgX(f2.x) + 6} y={toSvgY(f2.y) + 14} fill="#fbbf24" fontSize="10" fontWeight="bold">S</text>

              {/* Focal Strings to Point P */}
              <line x1={toSvgX(f1.x)} y1={toSvgY(f1.y)} x2={toSvgX(px)} y2={toSvgY(py)} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 2" />
              <line x1={toSvgX(f2.x)} y1={toSvgY(f2.y)} x2={toSvgX(px)} y2={toSvgY(py)} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 2" />
            </>
          )}

          {/* Test Point P */}
          <circle cx={toSvgX(px)} cy={toSvgY(py)} r="5" fill="#f43f5e" />
          <text x={toSvgX(px) + 8} y={toSvgY(py) - 6} fill="#fb7185" fontSize="10.5" fontWeight="bold">
            P
          </text>
        </svg>
      </div>

      {/* Controls & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Parameters & Point Controls</div>
          {!isRectangular && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-sky-400">Semi-transverse a: {a}</span>
                <input type="range" min="2" max="4.5" step="0.5" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400 mt-1" />
              </div>
              <div>
                <span className="text-cyan-400">Semi-conjugate b: {b}</span>
                <input type="range" min="1.5" max="4" step="0.5" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-cyan-400 mt-1" />
              </div>
            </div>
          )}
          <div className="pt-1 border-t border-slate-800">
            <div className="flex justify-between text-rose-400">
              <span>Parametric t: {fmtNum(tParam, 1)}</span>
              <span className="font-mono">P({fmtNum(px, 1)}, {fmtNum(py, 1)})</span>
            </div>
            <input type="range" min="-1.5" max="1.5" step="0.1" value={tParam} onChange={(e) => setTParam(Number(e.target.value))} className="w-full accent-rose-400 mt-1" />
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Hyperbola Analysis</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Focal Distance c = √(a² + b²):</span>
            <span className="text-amber-300 font-bold">{fmtNum(info?.c || 0, 2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Eccentricity e = c/a:</span>
            <span className="text-emerald-300 font-bold">
              {fmtNum(info?.e || 0, 3)} {isRectangular ? '(= √2 ≈ 1.414)' : '(&gt; 1)'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Asymptote Angle:</span>
            <span className="text-slate-200">
              {isRectangular ? '90° (Perpendicular!)' : `${fmtNum((2 * Math.atan(effB / effA) * 180) / Math.PI, 1)}°`}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-amber-400 font-sans font-semibold">Focal Difference |SP - S'P|:</span>
            <span className="text-amber-300 font-bold">{fmtNum(diffDist, 2)} = 2a ({2 * effA})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
