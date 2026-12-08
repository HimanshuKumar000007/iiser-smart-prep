import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Plane3D,
  Vec3,
  fmtNum,
  isValidPlane,
  normalize3,
  parallelPlanesDistance,
  pointPlaneDistanceInfo,
  scale3,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const PointPlaneDistanceLab: React.FC = () => {
  const [mode, setMode] = useState<'point-plane' | 'parallel-planes'>('point-plane');
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(1);
  const [pz, setPz] = useState(3);
  const [A, setA] = useState(1);
  const [B, setB] = useState(1);
  const [C, setC] = useState(2);
  const [D1, setD1] = useState(-2);
  const [D2, setD2] = useState(4);

  const P1: Plane3D = { A, B, C, D: D1 };
  const P2: Plane3D = { A, B, C, D: D2 };
  const valid = isValidPlane(P1);
  const Q: Vec3 = { x: px, y: py, z: pz };
  const distInfo = valid ? pointPlaneDistanceInfo(Q, P1) : null;
  const parDist = valid ? parallelPlanesDistance(P1, P2) : null;
  const unitN = valid ? normalize3({ x: A, y: B, z: C }) : null;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 12 · Point–Plane Distance, Foot &amp; Mirror Image Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Move test point P around plane Π₁ to inspect perpendicular foot H, mirror reflection P&apos;, or separation between parallel planes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('point-plane'); setPx(2); setPy(1); setPz(3); setA(1); setB(1); setC(2); setD1(-2); setD2(4);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button type="button" onClick={() => setMode('point-plane')} className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${mode === 'point-plane' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
          Point P → Foot H → Image P&apos;
        </button>
        <button type="button" onClick={() => setMode('parallel-planes')} className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${mode === 'parallel-planes' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
          Parallel Planes Distance
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              ...(valid ? [{ plane: P1, fillColor: 'rgba(56, 189, 248, 0.2)', strokeColor: 'rgba(56, 189, 248, 0.85)', label: 'Π₁' }] : []),
              ...(mode === 'parallel-planes' && valid ? [{ plane: P2, fillColor: 'rgba(245, 158, 11, 0.16)', strokeColor: 'rgba(245, 158, 11, 0.8)', label: 'Π₂' }] : []),
            ]}
            segments={[
              ...(mode === 'point-plane' && distInfo
                ? [
                    { from: Q, to: distInfo.foot, color: '#34d399', width: 2.8, label: `d=${fmtNum(distInfo.distance, 2)}` },
                    { from: distInfo.foot, to: distInfo.image, color: '#e879f9', dashed: true, width: 2, label: `d` },
                  ]
                : []),
              ...(unitN && distInfo && mode === 'point-plane'
                ? [{ from: distInfo.foot, to: { x: distInfo.foot.x + scale3(unitN, 1.5).x, y: distInfo.foot.y + scale3(unitN, 1.5).y, z: distInfo.foot.z + scale3(unitN, 1.5).z }, color: '#f59e0b', width: 2.2, arrow: true, label: 'n̂' }]
                : []),
            ]}
            points={
              mode === 'point-plane' && distInfo
                ? [
                    { point: Q, color: '#f59e0b', label: `P(${px},${py},${pz})`, radius: 5.5 },
                    { point: distInfo.foot, color: '#34d399', label: 'Foot H', radius: 5 },
                    { point: distInfo.image, color: '#e879f9', label: `Image P'`, radius: 5 },
                  ]
                : []
            }
            ariaLabel="3D point-plane projection showing foot H, reflection P prime, and distance d"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            {mode === 'point-plane' ? (
              <>
                <div className="font-semibold text-amber-300">Test Point P({px}, {py}, {pz})</div>
                <div className="grid grid-cols-3 gap-2">
                  <label>x₀={px}<input type="range" min={-3} max={3} step={0.5} value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>y₀={py}<input type="range" min={-3} max={3} step={0.5} value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>z₀={pz}<input type="range" min={-3} max={3} step={0.5} value={pz} onChange={(e) => setPz(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                </div>
              </>
            ) : (
              <label className="block text-amber-300">
                Parallel Plane D₂ = {D2}
                <input type="range" min={-8} max={8} step={1} value={D2} onChange={(e) => setD2(Number(e.target.value))} className="w-full accent-amber-400" />
              </label>
            )}
            <div className="font-semibold text-sky-300 pt-1 border-t border-white/10">Plane Π₁: {A}x + {B}y + {C}z + ({D1}) = 0</div>
            <div className="grid grid-cols-4 gap-1.5">
              <label>A={A}<input type="range" min={-2} max={3} step={1} value={A} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>B={B}<input type="range" min={-2} max={3} step={1} value={B} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>C={C}<input type="range" min={-2} max={3} step={1} value={C} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              <label>D₁={D1}<input type="range" min={-6} max={6} step={1} value={D1} onChange={(e) => setD1(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            </div>
          </div>

          {!valid ? (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">A, B, and C cannot all be 0.</div>
          ) : mode === 'point-plane' && distInfo ? (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
              <div className="uppercase tracking-wider font-semibold text-emerald-300">Distance, Foot &amp; Reflection</div>
              <div className="text-base font-mono text-white">d = {fmtNum(distInfo.distance, 4)}</div>
              <div className="text-slate-300">
                Foot H = ({fmtNum(distInfo.foot.x, 2)}, {fmtNum(distInfo.foot.y, 2)}, {fmtNum(distInfo.foot.z, 2)})
              </div>
              <div className="text-fuchsia-200">
                Image P&apos; = ({fmtNum(distInfo.image.x, 2)}, {fmtNum(distInfo.image.y, 2)}, {fmtNum(distInfo.image.z, 2)})
              </div>
              <div className="text-slate-400">
                Signed Ax₀+By₀+Cz₀+D = {fmtNum(distInfo.rawValue, 2)} ({Math.abs(distInfo.distance) < 0.05 ? 'On plane' : distInfo.rawValue > 0 ? '+n side' : '-n side'})
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Parallel Planes Separation</div>
              <div className="text-base font-mono text-white">d = {parDist !== null ? fmtNum(parDist, 4) : '—'}</div>
              <div className="text-slate-300">
                <InlineMath math={String.raw`d = \frac{|D_1 - D_2|}{\sqrt{A^2+B^2+C^2}}`} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
