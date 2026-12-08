import React, { useState } from 'react';
import { Box, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, classifyOctant, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const OctantAxesProjLab: React.FC = () => {
  const [x, setX] = useState(3);
  const [y, setY] = useState(-2);
  const [z, setZ] = useState(3);

  const P: Vec3 = { x, y, z };
  const octant = classifyOctant(P);
  const pXY: Vec3 = { x, y, z: 0 };
  const pYZ: Vec3 = { x: 0, y, z };
  const pXZ: Vec3 = { x, y: 0, z };

  const distXAxis = Math.hypot(y, z);
  const distYAxis = Math.hypot(x, z);
  const distZAxis = Math.hypot(x, y);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 01 Lab · 3D Coordinate Axes, Octants &amp; Projections
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Box className="w-4 h-4 text-cyan-400" />
            Plane Distances vs. Axis Distances Explorer
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setX(3);
            setY(-2);
            setZ(3);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          { label: 'Octant I (+,+,+)', v: [3, 2, 3] },
          { label: 'Octant IV (+,-,+) ', v: [3, -2, 3] },
          { label: 'Octant VII (-,-,-)', v: [-2.5, -2.5, -2.5] },
          { label: 'On XY-Plane (z=0)', v: [3, 2, 0] },
          { label: 'On Y-Axis', v: [0, 3.5, 0] },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setX(p.v[0]);
              setY(p.v[1]);
              setZ(p.v[2]);
            }}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              {
                plane: { A: 0, B: 0, C: 1, D: 0 },
                fillColor: 'rgba(56, 189, 248, 0.08)',
                strokeColor: 'rgba(56, 189, 248, 0.35)',
                label: 'XY (z=0)',
              },
              {
                plane: { A: 1, B: 0, C: 0, D: 0 },
                fillColor: 'rgba(74, 222, 128, 0.06)',
                strokeColor: 'rgba(74, 222, 128, 0.30)',
                label: 'YZ (x=0)',
              },
            ]}
            boxes={[
              {
                min: { x: Math.min(0, x), y: Math.min(0, y), z: Math.min(0, z) },
                max: { x: Math.max(0, x), y: Math.max(0, y), z: Math.max(0, z) },
                color: 'rgba(245, 158, 11, 0.45)',
              },
            ]}
            segments={[
              { from: P, to: pXY, color: '#38bdf8', dashed: true, width: 1.8 },
              { from: P, to: pYZ, color: '#4ade80', dashed: true, width: 1.8 },
              { from: P, to: pXZ, color: '#f87171', dashed: true, width: 1.8 },
              { from: { x: 0, y: 0, z: 0 }, to: P, color: '#22d3ee', width: 2.3, arrow: true },
            ]}
            points={[
              { point: P, color: '#f59e0b', label: `P(${fmtNum(x, 1)},${fmtNum(y, 1)},${fmtNum(z, 1)})`, radius: 6 },
              { point: pXY, color: '#38bdf8', label: 'XY foot', radius: 4 },
              { point: pYZ, color: '#4ade80', label: 'YZ foot', radius: 4 },
              { point: pXZ, color: '#f87171', label: 'XZ foot', radius: 4 },
            ]}
            ariaLabel="3D coordinate axes, octant classifier, and plane projections"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <label className="block text-rose-300 font-mono">
              x = {fmtNum(x, 1)}
              <input type="range" min={-4} max={4} step={0.5} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-rose-400" />
            </label>
            <label className="block text-emerald-300 font-mono">
              y = {fmtNum(y, 1)}
              <input type="range" min={-4} max={4} step={0.5} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
            <label className="block text-sky-300 font-mono">
              z = {fmtNum(z, 1)}
              <input type="range" min={-4} max={4} step={0.5} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 space-y-1">
            <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">Region Location</div>
            <div className="text-sm font-bold text-white">{octant}</div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1.5 font-mono text-[11px]">
            <div className="text-[10px] uppercase text-cyan-300 font-bold">Plane vs. Axis Trap Check</div>
            <div className="flex justify-between text-slate-300">
              <span>Dist to XY-plane (|z|):</span>
              <span className="text-sky-300 font-bold">{fmtNum(Math.abs(z), 2)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Dist to Z-axis <InlineMath math="\sqrt{x^2+y^2}" />:</span>
              <span className="text-amber-300 font-bold">{fmtNum(distZAxis, 2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Dist to X / Y axes:</span>
              <span>{fmtNum(distXAxis, 2)} / {fmtNum(distYAxis, 2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
