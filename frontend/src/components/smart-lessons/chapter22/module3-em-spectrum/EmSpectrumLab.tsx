import React, { useState, useMemo } from 'react';
import { Sliders, RotateCcw, Activity, Sparkles, Zap, Radio, Sun, Eye, ShieldAlert } from 'lucide-react';
import { InlineMath } from '../MathView';

interface SpectralBand {
  id: string;
  name: string;
  minLogFreq: number; // log10(Hz)
  maxLogFreq: number;
  color: string;
  borderColor: string;
  bgGradient: string;
  typicalSource: string;
  applications: string;
  iiserConcept: string;
}

const SPECTRAL_BANDS: SpectralBand[] = [
  {
    id: 'radio',
    name: 'Radio Waves',
    minLogFreq: 4, // 10 kHz
    maxLogFreq: 9, // 1 GHz
    color: '#ef4444',
    borderColor: '#b91c1c',
    bgGradient: 'from-red-950/40 to-slate-900',
    typicalSource: 'Rapid acceleration and oscillation of electrons in metal transmitting antennas.',
    applications: 'AM/FM radio broadcasting, cellular telecommunications, maritime navigation, radio astronomy.',
    iiserConcept: 'Longest wavelengths (> 0.1 m); diffraction around hills and curvature of Earth.'
  },
  {
    id: 'microwave',
    name: 'Microwaves',
    minLogFreq: 9, // 1 GHz
    maxLogFreq: 11.5, // 300 GHz
    color: '#f97316',
    borderColor: '#c2410c',
    bgGradient: 'from-orange-950/40 to-slate-900',
    typicalSource: 'Specialized vacuum electronic tubes: klystrons, magnetrons, and Gunn diodes.',
    applications: 'Radar speed guns, satellite communications, Wi-Fi / 5G networks, microwave oven heating.',
    iiserConcept: 'Resonantly excites rotational transitions of polar water molecules (~2.45 GHz).'
  },
  {
    id: 'infrared',
    name: 'Infrared (IR)',
    minLogFreq: 11.5, // 300 GHz
    maxLogFreq: 14.5, // 400 THz
    color: '#eab308',
    borderColor: '#a16207',
    bgGradient: 'from-amber-950/40 to-slate-900',
    typicalSource: 'Thermal vibration and rotation of atoms/molecules in warm bodies (blackbody radiation).',
    applications: 'Thermal imaging night-vision, remote controls, greenhouse warming, physical therapy.',
    iiserConcept: 'Excites molecular vibrational modes; readily absorbed by water, glass, and CO₂.'
  },
  {
    id: 'visible',
    name: 'Visible Light',
    minLogFreq: 14.5, // 400 THz (~750 nm)
    maxLogFreq: 14.88, // 750 THz (~400 nm)
    color: '#10b981',
    borderColor: '#047857',
    bgGradient: 'from-emerald-950/40 to-slate-900',
    typicalSource: 'Electronic valence transitions in atoms, incandescent hot filaments, flames, and LEDs.',
    applications: 'Human visual perception, optical microscopy, photography, plant photosynthesis.',
    iiserConcept: 'Narrow window (400–700 nm) to which retinal photoreceptor opsin pigments respond.'
  },
  {
    id: 'ultraviolet',
    name: 'Ultraviolet (UV)',
    minLogFreq: 14.88, // 750 THz
    maxLogFreq: 16.5, // 3 × 10¹⁶ Hz
    color: '#8b5cf6',
    borderColor: '#6d28d9',
    bgGradient: 'from-purple-950/40 to-slate-900',
    typicalSource: 'Inner electronic transitions in high-energy gas discharges, electric arcs, and the Sun.',
    applications: 'Water sterilization, germicidal sanitation, fluorescent minerals, forensics, Vitamin D synthesis.',
    iiserConcept: 'High enough photon energy to trigger photochemical reactions and break DNA bonds.'
  },
  {
    id: 'xray',
    name: 'X-Rays',
    minLogFreq: 16.5, // 3 × 10¹⁶ Hz
    maxLogFreq: 19.5, // 3 × 10¹⁹ Hz
    color: '#38bdf8',
    borderColor: '#0284c7',
    bgGradient: 'from-sky-950/40 to-slate-900',
    typicalSource: 'Rapid deceleration of energetic electrons striking metal targets (Bremsstrahlung) and inner shell K-transitions.',
    applications: 'Diagnostic medical radiography, airport baggage scanners, X-ray crystallography, material inspection.',
    iiserConcept: 'Ionizing radiation; penetrates soft tissue but strongly absorbed by dense calcium bones.'
  },
  {
    id: 'gamma',
    name: 'Gamma Rays',
    minLogFreq: 19.5, // 3 × 10¹⁹ Hz
    maxLogFreq: 22.5, // > 10²² Hz
    color: '#ec4899',
    borderColor: '#be185d',
    bgGradient: 'from-pink-950/40 to-slate-900',
    typicalSource: 'Nuclear decay transitions (e.g. Cobalt-60), matter-antimatter annihilation, cosmic ray collisions.',
    applications: 'Cancer radiotherapy, food irradiation, astrophysics (gamma-ray bursts), nuclear physics research.',
    iiserConcept: 'Extremely penetrating, high-energy ionizing photons originating from nuclear de-excitation.'
  }
];

export const EmSpectrumLab: React.FC = () => {
  // Input parameter: log10 of frequency in Hz (ranging from 10^5 to 10^21)
  const [logFreq, setLogFreq] = useState<number>(14.7); // 5 × 10^14 Hz (green visible light)

  const c = 2.99792458e8; // m/s
  const h = 6.62607015e-34; // J*s
  const evJoule = 1.602176634e-19; // J/eV

  // Calculate live quantities
  const metrics = useMemo(() => {
    const f = Math.pow(10, logFreq); // Hz
    const lambda = c / f; // meters
    const energyJ = h * f; // Joules
    const energyEv = energyJ / evJoule; // eV

    // Identify active spectral band
    let currentBand = SPECTRAL_BANDS.find(
      (b) => logFreq >= b.minLogFreq && logFreq < b.maxLogFreq
    );
    if (!currentBand) {
      if (logFreq < SPECTRAL_BANDS[0].minLogFreq) currentBand = SPECTRAL_BANDS[0];
      else currentBand = SPECTRAL_BANDS[SPECTRAL_BANDS.length - 1];
    }

    // Format wavelength
    let lambdaStr = '';
    if (lambda >= 1e3) lambdaStr = `${(lambda / 1e3).toFixed(2)} km`;
    else if (lambda >= 1) lambdaStr = `${lambda.toFixed(2)} m`;
    else if (lambda >= 1e-2) lambdaStr = `${(lambda * 1e2).toFixed(2)} cm`;
    else if (lambda >= 1e-3) lambdaStr = `${(lambda * 1e3).toFixed(2)} mm`;
    else if (lambda >= 1e-6) lambdaStr = `${(lambda * 1e6).toFixed(2)} μm`;
    else if (lambda >= 1e-9) lambdaStr = `${(lambda * 1e9).toFixed(1)} nm`;
    else if (lambda >= 1e-12) lambdaStr = `${(lambda * 1e12).toFixed(2)} pm`;
    else lambdaStr = `${(lambda * 1e15).toFixed(2)} fm`;

    // Format frequency
    let freqStr = '';
    if (f >= 1e18) freqStr = `${(f / 1e18).toFixed(2)} EHz`;
    else if (f >= 1e15) freqStr = `${(f / 1e15).toFixed(2)} PHz`;
    else if (f >= 1e12) freqStr = `${(f / 1e12).toFixed(2)} THz`;
    else if (f >= 1e9) freqStr = `${(f / 1e9).toFixed(2)} GHz`;
    else if (f >= 1e6) freqStr = `${(f / 1e6).toFixed(2)} MHz`;
    else if (f >= 1e3) freqStr = `${(f / 1e3).toFixed(2)} kHz`;
    else freqStr = `${f.toFixed(1)} Hz`;

    // Format energy
    let energyStr = '';
    if (energyEv >= 1e6) energyStr = `${(energyEv / 1e6).toFixed(2)} MeV`;
    else if (energyEv >= 1e3) energyStr = `${(energyEv / 1e3).toFixed(2)} keV`;
    else if (energyEv >= 1) energyStr = `${energyEv.toFixed(2)} eV`;
    else if (energyEv >= 1e-3) energyStr = `${(energyEv * 1e3).toFixed(2)} meV`;
    else energyStr = `${(energyEv * 1e6).toFixed(2)} μeV`;

    return {
      f,
      lambda,
      energyJ,
      energyEv,
      currentBand,
      lambdaStr,
      freqStr,
      energyStr
    };
  }, [logFreq, c, h, evJoule]);

  return (
    <div className="bg-[#0b1021] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
              Virtual Physics Laboratory
            </span>
            <span className="text-xs text-slate-400">Simulation 22.03</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Interactive Electromagnetic Spectrum Explorer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Navigate across 18 orders of magnitude from radio waves to gamma rays, calculate live photon energies <InlineMath math="E = hf = hc/\lambda" />, and inspect generation mechanisms.
          </p>
        </div>

        <button
          onClick={() => setLogFreq(14.7)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Visible
        </button>
      </div>

      {/* Spectral Band Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {SPECTRAL_BANDS.map((b) => {
          const isSelected = metrics.currentBand.id === b.id;
          return (
            <button
              key={b.id}
              onClick={() => setLogFreq((b.minLogFreq + b.maxLogFreq) / 2)}
              className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 border-amber-400 shadow-md scale-102'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.color }} />
                <span className="text-[11px] font-bold text-white truncate">{b.name}</span>
              </div>
              <span className="text-[9.5px] font-mono text-slate-400">
                10^{Math.round(b.minLogFreq)}–10^{Math.round(b.maxLogFreq)} Hz
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Continuous Logarithmic Spectrum Bar */}
      <div className="space-y-3 bg-slate-900/90 rounded-2xl p-5 border border-slate-800">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-semibold">Continuous Logarithmic Spectrum Slider</span>
          <span className="font-mono text-amber-300 font-bold">
            Frequency: <InlineMath math={`10^{${logFreq.toFixed(2)}}\\text{ Hz}`} /> ({metrics.freqStr})
          </span>
        </div>

        {/* Spectrum Rainbow Color Bar */}
        <div className="relative w-full h-8 rounded-xl overflow-hidden shadow-inner border border-slate-700">
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(to right, #ef4444 0%, #f97316 25%, #eab308 40%, #10b981 55%, #8b5cf6 68%, #38bdf8 82%, #ec4899 100%)'
            }}
          />
          {/* Active Position Indicator Pin */}
          <div
            className="absolute top-0 bottom-0 w-1.5 bg-white shadow-xl pointer-events-none transform -translate-x-1/2"
            style={{ left: `${((logFreq - 4) / (22.5 - 4)) * 100}%` }}
          >
            <div className="w-3 h-3 bg-white rounded-full -ml-[3px] -mt-1 shadow-md border-2 border-slate-950" />
          </div>
        </div>

        <input
          type="range"
          min="4"
          max="22.5"
          step="0.05"
          value={logFreq}
          onChange={(e) => setLogFreq(Number(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
        />

        {/* Scale Labels */}
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>10⁴ Hz (Radio)</span>
          <span>10¹⁰ Hz (Microwave)</span>
          <span>10¹⁴ Hz (IR)</span>
          <span>10¹⁵ Hz (Visible)</span>
          <span>10¹⁶ Hz (UV)</span>
          <span>10¹⁸ Hz (X-ray)</span>
          <span>10²² Hz (Gamma)</span>
        </div>
      </div>

      {/* Preset Real-World Examples */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 font-semibold mr-1">Presets:</span>
        <button
          onClick={() => setLogFreq(8.0)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          FM Radio (100 MHz)
        </button>
        <button
          onClick={() => setLogFreq(9.39)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Microwave Oven (2.45 GHz)
        </button>
        <button
          onClick={() => setLogFreq(13.48)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Human Body Heat (10 μm IR)
        </button>
        <button
          onClick={() => setLogFreq(14.74)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Green Light (550 nm)
        </button>
        <button
          onClick={() => setLogFreq(15.08)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Germicidal UV (254 nm)
        </button>
        <button
          onClick={() => setLogFreq(18.0)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Chest X-Ray (0.3 nm)
        </button>
        <button
          onClick={() => setLogFreq(20.48)}
          className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 cursor-pointer"
        >
          Cobalt-60 Gamma (1.25 MeV)
        </button>
      </div>

      {/* Active Region Inspector Card */}
      <div
        className={`bg-gradient-to-r ${metrics.currentBand.bgGradient} rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2.5">
            <span
              className="w-3.5 h-3.5 rounded-full shadow-lg"
              style={{ backgroundColor: metrics.currentBand.color }}
            />
            <h4 className="text-lg font-bold text-white">{metrics.currentBand.name}</h4>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-slate-300">
              Wavelength: <strong className="text-white">{metrics.lambdaStr}</strong>
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">
              Photon Energy: <strong className="text-amber-400">{metrics.energyStr}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-amber-400 font-bold uppercase tracking-wide block">
              Physical Generation Source
            </span>
            <p className="text-slate-300 leading-relaxed">{metrics.currentBand.typicalSource}</p>
          </div>

          <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-cyan-400 font-bold uppercase tracking-wide block">
              Major Real-World Applications
            </span>
            <p className="text-slate-300 leading-relaxed">{metrics.currentBand.applications}</p>
          </div>

          <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-emerald-400 font-bold uppercase tracking-wide block">
              IISER IAT Conceptual Highlight
            </span>
            <p className="text-slate-300 leading-relaxed">{metrics.currentBand.iiserConcept}</p>
          </div>
        </div>
      </div>

      {/* Quantitative Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Frequency (<InlineMath math="f" />)</span>
          <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
            {metrics.freqStr}
          </div>
          <span className="text-[10px] text-slate-500"><InlineMath math="c = f\lambda" /></span>
        </div>

        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Wavelength (<InlineMath math="\lambda" />)</span>
          <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">
            {metrics.lambdaStr}
          </div>
          <span className="text-[10px] text-slate-500"><InlineMath math="\lambda = c/f" /></span>
        </div>

        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Photon Energy (eV)</span>
          <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
            {metrics.energyStr}
          </div>
          <span className="text-[10px] text-slate-500"><InlineMath math="E = hf" /></span>
        </div>

        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Photon Energy (Joules)</span>
          <div className="text-base font-mono font-bold text-purple-300 mt-0.5">
            {metrics.energyJ.toExponential(2)} J
          </div>
          <span className="text-[10px] text-slate-500"><InlineMath math="h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}" /></span>
        </div>
      </div>
    </div>
  );
};
