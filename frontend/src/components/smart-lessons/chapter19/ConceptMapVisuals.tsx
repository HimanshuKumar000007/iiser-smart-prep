'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Magnet,
  Compass,
  RotateCw,
  Gauge,
  Sliders,
  Sparkles,
  Flame,
  Thermometer,
  Activity,
  Layers,
  ArrowRight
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
      className={`inline-block text-purple-200 ${display ? 'my-1 overflow-x-auto max-w-full' : ''}`}
    />
  );
}

export function InlineMath({ math }: { math: string }) {
  return <MathExpression math={math} display={false} />;
}

/* ───────────────────────────────────────────────────────────────────────────
   1. Interactive Bar Magnet Dipole Field Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function BarMagnetDipoleFieldVisualizer() {
  const [dipoleMoment, setDipoleMoment] = useState<number>(2.5); // A*m^2
  const [distanceCm, setDistanceCm] = useState<number>(15); // cm

  const rMeters = distanceCm * 1e-2;
  // B_axial = (mu_0 / 4pi) * (2M / r^3) = 1e-7 * 2M / r^3
  const bAxial_uT = ((1e-7 * 2 * dipoleMoment) / Math.pow(rMeters, 3)) * 1e6;
  const bEq_uT = bAxial_uT / 2;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Magnet className="w-4 h-4 text-purple-400" />
          <span className="font-bold text-white text-sm">
            Bar Magnet Dipole Field: Axial vs Equatorial
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30">
          B_axial = 2 B_eq
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Dipole Moment Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Magnetic Moment M</span>
            <span className="text-purple-300 font-bold">{dipoleMoment} A·m²</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={8}
            step={0.5}
            value={dipoleMoment}
            onChange={(e) => setDipoleMoment(parseFloat(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        {/* Distance Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Distance r</span>
            <span className="text-cyan-300 font-bold">{distanceCm} cm</span>
          </div>
          <input
            type="range"
            min={5}
            max={35}
            step={1}
            value={distanceCm}
            onChange={(e) => setDistanceCm(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
      </div>

      {/* Bar Magnet Field Lines SVG Schematic */}
      <div className="h-32 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 400 110">
          {/* Bar Magnet: South (Blue, Left) & North (Red, Right) */}
          <rect x="150" y="45" width="50" height="20" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="1" />
          <text x="175" y="59" fill="#93C5FD" fontSize="11" fontWeight="bold" textAnchor="middle">S</text>

          <rect x="200" y="45" width="50" height="20" fill="#991B1B" stroke="#EF4444" strokeWidth="1" />
          <text x="225" y="59" fill="#FCA5A5" fontSize="11" fontWeight="bold" textAnchor="middle">N</text>

          {/* Magnetic Field Loops */}
          <path d="M 235,45 C 260,15 140,15 165,45" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="3,3" />
          <path d="M 235,65 C 260,95 140,95 165,65" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Axial Observation Point */}
          <circle cx="340" cy="55" r="4" fill="#38BDF8" />
          <line x1="250" y1="55" x2="340" y2="55" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2,2" />
          <text x="340" y="42" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle">Axial Point (r)</text>

          {/* Equatorial Observation Point */}
          <circle cx="200" cy="15" r="4" fill="#F59E0B" />
          <line x1="200" y1="45" x2="200" y2="15" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2,2" />
          <text x="200" y="10" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle">Equatorial (r)</text>
        </svg>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Axial Field B_axial</span>
          <span className="text-cyan-300 font-bold text-xs">{bAxial_uT.toFixed(2)} μT</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Equatorial Field B_eq</span>
          <span className="text-amber-300 font-bold text-xs">{bEq_uT.toFixed(2)} μT</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Ratio (Axial / Eq)</span>
          <span className="text-emerald-300 font-bold text-xs">2.00 : 1</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Distance Law</span>
          <span className="text-purple-300 font-bold text-xs">B ∝ 1/r³</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   2. Gauss’s Law for Magnetism & Continuous Loops Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function GaussLawMagnetismVisualizer() {
  const [surfaceType, setSurfaceType] = useState<'dipole' | 'single_pole'>('dipole');

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white text-sm">
            Gauss’s Law for Magnetism: Closed Loops & No Monopoles
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          ∮ B · dA = 0
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setSurfaceType('dipole')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            surfaceType === 'dipole'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Gaussian Surface: Enclosing Entire Magnet
        </button>
        <button
          onClick={() => setSurfaceType('single_pole')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            surfaceType === 'single_pole'
              ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Gaussian Surface: Enclosing North Pole Region
        </button>
      </div>

      {/* Visual illustration of lines entering = lines leaving */}
      <div className="p-3.5 rounded-lg bg-black/40 border border-white/10 space-y-2 font-mono">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-300">Net Magnetic Flux Through Closed Surface:</span>
          <span className="text-emerald-400 font-extrabold text-sm">Φ_B = ∮ B · dA ≡ 0</span>
        </div>
        <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
          {surfaceType === 'dipole' ? (
            <>
              Because magnetic field lines form continuous unbroken loops with no beginning or end, any line that leaves the North pole loops around and re-enters through the South pole. The number of entering lines equals the number of leaving lines: <InlineMath math="\Phi_{\text{net}} = 0" />.
            </>
          ) : (
            <>
              Even if you enclose ONLY the North pole, field lines entering the surface internally through the magnet body from South to North exactly equal the field lines diverging into space from the North pole: <InlineMath math="\Phi_{\text{in}} = \Phi_{\text{out}} \implies \Phi_{\text{net}} = 0" />. Magnetic monopoles do not exist!
            </>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
        <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          <span className="font-bold text-emerald-300 block mb-1">Gauss’s Law in Magnetism:</span>
          <InlineMath math="\nabla \cdot \vec{B} = 0 \iff \oint \vec{B}\cdot d\vec{A} = 0" />
          <p className="text-slate-300 mt-1">Absence of free magnetic charges; lines have no sources or sinks.</p>
        </div>
        <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20">
          <span className="font-bold text-amber-300 block mb-1">Gauss’s Law in Electrostatics:</span>
          <InlineMath math="\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0} \iff \oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{enc}}}{\varepsilon_0}" />
          <p className="text-slate-300 mt-1">Isolated positive and negative electric charges exist freely.</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   3. Magnetisation, Magnetic Intensity & Susceptibility Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function MagnetisationAndPermeabilityVisualizer() {
  const [intensityH, setIntensityH] = useState<number>(200); // A/m
  const [material, setMaterial] = useState<'dia' | 'para' | 'ferro'>('ferro');

  // Parameters
  // B = mu_0 * (H + M) = mu_r * mu_0 * H
  // chi_m = M / H, mu_r = 1 + chi_m
  const getParams = () => {
    if (material === 'dia') {
      return { name: 'Diamagnetic (Bismuth/Copper)', chi: -0.00002, mu_r: 0.99998, color: '#06B6D4' };
    } else if (material === 'para') {
      return { name: 'Paramagnetic (Aluminum/Platinum)', chi: 0.0002, mu_r: 1.0002, color: '#10B981' };
    } else {
      return { name: 'Ferromagnetic (Soft Iron)', chi: 1500, mu_r: 1501, color: '#F59E0B' };
    }
  };

  const matData = getParams();
  const magnetisationM = matData.chi * intensityH;
  // B in mT: mu_0 = 4pi * 1e-7
  const bField_mT = (4 * Math.PI * 1e-7 * (intensityH + magnetisationM)) * 1e3;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-white text-sm">
            Magnetisation M, Magnetic Intensity H & Relative Permeability μ_r
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
          B = μ₀(H + M) = μ_r μ₀ H
        </span>
      </div>

      {/* Material Selector Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMaterial('dia')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'dia'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Diamagnetic (χ &lt; 0)
        </button>
        <button
          onClick={() => setMaterial('para')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'para'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Paramagnetic (χ &gt; 0 small)
        </button>
        <button
          onClick={() => setMaterial('ferro')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'ferro'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Ferromagnetic (χ ≫ 1)
        </button>
      </div>

      {/* Applied Field Slider */}
      <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
        <div className="flex justify-between font-mono text-[11px]">
          <span className="text-slate-400">Applied Magnetising Intensity H</span>
          <span className="text-amber-300 font-bold">{intensityH} A/m</span>
        </div>
        <input
          type="range"
          min={50}
          max={1000}
          step={50}
          value={intensityH}
          onChange={(e) => setIntensityH(parseFloat(e.target.value))}
          className="w-full accent-amber-500"
        />
      </div>

      {/* Computed Values Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Susceptibility χ_m</span>
          <span className="text-cyan-300 font-bold text-xs">{matData.chi}</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Rel. Permeability μ_r</span>
          <span className="text-emerald-300 font-bold text-xs">{matData.mu_r}</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Magnetisation M</span>
          <span className="text-amber-300 font-bold text-xs">{magnetisationM.toFixed(1)} A/m</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Total Induction B</span>
          <span className="text-purple-300 font-bold text-xs">{bField_mT.toFixed(2)} mT</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   4. Magnetic Materials & Curie's Law Visualizer
   ─────────────────────────────────────────────────────────────────────────── */
export function MagneticMaterialsComparisonVisualizer() {
  const [temperature, setTemperature] = useState<number>(300); // K

  // Curie's Law for paramagnet: chi = C / T
  // Let C = 0.06 K
  const chiPara = 0.06 / temperature;

  // Ferromagnetic Iron Curie Temp: T_c = 1043 K (770 °C)
  const isAboveCurie = temperature >= 1043;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-rose-400" />
          <span className="font-bold text-white text-sm">
            Curie’s Law & Ferromagnetic Phase Transition
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/15 text-rose-300 border border-rose-500/30">
          χ ∝ 1 / (T - T_c)
        </span>
      </div>

      <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
        <div className="flex justify-between font-mono text-[11px]">
          <span className="text-slate-400">Absolute Temperature T</span>
          <span className="text-rose-300 font-bold">{temperature} K ({temperature - 273} °C)</span>
        </div>
        <input
          type="range"
          min={100}
          max={1300}
          step={20}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full accent-rose-500"
        />
      </div>

      {/* Curie Temperature Transition Badge */}
      <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <span className="font-bold text-white block text-xs">
            Iron Curie Temperature: T_c = 1043 K (770 °C)
          </span>
          <span className="text-[11px] text-slate-300 font-sans">
            {isAboveCurie
              ? 'Above T_c: Thermal energy completely disorients domain alignment; Iron behaves as a simple PARAMAGNET obeying the Curie-Weiss law.'
              : 'Below T_c: Exchange coupling aligns atomic dipoles into macroscopic domains; Iron behaves as a strong FERROMAGNET with hysteresis.'}
          </span>
        </div>
        <span
          className={`px-3 py-1 rounded-lg text-xs font-mono font-bold shrink-0 border ${
            isAboveCurie
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
              : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
          }`}
        >
          {isAboveCurie ? 'PARAMAGNETIC PHASE' : 'FERROMAGNETIC PHASE'}
        </span>
      </div>

      {/* 3 Material Types Summary Table */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
        <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/20">
          <span className="font-bold text-cyan-300 block mb-0.5">Diamagnetic:</span>
          <p className="text-slate-300">χ &lt; 0 (independent of T). Feebly repelled by magnets. Ex: Bi, Cu, Pb, H₂O.</p>
        </div>
        <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          <span className="font-bold text-emerald-300 block mb-0.5">Paramagnetic:</span>
          <p className="text-slate-300">χ &gt; 0 small (χ = C/T). Feebly attracted by magnets. Ex: Al, Pt, Cr, O₂.</p>
        </div>
        <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20">
          <span className="font-bold text-amber-300 block mb-0.5">Ferromagnetic:</span>
          <p className="text-slate-300">χ ≫ 1. Strongly attracted by magnets. Retains remanence. Ex: Fe, Co, Ni.</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   5. Interactive Hysteresis B-H Loop Visualizer
   ─────────────────────────────────────────────────────────────────────────── */
export function HysteresisLoopVisualizer() {
  const [materialType, setMaterialType] = useState<'soft_iron' | 'steel'>('soft_iron');

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-white text-sm">
            Magnetic Hysteresis B–H Loop & Core Material Selection
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMaterialType('soft_iron')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              materialType === 'soft_iron'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Soft Iron (Transformers)
          </button>
          <button
            onClick={() => setMaterialType('steel')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              materialType === 'steel'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Hard Steel (Permanent Magnets)
          </button>
        </div>
      </div>

      {/* SVG Hysteresis Loop */}
      <div className="h-36 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 360 130">
          {/* Axes */}
          <line x1="30" y1="65" x2="330" y2="65" stroke="#475569" strokeWidth="1.5" />
          <line x1="180" y1="10" x2="180" y2="120" stroke="#475569" strokeWidth="1.5" />
          <text x="330" y="60" fill="#94A3B8" fontSize="9" textAnchor="end" fontFamily="monospace">H (A/m)</text>
          <text x="185" y="18" fill="#94A3B8" fontSize="9" fontFamily="monospace">B (Tesla)</text>

          {/* Soft Iron Loop: Tall and Narrow (High Retentivity, Low Coercivity, Low Area) */}
          {materialType === 'soft_iron' && (
            <path
              d="M 180,65 Q 230,60 270,25 Q 210,35 180,38 Q 155,42 155,65 Q 130,70 90,105 Q 150,95 180,92 Q 205,88 205,65 Z"
              fill="rgba(245, 158, 11, 0.15)"
              stroke="#F59E0B"
              strokeWidth="2.5"
            />
          )}

          {/* Hard Steel Loop: Broad and Squat (Moderate Retentivity, High Coercivity, Large Area) */}
          {materialType === 'steel' && (
            <path
              d="M 180,65 Q 240,55 290,30 Q 200,45 180,48 Q 115,55 115,65 Q 120,75 70,100 Q 160,85 180,82 Q 245,75 245,65 Z"
              fill="rgba(6, 182, 212, 0.15)"
              stroke="#06B6D4"
              strokeWidth="2.5"
            />
          )}

          {/* Retentivity B_r Marker */}
          <circle cx="180" cy={materialType === 'soft_iron' ? 38 : 48} r="3.5" fill="#10B981" />
          <text x="175" y={materialType === 'soft_iron' ? 36 : 46} fill="#10B981" fontSize="8" textAnchor="end" fontWeight="bold">B_r (Retentivity)</text>

          {/* Coercivity H_c Marker */}
          <circle cx={materialType === 'soft_iron' ? 155 : 115} cy="65" r="3.5" fill="#F43F5E" />
          <text x={materialType === 'soft_iron' ? 155 : 115} y="80" fill="#F43F5E" fontSize="8" textAnchor="middle" fontWeight="bold">-H_c (Coercivity)</text>
        </svg>
      </div>

      {/* Comparison Insights */}
      <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-[11px] leading-relaxed text-slate-300 font-sans">
        {materialType === 'soft_iron' ? (
          <p>
            <strong className="text-amber-300">Soft Iron:</strong> High retentivity, low coercivity, and very small hysteresis loop area. It magnetizes and demagnetizes rapidly with minimal heat dissipation, making it the ideal choice for <em>transformer cores, AC dynamos, and electromagnets</em>.
          </p>
        ) : (
          <p>
            <strong className="text-cyan-300">Hard Steel / Alnico:</strong> Moderate retentivity but huge coercivity (<InlineMath math="H_c" />) and wide hysteresis loop area. It strongly resists demagnetization from external stray fields and mechanical shocks, making it ideal for <em>permanent magnets</em>.
          </p>
        )}
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  BarMagnetDipoleFieldVisualizer,
  GaussLawMagnetismVisualizer,
  MagnetisationAndPermeabilityVisualizer,
  MagneticMaterialsComparisonVisualizer,
  HysteresisLoopVisualizer
};
