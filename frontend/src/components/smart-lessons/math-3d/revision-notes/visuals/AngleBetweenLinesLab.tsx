import React, { useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Line3D, Vec3, angleBetweenLines3D, dot3, fmtNum, norm3 } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const AngleBetweenLinesLab: React.FC = () => {
  const [b1, setB1] = useState<Vec3>({ x: 2, y: 1, z: 1 });
  const [b2, setB2] = useState<Vec3>({ x: -1, y: 3, z: 1 });

  const L1: Line3D = { point: { x: 0, y: 0, z: 0 }, dir: b1 };
  const L2: Line3D = { point: { x: 0, y: 0, z: 1.5 }, dir: b2 };
  const angle = angleBetweenLines3D(b1, b2);
  const dp = dot3(b1, b2);
  const n1 = norm3(b1);
  const n2 = norm3(b2);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 06 Lab · Angle Between Skew/Intersecting Lines
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-cyan-400" />
            Shifted Direction Dot Product &amp; Orthogonality Test
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setB1({ x: 2, y: 1, z: 1 });
            setB2({ x: -1, y: 3, z: 1 });
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setB1({ x: 2, y: 1, z: -1 }); setB2({ x: 1, y: -1, z: 1 }); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Orthogonal (b1·b2 = 0)
        </button>
        <button type="button" onClick={() => { setB1({ x: 1, y: 2, z: -1 }); setB2({ x: -2, y: -4, z: 2 }); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Opposite Parallel (acute 0°)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            lines={[
              ...(n1 > 1e-6 ? [{ line: L1, color: '#38bdf8', width: 2.5, label: 'L1' }] : []),
              ...(n2 > 1e-6 ? [{ line: L2, color: '#f59e0b', width: 2.5, label: 'L2' }] : []),
            ]}
            segments={[
              { from: { x: 0, y: 0, z: 0 }, to: b1, color: '#38bdf8', width: 3, arrow: true, label: 'b1' },
              { from: { x: 0, y: 0, z: 0 }, to: b2, color: '#f59e0b', width: 2.2, dashed: true, arrow: true, label: 'b2@O' },
            ]}
            ariaLabel="Angle between two lines in 3D space"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            <div className="text-sky-300 font-bold">b1 = ({b1.x}, {b1.y}, {b1.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>a1={b1.x}<input type="range" min={-3} max={3} step={1} value={b1.x} onChange={(e) => setB1({ ...b1, x: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>b1={b1.y}<input type="range" min={-3} max={3} step={1} value={b1.y} onChange={(e) => setB1({ ...b1, y: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>c1={b1.z}<input type="range" min={-3} max={3} step={1} value={b1.z} onChange={(e) => setB1({ ...b1, z: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
            </div>
            <div className="text-amber-300 font-bold pt-1">b2 = ({b2.x}, {b2.y}, {b2.z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>a2={b2.x}<input type="range" min={-4} max={4} step={1} value={b2.x} onChange={(e) => setB2({ ...b2, x: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label>b2={b2.y}<input type="range" min={-4} max={4} step={1} value={b2.y} onChange={(e) => setB2({ ...b2, y: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label>c2={b2.z}<input type="range" min={-4} max={4} step={1} value={b2.z} onChange={(e) => setB2({ ...b2, z: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
            </div>
          </div>

          {angle !== null ? (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-1.5 font-mono">
              <div className="text-[10px] uppercase font-bold text-cyan-300">Acute Angle Readout</div>
              <div className="text-lg font-bold text-white">theta = {fmtNum(angle, 2)}°</div>
              <div className="text-slate-300 text-[11px]">
                <InlineMath math={String.raw`\vec{b}_1\cdot\vec{b}_2 = ${fmtNum(dp, 1)}, \quad \cos\theta = \frac{|${fmtNum(dp, 1)}|}{${fmtNum(n1 * n2, 2)}}`} />
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-200 font-mono">
              Zero direction vector selected.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
