import React, { useState } from 'react';
import { Sliders, GitMerge, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  combineHessSteps,
  ThermochemicalStep,
  Fraction,
  makeFraction,
  formatFraction,
} from './chemThermoEngine';

interface HessPreset {
  id: string;
  label: string;
  targetDescription: string;
  steps: ThermochemicalStep[];
  defaultMultipliers: Fraction[];
  note: string;
}

const HESS_PRESETS: HessPreset[] = [
  {
    id: 'co_formation',
    label: 'CO(g) Partial Oxidation',
    targetDescription: 'Target: C(graphite) + 1/2 O₂(g) → CO(g)',
    steps: [
      {
        id: 's1',
        label: 'Step 1: C(graphite) + O₂(g) → CO₂(g)',
        reactants: [
          { formula: 'C_graphite', state: 's', coeff: 1 },
          { formula: 'O2', state: 'g', coeff: 1 },
        ],
        products: [{ formula: 'CO2', state: 'g', coeff: 1 }],
        deltaH_kJ: -393.5,
      },
      {
        id: 's2',
        label: 'Step 2: CO(g) + 1/2 O₂(g) → CO₂(g)',
        reactants: [
          { formula: 'CO', state: 'g', coeff: 1 },
          { formula: 'O2', state: 'g', coeff: { num: 1, den: 2 } },
        ],
        products: [{ formula: 'CO2', state: 'g', coeff: 1 }],
        deltaH_kJ: -283.0,
      },
    ],
    defaultMultipliers: [makeFraction(1, 1), makeFraction(-1, 1)],
    note: 'Subtracting Step 2 from Step 1 (× +1, × −1) cancels CO₂(g) and leaves Δ_f H°(CO) = −110.5 kJ/mol.',
  },
  {
    id: 'graphite_diamond',
    label: 'Graphite → Diamond',
    targetDescription: 'Target: C(graphite) → C(diamond)',
    steps: [
      {
        id: 'd1',
        label: 'Step 1: C_graphite(s) + O₂(g) → CO₂(g)',
        reactants: [
          { formula: 'C_graphite', state: 's', coeff: 1 },
          { formula: 'O2', state: 'g', coeff: 1 },
        ],
        products: [{ formula: 'CO2', state: 'g', coeff: 1 }],
        deltaH_kJ: -393.5,
      },
      {
        id: 'd2',
        label: 'Step 2: C_diamond(s) + O₂(g) → CO₂(g)',
        reactants: [
          { formula: 'C_diamond', state: 's', coeff: 1 },
          { formula: 'O2', state: 'g', coeff: 1 },
        ],
        products: [{ formula: 'CO2', state: 'g', coeff: 1 }],
        deltaH_kJ: -395.4,
      },
    ],
    defaultMultipliers: [makeFraction(1, 1), makeFraction(-1, 1)],
    note: 'Extremely slow transition measured indirectly by combusting both allotropes: ΔH = +1.9 kJ/mol.',
  },
  {
    id: 'phase_trap',
    label: 'Phase-State Mismatch Demo',
    targetDescription: 'Watch H₂O(l) vs H₂O(g) fail to cancel unless vaporization is included!',
    steps: [
      {
        id: 'p1',
        label: 'Step 1: H₂(g) + 1/2 O₂(g) → H₂O(l)',
        reactants: [
          { formula: 'H2', state: 'g', coeff: 1 },
          { formula: 'O2', state: 'g', coeff: { num: 1, den: 2 } },
        ],
        products: [{ formula: 'H2O', state: 'l', coeff: 1 }],
        deltaH_kJ: -285.8,
      },
      {
        id: 'p2',
        label: 'Step 2: H₂O(l) → H₂O(g)',
        reactants: [{ formula: 'H2O', state: 'l', coeff: 1 }],
        products: [{ formula: 'H2O', state: 'g', coeff: 1 }],
        deltaH_kJ: 44.0,
      },
    ],
    defaultMultipliers: [makeFraction(1, 1), makeFraction(0, 1)],
    note: 'Set Step 2 multiplier to +1 to bridge H₂O(l) → H₂O(g) and obtain −241.8 kJ/mol for H₂O(g).',
  },
];

const MULT_CHOICES: { label: string; frac: Fraction }[] = [
  { label: '−2', frac: makeFraction(-2, 1) },
  { label: '−1', frac: makeFraction(-1, 1) },
  { label: '−½', frac: makeFraction(-1, 2) },
  { label: '0', frac: makeFraction(0, 1) },
  { label: '+½', frac: makeFraction(1, 2) },
  { label: '+1', frac: makeFraction(1, 1) },
  { label: '+2', frac: makeFraction(2, 1) },
];

export const Module07HessLaw: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('co_formation');
  const preset = HESS_PRESETS.find((p) => p.id === presetId) ?? HESS_PRESETS[0];
  const [mults, setMults] = useState<Fraction[]>(preset.defaultMultipliers);

  const selectPreset = (id: string) => {
    const next = HESS_PRESETS.find((p) => p.id === id) ?? HESS_PRESETS[0];
    setPresetId(id);
    setMults(next.defaultMultipliers);
  };

  const combined = combineHessSteps(preset.steps, mults);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <GitMerge className="w-4 h-4" />
          7.1 Hess’s Law of Constant Heat Summation
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Because <strong className="text-white">enthalpy (<InlineMath math="H" />) is a state function</strong>,
          the total enthalpy change of a chemical transformation depends{' '}
          <strong className="text-cyan-300">only on the initial reactants and final products</strong> (and their
          exact physical states), completely independent of whether the reaction proceeds in one step or a
          multi-step thermochemical cycle:
        </p>
        <BlockMath math={String.raw`\Delta_r H_{\text{net}} = \sum_{i} c_i\,\Delta_r H_i \qquad \text{(with exact physical-state matching)}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Hess’s Law is indispensable when a reaction cannot be run cleanly in a calorimeter—such as forming pure{' '}
          <InlineMath math="\text{CO}(g)" /> without over-oxidizing to <InlineMath math="\text{CO}_2(g)" />,
          converting graphite to diamond, or measuring gaseous ion lattice enthalpies.
        </p>
      </section>

      {/* Lab 07: Hess's Law Energy Cycle Builder */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 07 · Hess’s Law Energy Cycle Builder
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Algebraic Cycle Combiner with Exact Rational Stoichiometry &amp; State Checks
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HESS_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  presetId === p.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-3.5 py-2">
          {preset.targetDescription}
        </div>

        <div className="space-y-3">
          {preset.steps.map((step, sIdx) => {
            const cur = mults[sIdx] ?? makeFraction(1, 1);
            return (
              <div
                key={step.id}
                className="rounded-xl border border-white/10 bg-[#060916] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs sm:text-sm font-mono font-bold text-white">
                    {step.label}
                  </div>
                  <div className="text-[11px] font-mono text-amber-300">
                    Base ΔH° = {step.deltaH_kJ >= 0 ? '+' : ''}
                    {step.deltaH_kJ.toFixed(1)} kJ · Contribution:{' '}
                    <strong className="text-white">
                      {((cur.num / cur.den) * step.deltaH_kJ).toFixed(1)} kJ
                    </strong>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {MULT_CHOICES.map((mc) => {
                    const isSel = cur.num === mc.frac.num && cur.den === mc.frac.den;
                    return (
                      <button
                        key={mc.label}
                        type="button"
                        onClick={() =>
                          setMults((prev) => prev.map((m, i) => (i === sIdx ? mc.frac : m)))
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                          isSel
                            ? 'bg-amber-500 text-black border-amber-400'
                            : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        ×{mc.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Net Combined Equation & Cancelled Terms */}
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Net Summed Equation
            </div>
            <div className="text-base font-mono font-extrabold text-white">
              Δ_net H° = {combined.totalDeltaH_kJ >= 0 ? '+' : ''}
              {combined.totalDeltaH_kJ.toFixed(1)} kJ
            </div>
          </div>

          <div className="text-sm sm:text-base font-mono font-bold text-white bg-[#060916] rounded-lg px-3.5 py-2.5 border border-white/10">
            {combined.netEquationText}
          </div>

          {combined.cancelledTerms.length > 0 && (
            <div className="text-xs font-mono text-cyan-300">
              Cancelled state-matched intermediates:{' '}
              {combined.cancelledTerms.map((t) => `${t.formula}(${t.state})`).join(', ')}
            </div>
          )}

          {combined.stateMismatchWarnings.map((w, idx) => (
            <div
              key={idx}
              className="text-xs text-rose-200 bg-rose-500/15 border border-rose-500/30 rounded-lg p-2.5 font-mono"
            >
              State Guard: {w}
            </div>
          ))}

          <p className="text-[11.5px] text-slate-300">{preset.note}</p>
        </div>
      </section>

      {/* Representative Worked Example #2 */}
      <SolvedExampleCard
        title="Worked Example · Enthalpy of Formation of CO(g) via Hess’s Law"
        principle="Combine combustion equations algebraically while preserving physical states."
        problem={String.raw`Given $\text{C(graphite)} + \text{O}_2(g) \to \text{CO}_2(g)$ ($\Delta H_1^\circ = -393.5\text{ kJ mol}^{-1}$) and $\text{CO}(g) + \frac{1}{2}\text{O}_2(g) \to \text{CO}_2(g)$ ($\Delta H_2^\circ = -283.0\text{ kJ mol}^{-1}$), compute $\Delta_f H^\circ[\text{CO}(g)]$.`}
        steps={[
          {
            label: 'Write the target equation',
            content: String.raw`$$\text{C(graphite)} + \frac{1}{2}\text{O}_2(g) \to \text{CO}(g)$$`,
          },
          {
            label: 'Keep Step 1 and reverse Step 2 (multiplying by −1)',
            content: String.raw`$$\text{CO}_2(g) \to \text{CO}(g) + \frac{1}{2}\text{O}_2(g), \qquad -\Delta H_2^\circ = +283.0\text{ kJ mol}^{-1}$$`,
          },
          {
            label: 'Add the two equations and cancel CO₂(g) and ½ O₂(g)',
            content: String.raw`$$\Delta_f H^\circ[\text{CO}(g)] = -393.5 + 283.0 = -110.5\text{ kJ mol}^{-1}$$`,
          },
        ]}
        answer={String.raw`$\Delta_f H^\circ[\text{CO}(g)] = -110.5\text{ kJ mol}^{-1}$ (exact match with Lab 07 default)`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Phase-Blind Cancellation:</strong> Never cancel{' '}
          <InlineMath math={String.raw`\text{H}_2\text{O}(l)`} /> against{' '}
          <InlineMath math={String.raw`\text{H}_2\text{O}(g)`} /> or{' '}
          <InlineMath math={String.raw`\text{C(graphite)}`} /> against{' '}
          <InlineMath math={String.raw`\text{C}(g)`} /> unless an explicit phase-transition or atomization step
          connects them! Notice also exact rational coefficients like{' '}
          <InlineMath math={formatFraction(makeFraction(1, 2))} /> are retained throughout the combiner.
        </p>
      </div>
    </div>
  );
};
