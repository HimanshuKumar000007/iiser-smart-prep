import React, { useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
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

export const CoplanarSkewClassifierLab: React.FC = () => {
  const [zLift, setZLift] = useState(1.5);
  const [parallelMode, setParallelMode] = useState(false);

  const L1: Line3D = { point: { x: 0, y: 0, z: 0 }, dir: { x: 2, y: 1, z: 0.5 } };
  const L2: Line3D = parallelMode
    ? { point: { x: 0, y: 2, z: zLift }, dir: { x: 2, y: 1, z: 0.5 } }
    : { point: { x: 0, y: 0, z: zLift }, dir: { x: 1, y: -2, z: 0.5 } };

  const analysis = analyzeLinePair3D(L1, L2);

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
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 07 Lab · Skew vs. Intersecting vs. Parallel Classification
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyan-400" />
            Scalar Triple Product [a2 - a1 b1 b2] Coplanarity Gate
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setParallelMode(false);
            setZLift(1.5);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setParallelMode(false); setZLift(1.5); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Skew (Non-Coplanar)
        </button>
        <button type="button" onClick={() => { setParallelMode(false); setZLift(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Intersecting (Coplanar)
        </button>
        <button type="button" onClick={() => { setParallelMode(true); setZLift(1.5); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Parallel (Coplanar)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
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
              { line: L1, color: '#38bdf8', width: 2.5, label: 'L1' },
              { line: L2, color: '#f59e0b', width: 2.5, label: 'L2' },
            ]}
            points={
              analysis.relation === 'intersecting' && analysis.closestOnL1
                ? [{ point: analysis.closestOnL1, color: '#34d399', label: 'Intersection', radius: 6 }]
                : []
            }
            ariaLabel="Classification between skew, intersecting, and parallel 3D lines"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            <label className="block text-amber-300">
              Vertical Lift z2 on L2 = {fmtNum(zLift, 2)}
              <input type="range" min={-2} max={2.5} step={0.25} value={zLift} onChange={(e) => setZLift(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
          </div>

          <div
            className={`p-3 rounded-xl border space-y-2 font-mono ${
              analysis.relation === 'skew'
                ? 'bg-rose-500/10 border-rose-400/25'
                : 'bg-emerald-500/10 border-emerald-400/25'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-white">Line Pair Status</span>
              <span className="px-2 py-0.5 rounded bg-black/40 text-cyan-200 font-bold uppercase text-[11px]">
                {analysis.relation}
              </span>
            </div>
            <div className="text-slate-300 text-[11px]">
              <InlineMath math={String.raw`\det[\vec{a}_2-\vec{a}_1\;\;\vec{b}_1\;\;\vec{b}_2] = ${fmtNum(analysis.scalarTriple, 2)}`} />
            </div>
            <div className="text-slate-200 text-[11px]">
              Coplanar? <strong className="text-white">{analysis.isCoplanar ? 'YES (= 0)' : 'NO (!= 0)'}</strong>
            </div>
            <div className="text-slate-400 text-[11px]">
              {analysis.relation === 'skew'
                ? 'Non-parallel and non-intersecting: no single plane holds both lines.'
                : analysis.relation === 'intersecting'
                ? 'Coplanar and non-parallel: intersect at one unique point.'
                : 'Parallel directions share a plane (always coplanar).'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
