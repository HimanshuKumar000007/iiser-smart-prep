import React, { useState } from 'react';
import { Sliders, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { solveIceExtent, computeGasDissociationAlpha } from './chemEqEngine';

export const Module05ApplicationsIce: React.FC = () => {
  const [h2Init, setH2Init] = useState<number>(1.0);
  const [i2Init, setI2Init] = useState<number>(1.0);
  const [hiInit, setHiInit] = useState<number>(0.0);
  const [kcInput, setKcInput] = useState<number>(4.0);
  const [pcl5Kp, setPcl5Kp] = useState<number>(1.0);
  const [pcl5PTot, setPcl5PTot] = useState<number>(3.0);

  const ice = solveIceExtent(
    [
      { formula: 'H₂', phase: 'g', stoichSigned: -1, initialConc: h2Init },
      { formula: 'I₂', phase: 'g', stoichSigned: -1, initialConc: i2Init },
      { formula: 'HI', phase: 'g', stoichSigned: 2, initialConc: hiInit },
    ],
    kcInput
  );
  const alphaPcl5 = computeGasDissociationAlpha(pcl5Kp, pcl5PTot);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Calculator className="w-4 h-4" />
          5.1 ICE Table Methodology &amp; Degree of Dissociation (<InlineMath math="\alpha" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          An <strong className="text-white">ICE (Initial – Change – Equilibrium)</strong> table links initial
          concentrations to equilibrium values through a single reaction extent variable <InlineMath math="x" />{' '}
          (or <InlineMath math="\xi" />): <InlineMath math="[i]_{\text{eq}} = [i]_0 + \nu_i \xi" />, bounded so
          every equilibrium concentration remains non-negative.
        </p>
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          For gaseous dissociation of pure <InlineMath math="1\text{ mol}" />{' '}
          <InlineMath math="\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)" /> at total
          equilibrium pressure <InlineMath math="P" /> with dissociated fraction{' '}
          <InlineMath math="\alpha \in [0, 1]" /> (<InlineMath math="n_{\text{total}} = 1 + \alpha" />):
        </p>
        <BlockMath math={String.raw`K_p = \frac{\left(\frac{\alpha}{1+\alpha}P\right)^2}{\frac{1-\alpha}{1+\alpha}P} = \frac{\alpha^2 P}{1 - \alpha^2} \implies \alpha = \sqrt{\frac{K_p}{K_p + P}}`} />
      </section>

      {/* Lab 05: Equilibrium Composition and ICE Table Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 05 · Equilibrium Composition and ICE Table Studio
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Live Exact Bracketed Extent Solver (<InlineMath math="\text{H}_2 + \text{I}_2 \rightleftharpoons 2\,\text{HI}" />) &amp; <InlineMath math="\text{PCl}_5" /> Dissociation
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <div className="flex justify-between mb-1"><span>[H₂]₀</span><span className="font-mono text-amber-300">{h2Init.toFixed(1)}</span></div>
                <input type="range" min={0.2} max={2.0} step={0.1} value={h2Init} onChange={(e) => setH2Init(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>[I₂]₀</span><span className="font-mono text-amber-300">{i2Init.toFixed(1)}</span></div>
                <input type="range" min={0.2} max={2.0} step={0.1} value={i2Init} onChange={(e) => setI2Init(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>[HI]₀</span><span className="font-mono text-cyan-300">{hiInit.toFixed(1)}</span></div>
                <input type="range" min={0.0} max={2.0} step={0.2} value={hiInit} onChange={(e) => setHiInit(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>K_c</span><span className="font-mono text-emerald-300">{kcInput.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={20} step={0.5} value={kcInput} onChange={(e) => setKcInput(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-1.5 pr-3">Stage</th>
                    <th className="py-1.5 pr-3">H₂(g)</th>
                    <th className="py-1.5 pr-3">I₂(g)</th>
                    <th className="py-1.5">2 HI(g)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-1.5 pr-3 text-slate-400">Initial (M)</td>
                    <td className="py-1.5 pr-3">{h2Init.toFixed(3)}</td>
                    <td className="py-1.5 pr-3">{i2Init.toFixed(3)}</td>
                    <td className="py-1.5">{hiInit.toFixed(3)}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-3 text-amber-300">Change (ξ)</td>
                    <td className="py-1.5 pr-3">{(-ice.xi).toFixed(3)}</td>
                    <td className="py-1.5 pr-3">{(-ice.xi).toFixed(3)}</td>
                    <td className="py-1.5">{(2 * ice.xi >= 0 ? '+' : '')}{(2 * ice.xi).toFixed(3)}</td>
                  </tr>
                  <tr className="font-bold text-white">
                    <td className="py-1.5 pr-3 text-emerald-300">Equilibrium</td>
                    <td className="py-1.5 pr-3">{ice.equilibriumConc['H₂'].toFixed(3)} M</td>
                    <td className="py-1.5 pr-3">{ice.equilibriumConc['I₂'].toFixed(3)} M</td>
                    <td className="py-1.5 text-cyan-300">{ice.equilibriumConc['HI'].toFixed(3)} M</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="text-[11px] font-mono text-emerald-300">
              Verified Q_eq = {ice.Q_verify.toFixed(4)} (ln-residual = {ice.maxResidual.toExponential(1)})
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3">
            <div className="font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
              Gas Dissociation α = √(K_p / (K_p + P))
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between mb-1"><span>K_p (bar)</span><span className="font-mono text-amber-300">{pcl5Kp.toFixed(1)}</span></div>
                <input type="range" min={0.2} max={5.0} step={0.2} value={pcl5Kp} onChange={(e) => setPcl5Kp(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Total P (bar)</span><span className="font-mono text-cyan-300">{pcl5PTot.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={10.0} step={0.5} value={pcl5PTot} onChange={(e) => setPcl5PTot(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono">
              <div className="text-[10px] text-emerald-300">Degree of Dissociation α</div>
              <div className="text-lg font-extrabold text-white mt-0.5">
                α = {alphaPcl5.toFixed(3)} ({(alphaPcl5 * 100).toFixed(1)}%)
              </div>
              <div className="text-[11px] text-slate-300 mt-1">
                Notice increasing total pressure P suppresses α toward 0!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal ICE Table Worked Example */}
      <SolvedExampleCard
        title="Worked Example · Equilibrium Composition via ICE Table"
        principle="Conserve atoms via reaction extent x and select the physically admissible root in (0, 1)."
        problem={String.raw`Equal initial concentrations $[\text{H}_2]_0 = [\text{I}_2]_0 = 1.0\text{ M}$ with $[\text{HI}]_0 = 0$ equilibrate for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\,\text{HI}(g)$ with hypothetical $K_c = 4$. Find the equilibrium concentrations.`}
        steps={[
          {
            label: 'Substitute ICE concentrations ([H₂] = 1−x, [I₂] = 1−x, [HI] = 2x)',
            content: String.raw`$$K_c = \frac{(2x)^2}{(1-x)^2} = 4$$`,
          },
          {
            label: 'Take positive square root within 0 < x < 1',
            content: String.raw`$$\frac{2x}{1-x} = 2 \implies 2x = 2 - 2x \implies x = 0.5\text{ M}$$`,
          },
        ]}
        answer={String.raw`$[\text{H}_2]_{\text{eq}} = 0.5\text{ M}$, $[\text{I}_2]_{\text{eq}} = 0.5\text{ M}$, $[\text{HI}]_{\text{eq}} = 1.0\text{ M}$`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Admissible Roots Only:</strong> Solving quadratics for
          extent <InlineMath math="x" /> mathematically yields two roots—always reject any root giving a
          negative concentration or violating <InlineMath math="0 \le \alpha \le 1" />!
        </p>
      </div>
    </div>
  );
};
