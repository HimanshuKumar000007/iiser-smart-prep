'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Atom, Waves, Sun, ShieldAlert } from 'lucide-react';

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
    return <div className={`font-mono text-pink-300 ${className}`}>{math}</div>;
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
    return <span className={`font-mono text-pink-300 ${className}`}>{math}</span>;
  }
}

/**
 * Visualizer 1: Photoelectric Effect & Einstein's Equation Engine
 * Calculates K_max = hf - phi = e*Vs, saturation photocurrent, and threshold f0
 */
export function PhotoelectricEffectSimulator() {
  const [metalKey, setMetalKey] = useState<'Cs' | 'K' | 'Na' | 'Cu' | 'Pt'>('Na');
  const [lambda_nm, setLambda_nm] = useState<number>(380); // incident wavelength nm
  const [intensity_mW, setIntensity_mW] = useState<number>(50); // light intensity
  const [potential_V, setPotential_V] = useState<number>(1.5); // collector potential

  const METALS = {
    Cs: { name: 'Cesium', phi: 2.14 },
    K: { name: 'Potassium', phi: 2.30 },
    Na: { name: 'Sodium', phi: 2.75 },
    Cu: { name: 'Copper', phi: 4.65 },
    Pt: { name: 'Platinum', phi: 5.65 }
  };

  const phi = METALS[metalKey].phi; // eV
  const hc_eV_nm = 1240; // shortcut hc in eV·nm
  const Ephoton = hc_eV_nm / lambda_nm; // eV
  const isEmission = Ephoton >= phi;
  const Kmax = isEmission ? Ephoton - phi : 0; // eV
  const Vs = isEmission ? Kmax : 0; // Volts stopping potential
  const lambda0_nm = hc_eV_nm / phi; // threshold wavelength nm

  // Photocurrent calculation
  let photocurrent_uA = 0;
  if (isEmission) {
    if (potential_V >= -Vs) {
      // Current rises from -Vs to saturation
      const factor = Math.min(1, (potential_V + Vs) / 1.5);
      photocurrent_uA = intensity_mW * 0.8 * (0.3 + 0.7 * factor);
    } else {
      photocurrent_uA = 0; // Below stopping potential
    }
  }

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Photoelectric Effect &amp; Einstein Quantum Equation Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="K_{\max} = hf - \phi_0 = e V_s, \quad V_s = \frac{h}{e}f - \frac{\phi_0}{e}" />
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setMetalKey('Na');
            setLambda_nm(380);
            setIntensity_mW(50);
            setPotential_V(1.5);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/5 transition"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Metal Target Selector */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-white/40 font-mono text-[11px] uppercase">Photosensitive Cathode:</span>
        {(Object.keys(METALS) as Array<keyof typeof METALS>).map((key) => (
          <button
            key={key}
            onClick={() => setMetalKey(key)}
            className={`px-2.5 py-1 rounded-lg border font-mono font-bold transition cursor-pointer ${
              metalKey === key
                ? 'bg-pink-500/20 text-pink-300 border-pink-500/50 shadow-sm'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            {METALS[key].name} (φ = {METALS[key].phi} eV)
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Wavelength <InlineMath math="\lambda" />: <span className="text-cyan-400 font-mono font-bold">{lambda_nm} nm</span> ({Ephoton.toFixed(2)} eV)
          </label>
          <input
            type="range"
            min="150"
            max="650"
            step="10"
            value={lambda_nm}
            onChange={(e) => setLambda_nm(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Light Intensity: <span className="text-amber-400 font-mono font-bold">{intensity_mW} mW/cm²</span>
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={intensity_mW}
            onChange={(e) => setIntensity_mW(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Collector Potential <InlineMath math="V" />: <span className="text-emerald-400 font-mono font-bold">{potential_V.toFixed(1)} V</span>
          </label>
          <input
            type="range"
            min="-5.0"
            max="5.0"
            step="0.2"
            value={potential_V}
            onChange={(e) => setPotential_V(parseFloat(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      {/* Output stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Photon Energy E</span>
          <span className="text-base font-bold font-mono text-cyan-300">{Ephoton.toFixed(2)} eV</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            Work function φ = {phi} eV
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Max Kinetic Energy K_max</span>
          <span
            className={`text-base font-bold font-mono ${
              isEmission ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {isEmission ? `${Kmax.toFixed(2)} eV` : '0 eV (No Emission)'}
          </span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {isEmission ? `Stopping Vs = ${Vs.toFixed(2)} V` : 'Below threshold'}
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Threshold λ₀</span>
          <span className="text-base font-bold font-mono text-amber-400">{lambda0_nm.toFixed(0)} nm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">λ must be &lt; λ₀ for emission</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Photocurrent</span>
          <span className="text-base font-bold font-mono text-purple-400">
            {photocurrent_uA.toFixed(1)} µA
          </span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {potential_V <= -Vs ? 'Cutoff by Stopping V_s' : 'Active photocurrent'}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Classical Wave Theory vs Einstein Quantum Theory
 * Resolves the 3 crucial contradictions of photoemission
 */
export function ClassicalWaveFailureComparisonVisualizer() {
  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Classical Wave Theory Breakdown vs. Einstein Photon Reality
            </h4>
            <p className="text-xs text-white/50">
              Why Maxwell’s classical continuous wave theory failed to explain photoelectric observations
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
          <span className="text-rose-400 font-bold block text-[11px] font-mono uppercase">
            1. The Time Lag Paradox
          </span>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 text-[11px] leading-relaxed">
            <strong>Classical Prediction:</strong> Continuous wave spreading across atomic cross-section predicts electrons need <span className="font-bold">hours to days</span> (<InlineMath math="\tau \sim 10^3\text{ s}" />) to accumulate work function φ.
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-[11px] leading-relaxed">
            <strong>Quantum Reality:</strong> Photoemission is instantaneous (<InlineMath math="\tau < 10^{-9}\text{ s}" />) because a localized photon delivers its entire quantum of energy <InlineMath math="E = hf" /> in a single collision!
          </div>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
          <span className="text-amber-400 font-bold block text-[11px] font-mono uppercase">
            2. Threshold Frequency Contradiction
          </span>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 text-[11px] leading-relaxed">
            <strong>Classical Prediction:</strong> Light of ANY frequency should eject electrons if intensity (amplitude) is sufficiently high and exposure prolonged.
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-[11px] leading-relaxed">
            <strong>Quantum Reality:</strong> No emission occurs below threshold <InlineMath math="f_0 = \phi/h" />, even with blinding intensity, because individual photons lack the minimum energy packet needed to overcome φ.
          </div>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
          <span className="text-cyan-400 font-bold block text-[11px] font-mono uppercase">
            3. Kinetic Energy vs. Intensity
          </span>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 text-[11px] leading-relaxed">
            <strong>Classical Prediction:</strong> Higher wave intensity delivers greater oscillating electric field force <InlineMath math="eE" />, so <InlineMath math="K_{\max}" /> should increase with intensity.
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-[11px] leading-relaxed">
            <strong>Quantum Reality:</strong> Intensity merely increases the number of photons per second (saturation current), while individual photon energy and hence <InlineMath math="K_{\max} = hf - \phi" /> depends strictly on frequency!
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: de Broglie Matter Wave Engine
 * Calculates lambda = h/p = h/sqrt(2mE) = 1.227/sqrt(V) nm for electron
 */
export function DeBroglieMatterWaveVisualizer() {
  const [particle, setParticle] = useState<'ELECTRON' | 'PROTON' | 'ALPHA' | 'NEUTRON'>('ELECTRON');
  const [V_volts, setV_volts] = useState<number>(54); // 54 V Davisson-Germer peak!

  // Constants
  // Electron: lambda = 1.227 / sqrt(V) nm
  // Proton: m_p = 1836 m_e, q = e -> lambda = 0.0286 / sqrt(V) nm
  // Alpha: m_a = 4 * 1836 m_e, q = 2e -> lambda = 0.0101 / sqrt(V) nm
  const formulaConstants = {
    ELECTRON: { name: 'Electron', factor: 1.227, charge: 'e', mass: '9.11 × 10⁻³¹ kg' },
    PROTON: { name: 'Proton', factor: 0.0286, charge: 'e', mass: '1.67 × 10⁻²⁷ kg' },
    ALPHA: { name: 'Alpha Particle', factor: 0.0101, charge: '2e', mass: '6.64 × 10⁻²⁷ kg' },
    NEUTRON: { name: 'Thermal Neutron', factor: 0.286, charge: '0', mass: '1.67 × 10⁻²⁷ kg' }
  };

  const curr = formulaConstants[particle];
  const lambda_nm = curr.factor / Math.sqrt(V_volts);
  const lambda_angstrom = lambda_nm * 10;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Atom className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              de Broglie Matter Wave &amp; Electron Diffraction Calculator
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\lambda = \frac{h}{p} = \frac{h}{\sqrt{2m q V}}, \quad \lambda_e = \frac{1.227}{\sqrt{V}}\text{ nm} = \frac{12.27}{\sqrt{V}}\text{ Å}" />
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(['ELECTRON', 'PROTON', 'ALPHA', 'NEUTRON'] as const).map((p) => (
          <button
            key={p}
            onClick={() => setParticle(p)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
              particle === p
                ? 'bg-pink-500/20 text-pink-300 border-pink-500/50 shadow-sm'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            {formulaConstants[p].name}
          </button>
        ))}
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-xs">
        <div className="flex items-center justify-between mb-1">
          <label className="text-white/60 font-medium">
            Accelerating Potential (<InlineMath math="V" />):
          </label>
          <span className="text-cyan-400 font-mono font-bold">{V_volts} V</span>
        </div>
        <input
          type="range"
          min="10"
          max="200"
          step="2"
          value={V_volts}
          onChange={(e) => setV_volts(parseInt(e.target.value))}
          className="w-full accent-cyan-400"
        />
      </div>

      {/* Output stats */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">de Broglie Wavelength</span>
          <span className="text-lg font-bold font-mono text-pink-400">
            {lambda_nm.toFixed(3)} nm <span className="text-xs text-white/60">({lambda_angstrom.toFixed(2)} Å)</span>
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Mass &amp; Charge</span>
          <span className="text-xs font-mono text-white/80">{curr.mass} ({curr.charge})</span>
        </div>

        <div className="p-2.5 rounded-lg bg-pink-500/10 border border-pink-500/20 text-xs font-mono text-pink-200 max-w-xs">
          <span className="font-bold text-pink-300 block">Davisson-Germer 54V Benchmark:</span>
          At 54 V, an electron has <InlineMath math="\lambda = 1.67\text{ Å}" />, matching the atomic spacing of Nickel crystal planes, proving electron wave diffraction!
        </div>
      </div>
    </div>
  );
}
