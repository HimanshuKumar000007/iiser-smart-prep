import React, { useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Plane3D,
  Vec3,
  fmtNum,
  normalize3,
  planeFromNormalPoint,
  planeFromThreePoints,
  scale3,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

type PlaneMode = 'normal' | 'point-normal' | 'three-points';

export const PlaneConstruction3DLab: React.FC = () => {
  const [mode, setMode] = useState<PlaneMode>('point-normal');
  const [dNormal, setDNormal] = useState(2);
  const [nx, setNx] = useState(1);
  const [ny, setNy] = useState(1);
  const [nz, setNz] = useState(2);
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(1);
  const [az, setAz] = useState(1);
  const [p3y, setP3y] = useState(3);

  const p1: Vec3 = { x: 3, y: 0, z: 0 };
  const p2: Vec3 = { x: 0, y: 0, z: 3 };
  const p3: Vec3 = { x: 0, y: p3y, z: 0 };

  let plane: Plane3D | null = null;
  let anchor: Vec3 = { x: ax, y: ay, z: az };
  const extraPts: { point: Vec3; color: string; label?: string; radius?: number }[] = [];

  if (mode === 'normal') {
    const unitN = normalize3({ x: nx, y: ny, z: nz });
    if (unitN) {
      plane = { A: unitN.x, B: unitN.y, C: unitN.z, D: -dNormal };
      anchor = scale3(unitN, dNormal);
      extraPts.push({ point: anchor, color: '#f59e0b', label: `N(d=${fmtNum(dNormal, 1)})`, radius: 5 });
    }
  } else if (mode === 'point-normal') {
    plane = planeFromNormalPoint({ x: nx, y: ny, z: nz }, anchor);
    extraPts.push({ point: anchor, color: '#f59e0b', label: `A(${ax},${ay},${az})`, radius: 5 });
  } else {
    plane = planeFromThreePoints(p1, p2, p3);
    anchor = p1;
    extraPts.push(
      { point: p1, color: '#38bdf8', label: 'P1(3,0,0)', radius: 5 },
      { point: p2, color: '#34d399', label: 'P2(0,0,3)', radius: 5 },
      { point: p3, color: '#e879f9', label: `P3(0,${p3y},0)`, radius: 5 }
    );
  }

  const unitVec = plane ? normalize3({ x: plane.A, y: plane.B, z: plane.C }) : null;
  const normalTip =
    unitVec && plane
      ? { x: anchor.x + unitVec.x * 2, y: anchor.y + unitVec.y * 2, z: anchor.z + unitVec.z * 2 }
      : anchor;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 09 Lab · Three Ways to Anchor a 3D Plane
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyan-400" />
            Normal Form vs. Point-Normal vs. Three Non-Collinear Points
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('point-normal');
            setNx(1);
            setNy(1);
            setNz(2);
            setAx(1);
            setAy(1);
            setAz(1);
            setDNormal(2);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'normal', label: 'Normal (r·n̂ = d)' },
          { id: 'point-normal', label: 'Point-Normal ((r-a)·n = 0)' },
          { id: 'three-points', label: '3 Points (AB × AC)' },
        ] as { id: PlaneMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold'
                : 'bg-white/[0.04] border-white/10 text-slate-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={
              plane
                ? [{ plane, fillColor: 'rgba(34, 211, 238, 0.20)', strokeColor: 'rgba(34, 211, 238, 0.85)', label: 'Plane' }]
                : []
            }
            segments={
              unitVec
                ? [
                    { from: anchor, to: normalTip, color: '#f59e0b', width: 2.6, arrow: true, label: 'n' },
                    ...(mode === 'normal'
                      ? [{ from: { x: 0, y: 0, z: 0 }, to: anchor, color: '#34d399', width: 2.2, label: `d=${fmtNum(dNormal, 1)}` }]
                      : []),
                  ]
                : []
            }
            points={extraPts}
            ariaLabel="3D plane built from normal, point-normal, or three non-collinear points"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            {mode !== 'three-points' ? (
              <>
                <div className="text-amber-300 font-bold">Normal Vector n = ({nx}, {ny}, {nz})</div>
                <div className="grid grid-cols-3 gap-2">
                  <label>A={nx}<input type="range" min={-2} max={3} step={1} value={nx} onChange={(e) => setNx(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>B={ny}<input type="range" min={-2} max={3} step={1} value={ny} onChange={(e) => setNy(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>C={nz}<input type="range" min={-2} max={3} step={1} value={nz} onChange={(e) => setNz(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                </div>
                {mode === 'normal' ? (
                  <label className="block text-emerald-300 pt-1">
                    Origin Distance d = {fmtNum(dNormal, 1)} (&gt;= 0)
                    <input type="range" min={0} max={3.5} step={0.5} value={dNormal} onChange={(e) => setDNormal(Number(e.target.value))} className="w-full accent-emerald-400" />
                  </label>
                ) : (
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10 text-sky-300">
                    <label>x1={ax}<input type="range" min={-2} max={2} step={1} value={ax} onChange={(e) => setAx(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                    <label>y1={ay}<input type="range" min={-2} max={2} step={1} value={ay} onChange={(e) => setAy(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                    <label>z1={az}<input type="range" min={-2} max={2} step={1} value={az} onChange={(e) => setAz(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                  </div>
                )}
              </>
            ) : (
              <label className="block text-fuchsia-300">
                P3 Y-intercept = {p3y} (set 0 = collinear trap!)
                <input type="range" min={0} max={4} step={0.5} value={p3y} onChange={(e) => setP3y(Number(e.target.value))} className="w-full accent-fuchsia-400" />
              </label>
            )}
          </div>

          {plane ? (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-1.5 font-mono overflow-x-auto">
              <div className="text-[10px] uppercase font-bold text-cyan-300">Resulting Plane</div>
              <div className="text-white">
                <InlineMath math={`${fmtNum(plane.A, 2)}x + (${fmtNum(plane.B, 2)})y + (${fmtNum(plane.C, 2)})z + (${fmtNum(plane.D, 2)}) = 0`} />
              </div>
              {unitVec && (
                <div className="text-[11px] text-emerald-300">
                  n̂ = ({fmtNum(unitVec.x, 2)}, {fmtNum(unitVec.y, 2)}, {fmtNum(unitVec.z, 2)})
                </div>
              )}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-200 font-mono">
              Degenerate! Normal is zero or points are collinear (AB × AC = 0).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
