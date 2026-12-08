import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Line3D,
  analyzeLinePair3D,
  dist3,
  fmtNum,
  pointOnLine3D,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

export const SkewShortestDistanceLab: React.FC = () => {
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
    <div className="my-6 rounded-2xl border border-cyan-500/30 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4" />
            Signature 3D Lab 08 · Common Perpendicular &amp; Shortest Distance
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect the unique common perpendicular P*Q* along b₁ × b₂, and drag test points P(t₁), Q(t₂) to verify |PQ| ≥ d_min!
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setMode('skew'); setZGap(2); setT1Test(1.4); setT2Test(-1.2); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button type="button" onClick={() => setMode('skew')} className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${mode === 'skew' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
          Skew Lines (|(a₂-a₁)·(b₁×b₂)| / |b₁×b₂|)
        </button>
        <button type="button" onClick={() => setMode('parallel')} className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${mode === 'parallel' ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
          Parallel Lines (|(a₂-a₁)×b| / |b|)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            lines={[
              { line: L1, color: '#38bdf8', width: 2.5, label: 'L₁' },
              { line: L2, color: '#f59e0b', width: 2.5, label: 'L₂' },
            ]}
            segments={[
              ...(info.closestOnL1 && info.closestOnL2
                ? [
                    {
                      from: info.closestOnL1,
                      to: info.closestOnL2,
                      color: '#34d399',
                      width: 3.2,
                      label: `d=${fmtNum(info.distance ?? 0, 2)}`,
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
              { point: pTest, color: '#e879f9', label: 'P(t₁)', radius: 4.5 },
              { point: qTest, color: '#e879f9', label: 'Q(t₂)', radius: 4.5 },
            ]}
            ariaLabel="3D skew lines shortest distance common perpendicular P*Q* and test chord PQ"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Line Separation Offset = {fmtNum(zGap, 1)}
              <input type="range" min={0.5} max={4} step={0.5} value={zGap} onChange={(e) => setZGap(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-fuchsia-300">
              Test Point P(t₁) along L₁: t₁ = {fmtNum(t1Test, 1)}
              <input type="range" min={-2.5} max={2.5} step={0.1} value={t1Test} onChange={(e) => setT1Test(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <label className="block text-fuchsia-300">
              Test Point Q(t₂) along L₂: t₂ = {fmtNum(t2Test, 1)}
              <input type="range" min={-2.5} max={2.5} step={0.1} value={t2Test} onChange={(e) => setT2Test(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">
              Global Minimum Proof
            </div>
            <div className="font-mono text-base text-white">
              d_min = |P*Q*| = {fmtNum(info.distance ?? 0, 4)}
            </div>
            <div className="text-fuchsia-200 font-mono">
              Current Chord |PQ| = {fmtNum(testChordDist, 4)} ≥ {fmtNum(info.distance ?? 0, 4)}
            </div>
            {info.closestOnL1 && info.closestOnL2 && (
              <div className="text-slate-300 pt-1">
                <div>P* = ({fmtNum(info.closestOnL1.x, 2)}, {fmtNum(info.closestOnL1.y, 2)}, {fmtNum(info.closestOnL1.z, 2)})</div>
                <div>Q* = ({fmtNum(info.closestOnL2.x, 2)}, {fmtNum(info.closestOnL2.y, 2)}, {fmtNum(info.closestOnL2.z, 2)})</div>
              </div>
            )}
            <div className="text-slate-400">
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
