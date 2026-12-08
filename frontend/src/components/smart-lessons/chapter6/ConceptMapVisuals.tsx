'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RotateCw,
  Compass,
  Scale,
  Zap,
  Target,
  Layers,
  ArrowRight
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

/* ── 1. Centre of Mass 2-Particle Visual ─────────────────────────────────── */

export function CentreOfMassVisual() {
  const [ratioMode, setRatioMode] = useState<'equal' | 'heavy1' | 'heavy2'>('heavy1');

  const configs = {
    equal: { m1: 2, m2: 2, comPct: 50, label: 'm₁ = m₂ (COM exactly at midpoint L/2)', color: '#38BDF8' },
    heavy1: { m1: 6, m2: 2, comPct: 25, label: 'm₁ = 3m₂ (COM 3× closer to m₁: r₁ = L/4, r₂ = 3L/4)', color: '#F59E0B' },
    heavy2: { m1: 1, m2: 7, comPct: 87.5, label: 'm₂ = 7m₁ (COM 7× closer to m₂ near right)', color: '#FB7185' }
  };

  const curr = configs[ratioMode];
  const comX = 50 + (220 * curr.comPct) / 100;

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Centre of Mass Principle: m₁ r₁ = m₂ r₂
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setRatioMode('equal')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              ratioMode === 'equal' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            m₁ = m₂
          </button>
          <button
            onClick={() => setRatioMode('heavy1')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              ratioMode === 'heavy1' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            m₁ = 3m₂
          </button>
          <button
            onClick={() => setRatioMode('heavy2')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              ratioMode === 'heavy2' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            m₂ = 7m₁
          </button>
        </div>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 120" className="w-full h-full max-w-[320px]">
          {/* Connecting rod */}
          <line x1="50" y1="60" x2="270" y2="60" stroke="#475569" strokeWidth="4" />

          {/* Mass 1 (left) */}
          <circle cx="50" cy="60" r={Math.min(22, 10 + curr.m1 * 2)} fill="#38BDF8" stroke="#fff" strokeWidth="1.5" />
          <text x="50" y="64" fill="#0B0D14" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {curr.m1}kg
          </text>
          <text x="50" y="95" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="monospace">x = 0</text>

          {/* Mass 2 (right) */}
          <circle cx="270" cy="60" r={Math.min(22, 10 + curr.m2 * 2)} fill="#A78BFA" stroke="#fff" strokeWidth="1.5" />
          <text x="270" y="64" fill="#0B0D14" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {curr.m2}kg
          </text>
          <text x="270" y="95" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="monospace">x = L</text>

          {/* COM Marker (Fulcrum triangle) */}
          <polygon
            points={`${comX},48 ${comX - 6},36 ${comX + 6},36`}
            fill="#F59E0B"
            stroke="#fff"
            strokeWidth="1"
          />
          <line x1={comX} y1="36" x2={comX} y2="82" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx={comX} cy="60" r="4" fill="#F59E0B" />
          <text x={comX} y="30" fill="#F59E0B" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            COM
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs pt-1 px-1 border-t border-white/[0.06]">
        <span className="font-mono font-semibold" style={{ color: curr.color }}>
          {curr.label}
        </span>
        <span className="text-slate-400 text-[11px]">r₁/r₂ = m₂/m₁</span>
      </div>
    </div>
  );
}

/* ── 2. Motion of Centre of Mass & Explosion Visual ───────────────────────── */

export function MotionOfComExplosionVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
          Internal Explosion: Σ F_int = 0 ⇒ a_cm = g (Parabola Preserved)
        </span>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          F_ext = M a_cm
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Ground */}
          <line x1="20" y1="115" x2="300" y2="115" stroke="#334155" strokeWidth="1.5" />

          {/* Intact Parabolic Arc to Apex (x: 30 to 160) */}
          <path d="M 30 115 Q 95 20 160 30" fill="none" stroke="#38BDF8" strokeWidth="2.5" />

          {/* Unbroken Continuation of COM (Dashed Yellow Parabola) */}
          <path d="M 160 30 Q 225 40 290 115" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
          <text x="290" y="125" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">COM Lands Here</text>

          {/* Explosion Star at Apex */}
          <circle cx="160" cy="30" r="5" fill="#EF4444" stroke="#fff" strokeWidth="1.5" />
          <text x="160" y="18" fill="#EF4444" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">💥 Explosion</text>

          {/* Fragment A (Shoots backward/down) */}
          <path d="M 160 30 Q 180 50 190 115" fill="none" stroke="#FB7185" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="190" cy="115" r="3.5" fill="#FB7185" />
          <text x="190" y="108" fill="#FB7185" fontSize="8" textAnchor="middle" fontFamily="monospace">Frag A</text>

          {/* Fragment B (Shoots forward/far) */}
          <path d="M 160 30 Q 240 10 310 115" fill="none" stroke="#34D399" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="310" cy="115" r="3.5" fill="#34D399" />
          <text x="298" y="105" fill="#34D399" fontSize="8" textAnchor="middle" fontFamily="monospace">Frag B</text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Because explosive forces are internal mutual forces that cancel identically by Newton's Third Law (<InlineMath expr="\sum \vec{F}_{\text{int}} = 0" />), the net external force on the system is solely gravity (<InlineMath expr="\vec{F}_{\text{ext}} = M\vec{g}" />). Therefore, the centre of mass continues along its original parabolic flight trajectory unchanged!
      </p>
    </div>
  );
}

/* ── 3. Vector Product & Right-Hand Rule Visual (C = A × B) ───────────────── */

export function VectorProductRightHandVisual() {
  const [reversed, setReversed] = useState(false);

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-violet-400 font-semibold uppercase tracking-wider">
          Vector Cross Product: C = A × B = - (B × A)
        </span>
        <button
          onClick={() => setReversed((prev) => !prev)}
          className={`px-2.5 py-1 rounded text-[10px] font-mono font-medium transition-colors ${
            reversed
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              : 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
          }`}
        >
          {reversed ? 'Reversed: B × A = -C' : 'Normal: A × B = +C'}
        </button>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Baseline Plane */}
          <polygon points="60,95 240,95 210,65 30,65" fill="rgba(148, 163, 184, 0.08)" stroke="#475569" strokeWidth="1" />

          {/* Vector A (along plane x) */}
          <line x1="120" y1="80" x2="220" y2="80" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="220" cy="80" r="3" fill="#38BDF8" />
          <text x="230" y="84" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">A →</text>

          {/* Vector B (angled in plane) */}
          <line x1="120" y1="80" x2="175" y2="50" stroke="#34D399" strokeWidth="2.5" />
          <circle cx="175" cy="50" r="3" fill="#34D399" />
          <text x="182" y="48" fill="#34D399" fontSize="11" fontWeight="bold" fontFamily="monospace">B →</text>

          {/* Angle arc */}
          <path d="M 150 80 A 30 30 0 0 0 145 66" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="156" y="72" fill="#94A3B8" fontSize="9" fontFamily="monospace">θ</text>

          {/* Vector C = A × B or B × A (Normal to plane) */}
          {!reversed ? (
            <>
              <line x1="120" y1="80" x2="120" y2="20" stroke="#A78BFA" strokeWidth="3" />
              <polygon points="120,15 116,25 124,25" fill="#A78BFA" />
              <text x="130" y="24" fill="#A78BFA" fontSize="11" fontWeight="bold" fontFamily="monospace">C = A × B (Up ↑)</text>
            </>
          ) : (
            <>
              <line x1="120" y1="80" x2="120" y2="125" stroke="#FB7185" strokeWidth="3" />
              <polygon points="120,128 116,118 124,118" fill="#FB7185" />
              <text x="130" y="122" fill="#FB7185" fontSize="11" fontWeight="bold" fontFamily="monospace">-C = B × A (Down ↓)</text>
            </>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs pt-1 px-1 border-t border-white/[0.06]">
        <span className="font-mono text-slate-300">
          |A × B| = AB sin θ = Area of Parallelogram
        </span>
        <span className="text-amber-400 font-mono text-[11px]">Anti-commutative: A × B = -(B × A)</span>
      </div>
    </div>
  );
}

/* ── 4. Torque & Moment Arm Visual (τ = r × F = r F sin θ) ─────────────────── */

export function TorqueLeverArmVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
          Torque &amp; Perpendicular Lever Arm: τ = F r_perp = r F sin θ
        </span>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          τ = r × F
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Pivot point O */}
          <circle cx="50" cy="85" r="6" fill="#64748B" stroke="#fff" strokeWidth="1.5" />
          <text x="50" y="105" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">Pivot O</text>

          {/* Lever arm vector r (Wrench) */}
          <line x1="50" y1="85" x2="210" y2="85" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <text x="130" y="78" fill="#CBD5E1" fontSize="10" textAnchor="middle" fontFamily="monospace">r (length)</text>

          {/* Force vector F acting at angle */}
          <line x1="210" y1="85" x2="260" y2="30" stroke="#F59E0B" strokeWidth="2.5" />
          <polygon points="263,26 254,30 259,37" fill="#F59E0B" />
          <text x="268" y="32" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">F →</text>

          {/* Line of action of force (dashed) */}
          <line x1="160" y1="140" x2="280" y2="8" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />

          {/* Perpendicular distance r_perp from pivot O to line of action */}
          <line x1="50" y1="85" x2="185" y2="112" stroke="#34D399" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="110" y="112" fill="#34D399" fontSize="9" fontWeight="bold" fontFamily="monospace">r_perp = r sin θ</text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Torque measures the rotational turning effectiveness of a force. A force passing directly through the pivot (<InlineMath expr="\theta = 0^\circ" /> or <InlineMath expr="180^\circ" />) creates <InlineMath expr="r_{\perp} = 0" />, generating zero torque regardless of its magnitude! Maximum torque occurs at right angles (<InlineMath expr="\theta = 90^\circ" />).
      </p>
    </div>
  );
}

/* ── 5. Rigid Body Equilibrium (Leaning Ladder Statics) ──────────────────── */

export function RigidBodyEquilibriumLadderVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
          Rigid Body Equilibrium: Σ F_x = 0, Σ F_y = 0, Σ τ = 0
        </span>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Statics
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Wall and Floor */}
          <line x1="80" y1="15" x2="80" y2="115" stroke="#475569" strokeWidth="3" />
          <line x1="75" y1="115" x2="280" y2="115" stroke="#475569" strokeWidth="3" />
          <text x="45" y="40" fill="#94A3B8" fontSize="9" fontFamily="monospace">Smooth Wall</text>
          <text x="210" y="126" fill="#94A3B8" fontSize="9" fontFamily="monospace">Rough Floor (μ)</text>

          {/* Ladder */}
          <line x1="80" y1="25" x2="220" y2="115" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />

          {/* Forces */}
          {/* Normal from wall N_w */}
          <line x1="80" y1="25" x2="130" y2="25" stroke="#38BDF8" strokeWidth="2" />
          <polygon points="132,25 124,22 124,28" fill="#38BDF8" />
          <text x="135" y="28" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">N_w</text>

          {/* Normal from floor N_f */}
          <line x1="220" y1="115" x2="220" y2="70" stroke="#34D399" strokeWidth="2" />
          <polygon points="220,68 217,76 223,76" fill="#34D399" />
          <text x="225" y="75" fill="#34D399" fontSize="9" fontWeight="bold" fontFamily="monospace">N_f = W</text>

          {/* Friction from floor f_s (points left toward wall) */}
          <line x1="220" y1="115" x2="175" y2="115" stroke="#FB7185" strokeWidth="2" />
          <polygon points="172,115 180,112 180,118" fill="#FB7185" />
          <text x="160" y="126" fill="#FB7185" fontSize="9" fontWeight="bold" fontFamily="monospace">f_s = N_w</text>

          {/* Weight W at COM (midpoint) */}
          <line x1="150" y1="70" x2="150" y2="105" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="150,108 147,100 153,100" fill="#F59E0B" />
          <circle cx="150" cy="70" r="3.5" fill="#F59E0B" />
          <text x="155" y="95" fill="#F59E0B" fontSize="9" fontWeight="bold" fontFamily="monospace">W = mg</text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Translational equilibrium requires <InlineMath expr="N_w = f_s" /> and <InlineMath expr="N_f = W" />. Taking torque about the base eliminates floor forces, giving <InlineMath expr="N_w (L \sin\theta) = W (\frac{L}{2} \cos\theta) \implies \tan\theta_{\text{min}} = \frac{1}{2\mu_s}" /> for no slipping!
      </p>
    </div>
  );
}

/* ── 6. Moment of Inertia Theorems Visual (Parallel & Perpendicular Axis) ─── */

export function MomentOfInertiaTheoremsVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Moment of Inertia Theorems &amp; Radius of Gyration k = √(I/M)
        </span>
        <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
          I = I_cm + Md²
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Parallel Axis */}
        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1.5">
          <span className="text-[10px] font-mono text-amber-300 block uppercase">
            Parallel-Axis Theorem (Any 3D Body)
          </span>
          <div className="text-xs font-mono text-sky-300">
            <InlineMath expr="I = I_{\text{cm}} + M d^2" />
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Axis must be parallel to an axis passing through the <em>Centre of Mass</em>. Moment of inertia is minimum about the COM axis!
          </p>
        </div>

        {/* Perpendicular Axis */}
        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1.5">
          <span className="text-[10px] font-mono text-emerald-300 block uppercase">
            Perpendicular-Axis (2D Laminas Only)
          </span>
          <div className="text-xs font-mono text-emerald-300">
            <InlineMath expr="I_z = I_x + I_y" />
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Valid strictly for flat 2D planar bodies (discs, rings, plates). Never apply to spheres or 3D cylinders!
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── 7. Angular Momentum Conservation Visual (Spinning Skater) ───────────── */

export function AngularMomentumConservationVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-violet-400 font-semibold uppercase tracking-wider">
          Conservation of Angular Momentum: L = I₁ ω₁ = I₂ ω₂ = Constant
        </span>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          τ_ext = 0
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* State 1: Extended Arms */}
          <g transform="translate(30, 15)">
            <line x1="50" y1="10" x2="50" y2="95" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="50" cy="30" r="8" fill="#38BDF8" />
            <line x1="20" y1="50" x2="80" y2="50" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="20" cy="50" r="4" fill="#F59E0B" />
            <circle cx="80" cy="50" r="4" fill="#F59E0B" />
            <path d="M 38 75 A 15 15 0 0 0 62 75" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="50" y="105" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              I₁ Large, ω₁ Slow
            </text>
          </g>

          {/* Transformation Arrow */}
          <line x1="140" y1="65" x2="175" y2="65" stroke="#A78BFA" strokeWidth="2" />
          <polygon points="178,65 170,62 170,68" fill="#A78BFA" />
          <text x="158" y="55" fill="#A78BFA" fontSize="8" textAnchor="middle" fontFamily="monospace">Tuck In</text>

          {/* State 2: Tucked Arms */}
          <g transform="translate(180, 15)">
            <line x1="50" y1="10" x2="50" y2="95" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="50" cy="30" r="8" fill="#34D399" />
            <line x1="38" y1="50" x2="62" y2="50" stroke="#34D399" strokeWidth="4" />
            <circle cx="38" cy="50" r="4" fill="#F59E0B" />
            <circle cx="62" cy="50" r="4" fill="#F59E0B" />
            <path d="M 32 75 A 22 22 0 0 0 68 75" fill="none" stroke="#34D399" strokeWidth="2.5" />
            <text x="50" y="105" fill="#34D399" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              I₂ Small, ω₂ Fast!
            </text>
          </g>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500 text-xs text-amber-200">
        <strong className="text-amber-300">IISER Concept Trap: </strong>
        Rotational kinetic energy <InlineMath expr="K_{\text{rot}} = \frac{L^2}{2I}" /> INCREASES when arms are tucked because the skater does positive internal muscular work against centrifugal inertia!
      </div>
    </div>
  );
}

/* ── 8. Interactive Torque & Moment Arm Simulator ─────────────────────────── */

export function InteractiveTorqueMomentArmSimulator() {
  const [r, setR] = useState<number>(0.8); // meters
  const [f, setF] = useState<number>(50); // Newtons
  const [thetaDeg, setThetaDeg] = useState<number>(60); // degrees

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const rPerp = r * sinTheta;
  const torque = r * f * sinTheta;

  // Assume moment of inertia I = 2 kg·m²
  const I_val = 2.0;
  const alpha = torque / I_val;

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-amber-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Torque &amp; Angular Acceleration Calculator
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          τ = r F sin θ = I α
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs font-mono">
        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Lever Arm r:</span>
            <span className="text-sky-300 font-bold">{r.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.05"
            value={r}
            onChange={(e) => setR(Number(e.target.value))}
            className="w-full accent-sky-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Force F:</span>
            <span className="text-amber-300 font-bold">{f} N</span>
          </div>
          <input
            type="range"
            min="10"
            max="150"
            step="5"
            value={f}
            onChange={(e) => setF(Number(e.target.value))}
            className="w-full accent-amber-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Angle θ:</span>
            <span className="text-emerald-300 font-bold">{thetaDeg}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={thetaDeg}
            onChange={(e) => setThetaDeg(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1 bg-[#1E2536] rounded"
          />
        </div>
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Lever Arm r_perp</span>
          <span className="text-sm font-mono font-bold text-sky-400">
            {rPerp.toFixed(3)} m
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Torque Magnitude τ</span>
          <span className="text-sm font-mono font-bold text-amber-400">
            {torque.toFixed(2)} N·m
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Angular Accel α</span>
          <span className="text-sm font-mono font-bold text-emerald-400">
            {alpha.toFixed(2)} rad/s²
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 9. Interactive Angular Momentum & Skater Simulator ───────────────────── */

export function InteractiveAngularMomentumConservationSimulator() {
  const [r1, setR1] = useState<number>(1.2); // m initial radius
  const [r2, setR2] = useState<number>(0.4); // m tucked radius
  const [omega1, setOmega1] = useState<number>(3.0); // rad/s initial spin
  const massKg = 60; // kg total body mass

  // Moment of inertia approximated as I = M * R^2 * 0.4
  const I1 = massKg * r1 * r1 * 0.4;
  const I2 = massKg * r2 * r2 * 0.4;

  const L_val = I1 * omega1;
  const omega2 = L_val / I2;

  const K1 = 0.5 * I1 * omega1 * omega1;
  const K2 = 0.5 * I2 * omega2 * omega2;
  const deltaK = K2 - K1;

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-violet-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Spinning Skater Conservation Lab
          </span>
        </div>
        <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
          L = I ω = const
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs font-mono">
        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Extended Arm R₁:</span>
            <span className="text-sky-300 font-bold">{r1.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.8"
            max="1.5"
            step="0.05"
            value={r1}
            onChange={(e) => setR1(Number(e.target.value))}
            className="w-full accent-sky-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Tucked Arm R₂:</span>
            <span className="text-emerald-300 font-bold">{r2.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="0.7"
            step="0.05"
            value={r2}
            onChange={(e) => setR2(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1 bg-[#1E2536] rounded"
          />
        </div>

        <div className="p-2 rounded bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Initial Spin ω₁:</span>
            <span className="text-amber-300 font-bold">{omega1.toFixed(1)} rad/s</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={omega1}
            onChange={(e) => setOmega1(Number(e.target.value))}
            className="w-full accent-amber-500 h-1 bg-[#1E2536] rounded"
          />
        </div>
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Inertia Drop (I₁ → I₂)</span>
          <span className="text-xs font-mono font-bold text-sky-400">
            {I1.toFixed(1)} → {I2.toFixed(1)} kg·m²
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Spin Boost ω₂</span>
          <span className="text-sm font-mono font-bold text-emerald-400">
            {omega2.toFixed(1)} rad/s ({(omega2 / omega1).toFixed(1)}×)
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Conserved Angular L</span>
          <span className="text-xs font-mono font-bold text-violet-400">
            {L_val.toFixed(1)} J·s
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Work Done (ΔK_rot)</span>
          <span className="text-xs font-mono font-bold text-amber-400">
            +{deltaK.toFixed(0)} J gained
          </span>
        </div>
      </div>
    </div>
  );
}
