import React, { useState } from 'react';
import { Sliders, Sparkles, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeGasExpansionEntropy,
  computeIdealMixingEntropy,
  computeMicrostates,
  computePhaseTransitionEntropy,
  computeUniverseEntropy,
} from './chemThermoEngine';

type EntropyMode = 'expansion' | 'mixing' | 'microstates' | 'phase';

export const Module10EntropySecondLaw: React.FC = () => {
  const [mode, setMode] = useState<EntropyMode>('expansion');
  const [vRatio, setVRatio] = useState<number>(2.0);
  const [nA, setNA] = useState<number>(1.0);
  const [nB, setNB] = useState<number>(1.0);
  const [identicalGases, setIdenticalGases] = useState<boolean>(false);
  const [sitesM, setSitesM] = useState<number>(12);
  const [particlesN, setParticlesN] = useState<number>(4);
  const [deltaHPhase, setDeltaHPhase] = useState<number>(6.01);
  const [tPhaseK, setTPhaseK] = useState<number>(273.15);

  const deltaSExp = computeGasExpansionEntropy(1.0, 1.0, vRatio);
  const deltaSMix = computeIdealMixingEntropy(nA, nB, identicalGases);
  const micro = computeMicrostates(sitesM, particlesN);
  const deltaSPhase = computePhaseTransitionEntropy(deltaHPhase, tPhaseK);
  const univPhase = computeUniverseEntropy(deltaSPhase, deltaHPhase, tPhaseK);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          10.1 Spontaneity, Entropy (<InlineMath math="S" />) &amp; Second Law of Thermodynamics
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Enthalpy alone cannot explain why ice melts at <InlineMath math="298\text{ K}" /> or why{' '}
          <InlineMath math="\text{NH}_4\text{NO}_3" /> dissolves endothermically. A second state function—
          <strong className="text-white">entropy (<InlineMath math="S" />)</strong>—quantifies energy
          dispersal and the multiplicity of accessible microscopic arrangements (<InlineMath math="\Omega" />):
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="text-xs font-bold text-cyan-300 uppercase">Statistical &amp; Thermodynamic Definitions</div>
            <BlockMath math={String.raw`S = k_B \ln \Omega, \qquad dS = \frac{\delta q_{\text{rev}}}{T}`} />
            <p className="text-xs text-slate-300">
              For an ideal gas undergoing <InlineMath math="(V_i, T_i) \to (V_f, T_f)" />:
            </p>
            <BlockMath math={String.raw`\Delta S = nC_{V,m}\ln\!\left(\frac{T_f}{T_i}\right) + nR\ln\!\left(\frac{V_f}{V_i}\right)`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="text-xs font-bold text-emerald-300 uppercase">Second Law Criterion</div>
            <BlockMath math={String.raw`\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}} > 0`} />
            <p className="text-xs text-slate-300">
              When surroundings sit at constant <InlineMath math="T, P" />, heat leaving the system gives{' '}
              <InlineMath math={String.raw`\Delta S_{\text{surr}} = -\Delta H_{\text{sys}} / T`} />!
            </p>
          </div>
        </div>
      </section>

      {/* Lab 10: 4-Mode Molecular Entropy Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 10 · Molecular Entropy Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Explore Gas Expansion, Mixing, Exact Microstates <InlineMath math="\Omega" /> &amp; Phase Equilibrium
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['expansion', 'Expansion'],
                ['mixing', 'Gas Mixing'],
                ['microstates', 'Microstates Ω'],
                ['phase', 'Phase ΔS = ΔH/T'],
              ] as [EntropyMode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
          {mode === 'expansion' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Isothermal Volume Ratio <InlineMath math="V_f / V_i" /> (for 1 mol ideal gas)</span>
                  <span className="font-mono text-amber-300 font-bold">{vRatio.toFixed(1)}×</span>
                </div>
                <input type="range" min={0.5} max={5.0} step={0.5} value={vRatio} onChange={(e) => setVRatio(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">System Entropy Change ΔS_sys</div>
                  <div className={`text-lg font-extrabold mt-0.5 ${deltaSExp >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {deltaSExp >= 0 ? '+' : ''}
                    {deltaSExp.toFixed(3)} J/K
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Free Expansion (<InlineMath math="q=0 \implies \Delta S_{\text{surr}}=0" />)</div>
                  <div className="text-sm font-bold text-cyan-300 mt-1">
                    ΔS_univ = ΔS_sys = {deltaSExp >= 0 ? '+' : ''}
                    {deltaSExp.toFixed(3)} J/K
                  </div>
                </div>
              </div>
            </div>
          )}

          {mode === 'mixing' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Moles Gas A</span>
                    <span className="font-mono text-cyan-300 font-bold">{nA.toFixed(1)} mol</span>
                  </div>
                  <input type="range" min={0.5} max={3.0} step={0.5} value={nA} onChange={(e) => setNA(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Moles Gas B</span>
                    <span className="font-mono text-amber-300 font-bold">{nB.toFixed(1)} mol</span>
                  </div>
                  <input type="range" min={0.5} max={3.0} step={0.5} value={nB} onChange={(e) => setNB(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
              </div>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={identicalGases}
                  onChange={(e) => setIdenticalGases(e.target.checked)}
                  className="accent-amber-400"
                />
                <span>Toggle <strong className="text-white">Identical Species (A = B)</strong> — Gibbs Paradox check</span>
              </label>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono">
                <div className="text-[10px] uppercase text-emerald-300">Entropy of Mixing Δ_mix S</div>
                <div className="text-lg font-extrabold text-white mt-0.5">
                  +{deltaSMix.toFixed(3)} J/K {identicalGases ? '(Zero for identical gases at equal T, P!)' : ''}
                </div>
              </div>
            </div>
          )}

          {mode === 'microstates' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Lattice Sites <InlineMath math="M" /></span>
                    <span className="font-mono text-cyan-300 font-bold">{sitesM}</span>
                  </div>
                  <input type="range" min={6} max={24} step={2} value={sitesM} onChange={(e) => setSitesM(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Particles <InlineMath math="N" /></span>
                    <span className="font-mono text-amber-300 font-bold">{Math.min(particlesN, sitesM)}</span>
                  </div>
                  <input type="range" min={1} max={12} step={1} value={particlesN} onChange={(e) => setParticlesN(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Exact Microstates Ω = C(M, N)</div>
                  <div className="text-lg font-extrabold text-amber-300 mt-0.5">{micro.omega.toString()}</div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Configurational ln Ω</div>
                  <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{micro.lnOmega.toFixed(3)}</div>
                </div>
              </div>
            </div>
          )}

          {mode === 'phase' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span><InlineMath math="\Delta_{\text{trans}}H^\circ" /> (kJ/mol)</span>
                    <span className="font-mono text-amber-300 font-bold">{deltaHPhase.toFixed(2)} kJ/mol</span>
                  </div>
                  <input type="range" min={1} max={45} step={0.5} value={deltaHPhase} onChange={(e) => setDeltaHPhase(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Transition <InlineMath math="T_{\text{trans}}" /> (K)</span>
                    <span className="font-mono text-cyan-300 font-bold">{tPhaseK.toFixed(2)} K</span>
                  </div>
                  <input type="range" min={150} max={500} step={5} value={tPhaseK} onChange={(e) => setTPhaseK(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Δ_trans S° = ΔH / T</div>
                  <div className="text-lg font-extrabold text-emerald-300 mt-0.5">
                    +{deltaSPhase.toFixed(2)} J/mol·K
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-slate-400">Reversible Coexistence Balance</div>
                  <div className="text-sm font-bold text-cyan-300 mt-1">
                    ΔS_univ = {univPhase.deltaS_univ_J_K.toFixed(2)} J/K
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Quick Sign Predictor for Reactions:</strong> Count{' '}
            <InlineMath math="\Delta n_g = \sum n_{\text{prod}(g)} - \sum n_{\text{react}(g)}" />. If gases are
            generated (<InlineMath math="\Delta n_g > 0" />), <InlineMath math="\Delta_r S^\circ > 0" />; if
            gases are consumed (<InlineMath math="\Delta n_g < 0" />), <InlineMath math="\Delta_r S^\circ < 0" />.
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · ΔS_system &lt; 0 Can Still Be Spontaneous:</strong>{' '}
            Liquid water freezes spontaneously below <InlineMath math="0\,^\circ\text{C}" /> even though{' '}
            <InlineMath math="\Delta S_{\text{sys}} < 0" />, because exothermic heat released makes{' '}
            <InlineMath math="\Delta S_{\text{surr}} > |\Delta S_{\text{sys}}|" /> so{' '}
            <InlineMath math="\Delta S_{\text{univ}} > 0" />!
          </p>
        </div>
      </div>
    </div>
  );
};
