import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import { apSum, fmtNum, generateSequence } from '../../seqEngine';
import { InlineMath } from '../../MathView';

export const APSeriesPairingLab: React.FC = () => {
  const [a, setA] = useState(3);
  const [d, setD] = useState(4);
  const [n, setN] = useState(6);
  const [showReverse, setShowReverse] = useState(true);
  const [showPlotSum, setShowPlotSum] = useState(true);

  const pts = generateSequence('ap', n, { a, d });
  const terms = pts.map((p) => p.a);
  const revTerms = [...terms].reverse();
  const L = terms[terms.length - 1] ?? a;
  const pairSum = a + L;
  const totalSum = apSum(a, d, n) ?? 0;
  const allNonNeg = terms.every((t) => t >= 0);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 03 · Arithmetic Series Pairing and Sum Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Verify forward + reverse Gauss pairing for both odd and even n, alongside signed bar heights.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setA(3); setD(4); setN(6); setShowReverse(true); setShowPlotSum(true); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {/* Pairing Matrix Visualization */}
          <div className="rounded-xl border border-white/10 bg-[#060A16] p-4 overflow-x-auto">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-cyan-300 mb-2">
              Forward + Reverse Pairing ({n} terms — {n % 2 === 0 ? 'Even' : 'Odd'} count)
            </div>
            <table className="w-full text-center text-xs font-mono">
              <tbody>
                <tr className="text-sky-300">
                  <td className="text-left pr-2 text-slate-400">S_n =</td>
                  {terms.map((v, i) => (
                    <td key={i} className="px-2 py-1">{fmtNum(v, 1)}</td>
                  ))}
                </tr>
                {showReverse && (
                  <>
                    <tr className="text-amber-300 border-b border-white/15">
                      <td className="text-left pr-2 text-slate-400">S_n =</td>
                      {revTerms.map((v, i) => (
                        <td key={i} className="px-2 py-1">{fmtNum(v, 1)}</td>
                      ))}
                    </tr>
                    <tr className="text-emerald-300 font-bold">
                      <td className="text-left pr-2 text-slate-400">2S_n =</td>
                      {terms.map((v, i) => (
                        <td key={i} className="px-2 py-1.5">{fmtNum(v + revTerms[i], 1)}</td>
                      ))}
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          <DiscreteSeqPlotSVG
            points={pts}
            valueMode={showPlotSum ? 'both' : 'term'}
            showGuideLine
            ariaLabel="AP terms and cumulative partial sums"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">First term a = {a}<input type="range" min={-8} max={12} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label className="block text-slate-300">Difference d = {d}<input type="range" min={-4} max={6} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <label className="block text-slate-300">Number of terms n = {n}<input type="range" min={2} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showReverse} onChange={(e) => setShowReverse(e.target.checked)} className="accent-emerald-400" />Show Reverse Pairing</label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showPlotSum} onChange={(e) => setShowPlotSum(e.target.checked)} className="accent-amber-400" />Show Cumulative Sₙ</label>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">Derivation Breakdown</div>
            <div>Last term L = {fmtNum(L, 2)} · Pair sum (a + L) = {fmtNum(pairSum, 2)}</div>
            <div className="text-base font-mono text-white">
              S_{n} = ({n} / 2) · ({fmtNum(a, 1)} + {fmtNum(L, 1)}) = {fmtNum(totalSum, 3)}
            </div>
            <div className="text-slate-300">
              Average term <InlineMath math={`\\frac{S_${n}}{${n}} = ${fmtNum(totalSum / n, 2)}`} />
            </div>
            <div className="text-slate-400">
              {allNonNeg ? 'All terms ≥ 0 (staircase area model applies).' : 'Contains negative terms (bars represent signed contributions).'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
