import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Vec3, dist3, fmtNum, midpoint3, sectionPoint3D } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const SectionFormula3DLab: React.FC = () => {
  const [ptA, setPtA] = useState<Vec3>({ x: -2, y: 1, z: -1 });
  const [ptB, setPtB] = useState<Vec3>({ x: 3, y: 3, z: 3 });
  const [mRatio, setMRatio] = useState(2);
  const [nRatio, setNRatio] = useState(3);
  const [isExternal, setIsExternal] = useState(false);

  const ptP = sectionPoint3D(ptA, ptB, mRatio, nRatio, isExternal);
  const mid = midpoint3(ptA, ptB);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 03 · 3D Section Ratio &amp; Collinearity Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Toggle internal vs. external division in m : n and verify segment proportionality along AB in 3D space.
          </p>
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            segments={[
              { from: ptA, to: ptB, color: '#38bdf8', width: 2.5 },
              ...(isExternal && ptP ? [{ from: ptB, to: ptP, color: '#e879f9', dashed: true, width: 2 }] : []),
            ]}
            points={[
              { point: ptA, color: '#38bdf8', label: `A(${ptA.x},${ptA.y},${ptA.z})`, radius: 5.5 },
              { point: ptB, color: '#f59e0b', label: `B(${ptB.x},${ptB.y},${ptB.z})`, radius: 5.5 },
              { point: mid, color: '#34d399', label: 'M', radius: 4 },
              ...(ptP ? [{ point: ptP, color: '#e879f9', label: 'P', radius: 6 }] : []),
            ]}
            ariaLabel="3D segment AB divided by section point P and midpoint M"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-fuchsia-300 uppercase tracking-wider">Division Type</span>
              <div className="inline-flex rounded-lg bg-black/30 p-0.5 border border-white/10">
                <button type="button" onClick={() => setIsExternal(false)} className={`px-2.5 py-1 rounded-md ${!isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200' : 'text-slate-400'}`}>Internal</button>
                <button type="button" onClick={() => setIsExternal(true)} className={`px-2.5 py-1 rounded-md ${isExternal ? 'bg-fuchsia-500/30 text-fuchsia-200' : 'text-slate-400'}`}>External</button>
              </div>
            </div>

            <label className="block text-slate-300">
              m = {mRatio}
              <input type="range" min={1} max={6} step={1} value={mRatio} onChange={(e) => setMRatio(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <label className="block text-slate-300">
              n = {nRatio}
              <input type="range" min={1} max={6} step={1} value={nRatio} onChange={(e) => setNRatio(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10">
              <label className="text-amber-300">B.x={ptB.x}<input type="range" min={-3} max={4} step={0.5} value={ptB.x} onChange={(e) => setPtB({ ...ptB, x: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label className="text-amber-300">B.y={ptB.y}<input type="range" min={-3} max={4} step={0.5} value={ptB.y} onChange={(e) => setPtB({ ...ptB, y: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
              <label className="text-amber-300">B.z={ptB.z}<input type="range" min={-3} max={4} step={0.5} value={ptB.z} onChange={(e) => setPtB({ ...ptB, z: Number(e.target.value) })} className="w-full accent-amber-400" /></label>
            </div>
          </div>

          {ptP ? (
            <div className="rounded-xl bg-fuchsia-500/10 border border-fuchsia-400/25 p-4 space-y-1.5">
              <div className="uppercase tracking-wider font-semibold text-fuchsia-300">Section Point P</div>
              <div className="font-mono text-sm text-white">
                ({fmtNum(ptP.x)}, {fmtNum(ptP.y)}, {fmtNum(ptP.z)})
              </div>
              <div className="text-slate-300">
                AP / PB = {fmtNum(dist3(ptA, ptP), 2)} / {fmtNum(dist3(ptP, ptB), 2)} = {fmtNum(mRatio / nRatio, 3)}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 text-amber-200">
              External ratio <InlineMath math="m = n" /> is undefined (parallel limit).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
