'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Waves,
  Activity,
  Layers,
  Volume2,
  Sliders,
  RotateCw,
  Clock,
  Sparkles,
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

/* ── Visual 1: Transverse vs Longitudinal Wave Modes Diagram ──────────────── */

export function TransverseVsLongitudinalWaveVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Waves className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Transverse vs Longitudinal Mechanical Wave Modes
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          Shear vs Pressure Disturbances
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
            <defs>
              <marker id="arr-wave-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-wave-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
              </marker>
            </defs>

            {/* SECTION 1: Transverse Wave */}
            <text x="15" y="20" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">
              1. TRANSVERSE WAVE (Particles ⟂ Propagation)
            </text>

            {/* Centerline */}
            <line x1="20" y1="55" x2="310" y2="55" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />

            {/* Sinusoidal Wave */}
            <path
              d="M 20 55 Q 60 15, 100 55 T 180 55 T 260 55 T 310 55"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.2"
            />

            {/* Wave direction arrow */}
            <line x1="240" y1="25" x2="285" y2="25" stroke="#06B6D4" strokeWidth="2" markerEnd="url(#arr-wave-cyan)" />
            <text x="290" y="28" fill="#38BDF8" fontSize="8" fontFamily="monospace">v_wave</text>

            {/* Particle oscillation arrows */}
            <line x1="100" y1="35" x2="100" y2="75" stroke="#F59E0B" strokeWidth="1.8" />
            <circle cx="100" cy="55" r="3" fill="#F59E0B" />
            <text x="106" y="58" fill="#F59E0B" fontSize="8" fontFamily="monospace">v_y</text>

            {/* Crest and Trough labels */}
            <text x="50" y="30" fill="#38BDF8" fontSize="8.5" fontFamily="monospace">Crest (+A)</text>
            <text x="130" y="85" fill="#38BDF8" fontSize="8.5" fontFamily="monospace">Trough (-A)</text>

            {/* Wavelength bracket */}
            <line x1="60" y1="12" x2="140" y2="12" stroke="#94A3B8" strokeWidth="1" />
            <text x="96" y="9" fill="#94A3B8" fontSize="8.5" fontFamily="serif">λ</text>

            {/* SECTION 2: Longitudinal Wave */}
            <text x="15" y="125" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="bold">
              2. LONGITUDINAL WAVE (Particles ∥ Propagation)
            </text>

            {/* Compressions and Rarefactions Grid */}
            {/* Compression 1 around x = 50 */}
            <line x1="38" y1="140" x2="38" y2="185" stroke="#10B981" strokeWidth="2.2" />
            <line x1="44" y1="140" x2="44" y2="185" stroke="#10B981" strokeWidth="2.5" />
            <line x1="50" y1="140" x2="50" y2="185" stroke="#10B981" strokeWidth="3" />
            <line x1="56" y1="140" x2="56" y2="185" stroke="#10B981" strokeWidth="2.5" />
            <line x1="62" y1="140" x2="62" y2="185" stroke="#10B981" strokeWidth="2.2" />

            {/* Rarefaction 1 around x = 110 */}
            <line x1="80" y1="140" x2="80" y2="185" stroke="#64748B" strokeWidth="1" />
            <line x1="105" y1="140" x2="105" y2="185" stroke="#64748B" strokeWidth="1" />
            <line x1="130" y1="140" x2="130" y2="185" stroke="#64748B" strokeWidth="1" />

            {/* Compression 2 around x = 180 */}
            <line x1="168" y1="140" x2="168" y2="185" stroke="#10B981" strokeWidth="2.2" />
            <line x1="174" y1="140" x2="174" y2="185" stroke="#10B981" strokeWidth="2.5" />
            <line x1="180" y1="140" x2="180" y2="185" stroke="#10B981" strokeWidth="3" />
            <line x1="186" y1="140" x2="186" y2="185" stroke="#10B981" strokeWidth="2.5" />
            <line x1="192" y1="140" x2="192" y2="185" stroke="#10B981" strokeWidth="2.2" />

            {/* Rarefaction 2 around x = 240 */}
            <line x1="210" y1="140" x2="210" y2="185" stroke="#64748B" strokeWidth="1" />
            <line x1="235" y1="140" x2="235" y2="185" stroke="#64748B" strokeWidth="1" />
            <line x1="260" y1="140" x2="260" y2="185" stroke="#64748B" strokeWidth="1" />

            {/* Compression 3 around x = 300 */}
            <line x1="290" y1="140" x2="290" y2="185" stroke="#10B981" strokeWidth="2.2" />
            <line x1="296" y1="140" x2="296" y2="185" stroke="#10B981" strokeWidth="2.5" />
            <line x1="302" y1="140" x2="302" y2="185" stroke="#10B981" strokeWidth="3" />

            {/* Annotations */}
            <text x="36" y="202" fill="#10B981" fontSize="8.5" fontFamily="monospace" fontWeight="bold">Comp (C)</text>
            <text x="96" y="202" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Rare (R)</text>
            <text x="166" y="202" fill="#10B981" fontSize="8.5" fontFamily="monospace" fontWeight="bold">Comp (C)</text>

            {/* Wavelength bracket between compressions */}
            <line x1="50" y1="134" x2="180" y2="134" stroke="#94A3B8" strokeWidth="1" />
            <text x="110" y="131" fill="#94A3B8" fontSize="8.5" fontFamily="serif">λ</text>
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-cyan-300 font-bold block uppercase">
              Polarization Criterion
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              <strong className="text-white">Transverse waves</strong> can be polarized because particle vibrations occur perpendicular to propagation. <strong className="text-white">Longitudinal sound waves</strong> cannot be polarized!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-mono">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span className="text-cyan-400 block font-bold">Solids only:</span>
              <span>Transverse mechanical waves require shear modulus G &gt; 0</span>
            </div>
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
              <span className="text-emerald-400 block font-bold">All media:</span>
              <span>Longitudinal waves propagate in solids, liquids &amp; gases (Bulk modulus B)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: Standing Wave Harmonics & Nodes/Antinodes Diagram ─────────── */

export function StandingWaveHarmonicsVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Standing Waves &amp; Normal Mode Harmonics (Fixed String)
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
          f_n = n v / (2L)
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
            {/* Boundary Fixed Walls */}
            <line x1="30" y1="15" x2="30" y2="205" stroke="#64748B" strokeWidth="4" />
            <line x1="290" y1="15" x2="290" y2="205" stroke="#64748B" strokeWidth="4" />

            {/* MODE 1: Fundamental Harmonic (n = 1) */}
            <text x="38" y="28" fill="#C084FC" fontSize="9" fontFamily="monospace" fontWeight="bold">
              n = 1 (Fundamental / 1st Harmonic): λ₁ = 2L, f₁ = v/(2L)
            </text>
            <path
              d="M 30 50 Q 160 15, 290 50"
              fill="none"
              stroke="#A855F7"
              strokeWidth="2"
            />
            <path
              d="M 30 50 Q 160 85, 290 50"
              fill="none"
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              strokeOpacity="0.6"
            />
            {/* Nodes and Antinodes */}
            <circle cx="30" cy="50" r="3" fill="#F43F5E" />
            <circle cx="290" cy="50" r="3" fill="#F43F5E" />
            <circle cx="160" cy="15" r="3" fill="#10B981" />
            <text x="32" y="65" fill="#F43F5E" fontSize="8" fontFamily="monospace">N</text>
            <text x="156" y="58" fill="#10B981" fontSize="8" fontFamily="monospace">A</text>
            <text x="282" y="65" fill="#F43F5E" fontSize="8" fontFamily="monospace">N</text>

            {/* MODE 2: Second Harmonic (n = 2) */}
            <text x="38" y="98" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              n = 2 (1st Overtone): λ₂ = L, f₂ = 2f₁
            </text>
            <path
              d="M 30 120 Q 95 95, 160 120 Q 225 145, 290 120"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2"
            />
            <path
              d="M 30 120 Q 95 145, 160 120 Q 225 95, 290 120"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              strokeOpacity="0.6"
            />
            <circle cx="30" cy="120" r="3" fill="#F43F5E" />
            <circle cx="160" cy="120" r="3" fill="#F43F5E" />
            <circle cx="290" cy="120" r="3" fill="#F43F5E" />
            <text x="156" y="135" fill="#F43F5E" fontSize="8" fontFamily="monospace">N</text>

            {/* MODE 3: Third Harmonic (n = 3) */}
            <text x="38" y="168" fill="#F59E0B" fontSize="9" fontFamily="monospace" fontWeight="bold">
              n = 3 (2nd Overtone): λ₃ = 2L/3, f₃ = 3f₁
            </text>
            <path
              d="M 30 190 Q 73 170, 116.6 190 Q 160 210, 203.3 190 Q 246.6 170, 290 190"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <path
              d="M 30 190 Q 73 210, 116.6 190 Q 160 170, 203.3 190 Q 246.6 210, 290 190"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              strokeOpacity="0.6"
            />
            <circle cx="30" cy="190" r="3" fill="#F43F5E" />
            <circle cx="116.6" cy="190" r="3" fill="#F43F5E" />
            <circle cx="203.3" cy="190" r="3" fill="#F43F5E" />
            <circle cx="290" cy="190" r="3" fill="#F43F5E" />
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-purple-300 font-bold block uppercase">
              Standing Wave Characteristics
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Formed by superposition of two identical waves traveling in opposite directions:
            </p>
            <div className="p-1 rounded bg-[#070A12] border border-white/5 text-center">
              <InlineMath expr="y(x,t) = [2A \sin(kx)] \cos(\omega t)" className="text-purple-300 text-xs font-semibold" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-mono">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200">
              <span className="text-rose-400 block font-bold">Node (N):</span>
              <span>Displacement = 0; Pressure strain is MAXIMUM</span>
            </div>
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
              <span className="text-emerald-400 block font-bold">Antinode (A):</span>
              <span>Displacement = 2A; Pressure strain is ZERO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Beats Modulated Waveform & Envelope Visual ────────────────── */

export function BeatsEnvelopeInterferenceVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-amber-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Acoustic Beats: Carrier &amp; Envelope Modulation
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
          f_beat = |f₁ - f₂|
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 340 200" className="w-full max-w-[340px] h-auto">
            {/* Centerline */}
            <line x1="20" y1="100" x2="320" y2="100" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />

            {/* Upper Envelope: y = 2A cos(π Δf t) */}
            <path
              d="M 20 20 Q 95 100, 170 20 Q 245 100, 320 20"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            {/* Lower Envelope */}
            <path
              d="M 20 180 Q 95 100, 170 180 Q 245 100, 320 180"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />

            {/* Fast Carrier Oscillations Inside Envelope */}
            <path
              d="M 20 100 
                 Q 27 30, 35 100 Q 42 165, 50 100 
                 Q 57 45, 65 100 Q 72 150, 80 100 
                 Q 87 75, 95 100 Q 102 125, 110 100 
                 Q 117 65, 125 100 Q 132 145, 140 100 
                 Q 147 45, 155 100 Q 162 165, 170 100 
                 Q 177 30, 185 100 Q 192 165, 200 100 
                 Q 207 45, 215 100 Q 212 150, 220 100 
                 Q 227 75, 235 100 Q 242 125, 250 100 
                 Q 257 65, 265 100 Q 262 145, 270 100 
                 Q 277 45, 285 100 Q 292 165, 300 100 
                 Q 307 30, 315 100"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="1.8"
            />

            {/* Maximum Waxing (Max Loudness) markers */}
            <circle cx="20" cy="20" r="3.5" fill="#F59E0B" />
            <circle cx="170" cy="20" r="3.5" fill="#F59E0B" />
            <circle cx="320" cy="20" r="3.5" fill="#F59E0B" />
            <text x="145" y="14" fill="#F59E0B" fontSize="8.5" fontFamily="monospace">Waxing (Max)</text>

            {/* Waning (Minimum / Silence) marker */}
            <circle cx="95" cy="100" r="3.5" fill="#F43F5E" />
            <circle cx="245" cy="100" r="3.5" fill="#F43F5E" />
            <text x="80" y="116" fill="#F43F5E" fontSize="8.5" fontFamily="monospace">Waning (0)</text>

            {/* Beat Period T_beat bracket */}
            <line x1="20" y1="190" x2="170" y2="190" stroke="#94A3B8" strokeWidth="1.2" />
            <text x="75" y="186" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">T_beat = 1/|f₁ - f₂|</text>
          </svg>
        </div>

        {/* Analytical Legend & Insights */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono text-amber-300 font-bold block uppercase">
              Envelope Frequency Doubling
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              The envelope oscillates as <InlineMath expr="\cos[\pi(f_1 - f_2)t]" /> with frequency <InlineMath expr="\frac{|f_1 - f_2|}{2}" />. But loudness peaks at both positive and negative extremes, making the acoustic beat frequency:
            </p>
            <div className="p-1 rounded bg-[#070A12] border border-white/5 text-center">
              <InlineMath expr="f_{\text{beat}} = |f_1 - f_2|" className="text-amber-300 text-xs font-semibold" />
            </div>
          </div>

          <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-[10.5px] font-mono text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300">Waxing Interval:</span>
              <span className="text-white">Δt = 1/|f₁ - f₂|</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Carrier Freq:</span>
              <span className="text-cyan-300">f_c = (f₁ + f₂)/2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive 1: Progressive Wave Velocity & Phase Simulator ──────────── */

export function InteractiveProgressiveWaveSimulator() {
  const [frequency, setFrequency] = useState<number>(2.0); // Hz
  const [wavelength, setWavelength] = useState<number>(4.0); // m
  const amplitude = 2.5; // cm

  const waveSpeed = frequency * wavelength; // m/s
  const k = (2 * Math.PI) / wavelength; // rad/m
  const omega = 2 * Math.PI * frequency; // rad/s
  const maxParticleVelocity = (omega * amplitude) / 100; // m/s

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-cyan-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Travelling Wave Kinematics Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
          v = f · λ = ω / k
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Frequency (f):</span>
            <span className="font-mono text-cyan-400 font-bold">{frequency.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={5.0}
            step={0.5}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>0.5 Hz</span>
            <span>2.5 Hz</span>
            <span>5.0 Hz</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Wavelength (λ):</span>
            <span className="font-mono text-cyan-400 font-bold">{wavelength.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={8.0}
            step={0.5}
            value={wavelength}
            onChange={(e) => setWavelength(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>1.0 m</span>
            <span>4.0 m</span>
            <span>8.0 m</span>
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Wave Speed (v):</span>
          <span className="text-sm sm:text-base font-bold text-cyan-300">{waveSpeed.toFixed(2)} m/s</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Wave Number (k):</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">{k.toFixed(2)} rad/m</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Angular Freq (ω):</span>
          <span className="text-sm sm:text-base font-bold text-purple-300">{omega.toFixed(1)} rad/s</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Max Particle v_y:</span>
          <span className="text-sm sm:text-base font-bold text-emerald-300">{maxParticleVelocity.toFixed(2)} m/s</span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Wave Speed vs Particle Velocity:</strong> The wave pattern travels forward at constant velocity <InlineMath expr="v = \omega/k" />. Medium particles do NOT move forward with the wave; they simply oscillate up and down in SHM with speed <InlineMath expr="v_y = -\omega A \cos(kx - \omega t) = -v \times (\text{slope})" />!
        </p>
      </div>
    </div>
  );
}

/* ── Interactive 2: Dual-Frequency Beats & Tuning Simulator ──────────────── */

export function InteractiveBeatsSuperpositionSimulator() {
  const [f1, setF1] = useState<number>(256); // Hz
  const [f2, setF2] = useState<number>(260); // Hz

  const beatFrequency = Math.abs(f1 - f2);
  const carrierFrequency = (f1 + f2) / 2;
  const beatPeriod = beatFrequency > 0 ? 1 / beatFrequency : 0;
  const isAudibleBeats = beatFrequency > 0 && beatFrequency <= 10;

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-amber-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-amber-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Acoustic Beats &amp; Fork Tuning Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
          f_beat = |f₁ - f₂|
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Source 1 Frequency (f₁):</span>
            <span className="font-mono text-cyan-400 font-bold">{f1} Hz</span>
          </div>
          <input
            type="range"
            min={240}
            max={270}
            step={1}
            value={f1}
            onChange={(e) => setF1(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>240 Hz</span>
            <span>256 Hz (Middle C)</span>
            <span>270 Hz</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Source 2 Frequency (f₂):</span>
            <span className="font-mono text-amber-400 font-bold">{f2} Hz</span>
          </div>
          <input
            type="range"
            min={240}
            max={270}
            step={1}
            value={f2}
            onChange={(e) => setF2(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>240 Hz</span>
            <span>256 Hz</span>
            <span>270 Hz</span>
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Beat Frequency (f_b):</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">{beatFrequency} Hz</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Waxing Period (T_b):</span>
          <span className="text-sm sm:text-base font-bold text-cyan-300">
            {beatPeriod > 0 ? `${beatPeriod.toFixed(3)} s` : '∞ (In tune)'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Carrier Pitch (f_c):</span>
          <span className="text-sm sm:text-base font-bold text-purple-300">{carrierFrequency.toFixed(1)} Hz</span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Audibility Status:</span>
          <span className={`text-xs font-bold block mt-0.5 ${isAudibleBeats ? 'text-emerald-400' : 'text-slate-400'}`}>
            {isAudibleBeats ? 'Distinct (≤10 Hz)' : beatFrequency === 0 ? 'Pure Tone (0 Hz)' : 'Rapid Tremolo (>10 Hz)'}
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Tuning Fork Diagnostic:</strong> Loading a prong with wax increases inertia and <strong className="text-amber-300">decreases</strong> its frequency. Filing a prong decreases mass and <strong className="text-emerald-300">increases</strong> its frequency!
        </p>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  TransverseVsLongitudinalWaveVisual,
  StandingWaveHarmonicsVisual,
  BeatsEnvelopeInterferenceVisual,
  InteractiveProgressiveWaveSimulator,
  InteractiveBeatsSuperpositionSimulator
};
