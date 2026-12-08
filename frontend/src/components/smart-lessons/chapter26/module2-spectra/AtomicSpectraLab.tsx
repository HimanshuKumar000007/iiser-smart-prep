import React, { useState } from 'react';
import { InlineMath } from '../MathView';

type SpectrumMode = 'emission' | 'absorption' | 'continuous';
type GasElement = 'H' | 'He' | 'Na' | 'Hg';

interface SpectralLine {
  wavelength: number; // in nm
  label: string;
  color: string;
  transition?: string;
  intensity: number;
}

const ELEMENT_DATA: Record<GasElement, { name: string; symbol: string; lines: SpectralLine[] }> = {
  H: {
    name: 'Hydrogen',
    symbol: 'H',
    lines: [
      { wavelength: 410.2, label: 'H-delta', color: '#7c3aed', transition: 'n=6 → 2', intensity: 0.7 },
      { wavelength: 434.0, label: 'H-gamma', color: '#4f46e5', transition: 'n=5 → 2', intensity: 0.8 },
      { wavelength: 486.1, label: 'H-beta', color: '#06b6d4', transition: 'n=4 → 2', intensity: 0.95 },
      { wavelength: 656.3, label: 'H-alpha', color: '#ef4444', transition: 'n=3 → 2', intensity: 1.0 },
    ]
  },
  He: {
    name: 'Helium',
    symbol: 'He',
    lines: [
      { wavelength: 447.1, label: 'He-blue', color: '#3b82f6', transition: '4d → 2p', intensity: 0.85 },
      { wavelength: 492.2, label: 'He-cyan', color: '#0ea5e9', transition: '4d → 2p', intensity: 0.7 },
      { wavelength: 501.6, label: 'He-green', color: '#10b981', transition: '3p → 2s', intensity: 0.9 },
      { wavelength: 587.6, label: 'He-D3 (yellow)', color: '#eab308', transition: '3d → 2p', intensity: 1.0 },
      { wavelength: 667.8, label: 'He-red', color: '#f43f5e', transition: '3d → 2p', intensity: 0.8 },
    ]
  },
  Na: {
    name: 'Sodium',
    symbol: 'Na',
    lines: [
      { wavelength: 589.0, label: 'Na-D2', color: '#facc15', transition: '3p3/2 → 3s', intensity: 1.0 },
      { wavelength: 589.6, label: 'Na-D1', color: '#eab308', transition: '3p1/2 → 3s', intensity: 0.95 },
    ]
  },
  Hg: {
    name: 'Mercury',
    symbol: 'Hg',
    lines: [
      { wavelength: 404.7, label: 'Hg-violet', color: '#8b5cf6', transition: '7s → 6p', intensity: 0.75 },
      { wavelength: 435.8, label: 'Hg-blue', color: '#3b82f6', transition: '7s → 6p', intensity: 0.95 },
      { wavelength: 546.1, label: 'Hg-green', color: '#22c55e', transition: '7s → 6p', intensity: 1.0 },
      { wavelength: 577.0, label: 'Hg-yellow1', color: '#f59e0b', transition: '6d → 6p', intensity: 0.85 },
      { wavelength: 579.1, label: 'Hg-yellow2', color: '#eab308', transition: '6d → 6p', intensity: 0.85 },
    ]
  }
};

export const AtomicSpectraLab: React.FC = () => {
  const [mode, setMode] = useState<SpectrumMode>('emission');
  const [element, setElement] = useState<GasElement>('H');
  const [selectedLineIndex, setSelectedLineIndex] = useState<number>(3); // Default H-alpha
  const [temperature, setTemperature] = useState<number>(5500); // K for continuous blackbody
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const currentElement = ELEMENT_DATA[element];
  const activeLine = currentElement.lines[selectedLineIndex] || currentElement.lines[0];

  // Physical calculations for active line
  const hc = 1240.0; // eV * nm
  const c = 2.99792458e8; // m/s

  const energyEV = activeLine ? hc / activeLine.wavelength : 0;
  const energyJoules = energyEV * 1.602176634e-19;
  const frequencyHz = activeLine ? (c / (activeLine.wavelength * 1e-9)) : 0;
  const frequencyTHz = frequencyHz / 1e12;

  // Wavelength map to horizontal percentage (380 nm = 0%, 750 nm = 100%)
  const getXPercent = (nm: number) => {
    const min = 380;
    const max = 750;
    const clamped = Math.max(min, Math.min(max, nm));
    return ((clamped - min) / (max - min)) * 100;
  };

  const handleReset = () => {
    setMode('emission');
    setElement('H');
    setSelectedLineIndex(3);
    setTemperature(5500);
    setIsPlaying(true);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Simulation 26.02
            </span>
            <span className="text-xs text-slate-400 font-mono">Quantum Optical Spectrometer</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Emission, Absorption &amp; Continuous Spectra Explorer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Observe discrete quantum transitions vs blackbody radiation and analyze atomic fingerprint lines.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isPlaying
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
          >
            {isPlaying ? 'Pause Waves' : 'Resume Waves'}
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            Reset Lab
          </button>
        </div>
      </div>

      {/* Control Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Mode Selector */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            1. Spectroscopic Mode
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['emission', 'absorption', 'continuous'] as SpectrumMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`py-2 px-1 text-xs font-semibold rounded-lg capitalize border transition-all text-center ${
                  mode === m
                    ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                    : 'bg-slate-900/60 text-slate-400 border-slate-700/80 hover:bg-slate-700/50 hover:text-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
            {mode === 'emission' && 'Bright lines on dark background emitted as excited atoms jump down.'}
            {mode === 'absorption' && 'Dark lines on rainbow background absorbed as cool gas intercepts white light.'}
            {mode === 'continuous' && 'Unbroken thermal spectrum produced by dense incandescent solids/stars.'}
          </p>
        </div>

        {/* Gas Element Selector (disabled if continuous) */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            2. Gas Source Element
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {(Object.keys(ELEMENT_DATA) as GasElement[]).map((el) => (
              <button
                key={el}
                disabled={mode === 'continuous'}
                onClick={() => {
                  setElement(el);
                  setSelectedLineIndex(0);
                }}
                className={`py-2 px-1 text-xs font-bold rounded-lg border transition-all ${
                  mode === 'continuous'
                    ? 'opacity-40 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-600'
                    : element === el
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-900/60 text-slate-400 border-slate-700/80 hover:bg-slate-700/50 hover:text-slate-200'
                }`}
              >
                {el}
              </button>
            ))}
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            Current Gas: <span className="text-emerald-300 font-semibold">{currentElement.name}</span> ({currentElement.lines.length} key visible lines)
          </div>
        </div>

        {/* Line or Temperature Control */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          {mode === 'continuous' ? (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Blackbody Temp (T)
                </label>
                <span className="text-xs font-mono font-bold text-amber-400">{temperature} K</span>
              </div>
              <input
                type="range"
                min="2500"
                max="10000"
                step="250"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>2,500 K (Bulb)</span>
                <span>5,778 K (Sun)</span>
                <span>10,000 K (Vega)</span>
              </div>
            </div>
          ) : (
            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                3. Inspect Spectral Transition
              </label>
              <select
                value={selectedLineIndex}
                onChange={(e) => setSelectedLineIndex(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-medium focus:ring-1 focus:ring-sky-500 outline-none"
              >
                {currentElement.lines.map((l, idx) => (
                  <option key={l.label} value={idx}>
                    {l.label} ({l.wavelength} nm) — {l.transition || 'Atomic'}
                  </option>
                ))}
              </select>
              <div className="mt-2 text-[11px] text-slate-400">
                Transition: <span className="text-sky-300 font-semibold">{activeLine?.transition || 'N/A'}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Spectrometer Visualizer Canvas / Band */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-6 mb-6">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="font-semibold text-slate-300">Optical Focal Plane (Diffraction View)</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
            <span>UV &lt; 380 nm</span>
            <span className="text-slate-200">Visible Range: 380 nm – 750 nm</span>
            <span>IR &gt; 750 nm</span>
          </div>
        </div>

        {/* Synthetic Spectrum Bar */}
        <div className="relative w-full h-16 sm:h-20 rounded-lg overflow-hidden border border-slate-700 shadow-inner">
          {/* Continuous Rainbow Background */}
          {mode === 'continuous' ? (
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(to right, #4c1d95, #3b82f6, #06b6d4, #10b981, #eab308, #f97316, #ef4444)'
              }}
            />
          ) : mode === 'absorption' ? (
            <div className="relative w-full h-full">
              {/* Full Rainbow background */}
              <div
                className="w-full h-full"
                style={{
                  background: 'linear-gradient(to right, #4c1d95, #3b82f6, #06b6d4, #10b981, #eab308, #f97316, #ef4444)'
                }}
              />
              {/* Dark absorption slits */}
              {currentElement.lines.map((l, idx) => {
                const x = getXPercent(l.wavelength);
                const isSel = idx === selectedLineIndex;
                return (
                  <div
                    key={l.label}
                    onClick={() => setSelectedLineIndex(idx)}
                    className="absolute top-0 bottom-0 cursor-pointer group"
                    style={{ left: `${x}%`, width: isSel ? '4px' : '2.5px', transform: 'translateX(-50%)' }}
                  >
                    <div className="w-full h-full bg-slate-950 shadow-[0_0_8px_rgba(0,0,0,0.9)]" />
                    {isSel && (
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full ring-2 ring-sky-400 animate-bounce" />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Emission Mode: Dark Background with Bright Lines */
            <div className="relative w-full h-full bg-slate-950">
              {/* Diffuse dark grid */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)',
                  backgroundSize: '12px 12px'
                }}
              />
              {/* Bright Emission Lines */}
              {currentElement.lines.map((l, idx) => {
                const x = getXPercent(l.wavelength);
                const isSel = idx === selectedLineIndex;
                return (
                  <div
                    key={l.label}
                    onClick={() => setSelectedLineIndex(idx)}
                    className="absolute top-0 bottom-0 cursor-pointer group"
                    style={{ left: `${x}%`, width: isSel ? '5px' : '3px', transform: 'translateX(-50%)' }}
                  >
                    <div
                      className="w-full h-full transition-all duration-300"
                      style={{
                        backgroundColor: l.color,
                        boxShadow: isSel
                          ? `0 0 16px ${l.color}, 0 0 30px ${l.color}`
                          : `0 0 8px ${l.color}`
                      }}
                    />
                    {isSel && (
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full ring-2 ring-emerald-400 animate-bounce" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Wavelength Scale Ruler */}
        <div className="relative w-full mt-2 h-6 text-[10px] font-mono text-slate-500 select-none">
          {[400, 450, 500, 550, 600, 650, 700].map((wl) => {
            const x = getXPercent(wl);
            return (
              <div
                key={wl}
                className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                style={{ left: `${x}%` }}
              >
                <div className="w-[1px] h-2 bg-slate-700" />
                <span className="mt-0.5">{wl} nm</span>
              </div>
            );
          })}
        </div>

        {/* Selected Line Marker Info */}
        {mode !== 'continuous' && activeLine && (
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-3.5 h-3.5 rounded-full border border-white/20"
                style={{ backgroundColor: activeLine.color, boxShadow: `0 0 8px ${activeLine.color}` }}
              />
              <span className="font-bold text-white">{activeLine.label}</span>
              <span className="text-slate-400">({activeLine.wavelength.toFixed(1)} nm / {(activeLine.wavelength * 10).toFixed(0)} Å)</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span>Transition: <strong className="text-sky-400">{activeLine.transition || 'Atomic Orbital'}</strong></span>
              <span>Mode: <strong className="text-emerald-400 uppercase">{mode}</strong></span>
            </div>
          </div>
        )}
      </div>

      {/* Physics Quantitative Telemetry Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Photon Energy (\Delta E)</div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
            {mode === 'continuous' ? '~ 2.48 eV (peak)' : `${energyEV.toFixed(3)} eV`}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {mode === 'continuous' ? 'Wien Peak' : `${energyJoules.toExponential(3)} J`}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Oscillation Frequency (f)</div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-1">
            {mode === 'continuous' ? '600 THz' : `${frequencyTHz.toFixed(1)} THz`}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {mode === 'continuous' ? 'Optical broadband' : `${frequencyHz.toExponential(3)} Hz`}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Wavelength (\lambda)</div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-1">
            {mode === 'continuous' ? `${(2.898e6 / temperature).toFixed(0)} nm` : `${activeLine.wavelength.toFixed(1)} nm`}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {mode === 'continuous' ? 'Wien Displacement Law' : `${(activeLine.wavelength * 10).toFixed(0)} Å`}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Spectral Domain</div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-1">
            Visible Light
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            Diffraction Grade 1st Order
          </div>
        </div>
      </div>

      {/* Physics Concept Note */}
      <div className="mt-4 p-3 bg-slate-800/30 border border-slate-800 rounded-xl text-xs text-slate-400 leading-relaxed">
        <strong className="text-slate-200">Bohr Transition Criterion:</strong> In emission, an excited atom releases a photon where <InlineMath math="\Delta E = E_i - E_f = hf = \frac{hc}{\lambda}" />. In absorption, cool gas absorbs precisely those identical quantum frequencies, creating black Fraunhofer lines. Because every chemical element possesses unique bound-state energy levels, atomic line spectra serve as unambiguous <span className="text-emerald-400 font-semibold">chemical fingerprints</span> across the universe.
      </div>
    </div>
  );
};
