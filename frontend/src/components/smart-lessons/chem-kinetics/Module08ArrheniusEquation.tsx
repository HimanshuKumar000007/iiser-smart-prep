import React, { useState } from 'react';
import { LineChart } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  solveArrheniusTwoTemperatures,
  computeArrheniusK2,
} from './chemKineticsEngine';

export const Module08ArrheniusEquation: React.FC = () => {
  const [T1, setT1] = useState<number>(300);
  const [k1, setK1] = useState<number>(0.02);
  const [T2, setT2] = useState<number>(310);
  const [k2, setK2] = useState<number>(0.04);

  let arrh: ReturnType<typeof solveArrheniusTwoTemperatures> | null = null;
  let err = '';
  try {
    arrh = solveArrheniusTwoTemperatures({ k1, T1_K: T1, k2, T2_K: T2 });
  } catch (e) {
    err = e instanceof Error ? e.message : 'Invalid inputs';
  }

  // Generate linear ln k vs 1000/T plot points using solved Ea, A (fallback defaults)
  const eaPlot = arrh ? Math.max(5, arrh.Ea_kJ_mol) : 50;
  const kAt350 = arrh ? computeArrheniusK2({ k1, T1_K: T1, T2_K: 350, Ea_kJ_mol: arrh.Ea_kJ_mol }) : 0;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          8.1 The Arrhenius Equation, Linear Plot &amp; Thermodynamic Enthalpy Link
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Svante Arrhenius formalized the exponential temperature dependence of rate constants via two temperature-nearly-independent parameters: pre-exponential frequency factor <InlineMath math="A" /> and activation energy <InlineMath math="E_a" />:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`k = A\,e^{-E_a/(RT)} \implies \ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right) \implies \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)`} />
          <BlockMath math={String.raw`\Delta_r H = E_{a,\text{forward}} - E_{a,\text{backward}}`} />
        </div>

        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          Notice the direct connection to Equilibrium (Chapter 08): plotting <InlineMath math={String.raw`\ln k`} /> vs <InlineMath math="1/T" /> has slope <InlineMath math={String.raw`-E_a/R`} /> and intercept <InlineMath math={String.raw`\ln A`} />, while subtracting forward and reverse Arrhenius equations recovers the Van ’t Hoff identity for <InlineMath math={String.raw`K_{\text{eq}} = k_f / k_b`} />!
        </p>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <LineChart className="w-5 h-5 text-amber-400" />
            Arrhenius Two-Temperature Solver &amp; <InlineMath math={String.raw`\ln k`} /> Predictor
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">T₁ (K)</span>
            <input type="number" step="5" value={T1} onChange={(e) => setT1(Math.max(100, parseFloat(e.target.value) || 100))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">k₁</span>
            <input type="number" step="0.005" value={k1} onChange={(e) => setK1(Math.max(1e-8, parseFloat(e.target.value) || 1e-8))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">T₂ (K)</span>
            <input type="number" step="5" value={T2} onChange={(e) => setT2(Math.max(100, parseFloat(e.target.value) || 100))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">k₂</span>
            <input type="number" step="0.005" value={k2} onChange={(e) => setK2(Math.max(1e-8, parseFloat(e.target.value) || 1e-8))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
        </div>

        {err ? (
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-xs text-rose-300">
            {err}
          </div>
        ) : (
          arrh && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5">
                <span className="text-amber-300 font-mono">Activation Energy E_a</span>
                <div className="text-xl font-extrabold font-mono text-white mt-0.5">
                  {arrh.Ea_kJ_mol.toFixed(2)} kJ mol⁻¹
                </div>
                <div className="text-slate-400 font-mono">Slope −E_a/R = −{(eaPlot * 1000 / 8.314).toFixed(0)} K</div>
              </div>

              <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-3.5">
                <span className="text-cyan-300 font-mono">Pre-Exponential Factor A</span>
                <div className="text-xl font-extrabold font-mono text-cyan-300 mt-0.5">
                  {arrh.A.toExponential(3)}
                </div>
                <div className="text-slate-400 font-mono">Same units as k</div>
              </div>

              <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5">
                <span className="text-emerald-300 font-mono">Predicted k at 350 K</span>
                <div className="text-xl font-extrabold font-mono text-emerald-300 mt-0.5">
                  {kAt350.toPrecision(4)}
                </div>
                <div className="text-slate-400 font-mono">Extrapolated via Arrhenius</div>
              </div>
            </div>
          )
        )}
      </section>

      {/* Worked Example #3 (3 of 4 max in Chapter 12) */}
      <SolvedExampleCard
        title="Worked Example 3: Calculating Activation Energy E_a When Rate Doubles from 300 K to 310 K"
        principle="Two-Temperature Arrhenius Equation"
        problem="The rate constant of a reaction doubles when temperature is raised from 300 K to 310 K. Calculate its activation energy E_a in kJ mol⁻¹ (R = 8.314 J mol⁻¹ K⁻¹)."
        steps={[
          {
            label: 'Set Up Ratio',
            content: String.raw`\ln\frac{k_2}{k_1} = \ln(2) = 0.69315 = \frac{E_a}{8.314}\left(\frac{1}{300} - \frac{1}{310}\right)`,
          },
          {
            label: 'Evaluate Temperature Factor',
            content: String.raw`\frac{1}{300} - \frac{1}{310} = \frac{10}{300 \times 310} = 1.07527 \times 10^{-4}\ \text{K}^{-1}`,
          },
          {
            label: 'Solve for E_a',
            content: String.raw`E_a = \frac{0.69315 \times 8.314}{1.07527 \times 10^{-4}} = 53596\ \text{J mol}^{-1} \approx 53.6\ \text{kJ mol}^{-1}`,
          },
        ]}
        answer="E_a ≈ 53.6 kJ mol⁻¹"
        insight="This classic benchmark value (~50–55 kJ/mol) explains why chemical and biological rates roughly double per 10 K rise near room temperature."
      />
    </div>
  );
};
