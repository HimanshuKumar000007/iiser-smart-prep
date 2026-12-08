import React, { useState } from 'react';
import { Zap, ArrowLeftRight, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from './MathView';

type CellModeView = 'galvanic' | 'electrolytic';

export const Module01ElectrochemicalCells: React.FC = () => {
  const [cellMode, setCellMode] = useState<CellModeView>('galvanic');
  const [deltaGInput, setDeltaGInput] = useState<number>(-212.3);
  const [nElectrons, setNElectrons] = useState<number>(2);

  // Compute equilibrium/cell EMF correspondence via Δ_rG = -nFE
  const FARADAY = 96485.33212;
  const impliedE_V = (-deltaGInput * 1000) / (nElectrons * FARADAY);
  const isSpontaneous = deltaGInput < 0;

  return (
    <div className="space-y-6">
      {/* Core Intuition & Scope */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          1.1 Bridging Thermodynamics, Redox Chemistry &amp; Electricity
        </div>
        <p className="text-[15px] leading-relaxed text-[#D8E1F0]">
          <strong className="text-white">Electrochemistry</strong> studies two complementary transformations between chemical energy and electrical work:
          (i) spontaneous redox reactions that generate an electric current inside a <strong className="text-amber-300">galvanic (voltaic) cell</strong>, and
          (ii) externally supplied electrical energy that forces a non-spontaneous chemical change inside an <strong className="text-cyan-300">electrolytic cell</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 font-mono">
              Galvanic / Voltaic Cell
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1.5 list-disc pl-4">
              <li>
                <strong className="text-white">Thermodynamics:</strong>{' '}
                <FormattedMathText text={String.raw`$\Delta_r G < 0$, $E_{\text{cell}} > 0$`} /> (spontaneous redox transfer).
              </li>
              <li>
                <strong className="text-white">Energy flow:</strong> Chemical Gibbs energy <ArrowLeftRight className="inline w-3.5 h-3.5 text-amber-300 mx-0.5" /> Electrical work{' '}
                <InlineMath math={String.raw`w_{\text{max}} = -\Delta_r G = n F E_{\text{cell}}`} />.
              </li>
              <li>
                <strong className="text-white">Polarity:</strong> Anode is <strong className="text-rose-300">negative (−)</strong> (electron source); Cathode is{' '}
                <strong className="text-emerald-300">positive (+)</strong>.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono">
              Electrolytic Cell
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1.5 list-disc pl-4">
              <li>
                <strong className="text-white">Thermodynamics:</strong>{' '}
                <FormattedMathText text={String.raw`$\Delta_r G > 0$, $V_{\text{ext}} > |E_{\text{cell}}|$`} /> (external battery drives reaction uphill).
              </li>
              <li>
                <strong className="text-white">Energy flow:</strong> Electrical work converted into stored chemical energy (metal plating, <InlineMath math={String.raw`\text{Cl}_2`} />, <InlineMath math={String.raw`\text{H}_2`} />).
              </li>
              <li>
                <strong className="text-white">Polarity:</strong> Anode is <strong className="text-emerald-300">positive (+)</strong> (connected to battery +); Cathode is{' '}
                <strong className="text-rose-300">negative (−)</strong>.
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <CheckCircle2 className="w-4 h-4" />
            Universal IUPAC Definition That Never Changes
          </div>
          <p className="text-[13.5px] text-[#D8E1F0] leading-relaxed">
            Polarity signs (<InlineMath math="+" /> vs <InlineMath math="-" />) flip when switching between galvanic and electrolytic operation,{' '}
            <strong className="text-white">but the chemical role never flips</strong>: <strong className="text-amber-300">Oxidation ALWAYS occurs at the Anode</strong>, and{' '}
            <strong className="text-cyan-300">Reduction ALWAYS occurs at the Cathode</strong> (both vowels A–O, consonants C–R).
          </p>
        </div>
      </section>

      {/* Why Direct Mixing Wastes Electrical Work */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1.2 Separating Half-Reactions to Harvest Reversible Work
        </h3>
        <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
          Dropping a zinc rod directly into aqueous <InlineMath math={String.raw`\text{CuSO}_4`} /> triggers the exact same reaction{' '}
          <InlineMath math={String.raw`\text{Zn}(s) + \text{Cu}^{2+}(aq) \to \text{Zn}^{2+}(aq) + \text{Cu}(s)`} />, yet zero electrical work is captured: electrons jump directly at the metal surface and the entire{' '}
          <InlineMath math={String.raw`-\Delta_r H`} /> dissipates wastefully as heat.
        </p>
        <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
          By placing oxidation and reduction in physically separated compartments linked by an external metallic conductor and an ionic salt bridge, electrons are forced to travel through an external load. Under thermodynamically reversible (infinitesimal current, open-circuit limit) operation:
        </p>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`w_{\text{non-PV, max}} = -\Delta_r G = n\,F\,E_{\text{cell}}`} />
          <p className="text-xs text-slate-400 text-center mt-2">
            where <InlineMath math="n" /> is moles of electrons transferred per stoichiometric reaction event and{' '}
            <InlineMath math={String.raw`F = N_A e = 96485\ \text{C mol}^{-1}`} />.
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-[13.5px] text-[#E2E8F0] leading-relaxed">
            <strong className="text-rose-300">Common Sign Trap:</strong> Never call the anode “always negative.” In an electrolytic cell or while recharging a car battery, the anode is forced positive by the external charger while still performing oxidation!
          </div>
        </div>
      </section>

      {/* Interactive Lab 01: Chemical–Electrical Energy Explorer */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 01
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <Zap className="w-5 h-5 text-amber-400" />
              Chemical–Electrical Energy Explorer
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#050814] border border-white/10">
            <button
              type="button"
              onClick={() => {
                setCellMode('galvanic');
                setDeltaGInput(-212.3);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                cellMode === 'galvanic'
                  ? 'bg-amber-500 text-black'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Galvanic Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setCellMode('electrolytic');
                setDeltaGInput(285.8);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                cellMode === 'electrolytic'
                  ? 'bg-cyan-500 text-black'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Electrolytic Mode
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Interactive SVG Cell Diagram */}
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 540 240" className="w-full h-auto">
              {/* Top External Circuit Box */}
              <rect
                x="185"
                y="12"
                width="170"
                height="44"
                rx="10"
                fill={cellMode === 'galvanic' ? '#1e1b10' : '#09222c'}
                stroke={cellMode === 'galvanic' ? '#f59e0b' : '#22d3ee'}
                strokeWidth="2"
              />
              <text
                x="270"
                y="32"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11.5"
                fontWeight="bold"
              >
                {cellMode === 'galvanic' ? 'Load / Voltmeter (Output)' : 'DC Power Supply (Input)'}
              </text>
              <text
                x="270"
                y="47"
                textAnchor="middle"
                fill={cellMode === 'galvanic' ? '#fbbf24' : '#67e8f9'}
                fontSize="10.5"
                fontFamily="monospace"
              >
                {cellMode === 'galvanic'
                  ? 'Spontaneous e⁻: Anode → Cathode'
                  : 'Forced e⁻: (+) Anode → (−) Cathode'}
              </text>

              {/* Wires */}
              <path d="M 105 90 L 105 34 L 185 34" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <path d="M 435 90 L 435 34 L 355 34" fill="none" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Electron Flow Arrow */}
              <path
                d={cellMode === 'galvanic' ? 'M 125 24 L 175 24' : 'M 365 24 L 415 24'}
                fill="none"
                stroke={cellMode === 'galvanic' ? '#fbbf24' : '#22d3ee'}
                strokeWidth="2.5"
                markerEnd="url(#arrowHead)"
              />
              <defs>
                <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path
                    d="M0,0 L0,6 L7,3 z"
                    fill={cellMode === 'galvanic' ? '#fbbf24' : '#22d3ee'}
                  />
                </marker>
              </defs>
              <text
                x={cellMode === 'galvanic' ? 150 : 390}
                y="17"
                textAnchor="middle"
                fill={cellMode === 'galvanic' ? '#fbbf24' : '#22d3ee'}
                fontSize="10"
                fontWeight="bold"
              >
                e⁻ flow
              </text>

              {/* Left Compartment / Electrode (Anode) */}
              <rect x="45" y="95" width="120" height="120" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <rect x="47" y="135" width="116" height="78" rx="6" fill="rgba(56, 189, 248, 0.14)" />
              <rect x="93" y="84" width="24" height="105" rx="4" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="105" y="229" textAnchor="middle" fill="#f87171" fontSize="11.5" fontWeight="bold">
                ANODE ({cellMode === 'galvanic' ? '− Sign' : '+ Sign'})
              </text>
              <text x="105" y="124" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">
                Oxidation
              </text>

              {/* Right Compartment / Electrode (Cathode) */}
              <rect x="375" y="95" width="120" height="120" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <rect x="377" y="135" width="116" height="78" rx="6" fill="rgba(245, 158, 11, 0.14)" />
              <rect x="423" y="84" width="24" height="105" rx="4" fill="#b45309" stroke="#fcd34d" strokeWidth="1.5" />
              <text x="435" y="229" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="bold">
                CATHODE ({cellMode === 'galvanic' ? '+ Sign' : '− Sign'})
              </text>
              <text x="435" y="124" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="bold">
                Reduction
              </text>

              {/* Bridge / Electrolyte Separator */}
              <path
                d="M 155 155 L 155 110 L 385 110 L 385 155"
                fill="none"
                stroke={cellMode === 'galvanic' ? '#a78bfa' : '#475569'}
                strokeWidth={cellMode === 'galvanic' ? '14' : '2'}
                strokeDasharray={cellMode === 'galvanic' ? 'none' : '5 4'}
                strokeLinecap="round"
                opacity="0.7"
              />
              <text x="270" y="98" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                {cellMode === 'galvanic'
                  ? 'Salt Bridge (maintains electroneutrality)'
                  : 'Shared Electrolyte Bath (ion migration)'}
              </text>
            </svg>
          </div>

          {/* Interactive ΔG <-> E Thermodynamics Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">
                  Reaction <InlineMath math={String.raw`\Delta_r G\ (\text{kJ mol}^{-1})`} />
                </span>
                <span className="font-mono font-bold text-amber-300">
                  {deltaGInput.toFixed(1)} kJ mol⁻¹
                </span>
              </div>
              <input
                type="range"
                min={-450}
                max={450}
                step={2.5}
                value={deltaGInput}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setDeltaGInput(val);
                  setCellMode(val <= 0 ? 'galvanic' : 'electrolytic');
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-xs pt-1">
                <span className="text-slate-300 font-medium">
                  Electrons transferred (<InlineMath math="n" />)
                </span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setNElectrons(val)}
                      className={`px-2.5 py-0.5 rounded text-xs font-mono cursor-pointer border ${
                        nElectrons === val
                          ? 'bg-amber-500 text-black border-amber-400 font-bold'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">
                  Reversible EMF <InlineMath math={String.raw`E_{\text{cell}}`} />
                </div>
                <div
                  className={`text-xl font-bold font-mono mt-1 ${
                    impliedE_V >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {impliedE_V >= 0 ? '+' : ''}
                  {impliedE_V.toFixed(3)} V
                </div>
              </div>

              <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">
                  Process Regime
                </div>
                <div
                  className={`text-sm font-bold mt-1.5 ${
                    isSpontaneous ? 'text-amber-300' : 'text-cyan-300'
                  }`}
                >
                  {Math.abs(deltaGInput) < 0.5
                    ? 'Equilibrium (E = 0)'
                    : isSpontaneous
                    ? 'Spontaneous (Galvanic)'
                    : 'Non-spontaneous (Electrolytic)'}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {isSpontaneous
                ? `A negative Δ_rG (${deltaGInput.toFixed(1)} kJ mol⁻¹) yields a positive cell EMF (+${impliedE_V.toFixed(3)} V) capable of delivering electrical work.`
                : `A positive Δ_rG (+${deltaGInput.toFixed(1)} kJ mol⁻¹) means the reaction opposes spontaneous flow; at least ${Math.abs(impliedE_V).toFixed(3)} V must be applied externally to drive it.`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
