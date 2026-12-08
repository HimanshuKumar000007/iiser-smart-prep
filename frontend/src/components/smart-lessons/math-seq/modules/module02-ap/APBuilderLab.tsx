import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import {
  apFromTwoTerms,
  apInsertMeans,
  apTerm,
  fmtNum,
  generateSequence,
} from '../../seqEngine';
import { InlineMath } from '../../MathView';

type Mode = 'builder' | 'recover' | 'means';

export const APBuilderLab: React.FC = () => {
  const [mode, setMode] = useState<Mode>('builder');
  const [a, setA] = useState(3);
  const [d, setD] = useState(4);
  const [nCount, setNCount] = useState(8);
  const [selIdx, setSelIdx] = useState(5);

  const [m1, setM1] = useState(4);
  const [am1, setAm1] = useState(14);
  const [m2, setM2] = useState(9);
  const [am2, setAm2] = useState(34);

  const [meanA, setMeanA] = useState(2);
  const [meanB, setMeanB] = useState(18);
  const [meanCount, setMeanCount] = useState(3);

  const recovered = mode === 'recover' ? apFromTwoTerms(m1, am1, m2, am2) : null;
  const meanInfo = mode === 'means' ? apInsertMeans(meanA, meanB, meanCount) : null;

  const effA = mode === 'recover' && recovered ? recovered.a : mode === 'means' ? meanA : a;
  const effD = mode === 'recover' && recovered ? recovered.d : mode === 'means' && meanInfo ? meanInfo.d : d;
  const effN = mode === 'means' ? meanCount + 2 : nCount;

  const pts = generateSequence('ap', effN, { a: effA, d: effD });
  const chosenVal = apTerm(effA, effD, Math.min(effN, selIdx));

  const apClass =
    Math.abs(effD) < 1e-9
      ? 'Constant AP (d = 0)'
      : effD > 0
      ? 'Strictly Increasing AP (d > 0)'
      : 'Strictly Decreasing AP (d < 0)';

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 02 · Arithmetic Progression Builder
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore AP terms lying along a discrete straight line, recover (a, d) from two terms, or insert arithmetic means.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('builder'); setA(3); setD(4); setNCount(8); setSelIdx(5);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'builder', label: 'Direct (a, d, n)' },
          { id: 'recover', label: 'From Two Known Terms' },
          { id: 'means', label: 'Insert Arithmetic Means' },
        ] as { id: Mode; label: string }[]).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === item.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <DiscreteSeqPlotSVG
            points={pts}
            valueMode="term"
            showGuideLine
            selectedIndex={mode === 'builder' ? Math.min(effN, selIdx) : null}
            ariaLabel="Discrete linear graph of arithmetic progression terms"
          />
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-xs font-mono text-slate-200">
            Terms: {pts.map((p) => fmtNum(p.a, 2)).join(', ')}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            {mode === 'builder' && (
              <>
                <label className="block text-slate-300">First term a = {a}<input type="range" min={-10} max={20} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                <label className="block text-slate-300">Common difference d = {d}<input type="range" min={-5} max={8} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                <label className="block text-slate-300">Terms count n = {nCount}<input type="range" min={3} max={14} step={1} value={nCount} onChange={(e) => setNCount(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                <label className="block text-fuchsia-300">Inspect index k = {Math.min(nCount, selIdx)}<input type="range" min={1} max={nCount} step={1} value={Math.min(nCount, selIdx)} onChange={(e) => setSelIdx(Number(e.target.value))} className="w-full accent-fuchsia-400" /></label>
              </>
            )}

            {mode === 'recover' && (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <label>Index m={m1}<input type="range" min={1} max={12} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                  <label>a_m={am1}<input type="range" min={-20} max={40} value={am1} onChange={(e) => setAm1(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                  <label>Index p={m2}<input type="range" min={1} max={12} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                  <label>a_p={am2}<input type="range" min={-20} max={60} value={am2} onChange={(e) => setAm2(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                </div>
                {!recovered && <div className="text-rose-300">Indices m and p must be distinct!</div>}
              </div>
            )}

            {mode === 'means' && (
              <div className="space-y-2.5">
                <label className="block">Endpoint A = {meanA}<input type="range" min={-10} max={20} step={1} value={meanA} onChange={(e) => setMeanA(Number(e.target.value))} className="w-full accent-sky-400" /></label>
                <label className="block">Endpoint B = {meanB}<input type="range" min={-10} max={40} step={1} value={meanB} onChange={(e) => setMeanB(Number(e.target.value))} className="w-full accent-amber-400" /></label>
                <label className="block">Inserted AMs m = {meanCount}<input type="range" min={1} max={7} step={1} value={meanCount} onChange={(e) => setMeanCount(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">{apClass}</div>
            <div className="font-mono text-white text-sm">
              a₁ = {fmtNum(effA, 2)}, d = {fmtNum(effD, 3)}
            </div>
            <div className="text-slate-300">
              <InlineMath math={`a_n = ${fmtNum(effA, 2)} + (n - 1)(${fmtNum(effD, 2)})`} />
            </div>
            {mode === 'builder' && chosenVal !== null && (
              <div className="text-fuchsia-200 pt-1">
                <InlineMath math={`a_{${Math.min(nCount, selIdx)}} = ${fmtNum(effA, 2)} + (${Math.min(nCount, selIdx) - 1})(${fmtNum(effD, 2)}) = ${fmtNum(chosenVal, 2)}`} />
              </div>
            )}
            {mode === 'means' && meanInfo && (
              <div className="text-emerald-200 pt-1">
                Inserted Means ({meanCount} terms, d = (B-A)/({meanCount}+1) = {fmtNum(meanInfo.d, 2)}): {meanInfo.means.map((v) => fmtNum(v, 2)).join(', ')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
