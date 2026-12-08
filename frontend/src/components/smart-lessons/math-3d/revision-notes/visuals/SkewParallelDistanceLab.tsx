import React, { useState } from 'react';
import { Ruler, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import { Line3D, analyzeLinePair3D, dist3, fmtNum, pointOnLine3D } from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const SkewParallelDistanceLab: React.FC = () => {
  const [mode, setMode] = useState<'skew' | 'parallel'>('skew');
  const [zGap, setZGap] = useState(2);
  const [t1Test, setT1Test] = useState(1.4);
  const [t2Test, setT2Test] = useState(-1.2);

  const L1: Line3D =
    mode === 'skew'
      ? { point: { x: 0, y: 0, z: -zGap / 2 }, dir: { x: 1, y: 1, z: 0 } }
      : { point: { x: 0, y: -1.5, z: -zGap / 2 }, dir: { x: 1, y: 1, z: 0.5 } };
  const L2: Line3D =
    mode === 'skew'
      ? { point: { x: 0, y: 0, z: zGap / 2 }, dir: { x: 1, y: -1, z: 0.4 } }
      : { point: { x: 0, y: 1.5, z: zGap / 2 }, dir: { x: 1, y: 1, z: 0.5 } };

  const info = analyzeLinePair3D(L1, L2);
  const pTest = pointOnLine3D(L1, t1Test);
  const qTest = pointOnLine3D(L2, t2Test);
  const testChordDist = dist3(pTest, qTest);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Module 08 Lab · Common Perpendicular P*Q* &amp; Parallel Distance
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Ruler className="w-4 h-4 text-amber-400" />
            Minimum Separation Along b1 x b2 vs. Parallel Formula
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('skew');
            setZGap(2);
            setT1Test(1.4);
            setT2Test(-1.2);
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
          onClick={() => setMode('skew')}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${mode === 'skew' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold' : 'bg-white/[0.04] border-white/10 text-slate-300'}`}
        >
          Skew Lines (b1 x b2 != 0)
        </button>
        <button
          type="button"
          onClick={() => setMode('parallel')}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${mode === 'parallel' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold' : 'bg-white/[0.04] border-white/10 text-slate-300'}`}
        >
          Parallel Lines (b1 || b2)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            lines={[
              { line: L1, color: '#38bdf8', width: 2.5, label: 'L1' },
              { line: L2, color: '#f59e0b', width: 2.5, label: 'L2' },
            ]}
            segments={[
              ...(info.closestOnL1 && info.closestOnL2
                ? [
                    {
                      from: info.closestOnL1,
                      to: info.closestOnL2,
                      color: '#34d399',
                      width: 3.2,
                      label: `d_min=${fmtNum(info.distance ?? 0, 2)}`,
                    },
                  ]
                : []),
              {
                from: pTest,
                to: qTest,
                color: '#e879f9',
                dashed: true,
                width: 1.8,
                label: `|PQ|=${fmtNum(testChordDist, 2)}`,
              },
            ]}
            points={[
              ...(info.closestOnL1 ? [{ point: info.closestOnL1, color: '#34d399', label: 'P*', radius: 5.5 }] : []),
              ...(info.closestOnL2 ? [{ point: info.closestOnL2, color: '#34d399', label: 'Q*', radius: 5.5 }] : []),
              { point: pTest, color: '#e879f9', label: 'P(t1)', radius: 4.5 },
              { point: qTest, color: '#e879f9', label: 'Q(t2)', radius: 4.5 },
            ]}
            ariaLabel="Shortest distance P*Q* between skew or parallel 3D lines"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            <label className="block text-slate-300">
              Vertical Gap = {fmtNum(zGap, 1)}
              <input type="range" min={0.5} max={4} step={0.5} value={zGap} onChange={(e) => setZGap(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-fuchsia-300">
              Test P(t1): t1 = {fmtNum(t1Test, 1)}
              <input type="range" min={-2.5} max={2.5} step={0.1} value={t1Test} onChange={(e) => setT1Test(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <label className="block text-fuchsia-300">
              Test Q(t2): t2 = {fmtNum(t2Test, 1)}
              <input type="range" min={-2.5} max={2.5} step={0.1} value={t2Test} onChange={(e) => setT2Test(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25 space-y-1.5 font-mono">
            <div className="text-[10px] uppercase font-bold text-emerald-300">Minimum Separation Proof</div>
            <div className="text-sm font-bold text-white">
              d_min = |P*Q*| = {fmtNum(info.distance ?? 0, 4)}
            </div>
            <div className="text-fuchsia-200 text-[11px]">
              |PQ| = {fmtNum(testChordDist, 4)} &gt;= {fmtNum(info.distance ?? 0, 4)}
            </div>
            <div className="text-cyan-200 pt-1">
              {mode === 'skew' ? (
                <InlineMath math={String.raw`d = \frac{|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)|}{\|\vec{b}_1\times\vec{b}_2\|}`} />
              ) : (
                <InlineMath math={String.raw`d = \frac{\|(\vec{a}_2-\vec{a}_1)\times\vec{b}\|}{\|\vec{b}\|}`} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
