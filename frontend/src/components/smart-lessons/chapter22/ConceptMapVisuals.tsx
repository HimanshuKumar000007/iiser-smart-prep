'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Waves, Radio, Gauge, Sun } from 'lucide-react';

export function MathExpression({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false
    });
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <div className={`font-mono text-purple-300 ${className}`}>{math}</div>;
  }
}

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false
    });
    return (
      <span
        className={`inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <span className={`font-mono text-purple-300 ${className}`}>{math}</span>;
  }
}

/**
 * Visualizer 1: Displacement Current & Ampère-Maxwell Law
 * Explores charging capacitor, electric flux rate of change, and induced B
 */
export function DisplacementCurrentVisualizer() {
  const [Ic, setIc] = useState<number>(2.5); // Amperes
  const [radius_cm, setRadius_cm] = useState<number>(5.0); // radius of plates cm
  const [probe_r_cm, setProbe_r_cm] = useState<number>(3.0); // distance from central axis cm

  const R = radius_cm * 1e-2; // meters
  const r = probe_r_cm * 1e-2; // meters
  const mu0 = 4 * Math.PI * 1e-7;

  // By continuity, Id = Ic inside the capacitor gap
  const Id = Ic;

  // Magnetic field inside plates: B(r) = mu0 * Id * r / (2 * pi * R^2)
  // Outside plates: B(r) = mu0 * Id / (2 * pi * r)
  const isInside = r <= R;
  const B_tesla = isInside
    ? (mu0 * Id * r) / (2 * Math.PI * R * R)
    : (mu0 * Id) / (2 * Math.PI * r);

  const B_microTesla = B_tesla * 1e6;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Displacement Current &amp; Induced Magnetic Field Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt} = I_c, \quad \oint \vec{B} \cdot d\vec{l} = \mu_0(I_c + I_d)" />
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setIc(2.5);
            setRadius_cm(5.0);
            setProbe_r_cm(3.0);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/5 transition"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Conduction Current <InlineMath math="I_c" />: <span className="text-purple-400 font-mono font-bold">{Ic.toFixed(1)} A</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={Ic}
            onChange={(e) => setIc(parseFloat(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Plate Radius <InlineMath math="R" />: <span className="text-cyan-400 font-mono font-bold">{radius_cm.toFixed(1)} cm</span>
          </label>
          <input
            type="range"
            min="2.0"
            max="10.0"
            step="0.5"
            value={radius_cm}
            onChange={(e) => setRadius_cm(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Probe Radius <InlineMath math="r" />: <span className="text-amber-400 font-mono font-bold">{probe_r_cm.toFixed(1)} cm</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="15.0"
            step="0.5"
            value={probe_r_cm}
            onChange={(e) => setProbe_r_cm(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      {/* Diagram & Outputs */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Displacement Current in Gap:</span>
            <span className="text-purple-300 font-mono font-bold">
              <InlineMath math={`I_d = ${Id.toFixed(2)}\\text{ A } (= I_c)`} />
            </span>
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Electric Flux Rate of Change:</span>
            <span className="text-cyan-300 font-mono font-bold">
              <InlineMath math={`\\frac{d\\Phi_E}{dt} = ${(Id / 8.854e-12).toExponential(2)}\\text{ V}\\cdot\\text{m/s}`} />
            </span>
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Induced Magnetic Field B(r):</span>
            <span className="text-amber-400 font-mono font-bold">
              {B_microTesla.toFixed(2)} µT ({isInside ? 'r ≤ R, B ∝ r' : 'r ≥ R, B ∝ 1/r'})
            </span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-200 max-w-xs space-y-1">
          <span className="font-bold block text-purple-300">Continuous Current Chain:</span>
          <p className="text-[11px] leading-relaxed opacity-80">
            Conduction current flows in the leads, ceases at the plate face, and converts seamlessly into displacement current <InlineMath math="I_d" /> through the dielectric gap!
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Transverse EM Wave Propagation & Energy
 * E(x,t) = E0 sin(kx - wt), B(x,t) = B0 sin(kx - wt), E0 = c*B0
 */
export function TransverseEMWaveVisualizer() {
  const [E0, setE0] = useState<number>(300); // V/m
  const [wavelength_nm, setWavelength_nm] = useState<number>(600); // nm (visible orange)

  const c = 3.0e8; // m/s
  const lambda = wavelength_nm * 1e-9;
  const f = c / lambda; // Hz
  const B0_tesla = E0 / c;
  const B0_microTesla = B0_tesla * 1e6;

  const epsilon0 = 8.854e-12;
  const mu0 = 4 * Math.PI * 1e-7;

  // Average intensity: I = 1/2 * eps0 * c * E0^2 = E0*B0 / (2*mu0)
  const intensity = 0.5 * epsilon0 * c * E0 * E0; // W/m^2
  // Radiation pressure: P_abs = I / c, P_refl = 2*I / c
  const pRadAbs = intensity / c;
  const pRadRefl = (2 * intensity) / c;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Waves className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Transverse Electromagnetic Wave &amp; Poynting Flux
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="c = \frac{E_0}{B_0} = \frac{1}{\sqrt{\mu_0\varepsilon_0}}, \quad \vec{S} = \frac{1}{\mu_0}(\vec{E}\times\vec{B}), \quad I = \frac{1}{2}\varepsilon_0 c E_0^2" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Electric Field Amplitude <InlineMath math="E_0" />: <span className="text-cyan-400 font-mono font-bold">{E0} V/m</span>
          </label>
          <input
            type="range"
            min="50"
            max="1000"
            step="50"
            value={E0}
            onChange={(e) => setE0(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Wavelength <InlineMath math="\lambda" />: <span className="text-purple-400 font-mono font-bold">{wavelength_nm} nm</span>
          </label>
          <input
            type="range"
            min="300"
            max="900"
            step="20"
            value={wavelength_nm}
            onChange={(e) => setWavelength_nm(parseInt(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>
      </div>

      {/* Calculated Wave Constants */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Magnetic Field B₀</span>
          <span className="text-base font-bold font-mono text-purple-400">{B0_microTesla.toFixed(3)} µT</span>
          <span className="text-[10px] text-white/50 block mt-0.5">B₀ = E₀ / c</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Wave Frequency f</span>
          <span className="text-base font-bold font-mono text-cyan-300">{(f / 1e12).toFixed(1)} THz</span>
          <span className="text-[10px] text-white/50 block mt-0.5">f = c / λ</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Wave Intensity I</span>
          <span className="text-base font-bold font-mono text-emerald-400">{intensity.toFixed(1)} W/m²</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Average Poynting flux</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Radiation Pressure</span>
          <span className="text-base font-bold font-mono text-amber-400">{(pRadAbs * 1e9).toFixed(2)} nPa</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Perfect Absorption (I/c)</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Complete Electromagnetic Spectrum Explorer
 * Explores Radio, Micro, IR, Visible, UV, X-Ray, and Gamma bands
 */
export function EMSpectrumInteractiveExplorer() {
  const [selectedBand, setSelectedBand] = useState<number>(3); // Visible light default

  const BANDS = [
    {
      name: 'Radio Waves',
      rangeWavelength: '> 0.1 m',
      rangeFreq: '< 3 × 10⁹ Hz',
      photonEnergy: '< 10⁻⁵ eV',
      production: 'Accelerated charges in conducting wires / oscillating LC circuits',
      detection: 'Receiver aerials & resonant tuned circuits',
      applications: 'AM/FM broadcasting, cellular communication, television signals',
      color: '#38BDF8'
    },
    {
      name: 'Microwaves',
      rangeWavelength: '0.1 m to 1 mm',
      rangeFreq: '3 × 10⁹ to 3 × 10¹¹ Hz',
      photonEnergy: '10⁻⁵ to 10⁻³ eV',
      production: 'Special vacuum tubes (klystrons, magnetrons, Gunn diodes)',
      detection: 'Point contact diodes & horn antennas',
      applications: 'RADAR aircraft navigation, microwave ovens (water resonance 2.45 GHz)',
      color: '#06B6D4'
    },
    {
      name: 'Infrared (Heat Waves)',
      rangeWavelength: '1 mm to 700 nm',
      rangeFreq: '3 × 10¹¹ to 4 × 10¹⁴ Hz',
      photonEnergy: '10⁻³ to 1.8 eV',
      production: 'Hot bodies and molecular vibrational transitions',
      detection: 'Thermopiles, bolometers, infrared semiconductor detectors',
      applications: 'Greenhouse heating, thermal imaging, remote controls, physical therapy',
      color: '#F59E0B'
    },
    {
      name: 'Visible Light',
      rangeWavelength: '700 nm to 400 nm (VIBGYOR)',
      rangeFreq: '4 × 10¹⁴ to 7.5 × 10¹⁴ Hz',
      photonEnergy: '1.8 eV to 3.1 eV',
      production: 'Outer valence electron transitions in incandescent/excited atoms',
      detection: 'Human retina, photographic films, photocells',
      applications: 'Human vision, optical microscopy, photography, solar cell activation',
      color: '#10B981'
    },
    {
      name: 'Ultraviolet Waves',
      rangeWavelength: '400 nm to 1 nm',
      rangeFreq: '7.5 × 10¹⁴ to 3 × 10¹⁶ Hz',
      photonEnergy: '3.1 eV to 100 eV',
      production: 'Very hot bodies (Sun), electric arcs, mercury vapor lamps',
      detection: 'Photocells, photographic plates, fluorescence',
      applications: 'Water sterilization, LASIK eye surgery, forensic detection; absorbed by ozone layer',
      color: '#8B5CF6'
    },
    {
      name: 'X-Rays',
      rangeWavelength: '1 nm to 10⁻³ nm',
      rangeFreq: '3 × 10¹⁶ to 3 × 10¹⁹ Hz',
      photonEnergy: '100 eV to 100 keV',
      production: 'High-energy electron bombardment of heavy metal target (Coolidge tube)',
      detection: 'Photographic plates, ionization chambers, Geiger counters',
      applications: 'Medical radiography for bone fractures, CT scans, airport security, crystal diffraction',
      color: '#EC4899'
    },
    {
      name: 'Gamma Rays',
      rangeWavelength: '< 10⁻³ nm',
      rangeFreq: '> 3 × 10¹⁹ Hz',
      photonEnergy: '> 100 keV',
      production: 'Radioactive nuclear de-excitation and nuclear reactions',
      detection: 'Ionization chambers, scintillation counters',
      applications: 'Cancer radiation oncology, food sterilization, nuclear research',
      color: '#EF4444'
    }
  ];

  const current = BANDS[selectedBand];

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Complete Electromagnetic Spectrum Navigator
            </h4>
            <p className="text-xs text-white/50">
              Continuous sequence from low-frequency Radio to high-energy Gamma radiation
            </p>
          </div>
        </div>
      </div>

      {/* Spectrum Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
        {BANDS.map((band, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedBand(idx)}
            className={`p-2 rounded-xl text-left border transition cursor-pointer ${
              selectedBand === idx
                ? 'bg-[#10172A] border-purple-400/80 shadow-md shadow-purple-950/40 ring-1 ring-purple-400/50'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full inline-block mr-1.5"
              style={{ backgroundColor: band.color }}
            />
            <span className="text-xs font-semibold text-white truncate block">{band.name}</span>
            <span className="text-[10px] font-mono text-white/40 block mt-0.5 truncate">
              {band.rangeWavelength}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Band Details */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: current.color }} />
            <h5 className="text-base font-bold text-white font-heading">{current.name}</h5>
          </div>
          <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            λ: {current.rangeWavelength} • f: {current.rangeFreq}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
            <span className="text-white/40 block text-[10px] font-mono uppercase">Production Mechanism</span>
            <span className="text-slate-200 mt-1 block leading-relaxed">{current.production}</span>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
            <span className="text-white/40 block text-[10px] font-mono uppercase">Detection Method</span>
            <span className="text-slate-200 mt-1 block leading-relaxed">{current.detection}</span>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
            <span className="text-white/40 block text-[10px] font-mono uppercase">Key Applications</span>
            <span className="text-emerald-300 mt-1 block leading-relaxed">{current.applications}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
