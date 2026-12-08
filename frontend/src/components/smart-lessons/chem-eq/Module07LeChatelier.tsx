import React, { useState } from 'react';
import { Sliders, Scale, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { evaluatePressureShiftQ, computeVantHoffK2 } from './chemEqEngine';

type DisturbanceType =
  | 'add_reactant'
  | 'remove_product'
  | 'compress_2x'
  | 'inert_const_V'
  | 'inert_const_P'
  | 'increase_T'
  | 'add_catalyst';

const DISTURBANCES: Record<
  DisturbanceType,
  { label: string; kChanges: boolean; directionForHaber: 'forward' | 'reverse' | 'none'; summary: string }
> = {
  add_reactant: {
    label: '+ Reactant N₂(g)',
    kChanges: false,
    directionForHaber: 'forward',
    summary: 'Q drops below K immediately; forward reaction consumes excess N₂ + 3H₂ to restore Q = K.',
  },
  remove_product: {
    label: '− Product NH₃(g)',
    kChanges: false,
    directionForHaber: 'forward',
    summary: 'Q drops below K immediately; reaction shifts forward to replenish NH₃.',
  },
  compress_2x: {
    label: 'Compress (V → V/2)',
    kChanges: false,
    directionForHaber: 'forward',
    summary: 'Since Δn_g = −2 < 0, Q_new = Q_old × 2^(−2) = ¼ K < K → shifts toward fewer gas moles (2 NH₃).',
  },
  inert_const_V: {
    label: '+ Argon (Const V)',
    kChanges: false,
    directionForHaber: 'none',
    summary: 'Partial pressures of reacting gases stay unchanged; Q = K → ZERO shift!',
  },
  inert_const_P: {
    label: '+ Argon (Const P)',
    kChanges: false,
    directionForHaber: 'reverse',
    summary: 'Container expands to hold P_tot constant, lowering partial pressures → shifts to MORE gas moles (reverse for Δn_g < 0).',
  },
  increase_T: {
    label: 'Heat (↑ T)',
    kChanges: true,
    directionForHaber: 'reverse',
    summary: 'Exothermic reaction (Δ_r H° < 0): by van’t Hoff, raising T lowers K below current Q → shifts reverse!',
  },
  add_catalyst: {
    label: '+ Fe Catalyst',
    kChanges: false,
    directionForHaber: 'none',
    summary: 'Lowers E_a equally for forward and reverse steps; k_f and k_r increase proportionally → K and composition unchanged!',
  },
};

export const Module07LeChatelier: React.FC = () => {
  const [disturbance, setDisturbance] = useState<DisturbanceType>('compress_2x');
  const [deltaNGas, setDeltaNGas] = useState<number>(-2);
  const [deltaHKJ, setDeltaHKJ] = useState<number>(-92.4);

  const d = DISTURBANCES[disturbance];
  const K0 = 4.0;
  const pressRes = evaluatePressureShiftQ(K0, 2.0, deltaNGas);
  const tHotK = computeVantHoffK2(K0, deltaHKJ, 298.15, 450).K2 ?? K0;

  let qImmediate = K0;
  let kAfter = K0;
  let computedDirection: 'forward' | 'reverse' | 'none' = d.directionForHaber;

  if (disturbance === 'add_reactant') {
    qImmediate = K0 * 0.5;
    computedDirection = 'forward';
  } else if (disturbance === 'remove_product') {
    qImmediate = K0 * 0.4;
    computedDirection = 'forward';
  } else if (disturbance === 'compress_2x') {
    qImmediate = pressRes.Q_new;
    computedDirection = pressRes.direction;
  } else if (disturbance === 'inert_const_P') {
    // Halving partial pressures is compression factor 0.5
    const expRes = evaluatePressureShiftQ(K0, 0.5, deltaNGas);
    qImmediate = expRes.Q_new;
    computedDirection = expRes.direction;
  } else if (disturbance === 'increase_T') {
    kAfter = tHotK;
    computedDirection = Math.abs(kAfter - K0) / K0 < 1e-6 ? 'none' : kAfter > K0 ? 'forward' : 'reverse';
  }

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Scale className="w-4 h-4" />
          7.1 Le Chatelier’s Principle Derived Rigorously from <InlineMath math="Q" /> vs <InlineMath math="K" />
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          When an equilibrium state is disturbed, comparing the perturbed reaction quotient <InlineMath math="Q_{\text{new}}" />{' '}
          against the equilibrium constant <InlineMath math="K" /> at that temperature eliminates all guesswork:
        </p>
        <BlockMath math={String.raw`\text{Uniform Volume Change } (P_i \to f P_i): \qquad Q_{\text{new}} = Q_{\text{old}}\,f^{\Delta n_g}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Because only <strong className="text-white">temperature</strong> alters <InlineMath math="K" /> (via
          van’t Hoff’s equation), concentration, pressure, and constant-volume vs constant-pressure inert gas
          perturbations operate purely by changing <InlineMath math="Q" /> relative to fixed <InlineMath math="K" />.
        </p>
      </section>

      {/* Lab 07: Le Chatelier's Principle Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 07 · Le Chatelier’s Principle Simulator
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Apply Real Perturbations (<InlineMath math="\Delta n_g, \Delta_r H^\circ" />) &amp; Watch <InlineMath math="Q \to K" /> Recovery
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(DISTURBANCES) as DisturbanceType[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDisturbance(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                disturbance === k
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {DISTURBANCES[k].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span>Gas Stoichiometry <InlineMath math="\Delta n_g" /></span>
              <span className="font-mono text-amber-300 font-bold">{deltaNGas}</span>
            </div>
            <input type="range" min={-2} max={2} step={1} value={deltaNGas} onChange={(e) => setDeltaNGas(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span>Reaction Enthalpy <InlineMath math="\Delta_r H^\circ" /></span>
              <span className="font-mono text-cyan-300 font-bold">{deltaHKJ.toFixed(1)} kJ/mol</span>
            </div>
            <input type="range" min={-100} max={100} step={20} value={deltaHKJ} onChange={(e) => setDeltaHKJ(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Stage 1: Initial Eq</div>
            <div className="text-sm font-bold text-white mt-1">Q_initial = K = {K0.toFixed(2)}</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
            <div className="text-[10px] text-amber-300 uppercase">Stage 2: Immediate Impulse</div>
            <div className="text-sm font-bold text-white mt-1">
              Q = {qImmediate.toFixed(2)} vs K = {kAfter.toPrecision(3)}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
            <div className="text-[10px] text-emerald-300 uppercase">Stage 3: Response</div>
            <div className="text-sm font-extrabold text-white mt-1 uppercase">
              {computedDirection === 'none' ? 'NO SHIFT (Q = K)' : `SHIFTS ${computedDirection}`}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 bg-white/[0.03] border border-white/10 rounded-xl p-3">
          <strong className="text-white">Thermodynamic Interpretation:</strong> {d.summary}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · Inert Gas Requires Constraint Check:</strong>{' '}
            At constant volume, adding <InlineMath math="\text{He/Ar}" /> raises total pressure without altering
            reacting gas partial pressures → <strong className="text-white">zero shift</strong>! At constant
            total pressure, volume expands, diluting all gases and favouring higher gas moles (<InlineMath math="\Delta n_g > 0" />).
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Only Temperature Changes <InlineMath math="K" />:</strong> Changing
            concentration, pressure, or catalyst leaves <InlineMath math="K" /> strictly constant; only{' '}
            <InlineMath math="T" /> moves <InlineMath math="K" /> according to the sign of <InlineMath math="\Delta_r H^\circ" />!
          </p>
        </div>
      </div>
    </div>
  );
};
