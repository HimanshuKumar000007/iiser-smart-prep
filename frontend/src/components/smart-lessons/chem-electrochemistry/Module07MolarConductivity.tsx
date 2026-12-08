import React, { useState } from 'react';
import { LineChart, TrendingUp, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  ELECTROLYTE_PRESETS,
  evaluateElectrolyteAtConcentration,
} from './chemElectrochemistryEngine';

export const Module07MolarConductivity: React.FC = () => {
  const [strongId, setStrongId] = useState<string>('KCl');
  const [weakId, setWeakId] = useState<string>('CH3COOH');
  const [probeConc, setProbeConc] = useState<number>(0.02);

  const strongPreset = ELECTROLYTE_PRESETS.find((e) => e.id === strongId) || ELECTROLYTE_PRESETS[1];
  const weakPreset = ELECTROLYTE_PRESETS.find((e) => e.id === weakId) || ELECTROLYTE_PRESETS[3];

  const strongAtC = evaluateElectrolyteAtConcentration(strongPreset, probeConc);
  const weakAtC = evaluateElectrolyteAtConcentration(weakPreset, probeConc);

  // Build SVG curves for √C from 0.01 to 0.50 (C = 0.0001 to 0.25 M)
  const sqrtCValues: number[] = [];
  for (let s = 0.01; s <= 0.501; s += 0.02) {
    sqrtCValues.push(Number(s.toFixed(3)));
  }

  const maxY = 460;
  const mapX = (s: number) => 55 + (s / 0.5) * 410;
  const mapY = (lam: number) => 195 - (Math.min(maxY, Math.max(0, lam)) / maxY) * 165;

  const strongPoints = sqrtCValues
    .map((s) => `${mapX(s).toFixed(1)},${mapY(evaluateElectrolyteAtConcentration(strongPreset, s * s).lambdaM_S_cm2_mol).toFixed(1)}`)
    .join(' ');
  const weakPoints = sqrtCValues
    .map((s) => `${mapX(s).toFixed(1)},${mapY(evaluateElectrolyteAtConcentration(weakPreset, s * s).lambdaM_S_cm2_mol).toFixed(1)}`)
    .join(' ');

  const probeSqrtC = Math.sqrt(probeConc);

  return (
    <div className="space-y-6">
      {/* Definition & Unit Conversions */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          7.1 Molar Conductivity <InlineMath math={String.raw`\Lambda_m`} /> &amp; Why Dilution Has Opposite Effects on <InlineMath math={String.raw`\kappa`} /> vs <InlineMath math={String.raw`\Lambda_m`} />
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          <strong className="text-white">Molar conductivity</strong> (<InlineMath math={String.raw`\Lambda_m`} />) is the conducting power of all ions produced by dissolving <InlineMath math={String.raw`1\ \text{mol}`} /> of electrolyte placed between electrodes <InlineMath math={String.raw`1\ \text{m}`} /> (or <InlineMath math={String.raw`1\ \text{cm}`} />) apart:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\Lambda_m\ (\text{S cm}^2\text{ mol}^{-1}) = \frac{1000\,\kappa\ (\text{S cm}^{-1})}{C\ (\text{mol L}^{-1})} \qquad\qquad \Lambda_m\ (\text{S m}^2\text{ mol}^{-1}) = \frac{\kappa\ (\text{S m}^{-1})}{1000\,C\ (\text{mol L}^{-1})}`} />
          <p className="text-xs text-amber-300 text-center font-mono">
            Conversion: 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹  (1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              Upon Dilution (C Decreases)
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1.5 list-disc pl-4">
              <li>
                <strong className="text-white">Conductivity <InlineMath math={String.raw`\kappa`} /> ALWAYS decreases:</strong> fewer current-carrying ions remain per unit volume (<InlineMath math={String.raw`1\ \text{cm}^3`} />).
              </li>
              <li>
                <strong className="text-white">Molar conductivity <InlineMath math={String.raw`\Lambda_m = \kappa V`} /> ALWAYS increases:</strong> the expanding volume <InlineMath math="V = 1000/C" /> outweighs the drop in <InlineMath math={String.raw`\kappa`} />.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Strong vs Weak Mechanism Difference
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1.5 list-disc pl-4">
              <li>
                <strong className="text-white">Strong electrolytes (<InlineMath math={String.raw`\text{KCl}, \text{HCl}, \text{NaCl}`} />):</strong> already ~100% dissociated; dilution relaxes interionic attraction (Debye–Hückel–Onsager law{' '}
                <InlineMath math={String.raw`\Lambda_m = \Lambda_m^\circ - A\sqrt{C}`} />), causing a gentle linear rise toward intercept <InlineMath math={String.raw`\Lambda_m^\circ`} />.
              </li>
              <li>
                <strong className="text-white">Weak electrolytes (<InlineMath math={String.raw`\text{CH}_3\text{COOH}`} />):</strong> degree of dissociation <InlineMath math={String.raw`\alpha`} /> surges steeply as <InlineMath math={String.raw`C \to 0`} />, making graphical extrapolation to <InlineMath math={String.raw`\Lambda_m^\circ`} /> unreliable!
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Lab 07: Electrolyte Conductivity Graph Explorer */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <LineChart className="w-5 h-5 text-amber-400" />
            Strong vs Weak Electrolyte <InlineMath math={String.raw`\Lambda_m`} /> vs <InlineMath math={String.raw`\sqrt{C}`} /> Graph Explorer
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-cyan-300 font-mono uppercase block">Strong Electrolyte</span>
            <select
              value={strongId}
              onChange={(e) => setStrongId(e.target.value)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
            >
              {ELECTROLYTE_PRESETS.filter((p) => p.type === 'strong').map((p) => (
                <option key={p.id} value={p.id}>
                  {p.formula} (Λ° = {p.lambda0_S_cm2_mol})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Weak Electrolyte</span>
            <select
              value={weakId}
              onChange={(e) => setWeakId(e.target.value)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
            >
              {ELECTROLYTE_PRESETS.filter((p) => p.type === 'weak').map((p) => (
                <option key={p.id} value={p.id}>
                  {p.formula} (Λ° = {p.lambda0_S_cm2_mol})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Concentration C (M)</span>
              <span className="font-mono font-bold text-emerald-300">{probeConc.toFixed(4)} M</span>
            </div>
            <input
              type="range"
              min={-3.5}
              max={-0.6}
              step={0.05}
              value={Math.log10(probeConc)}
              onChange={(e) => setProbeConc(Math.pow(10, parseFloat(e.target.value)))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 230" className="w-full h-auto">
              <line x1="55" y1="30" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <line x1="55" y1="195" x2="465" y2="195" stroke="#64748b" strokeWidth="1.5" />

              <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={strongPoints} />
              <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={weakPoints} />

              {/* Vertical probe line */}
              <line
                x1={mapX(probeSqrtC)}
                y1="30"
                x2={mapX(probeSqrtC)}
                y2="195"
                stroke="#10b981"
                strokeDasharray="4 3"
                strokeWidth="1.5"
              />
              <circle cx={mapX(probeSqrtC)} cy={mapY(strongAtC.lambdaM_S_cm2_mol)} r="5" fill="#22d3ee" />
              <circle cx={mapX(probeSqrtC)} cy={mapY(weakAtC.lambdaM_S_cm2_mol)} r="5" fill="#f59e0b" />

              <text x="260" y="216" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
                √C (mol¹/² L⁻¹/²)   [Probe √C = {probeSqrtC.toFixed(3)}]
              </text>
              <text x="70" y="24" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                Λ_m (S cm² mol⁻¹)
              </text>
              <text x="340" y="42" fill="#22d3ee" fontSize="10" fontWeight="bold">
                — {strongPreset.formula} (Strong, linear)
              </text>
              <text x="340" y="56" fill="#f59e0b" fontSize="10" fontWeight="bold">
                — {weakPreset.formula} (Weak, steep curve)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-cyan-500/25 p-3.5 space-y-1">
              <div className="font-mono text-cyan-300 font-bold">{strongPreset.name}</div>
              <div className="text-slate-200 font-mono">
                Λ_m = {strongAtC.lambdaM_S_cm2_mol.toFixed(1)} S cm² mol⁻¹
              </div>
              <div className="text-slate-400 font-mono">
                κ = {strongAtC.kappa_S_cm.toExponential(3)} S cm⁻¹ | α = 1.00
              </div>
            </div>

            <div className="rounded-xl bg-[#050916] border border-amber-500/25 p-3.5 space-y-1">
              <div className="font-mono text-amber-300 font-bold">{weakPreset.name}</div>
              <div className="text-slate-200 font-mono">
                Λ_m = {weakAtC.lambdaM_S_cm2_mol.toFixed(2)} S cm² mol⁻¹
              </div>
              <div className="text-slate-400 font-mono">
                κ = {weakAtC.kappa_S_cm.toExponential(3)} S cm⁻¹ | α = {(weakAtC.alpha * 100).toFixed(2)}%
              </div>
            </div>

            <div className="rounded-xl bg-rose-500/[0.06] border border-rose-500/20 p-3 flex items-start gap-2 text-slate-300">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>
                Notice how <strong className="text-white">{weakPreset.formula}</strong> plunges steeply as <InlineMath math={String.raw`C \to 0`} /> is approached from the right, becoming nearly vertical near the axis—impossible to extrapolate accurately without Kohlrausch’s law!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Worked Example #2 (2 of 4 max in Chapter 11) */}
      <SolvedExampleCard
        title="Worked Example 2: From Measured Resistance to Conductivity and Molar Conductivity"
        principle="Cell Constant, Specific Conductivity κ & Molar Conductivity Λ_m"
        problem="A conductivity cell filled with 0.020 mol L⁻¹ KCl solution gives resistance R = 500 Ω. If the cell constant is G* = 1.00 cm⁻¹, calculate κ (in S cm⁻¹ and S m⁻¹) and Λ_m (in S cm² mol⁻¹ and S m² mol⁻¹)."
        steps={[
          {
            label: 'Specific Conductivity κ',
            content: String.raw`\kappa = \frac{G^*}{R} = \frac{1.00\ \text{cm}^{-1}}{500\ \Omega} = 0.0020\ \text{S cm}^{-1} = 0.20\ \text{S m}^{-1}`,
          },
          {
            label: 'Molar Conductivity in S cm² mol⁻¹',
            content: String.raw`\Lambda_m = \frac{1000\,\kappa}{C} = \frac{1000 \times 0.0020}{0.020} = 100\ \text{S cm}^2\text{ mol}^{-1}`,
          },
          {
            label: 'Convert to SI Units',
            content: String.raw`\Lambda_m = 100 \times 10^{-4}\ \text{S m}^2\text{ mol}^{-1} = 0.010\ \text{S m}^2\text{ mol}^{-1}`,
          },
        ]}
        answer="κ = 0.0020 S cm⁻¹ (0.20 S m⁻¹); Λ_m = 100 S cm² mol⁻¹ (0.010 S m² mol⁻¹)"
        insight="Always convert carefully between cm-based and m-based units: 1 S cm⁻¹ = 100 S m⁻¹ whereas 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹."
      />
    </div>
  );
};
