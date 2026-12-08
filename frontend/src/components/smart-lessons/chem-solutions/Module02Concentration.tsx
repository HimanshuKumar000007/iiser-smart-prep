import React, { useState } from 'react';
import { Sliders, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { convertFromMassPercent } from './chemSolutionsEngine';

export const Module02Concentration: React.FC = () => {
  const [massPct, setMassPct] = useState<number>(18);
  const [density, setDensity] = useState<number>(1.1);
  const [mSolute, setMSolute] = useState<number>(180);
  const [mSolvent, setMSolvent] = useState<number>(18);

  const conv = convertFromMassPercent({
    massPct,
    density_g_mL: density,
    M_solute_g_mol: mSolute,
    M_solvent_g_mol: mSolvent,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Calculator className="w-4 h-4" />
          2.1 Concentration Definitions, Temperature Dependence &amp; Exact Conversions
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Mass-Only Units (Temperature Independent)</div>
            <BlockMath math={String.raw`\%w/w = \frac{w_2}{w_1+w_2}\times 100,\qquad x_2 = \frac{n_2}{n_1+n_2}`} />
            <BlockMath math={String.raw`m = \frac{1000\,w_2}{M_2 w_1},\qquad \text{ppm} = \frac{w_2}{w_1+w_2}\times 10^6`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Volume-Based Units (Temperature Dependent)</div>
            <BlockMath math={String.raw`C = \frac{1000\,w_2}{M_2 V_{\text{sol}}(\text{mL})},\qquad \%w/v = \frac{w_2(\text{g})}{V_{\text{sol}}(\text{mL})}\times 100`} />
            <BlockMath math={String.raw`m = \frac{1000\,C}{1000\,d - C M_2},\qquad x_2 = \frac{m M_1}{1000 + m M_1}`} />
          </div>
        </div>
        <p className="text-xs text-slate-300">
          From <InlineMath math="100\text{ g}" /> solution (<InlineMath math="p\%\,w/w" /> and density{' '}
          <InlineMath math="d\text{ g mL}^{-1}" />): <InlineMath math="m = 1000p / [M_2(100-p)]" /> and{' '}
          <InlineMath math="C = 10dp / M_2" />. For dilution without reaction: <InlineMath math="C_1 V_1 = C_2 V_2" />.
        </p>
      </section>

      {/* Lab 02: Universal Concentration Converter */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 02 · Universal Concentration Converter
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Interconvert % w/w, Molarity (C), Molality (m), Mole Fraction (x₂) &amp; ppm with Density
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1"><span>% w/w (p)</span><span className="font-mono text-amber-300 font-bold">{massPct}%</span></div>
            <input type="range" min={1} max={50} step={1} value={massPct} onChange={(e) => setMassPct(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Density d (g/mL)</span><span className="font-mono text-cyan-300 font-bold">{density.toFixed(2)}</span></div>
            <input type="range" min={0.75} max={1.6} step={0.05} value={density} onChange={(e) => setDensity(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Solute M₂ (g/mol)</span><span className="font-mono text-emerald-300 font-bold">{mSolute}</span></div>
            <input type="range" min={30} max={342} step={6} value={mSolute} onChange={(e) => setMSolute(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Solvent M₁ (g/mol)</span><span className="font-mono text-slate-200 font-bold">{mSolvent}</span></div>
            <input type="range" min={18} max={100} step={2} value={mSolvent} onChange={(e) => setMSolvent(parseInt(e.target.value, 10))} className="w-full accent-slate-300 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Molality m</div>
            <div className="text-lg font-extrabold text-amber-300 mt-0.5">{conv.molality.toFixed(3)} mol/kg</div>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Molarity C</div>
            <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{conv.molarity.toFixed(3)} mol/L</div>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Mole Fraction x₂</div>
            <div className="text-lg font-extrabold text-emerald-300 mt-0.5">{conv.xSolute.toFixed(5)}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Mass ppm</div>
            <div className="text-sm font-extrabold text-white mt-1">{conv.ppm.toExponential(2)} ppm</div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Integrated Concentration Conversion (18% w/w Glucose)"
        principle="Use a 100 g solution basis to extract molality, molarity, and mole fraction simultaneously."
        problem={String.raw`An aqueous glucose ($M_2 = 180\text{ g mol}^{-1}$) solution is $18\%\ w/w$ with density $d = 1.10\text{ g mL}^{-1}$ ($M_1 = 18\text{ g mol}^{-1}$). Find $m$, $C$, and $x_2$.`}
        steps={[
          {
            label: '100 g basis: w₂ = 18 g (0.10 mol), w₁ = 82 g = 0.082 kg',
            content: String.raw`$$m = \frac{0.10}{0.082} = 1.220\text{ mol kg}^{-1}, \qquad V = \frac{100}{1.10} = 90.91\text{ mL} \implies C = \frac{0.10}{0.09091} = 1.10\text{ M}$$`,
          },
          {
            label: 'Compute mole fraction x₂',
            content: String.raw`$$x_2 = \frac{0.10}{0.10 + 82/18} = \frac{0.10}{4.6556} = 0.02148$$`,
          },
        ]}
        answer={String.raw`$m \approx 1.220\text{ mol kg}^{-1}$, $C = 1.10\text{ mol L}^{-1}$, and $x_2 \approx 0.02148$.`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Aqueous Molarity (<InlineMath math="1\text{ M}" />) vs Molality (<InlineMath math="1\text{ m}" />):</strong>{' '}
          For dilute aqueous solutions (<InlineMath math="d \approx 1.0\text{ g mL}^{-1}" />),{' '}
          <InlineMath math="1\text{ L}" /> of a <InlineMath math="1\text{ M}" /> solution contains{' '}
          <InlineMath math="1\text{ mol}" /> solute inside <em>less than</em> <InlineMath math="1\text{ kg}" />{' '}
          water, so a <InlineMath math="1\text{ M}" /> aqueous solution is more concentrated than a{' '}
          <InlineMath math="1\text{ m}" /> solution!
        </p>
      </div>
    </div>
  );
};
