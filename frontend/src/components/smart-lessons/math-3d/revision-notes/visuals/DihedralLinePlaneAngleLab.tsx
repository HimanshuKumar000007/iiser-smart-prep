import React, { useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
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

export const DihedralLinePlaneAngleLab: React.FC = () => {
  const [n1x, setN1x] = useState(1);
  const [n1y, setN1y] = useState(0);
  const [n1z, setN1z] = useState(1);
  const [n2x, setN2x] = useState(0);
  const [n2y, setN2y] = useState(1);
  const [n2z, setN2z] = useState(1);
  const [showLineAngle, setShowLineAngle] = useState(true);

  const P1: Plane3D = { A: n1x, B: n1y, C: n1z, D: 0 };
  const P2: Plane3D = { A: n2x, B: n2y, C: n2z, D: -1.5 };

  const info = angleBetweenPlanesDeg(P1, P2);
  const u1 = normalize3({ x: n1x, y: n1y, z: n1z });
  const u2 = normalize3({ x: n2x, y: n2y, z: n2z });
  const testLineDir = { x: 1, y: 1, z: 2 };
  const lineAngle = linePlaneAngleDeg(testLineDir, P1);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 11 Lab · Plane-Plane Dihedral (cos) vs. Line-Plane Angle (sin)
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-cyan-400" />
            Normals Dot Product &amp; Complementary Line-Plane Angle Trap
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setN1x(1);
            setN1y(0);
            setN1z(1);
            setN2x(0);
            setN2y(1);
            setN2z(1);
            setShowLineAngle(true);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setN1x(1); setN1y(1); setN1z(0); setN2x(1); setN2y(-1); setN2z(0); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Orthogonal Planes (90°)
        </button>
        <button type="button" onClick={() => { setN1x(1); setN1y(1); setN1z(2); setN2x(2); setN2y(2); setN2z(4); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          Parallel Planes (0°)
        </button>
        <button type="button" onClick={() => { setN1x(1); setN1y(0); setN1z(1); setN2x(0); setN2y(1); setN2z(1); }} className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer">
          60° Dihedral Cut
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              ...(u1 ? [{ plane: P1, fillColor: 'rgba(56, 189, 248, 0.18)', strokeColor: 'rgba(56, 189, 248, 0.75)', label: 'Pi1' }] : []),
              ...(u2 ? [{ plane: P2, fillColor: 'rgba(245, 158, 11, 0.18)', strokeColor: 'rgba(245, 158, 11, 0.75)', label: 'Pi2' }] : []),
            ]}
            lines={
              showLineAngle
                ? [{ line: { point: { x: 0, y: 0, z: 0 }, dir: testLineDir }, color: '#e879f9', width: 2.5, label: 'Line b=(1,1,2)' }]
                : []
            }
            segments={[
              ...(u1 ? [{ from: { x: 0, y: 0, z: 0 }, to: scale3(u1, 2.4), color: '#38bdf8', width: 2.8, arrow: true, label: 'n1' }] : []),
              ...(u2 ? [{ from: { x: 0, y: 0, z: 0 }, to: scale3(u2, 2.4), color: '#f59e0b', width: 2.8, arrow: true, label: 'n2' }] : []),
            ]}
            ariaLabel="Dihedral angle between planes and line-plane angle comparison"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            <div className="text-sky-300 font-bold">n1 = ({n1x}, {n1y}, {n1z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>A1={n1x}<input type="range" min={-3} max={3} step={1} value={n1x} onChange={(e) => setN1x(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>B1={n1y}<input type="range" min={-3} max={3} step={1} value={n1y} onChange={(e) => setN1y(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>C1={n1z}<input type="range" min={-3} max={3} step={1} value={n1z} onChange={(e) => setN1z(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
            <div className="text-amber-300 font-bold pt-1">n2 = ({n2x}, {n2y}, {n2z})</div>
            <div className="grid grid-cols-3 gap-2">
              <label>A2={n2x}<input type="range" min={-3} max={4} step={1} value={n2x} onChange={(e) => setN2x(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>B2={n2y}<input type="range" min={-3} max={4} step={1} value={n2y} onChange={(e) => setN2y(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label>C2={n2z}<input type="range" min={-3} max={4} step={1} value={n2z} onChange={(e) => setN2z(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            </div>
            <label className="flex items-center gap-2 text-fuchsia-300 pt-1 cursor-pointer">
              <input type="checkbox" checked={showLineAngle} onChange={(e) => setShowLineAngle(e.target.checked)} className="accent-fuchsia-400" />
              Show Line b=(1,1,2) vs Pi1
            </label>
          </div>

          {info ? (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-1.5 font-mono">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold text-cyan-300">Plane-Plane (cos theta)</span>
                <span className="px-2 py-0.5 rounded bg-black/40 text-amber-200 capitalize text-[10px]">{info.relation}</span>
              </div>
              <div className="text-base font-bold text-white">theta = {fmtNum(info.angleDeg, 2)}°</div>
              <div className="text-[11px] text-slate-300">
                <InlineMath math={String.raw`\vec{n}_1\cdot\vec{n}_2 = ${dot3({ x: n1x, y: n1y, z: n1z }, { x: n2x, y: n2y, z: n2z })}`} />
              </div>
              {showLineAngle && lineAngle !== null && (
                <div className="text-[11px] text-fuchsia-300 border-t border-white/10 pt-1">
                  Line-to-Pi1 (sin phi): phi = {fmtNum(lineAngle, 2)}°
                </div>
              )}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-200 font-mono">
              Normal vector cannot be zero.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
