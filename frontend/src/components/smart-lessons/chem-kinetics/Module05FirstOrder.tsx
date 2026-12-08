import React, { useState } from 'react';
import { Timer, Sparkles } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { evaluateFirstOrder, computeGasPhaseFirstOrderK } from './chemKineticsEngine';

export const Module05FirstOrder: React.FC = () => {
  const [R0, setR0] = useState<number>(1.0);
  const [k, setK] = useState<number>(0.02);
  const [t, setT] = useState<number>(35);

  // Gas pressure mode
  const [pInitial, setPInitial] = useState<number>(0.50);
  const [pTotal, setPTotal] = useState<number>(0.75);
  const [tGas, setTGas] = useState<number>(100);

  const res = evaluateFirstOrder({ R0, k, t });
  let gasRes: ReturnType<typeof computeGasPhaseFirstOrderK> | null = null;
  let gasErr = '';
  try {
    gasRes = computeGasPhaseFirstOrderK({
      pInitial,
      pTotalAtT: pTotal,
      t: tGas,
      productGasCoeffSum: 2,
    });
  } catch (e) {
    gasErr = e instanceof Error ? e.message : 'Invalid pressure input';
  }

  const tWindow = Math.max(120, res.halfLife * 4.5);
  const mapX = (time: number) => 55 + (time / tWindow) * 405;
  const mapY = (conc: number) => 195 - (conc / Math.max(0.1, R0)) * 160;
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const ti = (i / 40) * tWindow;
    pts.push(`${mapX(ti).toFixed(1)},${mapY(R0 * Math.exp(-k * ti)).toFixed(1)}`);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          5.1 First-Order Kinetics &amp; Concentration-Independent Half-Life
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          First-order decay governs radioactive disintegration, <InlineMath math={String.raw`^{14}\text{C}`} /> dating, hydrogen peroxide decomposition, and unimolecular isomerisations. Rate is strictly proportional to instantaneous reactant concentration:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`-\frac{d[\text{R}]}{dt} = k[\text{R}] \implies [\text{R}] = [\text{R}]_0\,e^{-kt}, \qquad k = \frac{1}{t}\ln\frac{[\text{R}]_0}{[\text{R}]} = \frac{2.303}{t}\log_{10}\frac{[\text{R}]_0}{[\text{R}]}`} />
          <BlockMath math={String.raw`t_{1/2} = \frac{\ln 2}{k} \approx \frac{0.693}{k}\ (\text{independent of } [\text{R}]_0!), \qquad t_{99.9\%} \approx 10\,t_{1/2}`} />
        </div>

        <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
          <div className="text-xs font-mono font-bold uppercase text-cyan-300">
            Constant-Volume Gas-Phase Total Pressure Formula
          </div>
          <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
            For <InlineMath math={String.raw`\text{A}(g) \to \text{B}(g) + \text{C}(g)`} /> starting from pure A at <InlineMath math="p_i" />, if total pressure at time <InlineMath math="t" /> is <InlineMath math={String.raw`p_t = (p_i - x) + x + x = p_i + x`} />, then partial pressure of A remaining is{' '}
            <InlineMath math={String.raw`p_A = p_i - x = 2p_i - p_t`} />, giving{' '}
            <InlineMath math={String.raw`k = \frac{2.303}{t}\log_{10}\!\left(\frac{p_i}{2p_i - p_t}\right)`} />.
          </p>
        </div>
      </section>

      {/* Interactive Lab 05: First-Order & Gas Pressure Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Timer className="w-5 h-5 text-amber-400" />
            First-Order Exponential Decay &amp; Gas-Pressure Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              <line x1="55" y1="25" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <line x1="55" y1="195" x2="465" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={pts.join(' ')} />

              {[1, 2, 3].map((m) => (
                <g key={m}>
                  <circle cx={mapX(m * res.halfLife)} cy={mapY(R0 / Math.pow(2, m))} r="4" fill="#f59e0b" />
                  <text x={mapX(m * res.halfLife)} y={mapY(R0 / Math.pow(2, m)) - 7} textAnchor="middle" fill="#fcd34d" fontSize="9" fontFamily="monospace">
                    {m}t₁/₂
                  </text>
                </g>
              ))}

              <circle cx={mapX(Math.min(tWindow, t))} cy={mapY(res.R_t)} r="5.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
              <text x="260" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Time t (s)   [t₁/₂ = {res.halfLife.toFixed(1)} s]
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-300">Rate Constant k (s⁻¹)</span>
                <span className="font-mono font-bold text-amber-300">{k.toFixed(3)} s⁻¹</span>
              </div>
              <input
                type="range"
                min={0.005}
                max={0.06}
                step={0.002}
                value={k}
                onChange={(e) => setK(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between">
                <span className="text-slate-300">Probe Time t (s)</span>
                <span className="font-mono font-bold text-cyan-300">{t} s</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                step={1}
                value={t}
                onChange={(e) => setT(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#040711] border border-white/10 p-3">
                <span className="text-slate-400 font-mono">Remaining [R] / [R]₀</span>
                <div className="text-base font-bold font-mono text-emerald-300 mt-0.5">
                  {(res.fractionRemaining * 100).toFixed(2)}%
                </div>
              </div>
              <div className="rounded-xl bg-[#040711] border border-white/10 p-3">
                <span className="text-slate-400 font-mono">t₉₉.₉% / t₁/₂</span>
                <div className="text-base font-bold font-mono text-amber-300 mt-0.5">
                  {(res.timeForPercent(99.9) / res.halfLife).toFixed(2)}×
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gas-Phase Total Pressure Mini-Solver */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Gas-Phase Total Pressure Solver (A(g) → B(g) + C(g))
          </div>
          <div className="grid grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">Initial p_i (atm)</span>
              <input type="number" step="0.05" value={pInitial} onChange={(e) => setPInitial(Math.max(0.05, parseFloat(e.target.value) || 0.05))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Total p_t (atm)</span>
              <input type="number" step="0.05" value={pTotal} onChange={(e) => setPTotal(parseFloat(e.target.value) || pInitial)} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Time t (s)</span>
              <input type="number" step="10" value={tGas} onChange={(e) => setTGas(Math.max(1, parseFloat(e.target.value) || 1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>
          {gasErr ? (
            <div className="text-rose-300">{gasErr}</div>
          ) : (
            gasRes && (
              <div className="flex flex-wrap gap-4 font-mono text-slate-200 pt-1">
                <span>p_A(t) = <strong className="text-cyan-300">{gasRes.pA_at_t.toFixed(3)} atm</strong></span>
                <span>k = <strong className="text-amber-300">{gasRes.k.toExponential(3)} s⁻¹</strong></span>
                <span>t₁/₂ = <strong className="text-emerald-300">{gasRes.halfLife.toFixed(1)} s</strong></span>
              </div>
            )
          )}
        </div>
      </section>

      {/* Worked Example #2 (2 of 4 max in Chapter 12) */}
      <SolvedExampleCard
        title="Worked Example 2: First-Order Gas-Phase Decomposition from Total Pressure"
        principle="Integrated First-Order Pressure Law"
        problem="For the first-order gas reaction A(g) → B(g) + C(g), initial pressure of pure A is p_i = 0.50 atm. After t = 100 s, total pressure rises to p_t = 0.75 atm. Find k and the half-life t₁/₂."
        steps={[
          {
            label: 'Relate Total Pressure to Partial Pressure of A',
            content: String.raw`p_t = (p_i - x) + 2x = p_i + x \implies p_A = 2p_i - p_t = 2(0.50) - 0.75 = 0.25\ \text{atm}`,
          },
          {
            label: 'Recognize Half-Life Directly (or Compute via ln)',
            content: String.raw`k = \frac{\ln(p_i / p_A)}{t} = \frac{\ln(0.50 / 0.25)}{100} = \frac{0.6931}{100} = 6.93 \times 10^{-3}\ \text{s}^{-1}`,
          },
          {
            label: 'Half-Life',
            content: String.raw`t_{1/2} = \frac{0.6931}{6.931 \times 10^{-3}} = 100\ \text{s}`,
          },
        ]}
        answer="k = 6.93 × 10⁻³ s⁻¹, t₁/₂ = 100 s"
        insight="When total pressure reaches 1.5 p_i for A → B + C, half of A has decomposed (p_A = 0.5 p_i), so that exact time equals one half-life!"
      />
    </div>
  );
};
