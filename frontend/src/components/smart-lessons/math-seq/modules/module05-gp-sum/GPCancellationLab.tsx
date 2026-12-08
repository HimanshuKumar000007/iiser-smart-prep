import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import { fmtNum, generateSequence, gpSum } from '../../seqEngine';
import { InlineMath } from '../../MathView';

export const GPCancellationLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [r, setR] = useState(2);
  const [n, setN] = useState(5);
  const [showCancel, setShowCancel] = useState(true);

  const pts = generateSequence('gp', n, { a, r });
  const terms = pts.map((p) => p.a);
  const shifted = terms.map((v) => v * r);
  const totalSum = gpSum(a, r, n) ?? 0;
  const lastAdded = shifted[shifted.length - 1] ?? 0;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 05 · Geometric Series Cancellation Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Align Sₙ against r·Sₙ and watch every interior term cancel diagonally, leaving only a - arⁿ.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setA(2); setR(2); setN(5); setShowCancel(true); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { label: 'Positive r=2', rVal: 2 },
          { label: 'Fraction r=0.5', rVal: 0.5 },
          { label: 'Negative r=-2', rVal: -2 },
          { label: 'r = 1 Edge Case', rVal: 1 },
          { label: 'r = -1 Parity', rVal: -1 },
          { label: 'r = 0 Tail', rVal: 0 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setR(p.rVal)}
            className={`px-2.5 py-1 rounded-lg text-xs border transition-colors ${
              Math.abs(r - p.rVal) < 1e-6
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {/* Aligned Cancellation Strip */}
          <div className="rounded-xl border border-white/10 bg-[#060A16] p-4 overflow-x-auto">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-cyan-300 mb-2">
              Aligned Telescoping Subtraction: S_{n} - ({r})·S_{n}
            </div>
            <table className="w-full text-center text-xs font-mono">
              <tbody>
                <tr>
                  <td className="text-left pr-2 text-slate-400">S_{n} =</td>
                  {terms.map((v, i) => (
                    <td
                      key={i}
                      className={`px-2 py-1 ${
                        i === 0
                          ? 'text-emerald-300 font-bold'
                          : showCancel
                          ? 'text-slate-500 line-through'
                          : 'text-sky-300'
                      }`}
                    >
                      {fmtNum(v, 2)}
                    </td>
                  ))}
                  <td className="px-2 py-1 text-slate-600">—</td>
                </tr>
                <tr className="border-b border-white/15">
                  <td className="text-left pr-2 text-slate-400">rS_{n} =</td>
                  <td className="px-2 py-1 text-slate-600">—</td>
                  {shifted.slice(0, -1).map((v, i) => (
                    <td
                      key={i}
                      className={`px-2 py-1 ${
                        showCancel ? 'text-slate-500 line-through' : 'text-amber-300'
                      }`}
                    >
                      {fmtNum(v, 2)}
                    </td>
                  ))}
                  <td className="px-2 py-1 text-rose-300 font-bold">{fmtNum(lastAdded, 2)}</td>
                </tr>
                <tr>
                  <td className="text-left pr-2 text-cyan-300 font-semibold">(1-r)S_{n} =</td>
                  <td className="px-2 py-1.5 text-emerald-300 font-bold">{fmtNum(a, 2)}</td>
                  {terms.slice(1).map((_, i) => (
                    <td key={i} className="px-2 py-1.5 text-slate-600">0</td>
                  ))}
                  <td className="px-2 py-1.5 text-rose-300 font-bold">- ({fmtNum(lastAdded, 2)})</td>
                </tr>
              </tbody>
            </table>
          </div>

          <DiscreteSeqPlotSVG
            points={pts}
            valueMode="both"
            showGuideLine
            ariaLabel="Finite geometric series terms and cumulative sums"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">First term a = {a}<input type="range" min={-4} max={6} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label className="block text-slate-300">Common ratio r = {r}<input type="range" min={-2.5} max={2.5} step={0.25} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            <label className="block text-slate-300">Number of terms n = {n}<input type="range" min={2} max={8} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer pt-1 text-slate-300">
              <input type="checkbox" checked={showCancel} onChange={(e) => setShowCancel(e.target.checked)} className="accent-emerald-400" />
              Highlight Diagonal Cancellations
            </label>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">Closed-Form Finite Sum</div>
            <div className="text-base font-mono text-white">S_{n} = {fmtNum(totalSum, 4)}</div>
            <div className="text-slate-300">
              {r === 1 ? (
                <span>Special case r = 1: <InlineMath math={`S_{${n}} = ${n} \\cdot (${a}) = ${fmtNum(totalSum, 2)}`} /></span>
              ) : r === 0 ? (
                <span>Special case r = 0: <InlineMath math={`S_{${n}} = a = ${a}`} /></span>
              ) : (
                <InlineMath math={String.raw`S_{${n}} = \frac{${a}(1 - (${r})^{${n}})}{1 - (${r})} = ${fmtNum(totalSum, 4)}`} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
