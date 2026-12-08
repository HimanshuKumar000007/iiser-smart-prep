'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Gauge,
  Wind,
  Activity,
  Layers,
  Droplets,
  Sliders,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

/* ── Math Expression Helpers ──────────────────────────────────────────────── */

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
      className={`overflow-x-auto no-scrollbar py-1 ${className}`}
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
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── 1. Pascal's Hydraulic Lift & Pressure Transmission Visual ────────────── */
export function HydraulicPressPascalVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Pascal's Principle &amp; Hydraulic Multiplication
          </span>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
          P₁ = P₂
        </span>
      </div>

      <div className="relative w-full h-[180px] bg-[#07090F] rounded-lg border border-white/[0.06] overflow-hidden">
        <svg viewBox="0 0 380 180" className="w-full h-full">
          {/* Hydraulic Fluid Chamber */}
          <path
            d="M 60,70 L 60,140 L 320,140 L 320,50 L 240,50 L 240,110 L 120,110 L 120,70 Z"
            fill="rgba(56, 189, 248, 0.2)"
            stroke="#38BDF8"
            strokeWidth="2"
          />

          {/* Small Piston (Area a) */}
          <rect x="62" y="65" width="56" height="14" rx="2" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Small Downward Force Arrow F1 */}
          <line x1="90" y1="25" x2="90" y2="60" stroke="#FB7185" strokeWidth="2.5" />
          <polygon points="90,64 86,56 94,56" fill="#FB7185" />
          <text x="98" y="42" fill="#FB7185" fontSize="10" fontFamily="monospace" fontWeight="bold">F₁</text>
          <text x="90" y="90" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace">Area a</text>
          <text x="90" y="102" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">↓ d₁</text>

          {/* Large Piston (Area A) */}
          <rect x="242" y="45" width="76" height="16" rx="2" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Heavy Vehicle / Load on Piston 2 */}
          <rect x="250" y="15" width="60" height="28" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="280" y="32" fill="#F59E0B" fontSize="9" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Load M</text>
          {/* Large Upward Force Arrow F2 */}
          <line x1="280" y1="45" x2="280" y2="35" stroke="#34D399" strokeWidth="2" />
          <text x="280" y="75" fill="#34D399" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">F₂ = F₁(A/a)</text>
          <text x="280" y="90" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace">Area A ≫ a</text>
          <text x="280" y="102" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">↑ d₂</text>

          {/* Undiminished Pressure Transmission Arrow in fluid */}
          <path d="M 120,125 L 240,125" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="180" y="122" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace">
            Uniform Pressure P = F₁/a = F₂/A
          </text>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="font-mono text-cyan-300">Mechanical Advantage: F₂ / F₁ = A / a</span>
        <span className="font-mono text-amber-300">Work Conserved: W = F₁ d₁ = F₂ d₂</span>
      </div>
    </div>
  );
}

/* ── 2. Streamline Flow & Venturi Tube Pressure Drop Visual ────────────────── */
export function StreamlineContinuityVenturiVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Equation of Continuity &amp; Venturi Tube Mechanics
          </span>
        </div>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          A₁v₁ = A₂v₂
        </span>
      </div>

      <div className="relative w-full h-[200px] bg-[#07090F] rounded-lg border border-white/[0.06] overflow-hidden">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Venturi Tube Outer Walls */}
          {/* Top Wall */}
          <path d="M 30,55 L 140,55 Q 180,55 190,80 L 220,80 Q 230,55 270,55 L 370,55" fill="none" stroke="#475569" strokeWidth="2.5" />
          {/* Bottom Wall */}
          <path d="M 30,155 L 140,155 Q 180,155 190,130 L 220,130 Q 230,155 270,155 L 370,155" fill="none" stroke="#475569" strokeWidth="2.5" />

          {/* Fluid Flow Shading */}
          <path
            d="M 30,55 L 140,55 Q 180,55 190,80 L 220,80 Q 230,55 270,55 L 370,55 L 370,155 L 270,155 Q 230,155 220,130 L 190,130 Q 180,155 140,155 L 30,155 Z"
            fill="rgba(56, 189, 248, 0.12)"
          />

          {/* Streamlines showing crowd in throat */}
          <path d="M 30,80 L 140,80 Q 180,80 190,92 L 220,92 Q 230,80 270,80 L 370,80" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M 30,105 L 370,105" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M 30,130 L 140,130 Q 180,130 190,118 L 220,118 Q 230,130 270,130 L 370,130" fill="none" stroke="#38BDF8" strokeWidth="1.5" />

          {/* Manometer Column 1 at wide section */}
          <rect x="90" y="10" width="16" height="45" fill="rgba(56, 189, 248, 0.3)" stroke="#64748B" strokeWidth="1.5" />
          {/* Liquid level high in column 1 */}
          <line x1="90" y1="22" x2="106" y2="22" stroke="#38BDF8" strokeWidth="2" />
          <text x="85" y="18" fill="#38BDF8" fontSize="8" fontFamily="monospace">P₁ (High)</text>

          {/* Manometer Column 2 at throat constriction */}
          <rect x="200" y="10" width="16" height="70" fill="rgba(56, 189, 248, 0.15)" stroke="#64748B" strokeWidth="1.5" />
          {/* Liquid level low in column 2 */}
          <line x1="200" y1="52" x2="216" y2="52" stroke="#F59E0B" strokeWidth="2" />
          <text x="218" y="48" fill="#F59E0B" fontSize="8" fontFamily="monospace">P₂ (Low)</text>

          {/* Manometer height difference h */}
          <line x1="120" y1="22" x2="120" y2="52" stroke="#34D399" strokeWidth="1.5" />
          <text x="125" y="40" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="bold">h = ΔP/(ρg)</text>

          {/* Velocity labels */}
          <text x="65" y="118" fill="#94A3B8" fontSize="9" fontFamily="monospace">A₁, v₁ (Slow)</text>
          <text x="205" y="108" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace" fontWeight="bold">A₂, v₂ (Fast!)</text>
          <text x="310" y="118" fill="#94A3B8" fontSize="9" fontFamily="monospace">A₁, v₁</text>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 leading-relaxed">
        <strong className="text-sky-300 font-mono">The Venturi Effect: </strong>
        By Continuity, fluid speed must increase through the throat constriction (<InlineMath expr="v_2 > v_1" />). By Bernoulli's equation, kinetic energy density surges, forcing static pressure to drop (<InlineMath expr="P_1 - P_2 = \frac{1}{2}\rho(v_2^2 - v_1^2)" />).
      </div>
    </div>
  );
}

/* ── 3. Torricelli Efflux & Projectile Jet Range Visual ────────────────────── */
export function TorricelliEffluxProjectileVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Torricelli's Law of Efflux &amp; Maximum Jet Range
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          v = √(2gh)
        </span>
      </div>

      <div className="relative w-full h-[200px] bg-[#07090F] rounded-lg border border-white/[0.06] overflow-hidden">
        <svg viewBox="0 0 380 200" className="w-full h-full">
          {/* Ground */}
          <line x1="30" y1="175" x2="360" y2="175" stroke="#475569" strokeWidth="2" />

          {/* Water Tank */}
          <rect x="40" y="25" width="90" height="150" fill="none" stroke="#64748B" strokeWidth="2" />
          {/* Water in Tank */}
          <rect x="42" y="35" width="86" height="138" fill="rgba(56, 189, 248, 0.2)" />
          {/* Free Surface */}
          <line x1="42" y1="35" x2="128" y2="35" stroke="#38BDF8" strokeWidth="2" />
          <text x="85" y="30" fill="#38BDF8" fontSize="8" textAnchor="middle" fontFamily="monospace">Free Surface (H)</text>

          {/* Orifice at depth h (middle of tank for max range) */}
          <circle cx="130" cy="95" r="3" fill="#FB7185" />
          {/* Depth dimension h */}
          <line x1="30" y1="35" x2="30" y2="95" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="18" y="68" fill="#F59E0B" fontSize="9" fontFamily="monospace">h</text>

          {/* Remaining height (H - h) */}
          <line x1="30" y1="95" x2="30" y2="175" stroke="#A78BFA" strokeWidth="1.5" />
          <text x="10" y="138" fill="#A78BFA" fontSize="8" fontFamily="monospace">H - h</text>

          {/* Efflux Velocity Vector v */}
          <line x1="130" y1="95" x2="160" y2="95" stroke="#34D399" strokeWidth="2" />
          <polygon points="165,95 158,91 158,99" fill="#34D399" />
          <text x="140" y="88" fill="#34D399" fontSize="9" fontFamily="monospace">v = √(2gh)</text>

          {/* Parabolic Jet Trajectory */}
          <path d="M 130,95 Q 230,95 310,175" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="3 2" />
          <circle cx="310" cy="175" r="3" fill="#38BDF8" />

          {/* Range dimension R */}
          <line x1="130" y1="185" x2="310" y2="185" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="220" y="196" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
            Range R = 2√(h(H - h))
          </text>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="font-mono text-emerald-300">Torricelli Efflux: v = √(2gh)</span>
        <span className="font-mono text-amber-300">Maximum Range: R_max = H (at h = H/2)</span>
      </div>
    </div>
  );
}

/* ── 4. Viscosity: Shear Gradient & Stokes Terminal Velocity Visual ───────── */
export function ViscousLaminarStokesTerminalVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Newton's Viscosity &amp; Stokes' Drag Balance
          </span>
        </div>
        <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
          v_t ∝ r²
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        {/* Left: Laminar Shear Velocity Profile */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2">
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Fixed Lower Plate */}
            <line x1="20" y1="125" x2="180" y2="125" stroke="#475569" strokeWidth="3" />
            <text x="100" y="140" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">Fixed Plate (v = 0)</text>

            {/* Moving Upper Plate */}
            <line x1="20" y1="35" x2="180" y2="35" stroke="#38BDF8" strokeWidth="3" />
            <line x1="180" y1="35" x2="195" y2="35" stroke="#FB7185" strokeWidth="2" />
            <polygon points="198,35 192,31 192,39" fill="#FB7185" />
            <text x="140" y="28" fill="#FB7185" fontSize="8" fontFamily="monospace">Force F = ηA(dv/dy)</text>

            {/* Velocity Vectors forming triangle */}
            <line x1="40" y1="125" x2="140" y2="35" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
            {Array.from({ length: 5 }).map((_, i) => {
              const y = 125 - (i + 1) * 15;
              const len = (i + 1) * 16;
              return (
                <g key={i}>
                  <line x1="40" y1={y} x2={40 + len} y2={y} stroke="#38BDF8" strokeWidth="1.5" />
                  <polygon points={`${40 + len + 3},${y} ${40 + len - 2},${y - 2.5} ${40 + len - 2},${y + 2.5}`} fill="#38BDF8" />
                </g>
              );
            })}
            <text x="75" y="85" fill="#38BDF8" fontSize="8" fontFamily="monospace">Laminar dv/dy</text>
          </svg>
        </div>

        {/* Right: Sphere Falling at Terminal Speed */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2">
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Fluid Medium */}
            <rect x="20" y="10" width="160" height="130" rx="6" fill="rgba(167, 139, 250, 0.1)" stroke="#475569" strokeWidth="1" />

            {/* Sphere of radius r */}
            <circle cx="100" cy="75" r="18" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="100" y="78" fill="#0B0D14" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">r, ρ_s</text>

            {/* Downward Gravity mg */}
            <line x1="100" y1="93" x2="100" y2="135" stroke="#FB7185" strokeWidth="2" />
            <polygon points="100,138 96,131 104,131" fill="#FB7185" />
            <text x="108" y="125" fill="#FB7185" fontSize="8" fontFamily="monospace">mg</text>

            {/* Upward Buoyancy FB */}
            <line x1="92" y1="57" x2="92" y2="25" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="92,20 88,27 96,27" fill="#38BDF8" />
            <text x="65" y="32" fill="#38BDF8" fontSize="8" fontFamily="monospace">F_B = ρ_fVg</text>

            {/* Upward Stokes Viscous Drag */}
            <line x1="108" y1="57" x2="108" y2="25" stroke="#34D399" strokeWidth="2" />
            <polygon points="108,20 104,27 112,27" fill="#34D399" />
            <text x="114" y="32" fill="#34D399" fontSize="8" fontFamily="monospace">6πηrv</text>
          </svg>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 leading-relaxed text-center font-mono flex items-center justify-center gap-1.5 flex-wrap">
        <span>Terminal Speed Equilibrium:</span>
        <span className="text-emerald-400"><InlineMath expr="v_t = \frac{2}{9}\frac{r^2 (\rho_s - \rho_f) g}{\eta}" /></span>
      </div>
    </div>
  );
}

/* ── 5. Surface Tension: Molecular Forces, Bubbles & Capillarity Visual ───── */
export function SurfaceTensionLaplaceCapillarityVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Interfacial Molecular Tension &amp; Capillarity
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          ΔP &amp; Jurin Rise
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        {/* Left: Laplace Pressure in Drops vs Bubbles */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2 flex items-center justify-around">
          {/* Liquid Drop (1 interface) */}
          <div className="text-center space-y-1">
            <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto">
              <circle cx="50" cy="50" r="35" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="2" />
              <text x="50" y="46" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontFamily="monospace">P_in</text>
              <text x="50" y="58" fill="#94A3B8" fontSize="7" textAnchor="middle" fontFamily="monospace">P_out</text>
              {/* Radial Inward Surface Tension Arrows */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = (i * 60 * Math.PI) / 180;
                const x1 = 50 + Math.cos(angle) * 44;
                const y1 = 50 + Math.sin(angle) * 44;
                const x2 = 50 + Math.cos(angle) * 36;
                const y2 = 50 + Math.sin(angle) * 36;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38BDF8" strokeWidth="1.5" />;
              })}
            </svg>
            <span className="text-[10px] font-mono text-sky-300 block font-bold">Liquid Drop (1 surface)</span>
            <span className="text-[10px] font-mono text-slate-300">ΔP = 2γ / r</span>
          </div>

          <div className="text-slate-500 font-mono text-xs">vs</div>

          {/* Soap Bubble (2 interfaces) */}
          <div className="text-center space-y-1">
            <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="32" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
              <text x="50" y="46" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontFamily="monospace">P_in</text>
              <text x="50" y="58" fill="#A78BFA" fontSize="7" textAnchor="middle" fontFamily="monospace">Air Inside</text>
            </svg>
            <span className="text-[10px] font-mono text-violet-300 block font-bold">Soap Bubble (2 surfaces)</span>
            <span className="text-[10px] font-mono text-slate-300">ΔP = 4γ / r</span>
          </div>
        </div>

        {/* Right: Jurin's Capillary Rise */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2">
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Beaker with water */}
            <rect x="25" y="80" width="150" height="60" fill="rgba(56, 189, 248, 0.2)" stroke="#475569" strokeWidth="1.5" />
            <line x1="25" y1="80" x2="175" y2="80" stroke="#38BDF8" strokeWidth="1.5" />

            {/* Capillary Tube */}
            <rect x="85" y="15" width="30" height="110" fill="none" stroke="#64748B" strokeWidth="1.5" />
            {/* Water Rise in Tube */}
            <rect x="86" y="35" width="28" height="90" fill="rgba(56, 189, 248, 0.35)" />
            {/* Concave Meniscus */}
            <path d="M 86,35 Q 100,45 114,35" fill="none" stroke="#38BDF8" strokeWidth="2" />

            {/* Height h Dimension */}
            <line x1="125" y1="35" x2="125" y2="80" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="130" y="60" fill="#F59E0B" fontSize="9" fontFamily="monospace" fontWeight="bold">h</text>

            <text x="100" y="145" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">
              h = 2γ cos θ / (ρ g r)
            </text>
          </svg>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 leading-relaxed">
        <strong className="text-emerald-300 font-mono">Insufficient Tube Length Trap: </strong>
        If a capillary tube is shorter than the theoretical rise height (<InlineMath expr="L < h" />), water does NOT overflow! Instead, the meniscus curvature flattens, increasing its radius of curvature <InlineMath expr="R' = \frac{2\gamma}{\rho g L}" /> to balance hydrostatic pressure at the top edge.
      </div>
    </div>
  );
}

/* ── 6. Interactive Venturi & Torricelli Efflux Simulator ─────────────────── */
export function InteractiveVenturiEffluxSimulator() {
  const [tankHeight, setTankHeight] = useState(6.0); // meters
  const [holeDepth, setHoleDepth] = useState(3.0); // meters
  const orificeAreaCm2 = 2.0; // cm^2

  const results = useMemo(() => {
    const g = 9.8;
    const h = Math.min(holeDepth, tankHeight - 0.1);
    const vEfflux = Math.sqrt(2 * g * h);
    const fallHeight = tankHeight - h;
    const fallTime = Math.sqrt((2 * fallHeight) / g);
    const horizontalRange = vEfflux * fallTime; // R = 2 * sqrt(h * (H - h))
    const maxRange = tankHeight; // occurs at h = H/2
    const dischargeLps = (orificeAreaCm2 * 1e-4 * vEfflux * 1000).toFixed(2); // L/s

    return {
      vEfflux: vEfflux.toFixed(2),
      fallTime: fallTime.toFixed(2),
      horizontalRange: horizontalRange.toFixed(2),
      maxRange: maxRange.toFixed(2),
      dischargeLps,
      isMaxRange: Math.abs(h - tankHeight / 2) < 0.2
    };
  }, [tankHeight, holeDepth]);

  return (
    <div className="p-4 rounded-2xl bg-[#10131C] border border-cyan-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-cyan-400" />
          <h4 className="font-bold text-sm sm:text-base text-white">
            Torricelli Efflux &amp; Projectile Jet Range Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
          v = √(2gh)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Total Tank Water Height (H):</span>
            <span className="font-mono text-white font-bold">{tankHeight} m</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="12.0"
            step="0.5"
            value={tankHeight}
            onChange={(e) => setTankHeight(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Hole Depth Below Surface (h):</span>
            <span className="font-mono text-cyan-300 font-bold">{holeDepth} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max={tankHeight - 0.1}
            step="0.2"
            value={Math.min(holeDepth, tankHeight - 0.1)}
            onChange={(e) => setHoleDepth(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Efflux Speed (v)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-cyan-300">
            {results.vEfflux} m/s
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Fall Time (t)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-slate-200">
            {results.fallTime} s
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Jet Range (R)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
            {results.horizontalRange} m
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Discharge Rate</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-300">
            {results.dischargeLps} L/s
          </span>
        </div>
      </div>

      {results.isMaxRange && (
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 text-center font-mono">
          ✓ MAXIMUM RANGE ACHIEVED: Hole is exactly at mid-height (h = H/2 = {tankHeight / 2} m), giving R_max = H = {results.maxRange} m!
        </div>
      )}
    </div>
  );
}

/* ── 7. Interactive Stokes Terminal Velocity Simulator ────────────────────── */
export function InteractiveTerminalVelocitySimulator() {
  const [fluidKey, setFluidKey] = useState<'water' | 'castor_oil' | 'glycerin' | 'air'>('glycerin');
  const [sphereKey, setSphereKey] = useState<'steel' | 'lead' | 'glass'>('steel');
  const [radiusMm, setRadiusMm] = useState(1.5); // mm

  const FLUIDS = {
    water: { name: 'Water', eta: 1.0e-3, rho: 1000 },
    castor_oil: { name: 'Castor Oil', eta: 0.985, rho: 960 },
    glycerin: { name: 'Glycerin', eta: 1.412, rho: 1260 },
    air: { name: 'Air (20°C)', eta: 1.81e-5, rho: 1.2 }
  };

  const SPHERES = {
    steel: { name: 'Steel Ball', rho: 7850 },
    lead: { name: 'Lead Pellet', rho: 11340 },
    glass: { name: 'Glass Marble', rho: 2500 }
  };

  const fluid = FLUIDS[fluidKey];
  const sphere = SPHERES[sphereKey];

  const results = useMemo(() => {
    const g = 9.8;
    const r = radiusMm * 1e-3; // meters
    // v_t = 2 r^2 (rho_s - rho_f) g / (9 eta)
    const deltaRho = sphere.rho - fluid.rho;
    const vt = (2 * Math.pow(r, 2) * deltaRho * g) / (9 * fluid.eta);
    const reynolds = (2 * fluid.rho * Math.abs(vt) * r) / fluid.eta;

    return {
      vtMps: vt.toFixed(3),
      vtCmps: (vt * 100).toFixed(2),
      reynolds: reynolds.toFixed(2),
      isLaminar: reynolds < 1.0,
      deltaRho
    };
  }, [fluid, sphere, radiusMm]);

  return (
    <div className="p-4 rounded-2xl bg-[#10131C] border border-violet-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-violet-400" />
          <h4 className="font-bold text-sm sm:text-base text-white">
            Stokes' Drag &amp; Terminal Speed Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
          v_t ∝ r² / η
        </span>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Viscous Medium:</span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {(Object.keys(FLUIDS) as Array<keyof typeof FLUIDS>).map((k) => (
              <button
                key={k}
                onClick={() => setFluidKey(k)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono shrink-0 transition-colors ${
                  fluidKey === k
                    ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 font-bold'
                    : 'bg-[#141824] text-slate-400 hover:text-white border border-white/[0.06]'
                }`}
              >
                {FLUIDS[k].name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Sphere Material:</span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {(Object.keys(SPHERES) as Array<keyof typeof SPHERES>).map((k) => (
              <button
                key={k}
                onClick={() => setSphereKey(k)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono shrink-0 transition-colors ${
                  sphereKey === k
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                    : 'bg-[#141824] text-slate-400 hover:text-white border border-white/[0.06]'
                }`}
              >
                {SPHERES[k].name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Radius Slider */}
      <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Sphere Radius (r):</span>
          <span className="font-mono text-amber-300 font-bold">{radiusMm} mm</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="5.0"
          step="0.1"
          value={radiusMm}
          onChange={(e) => setRadiusMm(Number(e.target.value))}
          className="w-full accent-violet-400 cursor-pointer"
        />
      </div>

      {/* Computed Terminal Velocity Box */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Terminal Speed (v_t)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-300">
            {results.vtCmps} cm/s
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Density Diff (Δρ)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-sky-300">
            {results.deltaRho} kg/m³
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Reynolds Number (Re)</span>
          <span className={`text-sm sm:text-base font-bold font-mono ${results.isLaminar ? 'text-emerald-400' : 'text-amber-400'}`}>
            {results.reynolds} {results.isLaminar ? '(Creeping/Laminar)' : '(Turbulent)'}
          </span>
        </div>
      </div>
    </div>
  );
}
