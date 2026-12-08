import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Matrix, solveLinearSystem, formatEntry } from '../../matrixEngine';

export const LinearSystemSolverLab: React.FC = () => {
  // 2-equation mode: a1 x + b1 y = c1, a2 x + b2 y = c2
  const [eq1, setEq1] = useState<{ a: number; b: number; c: number }>({ a: 2, b: 1, c: 5 });
  const [eq2, setEq2] = useState<{ a: number; b: number; c: number }>({ a: 1, b: 3, c: 5 });

  const A: Matrix = [
    [eq1.a, eq1.b],
    [eq2.a, eq2.b],
  ];
  const B = [eq1.c, eq2.c];

  const systemResult = useMemo(() => solveLinearSystem(A, B), [A, B]);

  const D = systemResult.det;
  const D1 = systemResult.cramerDets[0] ?? 0;
  const D2 = systemResult.cramerDets[1] ?? 0;

  const solX = systemResult.solution ? systemResult.solution[0] : null;
  const solY = systemResult.solution ? systemResult.solution[1] : null;

  // Preset scenarios
  const setUniquePreset = () => {
    setEq1({ a: 2, b: 1, c: 5 });
    setEq2({ a: 1, b: 3, c: 5 });
  };

  const setNoSolutionPreset = () => {
    setEq1({ a: 2, b: 4, c: 6 });
    setEq2({ a: 1, b: 2, c: 5 }); // D = 0, D1 != 0 (parallel distinct)
  };

  const setInfinitePreset = () => {
    setEq1({ a: 2, b: 4, c: 6 });
    setEq2({ a: 1, b: 2, c: 3 }); // D = 0, D1 = D2 = 0 (coincident)
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 14 — Linear Systems & Cramer's Rule Engine
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Matrix Equation AX = B, Cramer's Determinants & Geometric Lines
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <button
            onClick={setUniquePreset}
            className="px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 cursor-pointer"
          >
            Unique Solution
          </button>
          <button
            onClick={setNoSolutionPreset}
            className="px-2.5 py-1 rounded bg-rose-500/15 border border-rose-500/30 text-rose-300 cursor-pointer"
          >
            No Solution
          </button>
          <button
            onClick={setInfinitePreset}
            className="px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 cursor-pointer"
          >
            Infinite Solutions
          </button>
        </div>
      </div>

      {/* Equations Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#090D22] p-3 rounded-xl border border-white/5">
        <div className="space-y-1.5 p-2 bg-black/40 rounded border border-white/5">
          <span className="font-mono text-cyan-400 font-bold block">Line 1: a₁x + b₁y = c₁</span>
          <div className="flex items-center gap-2 font-mono">
            <span>a₁:</span>
            <input
              type="number"
              value={eq1.a}
              onChange={(e) => setEq1({ ...eq1, a: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
            <span>b₁:</span>
            <input
              type="number"
              value={eq1.b}
              onChange={(e) => setEq1({ ...eq1, b: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
            <span>c₁:</span>
            <input
              type="number"
              value={eq1.c}
              onChange={(e) => setEq1({ ...eq1, c: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
          </div>
        </div>

        <div className="space-y-1.5 p-2 bg-black/40 rounded border border-white/5">
          <span className="font-mono text-pink-400 font-bold block">Line 2: a₂x + b₂y = c₂</span>
          <div className="flex items-center gap-2 font-mono">
            <span>a₂:</span>
            <input
              type="number"
              value={eq2.a}
              onChange={(e) => setEq2({ ...eq2, a: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
            <span>b₂:</span>
            <input
              type="number"
              value={eq2.b}
              onChange={(e) => setEq2({ ...eq2, b: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
            <span>c₂:</span>
            <input
              type="number"
              value={eq2.c}
              onChange={(e) => setEq2({ ...eq2, c: parseFloat(e.target.value) || 0 })}
              className="w-14 bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-white text-center"
            />
          </div>
        </div>
      </div>

      {/* Grid: Matrix Equation & Geometric Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Matrix Equation Display AX = B & Cramer Values */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs font-mono">
            <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold block">
              Matrix Representation AX = B
            </span>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 text-center text-sm text-white/90">
              <InlineMath
                math={`\\begin{bmatrix} ${eq1.a} & ${eq1.b} \\\\ ${eq2.a} & ${eq2.b} \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} ${eq1.c} \\\\ ${eq2.c} \\end{bmatrix}`}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">D = det(A)</span>
                <span className="text-amber-400 font-bold text-sm">{formatEntry(D)}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">D₁ (replace col 1)</span>
                <span className="text-cyan-400 font-bold text-sm">{formatEntry(D1)}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-[10px] text-white/50 block">D₂ (replace col 2)</span>
                <span className="text-pink-400 font-bold text-sm">{formatEntry(D2)}</span>
              </div>
            </div>

            {/* Solution Status */}
            <div
              className={`p-2.5 rounded-lg border text-center font-bold text-xs ${
                systemResult.classification === 'unique'
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  : systemResult.classification === 'no_solution'
                  ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                  : 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
              }`}
            >
              {systemResult.classification === 'unique' && (
                <span>
                  UNIQUE SOLUTION: x = D₁/D = {formatEntry(solX ?? 0)}, y = D₂/D = {formatEntry(solY ?? 0)}
                </span>
              )}
              {systemResult.classification === 'no_solution' && (
                <span>INCONSISTENT SYSTEM: D = 0 and D₁/D₂ ≠ 0. Parallel lines, No Solution!</span>
              )}
              {systemResult.classification === 'infinite_solutions' && (
                <span>DEPENDENT SYSTEM: D = D₁ = D₂ = 0. Coincident lines, Infinitely Many Solutions!</span>
              )}
            </div>
          </div>
        </div>

        {/* 2D Geometric Lines Visualization */}
        <div className="md:col-span-5 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center">
          <span className="text-xs font-mono text-white/60 mb-2">2D Straight-Line Geometric Interpretation</span>

          <svg viewBox="0 0 200 180" className="w-full max-w-[220px] h-auto overflow-visible">
            <defs>
              <pattern id="grid-sys" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.05" />
              </pattern>
            </defs>
            <rect width="200" height="180" fill="url(#grid-sys)" rx="4" />

            {/* Axes */}
            <line x1="20" y1="160" x2="190" y2="160" stroke="#64748B" strokeWidth="1" />
            <line x1="20" y1="10" x2="20" y2="160" stroke="#64748B" strokeWidth="1" />

            {/* Coordinate mapper */}
            {(() => {
              const sx = (x: number) => 20 + x * 20;
              const sy = (y: number) => 160 - y * 18;

              // Line 1 points: a1 x + b1 y = c1 => when x=0, y=c1/b1; when x=4, y=(c1 - 4a1)/b1
              const b1 = eq1.b !== 0 ? eq1.b : 0.001;
              const y1_0 = eq1.c / b1;
              const y1_4 = (eq1.c - 4 * eq1.a) / b1;

              // Line 2 points
              const b2 = eq2.b !== 0 ? eq2.b : 0.001;
              const y2_0 = eq2.c / b2;
              const y2_4 = (eq2.c - 4 * eq2.a) / b2;

              return (
                <>
                  {/* Line 1 */}
                  <line
                    x1={sx(0)}
                    y1={sy(y1_0)}
                    x2={sx(4)}
                    y2={sy(y1_4)}
                    stroke="#06B6D4"
                    strokeWidth="2.5"
                  />
                  {/* Line 2 */}
                  <line
                    x1={sx(0)}
                    y1={sy(y2_0)}
                    x2={sx(4)}
                    y2={sy(y2_4)}
                    stroke="#EC4899"
                    strokeWidth="2.5"
                    strokeDasharray={systemResult.classification === 'infinite_solutions' ? '4,4' : undefined}
                  />

                  {/* Intersection point if unique */}
                  {systemResult.classification === 'unique' && solX !== null && solY !== null && (
                    <>
                      <circle cx={sx(solX)} cy={sy(solY)} r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={sx(solX) + 6}
                        y={sy(solY) - 6}
                        fill="#F59E0B"
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        P({formatEntry(solX)},{formatEntry(solY)})
                      </text>
                    </>
                  )}
                </>
              );
            })()}
          </svg>

          <div className="flex items-center gap-3 text-[10px] font-mono mt-2">
            <span className="text-cyan-400">Line 1: L₁</span>
            <span className="text-pink-400">Line 2: L₂</span>
            {systemResult.classification === 'unique' && (
              <span className="text-amber-400 font-bold">Intersection Point P</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
