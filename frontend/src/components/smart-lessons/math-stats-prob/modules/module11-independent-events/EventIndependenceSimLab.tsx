import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { evaluateCombinedEvents, probAtLeastOneIndependent } from '../../probEngine';

export const EventIndependenceSimLab: React.FC = () => {
  const [pA, setPA] = useState(0.5);
  const [pB, setPB] = useState(0.4);
  const [pAB, setPAB] = useState(0.2);

  const minAB = Math.max(0, Number((pA + pB - 1).toFixed(2)));
  const maxAB = Number(Math.min(pA, pB).toFixed(2));
  const clampedAB = Math.max(minAB, Math.min(maxAB, pAB));

  const res = useMemo(() => evaluateCombinedEvents(pA, pB, clampedAB), [pA, pB, clampedAB]);
  const prod = pA * pB;
  const atLeastOneInd = useMemo(() => probAtLeastOneIndependent([0.2, 0.3]), []);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 11
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Event Independence and Dependence Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Inspect the 2×2 contingency table, compare P(A ∩ B) vs. P(A)P(B), and test why mutually exclusive positive events are dependent.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPA(0.5);
            setPB(0.4);
            setPAB(0.2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>P(A)</span><span className="font-mono text-cyan-300">{pA.toFixed(2)}</span></div>
            <input type="range" min={0} max={1} step={0.05} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>P(B)</span><span className="font-mono text-amber-300">{pB.toFixed(2)}</span></div>
            <input type="range" min={0} max={1} step={0.05} value={pB} onChange={(e) => setPB(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Actual Joint P(A ∩ B)</span><span className="font-mono text-emerald-300">{clampedAB.toFixed(3)}</span></div>
            <input type="range" min={minAB} max={maxAB} step={0.01} value={clampedAB} onChange={(e) => setPAB(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <button type="button" onClick={() => setPAB(Number(prod.toFixed(4)))} className="flex-1 py-2 px-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-bold cursor-pointer">
              Set Independent
            </button>
            <button
              type="button"
              disabled={pA + pB > 1 + 1e-9}
              onClick={() => setPAB(0)}
              className="flex-1 py-2 px-2 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Mutually Exclusive
            </button>
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs text-slate-300 space-y-1">
            <div>Product P(A)P(B) = <strong className="font-mono text-cyan-300">{prod.toFixed(4)}</strong></div>
            <div>Gap P(A∩B) − P(A)P(B) = <strong className="font-mono text-amber-300">{(clampedAB - prod).toFixed(4)}</strong></div>
            <div>At least one (p₁=0.2, p₂=0.3): <strong className="font-mono text-emerald-300">{atLeastOneInd.value.toFixed(2)}</strong></div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {/* 2x2 Probability Contingency Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-center text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300">
                  <th className="p-2.5 text-left">2×2 Joint Table</th>
                  <th className="p-2.5">B</th>
                  <th className="p-2.5">Bᶜ</th>
                  <th className="p-2.5 text-amber-300">Row Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                <tr>
                  <td className="p-2.5 text-left font-bold text-cyan-300">A</td>
                  <td className="p-2.5 text-emerald-300 font-bold">{res.pAB.toFixed(3)}</td>
                  <td className="p-2.5">{res.pOnlyA.toFixed(3)}</td>
                  <td className="p-2.5 text-amber-300 font-bold">{pA.toFixed(3)}</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-left font-bold text-slate-400">Aᶜ</td>
                  <td className="p-2.5">{res.pOnlyB.toFixed(3)}</td>
                  <td className="p-2.5">{res.pNeither.toFixed(3)}</td>
                  <td className="p-2.5 text-amber-300 font-bold">{res.pNotA.toFixed(3)}</td>
                </tr>
                <tr className="bg-white/[0.03] font-bold">
                  <td className="p-2.5 text-left text-amber-300">Col Total</td>
                  <td className="p-2.5">{pB.toFixed(3)}</td>
                  <td className="p-2.5">{res.pNotB.toFixed(3)}</td>
                  <td className="p-2.5 text-emerald-300">{res.atomicSum.toFixed(3)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <BlockMath
            math={
              res.isIndependent
                ? String.raw`P(A \cap B) = ${clampedAB.toFixed(3)} = P(A)P(B) \implies \text{INDEPENDENT } \bigl(P(A\mid B)=${res.pAGivenB !== null ? res.pAGivenB.toFixed(3) : '\\text{undef}'}=P(A)\bigr)`
                : res.isMutuallyExclusive
                ? String.raw`P(A \cap B) = 0 \neq P(A)P(B) = ${prod.toFixed(3)} \implies \text{MUTUALLY EXCLUSIVE } \Longrightarrow \text{DEPENDENT}`
                : String.raw`P(A \cap B) = ${clampedAB.toFixed(3)} \neq P(A)P(B) = ${prod.toFixed(3)} \implies \text{DEPENDENT}`
            }
          />
        </div>
      </div>
    </div>
  );
};
