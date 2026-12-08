'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Activity, Shield, RotateCcw, AlertTriangle } from 'lucide-react';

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

/* ── 1. Galileo's Double Incline Thought Experiment ───────────────────────── */

export function InertiaGalileoVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-sky-300 font-mono">Galileo's Double Inclined Plane Insight</span>
        <span className="text-[11px] text-slate-400 font-mono">Same Height h Reached</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-sky-g" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
          </defs>

          {/* Left Incline (Release side) */}
          <line x1="30" y1="50" x2="130" y2="140" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="30" y1="50" x2="300" y2="50" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
          <text x="35" y="42" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">Release Height h</text>

          {/* Ball at release */}
          <circle cx="38" cy="56" r="6" fill="#38BDF8" />

          {/* Right Incline 1 (Steep) */}
          <line x1="130" y1="140" x2="210" y2="50" stroke="#34D399" strokeWidth="2" />
          <circle cx="210" cy="50" r="4" fill="#34D399" />
          <text x="200" y="42" fill="#34D399" fontSize="9" fontFamily="monospace">Slope 1</text>

          {/* Right Incline 2 (Gentle) */}
          <line x1="130" y1="140" x2="280" y2="50" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="280" cy="50" r="4" fill="#F59E0B" />
          <text x="250" y="42" fill="#F59E0B" fontSize="9" fontFamily="monospace">Slope 2 (Farther)</text>

          {/* Right Incline 3 (Horizontal: infinite motion) */}
          <line x1="130" y1="140" x2="310" y2="140" stroke="#FB7185" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow-sky-g)" />
          <text x="175" y="155" fill="#FB7185" fontSize="9" fontWeight="bold" fontFamily="monospace">Zero slope ⟹ Moves forever</text>

          {/* Central valley point */}
          <circle cx="130" cy="140" r="3" fill="#64748B" />
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-emerald-400">Rises to identical height h</span>
        <span className="text-rose-400">Horizontal plane ⟹ Perpetual motion</span>
      </div>
    </div>
  );
}

/* ── 2. Free Body Diagram on Inclined Plane ───────────────────────────────── */

export function FbdBlockInclineVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-amber-300 font-mono">Free-Body Diagram: Block on Incline</span>
        <span className="text-[11px] text-slate-400 font-mono">N = mg cos θ</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-56 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-n" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-w" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-f" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
            </marker>
            <marker id="arrow-down" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#FB7185" />
            </marker>
          </defs>

          {/* Incline Wedge */}
          <polygon points="30,150 260,150 260,40" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <path d="M 60,150 A 30,30 0 0,1 55,138" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="65" y="145" fill="#FCD34D" fontSize="10" fontFamily="monospace">θ</text>

          {/* Center of block: approx (145, 95) */}
          {/* Block drawn rotated at ~25° */}
          <g transform="translate(145, 95) rotate(-25)">
            <rect x="-20" y="-15" width="40" height="30" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Normal Reaction N (Perpendicular Upward, Sky Blue) */}
            <line x1="0" y1="-15" x2="0" y2="-65" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-n)" />
            <text x="5" y="-55" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">N</text>

            {/* Friction Force fs (Parallel Up incline, Emerald) */}
            <line x1="-20" y1="0" x2="-65" y2="0" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#arrow-f)" />
            <text x="-65" y="-8" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">f_s</text>

            {/* Down-incline Component mg sin θ (Rose) */}
            <line x1="20" y1="0" x2="65" y2="0" stroke="#FB7185" strokeWidth="2" markerEnd="url(#arrow-down)" />
            <text x="45" y="-8" fill="#FB7185" fontSize="9" fontWeight="bold" fontFamily="monospace">mg sin θ</text>

            {/* Normal Component mg cos θ (Dashed down) */}
            <line x1="0" y1="15" x2="0" y2="55" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3,3" />
            <text x="5" y="50" fill="#94A3B8" fontSize="9" fontFamily="monospace">mg cos θ</text>
          </g>

          {/* True Weight mg (Straight Down, Amber) */}
          <line x1="145" y1="95" x2="145" y2="160" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow-w)" />
          <text x="152" y="150" fill="#FCD34D" fontSize="10" fontWeight="bold" fontFamily="monospace">W = mg</text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-300">
        <div className="p-2 rounded-lg bg-black/30 border border-white/5">
          <span className="text-sky-300 font-bold block">Perpendicular Balance:</span>
          N = mg · cos(θ)
        </div>
        <div className="p-2 rounded-lg bg-black/30 border border-white/5">
          <span className="text-rose-300 font-bold block">Parallel Net Force:</span>
          F_net = mg · sin(θ) - f_s
        </div>
      </div>
    </div>
  );
}

/* ── 3. Force-Time Impulse Curve Visual ───────────────────────────────────── */

export function ImpulseForceTimeVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-rose-300 font-mono">Impulse-Momentum Theorem</span>
        <span className="text-[11px] text-slate-400 font-mono">J = ∫ F dt = Δp</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="impulseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FB7185" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Axes */}
          <line x1="40" y1="150" x2="300" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="40" y1="150" x2="40" y2="20" stroke="#64748B" strokeWidth="1.5" />
          <text x="285" y="165" fill="#94A3B8" fontSize="10" fontFamily="monospace">Time (t)</text>
          <text x="15" y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">Force (F)</text>

          {/* Impact Bell Curve: Shaded Area */}
          <path d="M 80,150 C 120,150 130,40 160,40 C 190,40 200,150 240,150 Z" fill="url(#impulseGrad)" />
          <path d="M 80,150 C 120,150 130,40 160,40 C 190,40 200,150 240,150" fill="none" stroke="#FB7185" strokeWidth="2.5" />

          {/* Area label */}
          <text x="135" y="110" fill="#FDA4AF" fontSize="11" fontWeight="bold" fontFamily="monospace">Area = J = Δp</text>

          {/* Average Force line */}
          <line x1="80" y1="85" x2="240" y2="85" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="245" y="90" fill="#FCD34D" fontSize="9" fontFamily="monospace">F_avg</text>

          <text x="75" y="165" fill="#64748B" fontSize="9" fontFamily="monospace">t₁</text>
          <text x="235" y="165" fill="#64748B" fontSize="9" fontFamily="monospace">t₂</text>
          <text x="140" y="168" fill="#38BDF8" fontSize="9" fontFamily="monospace">Δt (impact)</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-amber-400">Longer Δt ⟹ Lower F_avg (Catching ball)</span>
        <span className="text-rose-400">Area = Impulse = m(vf - vi)</span>
      </div>
    </div>
  );
}

/* ── 4. Newton's Third Law Action-Reaction Pair Visual ────────────────────── */

export function ActionReactionVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-rose-300 font-mono">Action-Reaction Pair: FAB = -FBA</span>
        <span className="text-[11px] text-slate-400 font-mono">Acts on Two Different Bodies</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-fab" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-fba" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#FB7185" />
            </marker>
          </defs>

          {/* Ground */}
          <line x1="30" y1="140" x2="290" y2="140" stroke="#475569" strokeWidth="1.5" />

          {/* Block A (Sky Blue) */}
          <rect x="70" y="70" width="70" height="70" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="95" y="110" fill="#38BDF8" fontSize="14" fontWeight="bold" fontFamily="monospace">A</text>

          {/* Block B (Rose) */}
          <rect x="180" y="70" width="70" height="70" rx="4" fill="#1E293B" stroke="#FB7185" strokeWidth="2" />
          <text x="205" y="110" fill="#FB7185" fontSize="14" fontWeight="bold" fontFamily="monospace">B</text>

          {/* Force on B by A: FAB (pointing rightwards onto B) */}
          <line x1="140" y1="105" x2="175" y2="105" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-fab)" />
          <text x="145" y="95" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">F_AB</text>

          {/* Force on A by B: FBA (pointing leftwards onto A) */}
          <line x1="180" y1="105" x2="145" y2="105" stroke="#FB7185" strokeWidth="2.5" markerEnd="url(#arrow-fba)" />
          <text x="145" y="125" fill="#FB7185" fontSize="9" fontWeight="bold" fontFamily="monospace">F_BA</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-sky-300">|F_AB| = |F_BA| (Equal in Magnitude)</span>
        <span className="text-rose-400">Never cancel (Act on different bodies)</span>
      </div>
    </div>
  );
}

/* ── 5. Rifle Recoil & Linear Momentum Conservation ───────────────────────── */

export function MomentumConservationVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-300 font-mono">Rifle Recoil Momentum Conservation</span>
        <span className="text-[11px] text-slate-400 font-mono">P_bullet = -P_rifle</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-bullet" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
            </marker>
            <marker id="arrow-rifle" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
          </defs>

          {/* Rifle Body (Heavy mass M) */}
          <rect x="60" y="75" width="100" height="30" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="50" y="85" width="30" height="35" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="80" y="95" fill="#CBD5E1" fontSize="10" fontWeight="bold" fontFamily="monospace">Rifle (M)</text>

          {/* Rifle Recoil Velocity Arrow (Left, Amber) */}
          <line x1="60" y1="90" x2="20" y2="90" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow-rifle)" />
          <text x="15" y="80" fill="#FCD34D" fontSize="9" fontWeight="bold" fontFamily="monospace">V_recoil = -(m/M)v</text>

          {/* Bullet (Light mass m) */}
          <rect x="180" y="85" width="18" height="10" rx="4" fill="#34D399" />
          <text x="180" y="78" fill="#34D399" fontSize="9" fontWeight="bold" fontFamily="monospace">Bullet (m)</text>

          {/* Bullet Velocity Arrow (Right, Emerald) */}
          <line x1="205" y1="90" x2="280" y2="90" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#arrow-bullet)" />
          <text x="230" y="80" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">v_bullet</text>

          <text x="80" y="145" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Total Initial Momentum = 0 ⟹ M V_recoil + m v_bullet = 0
          </text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span>Momenta: <strong className="text-emerald-400">|P_rifle| = |P_bullet|</strong></span>
        <span>Kinetic Energy: <strong className="text-amber-400">K_bullet / K_rifle = M / m</strong></span>
      </div>
    </div>
  );
}

/* ── 6. Particle Equilibrium: Lami's Theorem Visual ───────────────────────── */

export function ParticleEquilibriumVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-cyan-300 font-mono">Lami's Theorem: 3 Concurrent Forces in Equilibrium</span>
        <span className="text-[11px] text-slate-400 font-mono">F1/sin α = F2/sin β = F3/sin γ</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-f1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-f2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-f3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
            </marker>
          </defs>

          {/* Concurrent center point */}
          <circle cx="160" cy="90" r="5" fill="#E2E8F0" />
          <text x="165" y="85" fill="#94A3B8" fontSize="9" fontFamily="monospace">O</text>

          {/* Force 1 (Upward Left, Sky Blue) */}
          <line x1="160" y1="90" x2="100" y2="35" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-f1)" />
          <text x="80" y="35" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">F₁</text>

          {/* Force 2 (Upward Right, Amber) */}
          <line x1="160" y1="90" x2="225" y2="40" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow-f2)" />
          <text x="235" y="40" fill="#FCD34D" fontSize="11" fontWeight="bold" fontFamily="monospace">F₂</text>

          {/* Force 3 (Downward, Emerald) */}
          <line x1="160" y1="90" x2="160" y2="160" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#arrow-f3)" />
          <text x="170" y="160" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="monospace">F₃</text>

          {/* Angle α (between F2 and F3) */}
          <path d="M 160,115 A 25,25 0 0,0 178,75" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2,2" />
          <text x="180" y="115" fill="#38BDF8" fontSize="9" fontFamily="monospace">α</text>

          {/* Angle β (between F1 and F3) */}
          <path d="M 142,75 A 25,25 0 0,0 160,115" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2,2" />
          <text x="135" y="115" fill="#FCD34D" fontSize="9" fontFamily="monospace">β</text>

          {/* Angle γ (between F1 and F2) */}
          <path d="M 145,76 A 25,25 0 0,1 175,76" fill="none" stroke="#34D399" strokeWidth="1" strokeDasharray="2,2" />
          <text x="156" y="65" fill="#6EE7B7" fontSize="9" fontFamily="monospace">γ</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span>Three concurrent forces: <strong className="text-cyan-400">ΣF = 0</strong></span>
        <span>Ratio identity: <strong className="text-emerald-400">F₁/sin α = F₂/sin β = F₃/sin γ</strong></span>
      </div>
    </div>
  );
}

/* ── 7. Static vs Kinetic Friction Characteristic Curve ───────────────────── */

export function FrictionCurveVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-amber-300 font-mono">Friction vs Applied Force Characteristic Curve</span>
        <span className="text-[11px] text-slate-400 font-mono">f_L = μs N &gt; fk = μk N</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Axes */}
          <line x1="40" y1="150" x2="300" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="40" y1="150" x2="40" y2="20" stroke="#64748B" strokeWidth="1.5" />
          <text x="220" y="165" fill="#94A3B8" fontSize="10" fontFamily="monospace">Applied Force (F)</text>
          <text x="15" y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">f</text>

          {/* Static Region: 45 degree line (40,150) to (140,50) */}
          <line x1="40" y1="150" x2="140" y2="50" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="50" y="90" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">f_s = F (Static)</text>

          {/* Peak: Limiting Friction f_L */}
          <circle cx="140" cy="50" r="4.5" fill="#F59E0B" />
          <line x1="40" y1="50" x2="140" y2="50" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3,3" />
          <text x="15" y="53" fill="#FCD34D" fontSize="9" fontWeight="bold" fontFamily="monospace">f_L</text>
          <text x="145" y="45" fill="#FCD34D" fontSize="10" fontWeight="bold" fontFamily="monospace">f_L = μs N</text>

          {/* Drop to Kinetic Region: (140,50) -> (155, 65) -> flat to (290, 65) */}
          <path d="M 140,50 Q 148,65 160,65 L 290,65" fill="none" stroke="#FB7185" strokeWidth="2.5" />
          <line x1="40" y1="65" x2="160" y2="65" stroke="#FB7185" strokeWidth="1" strokeDasharray="3,3" />
          <text x="15" y="68" fill="#FDA4AF" fontSize="9" fontWeight="bold" fontFamily="monospace">f_k</text>
          <text x="180" y="58" fill="#FB7185" fontSize="10" fontWeight="bold" fontFamily="monospace">f_k = μk N (Kinetic)</text>

          {/* Boundary marker */}
          <line x1="140" y1="50" x2="140" y2="150" stroke="#64748B" strokeWidth="1" strokeDasharray="3,3" />
          <text x="120" y="165" fill="#F59E0B" fontSize="9" fontFamily="monospace">Motion Starts</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-sky-300">Static: Self-adjusts (fs ≤ μs N)</span>
        <span className="text-rose-400">Kinetic: Constant sliding (fk = μk N &lt; f_L)</span>
      </div>
    </div>
  );
}

/* ── 8. Banked Road Circular Dynamics Visual ──────────────────────────────── */

export function BankedRoadVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0E121E] border border-white/[0.08] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-300 font-mono">Banked Curved Road Dynamics</span>
        <span className="text-[11px] text-slate-400 font-mono">tan θ = v² / (rg)</span>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-52 bg-[#090D18] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow-nb" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrow-mg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-fc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#34D399" />
            </marker>
          </defs>

          {/* Road Incline Wedge */}
          <polygon points="30,150 280,150 280,55" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <path d="M 70,150 A 40,40 0 0,1 66,133" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="75" y="145" fill="#FCD34D" fontSize="10" fontFamily="monospace">θ (bank)</text>

          {/* Vehicle on incline: center (160, 102) rotated at ~21° */}
          <g transform="translate(160, 102) rotate(-21)">
            <rect x="-22" y="-12" width="44" height="24" rx="4" fill="#334155" stroke="#38BDF8" strokeWidth="1.5" />

            {/* Normal Force N (Perpendicular to road) */}
            <line x1="0" y1="-12" x2="0" y2="-65" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrow-nb)" />
            <text x="5" y="-55" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">N</text>
          </g>

          {/* Weight mg straight down */}
          <line x1="160" y1="102" x2="160" y2="165" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrow-mg)" />
          <text x="165" y="160" fill="#FCD34D" fontSize="10" fontWeight="bold" fontFamily="monospace">mg</text>

          {/* Horizontal centripetal component N sin θ towards center of curve */}
          <line x1="160" y1="65" x2="105" y2="65" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#arrow-fc)" />
          <text x="55" y="60" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">N sin θ = mv²/r</text>

          {/* Vertical component N cos θ balancing mg */}
          <line x1="160" y1="65" x2="160" y2="30" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="165" y="40" fill="#94A3B8" fontSize="9" fontFamily="monospace">N cos θ = mg</text>
        </svg>
      </div>

      <div className="p-2 rounded-lg bg-black/30 border border-white/5 font-mono text-[11px] text-slate-300 flex justify-between">
        <span className="text-sky-300">N sin θ supplies centripetal force</span>
        <span className="text-emerald-400">Optimum speed: v = √(rg tan θ)</span>
      </div>
    </div>
  );
}

/* ── 9. Interactive Friction Simulator ────────────────────────────────────── */

export function InteractiveFrictionSimulator() {
  const [mass, setMass] = useState<number>(5); // kg
  const [pushForce, setPushForce] = useState<number>(15); // N
  const g = 9.8;
  const mu_s = 0.4;
  const mu_k = 0.3;

  const normalForce = useMemo(() => mass * g, [mass]);
  const limitingFriction = useMemo(() => mu_s * normalForce, [normalForce]);
  const kineticFriction = useMemo(() => mu_k * normalForce, [normalForce]);

  const isMoving = pushForce > limitingFriction;
  const actualFriction = isMoving ? kineticFriction : pushForce;
  const acceleration = isMoving ? (pushForce - kineticFriction) / mass : 0;

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E121E] border border-white/[0.08] space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <h4 className="font-semibold text-sm text-white">Interactive Friction & Motion Simulator</h4>
        </div>
        <span className={`text-xs font-mono px-2 py-0.5 rounded border font-bold ${
          isMoving
            ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
            : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        }`}>
          {isMoving ? 'Sliding (Kinetic)' : 'At Rest (Static)'}
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Block Mass (m):</span>
            <strong className="text-sky-300">{mass} kg (N = {(mass * g).toFixed(1)} N)</strong>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Applied Horizontal Push (F):</span>
            <strong className="text-amber-300">{pushForce} N</strong>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            step={2}
            value={pushForce}
            onChange={(e) => setPushForce(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>
      </div>

      {/* Live Calculated Metrics */}
      <div className="grid grid-cols-3 gap-2 text-center font-mono">
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Limiting Threshold</span>
          <span className="text-sm font-bold text-amber-300">{limitingFriction.toFixed(1)} N</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Friction Force</span>
          <span className="text-sm font-bold text-sky-300">{actualFriction.toFixed(1)} N</span>
        </div>
        <div className="p-2 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Acceleration</span>
          <span className={`text-sm font-bold ${isMoving ? 'text-rose-400' : 'text-emerald-400'}`}>
            {acceleration.toFixed(2)} m/s²
          </span>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
        💡 Note: When F ({pushForce} N) ≤ Limiting ({limitingFriction.toFixed(1)} N), friction self-adjusts to exactly match F ({actualFriction.toFixed(1)} N), so a = 0.
      </p>
    </div>
  );
}

/* ── 10. Interactive Banked Turn Calculator ───────────────────────────────── */

export function InteractiveBankedTurnCalculator() {
  const [radius, setRadius] = useState<number>(50); // meters
  const [speed, setSpeed] = useState<number>(20); // m/s (~72 km/h)
  const g = 9.8;

  const optimumAngleDeg = useMemo(() => {
    const val = (speed * speed) / (radius * g);
    return ((Math.atan(val) * 180) / Math.PI).toFixed(1);
  }, [speed, radius, g]);

  const maxSpeedLevel = useMemo(() => {
    // With mu_s = 0.4 on level road
    return Math.sqrt(0.4 * radius * g).toFixed(1);
  }, [radius, g]);

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0E121E] border border-white/[0.08] space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-emerald-400" />
          <h4 className="font-semibold text-sm text-white">Interactive Banked Curve Calculator</h4>
        </div>
        <span className="text-xs font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
          Zero Tire Wear
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Curve Radius (r):</span>
            <strong className="text-emerald-300">{radius} m</strong>
          </div>
          <input
            type="range"
            min={20}
            max={150}
            step={5}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between font-mono text-slate-300">
            <span>Vehicle Speed (v):</span>
            <strong className="text-sky-300">{speed} m/s ({(speed * 3.6).toFixed(0)} km/h)</strong>
          </div>
          <input
            type="range"
            min={10}
            max={40}
            step={2}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Required Banking Angle</span>
          <span className="text-base font-bold text-amber-300">{optimumAngleDeg}°</span>
        </div>
        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Unbanked Max Safe Speed (μs=0.4)</span>
          <span className="text-base font-bold text-sky-300">{maxSpeedLevel} m/s</span>
        </div>
      </div>
    </div>
  );
}
