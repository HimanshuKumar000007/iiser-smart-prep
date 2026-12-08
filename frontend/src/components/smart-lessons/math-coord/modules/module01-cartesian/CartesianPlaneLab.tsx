import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  classifyQuadrant,
  fmtNum,
  midpoint,
  pointDistance,
  sectionPoint,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const CartesianPlaneLab: React.FC = () => {
  const [ptA, setPtA] = useState<Point2D>({ x: -3, y: -2 });
  const [ptB, setPtB] = useState<Point2D>({ x: 5, y: 4 });
  const [mRatio, setMRatio] = useState(2);
  const [nRatio, setNRatio] = useState(3);
  const [isExternal, setIsExternal] = useState(false);

  const cornerC: Point2D = { x: ptB.x, y: ptA.y };
  const dx = Math.abs(ptB.x - ptA.x);
  const dy = Math.abs(ptB.y - ptA.y);
  const dist = pointDistance(ptA, ptB);
  const mid = midpoint(ptA, ptB);
  const sec = sectionPoint(ptA, ptB, mRatio, nRatio, isExternal);

  const reset = () => {
    setPtA({ x: -3, y: -2 });
    setPtB({ x: 5, y: 4 });
    setMRatio(2);
    setNRatio(3);
    setIsExternal(false);
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 01 · Cartesian Distance &amp; Section Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Drag points A and B on the plane or tune the section ratio m : n.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            showQuadrantLabels
            initialRange={8}
            segments={[
              { from: ptA, to: cornerC, color: '#38bdf8', dashed: true, strokeWidth: 1.5, label: `Δx=${fmtNum(dx)}` },
              { from: cornerC, to: ptB, color: '#f59e0b', dashed: true, strokeWidth: 1.5, label: `Δy=${fmtNum(dy)}` },
              { from: ptA, to: ptB, color: '#22d3ee', strokeWidth: 2.5 },
              ...(isExternal && sec
                ? [{ from: ptB, to: sec, color: '#a855f7', dashed: true, strokeWidth: 1.5 }]
                : []),
            ]}
            points={[
              {
                id: 'A',
                point: ptA,
                color: '#38bdf8',
                label: `A(${fmtNum(ptA.x, 1)}, ${fmtNum(ptA.y, 1)})`,
                draggable: true,
                onDrag: setPtA,
                radius: 6,
              },
              {
                id: 'B',
                point: ptB,
                color: '#f59e0b',
                label: `B(${fmtNum(ptB.x, 1)}, ${fmtNum(ptB.y, 1)})`,
                draggable: true,
                onDrag: setPtB,
                radius: 6,
              },
              {
                id: 'M',
                point: mid,
                color: '#34d399',
                label: `M(${fmtNum(mid.x, 1)}, ${fmtNum(mid.y, 1)})`,
                radius: 4.5,
              },
              ...(sec
                ? [
                    {
                      id: 'P',
                      point: sec,
                      color: '#e879f9',
                      label: `P(${fmtNum(sec.x, 1)}, ${fmtNum(sec.y, 1)})`,
                      radius: 5,
                    },
                  ]
                : []),
            ]}
            ariaLabel="Cartesian coordinate plane with draggable A and B, midpoint M, and section point P"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-[11px] uppercase tracking-wider text-sky-300 font-semibold">Point A</div>
              <div className="text-sm font-mono text-white mt-0.5">
                ({fmtNum(ptA.x)}, {fmtNum(ptA.y)})
              </div>
              <div className="text-[11px] text-slate-400 mt-1">{classifyQuadrant(ptA)}</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">Point B</div>
              <div className="text-sm font-mono text-white mt-0.5">
                ({fmtNum(ptB.x)}, {fmtNum(ptB.y)})
              </div>
              <div className="text-[11px] text-slate-400 mt-1">{classifyQuadrant(ptB)}</div>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Pythagorean Distance
            </div>
            <div className="text-sm text-slate-200">
              <InlineMath
                math={String.raw`d(A,B) = \sqrt{(${fmtNum(dx)})^2 + (${fmtNum(dy)})^2} = ${fmtNum(dist, 3)}`}
              />
            </div>
            <div className="text-xs text-slate-400">
              Midpoint <InlineMath math={String.raw`M = (${fmtNum(mid.x)}, ${fmtNum(mid.y)})`} />
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                Section Formula P ({mRatio} : {nRatio})
              </span>
              <div className="inline-flex rounded-lg bg-black/30 p-0.5 border border-white/10">
                <button
                  type="button"
                  onClick={() => setIsExternal(false)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    !isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Internal
                </button>
                <button
                  type="button"
                  onClick={() => setIsExternal(true)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  External
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs text-slate-300">
                <div className="flex justify-between mb-1">
                  <span>Ratio m</span>
                  <span className="font-mono text-fuchsia-300">{mRatio}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={mRatio}
                  onChange={(e) => setMRatio(Number(e.target.value))}
                  className="w-full accent-fuchsia-400"
                />
              </label>

              <label className="block text-xs text-slate-300">
                <div className="flex justify-between mb-1">
                  <span>Ratio n</span>
                  <span className="font-mono text-fuchsia-300">{nRatio}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={nRatio}
                  onChange={(e) => setNRatio(Number(e.target.value))}
                  className="w-full accent-fuchsia-400"
                />
              </label>
            </div>

            {sec ? (
              <div className="text-xs text-fuchsia-200 pt-1">
                <InlineMath
                  math={String.raw`P = \left(${fmtNum(sec.x)}, ${fmtNum(sec.y)}\right)`}
                />
              </div>
            ) : (
              <div className="text-xs text-amber-300 pt-1">
                External division undefined when <InlineMath math="m = n" /> (parallel limit at infinity).
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
