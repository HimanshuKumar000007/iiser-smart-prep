import React, { useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, directionCosinesFromRatios, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const DirectionCosinesLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(6);

  const info = directionCosinesFromRatios({ x: a, y: b, z: c });
  const tip: Vec3 = info ? { x: info.l * 3, y: info.m * 3, z: info.n * 3 } : { x: 0, y: 0, z: 0 };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Compass className="w-4 h-4" />
            Interactive 3D Lab 04 · Direction Cosines, Angles &amp; Unit Normalizer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Vary direction ratios (a, b, c) and inspect unit direction cosines (l, m, n), angles (α, β, γ), and l² + m² + n² = 1.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setA(2); setB(3); setC(6); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset (2, 3, 6)
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <button type="button" onClick={() => { setA(1); setB(1); setC(1); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">Equally Inclined (1,1,1)</button>
        <button type="button" onClick={() => { setA(1); setB(0); setC(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">X-Axis (1,0,0)</button>
        <button type="button" onClick={() => { setA(3); setB(4); setC(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">In XY-Plane (3,4,0)</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4}
            segments={
              info
                ? [
                    { from: { x: 0, y: 0, z: 0 }, to: tip, color: '#22d3ee', width: 2.8, arrow: true, label: '3·û' },
                    { from: tip, to: { x: tip.x, y: 0, z: 0 }, color: 'rgba(248,113,113,0.7)', dashed: true, width: 1.5 },
                    { from: tip, to: { x: 0, y: tip.y, z: 0 }, color: 'rgba(74,222,128,0.7)', dashed: true, width: 1.5 },
                    { from: tip, to: { x: 0, y: 0, z: tip.z }, color: 'rgba(96,165,250,0.7)', dashed: true, width: 1.5 },
                  ]
                : []
            }
            points={
              info ? [{ point: tip, color: '#f59e0b', label: `û=(${fmtNum(info.l, 2)}, ${fmtNum(info.m, 2)}, ${fmtNum(info.n, 2)})`, radius: 5 }] : []
            }
            ariaLabel="3D unit vector and direction angle cosines with X, Y, Z axes"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-cyan-300">Direction Ratios (a, b, c) = ({a}, {b}, {c})</div>
            <label className="block text-rose-300">a = {a}<input type="range" min={-6} max={6} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-rose-400" /></label>
            <label className="block text-emerald-300">b = {b}<input type="range" min={-6} max={6} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
            <label className="block text-sky-300">c = {c}<input type="range" min={-6} max={6} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-sky-400" /></label>
          </div>

          {info ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Unit Direction Cosines</div>
              <div className="font-mono text-white text-sm">
                (l, m, n) = ({fmtNum(info.l, 3)}, {fmtNum(info.m, 3)}, {fmtNum(info.n, 3)})
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-lg bg-black/30 p-2"><div className="text-rose-300">α (to X)</div><div className="font-mono text-white">{fmtNum(info.alphaDeg, 1)}°</div></div>
                <div className="rounded-lg bg-black/30 p-2"><div className="text-emerald-300">β (to Y)</div><div className="font-mono text-white">{fmtNum(info.betaDeg, 1)}°</div></div>
                <div className="rounded-lg bg-black/30 p-2"><div className="text-sky-300">γ (to Z)</div><div className="font-mono text-white">{fmtNum(info.gammaDeg, 1)}°</div></div>
              </div>
              <div className="text-emerald-200 pt-1">
                Identity: <InlineMath math={`l^2 + m^2 + n^2 = ${fmtNum(info.sumSquares, 4)}`} />
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              (0, 0, 0) cannot define a direction — pick at least one non-zero component.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
