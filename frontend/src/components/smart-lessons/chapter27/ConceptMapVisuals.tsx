'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  RotateCcw,
  Play,
  Pause,
  Sliders,
  Sparkles,
  Info,
  Layers,
  Activity,
  Zap,
  Atom,
  Flame,
  ShieldAlert
} from 'lucide-react';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: false, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: true, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <div className="overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: html }} />;
}

// -------------------------------------------------------------
// 1. Nuclear Size, Volume Scaling & Universal Density Visualizer
// -------------------------------------------------------------
export function NuclearDensitySizeVisualizer() {
  const [selectedElement, setSelectedElement] = useState<'H' | 'C' | 'Fe' | 'Au' | 'U'>('Fe');

  const elementData = {
    H: { name: 'Hydrogen-1', z: 1, a: 1, color: '#38BDF8' },
    C: { name: 'Carbon-12', z: 6, a: 12, color: '#10B981' },
    Fe: { name: 'Iron-56', z: 26, a: 56, color: '#F59E0B' },
    Au: { name: 'Gold-197', z: 79, a: 197, color: '#EC4899' },
    U: { name: 'Uranium-238', z: 92, a: 238, color: '#8B5CF6' }
  };

  const curr = elementData[selectedElement];

  // R = R0 * A^(1/3), R0 = 1.2 fm
  const rFm = 1.2 * Math.cbrt(curr.a);
  // Volume V = 4/3 * pi * R^3 = 4/3 * pi * (1.2e-15)^3 * A in m^3
  const volumeM3 = (4 / 3) * Math.PI * Math.pow(rFm * 1e-15, 3);
  // Mass m = A * 1.66e-27 kg
  const massKg = curr.a * 1.6605e-27;
  // Density rho = mass / volume = constant ≈ 2.29e17 kg/m^3
  const densityKgM3 = massKg / volumeM3;

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Nuclear Radius Scaling &amp; Invariant Density
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Density: ~2.3 × 10¹⁷ kg/m³ (Universal!)
          </span>
        </div>
      </div>

      {/* Sphere Comparison SVG */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 220" className="w-full h-full">
          {/* Grid lines */}
          <line x1="250" y1="20" x2="250" y2="200" stroke="#1E293B" strokeDasharray="4 4" />
          <line x1="20" y1="110" x2="480" y2="110" stroke="#1E293B" strokeDasharray="4 4" />

          {/* Nuclear sphere proportional to R */}
          {(() => {
            const visualRadius = Math.max(12, Math.min(85, rFm * 11));
            return (
              <g>
                <circle
                  cx="250"
                  cy="110"
                  r={visualRadius}
                  fill={curr.color}
                  fillOpacity="0.3"
                  stroke={curr.color}
                  strokeWidth="2.5"
                  className="transition-all duration-300"
                />
                <circle
                  cx="250"
                  cy="110"
                  r={visualRadius * 0.4}
                  fill={curr.color}
                  fillOpacity="0.7"
                />
                <text x="250" y="105" fill="#FFFFFF" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {curr.name}
                </text>
                <text x="250" y="125" fill="#FFFFFF" fontSize="10" opacity="0.8" textAnchor="middle">
                  Z = {curr.z}, N = {curr.a - curr.z} (A = {curr.a})
                </text>

                {/* Radius dimension line */}
                <line
                  x1="250"
                  y1="110"
                  x2={250 + visualRadius}
                  y2="110"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x={250 + visualRadius / 2}
                  y="102"
                  fill="#FFFFFF"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  R = {rFm.toFixed(2)} fm
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Nuclide Selection Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
        {(Object.keys(elementData) as (keyof typeof elementData)[]).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedElement(key)}
            className={`py-2 px-2 rounded-xl border font-medium transition cursor-pointer text-center ${
              selectedElement === key
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-md'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {elementData[key].name}
            <span className="block text-[10px] text-white/40 font-mono">
              A = {elementData[key].a}
            </span>
          </button>
        ))}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Nuclear Radius \(R\)</span>
          <span className="font-mono text-cyan-300 font-bold">{rFm.toFixed(2)} fm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Nuclear Volume \(V\)</span>
          <span className="font-mono text-amber-300 font-bold">{volumeM3.toExponential(2)} m³</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Nuclear Mass \(m\)</span>
          <span className="font-mono text-emerald-300 font-bold">{massKg.toExponential(2)} kg</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Mass Density \(\rho\)</span>
          <span className="font-mono text-purple-300 font-bold">2.29 × 10¹⁷ kg/m³</span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300/90">
        <strong>Incompressibility Principle:</strong> Since R = R₀ A^(1/3), volume V ∝ R³ ∝ A. Mass m ≈ A m_u ∝ A. Hence density ρ = m / V is strictly <strong>independent of mass number A</strong>! A drop of uranium nuclear matter has the exact same density as a hydrogen nucleus.
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. Binding Energy per Nucleon (B/A) Curve Visualizer
// -------------------------------------------------------------
export function BindingEnergyPerNucleonCurveVisualizer() {
  const [selectedNuclideA, setSelectedNuclideA] = useState<number>(56); // Fe-56 default

  // Parametric approximation of B/A (Weizsäcker liquid drop formula curve)
  const getBindingEnergyPerNucleon = (A: number) => {
    if (A === 1) return 0;
    if (A === 2) return 1.11;
    if (A === 3) return 2.83;
    if (A === 4) return 7.07; // Helium peak
    if (A === 12) return 7.68;
    if (A === 16) return 7.98;
    if (A === 56) return 8.75; // Iron peak
    if (A === 238) return 7.57;

    // Smooth approximation for general curve
    const vol = 15.75;
    const surf = 17.8 / Math.cbrt(A);
    const coul = (0.711 * 0.45 * 0.45 * A) / Math.cbrt(A);
    const asym = 23.7 * Math.pow(1 - 2 * 0.45, 2);
    const be = vol - surf - coul - asym;
    return Math.max(0, Math.min(8.8, be));
  };

  const currentBE = getBindingEnergyPerNucleon(selectedNuclideA);

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Binding Energy per Nucleon (\(B/A\)) vs Mass Number \(A\)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-semibold">
            Peak: Fe-56 (8.75 MeV/nucleon)
          </span>
        </div>
      </div>

      {/* SVG Curve Plot */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden p-3 flex items-center justify-center">
        <svg viewBox="0 0 550 200" className="w-full h-full">
          {/* Axes */}
          <line x1="40" y1="170" x2="520" y2="170" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="170" x2="40" y2="20" stroke="#475569" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text x="520" y="165" fill="#94A3B8" fontSize="10" textAnchor="end">
            Mass Number A →
          </text>
          <text x="45" y="25" fill="#94A3B8" fontSize="10">
            B/A (MeV) ↑
          </text>

          {/* Y-axis Ticks */}
          {[2, 4, 6, 8].map((tick) => (
            <g key={tick}>
              <line x1="36" y1={170 - tick * 16} x2="40" y2={170 - tick * 16} stroke="#64748B" />
              <text x="32" y={174 - tick * 16} fill="#64748B" fontSize="9" textAnchor="end">
                {tick}
              </text>
            </g>
          ))}

          {/* Fusion Region & Fission Region Annotations */}
          <rect x="42" y="30" width="85" height="138" fill="#10B981" fillOpacity="0.08" />
          <text x="84" y="50" fill="#10B981" fontSize="10" fontWeight="bold" textAnchor="middle">
            FUSION ZONE
          </text>

          <rect x="360" y="30" width="155" height="138" fill="#F59E0B" fillOpacity="0.08" />
          <text x="437" y="50" fill="#F59E0B" fontSize="10" fontWeight="bold" textAnchor="middle">
            FISSION ZONE
          </text>

          {/* B/A Curve Path */}
          <path
            d="M 42 170 Q 48 65 60 70 T 80 50 T 155 30 T 260 38 T 510 58"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
          />

          {/* Landmark Points */}
          <circle cx="50" cy="57" r="3.5" fill="#38BDF8" />
          <text x="50" y="48" fill="#38BDF8" fontSize="8" textAnchor="middle">
            ⁴He
          </text>

          <circle cx="155" cy="30" r="4.5" fill="#EF4444" className="animate-ping" opacity="0.5" />
          <circle cx="155" cy="30" r="4" fill="#EF4444" />
          <text x="155" y="20" fill="#EF4444" fontSize="10" fontWeight="bold" textAnchor="middle">
            ⁵⁶Fe (8.75)
          </text>

          <circle cx="510" cy="58" r="3.5" fill="#F59E0B" />
          <text x="500" y="75" fill="#F59E0B" fontSize="8" textAnchor="middle">
            ²³⁸U (7.6)
          </text>

          {/* Active selection dot */}
          {(() => {
            const plotX = 40 + (selectedNuclideA / 240) * 470;
            const plotY = 170 - currentBE * 16;
            return (
              <g>
                <circle cx={plotX} cy={plotY} r="5" fill="#A855F7" />
                <line x1={plotX} y1={plotY} x2={plotX} y2="170" stroke="#A855F7" strokeDasharray="3 3" />
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Slider */}
      <div className="bg-[#080C1F] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-white/70">Inspect Mass Number \(A\):</span>
          <span className="font-mono text-cyan-300 font-bold">
            A = {selectedNuclideA} &bull; B/A = {currentBE.toFixed(2)} MeV/nucleon
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="238"
          step="1"
          value={selectedNuclideA}
          onChange={(e) => setSelectedNuclideA(parseInt(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      {/* Thermodynamic Driver Explanation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-200/90 leading-relaxed">
          <strong className="text-emerald-300 block mb-1">Light Nuclei Fusion:</strong>
          Light nuclei (A &lt; 20) have lower binding energy per nucleon. Fusing them into heavier elements moves up the curve toward Fe-56, releasing vast energy (Q &gt; 0).
        </div>
        <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200/90 leading-relaxed">
          <strong className="text-amber-300 block mb-1">Heavy Nuclei Fission:</strong>
          Heavy nuclei (A &gt; 200) have lower binding energy (~7.6 MeV) due to Coulomb repulsion. Splitting into intermediate fragments (~8.5 MeV) releases ~200 MeV per event.
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. Radioactive Decay Law & Activity Simulator
// -------------------------------------------------------------
export function RadioactiveDecayLawVisualizer() {
  const [halfLifeDays, setHalfLifeDays] = useState<number>(5);
  const [initialNuclei, setInitialNuclei] = useState<number>(1000);
  const [elapsedTimeDays, setElapsedTimeDays] = useState<number>(5);

  // Decay constant lambda = ln(2) / T_1/2
  const lambda = Math.LN2 / halfLifeDays;
  // Remaining nuclei N(t) = N0 * 2^(-t / T_1/2)
  const remainingN = initialNuclei * Math.pow(0.5, elapsedTimeDays / halfLifeDays);
  const decayedN = initialNuclei - remainingN;
  // Activity A(t) = lambda * N(t) in day^-1
  const activity = lambda * remainingN;

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Radioactive Exponential Decay Law N(t) = N₀ exp(-λt)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            Remaining: {remainingN.toFixed(0)} / {initialNuclei} ({( (remainingN / initialNuclei) * 100 ).toFixed(1)}%)
          </span>
        </div>
      </div>

      {/* Decay Curve Plot SVG */}
      <div className="relative w-full h-52 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden p-3 flex items-center justify-center">
        <svg viewBox="0 0 500 180" className="w-full h-full">
          {/* Axes */}
          <line x1="40" y1="150" x2="480" y2="150" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="150" x2="40" y2="20" stroke="#475569" strokeWidth="1.5" />

          {/* Half-Life Marks */}
          {[1, 2, 3, 4].map((hl) => {
            const xPos = 40 + hl * 100;
            const yFrac = Math.pow(0.5, hl);
            const yPos = 150 - yFrac * 120;
            return (
              <g key={hl}>
                <line x1={xPos} y1="148" x2={xPos} y2="152" stroke="#64748B" />
                <text x={xPos} y="165" fill="#94A3B8" fontSize="9" textAnchor="middle">
                  {hl} T₁/₂
                </text>
                <circle cx={xPos} cy={yPos} r="3" fill="#64748B" />
              </g>
            );
          })}

          {/* Exponential Decay Path */}
          <path
            d="M 40 30 Q 140 90 240 120 T 440 145"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2.5"
          />

          {/* Current Elapsed Time Indicator */}
          {(() => {
            const currentX = 40 + (elapsedTimeDays / (halfLifeDays * 4)) * 400;
            const currentY = 150 - (remainingN / initialNuclei) * 120;
            return (
              <g>
                <line x1={currentX} y1="20" x2={currentX} y2="150" stroke="#F59E0B" strokeDasharray="3 3" />
                <circle cx={currentX} cy={currentY} r="5" fill="#F59E0B" />
                <text x={currentX + 8} y={currentY} fill="#F59E0B" fontSize="10" fontWeight="bold">
                  t = {elapsedTimeDays} d
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#080C1F] p-4 rounded-xl border border-white/5">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Half-Life T_1/2:</span>
            <span className="font-mono text-cyan-400 font-bold">{halfLifeDays} days</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={halfLifeDays}
            onChange={(e) => setHalfLifeDays(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Elapsed Time \(t\):</span>
            <span className="font-mono text-cyan-400 font-bold">{elapsedTimeDays} days</span>
          </div>
          <input
            type="range"
            min="0"
            max={halfLifeDays * 4}
            step="0.5"
            value={elapsedTimeDays}
            onChange={(e) => setElapsedTimeDays(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Decay Constant \(\lambda\)</span>
          <span className="font-mono text-cyan-300 font-bold">{lambda.toFixed(4)} d⁻¹</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Mean Life \(\tau = 1/\lambda\)</span>
          <span className="font-mono text-amber-300 font-bold">{(1 / lambda).toFixed(1)} days</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Decayed Fraction</span>
          <span className="font-mono text-rose-300 font-bold">{decayedN.toFixed(0)} ({((decayedN / initialNuclei) * 100).toFixed(1)}%)</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Current Activity \(A\)</span>
          <span className="font-mono text-emerald-300 font-bold">{activity.toFixed(1)} decays/d</span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. Nuclear Fission & Chain Reaction Simulator
// -------------------------------------------------------------
export function FissionChainReactionVisualizer() {
  const [multiplicationFactorK, setMultiplicationFactorK] = useState<number>(1.0);

  const getRegime = (k: number) => {
    if (k < 1.0) return { label: 'Subcritical (k < 1)', desc: 'Chain reaction dies out; used in shutdown', color: '#10B981' };
    if (k === 1.0) return { label: 'Critical (k = 1)', desc: 'Self-sustaining steady output; power reactor normal', color: '#38BDF8' };
    return { label: 'Supercritical (k > 1)', desc: 'Exponential multiplication; runaway prompt reaction', color: '#EF4444' };
  };

  const regime = getRegime(multiplicationFactorK);

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            U-235 Fission &amp; Multiplication Factor \(k\)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-mono px-2.5 py-1 rounded border font-semibold"
            style={{
              color: regime.color,
              backgroundColor: `${regime.color}15`,
              borderColor: `${regime.color}35`
            }}
          >
            {regime.label}
          </span>
        </div>
      </div>

      {/* Fission Equation Banner */}
      <div className="p-3 bg-[#080C1F] rounded-xl border border-white/5 text-center text-xs font-mono text-amber-300">
        <InlineMath math="{}^{235}_{92}\text{U} + {}^1_0\text{n} \longrightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3 {}^1_0\text{n} + 200\text{ MeV}" />
      </div>

      {/* Slider for k */}
      <div className="bg-[#080C1F] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-white/70">Neutron Multiplication Factor \(k\):</span>
          <span className="font-mono text-cyan-300 font-bold">k = {multiplicationFactorK.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.7"
          max="1.3"
          step="0.05"
          value={multiplicationFactorK}
          onChange={(e) => setMultiplicationFactorK(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <p className="text-[11px] text-white/50">{regime.desc}</p>
      </div>

      {/* Reactor Control Mechanics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="font-bold text-cyan-300 block">Moderator (D₂O / Graphite)</span>
          <p className="text-white/50 text-[11px]">
            Slows fast 2 MeV fission neutrons to thermal speeds (~0.025 eV) where fission cross-section is 1000× higher.
          </p>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="font-bold text-amber-300 block">Control Rods (Cd / Boron)</span>
          <p className="text-white/50 text-[11px]">
            Strong neutron absorbers inserted or withdrawn to maintain \(k = 1.000\) perfectly steady.
          </p>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="font-bold text-emerald-300 block">Delayed Neutrons (~0.65%)</span>
          <p className="text-white/50 text-[11px]">
            Precursor decay emits neutrons seconds later, providing the essential reaction latency for mechanical control.
          </p>
        </div>
      </div>
    </div>
  );
}
