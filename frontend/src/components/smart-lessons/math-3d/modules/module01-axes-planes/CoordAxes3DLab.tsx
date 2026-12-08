import React, { useState } from 'react';
import { Box, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, classifyOctant, fmtNum } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const CoordAxes3DLab: React.FC = () => {
  const [x, setX] = useState(3);
  const [y, setY] = useState(2);
  const [z, setZ] = useState(3);
  const [showPlanes, setShowPlanes] = useState(true);

  const P: Vec3 = { x, y, z };
  const octant = classifyOctant(P);

  // Foot projections onto XY (z=0), YZ (x=0), XZ (y=0)
  const pXY: Vec3 = { x, y, z: 0 };
  const pYZ: Vec3 = { x: 0, y, z };
  const pXZ: Vec3 = { x, y: 0, z };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Box className="w-4 h-4" />
            Interactive 3D Lab 01 · 3D Cartesian Coordinate Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Drag to orbit 3D space, tune (x, y, z), and observe orthogonal drop projections onto the XY, YZ, and XZ coordinate planes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setX(3); setY(2); setZ(3); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { label: 'Octant I (+,+,+)', v: [3, 2, 3] },
          { label: 'Octant II (-,+,+)', v: [-3, 2, 3] },
          { label: 'Octant VII (-,-,-)', v: [-2.5, -2.5, -2.5] },
          { label: 'On XY Plane (z=0)', v: [3, 2.5, 0] },
          { label: 'On Z-axis', v: [0, 0, 3.5] },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => { setX(preset.v[0]); setY(preset.v[1]); setZ(preset.v[2]); }}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200 transition-colors"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={
              showPlanes
                ? [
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
                  ]
                : []
            }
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
              { from: { x: 0, y: 0, z: 0 }, to: P, color: '#22d3ee', width: 2.4, arrow: true },
            ]}
            points={[
              { point: P, color: '#f59e0b', label: `P(${fmtNum(x, 1)}, ${fmtNum(y, 1)}, ${fmtNum(z, 1)})`, radius: 6 },
              { point: pXY, color: '#38bdf8', label: 'XY proj', radius: 4 },
              { point: pYZ, color: '#4ade80', label: 'YZ proj', radius: 4 },
              { point: pXZ, color: '#f87171', label: 'XZ proj', radius: 4 },
            ]}
            ariaLabel="3D coordinate explorer with movable point P and projections onto XY, YZ, and XZ coordinate planes"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <label className="block text-rose-300">
              x-coordinate = {fmtNum(x, 1)} (distance from YZ-plane)
              <input type="range" min={-4} max={4} step={0.5} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-rose-400" />
            </label>
            <label className="block text-emerald-300">
              y-coordinate = {fmtNum(y, 1)} (distance from XZ-plane)
              <input type="range" min={-4} max={4} step={0.5} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
            <label className="block text-sky-300">
              z-coordinate = {fmtNum(z, 1)} (distance from XY-plane)
              <input type="range" min={-4} max={4} step={0.5} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
            <label className="flex items-center gap-2 text-slate-300 pt-1 cursor-pointer">
              <input type="checkbox" checked={showPlanes} onChange={(e) => setShowPlanes(e.target.checked)} className="accent-cyan-400" />
              Highlight Coordinate Planes (XY &amp; YZ)
            </label>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">Spatial Classification</div>
            <div className="text-sm font-bold text-white">{octant}</div>
            <div className="text-slate-300 space-y-1 pt-1">
              <div>Projection on XY-plane: <InlineMath math={`(${fmtNum(x, 1)}, ${fmtNum(y, 1)}, 0)`} /></div>
              <div>Projection on YZ-plane: <InlineMath math={`(0, ${fmtNum(y, 1)}, ${fmtNum(z, 1)})`} /></div>
              <div>Projection on XZ-plane: <InlineMath math={`(${fmtNum(x, 1)}, 0, ${fmtNum(z, 1)})`} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
