import React, { useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, directionCosinesFromRatios, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const DirectionCosinesUnitLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(6);

  const info = directionCosinesFromRatios({ x: a, y: b, z: c });
  const tip: Vec3 = info ? { x: info.l * 3, y: info.m * 3, z: info.n * 3 } : { x: 0, y: 0, z: 0 };
  const sinSqSum = info ? 3 - info.sumSquares : 0;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 04 Lab · Direction Cosines &amp; Angles Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-cyan-400" />
            DRs (a, b, c) Normalization to Unit DCs (l, m, n)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setA(2);
            setB(3);
            setC(6);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset (2, 3, 6)
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setA(1); setB(1); setC(1); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Equally Inclined (1,1,1)
        </button>
        <button type="button" onClick={() => { setA(3); setB(4); setC(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          XY-Plane Line (3,4,0)
        </button>
        <button type="button" onClick={() => { setA(0); setB(0); setC(5); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Z-Axis (0,0,1)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4}
            segments={
              info
                ? [
                    { from: { x: 0, y: 0, z: 0 }, to: tip, color: '#22d3ee', width: 2.8, arrow: true, label: '3u' },
                    { from: tip, to: { x: tip.x, y: 0, z: 0 }, color: 'rgba(248,113,113,0.7)', dashed: true, width: 1.5 },
                    { from: tip, to: { x: 0, y: tip.y, z: 0 }, color: 'rgba(74,222,128,0.7)', dashed: true, width: 1.5 },
                    { from: tip, to: { x: 0, y: 0, z: tip.z }, color: 'rgba(96,165,250,0.7)', dashed: true, width: 1.5 },
                  ]
                : []
            }
            points={
              info ? [{ point: tip, color: '#f59e0b', label: `u=(${fmtNum(info.l, 2)}, ${fmtNum(info.m, 2)}, ${fmtNum(info.n, 2)})`, radius: 5 }] : []
            }
            ariaLabel="3D direction cosines and angles alpha beta gamma"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            <div className="text-cyan-300 font-bold">DRs = ({a}, {b}, {c})</div>
            <label className="block text-rose-300">a = {a}<input type="range" min={-6} max={6} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-rose-400" /></label>
            <label className="block text-emerald-300">b = {b}<input type="range" min={-6} max={6} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
            <label className="block text-sky-300">c = {c}<input type="range" min={-6} max={6} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-sky-400" /></label>
          </div>

          {info ? (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-2 font-mono">
              <div className="text-[10px] uppercase font-bold text-cyan-300">Direction Cosines (up to +/- sign)</div>
              <div className="text-sm font-bold text-white">
                +/- ({fmtNum(info.l, 3)}, {fmtNum(info.m, 3)}, {fmtNum(info.n, 3)})
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                <div className="p-1.5 rounded bg-black/40"><div className="text-rose-300">alpha</div><div className="text-white">{fmtNum(info.alphaDeg, 1)}°</div></div>
                <div className="p-1.5 rounded bg-black/40"><div className="text-emerald-300">beta</div><div className="text-white">{fmtNum(info.betaDeg, 1)}°</div></div>
                <div className="p-1.5 rounded bg-black/40"><div className="text-sky-300">gamma</div><div className="text-white">{fmtNum(info.gammaDeg, 1)}°</div></div>
              </div>
              <div className="text-emerald-200 text-[11px] space-y-0.5 pt-1">
                <div><InlineMath math={String.raw`l^2+m^2+n^2 = ${fmtNum(info.sumSquares, 4)}`} /></div>
                <div><InlineMath math={String.raw`\sin^2\alpha+\sin^2\beta+\sin^2\gamma = ${fmtNum(sinSqSum, 4)}`} /></div>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-200 font-mono">
              (0, 0, 0) cannot define a direction!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
