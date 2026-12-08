import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, ellipseProperties, sampleEllipse } from '../../coordEngine';

export const EllipseLab: React.FC = () => {
  const [a, setA] = useState<number>(4);
  const [b, setB] = useState<number>(2.5);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [thetaDeg, setThetaDeg] = useState<number>(45);

  const info = ellipseProperties(a, b, orientation, 0, 0);
  const pts = info ? sampleEllipse(info, 100) : [];

  // Parametric test point P
  const rad = (thetaDeg * Math.PI) / 180;
  const px = orientation === 'horizontal' ? a * Math.cos(rad) : b * Math.cos(rad);
  const py = orientation === 'horizontal' ? b * Math.sin(rad) : a * Math.sin(rad);

  // Distances to foci: SP and S'P
  const f1 = info?.foci[0] || { x: 0, y: 0 };
  const f2 = info?.foci[1] || { x: 0, y: 0 };
  const d1 = Math.hypot(px - f1.x, py - f1.y);
  const d2 = Math.hypot(px - f2.x, py - f2.y);
  const sumDist = d1 + d2; // Should equal 2a!

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  const pathD = pts.reduce(
    (acc, p, idx) =>
      idx === 0 ? `M ${toSvgX(p.x)} ${toSvgY(p.y)}` : `${acc} L ${toSvgX(p.x)} ${toSvgY(p.y)}`,
    ''
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Ellipse: Geometry, Foci & String Property</h4>
          <p className="text-xs text-slate-400">
            Eccentricity <InlineMath math="e = \frac{c}{a} \in (0, 1)" />, String Property <InlineMath math="SP + S'P = 2a" />
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setOrientation(orientation === 'horizontal' ? 'vertical' : 'horizontal')}
            className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-cyan-300 border border-slate-700"
          >
            {orientation === 'horizontal' ? 'Horizontal (a > b)' : 'Vertical (b > a)'}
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

          {/* Ellipse curve */}
          {pathD && (
            <path
              d={`${pathD} Z`}
              fill="rgba(56, 189, 248, 0.08)"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
          )}

          {/* Directrices */}
          {info?.directrices && (
            <>
              {orientation === 'horizontal' ? (
                <>
                  <line x1={toSvgX(-info.a / info.e)} y1={10} x2={toSvgX(-info.a / info.e)} y2={250} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" />
                  <line x1={toSvgX(info.a / info.e)} y1={10} x2={toSvgX(info.a / info.e)} y2={250} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" />
                </>
              ) : (
                <>
                  <line x1={20} y1={toSvgY(-info.a / info.e)} x2={380} y2={toSvgY(-info.a / info.e)} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" />
                  <line x1={20} y1={toSvgY(info.a / info.e)} x2={380} y2={toSvgY(info.a / info.e)} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" />
                </>
              )}
            </>
          )}

          {/* Foci S and S' */}
          {info && (
            <>
              <circle cx={toSvgX(f1.x)} cy={toSvgY(f1.y)} r="4.5" fill="#f59e0b" />
              <text x={toSvgX(f1.x) - 12} y={toSvgY(f1.y) + 14} fill="#fbbf24" fontSize="10" fontWeight="bold">S'</text>
              <circle cx={toSvgX(f2.x)} cy={toSvgY(f2.y)} r="4.5" fill="#f59e0b" />
              <text x={toSvgX(f2.x) + 6} y={toSvgY(f2.y) + 14} fill="#fbbf24" fontSize="10" fontWeight="bold">S</text>

              {/* Focal strings from S and S' to Point P */}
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

      {/* Sliders & Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Semi-Axes & Point P</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-sky-400">Semi-major a: {a}</span>
              <input type="range" min="3" max="5.5" step="0.25" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400 mt-1" />
            </div>
            <div>
              <span className="text-cyan-400">Semi-minor b: {b}</span>
              <input type="range" min="1" max={a - 0.25} step="0.25" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-cyan-400 mt-1" />
            </div>
          </div>
          <div className="pt-1 border-t border-slate-800">
            <div className="flex justify-between text-rose-400">
              <span>Position Angle θ: {thetaDeg}°</span>
              <span className="font-mono">P({fmtNum(px, 1)}, {fmtNum(py, 1)})</span>
            </div>
            <input type="range" min="0" max="360" step="5" value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} className="w-full accent-rose-400 mt-1" />
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Key Ellipse Parameters</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Focal Distance c = √(a² - b²):</span>
            <span className="text-amber-300 font-bold">{fmtNum(info?.c || 0, 2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Eccentricity e = c/a:</span>
            <span className="text-emerald-300 font-bold">{fmtNum(info?.e || 0, 3)} (&lt; 1)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Latus Rectum (2b²/a):</span>
            <span className="text-slate-200">{fmtNum(info?.latusRectum || 0, 2)} units</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-amber-400 font-sans font-semibold">Focal Sum SP + S'P:</span>
            <span className="text-amber-300 font-bold">{fmtNum(sumDist, 2)} = 2a ({2 * a})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
