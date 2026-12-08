import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, classifyLinePair } from '../../coordEngine';

export const LineRelationshipsLab: React.FC = () => {
  const [a1, setA1] = useState<number>(1);
  const [b1, setB1] = useState<number>(2);
  const [c1, setC1] = useState<number>(-4);

  const [a2, setA2] = useState<number>(2);
  const [b2, setB2] = useState<number>(-1);
  const [c2, setC2] = useState<number>(-3);

  const L1 = { A: a1, B: b1, C: c1 };
  const L2 = { A: a2, B: b2, C: c2 };

  const classification = classifyLinePair(L1, L2);
  const detD = a1 * b2 - a2 * b1;
  const dotProd = a1 * a2 + b1 * b2;

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  // Preset scenarios
  const setScenario = (type: 'intersect' | 'perp' | 'parallel' | 'coincident') => {
    if (type === 'intersect') {
      setA1(1); setB1(1); setC1(-2);
      setA2(1); setB2(-2); setC2(4);
    } else if (type === 'perp') {
      setA1(2); setB1(1); setC1(-3);
      setA2(1); setB2(-2); setC2(2);
    } else if (type === 'parallel') {
      setA1(2); setB1(3); setC1(-6);
      setA2(2); setB2(3); setC2(3);
    } else if (type === 'coincident') {
      setA1(1); setB1(-2); setC1(3);
      setA2(2); setB2(-4); setC2(6);
    }
  };

  // Endpoints for line 1
  let x1L = -6, y1L = Math.abs(b1) > 1e-5 ? -(a1 * -6 + c1) / b1 : 0;
  let x1R = 6, y1R = Math.abs(b1) > 1e-5 ? -(a1 * 6 + c1) / b1 : 0;
  if (Math.abs(b1) <= 1e-5) {
    x1L = -c1 / a1; x1R = -c1 / a1; y1L = -5; y1R = 5;
  }

  // Endpoints for line 2
  let x2L = -6, y2L = Math.abs(b2) > 1e-5 ? -(a2 * -6 + c2) / b2 : 0;
  let x2R = 6, y2R = Math.abs(b2) > 1e-5 ? -(a2 * 6 + c2) / b2 : 0;
  if (Math.abs(b2) <= 1e-5) {
    x2L = -c2 / a2; x2R = -c2 / a2; y2L = -5; y2R = 5;
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">General Form Line Relationships & Determinants</h4>
          <p className="text-xs text-slate-400">
            Discriminant <InlineMath math="D = A_1 B_2 - A_2 B_1" />, Perpendicularity <InlineMath math="A_1 A_2 + B_1 B_2 = 0" />
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          <button onClick={() => setScenario('perp')} className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-emerald-300">
            Perpendicular
          </button>
          <button onClick={() => setScenario('parallel')} className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-cyan-300">
            Parallel
          </button>
          <button onClick={() => setScenario('coincident')} className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-purple-300">
            Coincident
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />

          {/* Line 1 */}
          <line x1={toSvgX(x1L)} y1={toSvgY(y1L)} x2={toSvgX(x1R)} y2={toSvgY(y1R)} stroke="#38bdf8" strokeWidth="2.5" />

          {/* Line 2 */}
          <line x1={toSvgX(x2L)} y1={toSvgY(y2L)} x2={toSvgX(x2R)} y2={toSvgY(y2R)} stroke="#f43f5e" strokeWidth="2" strokeDasharray={classification.relation === 'coincident' ? '5 5' : undefined} />

          {/* Intersection Point */}
          {classification.intersection && (
            <g>
              <circle cx={toSvgX(classification.intersection.x)} cy={toSvgY(classification.intersection.y)} r="5" fill="#f59e0b" />
              <text
                x={toSvgX(classification.intersection.x) + 8}
                y={toSvgY(classification.intersection.y) - 8}
                fill="#fbbf24"
                fontSize="10"
                fontWeight="bold"
              >
                P({fmtNum(classification.intersection.x, 2)}, {fmtNum(classification.intersection.y, 2)})
              </text>
            </g>
          )}

          {/* Labels */}
          <text x={30} y={30} fill="#38bdf8" fontSize="10" fontWeight="bold">
            L₁: {a1}x {b1 >= 0 ? '+ ' + b1 : '- ' + Math.abs(b1)}y {c1 >= 0 ? '+ ' + c1 : '- ' + Math.abs(c1)} = 0
          </text>
          <text x={30} y={46} fill="#f43f5e" fontSize="10" fontWeight="bold">
            L₂: {a2}x {b2 >= 0 ? '+ ' + b2 : '- ' + Math.abs(b2)}y {c2 >= 0 ? '+ ' + c2 : '- ' + Math.abs(c2)} = 0
          </text>
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Coefficients</div>
          <div className="space-y-1">
            <span className="text-sky-400 font-medium">Line 1: A₁={a1}, B₁={b1}, C₁={c1}</span>
            <div className="grid grid-cols-3 gap-1">
              <input type="range" min="-4" max="4" value={a1} onChange={(e) => setA1(Number(e.target.value))} className="w-full accent-sky-400" />
              <input type="range" min="-4" max="4" value={b1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-sky-400" />
              <input type="range" min="-6" max="6" value={c1} onChange={(e) => setC1(Number(e.target.value))} className="w-full accent-sky-400" />
            </div>
          </div>
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <span className="text-rose-400 font-medium">Line 2: A₂={a2}, B₂={b2}, C₂={c2}</span>
            <div className="grid grid-cols-3 gap-1">
              <input type="range" min="-4" max="4" value={a2} onChange={(e) => setA2(Number(e.target.value))} className="w-full accent-rose-400" />
              <input type="range" min="-4" max="4" value={b2} onChange={(e) => setB2(Number(e.target.value))} className="w-full accent-rose-400" />
              <input type="range" min="-6" max="6" value={c2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-rose-400" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">System Classification</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Determinant D = A₁B₂ - A₂B₁:</span>
            <span className={`font-bold ${Math.abs(detD) < 1e-5 ? 'text-amber-400' : 'text-slate-200'}`}>
              {detD}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Dot Product A₁A₂ + B₁B₂:</span>
            <span className={`font-bold ${Math.abs(dotProd) < 1e-5 ? 'text-emerald-400' : 'text-slate-200'}`}>
              {dotProd}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Relationship:</span>
            <span className="font-bold text-amber-300 uppercase text-[11px]">
              {classification.relation}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Intersection:</span>
            <span className="text-emerald-300">
              {classification.intersection
                ? `(${fmtNum(classification.intersection.x, 2)}, ${fmtNum(classification.intersection.y, 2)})`
                : classification.relation === 'coincident'
                ? 'Infinite solutions (same line)'
                : 'No intersection (parallel)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
