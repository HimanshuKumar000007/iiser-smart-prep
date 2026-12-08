import React, { useState } from 'react';
import { Calculator, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { solveInitialRatesOrders, formatRateConstantUnit } from './chemKineticsEngine';

export const Module03RateLawOrderMolecularity: React.FC = () => {
  // Interactive Initial-Rates Trials
  const [A1, setA1] = useState<number>(0.10);
  const [B1, setB1] = useState<number>(0.10);
  const [r1, setR1] = useState<number>(2.0e-4);

  const [A2, setA2] = useState<number>(0.20);
  const [r2, setR2] = useState<number>(8.0e-4);

  const [B3, setB3] = useState<number>(0.30);
  const [r3, setR3] = useState<number>(6.0e-4);

  let solved: ReturnType<typeof solveInitialRatesOrders> | null = null;
  let errorMsg = '';
  try {
    solved = solveInitialRatesOrders(
      { A0: A1, B0: B1, rate0: r1 },
      { A0: A2, B0: B1, rate0: r2 },
      { A0: A1, B0: B3, rate0: r3 }
    );
  } catch (e) {
    errorMsg = e instanceof Error ? e.message : 'Invalid trial inputs';
  }

  return (
    <div className="space-y-6">
      {/* Differential Rate Law */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Empirical Rate Law, Rate Constant Units &amp; Order vs Molecularity
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          A balanced overall stoichiometry <InlineMath math={String.raw`a\text{A} + b\text{B} \to \text{Products}`} /> does <strong className="text-rose-300">not</strong> reveal the exponents in the differential rate law unless the reaction happens in a single elementary collision:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\text{Rate} = k\,[\text{A}]^x[\text{B}]^y \qquad\qquad \text{Overall order } n = x + y`} />
          <BlockMath math={String.raw`\text{Units of } k = \frac{\text{mol L}^{-1}\text{ s}^{-1}}{(\text{mol L}^{-1})^n} = \text{mol}^{1-n}\,\text{L}^{n-1}\,\text{s}^{-1}`} />
        </div>

        {/* Contrast table: Order vs Molecularity */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#0C1329] text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-3 border-b border-white/10">Feature</th>
                <th className="p-3 border-b border-white/10">Order of Reaction (n)</th>
                <th className="p-3 border-b border-white/10">Molecularity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300 bg-[#050916]">
              <tr>
                <td className="p-3 font-semibold text-white">Origin</td>
                <td className="p-3">Strictly experimental (determined from rate data)</td>
                <td className="p-3">Theoretical count of colliding species in one elementary step</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Allowed Values</td>
                <td className="p-3">0, positive integer, fractional (e.g. 1.5), or even negative</td>
                <td className="p-3">Always a small positive integer (1, 2, rarely 3) — never 0 or fractional</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Scope</td>
                <td className="p-3">Applies to both elementary and multi-step complex reactions</td>
                <td className="p-3">Defined ONLY per elementary step (meaningless for multi-step overall equations)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.05] p-3.5 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>
            In multi-step mechanisms, the slowest step acts as the <strong className="text-white">Rate-Determining Step (RDS)</strong>: its molecularity sets the observed rate law (substituting fast pre-equilibria if intermediates appear).
          </span>
        </div>
      </section>

      {/* Interactive Lab 03: Initial-Rates Order & k Solver */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Calculator className="w-5 h-5 text-amber-400" />
            Initial-Rates Method &amp; Rate Constant Solver
          </h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse bg-[#050916]">
            <thead className="bg-[#0B1124] text-cyan-300 font-mono uppercase">
              <tr>
                <th className="p-3">Experiment</th>
                <th className="p-3">[A]₀ (M)</th>
                <th className="p-3">[B]₀ (M)</th>
                <th className="p-3">Initial Rate (M s⁻¹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white font-mono">
              <tr>
                <td className="p-2.5 text-slate-300">Trial 1 (Baseline)</td>
                <td className="p-2.5">
                  <input type="number" step="0.05" value={A1} onChange={(e) => setA1(parseFloat(e.target.value) || 0.01)} className="w-24 bg-[#0B1124] border border-white/15 rounded px-2 py-1" />
                </td>
                <td className="p-2.5">
                  <input type="number" step="0.05" value={B1} onChange={(e) => setB1(parseFloat(e.target.value) || 0.01)} className="w-24 bg-[#0B1124] border border-white/15 rounded px-2 py-1" />
                </td>
                <td className="p-2.5">
                  <input type="number" step="0.0001" value={r1} onChange={(e) => setR1(parseFloat(e.target.value) || 1e-6)} className="w-28 bg-[#0B1124] border border-white/15 rounded px-2 py-1" />
                </td>
              </tr>
              <tr>
                <td className="p-2.5 text-amber-300">Trial 2 (Varies [A]₀)</td>
                <td className="p-2.5">
                  <input type="number" step="0.05" value={A2} onChange={(e) => setA2(parseFloat(e.target.value) || 0.01)} className="w-24 bg-[#0B1124] border border-amber-500/30 rounded px-2 py-1" />
                </td>
                <td className="p-2.5 text-slate-400">{B1} (fixed)</td>
                <td className="p-2.5">
                  <input type="number" step="0.0001" value={r2} onChange={(e) => setR2(parseFloat(e.target.value) || 1e-6)} className="w-28 bg-[#0B1124] border border-amber-500/30 rounded px-2 py-1" />
                </td>
              </tr>
              <tr>
                <td className="p-2.5 text-cyan-300">Trial 3 (Varies [B]₀)</td>
                <td className="p-2.5 text-slate-400">{A1} (fixed)</td>
                <td className="p-2.5">
                  <input type="number" step="0.05" value={B3} onChange={(e) => setB3(parseFloat(e.target.value) || 0.01)} className="w-24 bg-[#0B1124] border border-cyan-500/30 rounded px-2 py-1" />
                </td>
                <td className="p-2.5">
                  <input type="number" step="0.0001" value={r3} onChange={(e) => setR3(parseFloat(e.target.value) || 1e-6)} className="w-28 bg-[#0B1124] border border-cyan-500/30 rounded px-2 py-1" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {errorMsg ? (
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-xs text-rose-300">
            {errorMsg}
          </div>
        ) : (
          solved && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
                <span className="text-slate-400 font-mono">Order w.r.t. A (x)</span>
                <div className="text-xl font-bold font-mono text-amber-300 mt-1">
                  {solved.orderX.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
                <span className="text-slate-400 font-mono">Order w.r.t. B (y)</span>
                <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
                  {solved.orderY.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
                <span className="text-slate-400 font-mono">Overall Order (n)</span>
                <div className="text-xl font-bold font-mono text-emerald-300 mt-1">
                  {solved.overallOrder.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5">
                <span className="text-slate-400 font-mono">Rate Constant k</span>
                <div className="text-base font-bold font-mono text-white mt-1">
                  {solved.k.toPrecision(3)}
                </div>
                <div className="text-[11px] text-amber-300 font-mono">
                  {formatRateConstantUnit(Math.round(solved.overallOrder))}
                </div>
              </div>
            </div>
          )
        )}
      </section>

      {/* Worked Example #1 (1 of 4 max in Chapter 12) */}
      <SolvedExampleCard
        title="Worked Example 1: Finding Rate Law, Order & Rate Constant from Initial Rates"
        principle="Isolation / Ratio Method"
        problem="For 2A + B → C, doubling [A]₀ at constant [B]₀ quadruples the initial rate, while tripling [B]₀ at constant [A]₀ triples the rate. When [A]₀ = 0.10 M and [B]₀ = 0.10 M, initial rate = 2.0 × 10⁻⁴ mol L⁻¹ s⁻¹. Determine the rate law and rate constant k with units."
        steps={[
          {
            label: 'Determine Partial Orders x and y',
            content: String.raw`2^x = 4 \implies x = 2; \qquad 3^y = 3 \implies y = 1`,
          },
          {
            label: 'Overall Order & Rate Law',
            content: String.raw`\text{Rate} = k\,[\text{A}]^2[\text{B}]^1 \implies n = 2 + 1 = 3\ (\text{third order})`,
          },
          {
            label: 'Calculate k and Its Units',
            content: String.raw`k = \frac{2.0 \times 10^{-4}}{(0.10)^2(0.10)} = 0.20\ \text{L}^2\text{ mol}^{-2}\text{ s}^{-1}`,
          },
        ]}
        answer="Rate = k[A]²[B], k = 0.20 L² mol⁻² s⁻¹"
        insight="Notice that the stoichiometric coefficient of A happens to match x = 2 here, whereas in general x must always be extracted from experimental rate ratios."
      />
    </div>
  );
};
