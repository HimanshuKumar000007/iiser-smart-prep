import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, dist3, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const DistanceSpace3DLab: React.FC = () => {
  const [p, setP] = useState<Vec3>({ x: -1, y: -1, z: 0.5 });
  const [q, setQ] = useState<Vec3>({ x: 3, y: 2, z: 3.5 });

  const dx = Math.abs(q.x - p.x);
  const dy = Math.abs(q.y - p.y);
  const dz = Math.abs(q.z - p.z);
  const baseDiag = Math.hypot(dx, dy);
  const spaceDiag = dist3(p, q);
  const baseCorner: Vec3 = { x: q.x, y: q.y, z: p.z };
  const stepX: Vec3 = { x: q.x, y: p.y, z: p.z };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 02 · Space Diagonal &amp; Distance Cuboid
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect how Pythagoras applies twice across the cuboid spanned by P and Q.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setP({ x: -1, y: -1, z: 0.5 });
            setQ({ x: 3, y: 2, z: 3.5 });
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            boxes={[
              {
                min: { x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), z: Math.min(p.z, q.z) },
                max: { x: Math.max(p.x, q.x), y: Math.max(p.y, q.y), z: Math.max(p.z, q.z) },
                color: 'rgba(148, 163, 184, 0.35)',
              },
            ]}
            segments={[
              { from: p, to: stepX, color: '#f87171', width: 1.8, label: `Δx=${fmtNum(dx, 1)}` },
              { from: stepX, to: baseCorner, color: '#4ade80', width: 1.8, label: `Δy=${fmtNum(dy, 1)}` },
              { from: p, to: baseCorner, color: '#f59e0b', dashed: true, width: 2, label: `d_base=${fmtNum(baseDiag, 2)}` },
              { from: baseCorner, to: q, color: '#38bdf8', width: 2, label: `Δz=${fmtNum(dz, 1)}` },
              { from: p, to: q, color: '#22d3ee', width: 2.8, label: `PQ=${fmtNum(spaceDiag, 2)}` },
            ]}
            points={[
              { point: p, color: '#38bdf8', label: 'P', radius: 5.5 },
              { point: q, color: '#e879f9', label: 'Q', radius: 5.5 },
              { point: baseCorner, color: '#f59e0b', label: 'R', radius: 4 },
            ]}
            ariaLabel="3D cuboid illustrating two-step Pythagorean distance derivation from P to Q"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-sky-300">Point P({p.x}, {p.y}, {p.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>x₁={p.x}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.x} onChange={(e) => setP({ ...p, x: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>y₁={p.y}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.y} onChange={(e) => setP({ ...p, y: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>z₁={p.z}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.z} onChange={(e) => setP({ ...p, z: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
            </div>
            <div className="font-semibold text-fuchsia-300 pt-1">Point Q({q.x}, {q.y}, {q.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>x₂={q.x}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.x} onChange={(e) => setQ({ ...q, x: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
              <label>y₂={q.y}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.y} onChange={(e) => setQ({ ...q, y: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
              <label>z₂={q.z}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.z} onChange={(e) => setQ({ ...q, z: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">Two-Step Pythagoras</div>
            <div className="text-slate-300">
              1. Floor diagonal: <InlineMath math={`PR^2 = ${fmtNum(dx)}^2 + ${fmtNum(dy)}^2 = ${fmtNum(dx * dx + dy * dy)}`} />
            </div>
            <div className="text-slate-300">
              2. Space diagonal: <InlineMath math={`PQ = \\sqrt{PR^2 + ${fmtNum(dz)}^2} = ${fmtNum(spaceDiag, 3)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
