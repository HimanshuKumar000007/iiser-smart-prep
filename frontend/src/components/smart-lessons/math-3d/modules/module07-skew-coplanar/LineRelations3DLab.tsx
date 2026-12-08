import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Line3D,
  Plane3D,
  analyzeLinePair3D,
  cross3,
  fmtNum,
  norm3,
  planeFromNormalPoint,
  sub3,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const LineRelations3DLab: React.FC = () => {
  const [zLift, setZLift] = useState(1.5);
  const [parallelMode, setParallelMode] = useState(false);

  const L1: Line3D = { point: { x: 0, y: 0, z: 0 }, dir: { x: 2, y: 1, z: 0.5 } };
  const L2: Line3D = parallelMode
    ? { point: { x: 0, y: 2, z: zLift }, dir: { x: 2, y: 1, z: 0.5 } }
    : { point: { x: 0, y: 0, z: zLift }, dir: { x: 1, y: -2, z: 0.5 } };

  const analysis = analyzeLinePair3D(L1, L2);

  // When coplanar and non-coincident, find shared plane for visual highlight
  let coplanarPlane: Plane3D | null = null;
  if (analysis.isCoplanar) {
    const cr = cross3(L1.dir, L2.dir);
    if (norm3(cr) > 1e-6) {
      coplanarPlane = planeFromNormalPoint(cr, L1.point);
    } else {
      const sep = sub3(L2.point, L1.point);
      const n = cross3(L1.dir, sep);
      if (norm3(n) > 1e-6) coplanarPlane = planeFromNormalPoint(n, L1.point);
    }
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 07 · Coplanar, Intersecting, Parallel &amp; Skew Classifier
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Lift L₂ vertically off the intersection (z₂ = 0 → z₂ ≠ 0) to see intersecting coplanar lines break apart into skew lines!
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setParallelMode(false); setZLift(1.5); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <button type="button" onClick={() => { setParallelMode(false); setZLift(1.5); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Skew Lines
        </button>
        <button type="button" onClick={() => { setParallelMode(false); setZLift(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Intersecting (Coplanar)
        </button>
        <button type="button" onClick={() => { setParallelMode(true); setZLift(1.5); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Parallel (Coplanar)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={
              coplanarPlane
                ? [
                    {
                      plane: coplanarPlane,
                      fillColor: 'rgba(52, 211, 153, 0.14)',
                      strokeColor: 'rgba(52, 211, 153, 0.55)',
                      label: 'Shared Plane',
                    },
                  ]
                : []
            }
            lines={[
              { line: L1, color: '#38bdf8', width: 2.5, label: 'L₁' },
              { line: L2, color: '#f59e0b', width: 2.5, label: 'L₂' },
            ]}
            points={
              analysis.relation === 'intersecting' && analysis.closestOnL1
                ? [{ point: analysis.closestOnL1, color: '#34d399', label: 'Intersection', radius: 6 }]
                : []
            }
            ariaLabel="3D classification between parallel, intersecting coplanar, and skew lines"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <label className="block text-amber-300">
              Vertical Lift z₂ on L₂ = {fmtNum(zLift, 2)}
              <input type="range" min={-2} max={2.5} step={0.25} value={zLift} onChange={(e) => setZLift(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              analysis.relation === 'skew'
                ? 'bg-rose-500/10 border-rose-400/25'
                : 'bg-emerald-500/10 border-emerald-400/25'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="uppercase tracking-wider font-semibold text-white">Pair Classification</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-cyan-200 font-bold uppercase">
                {analysis.relation}
              </span>
            </div>
            <div>
              Coplanar? <strong className="text-white">{analysis.isCoplanar ? 'YES (Shared green plane exists)' : 'NO (No single plane contains both)'}</strong>
            </div>
            <div className="text-slate-300">
              Scalar Triple <InlineMath math={`[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] = ${fmtNum(analysis.scalarTriple, 2)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
