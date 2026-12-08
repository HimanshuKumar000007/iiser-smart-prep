import React, { useState } from 'react';
import { LocateFixed, RotateCcw } from 'lucide-react';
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

export const PointPlaneFootImageLab: React.FC = () => {
  const [mode, setMode] = useState<'point-plane' | 'parallel-planes'>('point-plane');
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(1);
  const [pz, setPz] = useState(3);
  const [D1, setD1] = useState(-2);
  const [D2, setD2] = useState(4);

  const P1: Plane3D = { A: 1, B: 1, C: 2, D: D1 };
  const P2: Plane3D = { A: 1, B: 1, C: 2, D: D2 };
  const valid = isValidPlane(P1);
  const Q: Vec3 = { x: px, y: py, z: pz };
  const distInfo = valid ? pointPlaneDistanceInfo(Q, P1) : null;
  const parDist = valid ? parallelPlanesDistance(P1, P2) : null;
  const unitN = valid ? normalize3({ x: P1.A, y: P1.B, z: P1.C }) : null;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 12 Lab · Point-to-Plane Distance, Foot (-1t) &amp; Image (-2t)
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <LocateFixed className="w-4 h-4 text-cyan-400" />
            Orthogonal Projection H, Mirror Reflection P&apos; &amp; Parallel Planes
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('point-plane');
            setPx(2);
            setPy(1);
            setPz(3);
            setD1(-2);
            setD2(4);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setMode('point-plane')}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${mode === 'point-plane' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold' : 'bg-white/[0.04] border-white/10 text-slate-300'}`}
        >
          Point P -&gt; Foot H -&gt; Image P&apos;
        </button>
        <button
          type="button"
          onClick={() => setMode('parallel-planes')}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${mode === 'parallel-planes' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold' : 'bg-white/[0.04] border-white/10 text-slate-300'}`}
        >
          Parallel Planes |D1 - D2| / |n|
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              ...(valid ? [{ plane: P1, fillColor: 'rgba(56, 189, 248, 0.2)', strokeColor: 'rgba(56, 189, 248, 0.85)', label: 'Pi1' }] : []),
              ...(mode === 'parallel-planes' && valid ? [{ plane: P2, fillColor: 'rgba(245, 158, 11, 0.16)', strokeColor: 'rgba(245, 158, 11, 0.8)', label: 'Pi2' }] : []),
            ]}
            segments={[
              ...(mode === 'point-plane' && distInfo
                ? [
                    { from: Q, to: distInfo.foot, color: '#34d399', width: 2.8, label: `d=${fmtNum(distInfo.distance, 2)}` },
                    { from: distInfo.foot, to: distInfo.image, color: '#e879f9', dashed: true, width: 2, label: 'd' },
                  ]
                : []),
              ...(unitN && distInfo && mode === 'point-plane'
                ? [
                    {
                      from: distInfo.foot,
                      to: {
                        x: distInfo.foot.x + scale3(unitN, 1.5).x,
                        y: distInfo.foot.y + scale3(unitN, 1.5).y,
                        z: distInfo.foot.z + scale3(unitN, 1.5).z,
                      },
                      color: '#f59e0b',
                      width: 2.2,
                      arrow: true,
                      label: 'nhat',
                    },
                  ]
                : []),
            ]}
            points={
              mode === 'point-plane' && distInfo
                ? [
                    { point: Q, color: '#f59e0b', label: `P(${px},${py},${pz})`, radius: 5.5 },
                    { point: distInfo.foot, color: '#34d399', label: 'Foot H', radius: 5 },
                    { point: distInfo.image, color: '#e879f9', label: "Image P'", radius: 5 },
                  ]
                : []
            }
            ariaLabel="Point to plane distance, foot, mirror image, and parallel planes"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            {mode === 'point-plane' ? (
              <>
                <div className="text-amber-300 font-bold">Point P({px}, {py}, {pz}) to x+y+2z+({D1})=0</div>
                <div className="grid grid-cols-3 gap-2">
                  <label>x0={px}<input type="range" min={-3} max={3} step={0.5} value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>y0={py}<input type="range" min={-3} max={3} step={0.5} value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>z0={pz}<input type="range" min={-3} max={3} step={0.5} value={pz} onChange={(e) => setPz(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                </div>
                <label className="block text-sky-300 pt-1">
                  Plane offset D1 = {D1}
                  <input type="range" min={-6} max={6} step={1} value={D1} onChange={(e) => setD1(Number(e.target.value))} className="w-full accent-sky-400" />
                </label>
              </>
            ) : (
              <>
                <label className="block text-sky-300">
                  D1 = {D1}
                  <input type="range" min={-6} max={6} step={1} value={D1} onChange={(e) => setD1(Number(e.target.value))} className="w-full accent-sky-400" />
                </label>
                <label className="block text-amber-300">
                  D2 = {D2}
                  <input type="range" min={-8} max={8} step={1} value={D2} onChange={(e) => setD2(Number(e.target.value))} className="w-full accent-amber-400" />
                </label>
              </>
            )}
          </div>

          {mode === 'point-plane' && distInfo && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25 space-y-1.5 font-mono text-[11px]">
              <div className="text-[10px] uppercase font-bold text-emerald-300">Projection &amp; Image Readout</div>
              <div className="text-sm font-bold text-white">d = {fmtNum(distInfo.distance, 3)}</div>
              <div className="text-emerald-200">
                Foot H = ({fmtNum(distInfo.foot.x, 2)}, {fmtNum(distInfo.foot.y, 2)}, {fmtNum(distInfo.foot.z, 2)})
              </div>
              <div className="text-fuchsia-200">
                Image P&apos; = ({fmtNum(distInfo.image.x, 2)}, {fmtNum(distInfo.image.y, 2)}, {fmtNum(distInfo.image.z, 2)})
              </div>
              <div className="text-slate-300 pt-1">
                Signed side: Ax0+By0+Cz0+D = {fmtNum(distInfo.rawValue, 2)} ({distInfo.rawValue > 0 ? '+' : distInfo.rawValue < 0 ? '-' : 'on plane'})
              </div>
            </div>
          )}

          {mode === 'parallel-planes' && parDist !== null && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 space-y-1.5 font-mono">
              <div className="text-[10px] uppercase font-bold text-amber-300">Parallel Separation</div>
              <div className="text-base font-bold text-white">d = {fmtNum(parDist, 3)}</div>
              <div className="text-slate-200 text-[11px]">
                <InlineMath math={String.raw`d = \frac{|${D1} - (${D2})|}{\sqrt{1^2+1^2+2^2}} = \frac{${Math.abs(D1 - D2)}}{\sqrt{6}}`} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
