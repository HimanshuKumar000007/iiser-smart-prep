import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Line3D, Vec3, fmtNum, norm3, pointOnLine3D } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const LineEquations3DLab: React.FC = () => {
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(-1);
  const [az, setAz] = useState(1);
  const [bx, setBx] = useState(2);
  const [by, setBy] = useState(2);
  const [bz, setBz] = useState(1);
  const [lambda, setLambda] = useState(1.0);

  const base: Vec3 = { x: ax, y: ay, z: az };
  const dir: Vec3 = { x: bx, y: by, z: bz };
  const valid = norm3(dir) > 1e-6;
  const line: Line3D = { point: base, dir };
  const movedPt = pointOnLine3D(line, lambda);

  const fmtCartesian = (coord: string, aVal: number, bVal: number) => {
    const num = aVal === 0 ? coord : aVal > 0 ? `${coord} - ${aVal}` : `${coord} + ${Math.abs(aVal)}`;
    return bVal === 0 ? `${coord} = ${aVal}` : `\\frac{${num}}{${bVal}}`;
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 05 · Parametric Vector &amp; Cartesian Line Tracer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Slide parameter λ along r = a + λb, or set a direction component to 0 to inspect axis-parallel lines.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAx(1); setAy(-1); setAz(1); setBx(2); setBy(2); setBz(1); setLambda(1);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <button type="button" onClick={() => { setAx(1); setAy(-1); setAz(2); setBx(2); setBy(1); setBz(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Parallel to XY-Plane (c = 0)
        </button>
        <button type="button" onClick={() => { setAx(2); setAy(1); setAz(0); setBx(0); setBy(0); setBz(2); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Vertical Line (a = b = 0)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            lines={valid ? [{ line, color: '#22d3ee', width: 2.5, label: 'L' }] : []}
            segments={
              valid
                ? [
                    { from: { x: 0, y: 0, z: 0 }, to: base, color: '#38bdf8', width: 2, arrow: true, label: 'a' },
                    { from: base, to: movedPt, color: '#f59e0b', width: 2.2, arrow: true, label: `λb` },
                    { from: { x: 0, y: 0, z: 0 }, to: movedPt, color: '#e879f9', dashed: true, width: 2, arrow: true, label: 'r(λ)' },
                  ]
                : []
            }
            points={[
              { point: base, color: '#38bdf8', label: `A(${ax},${ay},${az})`, radius: 5.5 },
              ...(valid ? [{ point: movedPt, color: '#e879f9', label: `P(${fmtNum(movedPt.x, 1)},${fmtNum(movedPt.y, 1)},${fmtNum(movedPt.z, 1)})`, radius: 5.5 }] : []),
            ]}
            ariaLabel="3D vector equation of a line r = a + lambda b"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-sky-300">Base Point A({ax}, {ay}, {az})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>x₁={ax}<input type="range" min={-3} max={3} step={0.5} value={ax} onChange={(e) => setAx(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>y₁={ay}<input type="range" min={-3} max={3} step={0.5} value={ay} onChange={(e) => setAy(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>z₁={az}<input type="range" min={-3} max={3} step={0.5} value={az} onChange={(e) => setAz(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
            <div className="font-semibold text-amber-300 pt-1">Direction Vector b = ({bx}, {by}, {bz})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>a={bx}<input type="range" min={-3} max={3} step={1} value={bx} onChange={(e) => setBx(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>b={by}<input type="range" min={-3} max={3} step={1} value={by} onChange={(e) => setBy(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>c={bz}<input type="range" min={-3} max={3} step={1} value={bz} onChange={(e) => setBz(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            </div>
            <label className="block text-fuchsia-300 pt-1 border-t border-white/10">
              Parameter λ = {fmtNum(lambda, 2)}
              <input type="range" min={-1.5} max={1.5} step={0.1} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
          </div>

          {valid ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Vector &amp; Cartesian Equations</div>
              <div className="text-slate-200 overflow-x-auto">
                <InlineMath math={`\\vec{r} = (${ax}, ${ay}, ${az}) + \\lambda(${bx}, ${by}, ${bz})`} />
              </div>
              <div className="text-slate-200 overflow-x-auto pt-1">
                <InlineMath
                  math={[
                    bx !== 0 ? fmtCartesian('x', ax, bx) : null,
                    by !== 0 ? fmtCartesian('y', ay, by) : null,
                    bz !== 0 ? fmtCartesian('z', az, bz) : null,
                  ]
                    .filter(Boolean)
                    .join(' = ') +
                    (bx === 0 ? `,\\; x=${ax}` : '') +
                    (by === 0 ? `,\\; y=${ay}` : '') +
                    (bz === 0 ? `,\\; z=${az}` : '')}
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              Direction vector b cannot be (0, 0, 0).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
