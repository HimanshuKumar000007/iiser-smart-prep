import React, { useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Plane3D,
  Vec3,
  fmtNum,
  norm3,
  normalize3,
  planeFromNormalPoint,
  planeFromThreePoints,
  scale3,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

type PlaneMode = 'normal' | 'point-normal' | 'three-points';

export const PlaneEquations3DLab: React.FC = () => {
  const [mode, setMode] = useState<PlaneMode>('point-normal');
  const [dNormal, setDNormal] = useState(2);
  const [nx, setNx] = useState(1);
  const [ny, setNy] = useState(1);
  const [nz, setNz] = useState(2);

  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(1);
  const [az, setAz] = useState(1);

  const [p3x, setP3x] = useState(0);
  const [p3y, setP3y] = useState(3);
  const [p3z, setP3z] = useState(0);

  const p1: Vec3 = { x: 3, y: 0, z: 0 };
  const p2: Vec3 = { x: 0, y: 0, z: 3 };
  const p3: Vec3 = { x: p3x, y: p3y, z: p3z };

  let plane: Plane3D | null = null;
  let anchor: Vec3 = { x: ax, y: ay, z: az };
  const extraPts: { point: Vec3; color: string; label?: string; radius?: number }[] = [];

  if (mode === 'normal') {
    const unitN = normalize3({ x: nx, y: ny, z: nz });
    if (unitN) {
      plane = { A: unitN.x, B: unitN.y, C: unitN.z, D: -dNormal };
      anchor = scale3(unitN, dNormal);
      extraPts.push({ point: anchor, color: '#f59e0b', label: `N(p=${fmtNum(dNormal, 1)})`, radius: 5 });
    }
  } else if (mode === 'point-normal') {
    plane = planeFromNormalPoint({ x: nx, y: ny, z: nz }, anchor);
    extraPts.push({ point: anchor, color: '#f59e0b', label: `A(${ax},${ay},${az})`, radius: 5 });
  } else {
    plane = planeFromThreePoints(p1, p2, p3);
    anchor = p1;
    extraPts.push(
      { point: p1, color: '#38bdf8', label: 'P₁(3,0,0)', radius: 5 },
      { point: p2, color: '#34d399', label: 'P₂(0,0,3)', radius: 5 },
      { point: p3, color: '#e879f9', label: `P₃(${p3x},${p3y},${p3z})`, radius: 5 }
    );
  }

  const unitVec = plane ? normalize3({ x: plane.A, y: plane.B, z: plane.C }) : null;
  const normalTip =
    unitVec && plane
      ? {
          x: anchor.x + unitVec.x * 2,
          y: anchor.y + unitVec.y * 2,
          z: anchor.z + unitVec.z * 2,
        }
      : anchor;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Layers className="w-4 h-4" />
            Interactive 3D Lab 09 · Plane Equation Builder
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Switch between Normal Form, Point-Normal Form, and 3-Point Plane construction with live normal vectors.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('point-normal'); setNx(1); setNy(1); setNz(2); setAx(1); setAy(1); setAz(1); setDNormal(2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'normal', label: 'Normal Form (r·n̂ = d)' },
          { id: 'point-normal', label: 'Point-Normal ((r-a)·n = 0)' },
          { id: 'three-points', label: 'Three Non-Collinear Points' },
        ] as { id: PlaneMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={
              plane
                ? [
                    {
                      plane,
                      fillColor: 'rgba(34, 211, 238, 0.20)',
                      strokeColor: 'rgba(34, 211, 238, 0.85)',
                      label: 'Plane Π',
                    },
                  ]
                : []
            }
            segments={
              plane
                ? [
                    ...(mode === 'normal'
                      ? [{ from: { x: 0, y: 0, z: 0 }, to: anchor, color: '#f59e0b', dashed: true, width: 2, label: `d=${fmtNum(dNormal, 1)}` }]
                      : []),
                    { from: anchor, to: normalTip, color: '#34d399', width: 2.8, arrow: true, label: 'n̂' },
                  ]
                : []
            }
            points={extraPts}
            ariaLabel="3D plane equation visualizer showing plane patch and normal vector"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            {mode !== 'three-points' ? (
              <>
                <div className="font-semibold text-emerald-300">Normal Vector n = ({nx}, {ny}, {nz})</div>
                <div className="grid grid-cols-3 gap-2">
                  <label>A={nx}<input type="range" min={-3} max={3} step={1} value={nx} onChange={(e) => setNx(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
                  <label>B={ny}<input type="range" min={-3} max={3} step={1} value={ny} onChange={(e) => setNy(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
                  <label>C={nz}<input type="range" min={-3} max={3} step={1} value={nz} onChange={(e) => setNz(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
                </div>
                {mode === 'normal' ? (
                  <label className="block text-amber-300 pt-1">
                    Origin Distance d = {fmtNum(dNormal, 1)} (d ≥ 0)
                    <input type="range" min={0} max={3.5} step={0.5} value={dNormal} onChange={(e) => setDNormal(Number(e.target.value))} className="w-full accent-amber-400" />
                  </label>
                ) : (
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10 text-sky-300">
                    <label>x₁={ax}<input type="range" min={-2} max={2} step={0.5} value={ax} onChange={(e) => setAx(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                    <label>y₁={ay}<input type="range" min={-2} max={2} step={0.5} value={ay} onChange={(e) => setAy(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                    <label>z₁={az}<input type="range" min={-2} max={2} step={0.5} value={az} onChange={(e) => setAz(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="font-semibold text-fuchsia-300">Move P₃({p3x}, {p3y}, {p3z}) (Fixed P₁(3,0,0), P₂(0,0,3))</div>
                <div className="grid grid-cols-3 gap-2">
                  <label>x₃={p3x}<input type="range" min={-2} max={4} step={0.5} value={p3x} onChange={(e) => setP3x(Number(e.target.value))} className="w-full accent-fuchsia-400" /></label>
                  <label>y₃={p3y}<input type="range" min={0} max={4} step={0.5} value={p3y} onChange={(e) => setP3y(Number(e.target.value))} className="w-full accent-fuchsia-400" /></label>
                  <label>z₃={p3z}<input type="range" min={-2} max={4} step={0.5} value={p3z} onChange={(e) => setP3z(Number(e.target.value))} className="w-full accent-fuchsia-400" /></label>
                </div>
                <button type="button" onClick={() => { setP3x(1.5); setP3y(0); setP3z(1.5); }} className="px-2.5 py-1 rounded bg-rose-500/15 border border-rose-400/30 text-rose-200">
                  Test Collinear Degeneracy (1.5, 0, 1.5)
                </button>
              </>
            )}
          </div>

          {plane ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Cartesian Equation of Π</div>
              <div className="text-sm font-mono text-white">
                {fmtNum(plane.A, 2)}x {plane.B >= 0 ? '+' : '-'} {fmtNum(Math.abs(plane.B), 2)}y{' '}
                {plane.C >= 0 ? '+' : '-'} {fmtNum(Math.abs(plane.C), 2)}z{' '}
                {plane.D >= 0 ? '+' : '-'} {fmtNum(Math.abs(plane.D), 2)} = 0
              </div>
              {norm3({ x: nx, y: ny, z: nz }) > 0 && mode !== 'three-points' && (
                <div className="text-slate-300">
                  Normal vector <InlineMath math={`\\vec{n} = (${fmtNum(plane.A, 2)}, ${fmtNum(plane.B, 2)}, ${fmtNum(plane.C, 2)})`} />
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              {mode === 'three-points'
                ? 'Degenerate: P₁, P₂, P₃ are collinear (cross product is zero), so infinitely many planes pass through that line!'
                : 'Normal vector cannot be (0, 0, 0).'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
