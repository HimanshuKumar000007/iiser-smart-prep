'use client';

import React, { useState, useId } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Zap,
  Activity,
  Layers,
  Shield,
  RotateCw,
  Waves,
  Gauge,
  ArrowLeftRight,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';

/* ── KaTeX Math Rendering Components ──────────────────────────────────────── */

export function MathExpression({ expr, className = '' }: { expr: string; className?: string }) {
  let html = '';
  try {
    html = katex.renderToString(expr, {
      displayMode: true,
      throwOnError: false
    });
  } catch {
    html = `<span class="font-mono text-xs text-amber-300">${expr}</span>`;
  }

  return (
    <div
      className={`overflow-x-auto no-scrollbar py-1 text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ expr, className = '' }: { expr: string; className?: string }) {
  let html = '';
  try {
    html = katex.renderToString(expr, {
      displayMode: false,
      throwOnError: false
    });
  } catch {
    html = `<span class="font-mono text-xs text-amber-300">${expr}</span>`;
  }

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── 1. Work Dot Product Visual (W = F · d = F d cos θ) ───────────────────── */

export function WorkDotProductVisual() {
  const [angleMode, setAngleMode] = useState<'acute' | 'right' | 'obtuse'>('acute');

  const configs = {
    acute: { theta: 35, cos: 0.819, workType: 'Positive Work (W > 0)', color: '#38BDF8', desc: 'Force speeds up the body; kinetic energy increases.' },
    right: { theta: 90, cos: 0, workType: 'Zero Work (W = 0)', color: '#F59E0B', desc: 'Perpendicular force (e.g. Normal force, Centripetal force); speed is unchanged.' },
    obtuse: { theta: 145, cos: -0.819, workType: 'Negative Work (W < 0)', color: '#FB7185', desc: 'Force opposes displacement (e.g. Kinetic friction); kinetic energy decreases.' }
  };

  const curr = configs[angleMode];
  const thetaRad = (curr.theta * Math.PI) / 180;
  const fLen = 90;
  const fx = fLen * Math.cos(thetaRad);
  const fy = -fLen * Math.sin(thetaRad);

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Work Scalar Product Geometry: W = F · d = F d cos θ
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setAngleMode('acute')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              angleMode === 'acute' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            θ = 35° (&gt;0)
          </button>
          <button
            onClick={() => setAngleMode('right')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              angleMode === 'right' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            θ = 90° (=0)
          </button>
          <button
            onClick={() => setAngleMode('obtuse')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              angleMode === 'obtuse' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            θ = 145° (&lt;0)
          </button>
        </div>
      </div>

      <div className="relative w-full h-40 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 140" className="w-full h-full max-w-[320px]">
          {/* Ground surface */}
          <line x1="30" y1="110" x2="290" y2="110" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

          {/* Block */}
          <rect x="70" y="70" width="60" height="40" rx="4" fill="#1E2536" stroke="#475569" strokeWidth="1.5" />
          <text x="100" y="94" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">mass m</text>

          {/* Displacement vector d */}
          <line x1="100" y1="90" x2="240" y2="90" stroke="#10B981" strokeWidth="2.5" markerEnd="url(#arrow-green)" />
          <text x="215" y="80" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">d →</text>

          {/* Force vector F */}
          <line x1="100" y1="90" x2={100 + fx} y2={90 + fy} stroke={curr.color} strokeWidth="2.5" />
          <circle cx={100 + fx} cy={90 + fy} r="3" fill={curr.color} />
          <text x={100 + fx + (fx >= 0 ? 8 : -20)} y={90 + fy - 4} fill={curr.color} fontSize="11" fontWeight="bold" fontFamily="monospace">F →</text>

          {/* Angle arc */}
          <path
            d={`M 130 90 A 30 30 0 0 ${fy < 0 && fx >= 0 ? 0 : 0} ${100 + 30 * Math.cos(thetaRad)} ${90 + 30 * Math.sin(-thetaRad)}`}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <text x="135" y="76" fill="#CBD5E1" fontSize="9" fontFamily="monospace">θ={curr.theta}°</text>

          {/* Marker definitions */}
          <defs>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
            </marker>
          </defs>
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs pt-1 px-1 border-t border-white/[0.06]">
        <span className="font-mono font-semibold" style={{ color: curr.color }}>
          {curr.workType}: cos({curr.theta}°) = {curr.cos}
        </span>
        <span className="text-slate-400 text-[11px]">{curr.desc}</span>
      </div>
    </div>
  );
}

/* ── 2. Work Done by Variable Force Visual (Riemann Sum Integral ∫ F dx) ───── */

export function VariableForceWorkVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Variable Force: Area Under F–x Curve = ∫ F(x) dx
        </span>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          W = ΔK
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Axes */}
          <line x1="30" y1="105" x2="300" y2="105" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="15" x2="45" y2="115" stroke="#475569" strokeWidth="1.5" />
          <text x="295" y="118" fill="#94A3B8" fontSize="10" fontFamily="monospace">x (pos)</text>
          <text x="35" y="18" fill="#94A3B8" fontSize="10" fontFamily="monospace">F(x)</text>

          {/* Shaded Area under Curve (Integral) */}
          <path
            d="M 70 105 L 70 65 Q 120 25 180 50 T 260 90 L 260 105 Z"
            fill="rgba(56, 189, 248, 0.18)"
            stroke="none"
          />

          {/* Riemann Slices */}
          {[90, 110, 130, 150, 170, 190, 210, 230].map((x) => (
            <line key={x} x1={x} y1="105" x2={x} y2="55" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" strokeDasharray="1 2" />
          ))}

          {/* Force curve */}
          <path
            d="M 50 85 Q 120 20 180 50 T 280 100"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
          />

          {/* Integral bounds */}
          <line x1="70" y1="105" x2="70" y2="65" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="66" y="118" fill="#F59E0B" fontSize="9" fontFamily="monospace">x_i</text>

          <line x1="260" y1="105" x2="260" y2="90" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="256" y="118" fill="#F59E0B" fontSize="9" fontFamily="monospace">x_f</text>

          {/* Area Label */}
          <text x="155" y="80" fill="#E2E8F0" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            W = ∫ F(x) dx
          </text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        For variable forces, <InlineMath expr="W = F s \cos\theta" /> is invalid because force changes at each infinitesimal step. Work is the signed integral sum <InlineMath expr="W = \int_{x_i}^{x_f} F(x)\,dx" />, represented by the geometric area under the <InlineMath expr="F-x" /> curve.
      </p>
    </div>
  );
}

/* ── 3. Potential Energy Well Visual (U(x), Equilibrium & Restoring Force) ── */

export function PotentialEnergyWellVisual() {
  const [point, setPoint] = useState<'A' | 'B' | 'C'>('A');

  const info = {
    A: { type: 'Stable Equilibrium (Minima)', cond: 'dU/dx = 0, d²U/dx² > 0', force: 'Restoring Force F = -dU/dx pushes back towards bottom', color: '#10B981' },
    B: { type: 'Unstable Equilibrium (Maxima)', cond: 'dU/dx = 0, d²U/dx² < 0', force: 'Repelling Force F = -dU/dx accelerates mass away from crest', color: '#FB7185' },
    C: { type: 'Neutral Equilibrium (Flat)', cond: 'dU/dx = 0, d²U/dx² = 0', force: 'Zero net force everywhere in local neighborhood', color: '#38BDF8' }
  };

  const curr = info[point];

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
          Potential Energy Curve U(x) &amp; Force F = -dU/dx
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setPoint('A')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              point === 'A' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Point A (Stable)
          </button>
          <button
            onClick={() => setPoint('B')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              point === 'B' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Point B (Unstable)
          </button>
          <button
            onClick={() => setPoint('C')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              point === 'C' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Point C (Neutral)
          </button>
        </div>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Axis */}
          <line x1="30" y1="110" x2="300" y2="110" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="15" x2="45" y2="115" stroke="#475569" strokeWidth="1.5" />
          <text x="295" y="122" fill="#94A3B8" fontSize="10" fontFamily="monospace">x</text>
          <text x="32" y="20" fill="#94A3B8" fontSize="10" fontFamily="monospace">U(x)</text>

          {/* Potential Curve with Minima (A at x=110, y=90) and Maxima (B at x=190, y=40) and Flat (C at x=260, y=65) */}
          <path
            d="M 50 35 C 80 110, 140 110, 160 70 C 175 40, 205 40, 225 65 L 290 65"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="2.5"
          />

          {/* Equilibrium markers */}
          {/* Point A */}
          <circle cx="110" cy="98" r={point === 'A' ? 6 : 4} fill={point === 'A' ? '#10B981' : '#64748B'} stroke="#fff" strokeWidth="1.5" />
          <text x="110" y="115" fill="#10B981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A</text>

          {/* Point B */}
          <circle cx="190" cy="46" r={point === 'B' ? 6 : 4} fill={point === 'B' ? '#FB7185' : '#64748B'} stroke="#fff" strokeWidth="1.5" />
          <text x="190" y="38" fill="#FB7185" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B</text>

          {/* Point C */}
          <circle cx="260" cy="65" r={point === 'C' ? 6 : 4} fill={point === 'C' ? '#38BDF8' : '#64748B'} stroke="#fff" strokeWidth="1.5" />
          <text x="260" y="80" fill="#38BDF8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">C</text>
        </svg>
      </div>

      <div className="space-y-1 text-xs">
        <div className="flex items-center justify-between font-mono font-semibold" style={{ color: curr.color }}>
          <span>{curr.type}</span>
          <span className="text-slate-300">{curr.cond}</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed">{curr.force}</p>
      </div>
    </div>
  );
}

/* ── 4. Spring Potential Energy Visual (F_s = -kx, U_s = ½kx²) ───────────── */

export function SpringPotentialEnergyVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
          Ideal Spring: Hooke's Law &amp; Parabolic Potential
        </span>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          U = ½kx²
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Force vs Extension */}
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-400 block">Restoring Force F_s = -kx</span>
          <svg viewBox="0 0 160 100" className="w-full h-24">
            <line x1="20" y1="50" x2="140" y2="50" stroke="#475569" strokeWidth="1" />
            <line x1="80" y1="10" x2="80" y2="90" stroke="#475569" strokeWidth="1" />
            <line x1="30" y1="20" x2="130" y2="80" stroke="#FB7185" strokeWidth="2" />
            <text x="135" y="48" fill="#94A3B8" fontSize="8" fontFamily="monospace">+x</text>
            <text x="75" y="15" fill="#94A3B8" fontSize="8" fontFamily="monospace">+F</text>
            <polygon points="80,50 130,50 130,80" fill="rgba(251, 113, 133, 0.2)" />
            <text x="110" y="65" fill="#FB7185" fontSize="8" fontFamily="monospace">Area = ½kx²</text>
          </svg>
        </div>

        {/* Parabolic Potential Energy */}
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-400 block">Elastic Potential U = ½kx²</span>
          <svg viewBox="0 0 160 100" className="w-full h-24">
            <line x1="20" y1="85" x2="140" y2="85" stroke="#475569" strokeWidth="1" />
            <line x1="80" y1="10" x2="80" y2="90" stroke="#475569" strokeWidth="1" />
            {/* Parabola */}
            <path d="M 30 20 Q 80 95 130 20" fill="none" stroke="#34D399" strokeWidth="2" />
            <text x="135" y="83" fill="#94A3B8" fontSize="8" fontFamily="monospace">x</text>
            <text x="75" y="15" fill="#94A3B8" fontSize="8" fontFamily="monospace">U_s</text>
            <text x="80" y="98" fill="#34D399" fontSize="8" textAnchor="middle" fontFamily="monospace">x=0 (Min)</text>
          </svg>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Work done by the spring force when moving from <InlineMath expr="x_i" /> to <InlineMath expr="x_f" /> is <InlineMath expr="W_s = \frac{1}{2}k(x_i^2 - x_f^2)" />. Work done <em>against</em> the spring is stored as potential energy <InlineMath expr="U_s = \frac{1}{2}kx^2" />. Both compression (<InlineMath expr="x < 0" />) and elongation (<InlineMath expr="x > 0" />) store strictly positive potential energy!
      </p>
    </div>
  );
}

/* ── 5. Mechanical Energy Conservation Visual (Rollercoaster / Height Tradeoff) ── */

export function MechanicalEnergyConservationVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-violet-400 font-semibold uppercase tracking-wider">
          Isolated Conservative System: E_mech = K + U = Constant
        </span>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          ΔK + ΔU = 0
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Ground */}
          <line x1="20" y1="110" x2="300" y2="110" stroke="#334155" strokeWidth="1.5" />

          {/* Roller Track */}
          <path
            d="M 30 30 C 80 30, 110 110, 160 110 C 210 110, 240 60, 290 60"
            fill="none"
            stroke="#64748B"
            strokeWidth="3"
          />

          {/* State 1: High potential, zero/low kinetic */}
          <circle cx="45" cy="30" r="7" fill="#A78BFA" stroke="#fff" strokeWidth="1.5" />
          <text x="45" y="18" fill="#A78BFA" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">U=max, K=0</text>

          {/* State 2: Bottom, zero potential, max kinetic */}
          <circle cx="160" cy="103" r="7" fill="#38BDF8" stroke="#fff" strokeWidth="1.5" />
          <text x="160" y="125" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">U=0, K=max (v=√(2gh))</text>

          {/* State 3: Intermediate height */}
          <circle cx="280" cy="60" r="7" fill="#F59E0B" stroke="#fff" strokeWidth="1.5" />
          <text x="275" y="48" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">K + U = E_total</text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        In the absence of nonconservative forces (<InlineMath expr="W_{\text{nc}} = 0" />), total mechanical energy is strictly conserved. If friction or air drag is present, <InlineMath expr="W_{\text{nc}} = \Delta E_{\text{mech}} = E_f - E_i < 0" /> (energy dissipated as thermal energy).
      </p>
    </div>
  );
}

/* ── 6. Collisions Restitution Visual (Elastic vs Inelastic Regimes) ───────── */

export function CollisionsRestitutionVisual() {
  const [regime, setRegime] = useState<'elastic' | 'inelastic' | 'perfectly_inelastic'>('elastic');

  const configs = {
    elastic: {
      eVal: 'e = 1',
      title: 'Perfectly Elastic Collision',
      pCons: 'Conserved',
      kCons: 'Conserved (ΔK = 0)',
      formula: 'v_2 - v_1 = u_1 - u_2',
      color: '#10B981',
      example: 'Atomic/subatomic collisions, steel balls with zero deformation loss.'
    },
    inelastic: {
      eVal: '0 < e < 1',
      title: 'Partially Inelastic Collision',
      pCons: 'Conserved',
      kCons: 'Lost to deformation/heat (ΔK > 0)',
      formula: 'e = (v_2 - v_1) / (u_1 - u_2)',
      color: '#F59E0B',
      example: 'Real macroscopic collisions (bouncing tennis ball, billiard balls).'
    },
    perfectly_inelastic: {
      eVal: 'e = 0',
      title: 'Perfectly Inelastic Collision',
      pCons: 'Conserved',
      kCons: 'Maximum Kinetic Energy Lost',
      formula: 'v_common = (m_1 u_1 + m_2 u_2) / (m_1 + m_2)',
      color: '#FB7185',
      example: 'Bullet embedding into a wooden block, clay sticking to a cart.'
    }
  };

  const curr = configs[regime];

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Collision Classification by Restitution: e = (v₂ - v₁) / (u₁ - u₂)
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setRegime('elastic')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              regime === 'elastic' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            e = 1 (Elastic)
          </button>
          <button
            onClick={() => setRegime('inelastic')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              regime === 'inelastic' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            0 &lt; e &lt; 1
          </button>
          <button
            onClick={() => setRegime('perfectly_inelastic')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              regime === 'perfectly_inelastic' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            e = 0 (Stick)
          </button>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold" style={{ color: curr.color }}>{curr.title} ({curr.eVal})</span>
          <span className="text-slate-300 bg-white/5 px-2 py-0.5 rounded">{curr.formula}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2 rounded bg-black/30 border border-white/[0.04]">
            <span className="text-slate-400 block font-mono text-[10px]">Total Momentum:</span>
            <span className="text-emerald-400 font-semibold">{curr.pCons}</span>
          </div>
          <div className="p-2 rounded bg-black/30 border border-white/[0.04]">
            <span className="text-slate-400 block font-mono text-[10px]">Kinetic Energy:</span>
            <span className="font-semibold" style={{ color: curr.color }}>{curr.kCons}</span>
          </div>
        </div>

        <p className="text-slate-400 text-xs">{curr.example}</p>
      </div>
    </div>
  );
}

/* ── 7. Interactive Spring Energy Simulator (k, x, stored U, max speed) ───── */

export function InteractiveSpringEnergySimulator() {
  const [k, setK] = useState<number>(200); // N/m
  const [xCm, setXCm] = useState<number>(15); // cm
  const massKg = 0.5; // kg attached mass

  const xM = xCm / 100;
  const storedEnergyJ = 0.5 * k * xM * xM;
  const restoringForceN = k * xM;
  const maxVelocity = Math.sqrt((k * xM * xM) / massKg);

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-emerald-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Interactive Spring Energy &amp; Release Velocity Lab
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          U = ½kx² → ½mv²
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Spring Stiffness (k):</span>
            <span className="text-emerald-300 font-bold">{k} N/m</span>
          </div>
          <input
            type="range"
            min="50"
            max="600"
            step="25"
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-[#1E2536] rounded-lg"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Compression / Stretch (x):</span>
            <span className="text-sky-300 font-bold">{xCm} cm ({xM.toFixed(2)} m)</span>
          </div>
          <input
            type="range"
            min="2"
            max="40"
            step="1"
            value={xCm}
            onChange={(e) => setXCm(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-[#1E2536] rounded-lg"
          />
        </div>
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Elastic Potential U</span>
          <span className="text-sm font-mono font-bold text-emerald-400">
            {storedEnergyJ.toFixed(2)} J
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Peak Restoring Force</span>
          <span className="text-sm font-mono font-bold text-amber-400">
            {restoringForceN.toFixed(1)} N
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Launch Speed (m=0.5kg)</span>
          <span className="text-sm font-mono font-bold text-sky-400">
            {maxVelocity.toFixed(2)} m/s
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 8. Interactive Collision Calculator (1D Masses, Speeds, Restitution e) ── */

export function InteractiveCollisionCalculator() {
  const [m1, setM1] = useState<number>(2); // kg
  const [m2, setM2] = useState<number>(1); // kg
  const [u1, setU1] = useState<number>(6); // m/s
  const [u2, setU2] = useState<number>(0); // m/s
  const [eVal, setEVal] = useState<number>(1); // elastic by default

  // 1D Collision formulas:
  // v1 = [ (m1 - e*m2)*u1 + (1 + e)*m2*u2 ] / (m1 + m2)
  // v2 = [ (1 + e)*m1*u1 + (m2 - e*m1)*u2 ] / (m1 + m2)
  const denom = m1 + m2;
  const v1 = ((m1 - eVal * m2) * u1 + (1 + eVal) * m2 * u2) / denom;
  const v2 = ((1 + eVal) * m1 * u1 + (m2 - eVal * m1) * u2) / denom;

  const initP = m1 * u1 + m2 * u2;
  const finalP = m1 * v1 + m2 * v2;

  const initK = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
  const finalK = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const deltaK = finalK - initK;

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-sky-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            1D Collision Simulator &amp; Kinetic Energy Loss
          </span>
        </div>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          e = {eVal.toFixed(2)}
        </span>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs font-mono">
        <div className="p-2 rounded bg-[#121622] border border-white/[0.06]">
          <span className="text-slate-400 block text-[10px]">Mass m₁: {m1} kg</span>
          <input
            type="range"
            min="1"
            max="10"
            value={m1}
            onChange={(e) => setM1(Number(e.target.value))}
            className="w-full accent-sky-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06]">
          <span className="text-slate-400 block text-[10px]">Mass m₂: {m2} kg</span>
          <input
            type="range"
            min="1"
            max="10"
            value={m2}
            onChange={(e) => setM2(Number(e.target.value))}
            className="w-full accent-amber-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06]">
          <span className="text-slate-400 block text-[10px]">Speed u₁: {u1} m/s</span>
          <input
            type="range"
            min="-10"
            max="15"
            value={u1}
            onChange={(e) => setU1(Number(e.target.value))}
            className="w-full accent-sky-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06]">
          <span className="text-slate-400 block text-[10px]">Restitution e: {eVal}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={eVal}
            onChange={(e) => setEVal(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1 bg-[#1E2536] rounded"
          />
        </div>
      </div>

      {/* Solution Results */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block">Final Speed v₁</span>
          <span className="text-sm font-mono font-bold text-sky-400">{v1.toFixed(2)} m/s</span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block">Final Speed v₂</span>
          <span className="text-sm font-mono font-bold text-amber-400">{v2.toFixed(2)} m/s</span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block">Momentum Conserved</span>
          <span className="text-xs font-mono font-bold text-emerald-400">
            P = {finalP.toFixed(1)} kg·m/s
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block">ΔK (Energy Loss)</span>
          <span className={`text-xs font-mono font-bold ${Math.abs(deltaK) < 0.05 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {deltaK.toFixed(1)} J {Math.abs(deltaK) < 0.05 ? '(0 Loss)' : 'lost'}
          </span>
        </div>
      </div>
    </div>
  );
}
