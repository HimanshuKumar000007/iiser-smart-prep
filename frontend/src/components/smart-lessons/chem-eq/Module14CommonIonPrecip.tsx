import React, { useState } from 'react';
import { Sliders, Droplets, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeCommonIonSolubility,
  predictSymmetricABPrecipitation,
  computeHydroxideThresholdPH,
} from './chemEqEngine';

type Lab14Mode = 'common_ion' | 'precipitation' | 'hydroxide_ph' | 'selective';

export const Module14CommonIonPrecip: React.FC = () => {
  const [mode, setMode] = useState<Lab14Mode>('common_ion');
  const [commonIonLogC, setCommonIonLogC] = useState<number>(-1); // 0.1 M
  const [cAgInit, setCAgInit] = useState<number>(0.01);
  const [cClInit, setCClInit] = useState<number>(0.01);
  const [metalPH, setMetalPH] = useState<number>(8.0);

  const KspAgCl = 1.8e-10;
  const C_common = Math.pow(10, commonIonLogC);
  const commonRes = computeCommonIonSolubility(KspAgCl, C_common, 1, 1);

  const mixRes = predictSymmetricABPrecipitation({
    C_A: cAgInit,
    V_A_L: 0.5,
    C_B: cClInit,
    V_B_L: 0.5,
    Ksp: KspAgCl,
  });

  // Hypothetical M(OH)2 with Ksp = 1e-16 and [M2+] = 0.01 M -> threshold pH = 7.0
  const hydThresh = computeHydroxideThresholdPH(1e-16, 0.01, 2, 1e-14);
  const qspHydroxide = 0.01 * Math.pow(Math.pow(10, -(14 - metalPH)), 2);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Droplets className="w-4 h-4" />
          14.1 Common-Ion Effect, Mixing Dilution &amp; Ionic Product (<InlineMath math="Q_{sp}" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Adding a soluble electrolyte containing an ion already present in a weak-acid or solubility
          equilibrium suppresses dissociation/dissolution via Le Chatelier’s principle. For{' '}
          <InlineMath math="\text{AgCl}(s)" /> in <InlineMath math="C\text{ M Cl}^-" />:
        </p>
        <BlockMath math={String.raw`K_{sp} = s(C + s) \implies s = \frac{2K_{sp}}{C + \sqrt{C^2 + 4K_{sp}}} \xrightarrow{C \gg s} s \approx \frac{K_{sp}}{C}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          When two ionic solutions mix, ALWAYS recompute diluted initial concentrations{' '}
          <InlineMath math="C_{\text{mixed}} = C_i V_i / V_{\text{total}}" /> before forming the{' '}
          <strong className="text-white">ionic product (<InlineMath math="Q_{sp}" />)</strong>: precipitation is
          thermodynamically favoured only when <InlineMath math="Q_{sp} > K_{sp}" />!
        </p>
      </section>

      {/* Lab 14: Common-Ion Effect & Precipitation Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 14 · Common-Ion Effect &amp; Precipitation Studio
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Test Common-Ion Suppression, Mixing Precipitation, pH Thresholds &amp; Selective Order
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['common_ion', 'Common Ion'],
                ['precipitation', 'Mix & Precipitate'],
                ['hydroxide_ph', 'Hydroxide pH'],
                ['selective', 'Selective Precip.'],
              ] as [Lab14Mode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 text-xs space-y-4">
          {mode === 'common_ion' && (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Added Common Ion [Cl⁻]₀ = 10^({commonIonLogC.toFixed(1)}) M on AgCl (K_sp = 1.8×10⁻¹⁰)</span>
                  <span className="font-mono text-amber-300 font-bold">{C_common.toExponential(1)} M</span>
                </div>
                <input type="range" min={-6} max={0} step={0.5} value={commonIonLogC} onChange={(e) => setCommonIonLogC(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Pure Water Solubility</div>
                  <div className="text-sm font-bold text-cyan-300">{Math.sqrt(KspAgCl).toExponential(2)} M</div>
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
                  <div className="text-[10px] text-emerald-300">Exact Common-Ion s</div>
                  <div className="text-sm font-extrabold text-white">{commonRes.s_exact_M.toExponential(3)} M</div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Approx (K_sp / C)</div>
                  <div className="text-sm font-bold text-amber-300">{commonRes.s_approx_M.toExponential(3)} M</div>
                </div>
              </div>
            </div>
          )}

          {mode === 'precipitation' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1"><span>0.5 L AgNO₃ [Ag⁺]_init</span><span className="font-mono text-amber-300">{cAgInit.toExponential(2)} M</span></div>
                  <input type="range" min={1e-6} max={0.02} step={0.002} value={cAgInit} onChange={(e) => setCAgInit(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between mb-1"><span>0.5 L NaCl [Cl⁻]_init</span><span className="font-mono text-cyan-300">{cClInit.toExponential(2)} M</span></div>
                  <input type="range" min={1e-6} max={0.02} step={0.002} value={cClInit} onChange={(e) => setCClInit(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div>Mixed [Ag⁺]₀ = {mixRes.A0_mixed.toExponential(2)} M</div>
                  <div>Mixed [Cl⁻]₀ = {mixRes.B0_mixed.toExponential(2)} M</div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div>Q_sp = {mixRes.Qsp.toExponential(2)}</div>
                  <div>K_sp = {KspAgCl.toExponential(2)}</div>
                </div>
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
                  <div className="font-bold text-white uppercase">{mixRes.status.replace('_', ' ')}</div>
                  <div className="text-[11px] text-emerald-300">Precipitated: {mixRes.precipitatedConc_M.toExponential(3)} mol/L</div>
                </div>
              </div>
            </div>
          )}

          {mode === 'hydroxide_ph' && (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1"><span>Solution pH for 0.01 M M(OH)₂ (K_sp = 10⁻¹⁶)</span><span className="font-mono text-amber-300 font-bold">pH = {metalPH.toFixed(1)}</span></div>
                <input type="range" min={4} max={10} step={0.5} value={metalPH} onChange={(e) => setMetalPH(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="font-mono p-3 rounded-lg bg-white/[0.03] border border-white/10 flex flex-wrap justify-between gap-2">
                <span>Critical Threshold: pH_crit = <strong className="text-cyan-300">{hydThresh.pH_crit.toFixed(2)}</strong> ([OH⁻]_crit = {hydThresh.OH_crit_M.toExponential(1)} M)</span>
                <strong className={qspHydroxide > 1e-16 ? 'text-rose-300' : 'text-emerald-300'}>
                  {qspHydroxide > 1e-16 ? 'Precipitates (Q_sp > K_sp)' : 'Remains Dissolved (Q_sp ≤ K_sp)'}
                </strong>
              </div>
            </div>
          )}

          {mode === 'selective' && (
            <div className="font-mono space-y-2">
              <div className="text-white font-bold">Comparing 0.010 M Cl⁻ vs 0.010 M CrO₄²⁻ upon slow Ag⁺ addition:</div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                <div>1. AgCl (K_sp = 1.8×10⁻¹⁰): Needs [Ag⁺] = 1.8×10⁻¹⁰ / 0.01 = <strong className="text-emerald-300">1.8×10⁻⁸ M → Precipitates FIRST!</strong></div>
                <div>2. Ag₂CrO₄ (K_sp = 1.1×10⁻¹²): Needs [Ag⁺] = √(1.1×10⁻¹² / 0.01) = <strong className="text-amber-300">1.05×10⁻⁵ M → Precipitates SECOND!</strong></div>
              </div>
            </div>
          )}
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Dilution & Precipitation Check Upon Mixing"
        principle="Always divide moles by total mixed volume before evaluating Qsp against Ksp."
        problem={String.raw`Equal volumes of $0.010\text{ M AgNO}_3$ and $0.010\text{ M NaCl}$ are mixed at $25\,^\circ\text{C}$ ($K_{sp}(\text{AgCl}) \approx 1.8 \times 10^{-10}$). Determine whether $\text{AgCl}$ precipitation is favoured.`}
        steps={[
          {
            label: 'Compute initial post-mixing concentrations (volume doubles)',
            content: String.raw`$$[\text{Ag}^+]_0 = \frac{0.010}{2} = 0.0050\text{ M}, \qquad [\text{Cl}^-]_0 = \frac{0.010}{2} = 0.0050\text{ M}$$`,
          },
          {
            label: 'Evaluate Qsp and compare with Ksp',
            content: String.raw`$$Q_{sp} = (0.0050)(0.0050) = 2.5 \times 10^{-5} \gg K_{sp} = 1.8 \times 10^{-10}$$`,
          },
        ]}
        answer={String.raw`Since $Q_{sp} > K_{sp}$, $\text{AgCl}(s)$ precipitation is strongly thermodynamically favoured (leaving $[\text{Ag}^+]_{\text{eq}} = [\text{Cl}^-]_{\text{eq}} = \sqrt{K_{sp}} \approx 1.34 \times 10^{-5}\text{ M}$).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Neglecting Mixing Dilution:</strong> Multiplying{' '}
          <InlineMath math="0.010 \times 0.010 = 1.0 \times 10^{-4}" /> without halving each concentration when
          equal volumes mix overestimates <InlineMath math="Q_{sp}" /> by <InlineMath math="4\times" />!
        </p>
      </div>
    </div>
  );
};
