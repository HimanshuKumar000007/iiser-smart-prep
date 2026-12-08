import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  angleBetweenLinesDeg,
  classifyLinePair,
  fmtNum,
  getIntercepts,
  getSlope,
  isValidLine,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const GeneralLineExplorer: React.FC = () => {
  const [A1, setA1] = useState(2);
  const [B1, setB1] = useState(3);
  const [C1, setC1] = useState(-6);

  const [A2, setA2] = useState(3);
  const [B2, setB2] = useState(-2);
  const [C2, setC2] = useState(4);

  const L1 = { A: A1, B: B1, C: C1 };
  const L2 = { A: A2, B: B2, C: C2 };
  const v1 = isValidLine(L1);
  const v2 = isValidLine(L2);

  const m1 = v1 ? getSlope(L1) : null;
  const int1 = v1 ? getIntercepts(L1) : { xInt: null, yInt: null };
  const det = A1 * B2 - A2 * B1;
  const intersection =
    v1 && v2 && Math.abs(det) > 1e-9
      ? { x: (B1 * C2 - B2 * C1) / det, y: (C1 * A2 - C2 * A1) / det }
      : null;

  const relation = v1 && v2 ? classifyLinePair(L1, L2).relation : null;
  const phi = v1 && v2 ? angleBetweenLinesDeg(L1, L2) : null;

  const n1Len = Math.hypot(A1, B1) || 1;
  const foot1 = v1
    ? { x: (-C1 * A1) / (A1 * A1 + B1 * B1), y: (-C1 * B1) / (A1 * A1 + B1 * B1) }
    : { x: 0, y: 0 };
  const normalTip = {
    x: foot1.x + (1.6 * A1) / n1Len,
    y: foot1.y + (1.6 * B1) / n1Len,
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 05 · General Equation &amp; Line-Pair Analyzer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect Ax + By + C = 0, its normal vector (A, B), intercepts, and intersection / parallelism with a second line.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setA1(2); setB1(3); setC1(-6);
            setA2(3); setB2(-2); setC2(4);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => { setA2(4); setB2(6); setC2(6); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Parallel Pair
        </button>
        <button
          type="button"
          onClick={() => { setA2(4); setB2(6); setC2(-12); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Coincident Lines
        </button>
        <button
          type="button"
          onClick={() => { setA2(3); setB2(-2); setC2(4); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Perpendicular (A₁A₂ + B₁B₂ = 0)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={7}
            lines={[
              ...(v1 ? [{ line: L1, color: '#38bdf8', strokeWidth: 2.5, label: 'L1' }] : []),
              ...(v2 ? [{ line: L2, color: '#f59e0b', strokeWidth: 2.2, dashed: relation === 'coincident', label: 'L2' }] : []),
            ]}
            segments={
              v1 ? [{ from: foot1, to: normalTip, color: '#34d399', strokeWidth: 2, label: 'n₁' }] : []
            }
            points={[
              ...(intersection
                ? [
                    {
                      id: 'X',
                      point: intersection,
                      color: '#e879f9',
                      label: `(${fmtNum(intersection.x, 1)}, ${fmtNum(intersection.y, 1)})`,
                      radius: 5.5,
                    },
                  ]
                : []),
            ]}
            ariaLabel="General line equation L1 and L2 explorer showing normal vector and intersection"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-sky-400/25 p-3.5 space-y-2">
            <div className="font-semibold text-sky-300">
              L₁: {A1}x {B1 >= 0 ? '+' : '-'} {Math.abs(B1)}y {C1 >= 0 ? '+' : '-'} {Math.abs(C1)} = 0
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label>A₁={A1}<input type="range" min={-5} max={5} step={1} value={A1} onChange={(e) => setA1(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>B₁={B1}<input type="range" min={-5} max={5} step={1} value={B1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>C₁={C1}<input type="range" min={-12} max={12} step={1} value={C1} onChange={(e) => setC1(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
            {v1 ? (
              <div className="text-slate-300 space-y-0.5 pt-1">
                <div>Normal: <InlineMath math={`\\vec{n}_1 = (${A1}, ${B1})`} /> · Slope: {m1 === null ? 'Undefined' : fmtNum(m1, 2)}</div>
                <div>x-int: {int1.xInt === null ? 'None' : fmtNum(int1.xInt, 2)} | y-int: {int1.yInt === null ? 'None' : fmtNum(int1.yInt, 2)}</div>
              </div>
            ) : (
              <div className="text-rose-300">Degenerate coefficients: A₁ and B₁ cannot both be 0!</div>
            )}
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-amber-400/25 p-3.5 space-y-2">
            <div className="font-semibold text-amber-300">
              L₂: {A2}x {B2 >= 0 ? '+' : '-'} {Math.abs(B2)}y {C2 >= 0 ? '+' : '-'} {Math.abs(C2)} = 0
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label>A₂={A2}<input type="range" min={-6} max={6} step={1} value={A2} onChange={(e) => setA2(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>B₂={B2}<input type="range" min={-6} max={6} step={1} value={B2} onChange={(e) => setB2(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>C₂={C2}<input type="range" min={-12} max={12} step={1} value={C2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            </div>
          </div>

          {v1 && v2 && relation && (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="uppercase tracking-wider font-semibold text-cyan-300">Line-Pair Diagnostics</span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 capitalize font-medium">{relation}</span>
              </div>
              <div>
                <InlineMath math={`A_1 B_2 - A_2 B_1 = ${det}`} /> &nbsp;|&nbsp;{' '}
                <InlineMath math={`A_1 A_2 + B_1 B_2 = ${A1 * A2 + B1 * B2}`} />
              </div>
              {phi !== null && <div>Acute angle φ = {fmtNum(phi, 2)}°</div>}
              {intersection ? (
                <div className="text-fuchsia-200 font-medium">
                  Intersection: ({fmtNum(intersection.x, 3)}, {fmtNum(intersection.y, 3)})
                </div>
              ) : (
                <div className="text-amber-200">
                  {relation === 'coincident' ? 'Infinitely many common points (same line).' : 'No intersection (parallel lines).'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
