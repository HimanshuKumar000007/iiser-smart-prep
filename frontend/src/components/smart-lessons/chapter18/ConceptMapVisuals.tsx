'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Compass,
  Magnet,
  RotateCw,
  Gauge,
  Sliders,
  Sparkles,
  Zap,
  Activity,
  ArrowRight,
  Radio
} from 'lucide-react';

/* ── KaTeX Mathematical Renderers ─────────────────────────────────────────── */

export function MathExpression({ math, display = false }: { math: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return math;
    }
  }, [math, display]);

  return (
    <span
      dangerouslySetInnerHTML={{ __html: html }}
      className={`inline-block text-cyan-200 ${display ? 'my-1 overflow-x-auto max-w-full' : ''}`}
    />
  );
}

export function InlineMath({ math }: { math: string }) {
  return <MathExpression math={math} display={false} />;
}

/* ───────────────────────────────────────────────────────────────────────────
   1. Interactive Charged Particle Motion & Cyclotron / Helical Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function ChargedParticleMotionVisualizer() {
  const [speed, setSpeed] = useState<number>(5); // x 10^5 m/s
  const [bField, setBField] = useState<number>(2); // Tesla
  const [angleDeg, setAngleDeg] = useState<number>(60); // Degrees between v and B

  // Proton constants: q = 1.6e-19 C, m = 1.67e-27 kg
  const q = 1.6e-19;
  const m = 1.67e-27;
  const vTotal = speed * 1e5;

  const angleRad = (angleDeg * Math.PI) / 180;
  const vPerp = vTotal * Math.sin(angleRad);
  const vPara = vTotal * Math.cos(angleRad);

  // Radius r = m * v_perp / (q * B) in mm
  const radiusMm = ((m * vPerp) / (q * bField)) * 1e3;

  // Time Period T = 2 * pi * m / (q * B) in ns
  const periodNs = ((2 * Math.PI * m) / (q * bField)) * 1e9;

  // Cyclotron Frequency f = 1 / T in MHz
  const freqMHz = (q * bField) / (2 * Math.PI * m) / 1e6;

  // Pitch p = v_parallel * T in mm
  const pitchMm = (vPara * ((2 * Math.PI * m) / (q * bField))) * 1e3;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white text-sm">
            Charged Particle Dynamics & Helical Trajectory
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          r = mv_⊥ / (qB)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Speed Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Particle Speed v</span>
            <span className="text-cyan-300 font-bold">{speed} × 10⁵ m/s</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={0.5}
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        {/* B-Field Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Magnetic Field B</span>
            <span className="text-amber-300 font-bold">{bField} T</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={5}
            step={0.5}
            value={bField}
            onChange={(e) => setBField(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        {/* Pitch Angle Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Angle with B (θ)</span>
            <span className="text-emerald-300 font-bold">{angleDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={90}
            step={5}
            value={angleDeg}
            onChange={(e) => setAngleDeg(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* SVG Trajectory Visualization */}
      <div className="h-32 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 450 110">
          <defs>
            <marker id="arrowB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
            </marker>
          </defs>

          {/* Magnetic Field Vector Arrow pointing right */}
          <line x1="30" y1="20" x2="420" y2="20" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4,4" markerEnd="url(#arrowB)" />
          <text x="225" y="15" fill="#F59E0B" fontSize="9" fontFamily="monospace" textAnchor="middle">
            Magnetic Field B → (Axis of Helix)
          </text>

          {/* Trajectory rendering */}
          {angleDeg === 0 ? (
            /* Straight line */
            <line x1="50" y1="65" x2="400" y2="65" stroke="#06B6D4" strokeWidth="3" />
          ) : angleDeg === 90 ? (
            /* Pure circle projected */
            <g>
              <ellipse cx="225" cy="65" rx="45" ry="35" fill="none" stroke="#06B6D4" strokeWidth="2.5" />
              <text x="225" y="68" fill="#38BDF8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                Pure Circular Orbit (Zero Pitch)
              </text>
            </g>
          ) : (
            /* Helical Spiral Path */
            <path
              d="M 50,65 Q 75,35 100,65 T 150,65 T 200,65 T 250,65 T 300,65 T 350,65 T 400,65"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
            />
          )}

          {/* Particle marker */}
          <circle cx="225" cy="65" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Computed Invariance & Physical Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Radius r</span>
          <span className="text-cyan-300 font-bold text-xs">{radiusMm.toFixed(2)} mm</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Pitch p</span>
          <span className="text-emerald-300 font-bold text-xs">{pitchMm.toFixed(2)} mm</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Period T</span>
          <span className="text-amber-300 font-bold text-xs">{periodNs.toFixed(2)} ns</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Cyclotron Frequency f</span>
          <span className="text-purple-300 font-bold text-xs">{freqMHz.toFixed(1)} MHz</span>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[11px] text-cyan-200">
        <strong>Cyclotron Frequency Invariance Principle:</strong> <InlineMath math="T = \frac{2\pi m}{qB}" /> and <InlineMath math="f_c = \frac{qB}{2\pi m}" /> are strictly independent of particle velocity <InlineMath math="v" /> and orbital radius <InlineMath math="r" />. Faster particles travel in larger circles in the exact same time!
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   2. Biot-Savart Law: Circular Current Loop Axial Field Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function BiotSavartCircularLoopVisualizer() {
  const [current, setCurrent] = useState<number>(5); // Amperes
  const [loopRadius, setLoopRadius] = useState<number>(10); // cm
  const [distRatio, setDistRatio] = useState<number>(1.0); // x / R ratio (0 to 5)

  // B(x) = (mu_0 * I * R^2) / [2 * (x^2 + R^2)^(3/2)]
  // Center field B(0) = (mu_0 * I) / (2 * R)
  // Ratio B(x)/B(0) = 1 / [1 + (x/R)^2]^(3/2)
  const bRatio = 1 / Math.pow(1 + Math.pow(distRatio, 2), 1.5);

  // Center field in microTesla: mu_0 = 4pi * 1e-7
  const b0_uT = ((4 * Math.PI * 1e-7 * current) / (2 * (loopRadius * 1e-2))) * 1e6;
  const bx_uT = b0_uT * bRatio;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Magnet className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-white text-sm">
            Biot–Savart Law: Circular Loop Axial Magnetic Field
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
          B(x) = μ₀IR² / [2(x²+R²)^(3/2)]
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Current Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Loop Current I</span>
            <span className="text-amber-300 font-bold">{current} A</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={current}
            onChange={(e) => setCurrent(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        {/* Loop Radius Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Loop Radius R</span>
            <span className="text-cyan-300 font-bold">{loopRadius} cm</span>
          </div>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={loopRadius}
            onChange={(e) => setLoopRadius(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        {/* Axial Distance x/R Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Axial Distance x/R</span>
            <span className="text-emerald-300 font-bold">{distRatio.toFixed(2)} R</span>
          </div>
          <input
            type="range"
            min={0}
            max={4}
            step={0.1}
            value={distRatio}
            onChange={(e) => setDistRatio(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* Characteristic B(x) / B(0) Decay Curve SVG */}
      <div className="h-32 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 400 110">
          {/* Axes */}
          <line x1="40" y1="10" x2="40" y2="90" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="90" x2="380" y2="90" stroke="#475569" strokeWidth="1.5" />
          <text x="35" y="15" fill="#94A3B8" fontSize="9" textAnchor="end" fontFamily="monospace">B(x)</text>
          <text x="380" y="103" fill="#94A3B8" fontSize="9" textAnchor="end" fontFamily="monospace">x / R</text>

          {/* Smooth decay curve */}
          <path
            d="M 40,20 C 80,22 120,40 180,68 C 240,82 320,88 370,89"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />

          {/* Current Operating Point */}
          {(() => {
            const plotX = 40 + (distRatio / 4) * 330;
            const plotY = 90 - bRatio * 70;
            return (
              <g>
                <line x1={plotX} y1={plotY} x2={plotX} y2="90" stroke="#06B6D4" strokeDasharray="3,3" />
                <circle cx={plotX} cy={plotY} r="5" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Center Field B(0)</span>
          <span className="text-amber-300 font-bold text-xs">{b0_uT.toFixed(1)} μT</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Axial Field B(x)</span>
          <span className="text-cyan-300 font-bold text-xs">{bx_uT.toFixed(2)} μT</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Field Fraction</span>
          <span className="text-emerald-300 font-bold text-xs">{(bRatio * 100).toFixed(1)}%</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Dipole Regime (x ≫ R)</span>
          <span className="text-purple-300 font-bold text-xs">B ∝ 1/x³</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   3. Parallel Currents & Definition of the Ampere Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function ParallelCurrentsForceVisualizer() {
  const [i1, setI1] = useState<number>(5); // A
  const [i2, setI2] = useState<number>(5); // A
  const [distCm, setDistCm] = useState<number>(10); // cm
  const [isAntiparallel, setIsAntiparallel] = useState<boolean>(false);

  // Force per unit length: f/L = (mu_0 * I1 * I2) / (2 * pi * d)
  // mu_0 / (2 * pi) = 2e-7 N/A^2
  const d_meters = distCm * 1e-2;
  const forcePerLength_uN = ((2e-7 * i1 * i2) / d_meters) * 1e6; // in microN / m

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white text-sm">
            Force Between Parallel Currents & Ampere Definition
          </span>
        </div>
        <button
          onClick={() => setIsAntiparallel(!isAntiparallel)}
          className={`px-2.5 py-0.5 rounded text-[10px] font-mono border transition ${
            !isAntiparallel
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/50'
          }`}
        >
          {!isAntiparallel ? 'Parallel (ATTRACTIVE)' : 'Antiparallel (REPULSIVE)'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Current I1 Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Current I₁</span>
            <span className="text-amber-300 font-bold">{i1} A</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={i1}
            onChange={(e) => setI1(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        {/* Current I2 Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Current I₂</span>
            <span className="text-cyan-300 font-bold">{i2} A</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={i2}
            onChange={(e) => setI2(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        {/* Distance Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Separation d</span>
            <span className="text-emerald-300 font-bold">{distCm} cm</span>
          </div>
          <input
            type="range"
            min={2}
            max={50}
            step={2}
            value={distCm}
            onChange={(e) => setDistCm(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* Schematic SVG of the two parallel wires */}
      <div className="h-28 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 400 90">
          <defs>
            <marker id="arrowI" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
            </marker>
          </defs>

          {/* Wire 1 */}
          <line x1="50" y1="30" x2="350" y2="30" stroke="#F59E0B" strokeWidth="4" markerEnd="url(#arrowI)" />
          <text x="40" y="34" fill="#F59E0B" fontSize="10" fontWeight="bold" textAnchor="end">I₁ = {i1}A</text>

          {/* Wire 2 */}
          {isAntiparallel ? (
            <line x1="350" y1="65" x2="50" y2="65" stroke="#06B6D4" strokeWidth="4" markerEnd="url(#arrowI)" />
          ) : (
            <line x1="50" y1="65" x2="350" y2="65" stroke="#06B6D4" strokeWidth="4" markerEnd="url(#arrowI)" />
          )}
          <text x="40" y="69" fill="#06B6D4" fontSize="10" fontWeight="bold" textAnchor="end">I₂ = {i2}A</text>

          {/* Force Vectors */}
          {!isAntiparallel ? (
            <>
              {/* Attraction: towards each other */}
              <line x1="200" y1="34" x2="200" y2="45" stroke="#10B981" strokeWidth="2" markerEnd="url(#arrowI)" />
              <line x1="200" y1="61" x2="200" y2="50" stroke="#10B981" strokeWidth="2" markerEnd="url(#arrowI)" />
              <text x="215" y="52" fill="#10B981" fontSize="9" fontWeight="bold">F (Attract)</text>
            </>
          ) : (
            <>
              {/* Repulsion: away from each other */}
              <line x1="200" y1="26" x2="200" y2="15" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#arrowI)" />
              <line x1="200" y1="69" x2="200" y2="80" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#arrowI)" />
              <text x="215" y="52" fill="#F43F5E" fontSize="9" fontWeight="bold">F (Repel)</text>
            </>
          )}
        </svg>
      </div>

      {/* Force Value Box */}
      <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono">
        <div>
          <span className="text-[10px] text-slate-400 block">Mutual Force per Unit Length (f / L)</span>
          <span className="text-amber-300 font-bold text-sm">
            {forcePerLength_uN.toFixed(2)} μN/m
          </span>
        </div>
        <div className="text-[11px] text-slate-300 font-sans max-w-md text-right sm:text-left">
          <strong>The SI Ampere Definition:</strong> Two parallel conductors placed 1 m apart in vacuum carrying 1 A produce a mutual force of exactly <InlineMath math="2 \times 10^{-7}\text{ N/m}" />.
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   4. Moving Coil Galvanometer & Meter Conversions Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function MovingCoilGalvanometerVisualizer() {
  const [mode, setMode] = useState<'galvanometer' | 'ammeter' | 'voltmeter'>('galvanometer');
  const [ig_mA, setIg_mA] = useState<number>(2); // Galvanometer full scale current in mA
  const [gResistance, setGResistance] = useState<number>(50); // Ohm
  const [targetRange, setTargetRange] = useState<number>(5); // 5 A for ammeter or 10 V for voltmeter

  const ig = ig_mA * 1e-3;

  // Conversion calculations:
  // Ammeter shunt S = (Ig * G) / (I - Ig)
  const shuntRes = (ig * gResistance) / (targetRange - ig);

  // Voltmeter series resistance R = (V / Ig) - G
  const seriesMultiplier = targetRange / ig - gResistance;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-purple-400" />
          <span className="font-bold text-white text-sm">
            Moving Coil Galvanometer & Shunt/Multiplier Conversions
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMode('galvanometer')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              mode === 'galvanometer'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Galvanometer
          </button>
          <button
            onClick={() => setMode('ammeter')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              mode === 'ammeter'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Ammeter (Shunt S)
          </button>
          <button
            onClick={() => setMode('voltmeter')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              mode === 'voltmeter'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Voltmeter (Multiplier R)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Full scale current */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Full-Scale Current I_g</span>
            <span className="text-purple-300 font-bold">{ig_mA} mA</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={ig_mA}
            onChange={(e) => setIg_mA(parseFloat(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        {/* Galvanometer Resistance G */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Coil Resistance G</span>
            <span className="text-amber-300 font-bold">{gResistance} Ω</span>
          </div>
          <input
            type="range"
            min={10}
            max={200}
            step={10}
            value={gResistance}
            onChange={(e) => setGResistance(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        {/* Desired Target Range */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">
              {mode === 'ammeter' ? 'Target Range I' : 'Target Range V'}
            </span>
            <span className="text-cyan-300 font-bold">
              {targetRange} {mode === 'ammeter' ? 'A' : 'V'}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={targetRange}
            onChange={(e) => setTargetRange(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
      </div>

      {/* Conversion Output Display */}
      {mode === 'ammeter' && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1.5 font-mono">
          <div className="flex items-center justify-between text-xs">
            <span className="text-amber-300 font-bold">Parallel Shunt Resistance S Required:</span>
            <span className="text-white font-extrabold text-sm">{shuntRes.toFixed(4)} Ω</span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans">
            Formula: <InlineMath math="S = \frac{I_g G}{I - I_g}" />. A very small shunt is connected in parallel with the coil so that the vast majority of current bypasses the delicate galvanometer coil. Total ammeter resistance is <InlineMath math="R_A \approx S \to 0" />.
          </p>
        </div>
      )}

      {mode === 'voltmeter' && (
        <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 space-y-1.5 font-mono">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-300 font-bold">Series Multiplier Resistance R Required:</span>
            <span className="text-white font-extrabold text-sm">{seriesMultiplier.toFixed(1)} Ω</span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans">
            Formula: <InlineMath math="R = \frac{V}{I_g} - G" />. A very large resistor is connected in series with the coil to limit the branch current to <InlineMath math="I_g" /> under maximum voltage. Total voltmeter resistance is <InlineMath math="R_V \approx R \to \infty" />.
          </p>
        </div>
      )}

      {mode === 'galvanometer' && (
        <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 space-y-1.5 font-mono">
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-300 font-bold">Current Sensitivity:</span>
            <span className="text-white font-bold">{((1 / (ig_mA * 1e-3)) * 0.01).toFixed(2)} div/mA</span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans">
            Torque equilibrium in radial magnetic field: <InlineMath math="\tau = N I A B = k \theta \implies \theta = \frac{NAB}{k} I" />. Concave pole pieces and cylindrical soft iron core ensure the magnetic field is always parallel to the plane of the coil (<InlineMath math="\sin\phi = 1" />), yielding a completely linear deflection scale.
          </p>
        </div>
      )}
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  ChargedParticleMotionVisualizer,
  BiotSavartCircularLoopVisualizer,
  ParallelCurrentsForceVisualizer,
  MovingCoilGalvanometerVisualizer
};
