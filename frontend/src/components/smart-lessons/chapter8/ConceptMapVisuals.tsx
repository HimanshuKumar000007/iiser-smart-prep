'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Activity,
  Sliders,
  TrendingUp,
  Layers,
  Box,
  Anchor,
  AlertTriangle,
  Info,
  CheckCircle2,
  Sparkles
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

/* ── 1. Stress & Strain: 3 Deformation Modes Visual ───────────────────────── */
export function StressStrainDeformationVisual() {
  const [activeMode, setActiveMode] = useState<'tensile' | 'shear' | 'volumetric'>('tensile');

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Deformation Modes &amp; Strain Tensors
          </span>
        </div>
        <div className="flex gap-1">
          {(['tensile', 'shear', 'volumetric'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setActiveMode(m)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize transition-colors ${
                activeMode === m
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 font-bold'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full h-[180px] bg-[#07090F] rounded-lg border border-white/[0.06] flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 360 170" className="w-full h-full">
          {activeMode === 'tensile' && (
            <g>
              {/* Clamped Ceiling */}
              <line x1="80" y1="18" x2="280" y2="18" stroke="#475569" strokeWidth="3" />
              {Array.from({ length: 11 }).map((_, i) => (
                <line key={i} x1={80 + i * 20} y1="18" x2={90 + i * 20} y2="8" stroke="#334155" strokeWidth="1.5" />
              ))}

              {/* Original Wire (Dashed) */}
              <line x1="180" y1="18" x2="180" y2="105" stroke="#64748B" strokeWidth="4" strokeDasharray="3 3" />
              <text x="190" y="65" fill="#94A3B8" fontSize="10" fontFamily="monospace">Original L₀</text>

              {/* Stretched Wire */}
              <line x1="180" y1="18" x2="180" y2="135" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />

              {/* Elongation Delta L */}
              <line x1="205" y1="105" x2="205" y2="135" stroke="#F59E0B" strokeWidth="1.5" />
              <polyline points="202,108 205,105 208,108" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
              <polyline points="202,132 205,135 208,132" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="215" y="123" fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">ΔL</text>

              {/* Hanging Mass */}
              <rect x="160" y="135" width="40" height="22" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="180" y="150" fill="#FFFFFF" fontSize="10" textAnchor="middle" fontFamily="monospace">M</text>

              {/* Force Arrow */}
              <line x1="180" y1="157" x2="180" y2="167" stroke="#FB7185" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="195" y="165" fill="#FB7185" fontSize="10" fontFamily="monospace">F = Mg</text>
            </g>
          )}

          {activeMode === 'shear' && (
            <g>
              {/* Fixed Base */}
              <line x1="80" y1="140" x2="280" y2="140" stroke="#475569" strokeWidth="3" />
              {Array.from({ length: 11 }).map((_, i) => (
                <line key={i} x1={80 + i * 20} y1="140" x2={70 + i * 20} y2="150" stroke="#334155" strokeWidth="1.5" />
              ))}

              {/* Original Square (Dashed) */}
              <polygon points="120,40 220,40 220,140 120,140" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Deformed Parallelepiped */}
              <polygon points="170,40 270,40 220,140 120,140" fill="rgba(167, 139, 250, 0.15)" stroke="#A78BFA" strokeWidth="2" />

              {/* Shear Force Vector */}
              <line x1="170" y1="30" x2="270" y2="30" stroke="#FB7185" strokeWidth="2" />
              <polygon points="275,30 268,26 268,34" fill="#FB7185" />
              <text x="210" y="24" fill="#FB7185" fontSize="10" fontFamily="monospace">Tangential Force F_∥</text>

              {/* Shear Angle theta */}
              <path d="M 120,105 A 35,35 0 0,0 135,140" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="135" y="115" fill="#F59E0B" fontSize="10" fontFamily="monospace">θ (γ)</text>

              {/* Relative displacement x */}
              <line x1="120" y1="35" x2="170" y2="35" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="140" y="32" fill="#38BDF8" fontSize="10" fontFamily="monospace">Δx</text>

              {/* Height h */}
              <line x1="100" y1="40" x2="100" y2="140" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="85" y="95" fill="#94A3B8" fontSize="10" fontFamily="monospace">h</text>
            </g>
          )}

          {activeMode === 'volumetric' && (
            <g>
              {/* Outer Original Sphere (Dashed) */}
              <circle cx="180" cy="85" r="55" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="245" y="55" fill="#64748B" fontSize="10" fontFamily="monospace">Original V₀</text>

              {/* Compressed Sphere */}
              <circle cx="180" cy="85" r="42" fill="rgba(52, 211, 153, 0.2)" stroke="#34D399" strokeWidth="2" />
              <text x="180" y="88" fill="#34D399" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">V₀ - ΔV</text>

              {/* Inward Radial Hydraulic Pressure Arrows */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 45 * Math.PI) / 180;
                const x1 = 180 + Math.cos(angle) * 75;
                const y1 = 85 + Math.sin(angle) * 75;
                const x2 = 180 + Math.cos(angle) * 48;
                const y2 = 85 + Math.sin(angle) * 48;
                return (
                  <g key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38BDF8" strokeWidth="1.5" />
                    <circle cx={x2} cy={y2} r="2" fill="#38BDF8" />
                  </g>
                );
              })}
              <text x="180" y="160" fill="#38BDF8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                Uniform Pressure P (Hydraulic Stress)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300">
        {activeMode === 'tensile' && (
          <div className="flex items-center justify-between">
            <span className="font-mono text-sky-400">Normal Stress: σ = F / A</span>
            <span className="font-mono text-amber-300">Longitudinal Strain: ε = ΔL / L₀</span>
          </div>
        )}
        {activeMode === 'shear' && (
          <div className="flex items-center justify-between">
            <span className="font-mono text-violet-400">Shear Stress: τ = F_∥ / A</span>
            <span className="font-mono text-amber-300">Shear Strain: γ = Δx / h = tan θ ≈ θ</span>
          </div>
        )}
        {activeMode === 'volumetric' && (
          <div className="flex items-center justify-between">
            <span className="font-mono text-emerald-400">Hydraulic Stress: σ_v = -P</span>
            <span className="font-mono text-sky-300">Volumetric Strain: ε_v = -ΔV / V₀</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 2. Interatomic Potential Curve Visual (Atomic Origin of Hooke's Law) ── */
export function InteratomicPotentialCurveVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Interatomic Potential Curve U(r) &amp; Microscopic Hooke's Law
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          U(r) Well
        </span>
      </div>

      <div className="relative w-full h-[200px] bg-[#07090F] rounded-lg border border-white/[0.06] overflow-hidden">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Axis */}
          <line x1="40" y1="70" x2="380" y2="70" stroke="#475569" strokeWidth="1.5" />
          <line x1="60" y1="10" x2="60" y2="190" stroke="#475569" strokeWidth="1.5" />
          <text x="375" y="65" fill="#94A3B8" fontSize="10" fontFamily="monospace">r (Separation)</text>
          <text x="65" y="20" fill="#94A3B8" fontSize="10" fontFamily="monospace">U(r)</text>
          <text x="45" y="74" fill="#94A3B8" fontSize="9" fontFamily="monospace">0</text>

          {/* Potential Curve: Steep Repulsion on left, Minimum at r0, Asymptotic approach to 0 on right */}
          <path
            d="M 68,15 C 75,50 82,145 130,155 C 180,165 240,90 380,72"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />

          {/* Parabolic Approximation at minimum (Hookean Spring k_a) */}
          <path
            d="M 105,140 Q 130,165 155,140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text x="145" y="135" fill="#38BDF8" fontSize="9" fontFamily="monospace">
            Parabolic Well U ≈ ½k_a x²
          </text>

          {/* Equilibrium Position r0 */}
          <line x1="130" y1="70" x2="130" y2="155" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="130" cy="155" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="122" y="65" fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">r₀</text>
          <text x="110" y="175" fill="#94A3B8" fontSize="9" fontFamily="monospace">F = -dU/dr = 0</text>

          {/* Repulsive and Attractive Regimes */}
          <text x="75" y="105" fill="#FB7185" fontSize="9" fontFamily="monospace" fontWeight="bold">
            ← Repulsion (r &lt; r₀)
          </text>
          <text x="210" y="105" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="bold">
            Attraction (r &gt; r₀) →
          </text>

          {/* Potential Well Depth U0 */}
          <line x1="45" y1="155" x2="130" y2="155" stroke="#FB7185" strokeWidth="1" strokeDasharray="2 2" />
          <text x="42" y="158" fill="#FB7185" fontSize="9" fontFamily="monospace">-U₀</text>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 leading-relaxed">
        <strong className="text-amber-300 font-mono">Microscopic Insight: </strong>
        Near the potential minimum $r_0$, Taylor expansion gives $U(r) \approx -U_0 + \frac{1}{2} k_a (r - r_0)^2$. Differentiating yields a linear restoring force $F = -k_a x$, which directly produces macroscopic <strong>Hooke's Law</strong> ($\sigma = Y \epsilon$) with interatomic stiffness $k_a \approx Y \cdot r_0$.
      </div>
    </div>
  );
}

/* ── 3. Stress–Strain Curve: Complete Engineering Tensile Curve Visual ────── */
export function StressStrainCurveVisual() {
  const [selectedPoint, setSelectedPoint] = useState<'A' | 'B' | 'D' | 'E' | 'elastomer'>('B');

  const pointNotes = {
    A: {
      title: 'Point A: Proportional Limit',
      detail: 'Stress is strictly proportional to strain (σ ∝ ε). Hooke\'s law is obeyed with maximum mathematical accuracy. The slope of OA gives Young\'s modulus Y.',
      tag: 'Linear Elastic'
    },
    B: {
      title: 'Point B: Elastic Limit / Yield Point',
      detail: 'The maximum stress the specimen can withstand without permanent deformation. Upon releasing the load anywhere between O and B, the wire recovers to its original length.',
      tag: 'Yield Strength σ_y'
    },
    D: {
      title: 'Point D: Ultimate Tensile Strength (UTS)',
      detail: 'Maximum nominal engineering stress the material can support. Beyond D, necking (localized cross-sectional thinning) begins automatically even under decreasing load.',
      tag: 'UTS σ_uts'
    },
    E: {
      title: 'Point E: Fracture / Breaking Point',
      detail: 'The point where physical parting/rupture occurs. If points D and E are far apart, the material is ductile (drawn into wires); if D and E are close, it is brittle (e.g. glass).',
      tag: 'Breaking Stress σ_f'
    },
    elastomer: {
      title: 'Elastomer Curve (Rubber & Aorta)',
      detail: 'Nonlinear elastic response with massive recoverable strain (up to 700%). Demonstrates elastic hysteresis: loading curve does not coincide with unloading curve. Area enclosed = heat dissipated per cycle.',
      tag: 'Hysteresis Loop'
    }
  };

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Engineering Stress–Strain Tensile Profile
          </span>
        </div>
        <div className="flex gap-1">
          {(['A', 'B', 'D', 'E', 'elastomer'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPoint(p)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase transition-colors ${
                selectedPoint === p
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full h-[220px] bg-[#07090F] rounded-lg border border-white/[0.06] overflow-hidden">
        <svg viewBox="0 0 420 220" className="w-full h-full">
          {/* Coordinate Axes */}
          <line x1="45" y1="185" x2="395" y2="185" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="20" x2="45" y2="185" stroke="#475569" strokeWidth="1.5" />
          <text x="365" y="200" fill="#94A3B8" fontSize="10" fontFamily="monospace">Strain ε (ΔL/L)</text>
          <text x="15" y="30" fill="#94A3B8" fontSize="10" fontFamily="monospace">Stress σ</text>
          <text x="35" y="195" fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>

          {/* Elastic Region Fill */}
          <path d="M 45,185 L 110,95 L 130,85 L 130,185 Z" fill="rgba(56, 189, 248, 0.08)" />
          <text x="70" y="170" fill="#38BDF8" fontSize="9" fontFamily="monospace">Elastic</text>

          {/* Plastic Region Fill */}
          <path d="M 130,85 L 160,82 C 200,80 250,45 285,45 C 315,45 340,65 355,80 L 355,185 L 130,185 Z" fill="rgba(245, 158, 11, 0.06)" />
          <text x="210" y="170" fill="#F59E0B" fontSize="9" fontFamily="monospace">Plastic Range (Yield &amp; Flow)</text>

          {/* Ductile Metal Tensile Curve */}
          <path
            d="M 45,185 L 110,95 Q 120,88 130,85 Q 145,82 160,83 C 200,85 240,45 285,45 C 315,45 340,60 355,80"
            fill="none"
            stroke="#34D399"
            strokeWidth="2.5"
          />

          {/* Permanent Set line from beyond B (dashed line parallel to OA) */}
          <line x1="160" y1="83" x2="95" y2="185" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="82" y="202" fill="#F59E0B" fontSize="8" fontFamily="monospace">Permanent Set &lt; 1%</text>

          {/* Key Points */}
          {/* Point A */}
          <circle cx="110" cy="95" r={selectedPoint === 'A' ? 6 : 4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="98" y="88" fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="bold">A</text>

          {/* Point B */}
          <circle cx="130" cy="85" r={selectedPoint === 'B' ? 6 : 4} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="125" y="75" fill="#F59E0B" fontSize="11" fontFamily="monospace" fontWeight="bold">B (Yield)</text>

          {/* Point D (UTS) */}
          <circle cx="285" cy="45" r={selectedPoint === 'D' ? 6 : 4} fill="#FB7185" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="280" y="35" fill="#FB7185" fontSize="11" fontFamily="monospace" fontWeight="bold">D (UTS)</text>

          {/* Point E (Fracture) */}
          <circle cx="355" cy="80" r={selectedPoint === 'E' ? 6 : 4} fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="360" y="80" fill="#EF4444" fontSize="11" fontFamily="monospace" fontWeight="bold">E (Fracture)</text>

          {/* Elastomer Curve Overlay when selected */}
          {selectedPoint === 'elastomer' && (
            <g>
              {/* Loading curve */}
              <path
                d="M 45,185 C 80,180 140,165 200,140 C 260,110 320,60 360,30"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="2.5"
              />
              {/* Unloading curve */}
              <path
                d="M 360,30 C 310,80 250,135 180,165 C 130,180 80,185 45,185"
                fill="none"
                stroke="#FB7185"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              <text x="210" y="125" fill="#A78BFA" fontSize="9" fontFamily="monospace" fontWeight="bold">
                Elastomer Hysteresis Loop
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300">
        <div className="flex items-center justify-between mb-1">
          <span className="font-bold text-white">{pointNotes[selectedPoint].title}</span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {pointNotes[selectedPoint].tag}
          </span>
        </div>
        <p className="text-slate-300 leading-relaxed text-xs">
          {pointNotes[selectedPoint].detail}
        </p>
      </div>
    </div>
  );
}

/* ── 4. Wire Elongation & Energy Triad (The 50% Heat Loss Principle) ──────── */
export function WireElongationEnergyTriadVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Elastic Potential Energy &amp; The 50% Work Principle
          </span>
        </div>
        <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
          U = ½ F ΔL
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        {/* Left: Force vs Extension Triangle */}
        <div className="relative w-full h-[160px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2">
          <svg viewBox="0 0 220 150" className="w-full h-full">
            <line x1="30" y1="125" x2="200" y2="125" stroke="#475569" strokeWidth="1.5" />
            <line x1="30" y1="15" x2="30" y2="125" stroke="#475569" strokeWidth="1.5" />
            <text x="175" y="140" fill="#94A3B8" fontSize="9" fontFamily="monospace">x (ΔL)</text>
            <text x="10" y="25" fill="#94A3B8" fontSize="9" fontFamily="monospace">F</text>

            {/* Linear Force Curve F = kx */}
            <line x1="30" y1="125" x2="160" y2="35" stroke="#38BDF8" strokeWidth="2.5" />

            {/* Shaded Triangle Area = Elastic Energy */}
            <polygon points="30,125 160,35 160,125" fill="rgba(167, 139, 250, 0.25)" stroke="#A78BFA" strokeWidth="1" />
            <text x="75" y="95" fill="#A78BFA" fontSize="10" fontFamily="monospace" fontWeight="bold">
              U = ½ F ΔL
            </text>

            {/* Bounding Rectangle = Gravity Work mg*ΔL */}
            <rect x="30" y="35" width="130" height="90" fill="none" stroke="#FB7185" strokeWidth="1" strokeDasharray="3 3" />
            <text x="45" y="50" fill="#FB7185" fontSize="9" fontFamily="monospace">
              Total Work W_g = F ΔL
            </text>
          </svg>
        </div>

        {/* Right: Scientific Energy Triad Breakdown */}
        <div className="space-y-2 text-xs">
          <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] space-y-1">
            <div className="flex items-center justify-between font-mono">
              <span className="text-slate-400">Gravitational Work:</span>
              <span className="text-rose-400 font-bold">W_g = mg ΔL</span>
            </div>
            <p className="text-[11px] text-slate-400">Total potential energy loss of falling mass</p>
          </div>

          <div className="p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/20 space-y-1">
            <div className="flex items-center justify-between font-mono">
              <span className="text-violet-300">Stored Elastic Energy:</span>
              <span className="text-violet-300 font-bold">U = ½ mg ΔL</span>
            </div>
            <p className="text-[11px] text-slate-300">Exactly 50% stored as strain energy in stretched lattice</p>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1">
            <div className="flex items-center justify-between font-mono">
              <span className="text-amber-300">Dissipated Heat Energy:</span>
              <span className="text-amber-300 font-bold">Q = ½ mg ΔL</span>
            </div>
            <p className="text-[11px] text-slate-300">50% lost as thermal energy during damped oscillations!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 5. Beam Bending & I-Girder Structural Design Visual ───────────────────── */
export function BeamBendingIBeamVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <Anchor className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Beam Bending &amp; I-Shaped Girder Optimization
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          δ ∝ 1 / (b d³)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        {/* Left: Sagging Centrally Loaded Beam */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2">
          <svg viewBox="0 0 240 160" className="w-full h-full">
            {/* Knife Edge Supports */}
            <polygon points="35,115 25,135 45,135" fill="#475569" stroke="#64748B" />
            <polygon points="205,115 195,135 215,135" fill="#475569" stroke="#64748B" />

            {/* Undeflected Horizontal Beam (Dashed) */}
            <line x1="35" y1="75" x2="205" y2="75" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />

            {/* Sagging Bent Beam */}
            <path
              d="M 35,75 Q 120,110 205,75"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Neutral Axis (No strain) */}
            <path d="M 35,75 Q 120,110 205,75" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="2 2" />

            {/* Central Load Arrow */}
            <line x1="120" y1="45" x2="120" y2="92" stroke="#FB7185" strokeWidth="2.5" />
            <polygon points="120,98 116,90 124,90" fill="#FB7185" />
            <text x="127" y="55" fill="#FB7185" fontSize="10" fontFamily="monospace" fontWeight="bold">W</text>

            {/* Sag Deflection delta */}
            <line x1="135" y1="75" x2="135" y2="95" stroke="#34D399" strokeWidth="1.5" />
            <text x="142" y="88" fill="#34D399" fontSize="11" fontFamily="monospace" fontWeight="bold">δ</text>

            <text x="120" y="145" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="monospace">
              Length L between knife edges
            </text>
          </svg>
        </div>

        {/* Right: I-Girder Section Comparison */}
        <div className="relative w-full h-[170px] bg-[#07090F] rounded-lg border border-white/[0.06] p-2 flex items-center justify-around">
          {/* Rectangular cross section */}
          <div className="text-center space-y-1">
            <svg viewBox="0 0 60 90" className="w-14 h-20 mx-auto">
              <rect x="15" y="10" width="30" height="70" fill="rgba(56, 189, 248, 0.2)" stroke="#38BDF8" strokeWidth="2" />
              <text x="30" y="5" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="monospace">b</text>
              <text x="50" y="48" fill="#94A3B8" fontSize="9" textAnchor="start" fontFamily="monospace">d</text>
            </svg>
            <span className="text-[10px] font-mono text-slate-400 block">Solid Rectangular</span>
          </div>

          <div className="text-slate-500 font-mono text-xs">vs</div>

          {/* I-Girder Cross Section */}
          <div className="text-center space-y-1">
            <svg viewBox="0 0 70 90" className="w-16 h-20 mx-auto">
              {/* Top Flange */}
              <rect x="5" y="10" width="60" height="14" rx="2" fill="rgba(245, 158, 11, 0.3)" stroke="#F59E0B" strokeWidth="2" />
              {/* Vertical Web */}
              <rect x="28" y="24" width="14" height="42" fill="rgba(245, 158, 11, 0.15)" stroke="#F59E0B" strokeWidth="2" />
              {/* Bottom Flange */}
              <rect x="5" y="66" width="60" height="14" rx="2" fill="rgba(245, 158, 11, 0.3)" stroke="#F59E0B" strokeWidth="2" />
              <text x="35" y="6" fill="#F59E0B" fontSize="8" textAnchor="middle" fontFamily="monospace">Flange</text>
              <text x="50" y="48" fill="#F59E0B" fontSize="8" textAnchor="start" fontFamily="monospace">Web</text>
            </svg>
            <span className="text-[10px] font-mono text-amber-300 block font-bold">I-Shaped Girder</span>
          </div>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] text-xs text-slate-300 leading-relaxed">
        <strong className="text-amber-300 font-mono">Why I-Shaped? </strong>
        In bending, extreme top fibers undergo maximum compression and extreme bottom fibers undergo maximum tension, while the central neutral axis carries zero stress. Placing material in upper and lower <strong>flanges</strong> maximizes resistance against bending sag (<InlineMath expr="\delta = \frac{W L^3}{4 Y b d^3}" />), while reducing material in the central web prevents buckling with minimal steel weight.
      </div>
    </div>
  );
}

/* ── 6. Interactive Stress, Strain & Elongation Simulator ─────────────────── */
export function InteractiveStressStrainSimulator() {
  const [material, setMaterial] = useState<'steel' | 'copper' | 'aluminium' | 'bone'>('steel');
  const [wireLength, setWireLength] = useState(2.0); // meters
  const [wireDiameter, setWireDiameter] = useState(1.0); // mm
  const [hangingMass, setHangingMass] = useState(10); // kg

  const MATERIALS = {
    steel: { name: 'Structural Steel', Y: 200e9, yieldStress: 250e6, color: '#38BDF8' },
    copper: { name: 'Copper Wire', Y: 110e9, yieldStress: 150e6, color: '#FB923C' },
    aluminium: { name: 'Aluminium Alloy', Y: 70e9, yieldStress: 95e6, color: '#94A3B8' },
    bone: { name: 'Human Femur Bone', Y: 18e9, yieldStress: 130e6, color: '#FCD34D' }
  };

  const mat = MATERIALS[material];

  const results = useMemo(() => {
    const g = 9.8;
    const force = hangingMass * g; // Newtons
    const radiusM = (wireDiameter / 2) * 1e-3; // meters
    const area = Math.PI * radiusM * radiusM; // m^2
    const stress = force / area; // Pascals
    const strain = stress / mat.Y; // dimensionless
    const deltaL = strain * wireLength; // meters
    const strainEnergy = 0.5 * force * deltaL; // Joules
    const safetyFactor = mat.yieldStress / stress;

    return {
      forceN: force.toFixed(1),
      areaMm2: (area * 1e6).toFixed(3),
      stressMpa: (stress / 1e6).toFixed(2),
      strainMicro: (strain * 1e6).toFixed(1),
      deltaLMm: (deltaL * 1e3).toFixed(3),
      energyJoules: strainEnergy.toFixed(4),
      safetyFactor: safetyFactor.toFixed(2),
      isSafe: stress < mat.yieldStress
    };
  }, [hangingMass, wireDiameter, wireLength, mat]);

  return (
    <div className="p-4 rounded-2xl bg-[#10131C] border border-sky-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-sky-400" />
          <h4 className="font-bold text-sm sm:text-base text-white">
            Interactive Wire Elongation &amp; Strain Energy Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          Live Physics
        </span>
      </div>

      {/* Material Selector */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {(Object.keys(MATERIALS) as Array<keyof typeof MATERIALS>).map((k) => (
          <button
            key={k}
            onClick={() => setMaterial(k)}
            className={`px-3 py-1 rounded-lg text-xs font-mono shrink-0 transition-colors ${
              material === k
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 font-bold'
                : 'bg-[#141824] text-slate-400 hover:text-white border border-white/[0.06]'
            }`}
          >
            {MATERIALS[k].name} ({MATERIALS[k].Y / 1e9} GPa)
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Hanging Mass (M):</span>
            <span className="font-mono text-white font-bold">{hangingMass} kg</span>
          </div>
          <input
            type="range"
            min="1"
            max="150"
            step="1"
            value={hangingMass}
            onChange={(e) => setHangingMass(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Wire Diameter (d):</span>
            <span className="font-mono text-white font-bold">{wireDiameter} mm</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="4.0"
            step="0.1"
            value={wireDiameter}
            onChange={(e) => setWireDiameter(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Length (L₀):</span>
            <span className="font-mono text-white font-bold">{wireLength} m</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="8.0"
            step="0.5"
            value={wireLength}
            onChange={(e) => setWireLength(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Tensile Stress (σ)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-sky-300">
            {results.stressMpa} MPa
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Elongation (ΔL)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
            {results.deltaLMm} mm
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Strain Energy (U)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-300">
            {results.energyJoules} J
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-[#141824] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Safety Factor</span>
          <span
            className={`text-sm sm:text-base font-bold font-mono ${
              results.isSafe ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {results.isSafe ? `${results.safetyFactor}× Safe` : 'YIELD EXCEEDED!'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 7. Interactive Beam Bending Simulator ────────────────────────────────── */
export function InteractiveBeamBendingSimulator() {
  const [loadWeight, setLoadWeight] = useState(1000); // Newtons
  const [spanLength, setSpanLength] = useState(3.0); // meters
  const [breadthCm, setBreadthCm] = useState(5); // cm
  const [depthCm, setDepthCm] = useState(10); // cm

  const youngsModulus = 200e9; // Structural Steel (200 GPa)

  const sagMm = useMemo(() => {
    const W = loadWeight;
    const L = spanLength;
    const b = breadthCm * 0.01;
    const d = depthCm * 0.01;
    // delta = W L^3 / (4 Y b d^3)
    const delta = (W * Math.pow(L, 3)) / (4 * youngsModulus * b * Math.pow(d, 3));
    return (delta * 1000).toFixed(2);
  }, [loadWeight, spanLength, breadthCm, depthCm]);

  return (
    <div className="p-4 rounded-2xl bg-[#10131C] border border-amber-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Box className="w-5 h-5 text-amber-400" />
          <h4 className="font-bold text-sm sm:text-base text-white flex items-center gap-1.5 flex-wrap">
            <span>Beam Bending Deflection Simulator</span>
            <span className="text-xs text-sky-300 font-mono"><InlineMath expr="\delta = \frac{W L^3}{4 Y b d^3}" /></span>
          </h4>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Steel Beam Y = 200 GPa
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Load (W):</span>
            <span className="font-mono text-white font-bold">{loadWeight} N</span>
          </div>
          <input
            type="range"
            min="200"
            max="5000"
            step="100"
            value={loadWeight}
            onChange={(e) => setLoadWeight(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Span (L):</span>
            <span className="font-mono text-white font-bold">{spanLength} m</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="6.0"
            step="0.5"
            value={spanLength}
            onChange={(e) => setSpanLength(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Breadth (b):</span>
            <span className="font-mono text-white font-bold">{breadthCm} cm</span>
          </div>
          <input
            type="range"
            min="2"
            max="20"
            step="1"
            value={breadthCm}
            onChange={(e) => setBreadthCm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Depth (d):</span>
            <span className="font-mono text-amber-300 font-bold">{depthCm} cm</span>
          </div>
          <input
            type="range"
            min="4"
            max="30"
            step="1"
            value={depthCm}
            onChange={(e) => setDepthCm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Output Sag Box */}
      <div className="p-3.5 rounded-xl bg-[#0B0D14] border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] font-mono uppercase">Calculated Central Sag Deflection (δ):</span>
          <span className="text-lg sm:text-xl font-bold font-mono text-amber-300">
            {sagMm} mm
          </span>
        </div>
        <p className="text-[11px] text-slate-300 max-w-sm">
          Notice: Doubling depth <code className="text-amber-400">d</code> reduces sag by <strong className="text-amber-300">8× (2³)</strong>, whereas doubling breadth <code className="text-sky-400">b</code> only halves it (2¹). This cubic dependence is the physical basis of structural I-beams!
        </p>
      </div>
    </div>
  );
}
