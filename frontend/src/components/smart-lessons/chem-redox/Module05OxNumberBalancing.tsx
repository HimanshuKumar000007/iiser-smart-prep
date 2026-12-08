import React, { useState } from 'react';
import { Sliders, Scale, AlertTriangle, RotateCcw } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { verifyAtomAndChargeConservation } from './chemRedoxEngine';

export const Module05OxNumberBalancing: React.FC = () => {
  const [cFe2O3, setCFe2O3] = useState<number>(1);
  const [cCO, setCCO] = useState<number>(1);
  const [cFe, setCFe] = useState<number>(1);
  const [cCO2, setCCO2] = useState<number>(1);

  const check = verifyAtomAndChargeConservation(
    [
      { atoms: { Fe: 2, O: 3 }, charge: 0, coeff: cFe2O3 },
      { atoms: { C: 1, O: 1 }, charge: 0, coeff: cCO },
    ],
    [
      { atoms: { Fe: 1 }, charge: 0, coeff: cFe },
      { atoms: { C: 1, O: 2 }, charge: 0, coeff: cCO2 },
    ]
  );

  // Formal electron equivalents: each Fe2O3 gains 2*3 = 6 e-; each CO loses 2 e-
  const eGained = 6 * cFe2O3;
  const eLost = 2 * cCO;
  const fullyBalanced = check.atomConserved && check.chargeConserved && eGained === eLost;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Scale className="w-4 h-4" />
          5.1 Principles of Oxidation-Number Balancing &amp; Electron Conservation
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          The oxidation-number method balances redox equations in molecular or ionic form by multiplying total
          per-atom oxidation-number change by the <strong className="text-white">number of affected atoms</strong>{' '}
          <InlineMath math="N" /> in each formula unit (<InlineMath math="n_e = N|\Delta x|" />) and scaling
          reagents until total increase equals total decrease:
        </p>
        <BlockMath math={String.raw`\sum n_{e,\text{lost}} = \sum \text{oxidation-number increases} = \sum \text{oxidation-number decreases} = \sum n_{e,\text{gained}}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Once electron equivalents are matched, balance remaining non-H/O elements, then balance oxygen,
          hydrogen, and net charge (adding <InlineMath math="\text{H}_2\text{O}, \text{H}^+" />, or{' '}
          <InlineMath math="\text{OH}^-" /> as required for ionic aqueous media). When converting molecular
          reactions like <InlineMath math="\text{Zn} + \text{CuSO}_4 \to \text{ZnSO}_4 + \text{Cu}" /> to net
          ionic equations, omit chemically unchanged <strong className="text-white">spectator ions</strong>{' '}
          (<InlineMath math="\text{SO}_4^{2-}" />).
        </p>
      </section>

      {/* Lab 05: Interactive Oxidation Number Balancing Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 05 · Oxidation Number Balancing Studio
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Equalize Formal Electron Transfers &amp; Atom Counts Live
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setCFe2O3(1);
                setCCO(1);
                setCFe(1);
                setCCO2(1);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset (1:1)
            </button>
            <button
              type="button"
              onClick={() => {
                setCFe2O3(1);
                setCCO(3);
                setCFe(2);
                setCCO2(3);
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold cursor-pointer"
            >
              Show Balanced
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
          <div className="text-base sm:text-lg font-mono font-bold text-white text-center py-2 rounded-lg bg-white/[0.03] border border-white/10">
            {cFe2O3} Fe₂O₃ + {cCO} CO → {cFe} Fe + {cCO2} CO₂
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                ['Fe₂O₃', cFe2O3, setCFe2O3],
                ['CO', cCO, setCCO],
                ['Fe', cFe, setCFe],
                ['CO₂', cCO2, setCCO2],
              ] as [string, number, React.Dispatch<React.SetStateAction<number>>][]
            ).map(([lbl, val, setter]) => (
              <div key={lbl}>
                <div className="flex justify-between mb-1 font-mono">
                  <span>{lbl} coeff</span>
                  <span className="text-amber-300 font-bold">{val}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={val}
                  onChange={(e) => setter(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <table className="w-full text-left font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-1 pr-3">Element</th>
                  <th className="py-1 pr-3">Reactants</th>
                  <th className="py-1 pr-3">Products</th>
                  <th className="py-1">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(['Fe', 'C', 'O'] as const).map((el) => {
                  const l = check.reactantAtoms[el] ?? 0;
                  const r = check.productAtoms[el] ?? 0;
                  return (
                    <tr key={el}>
                      <td className="py-1 pr-3 font-bold text-white">{el}</td>
                      <td className="py-1 pr-3">{l}</td>
                      <td className="py-1 pr-3">{r}</td>
                      <td className={l === r ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                        {l === r ? 'Balanced' : 'Mismatch'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="space-y-2 font-mono">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex justify-between">
                <span>Formal e⁻ gained (Fe: +3→0, ×2/unit):</span>
                <strong className="text-white">{eGained} e⁻</strong>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 flex justify-between">
                <span>Formal e⁻ lost (C: +2→+4, ×1/unit):</span>
                <strong className="text-white">{eLost} e⁻</strong>
              </div>
              <div
                className={`p-2.5 rounded-lg border font-bold text-center ${
                  fullyBalanced
                    ? 'bg-emerald-500/15 border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/25 text-rose-200'
                }`}
              >
                {fullyBalanced
                  ? 'Verified: Atoms, Charge & 6 e⁻ Transfer Conserved!'
                  : 'Adjust coefficients until atoms and e⁻ lost = e⁻ gained match!'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Oxidation Number Method (Fe₂O₃ + CO → Fe + CO₂)"
        principle="Multiply Δx by the number of affected atoms in each formula unit before equalizing."
        problem={String.raw`Balance $\text{Fe}_2\text{O}_3 + \text{CO} \to \text{Fe} + \text{CO}_2$ using the oxidation number method.`}
        steps={[
          {
            label: 'Track oxidation-number changes per formula unit',
            content: String.raw`$\text{Fe}$ goes $+3 \to 0$ ($\Delta = -3$ per Fe, so $2 \times 3 = 6e^-$ gained per $\text{Fe}_2\text{O}_3$). $\text{C}$ goes $+2 \to +4$ ($2e^-$ lost per $\text{CO}$).`,
          },
          {
            label: 'Scale CO by 3 to match 6 e⁻ equivalents, then balance Fe and CO₂',
            content: String.raw`$$\text{Fe}_2\text{O}_3 + 3\,\text{CO} \longrightarrow 2\,\text{Fe} + 3\,\text{CO}_2$$`,
          },
        ]}
        answer={String.raw`Balanced equation: $\text{Fe}_2\text{O}_3 + 3\,\text{CO} \to 2\,\text{Fe} + 3\,\text{CO}_2$ ($2\text{ Fe},\ 3\text{ C},\ 6\text{ O}$ conserved; $6e^-$ total transfer).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Count All Affected Atoms Inside Subscripts:</strong>{' '}
          In <InlineMath math="\text{Fe}_2\text{O}_3" /> or <InlineMath math="\text{Cr}_2\text{O}_7^{2-}" />,
          there are <em>two</em> metal centres per formula unit! Skipping that factor of 2 halves your total
          electron transfer count and breaks the entire equation.
        </p>
      </div>
    </div>
  );
};
