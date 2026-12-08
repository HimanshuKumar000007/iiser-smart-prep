import React, { useState } from 'react';
import { Sliders, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computePureWaterMolarSolubility } from './chemEqEngine';

interface SaltStoichPreset {
  id: string;
  label: string;
  m: number;
  n: number;
  formulaExpr: string;
  defaultLogKsp: number;
  molarMass: number;
}

const SALT_TYPES: SaltStoichPreset[] = [
  { id: 'AB', label: 'AB (AgCl-type)', m: 1, n: 1, formulaExpr: 's²', defaultLogKsp: -10, molarMass: 143.3 },
  { id: 'AB2', label: 'AB₂ (CaF₂ / PbCl₂)', m: 1, n: 2, formulaExpr: '4s³', defaultLogKsp: -11.4, molarMass: 78.08 },
  { id: 'AB3', label: 'AB₃ (Fe(OH)₃-type)', m: 1, n: 3, formulaExpr: '27s⁴', defaultLogKsp: -38, molarMass: 106.87 },
  { id: 'A2B3', label: 'A₂B₃ (Bi₂S₃-type)', m: 2, n: 3, formulaExpr: '108s⁵', defaultLogKsp: -17.97, molarMass: 514.16 },
];

export const Module13SolubilityKsp: React.FC = () => {
  const [saltId, setSaltId] = useState<string>('AB2');
  const [logKsp, setLogKsp] = useState<number>(-11.4);

  const preset = SALT_TYPES.find((s) => s.id === saltId) ?? SALT_TYPES[0];
  const Ksp = Math.pow(10, logKsp);
  const sol = computePureWaterMolarSolubility(Ksp, preset.m, preset.n);
  const massSolGL = sol.s_M * preset.molarMass;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Layers className="w-4 h-4" />
          13.1 Solubility Product (<InlineMath math="K_{sp}" />) &amp; General Stoichiometric Solubility (<InlineMath math="s" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          For a sparingly soluble ionic crystal <InlineMath math="A_m B_n(s) \rightleftharpoons mA^{z_+}(aq) + nB^{z_-}(aq)" />{' '}
          dissolving in pure water without common ions or hydrolysis, each <InlineMath math="s\text{ mol L}^{-1}" />{' '}
          of dissolved formula units yields <InlineMath math="[A] = ms" /> and <InlineMath math="[B] = ns" />:
        </p>
        <BlockMath math={String.raw`K_{sp} = (ms)^m(ns)^n = m^m n^n s^{m+n} \implies s = \left(\frac{K_{sp}}{m^m n^n}\right)^{1/(m+n)}`} />
        <div className="overflow-x-auto text-xs font-mono">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-1.5 pr-3">Salt Type</th>
                <th className="py-1.5 pr-3">AB</th>
                <th className="py-1.5 pr-3">AB₂ / A₂B</th>
                <th className="py-1.5 pr-3">AB₃ / A₃B</th>
                <th className="py-1.5">A₂B₃ / A₃B₂</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-amber-300 font-bold">
                <td className="py-1.5 pr-3 text-slate-300 font-sans">K_sp(s)</td>
                <td className="py-1.5 pr-3">s²</td>
                <td className="py-1.5 pr-3">4s³</td>
                <td className="py-1.5 pr-3">27s⁴</td>
                <td className="py-1.5">108s⁵</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Lab 13: Ksp and Molar Solubility Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 13 · <InlineMath math="K_{sp}" /> and Molar Solubility Calculator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Compute Molar &amp; Mass Solubility Across Arbitrary <InlineMath math="A_m B_n" /> Stoichiometries
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SALT_TYPES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setSaltId(st.id);
                  setLogKsp(st.defaultLogKsp);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  saltId === st.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span>Solubility Product log₁₀ K_sp</span>
              <span className="font-mono text-amber-300 font-bold">K_sp = {Ksp.toExponential(2)}</span>
            </div>
            <input type="range" min={-40} max={-4} step={0.5} value={logKsp} onChange={(e) => setLogKsp(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            <div className="text-[11px] font-mono text-slate-400 mt-1">
              Expression: K_sp = {preset.formulaExpr} (m = {preset.m}, n = {preset.n})
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono space-y-1.5">
            <div className="flex justify-between text-sm font-extrabold">
              <span>Molar Solubility s:</span>
              <span className="text-emerald-300">{sol.s_M.toExponential(3)} M</span>
            </div>
            <div className="flex justify-between">
              <span>[Cation] = {preset.m}s:</span>
              <span className="text-amber-300">{sol.cationConc_M.toExponential(3)} M</span>
            </div>
            <div className="flex justify-between">
              <span>[Anion] = {preset.n}s:</span>
              <span className="text-cyan-300">{sol.anionConc_M.toExponential(3)} M</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 pt-1 border-t border-white/10">
              <span>Mass Solubility:</span>
              <span>{massSolGL.toExponential(2)} g/L</span>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · AB₂-Type Molar Solubility from Ksp"
        principle="Apply Ksp = 4s³ cleanly for 1:2 electrolytes before computing individual ion molarities."
        problem={String.raw`A hypothetical $\text{AB}_2$-type sparingly soluble salt has $K_{sp} = 4.0 \times 10^{-12}$ at $25\,^\circ\text{C}$. Calculate its molar solubility $s$ and equilibrium ion concentrations in pure water.`}
        steps={[
          {
            label: 'Write dissolution stoichiometry and Ksp expression',
            content: String.raw`$$\text{AB}_2(s) \rightleftharpoons \text{A}^{2+}(aq) + 2\,\text{B}^-(aq) \implies K_{sp} = s(2s)^2 = 4s^3$$`,
          },
          {
            label: 'Solve for molar solubility s',
            content: String.raw`$$4s^3 = 4.0 \times 10^{-12} \implies s^3 = 10^{-12} \implies s = 1.0 \times 10^{-4}\text{ M}$$`,
          },
        ]}
        answer={String.raw`$s = 1.0 \times 10^{-4}\text{ M}$, $[\text{A}^{2+}] = 1.0 \times 10^{-4}\text{ M}$, and $[\text{B}^-] = 2.0 \times 10^{-4}\text{ M}$.`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Never Rank Different Stoichiometries by <InlineMath math="K_{sp}" /> Alone:</strong>{' '}
          A salt with <InlineMath math="K_{sp} = 10^{-10}" /> (AB type, <InlineMath math="s = 10^{-5}\text{ M}" />) is
          actually <em>less</em> soluble than an <InlineMath math="\text{AB}_2" /> salt with{' '}
          <InlineMath math="K_{sp} = 4 \times 10^{-12}" /> (<InlineMath math="s = 10^{-4}\text{ M}" />)! Always compare{' '}
          <InlineMath math="s" /> explicitly.
        </p>
      </div>
    </div>
  );
};
