'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Flame,
  Gauge,
  Zap,
  Sparkles,
  Layers,
  Activity,
  RotateCw,
  Undo2,
  Crown,
  Play,
  RotateCcw,
  ArrowRight
} from 'lucide-react';

/* ── KaTeX Math Expressions ────────────────────────────────────────────────── */

export function MathExpression({ expr, className = '' }: { expr: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <div
      className={`overflow-x-auto py-1 text-center font-serif ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ expr, className = '' }: { expr: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <span
      className={`inline-block font-serif ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Visual 1: First Law Energy Balance Piston Cylinder ──────────────────── */
export function FirstLawEnergyBalanceVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            First Law of Thermodynamics Energy Balance
          </span>
        </div>
        <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
          Q = ΔU + W
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-3 border border-white/[0.06]">
        <svg viewBox="0 0 460 140" className="w-full h-auto max-h-[150px]" fill="none">
          {/* Cylinder Walls */}
          <rect x="70" y="25" width="160" height="85" rx="3" fill="#0D111A" stroke="#475569" strokeWidth="2" />

          {/* Piston Head */}
          <rect x="170" y="28" width="16" height="79" rx="2" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
          {/* Piston Rod */}
          <rect x="186" y="60" width="75" height="15" rx="2" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />

          {/* Gas Particles inside chamber */}
          <circle cx="95" cy="50" r="3" fill="#38BDF8" />
          <circle cx="120" cy="70" r="3" fill="#38BDF8" />
          <circle cx="145" cy="45" r="3" fill="#38BDF8" />
          <circle cx="105" cy="85" r="3" fill="#38BDF8" />
          <circle cx="135" cy="90" r="3" fill="#38BDF8" />
          <circle cx="155" cy="65" r="3" fill="#38BDF8" />

          {/* Text Labels inside Chamber */}
          <text x="120" y="40" fill="#38BDF8" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Gas System
          </text>
          <text x="120" y="100" fill="#94A3B8" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
            U = (f/2) nRT
          </text>

          {/* Heat Inflow Arrow Q */}
          <path d="M 120 135 L 120 115 M 115 122 L 120 115 L 125 122" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <text x="120" y="137" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Heat Input Q &gt; 0
          </text>

          {/* Work Outflow Arrow W */}
          <path d="M 265 67 L 310 67 M 302 62 L 310 67 L 302 72" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <text x="290" y="58" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Work W = ∫ P dV
          </text>

          {/* Right Energy accounting block */}
          <g transform="translate(330, 20)">
            <rect x="0" y="0" width="120" height="95" rx="6" fill="#0B0D14" stroke="#ffffff15" />
            <text x="60" y="16" fill="#C084FC" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              ENERGY BALANCE
            </text>
            <text x="12" y="36" fill="#F87171" fontSize="7.5" fontFamily="monospace">• Q: Heat In (+)</text>
            <text x="12" y="52" fill="#FBBF24" fontSize="7.5" fontFamily="monospace">• W: Expansion (+)</text>
            <text x="12" y="68" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">• ΔU: State Func</text>
            <text x="60" y="86" fill="#A855F7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              ∮ dU = 0 (Cycle)
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-purple-400 font-mono text-[10px] uppercase block">
            First Law Formulation:
          </strong>
          <MathExpression expr="Q = \Delta U + W, \quad dQ = dU + P\,dV" className="text-purple-300 text-xs" />
          <p className="text-[10px] text-slate-400">
            Internal energy <InlineMath expr="\Delta U = n C_v \Delta T" /> depends strictly on initial and final temperatures, independent of path.
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-amber-400 font-mono text-[10px] uppercase block">
            State vs Path Functions:
          </strong>
          <p className="text-[10.5px] leading-relaxed">
            • <strong className="text-white">State Functions:</strong> <InlineMath expr="P, V, T, U, S" /> (exact differentials, <InlineMath expr="\oint dU = 0" />).
            <br />
            • <strong className="text-white">Path Functions:</strong> <InlineMath expr="Q, W" /> (inexact differentials <InlineMath expr="\delta Q, \delta W" />).
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: Thermodynamic Processes P-V Indicator Comparison ─────────── */
export function ThermodynamicProcessesPVVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            P-V Process Slopes &amp; Work Enclosures
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Slope Ratio = γ
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 160" className="w-full h-auto max-h-[170px]" fill="none">
          {/* Axes */}
          <line x1="45" y1="135" x2="430" y2="135" stroke="#64748B" strokeWidth="1.2" />
          <line x1="45" y1="135" x2="45" y2="15" stroke="#64748B" strokeWidth="1.2" />
          <text x="430" y="148" fill="#94A3B8" fontSize="8.5" textAnchor="end" fontFamily="monospace">Volume V →</text>
          <text x="40" y="15" fill="#94A3B8" fontSize="8.5" textAnchor="end" fontFamily="monospace">Pressure P</text>

          {/* Common Starting State A (P0, V0) */}
          <circle cx="100" cy="45" r="4" fill="#F59E0B" />
          <text x="100" y="35" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            A (P₀, V₀)
          </text>

          {/* 1. Isobaric Path A -> 1 (Horizontal) */}
          <path d="M 100 45 L 350 45" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="355" y="48" fill="#38BDF8" fontSize="8" fontWeight="bold" fontFamily="monospace">1. Isobaric (P = const)</text>

          {/* 2. Isothermal Path A -> 2 (Hyperbolic, slope -P/V) */}
          <path d="M 100 45 C 160 55 240 80 320 95" stroke="#10B981" strokeWidth="2.5" />
          <text x="325" y="97" fill="#10B981" fontSize="8" fontWeight="bold" fontFamily="monospace">2. Isothermal (PV = const)</text>

          {/* 3. Adiabatic Path A -> 3 (Steeper curve, slope -γP/V) */}
          <path d="M 100 45 C 140 65 200 115 280 125" stroke="#F43F5E" strokeWidth="2.5" />
          <text x="285" y="125" fill="#F43F5E" fontSize="8" fontWeight="bold" fontFamily="monospace">3. Adiabatic (PV^γ = const)</text>

          {/* 4. Isochoric Path A -> 4 (Vertical downward) */}
          <path d="M 100 45 L 100 135" stroke="#A855F7" strokeWidth="2.5" />
          <text x="105" y="128" fill="#C084FC" fontSize="7.5" fontWeight="bold" fontFamily="monospace">4. Isochoric (V = const, W = 0)</text>

          {/* Slope comparison annotation */}
          <g transform="translate(280, 10)">
            <rect x="0" y="0" width="145" height="40" rx="4" fill="#0B0D14" stroke="#ffffff10" />
            <text x="72" y="14" fill="#F59E0B" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              SLOPE COMPARISON
            </text>
            <text x="72" y="28" fill="#94A3B8" fontSize="7" textAnchor="middle" fontFamily="monospace">
              |dP/dV|_adiab = γ |dP/dV|_isotherm
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
        <div className="p-2 rounded bg-sky-500/10 border border-sky-500/20">
          <span className="text-sky-300 font-bold block">Isobaric</span>
          <span className="text-[10px] text-slate-300">W = P(V₂ - V₁)</span>
        </div>
        <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-emerald-300 font-bold block">Isothermal</span>
          <span className="text-[10px] text-slate-300">W = nRT ln(V₂/V₁)</span>
        </div>
        <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20">
          <span className="text-rose-300 font-bold block">Adiabatic</span>
          <span className="text-[10px] text-slate-300">W = Δ(PV)/(1-γ)</span>
        </div>
        <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
          <span className="text-purple-300 font-bold block">Isochoric</span>
          <span className="text-[10px] text-slate-300">W = 0 (No area)</span>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Carnot Cycle 4-Stage Reversible Engine ───────────────────── */
export function CarnotCycleIndicatorVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            The 4-Stage Reversible Carnot Cycle
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          η = 1 - T_C / T_H
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 150" className="w-full h-auto max-h-[160px]" fill="none">
          {/* Axes */}
          <line x1="45" y1="130" x2="430" y2="130" stroke="#64748B" strokeWidth="1" />
          <line x1="45" y1="130" x2="45" y2="15" stroke="#64748B" strokeWidth="1" />
          <text x="430" y="142" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">Volume V →</text>
          <text x="40" y="15" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">P</text>

          {/* Enclosed Carnot Loop Path */}
          <path
            d="M 90 35 C 130 45 170 58 210 65 C 240 85 270 110 300 120 C 250 115 190 105 140 95 C 120 75 105 55 90 35 Z"
            fill="#F59E0B"
            fillOpacity="0.12"
            stroke="#F59E0B"
            strokeWidth="2"
          />

          {/* Vertices */}
          {/* A */}
          <circle cx="90" cy="35" r="3.5" fill="#EF4444" />
          <text x="82" y="32" fill="#EF4444" fontSize="8.5" fontWeight="bold" fontFamily="monospace">A</text>
          {/* B */}
          <circle cx="210" cy="65" r="3.5" fill="#38BDF8" />
          <text x="218" y="62" fill="#38BDF8" fontSize="8.5" fontWeight="bold" fontFamily="monospace">B</text>
          {/* C */}
          <circle cx="300" cy="120" r="3.5" fill="#10B981" />
          <text x="308" y="122" fill="#10B981" fontSize="8.5" fontWeight="bold" fontFamily="monospace">C</text>
          {/* D */}
          <circle cx="140" cy="95" r="3.5" fill="#A855F7" />
          <text x="130" y="103" fill="#A855F7" fontSize="8.5" fontWeight="bold" fontFamily="monospace">D</text>

          {/* Stage 1: Isothermal expansion at TH */}
          <text x="150" y="44" fill="#EF4444" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            1. Isotherm T_H (Q_H in)
          </text>
          {/* Stage 2: Adiabatic expansion */}
          <text x="265" y="85" fill="#38BDF8" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            2. Adiabat (T_H → T_C)
          </text>
          {/* Stage 3: Isothermal compression at TC */}
          <text x="220" y="112" fill="#10B981" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            3. Isotherm T_C (Q_C out)
          </text>
          {/* Stage 4: Adiabatic compression */}
          <text x="100" y="75" fill="#A855F7" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            4. Adiabat (T_C → T_H)
          </text>

          {/* Center enclosed work text */}
          <text x="185" y="82" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Net Work W
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-amber-400 font-mono text-[10px] uppercase block">
            Carnot Efficiency Theorem:
          </strong>
          <MathExpression
            expr="\eta = 1 - \frac{Q_C}{Q_H} = 1 - \frac{T_C}{T_H} = \frac{T_H - T_C}{T_H}"
            className="text-amber-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            Efficiency depends strictly on reservoir temperatures <InlineMath expr="T_H" /> and <InlineMath expr="T_C" /> in Kelvin, completely independent of the working substance.
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-emerald-400 font-mono text-[10px] uppercase block">
            Reverse Carnot Refrigerator (COP):
          </strong>
          <MathExpression
            expr="\beta = \frac{Q_C}{W} = \frac{T_C}{T_H - T_C}, \\quad \alpha_{\\text{heat pump}} = 1 + \\beta"
            className="text-emerald-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            As cold space gets colder (<InlineMath expr="T_C \downarrow" />), the work required to extract each joule of heat escalates rapidly.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Simulator 1: Thermodynamic Process Calculator ───────────── */
export function InteractiveThermodynamicProcessSimulator() {
  const [processType, setProcessType] = useState<'isothermal' | 'adiabatic' | 'isobaric' | 'isochoric'>('isothermal');
  const [n, setN] = useState<number>(1.0); // moles
  const [T1, setT1] = useState<number>(300); // Kelvin
  const [V1, setV1] = useState<number>(2.0); // Liters
  const [V2, setV2] = useState<number>(6.0); // Liters
  const [gamma, setGamma] = useState<number>(1.4); // Diatomic default

  const R = 8.314;
  const f = gamma === 1.67 ? 3 : gamma === 1.4 ? 5 : 6;
  const Cv = (f / 2) * R;
  const Cp = Cv + R;

  // Convert L to m^3
  const v1_m3 = V1 * 1e-3;
  const v2_m3 = V2 * 1e-3;

  // Initial Pressure P1 = n R T1 / V1
  const P1 = (n * R * T1) / v1_m3; // Pascals

  let P2 = P1;
  let T2 = T1;
  let work = 0;
  let deltaU = 0;
  let Q = 0;

  if (processType === 'isothermal') {
    T2 = T1;
    P2 = P1 * (V1 / V2);
    work = n * R * T1 * Math.log(V2 / V1);
    deltaU = 0;
    Q = work;
  } else if (processType === 'adiabatic') {
    P2 = P1 * Math.pow(V1 / V2, gamma);
    T2 = T1 * Math.pow(V1 / V2, gamma - 1);
    deltaU = n * Cv * (T2 - T1);
    work = (P1 * v1_m3 - P2 * v2_m3) / (gamma - 1);
    Q = 0;
  } else if (processType === 'isobaric') {
    P2 = P1;
    T2 = T1 * (V2 / V1);
    work = P1 * (v2_m3 - v1_m3);
    deltaU = n * Cv * (T2 - T1);
    Q = n * Cp * (T2 - T1);
  } else if (processType === 'isochoric') {
    // Volume remains V1; V2 slider controls temperature ratio
    const tempRatio = V2 / V1;
    T2 = T1 * tempRatio;
    P2 = P1 * tempRatio;
    work = 0;
    deltaU = n * Cv * (T2 - T1);
    Q = deltaU;
  }

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Thermodynamic Process Simulator
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          First Law Live Solver
        </span>
      </div>

      {/* Process Selection Pills */}
      <div className="flex flex-wrap gap-1.5">
        {(['isothermal', 'adiabatic', 'isobaric', 'isochoric'] as const).map((proc) => (
          <button
            key={proc}
            onClick={() => setProcessType(proc)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all cursor-pointer ${
              processType === proc
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {proc}
          </button>
        ))}
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Temp T₁:</span>
            <span className="text-amber-400 font-bold">{T1} K</span>
          </div>
          <input
            type="range"
            min={200}
            max={600}
            step={10}
            value={T1}
            onChange={(e) => setT1(Number(e.target.value))}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Volume V₁:</span>
            <span className="text-sky-400 font-bold">{V1.toFixed(1)} L</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={4.0}
            step={0.5}
            value={V1}
            onChange={(e) => setV1(Number(e.target.value))}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>{processType === 'isochoric' ? 'Temp Scale:' : 'Volume V₂:'}</span>
            <span className="text-emerald-400 font-bold">{V2.toFixed(1)} {processType === 'isochoric' ? '×' : 'L'}</span>
          </div>
          <input
            type="range"
            min={processType === 'isochoric' ? 1.0 : V1}
            max={10.0}
            step={0.5}
            value={V2}
            onChange={(e) => setV2(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Gas Ratio γ:</span>
            <span className="text-purple-400 font-bold">{gamma}</span>
          </div>
          <select
            value={gamma}
            onChange={(e) => setGamma(Number(e.target.value))}
            className="w-full bg-[#0B0D14] border border-white/10 rounded px-1.5 py-1 text-slate-300 text-xs cursor-pointer"
          >
            <option value={1.67}>Monoatomic (γ = 1.67)</option>
            <option value={1.4}>Diatomic (γ = 1.40)</option>
            <option value={1.33}>Polyatomic (γ = 1.33)</option>
          </select>
        </div>
      </div>

      {/* Energy Accounting Results */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Work Done W</span>
          <span className="text-base font-bold text-purple-400">{work.toFixed(1)} J</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">
            {work > 0 ? 'Expansion (+)' : work < 0 ? 'Compression (-)' : 'Zero Work'}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20">
          <span className="text-[10px] text-sky-300 block">Internal Energy ΔU</span>
          <span className="text-base font-bold text-sky-400">{deltaU.toFixed(1)} J</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">n C_v (T₂ - T₁)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <span className="text-[10px] text-rose-300 block">Heat Exchanged Q</span>
          <span className="text-base font-bold text-rose-400">{Q.toFixed(1)} J</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">Q = ΔU + W</span>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">Final Temp T₂</span>
          <span className="text-base font-bold text-amber-400">{T2.toFixed(1)} K</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">
            P₂ = {(P2 / 1000).toFixed(1)} kPa
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Simulator 2: Carnot Engine Efficiency Lab ───────────────── */
export function InteractiveCarnotEngineSimulator() {
  const [TH, setTH] = useState<number>(600); // Hot source Kelvin
  const [TC, setTC] = useState<number>(300); // Cold sink Kelvin
  const [QH, setQH] = useState<number>(10.0); // Heat input in kJ

  // Carnot calculations
  const eta = 1 - TC / TH;
  const work = QH * eta;
  const QC = QH * (1 - eta);
  const betaRefrig = TC / (TH - TC);
  const alphaHeatPump = TH / (TH - TC);

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-amber-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Carnot Heat Engine &amp; Refrigerator Lab
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Theoretical Maximum
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Source Temp T_H:</span>
            <span className="text-red-400 font-bold">{TH} K ({TH - 273}°C)</span>
          </div>
          <input
            type="range"
            min={TC + 50}
            max={1200}
            step={25}
            value={TH}
            onChange={(e) => setTH(Number(e.target.value))}
            className="w-full accent-red-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Sink Temp T_C:</span>
            <span className="text-sky-400 font-bold">{TC} K ({TC - 273}°C)</span>
          </div>
          <input
            type="range"
            min={200}
            max={TH - 50}
            step={10}
            value={TC}
            onChange={(e) => setTC(Number(e.target.value))}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Heat Input Q_H:</span>
            <span className="text-amber-400 font-bold">{QH.toFixed(1)} kJ</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={50.0}
            step={1.0}
            value={QH}
            onChange={(e) => setQH(Number(e.target.value))}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Energy Flow Visual Block */}
      <div className="w-full bg-[#121622] rounded-xl p-3 border border-white/[0.06] flex items-center justify-between text-center font-mono">
        {/* Source */}
        <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 min-w-[90px]">
          <span className="text-[9px] text-red-300 uppercase block font-bold">Hot Source</span>
          <span className="text-xs font-bold text-red-400">{TH} K</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">Q_H = {QH.toFixed(1)} kJ</span>
        </div>

        {/* Engine Core & Work */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono">Q_H ↓</span>
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
            Carnot Engine
          </div>
          <span className="text-[10px] text-amber-400 font-bold mt-1">
            Work W = {work.toFixed(2)} kJ →
          </span>
          <span className="text-[10px] text-slate-400 font-mono">↓ Q_C</span>
        </div>

        {/* Sink */}
        <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 min-w-[90px]">
          <span className="text-[9px] text-sky-300 uppercase block font-bold">Cold Sink</span>
          <span className="text-xs font-bold text-sky-400">{TC} K</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">Q_C = {QC.toFixed(1)} kJ</span>
        </div>
      </div>

      {/* Numerical Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">Carnot Efficiency η</span>
          <span className="text-base sm:text-lg font-bold text-amber-400">
            {(eta * 100).toFixed(1)}%
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">1 - T_C / T_H</span>
        </div>

        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Net Work Output</span>
          <span className="text-base sm:text-lg font-bold text-purple-400">
            {work.toFixed(2)} kJ
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">W = η · Q_H</span>
        </div>

        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20">
          <span className="text-[10px] text-sky-300 block">Refrigerator COP (β)</span>
          <span className="text-base sm:text-lg font-bold text-sky-400">
            {betaRefrig.toFixed(2)}
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">T_C / (T_H - T_C)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 block">Heat Pump COP (α)</span>
          <span className="text-base sm:text-lg font-bold text-emerald-400">
            {alphaHeatPump.toFixed(2)}
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">α = 1 + β</span>
        </div>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  FirstLawEnergyBalanceVisual,
  ThermodynamicProcessesPVVisual,
  CarnotCycleIndicatorVisual,
  InteractiveThermodynamicProcessSimulator,
  InteractiveCarnotEngineSimulator
};
