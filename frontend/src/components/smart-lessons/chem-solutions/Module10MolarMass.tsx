import React, { useState } from 'react';
import { Sliders, Scale, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeMolarMassFromFreezingDepression } from './chemSolutionsEngine';

export const Module10MolarMass: React.FC = () => {
  const [wSoluteG, setWSoluteG] = useState<number>(1.8);
  const [wSolventG, setWSolventG] = useState<number>(100);
  const [deltaTf, setDeltaTf] = useState<number>(0.186);

  const m2 = computeMolarMassFromFreezingDepression({
    w2_g: wSoluteG,
    w1_g: wSolventG,
    Kf: 1.86,
    deltaTf_K: deltaTf,
    i: 1,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Scale className="w-4 h-4" />
          10.1 Unified Molar Mass Inversion Across All Four Colligative Methods
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-amber-300">1. Vapour Pressure (Exact vs Dilute)</div>
            <BlockMath math={String.raw`M_2 = \frac{w_2 M_1 (1 - r)}{w_1 r} \approx \frac{w_2 M_1 p_1^\circ}{w_1 \Delta p}`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-cyan-300">2. Ebullioscopy (<InlineMath math="\Delta T_b" />)</div>
            <BlockMath math={String.raw`M_2 = \frac{1000\,K_b w_2}{\Delta T_b w_1}`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-emerald-300">3. Cryoscopy (<InlineMath math="\Delta T_f" />)</div>
            <BlockMath math={String.raw`M_2 = \frac{1000\,K_f w_2}{\Delta T_f w_1}`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-violet-300">4. Osmometry (Best for Polymers/Proteins)</div>
            <BlockMath math={String.raw`M_2 = \frac{w_2 R T}{\pi V}`} />
          </div>
        </div>
      </section>

      {/* Lab 10: Colligative Properties Molar Mass Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 10 · Colligative Properties Molar Mass Calculator
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Invert Experimental Cryoscopy (<InlineMath math="K_f = 1.86" />) Directly to Solute Molar Mass <InlineMath math="M_2" />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1"><span>Solute w₂ (g)</span><span className="font-mono text-amber-300 font-bold">{wSoluteG.toFixed(2)} g</span></div>
            <input type="range" min={0.5} max={10.0} step={0.1} value={wSoluteG} onChange={(e) => setWSoluteG(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Water w₁ (g)</span><span className="font-mono text-cyan-300 font-bold">{wSolventG} g</span></div>
            <input type="range" min={50} max={250} step={25} value={wSolventG} onChange={(e) => setWSolventG(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Observed ΔT_f (K)</span><span className="font-mono text-emerald-300 font-bold">{deltaTf.toFixed(3)} K</span></div>
            <input type="range" min={0.05} max={1.0} step={0.02} value={deltaTf} onChange={(e) => setDeltaTf(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono text-xs flex flex-wrap justify-between gap-2 items-center">
          <span>Calculated Apparent Molar Mass:</span>
          <strong className="text-xl font-extrabold text-amber-300">M₂ = {m2.toFixed(1)} g/mol</strong>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Cryoscopic Molar Mass Determination"
        principle="Invert ΔTf = 1000 Kf w2 / (M2 w1) for a nonelectrolyte in water."
        problem={String.raw`Dissolving $1.80\text{ g}$ of a nonvolatile nonelectrolyte in $100\text{ g}$ of water ($K_f = 1.86\text{ K kg mol}^{-1}$) depresses the freezing point by $\Delta T_f = 0.186\text{ K}$. Find $M_2$.`}
        steps={[
          {
            label: 'Substitute mass and cryoscopic data',
            content: String.raw`$$M_2 = \frac{1000 \times 1.86 \times 1.80}{0.186 \times 100} = 180\text{ g mol}^{-1}$$`,
          },
        ]}
        answer={String.raw`$M_2 = 180\text{ g mol}^{-1}$ (consistent with glucose/monosaccharides).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Zero Signal Invalidates Division:</strong> Never plug{' '}
          <InlineMath math="\Delta T_f = 0" />, <InlineMath math="\Delta T_b = 0" />, or <InlineMath math="\pi = 0" />{' '}
          into inverse molar-mass formulas—and remember osmotic pressure outperforms ebullioscopy/cryoscopy for
          high-<InlineMath math="M" /> biomolecules.
        </p>
      </div>
    </div>
  );
};
