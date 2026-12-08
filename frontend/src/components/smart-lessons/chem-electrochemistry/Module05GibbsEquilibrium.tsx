import React, { useState } from 'react';
import { Scale, TrendingDown, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  computeElectrochemicalThermodynamics,
  combineHalfCellsViaGibbs,
  nernstSlopeV,
  FARADAY_CONSTANT,
} from './chemElectrochemistryEngine';

export const Module05GibbsEquilibrium: React.FC = () => {
  const [E0_V, setE0_V] = useState<number>(1.10);
  const [n_e, setN_e] = useState<number>(2);
  const [log10Q, setLog10Q] = useState<number>(0);

  // Latimer combine example state (Cu2+ -> Cu+ -> Cu)
  const [E1, setE1] = useState<number>(0.153);
  const [n1, setN1] = useState<number>(1);
  const [E2, setE2] = useState<number>(0.521);
  const [n2, setN2] = useState<number>(1);

  const thermo = computeElectrochemicalThermodynamics(E0_V, n_e, 298.15);
  const slope = nernstSlopeV(298.15);
  const E_at_Q = E0_V - (slope / n_e) * log10Q;
  const deltaG_at_Q_kJ = (-n_e * FARADAY_CONSTANT * E_at_Q) / 1000;

  const latimer = combineHalfCellsViaGibbs(E1, n1, E2, n2);

  // Generate SVG points for E(log Q) and ΔG(log Q) from logQ = -10 to +45
  const minLogQ = Math.min(-6, thermo.log10K - 12);
  const maxLogQ = Math.max(12, thermo.log10K + 12);
  const mapX = (lq: number) => 55 + ((lq - minLogQ) / (maxLogQ - minLogQ || 1)) * 410;
  const maxAbsE = Math.max(1.5, Math.abs(E0_V) + 0.8);
  const mapY_E = (E: number) => 105 - (Math.max(-maxAbsE, Math.min(maxAbsE, E)) / maxAbsE) * 80;

  const logQClamp = Math.max(minLogQ, Math.min(maxLogQ, log10Q));
  const eqX = mapX(thermo.log10K);
  const curX = mapX(logQClamp);
  const curY = mapY_E(E_at_Q);

  return (
    <div className="space-y-6">
      {/* Gibbs & Equilibrium Identity */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 Electrochemical Thermodynamics: <InlineMath math={String.raw`\Delta_r G^\circ`} />, <InlineMath math={String.raw`E^\circ_{\text{cell}}`} /> &amp; Equilibrium Constant <InlineMath math="K" />
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          As a galvanic cell discharges, reactants deplete and products accumulate so <InlineMath math="Q" /> rises toward the equilibrium constant <InlineMath math="K" />. At exact chemical equilibrium, no net electron flow occurs (<InlineMath math={String.raw`E_{\text{cell}} = 0`} /> and <InlineMath math={String.raw`\Delta_r G = 0`} />):
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\Delta_r G^\circ = -n\,F\,E^\circ_{\text{cell}} = -RT\ln K`} />
          <BlockMath math={String.raw`E^\circ_{\text{cell}} = \frac{2.303\,RT}{nF}\log_{10} K \implies \log_{10} K = \frac{n\,E^\circ_{\text{cell}}}{0.05916}\ \ (\text{at } 298.15\ \text{K})`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Exponential Sensitivity of K
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Every <InlineMath math={String.raw`0.0592\ \text{V}`} /> of <InlineMath math={String.raw`E^\circ`} /> (for <InlineMath math="n = 1" />) multiplies <InlineMath math="K" /> by <InlineMath math="10" />. For the Daniell cell (<InlineMath math={String.raw`E^\circ = 1.10\ \text{V},\ n=2`} />), <InlineMath math={String.raw`\log_{10} K \approx 37.19`} />, giving <InlineMath math={String.raw`K \approx 1.5 \times 10^{37}`} />—virtually complete reaction!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-rose-300">
              <AlertTriangle className="w-3.5 h-3.5" />
              Combining Half-Reactions (Why E° Is Not Additive)
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              When combining two reduction steps of the <em>same</em> species (e.g. <InlineMath math={String.raw`\text{Cu}^{2+} \to \text{Cu}^+ \to \text{Cu}`} />), add extensive{' '}
              <InlineMath math={String.raw`\Delta_r G^\circ = \Delta_r G_1^\circ + \Delta_r G_2^\circ`} />, giving <InlineMath math={String.raw`E^\circ_{\text{net}} = (n_1 E_1^\circ + n_2 E_2^\circ)/(n_1 + n_2)`} />. Only when electrons cancel completely (full cell = reduction − oxidation) do potentials subtract directly!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 05: Electrochemical Thermodynamics Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Scale className="w-5 h-5 text-amber-400" />
            Electrochemical Thermodynamics Studio
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* E_cell vs log10(Q) Plot */}
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              {/* Zero potential axis */}
              <line x1="55" y1="105" x2="465" y2="105" stroke="#475569" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="55" y1="20" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <text x="48" y="108" textAnchor="end" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                0 V
              </text>

              {/* Nernst linear line E vs log10(Q) */}
              <line
                x1={mapX(minLogQ)}
                y1={mapY_E(E0_V - (slope / n_e) * minLogQ)}
                x2={mapX(maxLogQ)}
                y2={mapY_E(E0_V - (slope / n_e) * maxLogQ)}
                stroke="#f59e0b"
                strokeWidth="2.5"
              />

              {/* Equilibrium marker Q = K */}
              <circle cx={eqX} cy={105} r="5.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
              <text x={eqX} y="124" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">
                Equilibrium Q = K (log K = {thermo.log10K.toFixed(1)})
              </text>

              {/* Current Q point */}
              <circle cx={curX} cy={curY} r="6" fill="#22d3ee" stroke="#ffffff" strokeWidth="2" />
              <text x={curX} y={Math.max(20, curY - 11)} textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">
                E = {E_at_Q.toFixed(3)} V
              </text>

              <text x="260" y="210" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
                log₁₀(Q)  (Slider: {log10Q.toFixed(1)})
              </text>
            </svg>
          </div>

          {/* Controls & Readouts */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Standard EMF E°_cell (V)</span>
                  <span className="font-mono font-bold text-amber-300">{E0_V.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min={-0.5}
                  max={2.0}
                  step={0.05}
                  value={E0_V}
                  onChange={(e) => setE0_V(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-300">Electrons n</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setN_e(val)}
                      className={`px-2.5 py-0.5 rounded font-mono border cursor-pointer ${
                        n_e === val
                          ? 'bg-amber-500 text-black border-amber-400 font-bold'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Probe log₁₀(Q)</span>
                  <span className="font-mono font-bold text-cyan-300">{log10Q.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={48}
                  step={0.5}
                  value={log10Q}
                  onChange={(e) => setLog10Q(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#050916] border border-white/10 p-3">
                <div className="text-slate-400 font-mono">Δ_rG° (298 K)</div>
                <div className="text-base font-bold font-mono text-white mt-0.5">
                  {thermo.deltaG0_kJ_mol.toFixed(2)} kJ/mol
                </div>
              </div>
              <div className="rounded-xl bg-[#050916] border border-white/10 p-3">
                <div className="text-slate-400 font-mono">Equilibrium K</div>
                <div className="text-base font-bold font-mono text-emerald-300 mt-0.5">
                  {thermo.K_display}
                </div>
              </div>
              <div className="col-span-2 rounded-xl bg-[#050916] border border-cyan-500/20 p-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">At Q = 10^{log10Q.toFixed(1)}:</span>
                  <span className="font-mono font-bold text-cyan-300">
                    Δ_rG = {deltaG_at_Q_kJ.toFixed(1)} kJ/mol
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Latimer ΔG° Additivity Verifier */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300">
            <TrendingDown className="w-4 h-4" />
            Half-Reaction Combination Check (Additive Δ_rG° vs Non-Additive E°)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-slate-400 block">Step 1 E₁° (V)</span>
              <input
                type="number"
                step="0.01"
                value={E1}
                onChange={(e) => setE1(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">n₁</span>
              <input
                type="number"
                min={1}
                value={n1}
                onChange={(e) => setN1(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Step 2 E₂° (V)</span>
              <input
                type="number"
                step="0.01"
                value={E2}
                onChange={(e) => setE2(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">n₂</span>
              <input
                type="number"
                min={1}
                value={n2}
                onChange={(e) => setN2(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 text-slate-300">
            <span>
              True thermodynamic <InlineMath math={String.raw`E^\circ_{\text{net}}`} /> (n={latimer.nTotal}):{' '}
              <strong className="font-mono text-emerald-300">
                {latimer.E0_overall_V >= 0 ? '+' : ''}
                {latimer.E0_overall_V.toFixed(4)} V
              </strong>
            </span>
            <span className="text-rose-300/90 font-mono">
              Wrong naive sum E₁° + E₂° = {latimer.naiveSum_V.toFixed(4)} V ✕
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
