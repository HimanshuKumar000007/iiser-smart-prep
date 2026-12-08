import React, { useState } from 'react';
import { GitCommitHorizontal, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, dist3, fmtNum, midpoint3, sectionPoint3D } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const SectionCentroid3DLab: React.FC = () => {
  const [ptA, setPtA] = useState<Vec3>({ x: -2, y: 1, z: -1 });
  const [ptB, setPtB] = useState<Vec3>({ x: 3, y: 3, z: 3 });
  const [mRatio, setMRatio] = useState(2);
  const [nRatio, setNRatio] = useState(3);
  const [isExternal, setIsExternal] = useState(false);

  const ptP = sectionPoint3D(ptA, ptB, mRatio, nRatio, isExternal);
  const mid = midpoint3(ptA, ptB);

  const xyRatioVal = ptA.z !== ptB.z ? -ptA.z / ptB.z : null;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 03 Lab · 3D Internal/External Section Formula
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <GitCommitHorizontal className="w-4 h-4 text-cyan-400" />
            Segment Partition Ratio &amp; Coordinate Plane Slicing
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPtA({ x: -2, y: 1, z: -1 });
            setPtB({ x: 3, y: 3, z: 3 });
            setMRatio(2);
            setNRatio(3);
            setIsExternal(false);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={[
              {
                plane: { A: 0, B: 0, C: 1, D: 0 },
                fillColor: 'rgba(56, 189, 248, 0.08)',
                strokeColor: 'rgba(56, 189, 248, 0.3)',
                label: 'XY (z=0)',
              },
            ]}
            segments={[
              { from: ptA, to: ptB, color: '#38bdf8', width: 2.5 },
              ...(isExternal && ptP ? [{ from: ptB, to: ptP, color: '#e879f9', dashed: true, width: 2 }] : []),
            ]}
            points={[
              { point: ptA, color: '#38bdf8', label: `A(${ptA.x},${ptA.y},${ptA.z})`, radius: 5.5 },
              { point: ptB, color: '#f59e0b', label: `B(${ptB.x},${ptB.y},${ptB.z})`, radius: 5.5 },
              { point: mid, color: '#34d399', label: 'Mid M', radius: 4 },
              ...(ptP ? [{ point: ptP, color: '#e879f9', label: 'P', radius: 6 }] : []),
            ]}
            ariaLabel="3D section point P dividing segment AB internally or externally"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono uppercase text-fuchsia-300 font-bold">Mode</span>
              <div className="inline-flex rounded-lg bg-black/40 p-0.5 border border-white/10 font-mono">
                <button
                  type="button"
                  onClick={() => setIsExternal(false)}
                  className={`px-2.5 py-1 rounded-md cursor-pointer ${!isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200 font-bold' : 'text-slate-400'}`}
                >
                  Internal
                </button>
                <button
                  type="button"
                  onClick={() => setIsExternal(true)}
                  className={`px-2.5 py-1 rounded-md cursor-pointer ${isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200 font-bold' : 'text-slate-400'}`}
                >
                  External
                </button>
              </div>
            </div>

            <label className="block font-mono text-slate-300">
              m = {mRatio}
              <input type="range" min={1} max={6} step={1} value={mRatio} onChange={(e) => setMRatio(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <label className="block font-mono text-slate-300">
              n = {nRatio}
              <input type="range" min={1} max={6} step={1} value={nRatio} onChange={(e) => setNRatio(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10 font-mono text-amber-300">
              <label>A.z={ptA.z}<input type="range" min={-3} max={3} step={0.5} value={ptA.z} onChange={(e) => setPtA({ ...ptA, z: Number(e.target.value) })} className="w-full accent-sky-400" /></label>
              <label>B.z={ptB.z}<input type="range" min={-3} max={3} step={0.5} value={ptB.z} onChange={(e) => setPtB({ ...ptB, z: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
            </div>
          </div>

          {ptP ? (
            <div className="p-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-400/25 space-y-1.5 font-mono">
              <div className="text-[10px] uppercase font-bold text-fuchsia-300">Point P Coordinates</div>
              <div className="text-sm font-bold text-white">
                P = ({fmtNum(ptP.x, 2)}, {fmtNum(ptP.y, 2)}, {fmtNum(ptP.z, 2)})
              </div>
              <div className="text-[11px] text-slate-300">
                |AP| / |PB| = {fmtNum(dist3(ptA, ptP), 2)} / {fmtNum(dist3(ptP, ptB), 2)} = {fmtNum(mRatio / nRatio, 3)}
              </div>
              <div className="text-[11px] text-cyan-300 border-t border-white/10 pt-1">
                XY-plane cuts AB in k = -z1/z2 = {xyRatioVal !== null ? fmtNum(xyRatioVal, 3) : 'parallel'} ({xyRatioVal !== null && xyRatioVal > 0 ? 'internal' : xyRatioVal !== null && xyRatioVal < 0 ? 'external' : 'on plane'})
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 font-mono">
              External ratio <InlineMath math="m = n" /> is undefined (diverges to infinity).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
