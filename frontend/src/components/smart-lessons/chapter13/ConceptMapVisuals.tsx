'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  RotateCw,
  Activity,
  Flame,
  Zap,
  Clock,
  Compass,
  ArrowRight,
  Sparkles,
  Sliders,
  CheckCircle2,
  Info
} from 'lucide-react';

/* ── KaTeX Math Renderers ─────────────────────────────────────────────────── */

export function MathExpression({
  expr,
  className = ''
}: {
  expr: string;
  className?: string;
}) {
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
      className={`overflow-x-auto overflow-y-hidden py-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({
  expr,
  className = ''
}: {
  expr: string;
  className?: string;
}) {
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
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Visual 1: SHM Reference Circle & Phasor Projection Diagram ─────────── */

export function SHMReferenceCirclePhasorVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            SHM as Projection of Uniform Circular Motion
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          Reference Circle Method
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
            <defs>
              <marker id="arr-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
              </marker>
              <marker id="arr-rose" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F43F5E" />
              </marker>
              <marker id="arr-emerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#10B981" />
              </marker>
            </defs>

            {/* Coordinate axes */}
            <line x1="30" y1="110" x2="270" y2="110" stroke="#334155" strokeWidth="1.2" strokeDasharray="3,3" />
            <line x1="150" y1="20" x2="150" y2="200" stroke="#334155" strokeWidth="1.2" strokeDasharray="3,3" />

            {/* Reference circle of radius R = 75 */}
            <circle cx="150" cy="110" r="75" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeOpacity="0.4" />
            <circle cx="150" cy="110" r="2.5" fill="#94A3B8" />

            {/* Angular position: 50 degrees */}
            {/* cx = 150 + 75*cos(50°) = 150 + 48.2 = 198.2 */}
            {/* cy = 110 - 75*sin(50°) = 110 - 57.45 = 52.55 */}
            {/* Radius vector (Phasor) */}
            <line x1="150" y1="110" x2="198.2" y2="52.55" stroke="#06B6D4" strokeWidth="2.5" markerEnd="url(#arr-cyan)" />
            <circle cx="198.2" cy="52.55" r="4.5" fill="#06B6D4" />
            <text x="204" y="48" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">P(t)</text>
            <text x="165" y="78" fill="#06B6D4" fontSize="10" fontFamily="serif">A</text>

            {/* Phase angle arc */}
            <path d="M 175 110 A 25 25 0 0 0 166.07 90.85" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="176" y="102" fill="#F59E0B" fontSize="9" fontFamily="serif">θ=ωt+φ</text>

            {/* Projection onto X-axis */}
            <line x1="198.2" y1="52.55" x2="198.2" y2="110" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2,2" />
            <circle cx="198.2" cy="110" r="4.5" fill="#10B981" />
            <text x="195" y="126" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="bold">Q(x)</text>

            {/* Displacement vector x on axis */}
            <line x1="150" y1="110" x2="196" y2="110" stroke="#10B981" strokeWidth="2.5" markerEnd="url(#arr-emerald)" />

            {/* Turning points */}
            <circle cx="225" cy="110" r="2.5" fill="#F43F5E" />
            <text x="220" y="126" fill="#F43F5E" fontSize="9" fontFamily="monospace">+A</text>
            <circle cx="75" cy="110" r="2.5" fill="#F43F5E" />
            <text x="70" y="126" fill="#F43F5E" fontSize="9" fontFamily="monospace">-A</text>
            <text x="144" y="126" fill="#94A3B8" fontSize="9" fontFamily="monospace">0</text>

            {/* Tangential velocity vector at P */}
            {/* Tangent is perpendicular to radius: (-sin(50°), -cos(50°)) = (-0.766, -0.643) * 35 */}
            <line x1="198.2" y1="52.55" x2="171.4" y2="30.0" stroke="#F59E0B" strokeWidth="1.8" markerEnd="url(#arr-amber)" />
            <text x="156" y="26" fill="#F59E0B" fontSize="9" fontFamily="monospace">v₀=ωA</text>

            {/* Velocity horizontal projection vector at Q */}
            <line x1="198.2" y1="140" x2="171.4" y2="140" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arr-amber)" />
            <text x="150" y="154" fill="#F59E0B" fontSize="8.5" fontFamily="monospace">v(t) = -ωA sin(ωt+φ)</text>

            {/* Centripetal acceleration vector towards center */}
            <line x1="198.2" y1="52.55" x2="169.1" y2="87.0" stroke="#F43F5E" strokeWidth="1.8" markerEnd="url(#arr-rose)" />
            <text x="180" y="80" fill="#F43F5E" fontSize="8.5" fontFamily="monospace">a_c=ω²A</text>

            {/* Rotation direction arrow */}
            <path d="M 235 90 A 88 88 0 0 0 215 45" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3,3" markerEnd="url(#arr-cyan)" />
            <text x="238" y="65" fill="#38BDF8" fontSize="9" fontFamily="monospace">ω</text>
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-cyan-300 font-bold block uppercase">
              1D Projection Principle
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              If a particle <strong className="text-white">P</strong> executes uniform circular motion with radius <InlineMath expr="A" /> and angular velocity <InlineMath expr="\omega" />, its foot of perpendicular <strong className="text-white">Q</strong> on the diameter executes pure SHM:
            </p>
            <div className="p-1 rounded bg-[#070A12] border border-white/5 text-center">
              <InlineMath expr="x(t) = A \cos(\omega t + \phi)" className="text-cyan-300 text-xs font-semibold" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-mono">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200">
              <span className="text-amber-400 block font-bold">Velocity Lead:</span>
              <span>v leads x by <InlineMath expr="\pi/2" /> (90°)</span>
            </div>
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200">
              <span className="text-rose-400 block font-bold">Accel Phase:</span>
              <span>a leads x by <InlineMath expr="\pi" /> (180°)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: SHM Parabolic Energy Potential Well Diagram ───────────────── */

export function SHMEnergyPotentialWellVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-rose-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Conservation of Mechanical Energy &amp; Parabolic Curves
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
          E = K + U = ½kA² = const
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
            {/* Coordinate axes */}
            <line x1="30" y1="180" x2="310" y2="180" stroke="#475569" strokeWidth="1.2" />
            <line x1="170" y1="20" x2="170" y2="195" stroke="#475569" strokeWidth="1.2" />
            <text x="312" y="184" fill="#94A3B8" fontSize="9" fontFamily="monospace">x</text>
            <text x="175" y="24" fill="#94A3B8" fontSize="9" fontFamily="monospace">Energy (E)</text>

            {/* Turning points -A and +A */}
            {/* Center = 170. Amplitude = 100 px. Left = 70, Right = 270 */}
            <line x1="70" y1="185" x2="70" y2="40" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="270" y1="185" x2="270" y2="40" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
            <text x="64" y="196" fill="#F43F5E" fontSize="9" fontFamily="monospace">-A</text>
            <text x="264" y="196" fill="#F43F5E" fontSize="9" fontFamily="monospace">+A</text>
            <text x="166" y="196" fill="#94A3B8" fontSize="9" fontFamily="monospace">0</text>

            {/* Total mechanical energy horizontal line: y = 50 */}
            <line x1="70" y1="50" x2="270" y2="50" stroke="#A855F7" strokeWidth="2.2" strokeDasharray="5,3" />
            <text x="274" y="54" fill="#C084FC" fontSize="9" fontFamily="monospace" fontWeight="bold">E = ½kA²</text>

            {/* Potential Energy Parabola: U(x) = 1/2 k x^2 */}
            {/* Peak at x = 70, y = 50; Min at x = 170, y = 180; Peak at x = 270, y = 50 */}
            {/* Path: M 70,50 Q 170,180 270,50 */}
            <path
              d="M 70 50 Q 170 310 270 50"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.2"
            />
            {/* Note: In SVG quadratic bezier Q 170 310, vertex reaches y = (50 + 2*310 + 50)/4 = 180. Exactly touches ground! */}
            <text x="80" y="75" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">U = ½kx²</text>

            {/* Kinetic Energy Parabola: K(x) = 1/2 k (A^2 - x^2) */}
            {/* Zero at x = 70, y = 180; Max at x = 170, y = 50; Zero at x = 270, y = 180 */}
            <path
              d="M 70 180 Q 170 -80 270 180"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.2"
            />
            {/* Vertex reaches y = (180 + 2*(-80) + 180)/4 = 50. Exactly reaches total energy line! */}
            <text x="175" y="70" fill="#F59E0B" fontSize="9.5" fontFamily="monospace" fontWeight="bold">K = ½m(A²-x²)</text>

            {/* Intersection point: x = ± A / √2 = 170 ± 70.71 = 99.3 and 240.7, y = 115 */}
            <circle cx="240.7" cy="115" r="3.5" fill="#10B981" />
            <circle cx="99.3" cy="115" r="3.5" fill="#10B981" />
            <line x1="240.7" y1="115" x2="240.7" y2="180" stroke="#10B981" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="99.3" y1="115" x2="99.3" y2="180" stroke="#10B981" strokeWidth="1" strokeDasharray="2,2" />
            <text x="226" y="193" fill="#10B981" fontSize="8" fontFamily="monospace">+A/√2</text>
            <text x="85" y="193" fill="#10B981" fontSize="8" fontFamily="monospace">-A/√2</text>

            {/* Label at intersection */}
            <text x="195" y="112" fill="#10B981" fontSize="8.5" fontFamily="monospace">K = U = E/2</text>
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-rose-300 font-bold block uppercase">
              Energy Equipartition Point
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Kinetic energy equals Potential energy <InlineMath expr="(K = U)" /> precisely when displacement is:
            </p>
            <div className="p-1 rounded bg-[#070A12] border border-white/5 text-center">
              <InlineMath expr="x = \pm \frac{A}{\sqrt{2}} \approx \pm 0.707\, A" className="text-emerald-300 text-xs font-semibold" />
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[10.5px] font-mono space-y-1 text-slate-300">
            <div className="flex justify-between text-slate-400 border-b border-white/5 pb-0.5">
              <span>Time Averages:</span>
              <span className="text-white">⟨K⟩ = ⟨U⟩ = ¼ kA²</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Oscillation Freq:</span>
              <span className="text-amber-400">Energy oscillates at 2ω!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Simple Pendulum Restoring Torque & Small Angle Visual ──────── */

export function SimplePendulumRestoringTorqueVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Simple Pendulum: Small Angle Restoring Torque
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          T = 2π√(L/g)
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
            <defs>
              <marker id="arr-pend-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-pend-rose" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F43F5E" />
              </marker>
              <marker id="arr-pend-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
              </marker>
            </defs>

            {/* Ceiling support */}
            <line x1="120" y1="20" x2="220" y2="20" stroke="#64748B" strokeWidth="3" />
            <line x1="125" y1="15" x2="135" y2="20" stroke="#64748B" strokeWidth="1" />
            <line x1="145" y1="15" x2="155" y2="20" stroke="#64748B" strokeWidth="1" />
            <line x1="165" y1="15" x2="175" y2="20" stroke="#64748B" strokeWidth="1" />
            <line x1="185" y1="15" x2="195" y2="20" stroke="#64748B" strokeWidth="1" />
            <line x1="205" y1="15" x2="215" y2="20" stroke="#64748B" strokeWidth="1" />

            {/* Pivot Point O */}
            <circle cx="170" cy="20" r="3.5" fill="#CBD5E1" />
            <text x="160" y="16" fill="#94A3B8" fontSize="9" fontFamily="monospace">O</text>

            {/* Mean equilibrium vertical dashed line */}
            <line x1="170" y1="20" x2="170" y2="180" stroke="#334155" strokeWidth="1.2" strokeDasharray="3,3" />

            {/* Deflected string: L = 140, angle = 22 degrees */}
            {/* Bob coordinates: x = 170 + 140*sin(22°) = 170 + 52.4 = 222.4 */}
            {/* y = 20 + 140*cos(22°) = 20 + 129.8 = 149.8 */}
            <line x1="170" y1="20" x2="222.4" y2="149.8" stroke="#38BDF8" strokeWidth="2" />
            <text x="186" y="80" fill="#38BDF8" fontSize="10" fontFamily="serif">L</text>

            {/* Angular deflection arc θ */}
            <path d="M 170 65 A 45 45 0 0 1 186.8 61.7" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="176" y="56" fill="#F59E0B" fontSize="9" fontFamily="serif">θ</text>

            {/* Pendulum Bob */}
            <circle cx="222.4" cy="149.8" r="8" fill="#10B981" />
            <text x="234" y="153" fill="#10B981" fontSize="9" fontFamily="monospace" fontWeight="bold">m</text>

            {/* Tension Force Vector T towards O */}
            {/* Direction: (-sin(22°), -cos(22°)) * 40 */}
            <line x1="222.4" y1="149.8" x2="207.4" y2="112.7" stroke="#06B6D4" strokeWidth="2" markerEnd="url(#arr-pend-cyan)" />
            <text x="195" y="112" fill="#06B6D4" fontSize="9.5" fontFamily="monospace">T</text>

            {/* Gravity vector mg straight down */}
            <line x1="222.4" y1="149.8" x2="222.4" y2="198" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arr-pend-amber)" />
            <text x="226" y="196" fill="#F59E0B" fontSize="9.5" fontFamily="monospace">mg</text>

            {/* Tangential Restoring Force Component: -mg sin θ */}
            {/* Perpendicular to string: (-cos(22°), sin(22°)) * 30 */}
            <line x1="222.4" y1="149.8" x2="194.6" y2="161.0" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#arr-pend-rose)" />
            <text x="146" y="174" fill="#F43F5E" fontSize="9" fontFamily="monospace">F_res = -mg sin θ</text>

            {/* Radial Component mg cos θ */}
            <line x1="222.4" y1="149.8" x2="237.4" y2="186.9" stroke="#64748B" strokeWidth="1.2" strokeDasharray="2,2" />
            <text x="242" y="185" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">mg cos θ</text>
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-emerald-300 font-bold block uppercase">
              Small Angle Approximation
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              For small angles <InlineMath expr="(\theta \le 10^\circ)" />, we expand <InlineMath expr="\sin\theta \approx \theta = s/L" />, giving a linear restoring torque:
            </p>
            <div className="p-1 rounded bg-[#070A12] border border-white/5 text-center">
              <InlineMath expr="\tau = -mgL\theta = -k_\theta \theta \implies T = 2\pi\sqrt{\frac{L}{g}}" className="text-emerald-300 text-xs font-semibold" />
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10.5px] font-mono space-y-0.5 text-amber-200">
            <span className="text-amber-400 font-bold block">Mass &amp; Amplitude Independence:</span>
            <span>T does not depend on bob mass m or small amplitude θ₀ (Isochronism discovered by Galileo).</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive 1: SHM Phasor & Kinematics Wave Simulator ───────────────── */

export function InteractiveSHMPhasorSimulator() {
  const [phaseAngleDeg, setPhaseAngleDeg] = useState<number>(45);
  const [amplitude, setAmplitude] = useState<number>(5.0); // cm
  const omega = 2.0; // rad/s

  const phaseRad = (phaseAngleDeg * Math.PI) / 180;
  const x = amplitude * Math.cos(phaseRad);
  const v = -amplitude * omega * Math.sin(phaseRad);
  const a = -amplitude * omega * omega * Math.cos(phaseRad);

  // SVG calculations: center = 90, 90; radius = amplitude * 12
  const rPx = amplitude * 11;
  const px = 90 + rPx * Math.cos(phaseRad);
  const py = 90 - rPx * Math.sin(phaseRad);

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-cyan-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive SHM Phasor &amp; Waveforms Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
          Live Kinematics
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Phase Angle (ωt):</span>
            <span className="font-mono text-cyan-400 font-bold">{phaseAngleDeg}° ({(phaseRad).toFixed(2)} rad)</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={5}
            value={phaseAngleDeg}
            onChange={(e) => setPhaseAngleDeg(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>0° (Mean/Extreme)</span>
            <span>180°</span>
            <span>360°</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Amplitude (A):</span>
            <span className="font-mono text-cyan-400 font-bold">{amplitude.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min={2.0}
            max={6.0}
            step={0.5}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>2.0 cm</span>
            <span>4.0 cm</span>
            <span>6.0 cm</span>
          </div>
        </div>
      </div>

      {/* Simulator Visualizer Canvas */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-[#070A12] p-3 rounded-xl border border-white/5">
        {/* Animated Phasor Circle */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <svg viewBox="0 0 180 180" className="w-[180px] h-[180px]">
            {/* Center axes */}
            <line x1="10" y1="90" x2="170" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="90" y1="10" x2="90" y2="170" stroke="#334155" strokeWidth="1" strokeDasharray="2,2" />

            {/* Orbit circle */}
            <circle cx="90" cy="90" r={rPx} fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.4" />

            {/* Phasor line */}
            <line x1="90" y1="90" x2={px} y2={py} stroke="#06B6D4" strokeWidth="2.5" />
            <circle cx={px} cy={py} r="4" fill="#06B6D4" />

            {/* Projection onto X axis */}
            <line x1={px} y1={py} x2={px} y2="90" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2,2" />
            <circle cx={px} cy="90" r="4.5" fill="#10B981" />

            {/* Labels */}
            <text x="94" y="86" fill="#94A3B8" fontSize="8" fontFamily="monospace">0</text>
            <text x={90 + rPx - 6} y="104" fill="#F43F5E" fontSize="8" fontFamily="monospace">+A</text>
            <text x={90 - rPx - 6} y="104" fill="#F43F5E" fontSize="8" fontFamily="monospace">-A</text>
          </svg>
          <span className="text-[10px] font-mono text-slate-400 mt-1">Phasor &amp; X-Projection Q(x)</span>
        </div>

        {/* Live Kinematic Outputs */}
        <div className="w-full md:w-1/2 space-y-2">
          <div className="p-2.5 rounded-lg bg-[#121622] border border-white/5 flex items-center justify-between text-xs">
            <span className="font-mono text-slate-400">Displacement x(t):</span>
            <span className="font-mono text-emerald-300 font-bold text-sm">
              {x > 0 ? `+${x.toFixed(2)}` : x.toFixed(2)} cm
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-[#121622] border border-white/5 flex items-center justify-between text-xs">
            <span className="font-mono text-slate-400">Velocity v(t):</span>
            <span className="font-mono text-amber-300 font-bold text-sm">
              {v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2)} cm/s
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-[#121622] border border-white/5 flex items-center justify-between text-xs">
            <span className="font-mono text-slate-400">Acceleration a(t):</span>
            <span className="font-mono text-rose-300 font-bold text-sm">
              {a > 0 ? `+${a.toFixed(2)}` : a.toFixed(2)} cm/s²
            </span>
          </div>

          <div className="text-[10px] font-mono text-slate-400 p-2 rounded bg-white/5 leading-relaxed">
            Note: <span className="text-white">a = -ω²x</span>. Notice when displacement <InlineMath expr="x" /> is maximum positive (+A), acceleration <InlineMath expr="a" /> is maximum negative (-ω²A)!
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive 2: Pendulum Length & Small-Angle Period Simulator ───────── */

export function InteractivePendulumEnergySimulator() {
  const [lengthM, setLengthM] = useState<number>(1.0); // m
  const [angleDeg, setAngleDeg] = useState<number>(8.0); // degrees
  const g = 9.80665; // m/s^2

  const angleRad = (angleDeg * Math.PI) / 180;
  // Small angle period
  const periodSmall = 2 * Math.PI * Math.sqrt(lengthM / g);
  // Borda's first correction for larger angles: T ≈ T0 * (1 + 1/4 sin^2(theta/2))
  const correctionFactor = 1 + 0.25 * Math.pow(Math.sin(angleRad / 2), 2);
  const periodCorrected = periodSmall * correctionFactor;
  const freq = 1 / periodCorrected;
  const maxSpeed = Math.sqrt(2 * g * lengthM * (1 - Math.cos(angleRad)));
  const isSmallAngleValid = angleDeg <= 10;

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Simple Pendulum Dynamics &amp; Small-Angle Test
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
          T = 2π√(L/g)
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">String Length (L):</span>
            <span className="font-mono text-emerald-400 font-bold">{lengthM.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2.5}
            step={0.05}
            value={lengthM}
            onChange={(e) => setLengthM(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>0.20 m</span>
            <span>1.00 m (Seconds)</span>
            <span>2.50 m</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Angular Amplitude (θ₀):</span>
            <span className="font-mono text-emerald-400 font-bold">{angleDeg.toFixed(1)}°</span>
          </div>
          <input
            type="range"
            min={2.0}
            max={40.0}
            step={1.0}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>2° (Small)</span>
            <span>10° (Limit)</span>
            <span>40° (Non-linear)</span>
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Time Period (T):</span>
          <span className="text-sm sm:text-base font-bold text-emerald-300">{periodCorrected.toFixed(3)} s</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Frequency (f):</span>
          <span className="text-sm sm:text-base font-bold text-cyan-300">{freq.toFixed(3)} Hz</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Max Speed (v_max):</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">{maxSpeed.toFixed(2)} m/s</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Small-Angle Status:</span>
          <span className={`text-xs font-bold block mt-0.5 ${isSmallAngleValid ? 'text-emerald-400' : 'text-amber-400'}`}>
            {isSmallAngleValid ? '✓ Valid (≤10°)' : '⚠ Error > 0.5%'}
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Seconds Pendulum Benchmark:</strong> A pendulum with time period exactly <InlineMath expr="T = 2.00\,\text{s}" /> has length <InlineMath expr="L = \frac{g}{\pi^2} \approx \frac{9.8}{9.869} \approx 0.993\,\text{m} \approx 1\,\text{m}" /> on Earth's surface!
        </p>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  SHMReferenceCirclePhasorVisual,
  SHMEnergyPotentialWellVisual,
  SimplePendulumRestoringTorqueVisual,
  InteractiveSHMPhasorSimulator,
  InteractivePendulumEnergySimulator
};
