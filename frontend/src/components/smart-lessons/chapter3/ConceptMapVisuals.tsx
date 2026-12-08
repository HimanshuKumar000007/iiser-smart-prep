'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Compass, ArrowRight, Activity } from 'lucide-react';

/* ── KaTeX Math Rendering Components ─────────────────────────────────────── */

export function MathExpression({ latex, className = '' }: { latex: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  }, [latex]);

  return (
    <div
      className={`overflow-x-auto no-scrollbar py-1 my-0.5 text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ latex, className = '' }: { latex: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  }, [latex]);

  return (
    <span
      className={`inline-block mx-0.5 text-slate-100 align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── 1. Vector Resolution Visual (Ax = A cos θ, Ay = A sin θ) ─────────────── */

export function VectorResolutionVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-sky-300 font-mono">Vector Resolution in 2D Cartesian Frame</span>
        <span className="text-[11px] text-slate-400 font-mono">A = Ax î + Ay ĵ</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-sky" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-emerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
            </marker>
            <marker id="arrow-slate" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#64748B" />
            </marker>
          </defs>

          {/* Grid lines */}
          <line x1="40" y1="20" x2="40" y2="150" stroke="#1E293B" strokeWidth="1" />
          <line x1="40" y1="150" x2="300" y2="150" stroke="#1E293B" strokeWidth="1" />
          <line x1="40" y1="50" x2="300" y2="50" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="2,2" />
          <line x1="220" y1="20" x2="220" y2="150" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="2,2" />

          {/* Axes with arrowheads */}
          <line x1="40" y1="150" x2="300" y2="150" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
          <line x1="40" y1="150" x2="40" y2="20" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
          <text x="295" y="165" fill="#94A3B8" fontSize="10" fontFamily="monospace">x</text>
          <text x="28" y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">y</text>
          <text x="30" y="165" fill="#64748B" fontSize="10" fontFamily="monospace">O</text>

          {/* Projections (dashed) */}
          <line x1="220" y1="50" x2="220" y2="150" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,3" />
          <line x1="220" y1="50" x2="40" y2="50" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,3" />

          {/* Horizontal Component Ax (Amber) */}
          <line x1="40" y1="150" x2="215" y2="150" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow-amber)" />
          <text x="120" y="165" fill="#FCD34D" fontSize="10" fontWeight="bold" fontFamily="monospace">Ax = A cos θ</text>

          {/* Vertical Component Ay (Emerald) */}
          <line x1="40" y1="150" x2="40" y2="55" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" />
          <text x="45" y="105" fill="#6EE7B7" fontSize="10" fontWeight="bold" fontFamily="monospace">Ay = A sin θ</text>

          {/* Main Vector A (Sky Blue) */}
          <line x1="40" y1="150" x2="216" y2="52" stroke="#38BDF8" strokeWidth="3" markerEnd="url(#arrow-sky)" />
          <text x="135" y="90" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">Vector A</text>

          {/* Angle Arc */}
          <path d="M 80,150 A 40,40 0 0,0 72,132" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="85" y="142" fill="#FCD34D" fontSize="10" fontFamily="monospace">θ</text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
        <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px]">
          <span className="text-amber-400 font-bold">A_x: </span> A · cos(θ) (adjacent)
        </div>
        <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px]">
          <span className="text-emerald-400 font-bold">A_y: </span> A · sin(θ) (opposite)
        </div>
      </div>
    </div>
  );
}

/* ── 2. Vector Addition Visual (Parallelogram Law & Triangle Law) ─────────── */

export function VectorAdditionVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-rose-300 font-mono">Parallelogram Law of Vector Addition</span>
        <span className="text-[11px] text-slate-400 font-mono">R = √(A² + B² + 2AB cos θ)</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-sky-2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-violet" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#A78BFA" />
            </marker>
            <marker id="arrow-rose" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#FB7185" />
            </marker>
          </defs>

          {/* Parallelogram dashed boundaries */}
          <line x1="160" y1="140" x2="260" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
          <line x1="100" y1="60" x2="260" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

          {/* Vector A (Horizontal Sky Blue) */}
          <line x1="30" y1="140" x2="155" y2="140" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-sky-2)" />
          <text x="85" y="155" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">Vector A</text>

          {/* Vector B (Angled Violet) */}
          <line x1="30" y1="140" x2="96" y2="64" stroke="#A78BFA" strokeWidth="2.5" markerEnd="url(#arrow-violet)" />
          <text x="45" y="90" fill="#A78BFA" fontSize="10" fontWeight="bold" fontFamily="monospace">Vector B</text>

          {/* Resultant Vector R (Main Diagonal Rose) */}
          <line x1="30" y1="140" x2="255" y2="63" stroke="#FB7185" strokeWidth="3" markerEnd="url(#arrow-rose)" />
          <text x="145" y="90" fill="#FB7185" fontSize="11" fontWeight="bold" fontFamily="monospace">R = A + B</text>

          {/* Angles */}
          <path d="M 60,140 A 30,30 0 0,0 52,118" fill="none" stroke="#F59E0B" strokeWidth="1" />
          <text x="65" y="132" fill="#FCD34D" fontSize="9" fontFamily="monospace">θ</text>

          <path d="M 75,140 A 45,45 0 0,0 72,122" fill="none" stroke="#FB7185" strokeWidth="1" strokeDasharray="2,2" />
          <text x="82" y="137" fill="#FDA4AF" fontSize="9" fontFamily="monospace">α</text>
        </svg>
      </div>

      <div className="p-2.5 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 space-y-1">
        <div className="flex justify-between">
          <span className="text-slate-400">Magnitude:</span>
          <span className="text-rose-300 font-bold">R = √(A² + B² + 2AB cos θ)</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Orientation:</span>
          <span className="text-amber-300 font-bold">tan α = (B sin θ) / (A + B cos θ)</span>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Projectile Trajectory Parabolic Visual ────────────────────────────── */

export function ProjectileTrajectoryVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-amber-300 font-mono">Parabolic Trajectory under Gravity (g)</span>
        <span className="text-[11px] text-slate-400 font-mono">y = x tan θ (1 - x/R)</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-56 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-amber-p" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-sky-p" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
          </defs>

          {/* Ground axis */}
          <line x1="25" y1="150" x2="295" y2="150" stroke="#475569" strokeWidth="1.5" />
          <text x="25" y="165" fill="#64748B" fontSize="9" fontFamily="monospace">Launch (0,0)</text>
          <text x="245" y="165" fill="#64748B" fontSize="9" fontFamily="monospace">Landing (R,0)</text>

          {/* Parabolic path curve: (30,150) -> Apex (160,40) -> Landing (290,150) */}
          <path d="M 30,150 Q 160,-70 290,150" fill="none" stroke="#F59E0B" strokeWidth="2.5" />

          {/* Launch velocity vector u at θ */}
          <line x1="30" y1="150" x2="70" y2="105" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrow-sky-p)" />
          <text x="50" y="100" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">u (launch)</text>
          <path d="M 50,150 A 20,20 0 0,0 47,135" fill="none" stroke="#38BDF8" strokeWidth="1" />
          <text x="54" y="145" fill="#38BDF8" fontSize="8" fontFamily="monospace">θ</text>

          {/* Apex Point (160, 40) */}
          <circle cx="160" cy="40" r="4" fill="#F59E0B" />
          {/* Velocity at apex is purely horizontal: vx = u cos θ */}
          <line x1="160" y1="40" x2="200" y2="40" stroke="#34D399" strokeWidth="2" markerEnd="url(#arrow-sky-p)" />
          <text x="160" y="30" fill="#34D399" fontSize="9" fontWeight="bold" fontFamily="monospace">v_top = u cos θ (vy = 0)</text>

          {/* Vertical dashed height marker at apex */}
          <line x1="160" y1="40" x2="160" y2="150" stroke="#64748B" strokeWidth="1" strokeDasharray="3,3" />
          <text x="165" y="95" fill="#FCD34D" fontSize="10" fontWeight="bold" fontFamily="monospace">H = u²sin²θ/(2g)</text>

          {/* Horizontal Range R label */}
          <line x1="30" y1="155" x2="290" y2="155" stroke="#38BDF8" strokeWidth="1" />
          <text x="135" y="172" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">Range R = u²sin(2θ)/g</text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10.5px]">
        <div className="p-1.5 rounded-lg bg-black/30 border border-white/5">
          <span className="text-slate-400 block text-[9px]">Flight Time</span>
          <span className="text-sky-300 font-bold">T = 2u·sinθ / g</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/30 border border-white/5">
          <span className="text-slate-400 block text-[9px]">Max Height</span>
          <span className="text-amber-300 font-bold">H = u²sin²θ / 2g</span>
        </div>
        <div className="p-1.5 rounded-lg bg-black/30 border border-white/5">
          <span className="text-slate-400 block text-[9px]">Range</span>
          <span className="text-emerald-300 font-bold">R = u²sin(2θ) / g</span>
        </div>
      </div>
    </div>
  );
}

/* ── 4. Complementary Launch Angles Visual ────────────────────────────────── */

export function ProjectileAnglesComparison() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-300 font-mono">Complementary Angles: Equal Range</span>
        <span className="text-[11px] text-slate-400 font-mono">R(θ) = R(90° - θ)</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Ground */}
          <line x1="30" y1="150" x2="290" y2="150" stroke="#475569" strokeWidth="1.5" />

          {/* 30° Trajectory (Low & Fast, Emerald) */}
          <path d="M 30,150 Q 145,20 260,150" fill="none" stroke="#34D399" strokeWidth="2" />
          <text x="180" y="70" fill="#34D399" fontSize="10" fontFamily="monospace">θ = 30°</text>

          {/* 60° Trajectory (High & Lofty, Amber) */}
          <path d="M 30,150 Q 145,-120 260,150" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <text x="110" y="30" fill="#F59E0B" fontSize="10" fontFamily="monospace">θ = 60° (3× Height)</text>

          {/* 45° Trajectory (Maximum Range R_max, Sky Blue dashed) */}
          <path d="M 30,150 Q 160,-60 290,150" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="250" y="130" fill="#38BDF8" fontSize="9" fontFamily="monospace">45° (R_max)</text>

          {/* Common Landing Point */}
          <circle cx="260" cy="150" r="3.5" fill="#E2E8F0" />
          <text x="240" y="165" fill="#E2E8F0" fontSize="9" fontFamily="monospace">Same R</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span>Height Ratio: <strong className="text-amber-400">H₆₀ / H₃₀ = tan²(60°) = 3</strong></span>
        <span>Range Product: <strong className="text-emerald-400">T₁ T₂ = (2/g) R</strong></span>
      </div>
    </div>
  );
}

/* ── 5. Uniform Circular Motion Orbit Visual ──────────────────────────────── */

export function CircularOrbitVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-300 font-mono">Uniform Circular Motion: Radial ac ⊥ Tangential v</span>
        <span className="text-[11px] text-slate-400 font-mono">ac = v²/r = ω²r</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-v" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-ac" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#FB7185" />
            </marker>
          </defs>

          {/* Orbit Circle */}
          <circle cx="160" cy="90" r="55" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4,4" />
          <circle cx="160" cy="90" r="3" fill="#94A3B8" />
          <text x="150" y="85" fill="#64748B" fontSize="9" fontFamily="monospace">O</text>

          {/* Radius vector to particle at top (160, 35) */}
          <line x1="160" y1="90" x2="160" y2="35" stroke="#64748B" strokeWidth="1" />
          <text x="165" y="70" fill="#94A3B8" fontSize="9" fontFamily="monospace">r</text>

          {/* Particle dot */}
          <circle cx="160" cy="35" r="4.5" fill="#38BDF8" />

          {/* Tangential Velocity v (Leftwards, Sky Blue) */}
          <line x1="160" y1="35" x2="105" y2="35" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-v)" />
          <text x="95" y="25" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">v (tangential)</text>

          {/* Centripetal Acceleration ac (Downwards to Center, Rose) */}
          <line x1="160" y1="35" x2="160" y2="75" stroke="#FB7185" strokeWidth="2.5" markerEnd="url(#arrow-ac)" />
          <text x="165" y="55" fill="#FB7185" fontSize="10" fontWeight="bold" fontFamily="monospace">ac (radial inward)</text>

          {/* 90° right angle marker */}
          <rect x="150" y="35" width="10" height="10" fill="none" stroke="#F59E0B" strokeWidth="1" />

          {/* Angular speed label */}
          <text x="225" y="95" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">ω = 2π / T</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-sky-300">v ⊥ ac (Perpendicular at all times)</span>
        <span className="text-emerald-400">Power P = F · v = 0 (Zero Work Done)</span>
      </div>
    </div>
  );
}

/* ── 6. Horizontal Projection from Cliff Visual ───────────────────────────── */

export function HorizontalProjectionVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-cyan-300 font-mono">Horizontal Projection from Height h</span>
        <span className="text-[11px] text-slate-400 font-mono">R = u √(2h/g)</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-sky-h" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
          </defs>

          {/* Cliff rectangle on left */}
          <rect x="30" y="40" width="40" height="110" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <text x="35" y="100" fill="#94A3B8" fontSize="10" fontFamily="monospace">Cliff (h)</text>

          {/* Ground */}
          <line x1="30" y1="150" x2="290" y2="150" stroke="#64748B" strokeWidth="1.5" />

          {/* Horizontal launch arrow u */}
          <line x1="70" y1="40" x2="120" y2="40" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-sky-h)" />
          <text x="85" y="30" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">u (θ = 0°)</text>

          {/* Half parabola: from (70, 40) to landing (230, 150) */}
          <path d="M 70,40 Q 150,40 230,150" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="230" cy="150" r="3.5" fill="#F59E0B" />

          {/* Horizontal Range */}
          <line x1="70" y1="155" x2="230" y2="155" stroke="#34D399" strokeWidth="1" />
          <text x="120" y="170" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">R = u √(2h/g)</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span>Time to fall: <strong className="text-amber-400">t = √(2h/g)</strong></span>
        <span>Impact speed: <strong className="text-sky-400">v = √(u² + 2gh)</strong></span>
      </div>
    </div>
  );
}

/* ── 7. Interactive Projectile Simulator Tool ─────────────────────────────── */

export function InteractiveProjectileSimulator() {
  const [speed, setSpeed] = useState<number>(30); // m/s
  const [angle, setAngle] = useState<number>(45); // degrees
  const g = 9.8;

  const rad = (angle * Math.PI) / 180;
  const timeOfFlight = useMemo(() => ((2 * speed * Math.sin(rad)) / g).toFixed(2), [speed, rad]);
  const maxHeight = useMemo(() => ((speed * speed * Math.sin(rad) * Math.sin(rad)) / (2 * g)).toFixed(1), [speed, rad]);
  const range = useMemo(() => ((speed * speed * Math.sin(2 * rad)) / g).toFixed(1), [speed, rad]);

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E121E] border border-white/[0.08] space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <h4 className="font-semibold text-sm text-white">Interactive Projectile Kinematics Tool</h4>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30">
          g = 9.8 m/s²
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Launch Speed (u):</span>
            <strong className="text-sky-300">{speed} m/s</strong>
          </div>
          <input
            type="range"
            min={10}
            max={60}
            step={2}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Launch Angle (θ):</span>
            <strong className="text-amber-300">{angle}°</strong>
          </div>
          <input
            type="range"
            min={15}
            max={80}
            step={5}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>
      </div>

      {/* Live Calculated Metrics */}
      <div className="grid grid-cols-3 gap-2 text-center font-mono">
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Flight Time (T)</span>
          <span className="text-sm font-bold text-sky-300">{timeOfFlight} s</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Max Height (H)</span>
          <span className="text-sm font-bold text-amber-300">{maxHeight} m</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Range (R)</span>
          <span className="text-sm font-bold text-emerald-300">{range} m</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
        💡 Notice: At θ = 45°, Range R achieves its absolute maximum ({((speed * speed) / g).toFixed(1)} m) and equals exactly 4 × Max Height H.
      </p>
    </div>
  );
}

/* ── 8. Interactive Centripetal Dynamics Calculator ───────────────────────── */

export function InteractiveCentripetalCalculator() {
  const [radius, setRadius] = useState<number>(10); // meters
  const [speed, setSpeed] = useState<number>(15); // m/s

  const ac = useMemo(() => ((speed * speed) / radius).toFixed(2), [speed, radius]);
  const omega = useMemo(() => (speed / radius).toFixed(2), [speed, radius]);
  const period = useMemo(() => ((2 * Math.PI * radius) / speed).toFixed(2), [speed, radius]);

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E121E] border border-white/[0.08] space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-emerald-400" />
          <h4 className="font-semibold text-sm text-white">Interactive Centripetal Kinematics Tool</h4>
        </div>
        <span className="text-xs font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
          UCM Orbit
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Orbit Radius (r):</span>
            <strong className="text-emerald-300">{radius} m</strong>
          </div>
          <input
            type="range"
            min={2}
            max={50}
            step={2}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Tangential Speed (v):</span>
            <strong className="text-sky-300">{speed} m/s</strong>
          </div>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono">
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Centripetal Accel (ac)</span>
          <span className="text-sm font-bold text-rose-400">{ac} m/s²</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Angular Speed (ω)</span>
          <span className="text-sm font-bold text-sky-300">{omega} rad/s</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Orbital Period (T)</span>
          <span className="text-sm font-bold text-emerald-300">{period} s</span>
        </div>
      </div>
    </div>
  );
}
