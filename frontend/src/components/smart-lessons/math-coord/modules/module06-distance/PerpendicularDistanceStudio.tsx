import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  fmtNum,
  parallelLinesDistance,
  pointLineDistanceInfo,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const PerpendicularDistanceStudio: React.FC = () => {
  const [mode, setMode] = useState<'point-line' | 'parallel'>('point-line');
  const [ptP, setPtP] = useState<Point2D>({ x: 2, y: 4 });
  const [A, setA] = useState(3);
  const [B, setB] = useState(-4);
  const [C, setC] = useState(5);
  const [C2, setC2] = useState(-10);

  const line1 = { A, B, C };
  const line2 = { A, B, C: C2 };
  const info = pointLineDistanceInfo(ptP, line1);
  const parallelDist = parallelLinesDistance(A, B, C, C2);

  // Small right-angle marker near foot H
  const rightAngleSegments: { from: Point2D; to: Point2D; color: string; strokeWidth?: number }[] = [];
  if (mode === 'point-line' && info && info.distance > 0.35) {
    const H = info.foot;
    const nLen = Math.hypot(A, B);
    const ux = (-B / nLen) * 0.45;
    const uy = (A / nLen) * 0.45;
    const vx = ((ptP.x - H.x) / info.distance) * 0.45;
    const vy = ((ptP.y - H.y) / info.distance) * 0.45;
    const p1 = { x: H.x + ux, y: H.y + uy };
    const p2 = { x: H.x + ux + vx, y: H.y + uy + vy };
    const p3 = { x: H.x + vx, y: H.y + vy };
    rightAngleSegments.push(
      { from: p1, to: p2, color: '#34d399', strokeWidth: 1.4 },
      { from: p2, to: p3, color: '#34d399', strokeWidth: 1.4 }
    );
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 06 · Perpendicular Distance &amp; Foot Projector
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Drag point P(x₀, y₀) to inspect live projection foot H, signed half-plane side, or parallel-line separation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPtP({ x: 2, y: 4 });
            setA(3); setB(-4); setC(5); setC2(-10);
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
          onClick={() => setMode('point-line')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            mode === 'point-line'
              ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
          }`}
        >
          Point to Line Distance &amp; Foot
        </button>
        <button
          type="button"
          onClick={() => setMode('parallel')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            mode === 'parallel'
              ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
          }`}
        >
          Distance Between Parallel Lines
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={7}
            lines={[
              ...(info ? [{ line: line1, color: '#38bdf8', strokeWidth: 2.5, label: 'L1' }] : []),
              ...(mode === 'parallel' && info ? [{ line: line2, color: '#f59e0b', strokeWidth: 2.5, label: 'L2' }] : []),
            ]}
            segments={[
              ...(mode === 'point-line' && info
                ? [{ from: ptP, to: info.foot, color: '#34d399', dashed: true, strokeWidth: 2, label: `d=${fmtNum(info.distance, 2)}` }]
                : []),
              ...rightAngleSegments,
            ]}
            points={
              mode === 'point-line'
                ? [
                    {
                      id: 'P',
                      point: ptP,
                      color: '#f59e0b',
                      label: `P(${fmtNum(ptP.x, 1)}, ${fmtNum(ptP.y, 1)})`,
                      draggable: true,
                      onDrag: setPtP,
                      radius: 6,
                    },
                    ...(info
                      ? [
                          {
                            id: 'H',
                            point: info.foot,
                            color: '#34d399',
                            label: `H(${fmtNum(info.foot.x, 1)}, ${fmtNum(info.foot.y, 1)})`,
                            radius: 5,
                          },
                        ]
                      : []),
                  ]
                : []
            }
            ariaLabel="Perpendicular distance from point P to line showing exact foot H and right angle marker"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-sky-300">
              Line Coefficients: {A}x {B >= 0 ? '+' : '-'} {Math.abs(B)}y {C >= 0 ? '+' : '-'} {Math.abs(C)} = 0
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label>A={A}<input type="range" min={-5} max={5} step={1} value={A} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>B={B}<input type="range" min={-5} max={5} step={1} value={B} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>C₁={C}<input type="range" min={-12} max={12} step={1} value={C} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
            {mode === 'parallel' && (
              <label className="block pt-1 text-amber-300">
                Parallel C₂ = {C2}
                <input type="range" min={-12} max={12} step={1} value={C2} onChange={(e) => setC2(Number(e.target.value))} className="w-full accent-amber-400" />
              </label>
            )}
          </div>

          {!info ? (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/25 p-4 text-rose-200">
              Invalid line: A and B cannot both be 0.
            </div>
          ) : mode === 'point-line' ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">
                Exact Projection Metrics
              </div>
              <div className="text-sm font-mono text-white">
                d = {fmtNum(info.distance, 3)}
              </div>
              <div className="text-slate-300">
                <InlineMath
                  math={String.raw`\frac{|A x_0 + B y_0 + C|}{\sqrt{A^2 + B^2}} = \frac{|${fmtNum(A * ptP.x + B * ptP.y + C, 2)}|}{\sqrt{${A * A + B * B}}} = ${fmtNum(info.distance, 3)}`}
                />
              </div>
              <div className="text-emerald-200">
                Foot <InlineMath math={`H = (${fmtNum(info.foot.x, 2)}, ${fmtNum(info.foot.y, 2)})`} />
              </div>
              <div className="text-slate-400">
                Signed value <InlineMath math={`A x_0 + B y_0 + C = ${fmtNum(A * ptP.x + B * ptP.y + C, 2)}`} />:{' '}
                {Math.abs(info.distance) < 0.05
                  ? 'Point lies ON the line'
                  : info.signedDistance > 0
                  ? 'Positive half-plane side (+n̂)'
                  : 'Negative half-plane side (-n̂)'}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">
                Parallel Separation
              </div>
              <div className="text-sm font-mono text-white">
                d = {parallelDist !== null ? fmtNum(parallelDist, 3) : '—'}
              </div>
              <div className="text-slate-300">
                <InlineMath
                  math={String.raw`d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}} = \frac{|${C} - (${C2})|}{\sqrt{${A * A + B * B}}} = ${parallelDist !== null ? fmtNum(parallelDist, 3) : ''}`}
                />
              </div>
              <div className="text-slate-400">
                Remember: A and B MUST match across both lines before subtracting C₁ and C₂!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
