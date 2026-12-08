import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Activity,
  Zap,
  TrendingUp,
  Sliders,
  Radio,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  CircleDot,
  Cpu,
  Gauge,
  RefreshCw,
  Scale,
  SunMedium,
  BarChart3,
  Flame,
  Binary,
  Compass,
  Eye,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type EMWaveSimMode =
  | 'sim_a_charging_capacitor'    // Sim A: Charging Capacitor & Conduction vs Displacement Current
  | 'sim_b_surface_paradox'        // Sim B: Ampère–Maxwell Surface Paradox (Flat vs Bulging)
  | 'sim_c_id_calculator'          // Sim C: Displacement Current Calculator (Id = eps0 dPhi/dt)
  | 'sim_d_b_field_radial'         // Sim D: Magnetic Field between Capacitor Plates (B vs r)
  | 'sim_e_3d_transverse_wave'     // Sim E: 3D Transverse Electromagnetic Wave (E perp B perp k)
  | 'sim_f_eb_waveforms'           // Sim F: Synchronized E and B Waveforms (In-phase)
  | 'sim_g_wavelength_frequency'   // Sim G: Wavelength and Frequency Explorer (c = f*lambda)
  | 'sim_h_field_amplitudes'       // Sim H: Field Amplitudes Explorer (E0 = c*B0)
  | 'sim_i_energy_intensity'       // Sim I: Wave Energy & Intensity (u_E = u_B, I_avg)
  | 'sim_j_radiation_pressure'     // Sim J: Radiation Pressure Explorer (Absorber vs Reflector)
  | 'sim_k_log_spectrum'           // Sim K: Logarithmic Electromagnetic Spectrum (All 7 Bands)
  | 'sim_l_visible_zoom'           // Sim L: Visible Spectrum Zoom (ROYGBIV 400-700 nm)
  | 'sim_m_wavelength_to_freq'     // Sim M: Wavelength-to-Frequency Converter
  | 'sim_n_freq_to_wavelength'     // Sim N: Frequency-to-Wavelength Converter
  | 'sim_o_spectrum_compare';      // Sim O: Two-Band Spectrum Comparison Tool

interface InteractiveEMWaveVisualizerProps {
  initialMode?: EMWaveSimMode;
  onModeChange?: (mode: EMWaveSimMode) => void;
  className?: string;
}

interface SimMenuItem {
  id: EMWaveSimMode;
  letter: string;
  title: string;
  category: string;
  badge?: string;
}

const SIM_MENU: SimMenuItem[] = [
  { id: 'sim_a_charging_capacitor', letter: 'A', title: 'Charging Capacitor Current', category: 'Displacement Current', badge: 'Core' },
  { id: 'sim_b_surface_paradox', letter: 'B', title: 'Surface Paradox Resolution', category: 'Displacement Current' },
  { id: 'sim_c_id_calculator', letter: 'C', title: 'Displacement Current Calc', category: 'Displacement Current' },
  { id: 'sim_d_b_field_radial', letter: 'D', title: 'Gap Magnetic Field B(r)', category: 'Displacement Current', badge: 'High Yield' },
  { id: 'sim_e_3d_transverse_wave', letter: 'E', title: '3D Transverse Wave Triad', category: 'EM Waves', badge: 'Core' },
  { id: 'sim_f_eb_waveforms', letter: 'F', title: 'Synchronized E-B Waves', category: 'EM Waves' },
  { id: 'sim_g_wavelength_frequency', letter: 'G', title: 'Wavelength & Frequency', category: 'EM Waves' },
  { id: 'sim_h_field_amplitudes', letter: 'H', title: 'E₀/B₀ = c Amplitude Ratio', category: 'EM Waves' },
  { id: 'sim_i_energy_intensity', letter: 'I', title: 'Energy Density & Intensity', category: 'EM Waves', badge: 'High Yield' },
  { id: 'sim_j_radiation_pressure', letter: 'J', title: 'Radiation Pressure & Force', category: 'EM Waves' },
  { id: 'sim_k_log_spectrum', letter: 'K', title: 'EM Spectrum (7 Bands)', category: 'Spectrum', badge: 'Core' },
  { id: 'sim_l_visible_zoom', letter: 'L', title: 'Visible Spectrum Zoom (ROYGBIV)', category: 'Spectrum' },
  { id: 'sim_m_wavelength_to_freq', letter: 'M', title: 'Wavelength → Frequency', category: 'Calculators' },
  { id: 'sim_n_freq_to_wavelength', letter: 'N', title: 'Frequency → Wavelength', category: 'Calculators' },
  { id: 'sim_o_spectrum_compare', letter: 'O', title: 'Two-Band Comparison', category: 'Spectrum' },
];

export const InteractiveEMWaveVisualizer: React.FC<InteractiveEMWaveVisualizerProps> = ({
  initialMode = 'sim_e_3d_transverse_wave',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<EMWaveSimMode>(initialMode);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  useEffect(() => {
    setActiveMode(initialMode);
  }, [initialMode]);

  const handleSelectMode = (mode: EMWaveSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTime(prev => (prev + 0.05) % 1000);
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Sim A State: Charging Capacitor
  const [simAC, setSimAC] = useState<number>(2.0); // microfarads
  const [simAdVdt, setSimAdVdt] = useState<number>(3.0); // V/s

  // Sim B State: Surface Paradox
  const [simBCurrent, setSimBCurrent] = useState<number>(2.5); // A
  const [simBActiveSurface, setSimBActiveSurface] = useState<'s1_wire' | 's2_gap'>('s1_wire');

  // Sim C State: Id Calculator
  const [simCdPhiDt, setSimCdPhiDt] = useState<number>(4.5e5); // V*m/s

  // Sim D State: B(r) inside and outside
  const [simDRadiusPlate, setSimDRadiusPlate] = useState<number>(0.10); // m
  const [simDCurrent, setSimDCurrent] = useState<number>(0.80); // A
  const [simDObsR, setSimDObsR] = useState<number>(0.05); // m

  // Sim E & F State: 3D Wave & Waveforms
  const [simEE0, setSimEE0] = useState<number>(300); // V/m
  const [simEFreqMHz, setSimEFreqMHz] = useState<number>(100); // MHz

  // Sim G State: Wavelength & Frequency
  const [simGFreqExp, setSimGFreqExp] = useState<number>(14); // 10^14 Hz

  // Sim H State: Amplitude Ratio
  const [simHE0, setSimHE0] = useState<number>(150); // V/m

  // Sim I State: Energy Density & Intensity
  const [simIE0, setSimIE0] = useState<number>(300); // V/m

  // Sim J State: Radiation Pressure
  const [simJIntensity, setSimJIntensity] = useState<number>(600); // W/m^2
  const [simJArea, setSimJArea] = useState<number>(1.5); // m^2
  const [simJSurfaceType, setSimJSurfaceType] = useState<'absorber' | 'reflector'>('absorber');

  // Sim K State: Log Spectrum Selected Band
  const [simKBand, setSimKBand] = useState<number>(3); // 0: Radio, 1: Micro, 2: IR, 3: Visible, 4: UV, 5: X-ray, 6: Gamma

  // Sim L State: Visible Zoom Color
  const [simLColorIdx, setSimLColorIdx] = useState<number>(0);

  // Sim M State: Wavelength to Frequency
  const [simMWavelengthVal, setSimMWavelengthVal] = useState<number>(600);
  const [simMWavelengthUnit, setSimMWavelengthUnit] = useState<'nm' | 'um' | 'mm' | 'm'>('nm');

  // Sim N State: Frequency to Wavelength
  const [simNFreqVal, setSimNFreqVal] = useState<number>(100);
  const [simNFreqUnit, setSimNFreqUnit] = useState<'kHz' | 'MHz' | 'GHz' | 'THz'>('MHz');

  // Sim O State: Two-Band Comparison
  const [simOBandA, setSimOBandA] = useState<number>(0); // Radio
  const [simOBandB, setSimOBandB] = useState<number>(6); // Gamma

  const c_const = 299792458; // m/s
  const eps0_const = 8.8541878e-12; // F/m
  const mu0_const = 1.25663706e-6; // H/m

  const spectrumBands = [
    { name: 'Radio Waves', wlRange: '> 0.1 m', fRange: '< 3 GHz', typicalWl: '3 m', typicalF: '100 MHz', source: 'Oscillating charges in antennas', app: 'AM/FM broadcast, TV, mobile phones', color: '#38bdf8' },
    { name: 'Microwaves', wlRange: '1 mm – 0.1 m', fRange: '3 – 300 GHz', typicalWl: '12 cm', typicalF: '2.45 GHz', source: 'Klystrons, magnetrons, Gunn diodes', app: 'RADAR, Wi-Fi, satellite communication, ovens', color: '#06b6d4' },
    { name: 'Infrared (IR)', wlRange: '700 nm – 1 mm', fRange: '300 GHz – 430 THz', typicalWl: '10 µm', typicalF: '30 THz', source: 'Thermal vibration of atoms/molecules', app: 'Remote controls, night vision, thermal imaging', color: '#f59e0b' },
    { name: 'Visible Light', wlRange: '400 – 700 nm', fRange: '430 – 750 THz', typicalWl: '550 nm', typicalF: '545 THz', source: 'Valence electron transitions in atoms', app: 'Vision, photography, photosynthesis, fiber optics', color: '#10b981' },
    { name: 'Ultraviolet (UV)', wlRange: '10 – 400 nm', fRange: '750 THz – 30 PHz', typicalWl: '254 nm', typicalF: '1.18 PHz', source: 'Very hot bodies, Sun, mercury arcs', app: 'Sterilization, water purification, forensics', color: '#8b5cf6' },
    { name: 'X-Rays', wlRange: '0.01 – 10 nm', fRange: '30 PHz – 30 EHz', typicalWl: '0.1 nm', typicalF: '3 EHz', source: 'High-speed electron deceleration (Bremsstrahlung)', app: 'Medical radiography, CT scans, crystallography', color: '#ec4899' },
    { name: 'Gamma Rays (γ)', wlRange: '< 0.01 nm', fRange: '> 30 EHz', typicalWl: '0.001 nm', typicalF: '300 EHz', source: 'Nuclear decay and transitions (Co-60)', app: 'Cancer radiotherapy, surgical tool sterilization', color: '#f43f5e' }
  ];

  const visibleColors = [
    { name: 'Red', wl: '650 nm', freq: '460 THz', eV: '1.91 eV', hex: '#ef4444' },
    { name: 'Orange', wl: '600 nm', freq: '500 THz', eV: '2.07 eV', hex: '#f97316' },
    { name: 'Yellow', wl: '580 nm', freq: '517 THz', eV: '2.14 eV', hex: '#eab308' },
    { name: 'Green', wl: '530 nm', freq: '566 THz', eV: '2.34 eV', hex: '#22c55e' },
    { name: 'Blue', wl: '470 nm', freq: '638 THz', eV: '2.64 eV', hex: '#3b82f6' },
    { name: 'Indigo', wl: '435 nm', freq: '690 THz', eV: '2.85 eV', hex: '#6366f1' },
    { name: 'Violet', wl: '405 nm', freq: '740 THz', eV: '3.06 eV', hex: '#a855f7' }
  ];

  return (
    <div className={`bg-[#080C1F] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col ${className}`}>
      {/* Studio Header Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold shadow-inner">
            <Radio className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-400">EM Waves Physics Studio</span>
              <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono">15 Simulations</span>
            </div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              {SIM_MENU.find(m => m.id === activeMode)?.letter}: {SIM_MENU.find(m => m.id === activeMode)?.title}
            </h2>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
          <button
            onClick={() => setTime(0)}
            className="p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80 transition-all border border-slate-700/50"
            title="Reset Time"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mode Selector Ribbon */}
      <div className="bg-[#050816] border-b border-slate-800/60 px-3 py-2 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700">
        <div className="flex items-center gap-1.5 min-w-max">
          {SIM_MENU.map(item => {
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectMode(item.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/25 to-amber-600/20 text-amber-300 border border-amber-500/50 shadow-sm'
                    : 'bg-slate-900/60 text-slate-400 border border-slate-800/60 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span className={`w-4 h-4 rounded text-[10px] flex items-center justify-center font-bold font-mono ${
                  isActive ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}>
                  {item.letter}
                </span>
                <span>{item.title}</span>
                {item.badge && (
                  <span className="text-[9px] bg-amber-400/20 text-amber-300 px-1 py-0.2 rounded font-sans border border-amber-400/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Simulation Viewport */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visualizer Canvas Area (7 cols on lg) */}
        <div className="lg:col-span-7 bg-[#050816] rounded-xl border border-slate-800/80 p-4 min-h-[360px] flex flex-col justify-between relative overflow-hidden">
          {/* SIM A: Charging Capacitor & Conduction vs Displacement Current */}
          {activeMode === 'sim_a_charging_capacitor' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const idVal = simAC * simAdVdt; // microamperes
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Capacitor Charging Circuit & Gap Displacement Current</span>
                      <span className="text-xs font-mono text-amber-400">I_d = I_c = {idVal.toFixed(2)} µA</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Wire circuit left */}
                      <line x1="40" y1="110" x2="190" y2="110" stroke="#f59e0b" strokeWidth="3" />
                      {/* Wire current arrows */}
                      <polygon points="120,105 135,110 120,115" fill="#f59e0b" />
                      <text x="80" y="95" fill="#f59e0b" fontSize="10" fontFamily="monospace">I_c (conduction)</text>

                      {/* Left Capacitor Plate (+) */}
                      <rect x="190" y="40" width="12" height="140" rx="3" fill="#38bdf8" />
                      <text x="180" y="32" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">+Q</text>

                      {/* Electric field lines across gap */}
                      {Array.from({ length: 6 }).map((_, idx) => {
                        const yPos = 60 + idx * 20;
                        return (
                          <g key={idx}>
                            <line x1="205" y1={yPos} x2="295" y2={yPos} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
                            <polygon points={`285,${yPos - 3} 295,${yPos} 285,${yPos + 3}`} fill="#38bdf8" />
                          </g>
                        );
                      })}
                      <text x="220" y="105" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">dE/dt &gt; 0</text>
                      <text x="215" y="125" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">I_d (gap)</text>

                      {/* Right Capacitor Plate (-) */}
                      <rect x="298" y="40" width="12" height="140" rx="3" fill="#f43f5e" />
                      <text x="300" y="32" fill="#f43f5e" fontSize="12" fontWeight="bold" fontFamily="monospace">-Q</text>

                      {/* Wire circuit right */}
                      <line x1="310" y1="110" x2="460" y2="110" stroke="#f59e0b" strokeWidth="3" />
                      <polygon points="380,105 395,110 380,115" fill="#f59e0b" />
                      <text x="360" y="95" fill="#f59e0b" fontSize="10" fontFamily="monospace">I_c (wire)</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Wire Conduction I_c</div>
                        <div className="text-amber-400 font-bold">{idVal.toFixed(2)} µA</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Gap Displacement I_d</div>
                        <div className="text-emerald-400 font-bold">{idVal.toFixed(2)} µA</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Physical Gap Current</div>
                        <div className="text-sky-400 font-bold">0 A (No electrons)</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM B: Ampère–Maxwell Surface Paradox */}
          {activeMode === 'sim_b_surface_paradox' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Two Spanning Surfaces for Single Loop C</span>
                <span className="text-xs font-mono text-amber-400">Current Enclosed = {simBCurrent} A</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                {/* Connecting wire */}
                <line x1="40" y1="110" x2="220" y2="110" stroke="#f59e0b" strokeWidth="3" />
                <rect x="220" y="50" width="10" height="120" rx="2" fill="#38bdf8" />
                <rect x="280" y="50" width="10" height="120" rx="2" fill="#f43f5e" />
                <line x1="290" y1="110" x2="460" y2="110" stroke="#f59e0b" strokeWidth="3" />

                {/* Closed Loop C around wire */}
                <ellipse cx="140" cy="110" rx="25" ry="50" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="135" y="50" fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">Loop C</text>

                {simBActiveSurface === 's1_wire' ? (
                  <>
                    {/* Surface 1: Flat disk cutting wire */}
                    <ellipse cx="140" cy="110" rx="25" ry="50" fill="#10b981" opacity="0.35" stroke="#10b981" strokeWidth="2" />
                    <text x="60" y="165" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">Surface S₁ (Flat Disk)</text>
                    <text x="60" y="180" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Pierced by wire conduction I_c = {simBCurrent} A</text>
                  </>
                ) : (
                  <>
                    {/* Surface 2: Bulging balloon between plates */}
                    <path
                      d="M 140 60 C 200 60, 250 80, 250 110 C 250 140, 200 160, 140 160 Z"
                      fill="#38bdf8"
                      opacity="0.35"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <text x="60" y="165" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">Surface S₂ (Bulging Balloon)</text>
                    <text x="60" y="180" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Crosses gap: I_c = 0, I_d = ε₀ dΦ/dt = {simBCurrent} A</text>
                  </>
                )}
              </svg>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs font-mono">
                <button
                  onClick={() => setSimBActiveSurface('s1_wire')}
                  className={`flex-1 py-1.5 rounded-lg border text-center transition-all ${
                    simBActiveSurface === 's1_wire'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  Surface S₁ (Cuts Wire: I_c = {simBCurrent} A)
                </button>
                <button
                  onClick={() => setSimBActiveSurface('s2_gap')}
                  className={`flex-1 py-1.5 rounded-lg border text-center transition-all ${
                    simBActiveSurface === 's2_gap'
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/50 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  Surface S₂ (Crosses Gap: I_d = {simBCurrent} A)
                </button>
              </div>
            </div>
          )}

          {/* SIM C: Displacement Current Calculator */}
          {activeMode === 'sim_c_id_calculator' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const idVal = eps0_const * simCdPhiDt; // A
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Displacement Current from Flux Rate of Change</span>
                      <span className="text-xs font-mono text-amber-400">I_d = ε₀ · (dΦ_E/dt)</span>
                    </div>
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono">
                      <div className="text-sm text-slate-300">
                        <span className="text-slate-500">Flux Slew Rate dΦ_E/dt: </span>
                        <span className="text-sky-400 font-bold">{simCdPhiDt.toExponential(3)} V·m/s</span>
                      </div>
                      <div className="text-sm text-slate-300">
                        <span className="text-slate-500">Permittivity ε₀: </span>
                        <span className="text-amber-400 font-bold">8.854 × 10⁻¹² F/m</span>
                      </div>
                      <div className="pt-2 border-t border-slate-800 text-base text-emerald-400 font-bold flex items-center justify-between">
                        <span>Displacement Current I_d:</span>
                        <span>{(idVal * 1e6).toFixed(3)} µA ({idVal.toExponential(3)} A)</span>
                      </div>
                    </div>
                    <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 leading-relaxed">
                      <strong className="text-amber-400 font-bold">Scientific Note:</strong> Displacement current produces the exact same magnetic field circulation as an identical conduction current of {(idVal * 1e6).toFixed(3)} µA.
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM D: Gap Magnetic Field B(r) */}
          {activeMode === 'sim_d_b_field_radial' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const R = simDRadiusPlate;
                const r = simDObsR;
                const I = simDCurrent;
                const B = r <= R
                  ? (mu0_const * I * r) / (2 * Math.PI * R * R)
                  : (mu0_const * I) / (2 * Math.PI * r);
                const Bmax = (mu0_const * I) / (2 * Math.PI * R);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Radial Magnetic Field B(r) inside & outside Plates</span>
                      <span className="text-xs font-mono text-amber-400">B({(r * 100).toFixed(1)} cm) = {(B * 1e6).toFixed(3)} µT</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Axes */}
                      <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                      <line x1="50" y1="30" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                      {/* Plate radius line R */}
                      <line x1="220" y1="30" x2="220" y2="180" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="215" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">R ({(R * 100).toFixed(0)} cm)</text>

                      {/* Piecewise B curve: Linear inside, Hyperbolic outside */}
                      <path
                        d={`M 50 180 L 220 50 ${Array.from({ length: 240 }).map((_, idx) => {
                          const rx = 0.10 + (idx / 240) * 0.20;
                          const bx = (mu0_const * I) / (2 * Math.PI * rx);
                          const y = 180 - (bx / Bmax) * 130;
                          return `L ${220 + idx} ${y.toFixed(1)}`;
                        }).join(' ')}`}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="3"
                      />

                      {/* Current observation point marker */}
                      <circle
                        cx={r <= R ? 50 + (r / R) * 170 : 220 + ((r - R) / 0.20) * 240}
                        cy={180 - (B / Bmax) * 130}
                        r="5"
                        fill="#38bdf8"
                        stroke="#fff"
                        strokeWidth="1.5"
                      />
                      <text x="60" y="45" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        Peak B_max = {(Bmax * 1e6).toFixed(2)} µT
                      </text>
                      <text x="80" y="130" fill="#38bdf8" fontSize="10" fontFamily="monospace">B ∝ r (inside)</text>
                      <text x="290" y="100" fill="#38bdf8" fontSize="10" fontFamily="monospace">B ∝ 1/r (outside)</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Observation Region</div>
                        <div className="text-sky-400 font-bold">{r <= R ? 'Inside (r <= R)' : 'Outside (r > R)'}</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Magnetic Field B</div>
                        <div className="text-amber-400 font-bold">{(B * 1e6).toFixed(3)} µT</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Peak Field at R</div>
                        <div className="text-emerald-400 font-bold">{(Bmax * 1e6).toFixed(3)} µT</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM E: 3D Transverse Electromagnetic Wave */}
          {activeMode === 'sim_e_3d_transverse_wave' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">3D Transverse Wave Triad: E (vertical) ⊥ B (horizontal) ⊥ k (along +x)</span>
                <span className="text-xs font-mono text-amber-400">E₀ = {simEE0} V/m, B₀ = {(simEE0 / c_const * 1e6).toFixed(2)} µT</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                {/* Central propagation axis (x-axis) */}
                <line x1="40" y1="110" x2="460" y2="110" stroke="#475569" strokeWidth="1.5" />
                <polygon points="460,107 470,110 460,113" fill="#94a3b8" />
                <text x="465" y="125" fill="#94a3b8" fontSize="10" fontFamily="monospace">x (k)</text>

                {/* Vertical y-axis (E-field) */}
                <line x1="50" y1="20" x2="50" y2="200" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="35" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">+y (E)</text>

                {/* Oblique z-axis (B-field) */}
                <line x1="20" y1="130" x2="80" y2="90" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="15" y="145" fill="#f59e0b" fontSize="10" fontFamily="monospace">+z (B)</text>

                {/* Electric field wave (Vertical, Sky Blue) */}
                <path
                  d={Array.from({ length: 400 }).map((_, idx) => {
                    const phase = (idx / 40) - time;
                    const y = 110 - Math.sin(phase) * 60;
                    return `${idx === 0 ? 'M' : 'L'} ${50 + idx} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />

                {/* Magnetic field wave (Oblique z-plane, Amber) */}
                <path
                  d={Array.from({ length: 400 }).map((_, idx) => {
                    const phase = (idx / 40) - time;
                    const amp = Math.sin(phase) * 35;
                    const x = 50 + idx - amp * 0.5;
                    const y = 110 + amp * 0.4;
                    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />

                <text x="70" y="40" fill="#38bdf8" fontSize="10" fontFamily="monospace">E-Field (y-axis)</text>
                <text x="170" y="40" fill="#f59e0b" fontSize="10" fontFamily="monospace">B-Field (z-axis)</text>
                <text x="310" y="40" fill="#10b981" fontSize="10" fontFamily="monospace">E ⊥ B in phase</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Electric Amplitude E₀</div>
                  <div className="text-sky-400 font-bold">{simEE0} V/m</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Magnetic Amplitude B₀</div>
                  <div className="text-amber-400 font-bold">{(simEE0 / c_const * 1e6).toFixed(3)} µT</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Phase Shift Δφ</div>
                  <div className="text-emerald-400 font-bold">0.0 rad (In Phase)</div>
                </div>
              </div>
            </div>
          )}

          {/* SIM F: Synchronized E and B Waveforms */}
          {activeMode === 'sim_f_eb_waveforms' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Coincident Crests & Zeros (Strict In-Phase Oscillation)</span>
                <span className="text-xs font-mono text-emerald-400">E(x,t) = c · B(x,t)</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                {/* Normalized Electric field wave */}
                <path
                  d={Array.from({ length: 440 }).map((_, idx) => {
                    const phase = (idx / 50) - time;
                    const y = 110 - Math.sin(phase) * 75;
                    return `${idx === 0 ? 'M' : 'L'} ${40 + idx} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                {/* Normalized Magnetic field wave */}
                <path
                  d={Array.from({ length: 440 }).map((_, idx) => {
                    const phase = (idx / 50) - time;
                    const y = 110 - Math.sin(phase) * 45;
                    return `${idx === 0 ? 'M' : 'L'} ${40 + idx} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <text x="50" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">E(t) Wave</text>
                <text x="140" y="25" fill="#f59e0b" fontSize="10" fontFamily="monospace">B(t) Wave (in phase, Δφ = 0)</text>
              </svg>
              <div className="mt-3 text-xs font-mono text-slate-300 bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-amber-400 font-bold">Key Insight:</span> In a traveling electromagnetic wave, the electric and magnetic fields pass through zero and crest together. They are NOT out of phase!
              </div>
            </div>
          )}

          {/* SIM G: Wavelength and Frequency Explorer */}
          {activeMode === 'sim_g_wavelength_frequency' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const f = Math.pow(10, simGFreqExp);
                const lambda = c_const / f;
                const k = (2 * Math.PI) / lambda;
                const omega = 2 * Math.PI * f;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">c = f · λ (Invariable Product in Vacuum)</span>
                      <span className="text-xs font-mono text-amber-400">c = 3.00 × 10⁸ m/s</span>
                    </div>
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Frequency f:</span>
                        <span className="text-sky-400 font-bold">{f.toExponential(3)} Hz</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Wavelength λ:</span>
                        <span className="text-emerald-400 font-bold">{lambda.toExponential(3)} m</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Wave Number k = 2π/λ:</span>
                        <span className="text-amber-400 font-bold">{k.toExponential(3)} rad/m</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Angular Frequency ω = 2πf:</span>
                        <span className="text-purple-400 font-bold">{omega.toExponential(3)} rad/s</span>
                      </div>
                    </div>
                    <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
                      Product check: <InlineMath math="f \\times \\lambda = c" /> gives exactly <span className="text-emerald-400 font-bold">2.998 × 10⁸ m/s</span>.
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM H: Field Amplitudes Explorer */}
          {activeMode === 'sim_h_field_amplitudes' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const E0 = simHE0;
                const B0 = E0 / c_const;
                const Erms = E0 / Math.SQRT2;
                const Brms = B0 / Math.SQRT2;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Peak vs RMS Field Amplitudes (E₀ / B₀ = c)</span>
                      <span className="text-xs font-mono text-amber-400">E₀ = {E0} V/m</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800 p-3">
                      <text x="30" y="30" fill="#94a3b8" fontSize="11" fontFamily="monospace">Field Amplitudes Comparison</text>
                      {/* E0 bar */}
                      <rect x="30" y="50" width="300" height="30" rx="4" fill="#38bdf8" />
                      <text x="40" y="70" fill="#020617" fontWeight="bold" fontSize="11" fontFamily="monospace">
                        E_0 = {E0} V/m  (E_rms = {Erms.toFixed(1)} V/m)
                      </text>
                      {/* B0 bar */}
                      <rect x="30" y="100" width="300" height="30" rx="4" fill="#f59e0b" />
                      <text x="40" y="120" fill="#020617" fontWeight="bold" fontSize="11" fontFamily="monospace">
                        B_0 = {(B0 * 1e6).toFixed(3)} µT  (B_rms = {(Brms * 1e6).toFixed(3)} µT)
                      </text>
                      <text x="30" y="170" fill="#10b981" fontSize="11" fontFamily="monospace">
                        Ratio: E_0 / B_0 = {c_const.toExponential(3)} m/s = c
                      </text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">RMS Electric Field</div>
                        <div className="text-sky-400 font-bold">{Erms.toFixed(2)} V/m</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">RMS Magnetic Field</div>
                        <div className="text-amber-400 font-bold">{(Brms * 1e6).toFixed(3)} µT</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM I: Wave Energy & Intensity */}
          {activeMode === 'sim_i_energy_intensity' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const E0 = simIE0;
                const B0 = E0 / c_const;
                const u_avg = 0.5 * eps0_const * E0 * E0; // J/m^3
                const I_avg = 0.5 * c_const * eps0_const * E0 * E0; // W/m^2
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Energy Equipartition: u_E = u_B &amp; Intensity I = c·⟨u⟩</span>
                      <span className="text-xs font-mono text-amber-400">I_avg = {I_avg.toFixed(2)} W/m²</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800 p-3">
                      {/* 50% / 50% split bar */}
                      <text x="30" y="35" fill="#94a3b8" fontSize="11" fontFamily="monospace">Total Energy Equipartition (50% / 50%)</text>
                      <rect x="30" y="50" width="215" height="36" rx="4" fill="#38bdf8" />
                      <text x="50" y="73" fill="#020617" fontWeight="bold" fontSize="11" fontFamily="monospace">
                        Electric: 50% ({(u_avg * 0.5).toExponential(3)} J/m³)
                      </text>
                      <rect x="255" y="50" width="215" height="36" rx="4" fill="#f59e0b" />
                      <text x="275" y="73" fill="#020617" fontWeight="bold" fontSize="11" fontFamily="monospace">
                        Magnetic: 50% ({(u_avg * 0.5).toExponential(3)} J/m³)
                      </text>
                      <text x="30" y="125" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace">
                        Average Intensity I_avg = {I_avg.toFixed(2)} W/m²
                      </text>
                      <text x="30" y="150" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                        Average Energy Density ⟨u⟩ = {u_avg.toExponential(4)} J/m³
                      </text>
                      <text x="30" y="175" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                        Relation: I_avg = c · ⟨u⟩ = (3.0 × 10⁸) × {u_avg.toExponential(3)} = {I_avg.toFixed(2)} W/m²
                      </text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Energy Balance</div>
                        <div className="text-emerald-400 font-bold">u_E = u_B (Identical)</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Wave Intensity I_avg</div>
                        <div className="text-amber-400 font-bold">{I_avg.toFixed(2)} W/m²</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM J: Radiation Pressure Explorer */}
          {activeMode === 'sim_j_radiation_pressure' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const I = simJIntensity;
                const A = simJArea;
                const isRef = simJSurfaceType === 'reflector';
                const p_rad = isRef ? (2 * I) / c_const : I / c_const; // Pa
                const F_rad = p_rad * A; // N
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Radiation Pressure & Force on Surfaces</span>
                      <span className="text-xs font-mono text-amber-400">p = {isRef ? '2I/c (Reflector)' : 'I/c (Absorber)'}</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Incoming light rays */}
                      {Array.from({ length: 4 }).map((_, i) => (
                        <g key={i}>
                          <line x1="50" y1={60 + i * 30} x2="260" y2={60 + i * 30} stroke="#f59e0b" strokeWidth="2.5" />
                          <polygon points={`250,${57 + i * 30} 260,${60 + i * 30} 250,${63 + i * 30}`} fill="#f59e0b" />
                        </g>
                      ))}
                      <text x="60" y="45" fill="#f59e0b" fontSize="11" fontFamily="monospace">Incident Light: I = {I} W/m²</text>

                      {/* Surface plate */}
                      <rect x="270" y="40" width="16" height="140" rx="2" fill={isRef ? '#38bdf8' : '#1e293b'} stroke="#64748b" strokeWidth="2" />
                      <text x="295" y="115" fill={isRef ? '#38bdf8' : '#e2e8f0'} fontSize="11" fontWeight="bold" fontFamily="monospace">
                        {isRef ? '100% Mirror (Reflector)' : '100% Black Absorber'}
                      </text>

                      {/* Reflected rays if mirror */}
                      {isRef && Array.from({ length: 4 }).map((_, i) => (
                        <g key={i}>
                          <line x1="270" y1={60 + i * 30} x2="160" y2={60 + i * 30} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
                          <polygon points={`170,${57 + i * 30} 160,${60 + i * 30} 170,${63 + i * 30}`} fill="#38bdf8" />
                        </g>
                      ))}
                      <text x="60" y="195" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        Net Force F = {(F_rad * 1e6).toFixed(3)} µN ({p_rad.toExponential(3)} Pa)
                      </text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <button
                        onClick={() => setSimJSurfaceType('absorber')}
                        className={`py-1.5 rounded-lg border transition-all ${
                          !isRef ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold' : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        Absorbing Surface (p = I/c)
                      </button>
                      <button
                        onClick={() => setSimJSurfaceType('reflector')}
                        className={`py-1.5 rounded-lg border transition-all ${
                          isRef ? 'bg-sky-500/20 text-sky-300 border-sky-500/50 font-bold' : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        Reflecting Mirror (p = 2I/c)
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM K: Logarithmic Electromagnetic Spectrum */}
          {activeMode === 'sim_k_log_spectrum' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const band = spectrumBands[simKBand];
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Logarithmic Continuous Electromagnetic Spectrum</span>
                      <span className="text-xs font-mono text-amber-400">{band.name}</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800 p-2">
                      {/* Spectrum strip */}
                      {spectrumBands.map((b, idx) => {
                        const width = 64;
                        const x = 20 + idx * 66;
                        const isSelected = simKBand === idx;
                        return (
                          <g key={b.name} onClick={() => setSimKBand(idx)} className="cursor-pointer">
                            <rect
                              x={x}
                              y={50}
                              width={width}
                              height={50}
                              rx={4}
                              fill={b.color}
                              opacity={isSelected ? 1.0 : 0.4}
                              stroke={isSelected ? '#fff' : 'none'}
                              strokeWidth={isSelected ? 2 : 0}
                            />
                            <text x={x + width / 2} y={80} textAnchor="middle" fill="#020617" fontSize="9" fontWeight="bold" fontFamily="monospace">
                              {b.name.split(' ')[0]}
                            </text>
                          </g>
                        );
                      })}
                      {/* Arrows */}
                      <text x="25" y="35" fill="#f59e0b" fontSize="10" fontFamily="monospace">← Increasing Wavelength λ</text>
                      <text x="320" y="35" fill="#38bdf8" fontSize="10" fontFamily="monospace">Increasing Frequency f →</text>
                      <line x1="20" y1="42" x2="480" y2="42" stroke="#475569" strokeWidth="1" />

                      {/* Selected Band Details Box */}
                      <rect x="20" y="115" width="460" height="90" rx="6" fill="#0f172a" stroke="#334155" />
                      <text x="35" y="135" fill={band.color} fontSize="12" fontWeight="bold" fontFamily="monospace">{band.name}</text>
                      <text x="35" y="155" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Wavelength: {band.wlRange} | Frequency: {band.fRange}</text>
                      <text x="35" y="175" fill="#94a3b8" fontSize="10" fontFamily="monospace">Source: {band.source}</text>
                      <text x="35" y="193" fill="#10b981" fontSize="10" fontFamily="monospace">Applications: {band.app}</text>
                    </svg>
                    <div className="mt-3 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Click any spectral band above to inspect its physical parameters</span>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM L: Visible Spectrum Zoom */}
          {activeMode === 'sim_l_visible_zoom' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const color = visibleColors[simLColorIdx];
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Visible Light Spectrum: ROYGBIV (400 nm to 700 nm)</span>
                      <span className="text-xs font-mono font-bold" style={{ color: color.hex }}>{color.name} ({color.wl})</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800 p-3">
                      {/* Continuous color gradient */}
                      <defs>
                        <linearGradient id="roygbiv-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#ef4444" />
                          <stop offset="16%" stopColor="#f97316" />
                          <stop offset="33%" stopColor="#eab308" />
                          <stop offset="50%" stopColor="#22c55e" />
                          <stop offset="66%" stopColor="#3b82f6" />
                          <stop offset="83%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                      </defs>
                      <rect x="30" y="40" width="440" height="40" rx="6" fill="url(#roygbiv-grad)" />
                      <text x="30" y="30" fill="#ef4444" fontSize="10" fontWeight="bold" fontFamily="monospace">700 nm (Red)</text>
                      <text x="400" y="30" fill="#a855f7" fontSize="10" fontWeight="bold" fontFamily="monospace">400 nm (Violet)</text>

                      {/* Selected color detail box */}
                      <rect x="30" y="100" width="440" height="100" rx="8" fill="#0f172a" stroke="#334155" />
                      <circle cx="60" cy="150" r="18" fill={color.hex} />
                      <text x="95" y="130" fill={color.hex} fontSize="14" fontWeight="bold" fontFamily="monospace">{color.name} Light</text>
                      <text x="95" y="152" fill="#e2e8f0" fontSize="11" fontFamily="monospace">Wavelength: {color.wl} | Frequency: {color.freq}</text>
                      <text x="95" y="172" fill="#10b981" fontSize="11" fontFamily="monospace">Photon Energy: {color.eV}</text>
                      <text x="95" y="190" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                        {simLColorIdx === 0 ? 'Least deviated in glass prism' : simLColorIdx === 6 ? 'Most strongly deviated in glass prism' : 'Intermediate prism dispersion'}
                      </text>
                    </svg>
                    <div className="mt-3 flex items-center gap-1 overflow-x-auto text-xs font-mono">
                      {visibleColors.map((c, i) => (
                        <button
                          key={c.name}
                          onClick={() => setSimLColorIdx(i)}
                          className={`flex-1 py-1 px-1.5 rounded text-center transition-all ${
                            simLColorIdx === i ? 'bg-slate-800 text-white font-bold border border-slate-700' : 'bg-slate-950 text-slate-400'
                          }`}
                          style={{ color: c.hex }}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM M: Wavelength to Frequency Calculator */}
          {activeMode === 'sim_m_wavelength_to_freq' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                let wlMeters = simMWavelengthVal;
                if (simMWavelengthUnit === 'nm') wlMeters *= 1e-9;
                else if (simMWavelengthUnit === 'um') wlMeters *= 1e-6;
                else if (simMWavelengthUnit === 'mm') wlMeters *= 1e-3;
                const freqHz = c_const / wlMeters;
                const photonEV = (6.626e-34 * c_const) / (wlMeters * 1.602e-19);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Wavelength → Frequency Calculator (f = c/λ)</span>
                      <span className="text-xs font-mono text-amber-400">λ = {simMWavelengthVal} {simMWavelengthUnit}</span>
                    </div>
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Wavelength in Meters:</span>
                        <span className="text-sky-400 font-bold">{wlMeters.toExponential(4)} m</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Frequency f:</span>
                        <span className="text-emerald-400 font-bold">{freqHz.toExponential(4)} Hz</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Corresponding Photon Energy:</span>
                        <span className="text-amber-400 font-bold">{photonEV < 0.001 ? photonEV.toExponential(3) : photonEV.toFixed(2)} eV</span>
                      </div>
                    </div>
                    <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
                      Approximate Band Classification: <span className="text-sky-400 font-bold">
                        {wlMeters > 0.1 ? 'Radio Waves' : wlMeters > 1e-3 ? 'Microwaves' : wlMeters > 7e-7 ? 'Infrared' : wlMeters > 4e-7 ? 'Visible Light' : wlMeters > 1e-8 ? 'Ultraviolet' : wlMeters > 1e-11 ? 'X-Rays' : 'Gamma Rays'}
                      </span>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM N: Frequency to Wavelength Calculator */}
          {activeMode === 'sim_n_freq_to_wavelength' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                let freqHz = simNFreqVal;
                if (simNFreqUnit === 'kHz') freqHz *= 1e3;
                else if (simNFreqUnit === 'MHz') freqHz *= 1e6;
                else if (simNFreqUnit === 'GHz') freqHz *= 1e9;
                else if (simNFreqUnit === 'THz') freqHz *= 1e12;
                const wlMeters = c_const / freqHz;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Frequency → Wavelength Calculator (λ = c/f)</span>
                      <span className="text-xs font-mono text-amber-400">f = {simNFreqVal} {simNFreqUnit}</span>
                    </div>
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Frequency in Hertz:</span>
                        <span className="text-sky-400 font-bold">{freqHz.toExponential(4)} Hz</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Wavelength λ:</span>
                        <span className="text-emerald-400 font-bold">{wlMeters.toExponential(4)} m</span>
                      </div>
                    </div>
                    <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
                      Approximate Band: <span className="text-amber-400 font-bold">
                        {wlMeters > 0.1 ? 'Radio Waves' : wlMeters > 1e-3 ? 'Microwaves' : wlMeters > 7e-7 ? 'Infrared' : wlMeters > 4e-7 ? 'Visible Light' : wlMeters > 1e-8 ? 'Ultraviolet' : wlMeters > 1e-11 ? 'X-Rays' : 'Gamma Rays'}
                      </span>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* SIM O: Two-Band Comparison Tool */}
          {activeMode === 'sim_o_spectrum_compare' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const bA = spectrumBands[simOBandA];
                const bB = spectrumBands[simOBandB];
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Two-Band Direct Scientific Comparison</span>
                      <span className="text-xs font-mono text-amber-400">{bA.name} vs {bB.name}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                        <div className="text-sm font-bold" style={{ color: bA.color }}>{bA.name}</div>
                        <div><span className="text-slate-500">λ:</span> {bA.wlRange}</div>
                        <div><span className="text-slate-500">f:</span> {bA.fRange}</div>
                        <div><span className="text-slate-500">Source:</span> {bA.source}</div>
                        <div><span className="text-slate-500">App:</span> {bA.app}</div>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                        <div className="text-sm font-bold" style={{ color: bB.color }}>{bB.name}</div>
                        <div><span className="text-slate-500">λ:</span> {bB.wlRange}</div>
                        <div><span className="text-slate-500">f:</span> {bB.fRange}</div>
                        <div><span className="text-slate-500">Source:</span> {bB.source}</div>
                        <div><span className="text-slate-500">App:</span> {bB.app}</div>
                      </div>
                    </div>
                    <div className="mt-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400 leading-relaxed">
                      <strong className="text-emerald-400 font-bold">Comparative Verdict:</strong> Both travel at the exact same speed <InlineMath math="c = 3.00 \\times 10^8 \\text{ m/s}" /> in vacuum. {simOBandB > simOBandA ? `${bB.name} has strictly higher frequency, shorter wavelength, and higher photon energy than ${bA.name}.` : `${bA.name} has strictly higher frequency, shorter wavelength, and higher photon energy than ${bB.name}.`}
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {/* Interactive Controls & Parameters (5 cols on lg) */}
        <div className="lg:col-span-5 bg-slate-900/60 rounded-xl border border-slate-800/80 p-5 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Dynamic Parameters &amp; Controls</h3>
          </div>

          {/* SIM A Controls */}
          {activeMode === 'sim_a_charging_capacitor' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitance C</span>
                  <span className="text-sky-400">{simAC} µF</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={simAC}
                  onChange={e => setSimAC(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Voltage Slew Rate dV/dt</span>
                  <span className="text-amber-400">{simAdVdt} V/s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={simAdVdt}
                  onChange={e => setSimAdVdt(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-300">Exam Rule:</strong> In an ideal capacitor, wire conduction current <InlineMath math="I_c" /> equals gap displacement current <InlineMath math="I_d = C(dV/dt)" /> at every instant.
              </div>
            </div>
          )}

          {/* SIM B Controls */}
          {activeMode === 'sim_b_surface_paradox' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Wire Charging Current I</span>
                  <span className="text-amber-400">{simBCurrent} A</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="8.0"
                  step="0.5"
                  value={simBCurrent}
                  onChange={e => setSimBCurrent(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-rose-400">Never Double Count:</strong> On a single surface, you never add <InlineMath math="I_c + I_d" /> to get 2I. For Surface 1, <InlineMath math="I_c = I" />. For Surface 2, <InlineMath math="I_d = I" />. Both give exactly <InlineMath math="I" />!
              </div>
            </div>
          )}

          {/* SIM C Controls */}
          {activeMode === 'sim_c_id_calculator' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Electric Flux Slew Rate dΦ_E/dt</span>
                  <span className="text-sky-400">{simCdPhiDt.toExponential(2)} V·m/s</span>
                </div>
                <input
                  type="range"
                  min="1e4"
                  max="2e6"
                  step="1e4"
                  value={simCdPhiDt}
                  onChange={e => setSimCdPhiDt(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
            </div>
          )}

          {/* SIM D Controls */}
          {activeMode === 'sim_d_b_field_radial' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Plate Radius R</span>
                  <span className="text-sky-400">{(simDRadiusPlate * 100).toFixed(0)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.25"
                  step="0.01"
                  value={simDRadiusPlate}
                  onChange={e => setSimDRadiusPlate(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Observation Distance r</span>
                  <span className="text-amber-400">{(simDObsR * 100).toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="0.30"
                  step="0.01"
                  value={simDObsR}
                  onChange={e => setSimDObsR(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-sky-400">Piecewise Law:</strong> For <InlineMath math="r \le R" />, <InlineMath math="B \propto r" />. For <InlineMath math="r \ge R" />, <InlineMath math="B \propto 1/r" />.
              </div>
            </div>
          )}

          {/* SIM E & F Controls */}
          {(activeMode === 'sim_e_3d_transverse_wave' || activeMode === 'sim_f_eb_waveforms') && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Electric Field Amplitude E₀</span>
                  <span className="text-sky-400">{simEE0} V/m</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="600"
                  step="25"
                  value={simEE0}
                  onChange={e => setSimEE0(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400">Transverse Geometry:</strong> <InlineMath math="\vec{E} \perp \vec{B} \perp \hat{k}" />. Propagation direction follows <InlineMath math="\vec{E} \times \vec{B}" />.
              </div>
            </div>
          )}

          {/* SIM G Controls */}
          {activeMode === 'sim_g_wavelength_frequency' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Frequency Order of Magnitude (10^x Hz)</span>
                  <span className="text-purple-400">10^{simGFreqExp} Hz</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  step="1"
                  value={simGFreqExp}
                  onChange={e => setSimGFreqExp(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
            </div>
          )}

          {/* SIM H Controls */}
          {activeMode === 'sim_h_field_amplitudes' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Electric Field Amplitude E₀</span>
                  <span className="text-sky-400">{simHE0} V/m</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={simHE0}
                  onChange={e => setSimHE0(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
            </div>
          )}

          {/* SIM I Controls */}
          {activeMode === 'sim_i_energy_intensity' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Electric Field Amplitude E₀</span>
                  <span className="text-sky-400">{simIE0} V/m</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="600"
                  step="25"
                  value={simIE0}
                  onChange={e => setSimIE0(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
            </div>
          )}

          {/* SIM J Controls */}
          {activeMode === 'sim_j_radiation_pressure' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Incident Wave Intensity I</span>
                  <span className="text-amber-400">{simJIntensity} W/m²</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={simJIntensity}
                  onChange={e => setSimJIntensity(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Surface Area A</span>
                  <span className="text-emerald-400">{simJArea} m²</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={simJArea}
                  onChange={e => setSimJArea(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
            </div>
          )}

          {/* SIM K Controls */}
          {activeMode === 'sim_k_log_spectrum' && (
            <div className="space-y-3">
              <span className="text-xs text-slate-400">Select Spectral Band to Analyze:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {spectrumBands.map((b, idx) => (
                  <button
                    key={b.name}
                    onClick={() => setSimKBand(idx)}
                    className={`py-1 px-2 rounded text-xs font-mono text-left transition-all ${
                      simKBand === idx ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold' : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM L Controls */}
          {activeMode === 'sim_l_visible_zoom' && (
            <div className="space-y-3">
              <span className="text-xs text-slate-400">Select Visible Color:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {visibleColors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSimLColorIdx(idx)}
                    className={`py-1 px-2 rounded text-xs font-mono text-left transition-all ${
                      simLColorIdx === idx ? 'bg-slate-800 text-white font-bold border border-slate-700' : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                    style={{ color: c.hex }}
                  >
                    {c.name} ({c.wl})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM M Controls */}
          {activeMode === 'sim_m_wavelength_to_freq' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Wavelength Value</span>
                  <span className="text-amber-400">{simMWavelengthVal} {simMWavelengthUnit}</span>
                </div>
                <input
                  type="number"
                  value={simMWavelengthVal}
                  onChange={e => setSimMWavelengthVal(Math.max(0.1, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-white"
                />
              </div>
              <div className="flex gap-1">
                {(['nm', 'um', 'mm', 'm'] as const).map(u => (
                  <button
                    key={u}
                    onClick={() => setSimMWavelengthUnit(u)}
                    className={`flex-1 py-1 text-xs font-mono rounded ${
                      simMWavelengthUnit === u ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM N Controls */}
          {activeMode === 'sim_n_freq_to_wavelength' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Frequency Value</span>
                  <span className="text-sky-400">{simNFreqVal} {simNFreqUnit}</span>
                </div>
                <input
                  type="number"
                  value={simNFreqVal}
                  onChange={e => setSimNFreqVal(Math.max(0.1, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-white"
                />
              </div>
              <div className="flex gap-1">
                {(['kHz', 'MHz', 'GHz', 'THz'] as const).map(u => (
                  <button
                    key={u}
                    onClick={() => setSimNFreqUnit(u)}
                    className={`flex-1 py-1 text-xs font-mono rounded ${
                      simNFreqUnit === u ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM O Controls */}
          {activeMode === 'sim_o_spectrum_compare' && (
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-400 block mb-1">Select Band A:</span>
                <select
                  value={simOBandA}
                  onChange={e => setSimOBandA(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
                >
                  {spectrumBands.map((b, i) => (
                    <option key={i} value={i}>{b.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <span className="text-xs text-slate-400 block mb-1">Select Band B:</span>
                <select
                  value={simOBandB}
                  onChange={e => setSimOBandB(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
                >
                  {spectrumBands.map((b, i) => (
                    <option key={i} value={i}>{b.name}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveEMWaveVisualizer;
