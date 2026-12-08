import React, { useState } from 'react';
import { Sliders, Hash, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { assignOxidationNumber, parseRedoxFormula } from './chemRedoxEngine';

const OX_PRESETS: { label: string; formula: string; charge: number; target: string }[] = [
  { label: 'Cr₂O₇²⁻ (Cr)', formula: 'Cr2O7', charge: -2, target: 'Cr' },
  { label: 'MnO₄⁻ (Mn)', formula: 'MnO4', charge: -1, target: 'Mn' },
  { label: 'H₂O₂ (O)', formula: 'H2O2', charge: 0, target: 'O' },
  { label: 'KO₂ (O)', formula: 'KO2', charge: 0, target: 'O' },
  { label: 'OF₂ (O)', formula: 'OF2', charge: 0, target: 'O' },
  { label: 'NaH (H)', formula: 'NaH', charge: 0, target: 'H' },
  { label: 'Fe₃O₄ (Fe)', formula: 'Fe3O4', charge: 0, target: 'Fe' },
  { label: 'S₂O₃²⁻ (S)', formula: 'S2O3', charge: -2, target: 'S' },
  { label: 'NH₄NO₃ (N)', formula: 'NH4NO3', charge: 0, target: 'N' },
  { label: 'O₃⁻ (O)', formula: 'O3', charge: -1, target: 'O' },
  { label: 'ClO₄⁻ (Cl)', formula: 'ClO4', charge: -1, target: 'Cl' },
];

export const Module03OxidationNumber: React.FC = () => {
  const [formula, setFormula] = useState<string>('Cr2O7');
  const [charge, setCharge] = useState<number>(-2);
  const [target, setTarget] = useState<string>('Cr');

  const parsed = parseRedoxFormula(formula);
  const availableElements = parsed.valid ? Object.keys(parsed.counts) : [];
  const effectiveTarget = availableElements.includes(target) ? target : availableElements[0] ?? target;
  const res = assignOxidationNumber(formula, effectiveTarget, charge);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Hash className="w-4 h-4" />
          3.1 Formal Charge-Balance Equation (<InlineMath math="\sum n_i x_i = Q" />), Rules &amp; Exceptions
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Oxidation number assigns shared electrons completely to the more electronegative partner (splitting
          homonuclear bonds equally). For any neutral molecule (<InlineMath math="Q = 0" />) or polyatomic ion
          (<InlineMath math="Q = \text{charge}" />):
        </p>
        <BlockMath math={String.raw`\sum_i n_i x_i = Q \qquad (\text{increase} \implies \text{oxidation},\quad \text{decrease} \implies \text{reduction})`} />

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10.5px]">
                <th className="py-1.5 pr-3">Element / Class</th>
                <th className="py-1.5 pr-3">Standard Value</th>
                <th className="py-1.5">Critical Exceptions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              <tr>
                <td className="py-1.5 pr-3 font-semibold text-white">Free Element</td>
                <td className="py-1.5 pr-3 font-mono text-amber-300">0</td>
                <td className="py-1.5">Includes <InlineMath math="\text{O}_2, \text{O}_3, \text{P}_4, \text{S}_8, \text{Na}, \text{Fe}" /></td>
              </tr>
              <tr>
                <td className="py-1.5 pr-3 font-semibold text-white">Fluorine (<InlineMath math="\text{F}" />)</td>
                <td className="py-1.5 pr-3 font-mono text-cyan-300">−1</td>
                <td className="py-1.5">Always −1 in ALL compounds (0 in <InlineMath math="\text{F}_2" />)</td>
              </tr>
              <tr>
                <td className="py-1.5 pr-3 font-semibold text-white">Hydrogen (<InlineMath math="\text{H}" />)</td>
                <td className="py-1.5 pr-3 font-mono text-emerald-300">+1</td>
                <td className="py-1.5"><strong className="text-rose-300">−1</strong> in metal hydrides (<InlineMath math="\text{NaH}, \text{CaH}_2, \text{LiAlH}_4" />)</td>
              </tr>
              <tr>
                <td className="py-1.5 pr-3 font-semibold text-white">Oxygen (<InlineMath math="\text{O}" />)</td>
                <td className="py-1.5 pr-3 font-mono text-amber-300">−2</td>
                <td className="py-1.5">
                  Peroxides (<InlineMath math="-1" />: <InlineMath math="\text{H}_2\text{O}_2, \text{Na}_2\text{O}_2" />), Superoxides (<InlineMath math="-1/2" />: <InlineMath math="\text{KO}_2" />), Ozonide (<InlineMath math="-1/3" />), <InlineMath math="\text{OF}_2 (+2)" />, <InlineMath math="\text{O}_2\text{F}_2 (+1)" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Lab 03: Oxidation Number Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 03 · Oxidation Number and Exception Calculator
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Compute Site, Exception &amp; Mixed-Valence Average Oxidation Numbers (<InlineMath math="\sum n_i x_i = Q" />)
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {OX_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setFormula(p.formula);
                setCharge(p.charge);
                setTarget(p.target);
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                formula === p.formula && charge === p.charge && effectiveTarget === p.target
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="space-y-1">
            <span className="text-slate-300 font-semibold block">Chemical Formula</span>
            <input
              type="text"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#060916] border border-white/15 font-mono text-white"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slate-300 font-semibold block">Overall Species Charge Q</span>
            <input
              type="number"
              value={charge}
              onChange={(e) => setCharge(parseInt(e.target.value || '0', 10))}
              className="w-full px-3 py-2 rounded-xl bg-[#060916] border border-white/15 font-mono text-white"
            />
          </label>
          <div className="space-y-1">
            <span className="text-slate-300 font-semibold block">Target Element</span>
            <div className="flex flex-wrap gap-1">
              {availableElements.map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setTarget(el)}
                  className={`px-3 py-2 rounded-xl font-mono font-bold border cursor-pointer ${
                    effectiveTarget === el
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-[#060916] border-white/15 text-slate-300'
                  }`}
                >
                  {el}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono text-xs space-y-2">
          <div className="flex flex-wrap justify-between gap-2 items-center">
            <span className="text-slate-300">
              Status: <strong className="uppercase text-cyan-300">{res.status}</strong> · Charge Q = {charge}
            </span>
            <span className="text-lg font-extrabold text-amber-300">
              x({res.targetElement}) = {res.oxidationDisplay}
            </span>
          </div>
          {res.equationSteps.map((st, idx) => (
            <div key={idx} className="text-white bg-white/[0.03] px-3 py-1.5 rounded-lg">
              {st}
            </div>
          ))}
          <div className="text-emerald-300">{res.ruleOrExceptionNote}</div>
          {res.siteDetails && (
            <div className="text-[11px] text-amber-200 space-y-0.5 pt-1 border-t border-white/10">
              {res.siteDetails.map((d, i) => (
                <div key={i}>• {d}</div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Chromium Oxidation Number in Dichromate (Cr₂O₇²⁻)"
        principle="Sum of oxidation numbers in a polyatomic ion equals its net ionic charge."
        problem={String.raw`Determine the oxidation number of chromium in $\text{Cr}_2\text{O}_7^{2-}$, and distinguish formal oxidation state from ionic charge.`}
        steps={[
          {
            label: 'Assign oxygen (−2, ordinary oxo-anion) and apply charge balance',
            content: String.raw`$$2x + 7(-2) = -2 \implies 2x - 14 = -2$$`,
          },
          {
            label: 'Solve for x',
            content: String.raw`$$2x = +12 \implies x = +6$$`,
          },
        ]}
        answer={String.raw`Formal oxidation number of $\text{Cr}$ in $\text{Cr}_2\text{O}_7^{2-}$ is $+6$ (a covalent oxo-anion electron-bookkeeping number, not free $\text{Cr}^{6+}$ ions).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Fractional Average ≠ Site Oxidation State:</strong>{' '}
          <InlineMath math="\text{Fe}_3\text{O}_4" /> gives <InlineMath math="+8/3" /> only as an average over
          one <InlineMath math="\text{Fe}^{2+}" /> and two <InlineMath math="\text{Fe}^{3+}" /> sites; in{' '}
          <InlineMath math="\text{S}_2\text{O}_3^{2-}" />, central <InlineMath math="\text{S}" /> is{' '}
          <InlineMath math="+5" /> and terminal <InlineMath math="\text{S}" /> is <InlineMath math="-1" />!
        </p>
      </div>
    </div>
  );
};
