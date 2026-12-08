import React, { useState } from 'react';
import { Ruler, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, dist3, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const DistanceCuboid3DLab: React.FC = () => {
  const [p, setP] = useState<Vec3>({ x: -1, y: -1, z: 0.5 });
  const [q, setQ] = useState<Vec3>({ x: 3, y: 2, z: 3.5 });

  const dx = Math.abs(q.x - p.x);
  const dy = Math.abs(q.y - p.y);
  const dz = Math.abs(q.z - p.z);
  const baseDiag = Math.hypot(dx, dy);
  const spaceDiag = dist3(p, q);
  const rMid: Vec3 = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, z: (p.z + q.z) / 2 };
  const baseCorner: Vec3 = { x: q.x, y: q.y, z: p.z };
  const stepX: Vec3 = { x: q.x, y: p.y, z: p.z };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 02 Lab · Double-Pythagoras Cuboid Diagonal
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Ruler className="w-4 h-4 text-cyan-400" />
            Euclidean 3D Distance &amp; Sphere Diameter Geometry
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setP({ x: -1, y: -1, z: 0.5 });
            setQ({ x: 3, y: 2, z: 3.5 });
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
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
              { from: p, to: stepX, color: '#f87171', width: 1.8, label: `dx=${fmtNum(dx, 1)}` },
              { from: stepX, to: baseCorner, color: '#4ade80', width: 1.8, label: `dy=${fmtNum(dy, 1)}` },
              { from: p, to: baseCorner, color: '#f59e0b', dashed: true, width: 2, label: `base=${fmtNum(baseDiag, 2)}` },
              { from: baseCorner, to: q, color: '#38bdf8', width: 2, label: `dz=${fmtNum(dz, 1)}` },
              { from: p, to: q, color: '#22d3ee', width: 2.8, label: `d=${fmtNum(spaceDiag, 2)}` },
            ]}
            points={[
              { point: p, color: '#38bdf8', label: 'P', radius: 5.5 },
              { point: q, color: '#e879f9', label: 'Q', radius: 5.5 },
              { point: rMid, color: '#34d399', label: 'Center', radius: 4 },
            ]}
            ariaLabel="3D cuboid distance space diagonal visualization"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="font-mono text-sky-300 font-semibold">Point P({p.x}, {p.y}, {p.z})</div>
            <div className="grid grid-cols-3 gap-2 font-mono">
              <label>x1={p.x}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.x} onChange={(e) => setP({ ...p, x: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>y1={p.y}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.y} onChange={(e) => setP({ ...p, y: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>z1={p.z}<input type="range" min={-3.5} max={3.5} step={0.5} value={p.z} onChange={(e) => setP({ ...p, z: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
            </div>
            <div className="font-mono text-fuchsia-300 font-semibold pt-1">Point Q({q.x}, {q.y}, {q.z})</div>
            <div className="grid grid-cols-3 gap-2 font-mono">
              <label>x2={q.x}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.x} onChange={(e) => setQ({ ...q, x: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
              <label>y2={q.y}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.y} onChange={(e) => setQ({ ...q, y: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
              <label>z2={q.z}<input type="range" min={-3.5} max={3.5} step={0.5} value={q.z} onChange={(e) => setQ({ ...q, z: Number(e.target.value) })} className="w-full accent-fuchsia-400" /></label>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-1.5 font-mono">
            <div className="text-[10px] uppercase font-bold text-cyan-300">Analytical Readout</div>
            <div className="text-slate-300">
              <InlineMath math={String.raw`d_{\text{base}} = \sqrt{${fmtNum(dx)}^2 + ${fmtNum(dy)}^2} = ${fmtNum(baseDiag, 3)}`} />
            </div>
            <div className="text-white font-bold">
              <InlineMath math={String.raw`|PQ| = \sqrt{${fmtNum(dx * dx + dy * dy)} + ${fmtNum(dz * dz)}} = ${fmtNum(spaceDiag, 3)}`} />
            </div>
            <div className="text-[11px] text-emerald-300 pt-1">
              Sphere radius with diameter PQ: r = {fmtNum(spaceDiag / 2, 3)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
