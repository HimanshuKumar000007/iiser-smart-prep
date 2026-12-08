import React, { useState } from 'react';
import { GitBranch, Scale } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  evaluateNthOrder,
  inferOrderFromHalfLives,
  computePseudoFirstOrder,
} from './chemKineticsEngine';

export const Module06SecondNthPseudoOrder: React.FC = () => {
  const [R0_1, setR0_1] = useState<number>(0.40);
  const [tHalf1, setTHalf1] = useState<number>(50);
  const [R0_2, setR0_2] = useState<number>(0.20);
  const [tHalf2, setTHalf2] = useState<number>(100);

  const [compareN, setCompareN] = useState<number>(2);
  const [kPseudoTrue, setKPseudoTrue] = useState<number>(0.002);
  const [waterConc, setWaterConc] = useState<number>(55.5);

  let inferredOrder: number | null = null;
  let inferError = '';
  try {
    inferredOrder = inferOrderFromHalfLives({
      R0_1,
      tHalf_1: tHalf1,
      R0_2,
      tHalf_2: tHalf2,
    }).orderN;
  } catch (e) {
    inferError = e instanceof Error ? e.message : 'Invalid inputs';
  }

  const pseudo = computePseudoFirstOrder(kPseudoTrue, waterConc);
  const nthSample = evaluateNthOrder({ orderN: compareN, R0: 1.0, k: 0.05, t: 10 });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Second-Order, General <InlineMath math="n" />-th Order &amp; Pseudo-First-Order Kinetics
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          For a single-reactant second-order reaction <InlineMath math={String.raw`r = k[\text{R}]^2`} />, separating variables integrates directly to a linear reciprocal plot:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\frac{1}{[\text{R}]} - \frac{1}{[\text{R}]_0} = k\,t \qquad\Longrightarrow\qquad t_{1/2} = \frac{1}{k\,[\text{R}]_0}`} />
          <BlockMath math={String.raw`\text{General } n\text{-th order } (n \neq 1): \quad t_{1/2} = \frac{2^{n-1} - 1}{(n-1)\,k\,[\text{R}]_0^{n-1}} \propto [\text{R}]_0^{1-n}`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              Diagnostic Linear Plots by Order
            </div>
            <ul className="text-xs text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li>Zero order (<InlineMath math="n=0" />): <InlineMath math={String.raw`[\text{R}]`} /> vs <InlineMath math="t" /> linear; <InlineMath math={String.raw`t_{1/2} \propto [\text{R}]_0^{+1}`} />.</li>
              <li>First order (<InlineMath math="n=1" />): <InlineMath math={String.raw`\ln[\text{R}]`} /> vs <InlineMath math="t" /> linear; <InlineMath math={String.raw`t_{1/2}`} /> independent of <InlineMath math={String.raw`[\text{R}]_0`} />.</li>
              <li>Second order (<InlineMath math="n=2" />): <InlineMath math={String.raw`1/[\text{R}]`} /> vs <InlineMath math="t" /> linear; <InlineMath math={String.raw`t_{1/2} \propto [\text{R}]_0^{-1}`} />.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Pseudo-First-Order Reactions
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              In acid-catalysed ethyl acetate hydrolysis (<InlineMath math={String.raw`\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \to \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}`} />) or cane-sugar inversion, solvent water sits in huge constant excess (<InlineMath math={String.raw`[\text{H}_2\text{O}] \approx 55.5\ \text{M}`} />), folding <InlineMath math={String.raw`k[\text{H}_2\text{O}]`} /> into an apparent first-order constant <InlineMath math={String.raw`k' = k[\text{H}_2\text{O}]`} />!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitBranch className="w-5 h-5 text-amber-400" />
            Half-Life Order Identifier &amp; Pseudo-First-Order Simulator
          </h3>
        </div>

        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            A. Infer Order n from Two Initial Concentrations &amp; Half-Lives
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">[R]₀,₁ (M)</span>
              <input type="number" step="0.05" value={R0_1} onChange={(e) => setR0_1(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">t₁/₂,₁ (s)</span>
              <input type="number" step="5" value={tHalf1} onChange={(e) => setTHalf1(Math.max(0.1, parseFloat(e.target.value) || 0.1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">[R]₀,₂ (M)</span>
              <input type="number" step="0.05" value={R0_2} onChange={(e) => setR0_2(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">t₁/₂,₂ (s)</span>
              <input type="number" step="5" value={tHalf2} onChange={(e) => setTHalf2(Math.max(0.1, parseFloat(e.target.value) || 0.1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>

          {inferError ? (
            <div className="text-rose-300">{inferError}</div>
          ) : (
            inferredOrder !== null && (
              <div className="rounded-lg bg-[#040711] border border-emerald-500/25 p-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-300">
                  From <InlineMath math={String.raw`t_{1/2,2}/t_{1/2,1} = ([R]_{0,2}/[R]_{0,1})^{1-n}`} />:
                </span>
                <span className="font-mono font-bold text-lg text-emerald-300">
                  Inferred Order n = {inferredOrder.toFixed(2)}
                </span>
              </div>
            )
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
            <div className="font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
              <Scale className="w-4 h-4" /> B. Compare Order n at [R]₀ = 1.0 M, k = 0.05
            </div>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCompareN(n)}
                  className={`flex-1 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    compareN === n ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  n = {n}
                </button>
              ))}
            </div>
            <div className="font-mono text-slate-200 pt-1">
              [R](t=10s) = <strong className="text-cyan-300">{nthSample.R_t.toFixed(4)} M</strong> | t₁/₂ ={' '}
              <strong className="text-amber-300">{nthSample.halfLife.toFixed(2)} s</strong>
            </div>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
            <div className="font-mono uppercase text-emerald-300 font-bold">
              C. Pseudo-First-Order Rate Constant (k′ = k[H₂O])
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <span className="text-slate-400 block">True 2nd-order k</span>
                <input type="number" step="0.001" value={kPseudoTrue} onChange={(e) => setKPseudoTrue(Math.max(1e-5, parseFloat(e.target.value) || 1e-5))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400 block">Excess [B] (M)</span>
                <input type="number" step="1" value={waterConc} onChange={(e) => setWaterConc(Math.max(0.1, parseFloat(e.target.value) || 0.1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
            </div>
            <div className="font-mono text-slate-200">
              k′ = <strong className="text-emerald-300">{pseudo.kPrime.toFixed(4)} s⁻¹</strong> | t₁/₂ ={' '}
              <strong className="text-white">{pseudo.tHalf_s.toFixed(2)} s</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
