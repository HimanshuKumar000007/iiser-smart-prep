import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Line3D, Vec3, angleBetweenLines3D, dot3, fmtNum, norm3 } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const AngleLines3DLab: React.FC = () => {
  const [b1, setB1] = useState<Vec3>({ x: 2, y: 1, z: 1 });
  const [b2, setB2] = useState<Vec3>({ x: -1, y: 3, z: 1 });

  const L1: Line3D = { point: { x: 0, y: 0, z: 0 }, dir: b1 };
  const L2: Line3D = { point: { x: 0, y: 0, z: 1.5 }, dir: b2 };
  const angle = angleBetweenLines3D(b1, b2);
  const dp = dot3(b1, b2);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 06 · Angle Between Two 3D Lines
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Notice L₁ and L₂ need not intersect — their angle is measured by shifting direction vectors b₁ and b₂ to a common origin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setB1({ x: 2, y: 1, z: 1 }); setB2({ x: -1, y: 3, z: 1 }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <button type="button" onClick={() => { setB1({ x: 2, y: 1, z: -1 }); setB2({ x: 1, y: -1, z: 1 }); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Perpendicular (b₁·b₂ = 0)
        </button>
        <button type="button" onClick={() => { setB1({ x: 1, y: 2, z: -1 }); setB2({ x: -2, y: -4, z: 2 }); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Parallel (θ = 0°)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            lines={[
              ...(norm3(b1) > 1e-6 ? [{ line: L1, color: '#38bdf8', width: 2.5, label: 'L₁' }] : []),
              ...(norm3(b2) > 1e-6 ? [{ line: L2, color: '#f59e0b', width: 2.5, label: 'L₂' }] : []),
            ]}
            segments={[
              { from: { x: 0, y: 0, z: 0 }, to: b1, color: '#38bdf8', width: 3, arrow: true, label: 'b₁' },
              { from: { x: 0, y: 0, z: 0 }, to: b2, color: '#f59e0b', width: 2.2, dashed: true, arrow: true, label: 'b₂@O' },
            ]}
            ariaLabel="Angle between two 3D lines via direction vectors b1 and b2"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-sky-300">Direction b₁ = ({b1.x}, {b1.y}, {b1.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>a₁={b1.x}<input type="range" min={-3} max={3} step={1} value={b1.x} onChange={(e) => setB1({ ...b1, x: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>b₁={b1.y}<input type="range" min={-3} max={3} step={1} value={b1.y} onChange={(e) => setB1({ ...b1, y: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>c₁={b1.z}<input type="range" min={-3} max={3} step={1} value={b1.z} onChange={(e) => setB1({ ...b1, z: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
            </div>
            <div className="font-semibold text-amber-300 pt-1">Direction b₂ = ({b2.x}, {b2.y}, {b2.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>a₂={b2.x}<input type="range" min={-4} max={4} step={1} value={b2.x} onChange={(e) => setB2({ ...b2, x: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label>b₂={b2.y}<input type="range" min={-4} max={4} step={1} value={b2.y} onChange={(e) => setB2({ ...b2, y: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label>c₂={b2.z}<input type="range" min={-4} max={4} step={1} value={b2.z} onChange={(e) => setB2({ ...b2, z: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
            </div>
          </div>

          {angle !== null ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Dot Product &amp; Acute Angle</div>
              <div className="text-lg font-mono text-white">θ = {fmtNum(angle, 2)}°</div>
              <div className="text-slate-300">
                <InlineMath math={`\\vec{b}_1 \\cdot \\vec{b}_2 = ${fmtNum(dp, 2)}`} /> &nbsp;|&nbsp;{' '}
                {Math.abs(dp) < 1e-6 ? 'Orthogonal (90°)' : angle < 1e-4 ? 'Parallel (0°)' : 'Oblique'}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              Zero direction vector selected.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
