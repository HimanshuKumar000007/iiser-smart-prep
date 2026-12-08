import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { TwoEventVennSVG } from '../../ProbDiagramSVG';
import { evaluateCombinedEvents } from '../../probEngine';

export const EventProbabilityStudioLab: React.FC = () => {
  const [pA, setPA] = useState(0.6);
  const [pB, setPB] = useState(0.5);
  const [pAB, setPAB] = useState(0.3);

  const minBound = Math.max(0, Number((pA + pB - 1).toFixed(2)));
  const maxBound = Number(Math.min(pA, pB).toFixed(2));
  const clampedAB = Math.max(minBound, Math.min(maxBound, pAB));

  const res = useMemo(() => evaluateCombinedEvents(pA, pB, clampedAB), [pA, pB, clampedAB]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Combined Event Probability and Venn Diagram Studio
          </h3>
          <p className="text-xs text-slate-400">
            Adjust P(A), P(B), and valid intersection P(A ∩ B) within exact Fréchet bounds to explore unions, differences, and complements.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPA(0.6);
            setPB(0.5);
            setPAB(0.3);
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
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Intersection P(A ∩ B) [{minBound.toFixed(2)} to {maxBound.toFixed(2)}]</span>
              <span className="font-mono text-emerald-300">{clampedAB.toFixed(2)}</span>
            </div>
            <input type="range" min={minBound} max={maxBound} step={0.01} value={clampedAB} onChange={(e) => setPAB(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>

          <button
            type="button"
            onClick={() => setPAB(Number((pA * pB).toFixed(4)))}
            className="w-full py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-bold text-cyan-200 cursor-pointer"
          >
            Make the events independent (P(A ∩ B) = P(A)P(B))
          </button>

          <div className={`rounded-xl border p-3 text-xs ${res.isIndependent ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200' : 'bg-[#070B18] border-white/10 text-slate-300'}`}>
            {res.isIndependent
              ? 'The selected probabilities satisfy the independence condition P(A ∩ B) = P(A)P(B).'
              : `Difference P(A∩B) − P(A)P(B) = ${(res.pAB - pA * pB).toFixed(3)}.`}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <TwoEventVennSVG
            highlightMode="union"
            pAB={res.pAB}
            pOnlyA={res.pOnlyA}
            pOnlyB={res.pOnlyB}
            pNeither={res.pNeither}
            isMutuallyExclusive={res.isMutuallyExclusive}
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-2.5">
              <div className="text-[10px] font-mono text-cyan-300 uppercase">At Least One</div>
              <div className="text-lg font-extrabold text-white font-mono">{res.pUnion.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-2.5">
              <div className="text-[10px] font-mono text-amber-300 uppercase">Exactly One</div>
              <div className="text-lg font-extrabold text-white font-mono">{res.pExactlyOne.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-2.5">
              <div className="text-[10px] font-mono text-emerald-300 uppercase">Both (A∩B)</div>
              <div className="text-lg font-extrabold text-white font-mono">{res.pAB.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Neither</div>
              <div className="text-lg font-extrabold text-white font-mono">{res.pNeither.toFixed(2)}</div>
            </div>
          </div>
          <BlockMath math={String.raw`P(A \cup B) = ${pA.toFixed(2)} + ${pB.toFixed(2)} - ${clampedAB.toFixed(2)} = \boxed{${res.pUnion.toFixed(2)}}, \qquad \Sigma_{\text{4 disjoint}} = ${res.atomicSum.toFixed(2)}`} />
        </div>
      </div>
    </div>
  );
};
