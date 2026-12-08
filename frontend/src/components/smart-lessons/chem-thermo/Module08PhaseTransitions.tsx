import React, { useState } from 'react';
import { Sliders, Thermometer, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

// 1 mol H2O from -20 °C (253.15 K) up to +130 °C (403.15 K)
// C_ice = 37.7 J/mol·K, Δ_fus H = 6.01 kJ/mol (at 0 °C), C_liq = 75.3 J/mol·K,
// Δ_vap H = 40.66 kJ/mol (at 100 °C), C_steam = 36.4 J/mol·K
function evaluateWaterHeatingCurve(qTotalKJ: number): {
  tempC: number;
  phase: string;
  meltFrac: number;
  vapFrac: number;
  stage: number;
} {
  const q1 = (37.7 * 20) / 1000; // 0.754 kJ (-20 to 0)
  const q2 = 6.01; // 6.764 kJ
  const q3 = (75.3 * 100) / 1000; // 7.530 kJ -> 14.294 kJ
  const q4 = 40.66; // -> 54.954 kJ

  if (qTotalKJ <= q1) {
    return {
      tempC: -20 + (qTotalKJ / q1) * 20,
      phase: 'Solid Ice Only',
      meltFrac: 0,
      vapFrac: 0,
      stage: 1,
    };
  }
  if (qTotalKJ <= q1 + q2) {
    return {
      tempC: 0,
      phase: 'Melting Plateau (Ice + Liquid Water)',
      meltFrac: (qTotalKJ - q1) / q2,
      vapFrac: 0,
      stage: 2,
    };
  }
  if (qTotalKJ <= q1 + q2 + q3) {
    return {
      tempC: ((qTotalKJ - q1 - q2) / q3) * 100,
      phase: 'Liquid Water Only',
      meltFrac: 1,
      vapFrac: 0,
      stage: 3,
    };
  }
  if (qTotalKJ <= q1 + q2 + q3 + q4) {
    return {
      tempC: 100,
      phase: 'Boiling Plateau (Liquid + Steam)',
      meltFrac: 1,
      vapFrac: (qTotalKJ - q1 - q2 - q3) / q4,
      stage: 4,
    };
  }
  const rem = qTotalKJ - (q1 + q2 + q3 + q4);
  return {
    tempC: 100 + (rem * 1000) / 36.4,
    phase: 'Superheated Steam Only',
    meltFrac: 1,
    vapFrac: 1,
    stage: 5,
  };
}

export const Module08PhaseTransitions: React.FC = () => {
  const [heatAddedKJ, setHeatAddedKJ] = useState<number>(10.0);
  const state = evaluateWaterHeatingCurve(heatAddedKJ);

  // Map (Q, T) for SVG heating curve
  const qMax = 58;
  const xOf = (q: number) => 42 + (Math.min(q, qMax) / qMax) * 290;
  const yOf = (t: number) => 165 - ((t + 25) / 170) * 135;

  const curveCoords: [number, number][] = [
    [0, -20],
    [0.754, 0],
    [6.764, 0],
    [14.294, 100],
    [54.954, 100],
    [58, 183],
  ];
  const polyPoints = curveCoords.map(([q, t]) => `${xOf(q).toFixed(1)},${yOf(t).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Thermometer className="w-4 h-4" />
          8.1 Enthalpies of Fusion, Vaporization &amp; Sublimation
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Phase transitions absorb or release latent enthalpy at constant temperature and pressure because
          added thermal energy breaks intermolecular attractions rather than increasing translational kinetic
          energy:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Fusion (<InlineMath math="\Delta_{\text{fus}}H^\circ" />)</div>
            <p className="text-slate-300">
              Solid <InlineMath math="\to" /> Liquid at normal melting point. For water:{' '}
              <InlineMath math={String.raw`+6.01\text{ kJ mol}^{-1}`} /> at <InlineMath math="273.15\text{ K}" />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Vaporization (<InlineMath math="\Delta_{\text{vap}}H^\circ" />)</div>
            <p className="text-slate-300">
              Liquid <InlineMath math="\to" /> Gas at boiling point. Always larger than fusion; water:{' '}
              <InlineMath math={String.raw`+40.66\text{ kJ mol}^{-1}`} /> at <InlineMath math="373.15\text{ K}" />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Sublimation (<InlineMath math="\Delta_{\text{sub}}H^\circ" />)</div>
            <p className="text-slate-300">
              Direct Solid <InlineMath math="\to" /> Gas. By Hess’s Law at matching <InlineMath math="T" />:
            </p>
            <BlockMath math={String.raw`\Delta_{\text{sub}}H^\circ = \Delta_{\text{fus}}H^\circ + \Delta_{\text{vap}}H^\circ`} />
          </div>
        </div>
      </section>

      {/* Lab 08: Phase Change Enthalpy Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 08 · Phase Change Enthalpy Explorer (1 mol H₂O)
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Follow the 5-Segment Heating Curve &amp; Isothermal Latent Plateaus
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 360 195" className="w-full h-auto">
              <line x1="42" y1="20" x2="42" y2="168" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="168" x2="340" y2="168" stroke="#64748B" strokeWidth="1.5" />
              <text x="8" y="28" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
                T(°C)
              </text>
              <text x="190" y="186" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
                Heat Added q_P (kJ per mol H₂O)
              </text>

              {/* Dashed guides for 0 °C and 100 °C */}
              <line x1="42" y1={yOf(0)} x2="335" y2={yOf(0)} stroke="#334155" strokeDasharray="3 3" />
              <text x="20" y={yOf(0) + 3} fill="#38BDF8" fontSize="9" fontFamily="monospace">0°</text>
              <line x1="42" y1={yOf(100)} x2="335" y2={yOf(100)} stroke="#334155" strokeDasharray="3 3" />
              <text x="12" y={yOf(100) + 3} fill="#FBBF24" fontSize="9" fontFamily="monospace">100°</text>

              <polyline fill="none" stroke="#38BDF8" strokeWidth="3" points={polyPoints} />
              <circle
                cx={xOf(heatAddedKJ)}
                cy={yOf(state.tempC)}
                r="6"
                fill="#F59E0B"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text x={xOf(6.764)} y={yOf(0) - 8} fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
                Δ_fus H = 6.01 kJ
              </text>
              <text x={xOf(34)} y={yOf(100) - 8} textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="monospace">
                Δ_vap H = 40.66 kJ
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span>Total Heat Input <InlineMath math="q_P" /></span>
                <span className="font-mono text-amber-300 font-bold">{heatAddedKJ.toFixed(1)} kJ</span>
              </div>
              <input
                type="range"
                min={0}
                max={58}
                step={0.5}
                value={heatAddedKJ}
                onChange={(e) => setHeatAddedKJ(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Temperature:</span>
                <span className="text-white font-bold">{state.tempC.toFixed(1)} °C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Regime:</span>
                <span className="text-cyan-300 font-bold text-right">{state.phase}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Liquid / Vapor:</span>
                <span className="text-emerald-300 font-bold">
                  {(state.meltFrac * 100).toFixed(0)}% melted · {(state.vapFrac * 100).toFixed(0)}% boiled
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Why <InlineMath math="\Delta_{\text{vap}}H \gg \Delta_{\text{fus}}H" />:</strong>{' '}
            Melting only loosens rigid crystal order (molecules remain close), whereas vaporization completely
            separates molecules against cohesive forces and expands volume ~1600× against atmospheric pressure.
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · Zero ΔT ≠ Zero Heat:</strong> Along a phase-change
            plateau, temperature remains constant (<InlineMath math="\Delta T = 0" />) while{' '}
            <InlineMath math="q_P = n\Delta_{\text{trans}}H" /> flows in, increasing both enthalpy and entropy.
          </p>
        </div>
      </div>
    </div>
  );
};
