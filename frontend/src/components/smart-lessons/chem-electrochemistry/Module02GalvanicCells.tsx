import React, { useState } from 'react';
import { BatteryCharging, Info, Layers, ArrowRight } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { evaluateDaniellOpposition } from './chemElectrochemistryEngine';

export const Module02GalvanicCells: React.FC = () => {
  const [opposingVoltage, setOpposingVoltage] = useState<number>(0.6);
  const [saltBridgePresent, setSaltBridgePresent] = useState<boolean>(true);

  const state = evaluateDaniellOpposition(opposingVoltage, 1.10);

  return (
    <div className="space-y-6">
      {/* Architecture & LOAN Principle */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Daniell Cell Architecture &amp; IUPAC Cell Notation
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          In the classic <strong className="text-amber-300">Daniell cell</strong>, a zinc strip dips into{' '}
          <InlineMath math={String.raw`\text{ZnSO}_4(aq)`} /> and a copper strip dips into{' '}
          <InlineMath math={String.raw`\text{CuSO}_4(aq)`} />. At standard <InlineMath math={String.raw`1\ \text{M}`} /> concentrations and{' '}
          <InlineMath math={String.raw`298\ \text{K}`} />, the spontaneous cell potential is <InlineMath math={String.raw`E^\circ_{\text{cell}} = 1.10\ \text{V}`} />:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
              Left Half-Cell — LOAN (Left • Oxidation • Anode • Negative)
            </div>
            <BlockMath math={String.raw`\text{Zn}(s) \longrightarrow \text{Zn}^{2+}(aq) + 2e^-`} />
            <p className="text-xs text-slate-400">
              Zinc rod gradually loses mass as <InlineMath math={String.raw`\text{Zn}^{2+}`} /> enters solution; two electrons remain on the Zn rod making it negative.
            </p>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
              Right Half-Cell — Reduction • Cathode • Positive
            </div>
            <BlockMath math={String.raw`\text{Cu}^{2+}(aq) + 2e^- \longrightarrow \text{Cu}(s)`} />
            <p className="text-xs text-slate-400">
              <InlineMath math={String.raw`\text{Cu}^{2+}`} /> ions plate onto the copper strip as pure copper; blue solution fades as <InlineMath math={String.raw`[\text{Cu}^{2+}]`} /> drops.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
            IUPAC Symbolic Line Representation
          </div>
          <BlockMath math={String.raw`\text{Zn}(s)\ \big|\ \text{Zn}^{2+}(c_1)\ \big|\!\big|\ \text{Cu}^{2+}(c_2)\ \big|\ \text{Cu}(s)`} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300 pt-1">
            <div className="bg-[#060916] rounded-lg p-2.5 border border-white/10">
              Single vertical bar <InlineMath math="|" /> denotes a phase boundary (solid electrode / aqueous electrolyte).
            </div>
            <div className="bg-[#060916] rounded-lg p-2.5 border border-white/10">
              Double vertical bar <InlineMath math={String.raw`||`} /> denotes the salt bridge minimizing liquid junction potential.
            </div>
            <div className="bg-[#060916] rounded-lg p-2.5 border border-white/10">
              Anode compartment is always written on the <strong className="text-white">left</strong>; cathode on the <strong className="text-white">right</strong>.
            </div>
          </div>
        </div>
      </section>

      {/* Salt Bridge Role */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-white font-heading">
          <Layers className="w-5 h-5 text-cyan-400" />
          2.2 Why a Salt Bridge Is Essential (Electroneutrality &amp; Liquid Junction)
        </div>
        <p className="text-[14px] text-[#CBD5E1] leading-relaxed">
          Without ionic migration between beakers, oxidation generates excess positive <InlineMath math={String.raw`\text{Zn}^{2+}`} /> in the anode beaker while reduction leaves excess unneutralized <InlineMath math={String.raw`\text{SO}_4^{2-}`} /> in the cathode beaker. Within microseconds, this charge buildup halts electron flow completely.
        </p>
        <p className="text-[14px] text-[#CBD5E1] leading-relaxed">
          A concentrated agar-gel tube containing an <strong className="text-white">inert electrolyte</strong> whose cation and anion have nearly equal ionic mobilities (typically <InlineMath math={String.raw`\text{KCl}`} />, <InlineMath math={String.raw`\text{KNO}_3`} />, or <InlineMath math={String.raw`\text{NH}_4\text{NO}_3`} />) performs two vital jobs:
          (1) anions (<InlineMath math={String.raw`\text{NO}_3^-`} />) migrate into the anode half-cell and cations (<InlineMath math={String.raw`\text{K}^+`} />) into the cathode half-cell to preserve electrical neutrality, and
          (2) matching mobilities (<InlineMath math={String.raw`\lambda^\circ_{\text{K}^+} \approx \lambda^\circ_{\text{Cl}^-}`} />) keep the <strong className="text-cyan-300">liquid junction potential</strong> near zero.
          (Note: Avoid <InlineMath math={String.raw`\text{KCl}`} /> if either compartment contains <InlineMath math={String.raw`\text{Ag}^+`} />, <InlineMath math={String.raw`\text{Pb}^{2+}`} />, or <InlineMath math={String.raw`\text{Hg}_2^{2+}`} /> because insoluble chlorides precipitate!)
        </p>
      </section>

      {/* Interactive Lab 02: Interactive Daniell Cell Simulator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 02
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <BatteryCharging className="w-5 h-5 text-amber-400" />
              Interactive Daniell Cell Simulator (Opposing Voltage &amp; Salt Bridge)
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setSaltBridgePresent(!saltBridgePresent)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
              saltBridgePresent
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
            }`}
          >
            Salt Bridge: {saltBridgePresent ? 'Connected (Closed Circuit)' : 'Removed (Open Circuit)'}
          </button>
        </div>

        {/* Opposing Potential Slider */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300 font-medium">
              External Opposing Potential <InlineMath math={String.raw`V_{\text{ext}}`} /> vs <InlineMath math={String.raw`E^\circ_{\text{Daniell}} = 1.10\ \text{V}`} />
            </span>
            <span className="font-mono font-bold text-amber-300">
              V_ext = {opposingVoltage.toFixed(2)} V
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={2.2}
            step={0.05}
            value={opposingVoltage}
            onChange={(e) => setOpposingVoltage(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'No opposing V (0.00 V)', val: 0.0 },
              { label: 'Galvanic (0.60 V < 1.10 V)', val: 0.6 },
              { label: 'Null Equilibrium (1.10 V)', val: 1.1 },
              { label: 'Reversed Electrolysis (1.70 V > 1.10 V)', val: 1.7 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setOpposingVoltage(preset.val)}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-slate-300 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Live SVG + Status Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 540 245" className="w-full h-auto">
              {/* External Voltage Box */}
              <rect x="195" y="12" width="150" height="40" rx="8" fill="#111827" stroke="#fbbf24" strokeWidth="1.5" />
              <text x="270" y="30" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">
                V_ext = {opposingVoltage.toFixed(2)} V
              </text>
              <text x="270" y="44" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace">
                {!saltBridgePresent
                  ? 'OPEN CIRCUIT (I = 0)'
                  : state.mode === 'galvanic'
                  ? `Net +${state.netDriving_V.toFixed(2)} V (Galvanic)`
                  : state.mode === 'equilibrium_null'
                  ? 'NULL BALANCE (I = 0)'
                  : `Reversed +${state.netDriving_V.toFixed(2)} V (Electrolytic)`}
              </text>

              {/* Wires */}
              <path d="M 105 90 L 105 32 L 195 32" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <path d="M 435 90 L 435 32 L 345 32" fill="none" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Left Beaker (Zn) */}
              <rect x="45" y="95" width="130" height="125" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <rect x="47" y="135" width="126" height="83" rx="6" fill="rgba(148, 163, 184, 0.14)" />
              <rect x="93" y="84" width="24" height="105" rx="4" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
              <text x="110" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="bold">
                Zn | Zn²⁺ (1 M)
              </text>

              {/* Right Beaker (Cu) */}
              <rect x="365" y="95" width="130" height="125" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <rect x="367" y="135" width="126" height="83" rx="6" fill="rgba(56, 189, 248, 0.25)" />
              <rect x="423" y="84" width="24" height="105" rx="4" fill="#b45309" stroke="#fbbf24" strokeWidth="1.5" />
              <text x="430" y="236" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold">
                Cu²⁺ (1 M) | Cu
              </text>

              {/* Salt Bridge */}
              {saltBridgePresent ? (
                <>
                  <path
                    d="M 152 162 L 152 108 L 388 108 L 388 162"
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="16"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <text x="270" y="112" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">
                    KNO₃ Salt Bridge
                  </text>
                  {state.mode !== 'equilibrium_null' && (
                    <text x="270" y="95" textAnchor="middle" fill="#c4b5fd" fontSize="10">
                      {state.mode === 'galvanic'
                        ? '← NO₃⁻ to Zn beaker   |   K⁺ to Cu beaker →'
                        : '→ K⁺ to Zn beaker   |   NO₃⁻ to Cu beaker ←'}
                    </text>
                  )}
                </>
              ) : (
                <text x="270" y="128" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="bold">
                  ✕ Salt Bridge Removed — Charge Polarization Halts Flow!
                </text>
              )}

              {/* Flow indicator */}
              {saltBridgePresent && state.mode !== 'equilibrium_null' && (
                <text x="270" y="74" textAnchor="middle" fill={state.mode === 'galvanic' ? '#34d399' : '#22d3ee'} fontSize="11" fontWeight="bold">
                  {state.mode === 'galvanic'
                    ? 'e⁻: Zn ─────────▶ Cu   (Conventional I: Cu → Zn)'
                    : 'e⁻: Zn ◀───────── Cu   (Conventional I: Zn → Cu)'}
                </text>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
              <div className="text-[11px] font-mono uppercase text-slate-400">Active Operating Regime</div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                {!saltBridgePresent ? (
                  <span className="text-rose-300">Open Circuit — Zero Net Current</span>
                ) : state.mode === 'galvanic' ? (
                  <span className="text-emerald-300">Spontaneous Galvanic Cell (V_ext &lt; 1.10 V)</span>
                ) : state.mode === 'equilibrium_null' ? (
                  <span className="text-amber-300">Exact Equilibrium Balance (V_ext = 1.10 V)</span>
                ) : (
                  <span className="text-cyan-300">Electrolytic Reversal (V_ext &gt; 1.10 V)</span>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Electron Flow:</span>
                <span className="font-mono text-white font-semibold">
                  {saltBridgePresent ? state.electronFlow : 'Halted (0 A)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Conventional Current:</span>
                <span className="font-mono text-amber-300 font-semibold">
                  {saltBridgePresent ? state.currentDirection : '0 A'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/5">
                <span className="text-slate-400">Zinc Electrode:</span>
                <span className="text-right text-slate-200">
                  {saltBridgePresent ? state.znChange : 'No net reaction'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Copper Electrode:</span>
                <span className="text-right text-slate-200">
                  {saltBridgePresent ? state.cuChange : 'No net reaction'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-cyan-500/[0.06] border border-cyan-500/20 p-3 text-xs text-slate-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <span>
                Notice the physics of <strong className="text-white">recharging any secondary battery</strong>: applying <InlineMath math={String.raw`V_{\text{ext}} > E_{\text{cell}}`} /> reverses both electron direction and electrode chemistry!
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
