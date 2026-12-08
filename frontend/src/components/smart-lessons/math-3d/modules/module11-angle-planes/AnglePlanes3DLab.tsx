import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Plane3D,
  angleBetweenPlanesDeg,
  dot3,
  fmtNum,
  linePlaneAngleDeg,
  normalize3,
  scale3,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const AnglePlanes3DLab: React.FC = () => {
  const [n1x, setN1x] = useState(1);
  const [n1y, setN1y] = useState(0);
  const [n1z, setN1z] = useState(1);

  const [n2x, setN2x] = useState(0);
  const [n2y, setN2y] = useState(1);
  const [n2z, setN2z] = useState(1);

  const [showLineAngle, setShowLineAngle] = useState(false);

  const P1: Plane3D = { A: n1x, B: n1y, C: n1z, D: 0 };
  const P2: Plane3D = { A: n2x, B: n2y, C: n2z, D: -1.5 };

  const info = angleBetweenPlanesDeg(P1, P2);
  const u1 = normalize3({ x: n1x, y: n1y, z: n1z });
  const u2 = normalize3({ x: n2x, y: n2y, z: n2z });
  const testLineDir = { x: 1, y: 1, z: 2 };
  const lineAngle = linePlaneAngleDeg(testLineDir, P1);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 11 · Angle Between Planes Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Rotate normals n₁ and n₂ to inspect the dihedral angle between two planes in 3D space.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setN1x(1); setN1y(0); setN1z(1); setN2x(0); setN2y(1); setN2z(1);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <button type="button" onClick={() => { setN1x(1); setN1y(1); setN1z(0); setN2x(1); setN2y(-1); setN2z(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Perpendicular Planes (n₁·n₂ = 0)
        </button>
        <button type="button" onClick={() => { setN1x(1); setN1y(1); setN1z(2); setN2x(2); setN2y(2); setN2z(4); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          Parallel Planes (0°)
        </button>
        <button type="button" onClick={() => { setN1x(1); setN1y(0); setN1z(1); setN2x(0); setN2y(1); setN2z(1); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200">
          60° Dihedral Cut
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              ...(u1 ? [{ plane: P1, fillColor: 'rgba(56, 189, 248, 0.18)', strokeColor: 'rgba(56, 189, 248, 0.75)', label: 'Π₁' }] : []),
              ...(u2 ? [{ plane: P2, fillColor: 'rgba(245, 158, 11, 0.18)', strokeColor: 'rgba(245, 158, 11, 0.75)', label: 'Π₂' }] : []),
            ]}
            lines={
              showLineAngle
                ? [{ line: { point: { x: 0, y: 0, z: 0 }, dir: testLineDir }, color: '#e879f9', width: 2.5, label: 'Line b=(1,1,2)' }]
                : []
            }
            segments={[
              ...(u1 ? [{ from: { x: 0, y: 0, z: 0 }, to: scale3(u1, 2.4), color: '#38bdf8', width: 2.8, arrow: true, label: 'n₁' }] : []),
              ...(u2 ? [{ from: { x: 0, y: 0, z: 0 }, to: scale3(u2, 2.4), color: '#f59e0b', width: 2.8, arrow: true, label: 'n₂' }] : []),
            ]}
            ariaLabel="Angle between two 3D planes and their normal vectors n1 and n2"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-sky-300">Plane Π₁ Normal n₁ = ({n1x}, {n1y}, {n1z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>A₁={n1x}<input type="range" min={-3} max={3} step={1} value={n1x} onChange={(e) => setN1x(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>B₁={n1y}<input type="range" min={-3} max={3} step={1} value={n1y} onChange={(e) => setN1y(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>C₁={n1z}<input type="range" min={-3} max={3} step={1} value={n1z} onChange={(e) => setN1z(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
            <div className="font-semibold text-amber-300 pt-1">Plane Π₂ Normal n₂ = ({n2x}, {n2y}, {n2z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>A₂={n2x}<input type="range" min={-3} max={4} step={1} value={n2x} onChange={(e) => setN2x(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>B₂={n2y}<input type="range" min={-3} max={4} step={1} value={n2y} onChange={(e) => setN2y(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>C₂={n2z}<input type="range" min={-3} max={4} step={1} value={n2z} onChange={(e) => setN2z(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            </div>
            <label className="flex items-center gap-2 text-fuchsia-300 pt-1 cursor-pointer">
              <input type="checkbox" checked={showLineAngle} onChange={(e) => setShowLineAngle(e.target.checked)} className="accent-fuchsia-400" />
              Show Line-to-Π₁ Angle Comparison
            </label>
          </div>

          {info ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="uppercase tracking-wider font-semibold text-cyan-300">Dihedral Angle</span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 capitalize">{info.relation}</span>
              </div>
              <div className="text-lg font-mono text-white">θ = {fmtNum(info.angleDeg, 2)}°</div>
              <div className="text-slate-300">
                <InlineMath math={`\\vec{n}_1 \\cdot \\vec{n}_2 = ${dot3({ x: n1x, y: n1y, z: n1z }, { x: n2x, y: n2y, z: n2z })}`} />
              </div>
              {showLineAngle && lineAngle !== null && (
                <div className="pt-1 border-t border-white/10 text-fuchsia-200">
                  Line (1,1,2) vs Π₁: arcsin(|b·n₁| / |b||n₁|) = {fmtNum(lineAngle, 2)}°
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              Invalid zero normal vector on one of the planes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
