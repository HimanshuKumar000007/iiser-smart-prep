import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { triangleAreaFromPoints, formatEntry } from '../../matrixEngine';

export const TriangleAreaLab: React.FC = () => {
  const [p1, setP1] = useState<[number, number]>([1, 1]);
  const [p2, setP2] = useState<[number, number]>([4, 5]);
  const [p3, setP3] = useState<[number, number]>([6, 2]);

  const { det, signedArea, area, isCollinear } = useMemo(
    () => triangleAreaFromPoints(p1, p2, p3),
    [p1, p2, p3]
  );

  const setCollinearPreset = () => {
    setP1([1, 2]);
    setP2([2, 4]);
    setP3([3, 6]);
  };

  const setEquilateralPreset = () => {
    setP1([1, 1]);
    setP2([5, 1]);
    setP3([3, 4.46]);
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 11 — Geometric Applications of Determinants
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Triangle Area, Coordinate Vertices & Collinearity Criterion
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={setCollinearPreset}
            className="px-2.5 py-1 rounded bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono cursor-pointer"
          >
            Test Collinear (Area = 0)
          </button>
          <button
            onClick={setEquilateralPreset}
            className="px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono cursor-pointer"
          >
            Standard Triangle
          </button>
        </div>
      </div>

      {/* Coordinate Input Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#090D22] p-3 rounded-xl border border-white/5">
        {/* Point A */}
        <div className="space-y-1.5 p-2 rounded bg-black/40 border border-white/5">
          <span className="font-mono text-cyan-400 font-bold block">Vertex A(x₁, y₁)</span>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">x₁: {p1[0]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p1[0]}
              onChange={(e) => setP1([parseFloat(e.target.value), p1[1]])}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">y₁: {p1[1]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p1[1]}
              onChange={(e) => setP1([p1[0], parseFloat(e.target.value)])}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Point B */}
        <div className="space-y-1.5 p-2 rounded bg-black/40 border border-white/5">
          <span className="font-mono text-pink-400 font-bold block">Vertex B(x₂, y₂)</span>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">x₂: {p2[0]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p2[0]}
              onChange={(e) => setP2([parseFloat(e.target.value), p2[1]])}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">y₂: {p2[1]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p2[1]}
              onChange={(e) => setP2([p2[0], parseFloat(e.target.value)])}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Point C */}
        <div className="space-y-1.5 p-2 rounded bg-black/40 border border-white/5">
          <span className="font-mono text-amber-400 font-bold block">Vertex C(x₃, y₃)</span>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">x₃: {p3[0]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p3[0]}
              onChange={(e) => setP3([parseFloat(e.target.value), p3[1]])}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">y₃: {p3[1]}</span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={p3[1]}
              onChange={(e) => setP3([p3[0], parseFloat(e.target.value)])}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* SVG Canvas & Mathematical Formulation */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* 2D Plane Coordinate Canvas */}
        <div className="md:col-span-6 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center">
          <svg viewBox="0 0 240 200" className="w-full max-w-[260px] h-auto overflow-visible">
            {/* Grid background */}
            <defs>
              <pattern id="grid-plane" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.05" />
              </pattern>
            </defs>
            <rect width="240" height="200" fill="url(#grid-plane)" rx="6" />

            {/* Axes */}
            <line x1="20" y1="180" x2="230" y2="180" stroke="#64748B" strokeWidth="1.5" />
            <line x1="20" y1="10" x2="20" y2="180" stroke="#64748B" strokeWidth="1.5" />

            {/* Triangle polygon */}
            {(() => {
              const sx = (x: number) => 20 + x * 24;
              const sy = (y: number) => 180 - y * 20;

              const ax = sx(p1[0]), ay = sy(p1[1]);
              const bx = sx(p2[0]), by = sy(p2[1]);
              const cx = sx(p3[0]), cy = sy(p3[1]);

              return (
                <>
                  <polygon
                    points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
                    fill={isCollinear ? 'none' : '#F59E0B'}
                    fillOpacity="0.25"
                    stroke={isCollinear ? '#F43F5E' : '#F59E0B'}
                    strokeWidth="2.5"
                    strokeDasharray={isCollinear ? '4,4' : undefined}
                  />

                  {/* Vertices circles */}
                  <circle cx={ax} cy={ay} r="4" fill="#06B6D4" />
                  <text x={ax - 5} y={ay - 7} fill="#06B6D4" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    A({p1[0]},{p1[1]})
                  </text>

                  <circle cx={bx} cy={by} r="4" fill="#EC4899" />
                  <text x={bx + 5} y={by - 5} fill="#EC4899" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    B({p2[0]},{p2[1]})
                  </text>

                  <circle cx={cx} cy={cy} r="4" fill="#F59E0B" />
                  <text x={cx + 5} y={cy + 12} fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    C({p3[0]},{p3[1]})
                  </text>
                </>
              );
            })()}
          </svg>

          <span className="text-[10px] font-mono text-white/50 mt-2">
            Orientation: {signedArea > 0 ? 'Counter-Clockwise (+)' : signedArea < 0 ? 'Clockwise (−)' : 'Degenerate / Collinear'}
          </span>
        </div>

        {/* Determinant Formulation Card */}
        <div className="md:col-span-6 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Coordinate Determinant Formulation
            </span>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-xs text-white/90">
              <InlineMath
                math={`\\Delta = \\begin{vmatrix} ${p1[0]} & ${p1[1]} & 1 \\\\ ${p2[0]} & ${p2[1]} & 1 \\\\ ${p3[0]} & ${p3[1]} & 1 \\end{vmatrix} = ${formatEntry(det)}`}
              />
            </div>

            <div className="flex justify-between items-center py-1 border-t border-white/5 font-mono">
              <span className="text-white/70">Geometric Area:</span>
              <span className="text-amber-400 font-bold text-base">
                Area = ½ |Δ| = {formatEntry(area)} sq units
              </span>
            </div>

            <div className="flex justify-between items-center py-1 border-t border-white/5 font-mono">
              <span className="text-white/70">Collinearity Status:</span>
              <span className={`font-bold ${isCollinear ? 'text-rose-400' : 'text-emerald-400'}`}>
                {isCollinear ? 'COLLINEAR (Δ = 0)' : 'NON-COLLINEAR (Valid Triangle)'}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed font-mono">
            <strong className="text-amber-400 block mb-0.5">Vector Algebra Cross-Link:</strong>
            Area of ΔABC = ½ |AB × AC|. Determinant evaluates identically to the 2D cross-product area. If Δ = 0, the three points lie on a straight line.
          </div>
        </div>
      </div>
    </div>
  );
};
