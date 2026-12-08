import React, { useState } from 'react';
import { GitMerge, Calculator, Sparkles } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  LIMITING_IONIC_CONDUCTIVITIES,
  computeKohlrauschFromIons,
  computeKohlrauschIndirect,
  computeWeakElectrolyteParameters,
  computeSparinglySolubleKsp,
} from './chemElectrochemistryEngine';

export const Module08KohlrauschLaw: React.FC = () => {
  // Mode 1: Direct Ion Combination
  const [catId, setCatId] = useState<string>('H+');
  const [nuPlus, setNuPlus] = useState<number>(1);
  const [anId, setAnId] = useState<string>('CH3COO-');
  const [nuMinus, setNuMinus] = useState<number>(1);

  // Mode 2: Indirect Weak Electrolyte + Ostwald Dilution Calculator
  const [lambdaHCl, setLambdaHCl] = useState<number>(426);
  const [lambdaNaAc, setLambdaNaAc] = useState<number>(91);
  const [lambdaNaCl, setLambdaNaCl] = useState<number>(126);
  const [measuredLambdaM, setMeasuredLambdaM] = useState<number>(19.55);
  const [concWeak, setConcWeak] = useState<number>(0.01);

  const cat = LIMITING_IONIC_CONDUCTIVITIES.find((i) => i.id === catId) || LIMITING_IONIC_CONDUCTIVITIES[0];
  const an = LIMITING_IONIC_CONDUCTIVITIES.find((i) => i.id === anId) || LIMITING_IONIC_CONDUCTIVITIES[9];

  const lambda0Direct = computeKohlrauschFromIons(nuPlus, cat.lambda0_S_cm2_mol, nuMinus, an.lambda0_S_cm2_mol);
  const lambda0WeakIndirect = computeKohlrauschIndirect(lambdaHCl, lambdaNaAc, lambdaNaCl);
  const ostwald = computeWeakElectrolyteParameters({
    lambdaM_S_cm2_mol: measuredLambdaM,
    lambdaM0_S_cm2_mol: Math.max(1, lambda0WeakIndirect),
    C_mol_L: concWeak,
  });

  // Example AgCl solubility reference check
  const agclDemo = computeSparinglySolubleKsp({
    kappa_solution_S_cm: 3.4e-6,
    kappa_water_S_cm: 1.6e-6,
    lambdaM0_S_cm2_mol: 138.3,
  });

  return (
    <div className="space-y-6">
      {/* Law Statement */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          8.1 Kohlrausch’s Law of Independent Migration of Ions
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          At infinite dilution (<InlineMath math={String.raw`C \to 0`} />), interionic attractions vanish completely and each ion migrates independently at its own characteristic speed regardless of its counter-ion. Therefore, the limiting molar conductivity <InlineMath math={String.raw`\Lambda_m^\circ`} /> equals the sum of individual cation and anion contributions:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ`} />
          <p className="text-xs text-slate-400 text-center">
            For <InlineMath math={String.raw`\text{CaCl}_2`} />: <InlineMath math={String.raw`\nu_+ = 1,\ \nu_- = 2 \implies \Lambda_m^\circ(\text{CaCl}_2) = \lambda^\circ(\text{Ca}^{2+}) + 2\lambda^\circ(\text{Cl}^-)`} />. Notice why <InlineMath math={String.raw`\lambda^\circ(\text{H}^+) = 349.6`} /> and <InlineMath math={String.raw`\lambda^\circ(\text{OH}^-) = 199.1`} /> are huge: rapid <strong className="text-cyan-300">Grotthuss proton hopping</strong> along H-bonded water chains!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#050916] p-3.5 space-y-1">
            <div className="font-mono font-bold text-amber-300">1. Indirect Λ° of Weak Electrolytes</div>
            <p className="text-slate-300">
              <InlineMath math={String.raw`\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{HCl}) + \Lambda_m^\circ(\text{CH}_3\text{COONa}) - \Lambda_m^\circ(\text{NaCl})`} />
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#050916] p-3.5 space-y-1">
            <div className="font-mono font-bold text-cyan-300">2. Degree of Dissociation α &amp; K_a</div>
            <p className="text-slate-300">
              <InlineMath math={String.raw`\alpha = \frac{\Lambda_m}{\Lambda_m^\circ}, \quad K_a = \frac{C\alpha^2}{1 - \alpha}`} />
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#050916] p-3.5 space-y-1">
            <div className="font-mono font-bold text-emerald-300">3. Sparingly Soluble Salt K_sp</div>
            <p className="text-slate-300">
              <InlineMath math={String.raw`S = \frac{1000\,\kappa_{\text{salt}}}{\Lambda_m^\circ}, \quad K_{\text{sp}} = S^2\ (\text{1:1 salt})`} /> (e.g. AgCl demo <InlineMath math={String.raw`S = ${agclDemo.solubility_mol_L.toExponential(2)}`} /> M).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 08: Kohlrausch's Law Calculator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitMerge className="w-5 h-5 text-amber-400" />
            Kohlrausch’s Law &amp; Weak-Electrolyte <InlineMath math="K_a" /> Calculator
          </h3>
        </div>

        {/* Part 1: Direct Ionic Assembly */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
          <div className="text-xs font-mono uppercase text-cyan-300 font-bold">
            A. Assemble <InlineMath math={String.raw`\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ`} /> from Limiting Ionic Values (298 K)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-slate-400 block">Cation ν₊</span>
              <input
                type="number"
                min={1}
                max={3}
                value={nuPlus}
                onChange={(e) => setNuPlus(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Cation λ₊°</span>
              <select
                value={catId}
                onChange={(e) => setCatId(e.target.value)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
              >
                {LIMITING_IONIC_CONDUCTIVITIES.filter((i) => i.charge > 0).map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.ion} ({i.lambda0_S_cm2_mol})
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Anion ν₋</span>
              <input
                type="number"
                min={1}
                max={3}
                value={nuMinus}
                onChange={(e) => setNuMinus(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Anion λ₋°</span>
              <select
                value={anId}
                onChange={(e) => setAnId(e.target.value)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
              >
                {LIMITING_IONIC_CONDUCTIVITIES.filter((i) => i.charge < 0).map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.ion} ({i.lambda0_S_cm2_mol})
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="text-sm font-mono font-bold text-amber-300 pt-1">
            Λ_m° = {nuPlus}×({cat.lambda0_S_cm2_mol}) + {nuMinus}×({an.lambda0_S_cm2_mol}) ={' '}
            <span className="text-white">{lambda0Direct.toFixed(1)} S cm² mol⁻¹</span>{' '}
            <span className="text-slate-400 text-xs">({(lambda0Direct * 1e-4).toFixed(5)} S m² mol⁻¹)</span>
          </div>
        </div>

        {/* Part 2: Indirect Weak Electrolyte + Ostwald α & Ka */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-300 font-bold">
            <Calculator className="w-4 h-4" />
            B. Strong-Electrolyte Difference &amp; Weak-Acid <InlineMath math={String.raw`\alpha, K_a`} /> Solver
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-slate-400 block">Λ°(HCl)</span>
              <input
                type="number"
                value={lambdaHCl}
                onChange={(e) => setLambdaHCl(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Λ°(CH₃COONa)</span>
              <input
                type="number"
                value={lambdaNaAc}
                onChange={(e) => setLambdaNaAc(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Λ°(NaCl)</span>
              <input
                type="number"
                value={lambdaNaCl}
                onChange={(e) => setLambdaNaCl(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Measured Λ_m</span>
              <input
                type="number"
                step="0.5"
                value={measuredLambdaM}
                onChange={(e) => setMeasuredLambdaM(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Conc C (M)</span>
              <input
                type="number"
                step="0.005"
                value={concWeak}
                onChange={(e) => setConcWeak(Math.max(0.0001, parseFloat(e.target.value) || 0.0001))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs">
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block font-mono">Λ°(HA)</span>
              <span className="text-sm font-bold font-mono text-amber-300">
                {lambda0WeakIndirect.toFixed(1)} S cm² mol⁻¹
              </span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block font-mono">Degree α = Λ_m/Λ°</span>
              <span className="text-sm font-bold font-mono text-cyan-300">
                {ostwald.alpha.toFixed(4)} ({(ostwald.alpha * 100).toFixed(2)}%)
              </span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block font-mono">K_a = Cα²/(1−α)</span>
              <span className="text-sm font-bold font-mono text-emerald-300">
                {ostwald.Ka.toExponential(3)}
              </span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block font-mono">Solution pH</span>
              <span className="text-sm font-bold font-mono text-white">
                {ostwald.pH_weak_acid_approx.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Worked Example #3 (3 of 4 max in Chapter 11) */}
      <SolvedExampleCard
        title="Worked Example 3: Limiting Molar Conductivity and Dissociation Constant of Acetic Acid"
        principle="Kohlrausch’s Law + Ostwald Dilution Law"
        problem="Given Λ_m°(HCl) = 426, Λ_m°(CH₃COONa) = 91, and Λ_m°(NaCl) = 126 S cm² mol⁻¹ at 298 K. If a 0.010 M acetic acid solution shows Λ_m = 19.55 S cm² mol⁻¹, calculate Λ_m°(CH₃COOH), degree of dissociation α, and K_a."
        steps={[
          {
            label: 'Cancel Strong Counter-Ions via Kohlrausch’s Law',
            content: String.raw`\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{HCl}) + \Lambda_m^\circ(\text{CH}_3\text{COONa}) - \Lambda_m^\circ(\text{NaCl}) = 426 + 91 - 126 = 391\ \text{S cm}^2\text{ mol}^{-1}`,
          },
          {
            label: 'Degree of Dissociation α',
            content: String.raw`\alpha = \frac{\Lambda_m}{\Lambda_m^\circ} = \frac{19.55}{391} = 0.050\ (5.0\%)`,
          },
          {
            label: 'Acid Dissociation Constant K_a',
            content: String.raw`K_a = \frac{C\alpha^2}{1 - \alpha} = \frac{0.010 \times (0.050)^2}{1 - 0.050} = \frac{2.50 \times 10^{-5}}{0.95} = 2.63 \times 10^{-5}`,
          },
        ]}
        answer="Λ_m° = 391 S cm² mol⁻¹, α = 0.050 (5.0%), K_a = 2.63 × 10⁻⁵"
        insight="H⁺ + Cl⁻ + CH₃COO⁻ + Na⁺ − Na⁺ − Cl⁻ algebraically isolates H⁺ + CH₃COO⁻ cleanly using only strong electrolytes whose Λ_m° can be extrapolated accurately."
      />
    </div>
  );
};
