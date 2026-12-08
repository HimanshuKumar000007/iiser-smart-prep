'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Sparkles,
  Wind,
  Gauge,
  Zap,
  Activity,
  Flame,
  Compass,
  Layers,
  Maximize2,
  Info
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

/* ── Visual 1: Kinetic Theory Pressure Derivation on Wall ────────────────── */
export function KineticPressureDerivationVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Molecular Collision Impulse &amp; Kinetic Pressure
          </span>
        </div>
        <span className="text-[10px] font-mono text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          P = ⅓ ρ v_rms²
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 140" className="w-full h-auto max-h-[150px]" fill="none">
          {/* Container box with right target wall */}
          <rect x="50" y="20" width="220" height="95" rx="3" fill="#0D111A" stroke="#475569" strokeWidth="1.5" />
          {/* Highlighted Right Wall of area A */}
          <rect x="268" y="20" width="8" height="95" rx="1" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="290" y="70" fill="#38BDF8" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
            Wall Area A
          </text>

          {/* Molecule incoming */}
          <circle cx="160" cy="55" r="4" fill="#F59E0B" />
          <path d="M 165 55 L 210 55 M 202 51 L 210 55 L 202 59" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <text x="175" y="47" fill="#F59E0B" fontSize="7.5" fontWeight="bold" fontFamily="monospace">+v_x</text>

          {/* Molecule reflected */}
          <circle cx="215" cy="80" r="4" fill="#10B981" />
          <path d="M 210 80 L 165 80 M 173 76 L 165 80 L 173 84" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
          <text x="195" y="93" fill="#10B981" fontSize="7.5" fontWeight="bold" fontFamily="monospace">-v_x</text>

          {/* Momentum impulse callout */}
          <g transform="translate(320, 20)">
            <rect x="0" y="0" width="130" height="95" rx="5" fill="#0B0D14" stroke="#ffffff15" />
            <text x="65" y="16" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              COLLISION IMPULSE
            </text>
            <text x="10" y="36" fill="#FBBF24" fontSize="7" fontFamily="monospace">• Δp_x = 2mv_x</text>
            <text x="10" y="52" fill="#38BDF8" fontSize="7" fontFamily="monospace">• Collisions = ½nAv_xΔt</text>
            <text x="10" y="68" fill="#10B981" fontSize="7" fontFamily="monospace">• Force F = n m A v_x²</text>
            <text x="65" y="86" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              P = ⅓ n m v_rms²
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-sky-400 font-mono text-[10px] uppercase block">
            Master Kinetic Pressure Formula:
          </strong>
          <MathExpression
            expr="P = \frac{1}{3} \rho v_{\text{rms}}^2 = \frac{2}{3} E_V"
            className="text-sky-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            Pressure equals two-thirds of the translational kinetic energy per unit volume (<InlineMath expr="E_V = \frac{1}{2} \rho v_{\text{rms}}^2" />).
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-amber-400 font-mono text-[10px] uppercase block">
            Kinetic Interpretation of Temperature:
          </strong>
          <MathExpression
            expr="\langle E_k \rangle = \frac{1}{2} m v_{\text{rms}}^2 = \frac{3}{2} k_B T"
            className="text-amber-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            Absolute temperature <InlineMath expr="T" /> is a direct measure of the average translational kinetic energy per molecule.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: Maxwell-Boltzmann Molecular Speed Distribution ────────────── */
export function MaxwellSpeedDistributionVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Maxwell-Boltzmann Speed Distribution &amp; Speed Triad
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          v_mp &lt; v_avg &lt; v_rms
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 160" className="w-full h-auto max-h-[170px]" fill="none">
          {/* Axes */}
          <line x1="45" y1="135" x2="430" y2="135" stroke="#64748B" strokeWidth="1.2" />
          <line x1="45" y1="135" x2="45" y2="15" stroke="#64748B" strokeWidth="1.2" />
          <text x="430" y="148" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">Speed v (m/s) →</text>
          <text x="40" y="15" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">f(v)</text>

          {/* Maxwell Curve Shape */}
          <path
            d="M 45 135 C 70 135 110 30 150 30 C 200 30 250 85 320 115 C 370 128 410 134 430 135"
            stroke="#F59E0B"
            strokeWidth="2.5"
            fill="none"
          />

          {/* 1. v_mp line */}
          <line x1="150" y1="30" x2="150" y2="135" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx="150" cy="30" r="3.5" fill="#EF4444" />
          <text x="150" y="22" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            v_mp
          </text>
          <text x="150" y="145" fill="#EF4444" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
            √(2RT/M)
          </text>

          {/* 2. v_avg line */}
          <line x1="175" y1="42" x2="175" y2="135" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx="175" cy="42" r="3.5" fill="#38BDF8" />
          <text x="175" y="35" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            v_avg
          </text>
          <text x="175" y="155" fill="#38BDF8" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
            √(8RT/πM)
          </text>

          {/* 3. v_rms line */}
          <line x1="195" y1="52" x2="195" y2="135" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx="195" cy="52" r="3.5" fill="#10B981" />
          <text x="195" y="45" fill="#10B981" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            v_rms
          </text>
          <text x="210" y="145" fill="#10B981" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
            √(3RT/M)
          </text>

          {/* Speed Ratio Box */}
          <g transform="translate(270, 20)">
            <rect x="0" y="0" width="150" height="65" rx="5" fill="#0B0D14" stroke="#ffffff15" />
            <text x="75" y="15" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              SPEED RATIO HIERARCHY
            </text>
            <text x="75" y="32" fill="#94A3B8" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
              v_mp : v_avg : v_rms
            </text>
            <text x="75" y="48" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              √2 : √(8/π) : √3
            </text>
            <text x="75" y="60" fill="#10B981" fontSize="7" textAnchor="middle" fontFamily="monospace">
              1.000 : 1.128 : 1.225
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
        <div className="p-2 rounded bg-red-500/10 border border-red-500/20">
          <span className="text-red-300 font-bold block">Most Probable (v_mp)</span>
          <span className="text-[10px] text-slate-300">Peak of f(v) curve</span>
          <span className="text-red-400 font-bold block text-[11px] mt-0.5">1.414 √(RT/M)</span>
        </div>
        <div className="p-2 rounded bg-sky-500/10 border border-sky-500/20">
          <span className="text-sky-300 font-bold block">Average Speed (v_avg)</span>
          <span className="text-[10px] text-slate-300">Mean molecular speed</span>
          <span className="text-sky-400 font-bold block text-[11px] mt-0.5">1.596 √(RT/M)</span>
        </div>
        <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-emerald-300 font-bold block">Root Mean Square</span>
          <span className="text-[10px] text-slate-300">Governs kinetic energy</span>
          <span className="text-emerald-400 font-bold block text-[11px] mt-0.5">1.732 √(RT/M)</span>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Mean Free Path & Collision Cylinder ───────────────────────── */
export function MeanFreePathCollisionCylinderVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Mean Free Path &amp; Collision Cross-Section
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          λ = 1 / (√2 n π d²)
        </span>
      </div>

      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 140" className="w-full h-auto max-h-[150px]" fill="none">
          {/* Swept collision cylinder of cross section π d^2 */}
          <ellipse cx="90" cy="70" rx="15" ry="35" fill="#10B981" fillOpacity="0.15" stroke="#10B981" strokeWidth="1.5" />
          <path d="M 90 35 L 300 35 M 90 105 L 300 105" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3,3" />
          <ellipse cx="300" cy="70" rx="15" ry="35" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="1.5" />

          {/* Test molecule at start */}
          <circle cx="90" cy="70" r="10" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
          <text x="90" y="73" fill="#0B0D14" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">d</text>

          {/* Collision Target at edge of cylinder */}
          <circle cx="210" cy="45" r="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="270" cy="95" r="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />

          {/* Cross section label */}
          <line x1="90" y1="35" x2="90" y2="105" stroke="#F59E0B" strokeWidth="1" />
          <text x="65" y="73" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="end" fontFamily="monospace">
            2d diameter
          </text>

          {/* Length of cylinder label */}
          <line x1="90" y1="120" x2="300" y2="120" stroke="#94A3B8" strokeWidth="1" />
          <text x="195" y="132" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">
            Cylinder Length L = v Δt
          </text>

          {/* Right formulation block */}
          <g transform="translate(325, 20)">
            <rect x="0" y="0" width="125" height="95" rx="5" fill="#0B0D14" stroke="#ffffff15" />
            <text x="62" y="16" fill="#10B981" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              COLLISION PARAMETERS
            </text>
            <text x="10" y="36" fill="#FBBF24" fontSize="7" fontFamily="monospace">• σ = π d² (Area)</text>
            <text x="10" y="52" fill="#38BDF8" fontSize="7" fontFamily="monospace">• Factor √2 (Relative v)</text>
            <text x="10" y="68" fill="#A855F7" fontSize="7" fontFamily="monospace">• λ ∝ T / P</text>
            <text x="62" y="86" fill="#10B981" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              ν = v_avg / λ
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-emerald-400 font-mono text-[10px] uppercase block">
            Mean Free Path Formula:
          </strong>
          <MathExpression
            expr="\lambda = \frac{1}{\sqrt{2} n \pi d^2} = \frac{k_B T}{\sqrt{2} \pi d^2 P}"
            className="text-emerald-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            <InlineMath expr="\lambda \propto 1/P" /> at constant temperature; <InlineMath expr="\lambda = \text{const}" /> in an isochoric closed vessel.
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-amber-400 font-mono text-[10px] uppercase block">
            Collision Frequency &amp; Relaxation Time:
          </strong>
          <MathExpression
            expr="\nu = \frac{v_{\text{avg}}}{\lambda} = \sqrt{2} \pi d^2 n v_{\text{avg}}, \quad \tau = \frac{1}{\nu}"
            className="text-amber-300 text-xs"
          />
          <p className="text-[10.5px] text-slate-400 leading-relaxed">
            In air at STP, a typical molecule travels <InlineMath expr="\lambda \approx 70\,\text{nm}" /> between collisions, colliding over <InlineMath expr="7 \times 10^9" /> times per second!
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Simulator 1: Maxwell Speed Distribution Explorer ────────── */
export function InteractiveMaxwellDistributionSimulator() {
  const gases = [
    { name: 'Helium (He)', M: 0.004, color: '#F59E0B' },
    { name: 'Nitrogen (N₂)', M: 0.028, color: '#38BDF8' },
    { name: 'Oxygen (O₂)', M: 0.032, color: '#10B981' },
    { name: 'Carbon Dioxide (CO₂)', M: 0.044, color: '#A855F7' }
  ];

  const [gasIdx, setGasIdx] = useState(1); // Nitrogen default
  const [T, setT] = useState<number>(300); // Kelvin

  const R = 8.314;
  const kB = 1.38e-23;
  const selectedGas = gases[gasIdx];

  // Speeds in m/s
  const v_mp = Math.sqrt((2 * R * T) / selectedGas.M);
  const v_avg = Math.sqrt((8 * R * T) / (Math.PI * selectedGas.M));
  const v_rms = Math.sqrt((3 * R * T) / selectedGas.M);

  // Mean translational kinetic energy per molecule in Joules and eV
  const mean_Ek_J = 1.5 * kB * T;
  const mean_Ek_eV = mean_Ek_J / 1.6e-19;

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-amber-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Maxwell-Boltzmann Speed Distribution Explorer
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Live Molecular Kinematics
        </span>
      </div>

      {/* Gas Selection Pills */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-mono text-slate-400 block">Select Gas Molecule:</span>
        <div className="flex flex-wrap gap-1.5">
          {gases.map((g, idx) => (
            <button
              key={g.name}
              onClick={() => setGasIdx(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                gasIdx === idx
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      {/* Temperature Slider */}
      <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1 text-xs font-mono">
        <div className="flex justify-between text-slate-300">
          <span>Absolute Temperature T:</span>
          <span className="text-amber-400 font-bold">{T} K ({T - 273}°C)</span>
        </div>
        <input
          type="range"
          min={100}
          max={1000}
          step={25}
          value={T}
          onChange={(e) => setT(Number(e.target.value))}
          className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[9px] text-slate-400 pt-0.5">
          <span>100 K (Cryogenic)</span>
          <span>300 K (Room Temp)</span>
          <span>600 K</span>
          <span>1000 K (Furnace)</span>
        </div>
      </div>

      {/* Speed Triad Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20">
          <span className="text-[10px] text-red-300 block">Most Probable v_mp</span>
          <span className="text-base font-bold text-red-400">{Math.round(v_mp)} m/s</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">√(2RT/M)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20">
          <span className="text-[10px] text-sky-300 block">Average Speed v_avg</span>
          <span className="text-base font-bold text-sky-400">{Math.round(v_avg)} m/s</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">√(8RT/πM)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 block">RMS Speed v_rms</span>
          <span className="text-base font-bold text-emerald-400">{Math.round(v_rms)} m/s</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">√(3RT/M)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Mean Kinetic Energy</span>
          <span className="text-base font-bold text-purple-400">{mean_Ek_eV.toFixed(3)} eV</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">3/2 k_B T</span>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Simulator 2: Mean Free Path Lab ─────────────────────────── */
export function InteractiveMeanFreePathSimulator() {
  const [pressureAtm, setPressureAtm] = useState<number>(1.0); // atm
  const [tempK, setTempK] = useState<number>(300); // K
  const [diameterNm, setDiameterNm] = useState<number>(0.3); // nm (0.3 nm is typical N2/O2)

  const kB = 1.38e-23;
  const P_Pa = pressureAtm * 1.013e5;
  const d_m = diameterNm * 1e-9;

  // Number density n = P / (kB * T)
  const n = P_Pa / (kB * tempK); // m^-3

  // Mean free path lambda = 1 / (sqrt(2) * n * pi * d^2)
  const lambda_m = 1 / (Math.SQRT2 * n * Math.PI * d_m * d_m);
  const lambda_nm = lambda_m * 1e9;

  // Average speed for air-like M=0.029 kg/mol
  const v_avg = Math.sqrt((8 * 8.314 * tempK) / (Math.PI * 0.029));
  // Collision frequency nu = v_avg / lambda
  const nu = v_avg / lambda_m; // s^-1
  const tau_ps = (1 / nu) * 1e12; // picoseconds

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Mean Free Path &amp; Collision Frequency Lab
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          λ ∝ T / P
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Pressure P:</span>
            <span className="text-emerald-400 font-bold">{pressureAtm.toFixed(2)} atm</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={5.0}
            step={0.1}
            value={pressureAtm}
            onChange={(e) => setPressureAtm(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Temperature T:</span>
            <span className="text-amber-400 font-bold">{tempK} K</span>
          </div>
          <input
            type="range"
            min={150}
            max={600}
            step={10}
            value={tempK}
            onChange={(e) => setTempK(Number(e.target.value))}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Molecular Diameter d:</span>
            <span className="text-sky-400 font-bold">{diameterNm.toFixed(2)} nm</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={0.5}
            step={0.02}
            value={diameterNm}
            onChange={(e) => setDiameterNm(Number(e.target.value))}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 block">Mean Free Path λ</span>
          <span className="text-base font-bold text-emerald-400">
            {lambda_nm >= 1000 ? `${(lambda_nm / 1000).toFixed(2)} μm` : `${lambda_nm.toFixed(1)} nm`}
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">
            {Math.round(lambda_nm / diameterNm)}× diameter
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Collision Frequency</span>
          <span className="text-base font-bold text-purple-400">
            {(nu / 1e9).toFixed(2)} × 10⁹ s⁻¹
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">v_avg / λ</span>
        </div>

        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20">
          <span className="text-[10px] text-sky-300 block">Mean Collision Time</span>
          <span className="text-base font-bold text-sky-400">{tau_ps.toFixed(1)} ps</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">τ = 1 / ν</span>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">Number Density n</span>
          <span className="text-base font-bold text-amber-400">
            {(n / 1e25).toFixed(2)} × 10²⁵
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">molecules / m³</span>
        </div>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  KineticPressureDerivationVisual,
  MaxwellSpeedDistributionVisual,
  MeanFreePathCollisionCylinderVisual,
  InteractiveMaxwellDistributionSimulator,
  InteractiveMeanFreePathSimulator
};
