import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Gauge,
  Sliders,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Info,
  Maximize2,
  Atom,
  Wind,
  Compass,
  Scale,
  Thermometer,
  ShieldAlert,
  ArrowRight,
  CircleDot,
  Clock,
  Waves
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type WavesSimMode =
  | 'transverse_wave'
  | 'longitudinal_wave'
  | 'progressive_wave_eq'
  | 'wave_direction'
  | 'string_speed'
  | 'sound_speed_gas'
  | 'superposition_waves'
  | 'constructive_destructive'
  | 'standing_waves'
  | 'fixed_end_reflection'
  | 'free_end_reflection'
  | 'reflection_comparison'
  | 'beat_frequency'
  | 'beat_intensity';

interface SimModeInfo {
  id: WavesSimMode;
  label: string;
  category: string;
  badge: string;
  summary: string;
}

const SIM_MODES: SimModeInfo[] = [
  {
    id: 'transverse_wave',
    label: '1. Transverse Wave Profile',
    category: 'Wave Types',
    badge: 'Perpendicular Motion',
    summary: 'Medium particles oscillate vertically (u_p ⟂ v_w) while the wave crest propagates horizontally.'
  },
  {
    id: 'longitudinal_wave',
    label: '2. Longitudinal Sound Wave',
    category: 'Wave Types',
    badge: 'Parallel Motion',
    summary: 'Medium elements vibrate along the propagation axis creating alternating compressions and rarefactions.'
  },
  {
    id: 'progressive_wave_eq',
    label: '3. Progressive Wave Equation',
    category: 'Kinematics',
    badge: 'y(x,t) Explorer',
    summary: 'Interactive displacement y, particle velocity u_p, and acceleration a_p across space and time.'
  },
  {
    id: 'wave_direction',
    label: '4. Wave Direction (±ωt)',
    category: 'Kinematics',
    badge: 'Sign of Time Term',
    summary: 'Visual comparison proving why (kx - ωt) travels to +x, while (kx + ωt) travels to -x.'
  },
  {
    id: 'string_speed',
    label: '5. Stretched String Wave Speed',
    category: 'Wave Speed',
    badge: 'v = √(F_T/μ)',
    summary: 'Calculates transverse wave speed from string tension and linear mass density μ.'
  },
  {
    id: 'sound_speed_gas',
    label: '6. Speed of Sound in Gases',
    category: 'Wave Speed',
    badge: 'Laplace Formula',
    summary: 'Adiabatic speed of sound v = √(γRT/M_mol) and strict temperature dependence v ∝ √T.'
  },
  {
    id: 'superposition_waves',
    label: '7. Principle of Superposition',
    category: 'Interference',
    badge: 'y_R = y1 + y2',
    summary: 'Pointwise algebraic displacement addition of two coherent waves with variable phase difference δ.'
  },
  {
    id: 'constructive_destructive',
    label: '8. Constructive vs Destructive',
    category: 'Interference',
    badge: 'A_max vs A_min',
    summary: 'In-phase amplification (A1 + A2) versus out-of-phase cancellation (|A1 - A2|).'
  },
  {
    id: 'standing_waves',
    label: '9. Standing Wave Formation',
    category: 'Superposition',
    badge: 'Nodes & Antinodes',
    summary: 'Counter-propagating waves generating stationary nodes (zero amplitude) and antinodes (2A).'
  },
  {
    id: 'fixed_end_reflection',
    label: '10. Fixed-End Reflection',
    category: 'Reflection',
    badge: 'π Phase Reversal',
    summary: 'Rigid boundary forces displacement to zero; reflected wave undergoes 180° phase inversion.'
  },
  {
    id: 'free_end_reflection',
    label: '11. Free-End Reflection',
    category: 'Reflection',
    badge: 'Zero Phase Shift',
    summary: 'Force-free boundary maintains zero slope; reflected wave returns upright with no inversion.'
  },
  {
    id: 'reflection_comparison',
    label: '12. Reflection Side-by-Side',
    category: 'Reflection',
    badge: 'Fixed vs Free',
    summary: 'Direct side-by-side comparison of fixed-end inversion vs free-end upright reflection.'
  },
  {
    id: 'beat_frequency',
    label: '13. Beat Frequency Explorer',
    category: 'Beats',
    badge: 'f_b = |f1 - f2|',
    summary: 'Slow amplitude envelope modulation resulting from two close source frequencies f1 and f2.'
  },
  {
    id: 'beat_intensity',
    label: '14. Beat Intensity & Tuning',
    category: 'Beats',
    badge: 'Wax vs Filing',
    summary: 'Acoustic intensity modulation, carrier pitch f_c, and tuning fork calibration rules.'
  }
];

export function InteractiveWavesVisualizer() {
  const [activeMode, setActiveMode] = useState<WavesSimMode>('transverse_wave');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [simTime, setSimTime] = useState<number>(0);

  // Common wave parameters
  const [amplitude, setAmplitude] = useState<number>(0.04); // 4 cm
  const [frequency, setFrequency] = useState<number>(2.0); // 2 Hz
  const [wavelength, setWavelength] = useState<number>(1.0); // 1 m
  const [initialPhaseDeg, setInitialPhaseDeg] = useState<number>(0); // 0 deg

  // String wave parameters
  const [stringTension, setStringTension] = useState<number>(100); // N
  const [linearDensityGrams, setLinearDensityGrams] = useState<number>(10); // 10 g/m = 0.01 kg/m

  // Gas sound parameters
  const [gasTempKelvin, setGasTempKelvin] = useState<number>(293.15); // 20 °C
  const [gasGamma, setGasGamma] = useState<number>(1.40); // air / diatomic
  const [gasMolarMassGrams, setGasMolarMassGrams] = useState<number>(28.97); // 28.97 g/mol for air

  // Superposition parameters
  const [amp1, setAmp1] = useState<number>(0.03); // 3 cm
  const [amp2, setAmp2] = useState<number>(0.03); // 3 cm
  const [superPhaseDeg, setSuperPhaseDeg] = useState<number>(0); // 0 deg (in-phase)

  // Beats parameters
  const [freq1, setFreq1] = useState<number>(10.0); // 10 Hz
  const [freq2, setFreq2] = useState<number>(12.0); // 12 Hz

  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Derived Wave Calculations
  const waveNumber = useMemo(() => (2 * Math.PI) / wavelength, [wavelength]);
  const angularFreq = useMemo(() => 2 * Math.PI * frequency, [frequency]);
  const waveSpeedDerived = useMemo(() => frequency * wavelength, [frequency, wavelength]);

  // Derived String Speed
  const muKg = linearDensityGrams / 1000;
  const stringSpeedDerived = useMemo(() => Math.sqrt(stringTension / muKg), [stringTension, muKg]);
  const stringWavelengthDerived = useMemo(() => stringSpeedDerived / frequency, [stringSpeedDerived, frequency]);

  // Derived Sound Speed
  const molarMassKg = gasMolarMassGrams / 1000;
  const soundSpeedDerived = useMemo(() => Math.sqrt((gasGamma * 8.31446 * gasTempKelvin) / molarMassKg), [gasGamma, gasTempKelvin, molarMassKg]);

  // Derived Beats Quantities
  const beatFreq = useMemo(() => Math.abs(freq1 - freq2), [freq1, freq2]);
  const beatPeriod = useMemo(() => (beatFreq > 0 ? 1 / beatFreq : 0), [beatFreq]);
  const carrierFreq = useMemo(() => (freq1 + freq2) / 2, [freq1, freq2]);

  // Animation Loop
  useEffect(() => {
    const animate = (time: number) => {
      if (lastTimeRef.current != null) {
        const delta = (time - lastTimeRef.current) / 1000;
        if (isPlaying) {
          setSimTime((prev) => prev + delta * simSpeed);
        }
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current != null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isPlaying, simSpeed]);

  const handleReset = () => {
    setSimTime(0);
    setAmplitude(0.04);
    setFrequency(2.0);
    setWavelength(1.0);
    setInitialPhaseDeg(0);
    setStringTension(100);
    setLinearDensityGrams(10);
    setGasTempKelvin(293.15);
    setGasGamma(1.40);
    setGasMolarMassGrams(28.97);
    setAmp1(0.03);
    setAmp2(0.03);
    setSuperPhaseDeg(0);
    setFreq1(10.0);
    setFreq2(12.0);
  };

  const initialPhaseRad = (initialPhaseDeg * Math.PI) / 180;
  const superPhaseRad = (superPhaseDeg * Math.PI) / 180;

  return (
    <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#080C1F] border border-amber-500/30 shadow-2xl space-y-6 text-white font-sans">
      {/* ── HEADER ───────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-amber-400" />
              Interactive Waves Laboratory
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              14 High-Precision Simulation Modes
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
            Wave Dynamics, Superposition, Boundary Reflection & Beats
          </h3>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl font-sans">
            Explore transverse vs longitudinal particle vibrations, progressive wave equations (<InlineMath math="y = A\sin(kx - \omega t)" />), phase velocity, string tension, Laplace sound speed, boundary phase inversion, and acoustic beats.
          </p>
        </div>

        {/* Global Animation Playback Controls */}
        <div className="flex items-center gap-2 bg-[#040611] p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-amber-500 text-black hover:bg-amber-400 transition-all font-bold cursor-pointer"
            title={isPlaying ? 'Pause Simulation' : 'Play Simulation'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
          </button>
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title="Reset Simulation Parameters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-white/10 mx-1" />
          <span className="text-[11px] font-mono text-white/50 px-1">Speed:</span>
          {[0.5, 1, 2].map((spd) => (
            <button
              key={spd}
              onClick={() => setSimSpeed(spd)}
              className={`px-2 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                simSpeed === spd
                  ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>
      </div>

      {/* ── 14 SIMULATION MODE PILL SELECTOR ──────────────────────────────── */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono text-white/50">
          <span className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>Select Active Wave Simulation Mode:</span>
          </span>
          <span className="text-amber-400 font-bold">Mode {SIM_MODES.findIndex((m) => m.id === activeMode) + 1} of 14</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {SIM_MODES.map((mode) => {
            const isSelected = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id)}
                className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border flex flex-col justify-between space-y-1.5 ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-[#040611] border-white/10 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[10px] font-mono uppercase font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/40'}`}>
                    {mode.category}
                  </span>
                  <span className="text-[9px] font-mono text-amber-400">{mode.badge}</span>
                </div>
                <div className="text-xs font-bold text-white tracking-tight line-clamp-1 font-heading">
                  {mode.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── MODE ACTIVE SUMMARY BANNER ────────────────────────────────────── */}
      <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-white/80 font-sans">
            <strong className="text-white font-heading">
              {SIM_MODES.find((m) => m.id === activeMode)?.label}:
            </strong>{' '}
            {SIM_MODES.find((m) => m.id === activeMode)?.summary}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3 font-mono text-[11px] text-white/50 shrink-0">
          <span>t = {simTime.toFixed(2)} s</span>
          <span>v_w = {waveSpeedDerived.toFixed(2)} m/s</span>
          <span>λ = {wavelength.toFixed(2)} m</span>
        </div>
      </div>

      {/* ── MAIN SIMULATION INTERFACE (CANVAS + CONTROLS) ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT / TOP: INTERACTIVE SVG VIEWPORT (7 Cols) */}
        <div className="lg:col-span-7 bg-[#040611] rounded-2xl border border-white/10 p-4 sm:p-5 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
          
          {/* MODE 1: TRANSVERSE WAVE EXPLORER */}
          {activeMode === 'transverse_wave' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Transverse Wave (Horizontal Propagation, Vertical Vibration)</span>
                <span className="text-white/50">Crest: +A | Trough: -A</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="30" y1="50" x2="480" y2="50" stroke="#f59e0b" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="30" y1="190" x2="480" y2="190" stroke="#f59e0b" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="2 2" />

                {/* Y labels */}
                <text x="10" y="54" fill="#f59e0b" fontSize="10" fontFamily="monospace">+A</text>
                <text x="10" y="124" fill="#ffffff" fillOpacity="0.4" fontSize="10" fontFamily="monospace">0</text>
                <text x="10" y="194" fill="#f59e0b" fontSize="10" fontFamily="monospace">-A</text>

                {(() => {
                  const points: string[] = [];
                  const k = (2 * Math.PI) / 200; // 200 px = 1 wavelength
                  const omega = 2 * Math.PI * frequency;

                  for (let px = 30; px <= 480; px += 2) {
                    const py = 120 - 70 * (amplitude / 0.04) * Math.sin(k * (px - 30) - omega * simTime);
                    points.push(`${px},${py}`);
                  }

                  // 7 highlighted medium particles oscillating strictly vertically
                  const particleIndices = [70, 130, 190, 250, 310, 370, 430];

                  return (
                    <>
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={points.join(' ')} />

                      {particleIndices.map((px) => {
                        const py = 120 - 70 * (amplitude / 0.04) * Math.sin(k * (px - 30) - omega * simTime);
                        return (
                          <g key={px}>
                            {/* Vertical oscillation track */}
                            <line x1={px} y1="50" x2={px} y2="190" stroke="#38bdf8" strokeOpacity="0.2" strokeDasharray="2 2" />
                            {/* Particle */}
                            <circle cx={px} cy={py} r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                          </g>
                        );
                      })}
                    </>
                  );
                })()}

                {/* Direction arrow */}
                <g transform="translate(250, 220)">
                  <line x1="-40" y1="0" x2="40" y2="0" stroke="#10b981" strokeWidth="2" />
                  <polygon points="40,0 32,-4 32,4" fill="#10b981" />
                  <text x="0" y="-6" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                    Wave Propagation Velocity (v_w) →
                  </text>
                </g>
              </svg>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                Notice: The blue dots oscillate <strong className="text-cyan-300">strictly vertically</strong> on their fixed vertical lines. No particle travels horizontally with the wave!
              </div>
            </div>
          )}

          {/* MODE 2: LONGITUDINAL SOUND WAVE */}
          {activeMode === 'longitudinal_wave' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Longitudinal Wave (Compressions & Rarefactions)</span>
                <span className="text-white/50">Displacement ξ ∥ Propagation v_w</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                <rect x="20" y="30" width="460" height="150" fill="#ffffff" fillOpacity="0.02" stroke="#ffffff" strokeOpacity="0.1" rx="6" />

                {(() => {
                  const layers = 35;
                  const dotsPerLayer = 8;
                  const k = (2 * Math.PI) / 220; // 220 px wavelength
                  const omega = 2 * Math.PI * frequency;

                  const elements: React.ReactNode[] = [];

                  for (let i = 0; i < layers; i++) {
                    const eqX = 35 + i * (430 / layers);
                    // Longitudinal displacement
                    const disp = 16 * (amplitude / 0.04) * Math.sin(k * (eqX - 35) - omega * simTime);
                    const curX = eqX + disp;

                    for (let j = 0; j < dotsPerLayer; j++) {
                      const curY = 45 + j * 17;
                      elements.push(
                        <circle
                          key={`${i}-${j}`}
                          cx={curX}
                          cy={curY}
                          r="2.5"
                          fill="#38bdf8"
                          fillOpacity={0.8}
                        />
                      );
                    }
                  }

                  return <>{elements}</>;
                })()}

                {/* Annotation labels */}
                <text x="140" y="210" fill="#f59e0b" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  Compression (High Pressure, y = 0)
                </text>
                <text x="360" y="210" fill="#06b6d4" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  Rarefaction (Low Pressure)
                </text>
              </svg>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-white/80">
                <strong className="text-amber-300">Exam Note:</strong> At a compression center, acoustic density and pressure are maximum, but particle displacement is ZERO.
              </div>
            </div>
          )}

          {/* MODE 3: PROGRESSIVE WAVE EQUATION EXPLORER */}
          {activeMode === 'progressive_wave_eq' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">y(x,t) = A sin(kx - ωt + φ)</span>
                <span className="text-white/50">u_p = -Aω cos(ψ), a_p = -ω² y</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-auto select-none">
                <line x1="30" y1="110" x2="480" y2="110" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />
                <line x1="250" y1="20" x2="250" y2="200" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="3 3" />

                {(() => {
                  const points: string[] = [];
                  const k = (2 * Math.PI) / 200;
                  const omega = 2 * Math.PI * frequency;

                  for (let px = 30; px <= 480; px += 2) {
                    const py = 110 - 65 * Math.sin(k * (px - 30) - omega * simTime + initialPhaseRad);
                    points.push(`${px},${py}`);
                  }

                  // Test point at x = 250
                  const probeY = 110 - 65 * Math.sin(k * (250 - 30) - omega * simTime + initialPhaseRad);
                  const probeV = -angularFreq * amplitude * Math.cos(k * (250 - 30) - omega * simTime + initialPhaseRad);

                  return (
                    <>
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={points.join(' ')} />
                      <circle cx="250" cy={probeY} r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                      {/* Velocity vector */}
                      <line
                        x1="250"
                        y1={probeY}
                        x2="250"
                        y2={probeY - probeV * 40}
                        stroke="#ef4444"
                        strokeWidth="3"
                      />
                    </>
                  );
                })()}

                <text x="250" y="215" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace">
                  Probe Particle at x = 2.5 m
                </text>
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Wave Number k: <span className="text-amber-300 font-bold">{waveNumber.toFixed(2)} rad/m</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Angular Freq ω: <span className="text-cyan-300 font-bold">{angularFreq.toFixed(2)} rad/s</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Max Particle Speed: <span className="text-emerald-300 font-bold">{(amplitude * angularFreq).toFixed(2)} m/s</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 4: WAVE DIRECTION COMPARISON (±ωt) */}
          {activeMode === 'wave_direction' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Right-Moving (kx - ωt) vs Left-Moving (kx + ωt)</span>
                <span className="text-white/50">Opposite Signs = Right | Same Signs = Left</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Upper Track: Right-moving */}
                <line x1="30" y1="65" x2="480" y2="65" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 2" />
                <text x="30" y="25" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  y1 = A sin(kx - ωt) [Travels to RIGHT →]
                </text>

                {/* Lower Track: Left-moving */}
                <line x1="30" y1="175" x2="480" y2="175" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 2" />
                <text x="30" y="135" fill="#06b6d4" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  y2 = A sin(kx + ωt) [Travels to LEFT ←]
                </text>

                {(() => {
                  const ptsRight: string[] = [];
                  const ptsLeft: string[] = [];
                  const k = (2 * Math.PI) / 180;
                  const omega = 2 * Math.PI * frequency;

                  for (let px = 30; px <= 480; px += 2) {
                    const pyR = 65 - 30 * Math.sin(k * (px - 30) - omega * simTime);
                    const pyL = 175 - 30 * Math.sin(k * (px - 30) + omega * simTime);
                    ptsRight.push(`${px},${pyR}`);
                    ptsLeft.push(`${px},${pyL}`);
                  }

                  return (
                    <>
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={ptsRight.join(' ')} />
                      <polyline fill="none" stroke="#06b6d4" strokeWidth="2.5" points={ptsLeft.join(' ')} />
                    </>
                  );
                })()}
              </svg>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                Rule: A constant phase point satisfies <InlineMath math="kx \mp \omega t = \text{const}" />. Taking time derivative gives <InlineMath math="\frac{dx}{dt} = \pm \frac{\omega}{k}" />. Hence the minus sign gives positive velocity!
              </div>
            </div>
          )}

          {/* MODE 5: STRETCHED STRING WAVE SPEED */}
          {activeMode === 'string_speed' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Stretched String Wave Speed: v = √(F_T / μ)</span>
                <span className="text-white/50">Tension F_T = {stringTension} N | μ = {linearDensityGrams} g/m</span>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white font-heading">Transverse Wave Speed:</span>
                  <span className="text-2xl font-bold font-mono text-emerald-400">
                    {stringSpeedDerived.toFixed(2)} m/s
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-white/70 border-t border-white/10 pt-3">
                  <div>Linear Mass Density (μ):</div>
                  <div className="text-white text-right font-bold">{muKg.toFixed(4)} kg/m</div>
                  <div>Wavelength at {frequency} Hz:</div>
                  <div className="text-amber-300 text-right font-bold">{stringWavelengthDerived.toFixed(3)} m</div>
                  <div>Tension Quadruple Test:</div>
                  <div className="text-cyan-300 text-right font-bold">4 × F_T → 2 × v_w</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-white/80">
                <strong className="text-amber-300">Key Rule:</strong> Increasing tension by 4× doubles speed. Increasing wire diameter by 2× increases μ by 4× (since <InlineMath math="\mu = \rho\pi r^2" />), which cuts speed in half!
              </div>
            </div>
          )}

          {/* MODE 6: SPEED OF SOUND IN GASES */}
          {activeMode === 'sound_speed_gas' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Laplace Sound Speed: v = √(γ R T / M_mol)</span>
                <span className="text-white/50">T = {gasTempKelvin.toFixed(1)} K ({(gasTempKelvin - 273.15).toFixed(1)} °C)</span>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white font-heading">Sound Speed in Gas:</span>
                  <span className="text-2xl font-bold font-mono text-cyan-400">
                    {soundSpeedDerived.toFixed(2)} m/s
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-white/70 border-t border-white/10 pt-3">
                  <div>Adiabatic Index (γ):</div>
                  <div className="text-white text-right font-bold">{gasGamma}</div>
                  <div>Molar Mass (M_mol):</div>
                  <div className="text-white text-right font-bold">{gasMolarMassGrams} g/mol</div>
                  <div>Sound Wavelength at {frequency} Hz:</div>
                  <div className="text-amber-300 text-right font-bold">{(soundSpeedDerived / frequency).toFixed(2)} m</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-white/80">
                <strong className="text-amber-300">Exam Trap:</strong> Sound speed is independent of gas pressure at constant temperature because doubling pressure doubles gas density proportionally!
              </div>
            </div>
          )}

          {/* MODE 7: SUPERPOSITION OF TWO WAVES */}
          {activeMode === 'superposition_waves' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Superposition: y_net(x,t) = y1 + y2</span>
                <span className="text-white/50">Phase Diff δ = {superPhaseDeg}°</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />

                {(() => {
                  const pts1: string[] = [];
                  const pts2: string[] = [];
                  const ptsSum: string[] = [];
                  const k = (2 * Math.PI) / 180;
                  const omega = 2 * Math.PI * frequency;

                  for (let px = 30; px <= 480; px += 2) {
                    const y1 = 40 * (amp1 / 0.03) * Math.sin(k * (px - 30) - omega * simTime);
                    const y2 = 40 * (amp2 / 0.03) * Math.sin(k * (px - 30) - omega * simTime + superPhaseRad);
                    const ySum = y1 + y2;

                    pts1.push(`${px},${120 - y1}`);
                    pts2.push(`${px},${120 - y2}`);
                    ptsSum.push(`${px},${120 - ySum}`);
                  }

                  return (
                    <>
                      <polyline fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" points={pts1.join(' ')} />
                      <polyline fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" points={pts2.join(' ')} />
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={ptsSum.join(' ')} />
                    </>
                  );
                })()}

                <text x="40" y="30" fill="#38bdf8" fontSize="10" fontFamily="monospace">Wave 1 (y1)</text>
                <text x="130" y="30" fill="#f43f5e" fontSize="10" fontFamily="monospace">Wave 2 (y2)</text>
                <text x="220" y="30" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">Resultant (y_R = y1 + y2)</text>
              </svg>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  Resultant Amplitude: <span className="text-amber-300 font-bold">{Math.sqrt(amp1 * amp1 + amp2 * amp2 + 2 * amp1 * amp2 * Math.cos(superPhaseRad)).toFixed(4)} m</span>
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  Interference Regime: <span className="text-emerald-300 font-bold">{superPhaseDeg === 0 ? 'Constructive' : superPhaseDeg === 180 ? 'Destructive' : 'Intermediate'}</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 8: CONSTRUCTIVE VS DESTRUCTIVE */}
          {activeMode === 'constructive_destructive' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Constructive (δ = 0) vs Destructive (δ = π)</span>
                <span className="text-white/50">A_max = A1 + A2 | A_min = |A1 - A2|</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                  <div className="text-xs font-bold font-mono text-emerald-400 uppercase">Constructive (δ = 0)</div>
                  <div className="text-xl font-bold font-mono text-white">
                    A_max = {(amp1 + amp2).toFixed(3)} m
                  </div>
                  <div className="text-xs font-mono text-white/70">
                    Intensity I_max ∝ (A1 + A2)² = {Math.pow(amp1 + amp2, 2).toFixed(5)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
                  <div className="text-xs font-bold font-mono text-rose-400 uppercase">Destructive (δ = π)</div>
                  <div className="text-xl font-bold font-mono text-white">
                    A_min = {Math.abs(amp1 - amp2).toFixed(3)} m
                  </div>
                  <div className="text-xs font-mono text-white/70">
                    Intensity I_min ∝ (A1 - A2)² = {Math.pow(Math.abs(amp1 - amp2), 2).toFixed(5)}
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                Notice: If A1 = A2, destructive interference gives <strong className="text-rose-400">COMPLETE SILENCE (A_min = 0)</strong>. If A1 ≠ A2, minimum amplitude is non-zero.
              </div>
            </div>
          )}

          {/* MODE 9: STANDING WAVE FORMATION */}
          {activeMode === 'standing_waves' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Standing Wave: 2A sin(kx) cos(ωt)</span>
                <span className="text-white/50">Nodes at n(λ/2) | Antinodes at (2n+1)(λ/4)</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />

                {(() => {
                  const points: string[] = [];
                  const envelopeUpper: string[] = [];
                  const envelopeLower: string[] = [];
                  const k = (2 * Math.PI) / 200; // 200 px = λ
                  const omega = 2 * Math.PI * frequency;

                  for (let px = 30; px <= 480; px += 2) {
                    const env = 70 * Math.abs(Math.sin(k * (px - 30)));
                    const py = 120 - 70 * Math.sin(k * (px - 30)) * Math.cos(omega * simTime);

                    points.push(`${px},${py}`);
                    envelopeUpper.push(`${px},${120 - env}`);
                    envelopeLower.push(`${px},${120 + env}`);
                  }

                  const nodePx = [30, 130, 230, 330, 430];
                  const antinodePx = [80, 180, 280, 380];

                  return (
                    <>
                      {/* Envelope bounds */}
                      <polyline fill="none" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="3 3" points={envelopeUpper.join(' ')} />
                      <polyline fill="none" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="3 3" points={envelopeLower.join(' ')} />
                      {/* Standing wave */}
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={points.join(' ')} />

                      {/* Nodes */}
                      {nodePx.map((nx) => (
                        <g key={nx}>
                          <circle cx={nx} cy="120" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
                          <text x={nx} y="140" fill="#ef4444" fontSize="9" textAnchor="middle" fontFamily="monospace">N</text>
                        </g>
                      ))}

                      {/* Antinodes */}
                      {antinodePx.map((ax) => (
                        <text key={ax} x={ax} y="40" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">A</text>
                      ))}
                    </>
                  );
                })()}
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Node Spacing: <span className="text-red-400 font-bold">λ/2 = {(wavelength / 2).toFixed(2)} m</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Antinode Spacing: <span className="text-emerald-400 font-bold">λ/2 = {(wavelength / 2).toFixed(2)} m</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Node-Antinode: <span className="text-amber-300 font-bold">λ/4 = {(wavelength / 4).toFixed(2)} m</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 10: FIXED-END REFLECTION */}
          {activeMode === 'fixed_end_reflection' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Fixed-End Reflection (Inverted Pulse, Δφ = π)</span>
                <span className="text-white/50">Rigid Clamp at x = L (Displacement = 0)</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="440" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
                {/* Rigid Wall */}
                <rect x="440" y="30" width="15" height="180" fill="#475569" stroke="#ffffff" strokeWidth="1" />
                <circle cx="440" cy="120" r="4" fill="#ef4444" />

                {(() => {
                  const points: string[] = [];
                  const pulsePos = (simTime * 120) % 700;

                  for (let px = 30; px <= 440; px += 2) {
                    let disp = 0;
                    // Incident pulse moving right
                    const distInc = px - (pulsePos - 150);
                    if (Math.abs(distInc) < 60) {
                      disp += 55 * Math.cos((distInc / 60) * (Math.PI / 2));
                    }
                    // Reflected pulse moving left (inverted!)
                    const distRefl = (440 - px) - (pulsePos - 440);
                    if (pulsePos > 350 && Math.abs(distRefl) < 60) {
                      disp -= 55 * Math.cos((distRefl / 60) * (Math.PI / 2));
                    }
                    points.push(`${px},${120 - disp}`);
                  }

                  return <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={points.join(' ')} />;
                })()}

                <text x="440" y="25" fill="#ef4444" fontSize="10" textAnchor="middle" fontFamily="monospace">Fixed End Node</text>
              </svg>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                Notice: An incident upward crest reflects as a <strong className="text-red-400">DOWNWARD TROUGH</strong>. Net displacement at the rigid wall remains identically zero!
              </div>
            </div>
          )}

          {/* MODE 11: FREE-END REFLECTION */}
          {activeMode === 'free_end_reflection' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Free-End Reflection (Upright Pulse, Δφ = 0)</span>
                <span className="text-white/50">Frictionless Ring at x = L (Slope = 0)</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="440" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
                {/* Vertical Pole */}
                <line x1="440" y1="20" x2="440" y2="200" stroke="#94a3b8" strokeWidth="3" />

                {(() => {
                  const points: string[] = [];
                  const pulsePos = (simTime * 120) % 700;
                  let ringY = 120;

                  for (let px = 30; px <= 440; px += 2) {
                    let disp = 0;
                    // Incident pulse moving right
                    const distInc = px - (pulsePos - 150);
                    if (Math.abs(distInc) < 60) {
                      disp += 55 * Math.cos((distInc / 60) * (Math.PI / 2));
                    }
                    // Reflected pulse moving left (upright!)
                    const distRefl = (440 - px) - (pulsePos - 440);
                    if (pulsePos > 350 && Math.abs(distRefl) < 60) {
                      disp += 55 * Math.cos((distRefl / 60) * (Math.PI / 2));
                    }
                    if (px >= 438) ringY = 120 - disp;
                    points.push(`${px},${120 - disp}`);
                  }

                  return (
                    <>
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={points.join(' ')} />
                      {/* Sliding Ring */}
                      <circle cx="440" cy={ringY} r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                    </>
                  );
                })()}

                <text x="440" y="15" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace">Free End Antinode</text>
              </svg>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                Notice: An incident upward crest reflects as an <strong className="text-emerald-400">UPWARD CREST (no inversion)</strong>. The ring excursion reaches twice the incident amplitude (2A).
              </div>
            </div>
          )}

          {/* MODE 12: REFLECTION SIDE-BY-SIDE COMPARISON */}
          {activeMode === 'reflection_comparison' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Reflection Comparison: Fixed vs Free Boundary</span>
                <span className="text-white/50">Phase Reversal π vs Zero Phase Reversal</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
                  <div className="font-bold text-red-400 uppercase">Fixed End (Rigid)</div>
                  <div className="text-white">Δφ = π radians (180°)</div>
                  <div className="text-white/70">Reflected pulse is INVERTED</div>
                  <div className="text-amber-300">Displacement NODE at boundary</div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                  <div className="font-bold text-emerald-400 uppercase">Free End (Open)</div>
                  <div className="text-white">Δφ = 0 radians (0°)</div>
                  <div className="text-white/70">Reflected pulse is UPRIGHT</div>
                  <div className="text-cyan-300">Displacement ANTINODE at boundary</div>
                </div>
              </div>
            </div>
          )}

          {/* MODE 13: BEAT FREQUENCY EXPLORER */}
          {activeMode === 'beat_frequency' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Beats: f1 = {freq1} Hz, f2 = {freq2} Hz</span>
                <span className="text-white/50">Beat Freq fb = |f1 - f2| = {beatFreq} Hz</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                <line x1="30" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />

                {(() => {
                  const points: string[] = [];
                  const envUp: string[] = [];
                  const envDown: string[] = [];
                  const totalTime = 2.0; // 2 seconds sweep

                  for (let px = 30; px <= 480; px += 2) {
                    const t = ((px - 30) / 450) * totalTime;
                    const env = 65 * Math.abs(Math.cos(Math.PI * (freq1 - freq2) * t));
                    const y = 65 * Math.cos(Math.PI * (freq1 - freq2) * t) * Math.sin(Math.PI * (freq1 + freq2) * t);

                    points.push(`${px},${120 - y}`);
                    envUp.push(`${px},${120 - env}`);
                    envDown.push(`${px},${120 + env}`);
                  }

                  return (
                    <>
                      <polyline fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 2" points={envUp.join(' ')} />
                      <polyline fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 2" points={envDown.join(' ')} />
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="2" points={points.join(' ')} />
                    </>
                  );
                })()}

                <text x="40" y="30" fill="#f59e0b" fontSize="10" fontFamily="monospace">Beat Waveform with Slow Envelope</text>
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Beat Frequency: <span className="text-amber-300 font-bold">{beatFreq.toFixed(1)} Hz</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Beat Period: <span className="text-cyan-300 font-bold">{beatPeriod.toFixed(3)} s</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Carrier Pitch: <span className="text-emerald-300 font-bold">{carrierFreq.toFixed(1)} Hz</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 14: BEAT INTENSITY & TUNING */}
          {activeMode === 'beat_intensity' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Acoustic Beat Tuning & Modification</span>
                <span className="text-white/50">Carrier Pitch = {carrierFreq} Hz</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="font-bold text-amber-300 uppercase">Wax Loading Rule</div>
                  <div className="text-white">Prong loaded with wax → mass ↑</div>
                  <div className="text-red-400 font-bold">Frequency strictly DECREASES (f ↓)</div>
                  <div className="text-white/60">If beat rate drops, unknown was HIGHER.</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="font-bold text-emerald-300 uppercase">Filing Rule</div>
                  <div className="text-white">Prong filed / scraped → mass ↓</div>
                  <div className="text-emerald-400 font-bold">Frequency strictly INCREASES (f ↑)</div>
                  <div className="text-white/60">If beat rate drops, unknown was LOWER.</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT: CONTROLS & DEDICATED SOLVER PARAMETERS (5 Cols) */}
        <div className="lg:col-span-5 bg-[#040611] rounded-2xl border border-white/10 p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              Parameters & Solver Controls
            </span>
            <span className="text-[10px] font-mono text-white/40">Live Reactive State</span>
          </div>

          {/* MODE-SPECIFIC CONTROLS */}
          {(['transverse_wave', 'longitudinal_wave', 'progressive_wave_eq', 'wave_direction', 'standing_waves', 'fixed_end_reflection', 'free_end_reflection', 'reflection_comparison'].includes(activeMode)) && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Displacement Amplitude (A):</span>
                  <span className="text-amber-300 font-bold">{(amplitude * 100).toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.08"
                  step="0.005"
                  value={amplitude}
                  onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Frequency (f):</span>
                  <span className="text-cyan-300 font-bold">{frequency.toFixed(1)} Hz</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={frequency}
                  onChange={(e) => setFrequency(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Wavelength (λ):</span>
                  <span className="text-emerald-300 font-bold">{wavelength.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="2.5"
                  step="0.1"
                  value={wavelength}
                  onChange={(e) => setWavelength(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Initial Phase (φ):</span>
                  <span className="text-purple-300 font-bold">{initialPhaseDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={initialPhaseDeg}
                  onChange={(e) => setInitialPhaseDeg(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* String Speed Controls */}
          {activeMode === 'string_speed' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">String Tension (F_T):</span>
                  <span className="text-amber-300 font-bold">{stringTension} N</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={stringTension}
                  onChange={(e) => setStringTension(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Linear Density (μ):</span>
                  <span className="text-cyan-300 font-bold">{linearDensityGrams} g/m</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="2"
                  value={linearDensityGrams}
                  onChange={(e) => setLinearDensityGrams(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Sound Speed in Gas Controls */}
          {activeMode === 'sound_speed_gas' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Absolute Temperature (T):</span>
                  <span className="text-amber-300 font-bold">{gasTempKelvin.toFixed(1)} K</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="500"
                  step="5"
                  value={gasTempKelvin}
                  onChange={(e) => setGasTempKelvin(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-white/50">Gas Preset:</span>
                <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono">
                  {[
                    { name: 'Air (N2/O2)', gamma: 1.40, M: 28.97 },
                    { name: 'Helium (He)', gamma: 1.67, M: 4.00 },
                    { name: 'Carbon Dioxide', gamma: 1.30, M: 44.01 }
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => {
                        setGasGamma(preset.gamma);
                        setGasMolarMassGrams(preset.M);
                      }}
                      className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/80 cursor-pointer"
                    >
                      <div>{preset.name}</div>
                      <div className="text-[9px] opacity-70">{preset.M} g/mol</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Superposition Controls */}
          {(['superposition_waves', 'constructive_destructive'].includes(activeMode)) && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Amplitude 1 (A1):</span>
                  <span className="text-cyan-300 font-bold">{(amp1 * 100).toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.06"
                  step="0.005"
                  value={amp1}
                  onChange={(e) => setAmp1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Amplitude 2 (A2):</span>
                  <span className="text-rose-300 font-bold">{(amp2 * 100).toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.06"
                  step="0.005"
                  value={amp2}
                  onChange={(e) => setAmp2(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Phase Difference (δ):</span>
                  <span className="text-amber-300 font-bold">{superPhaseDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={superPhaseDeg}
                  onChange={(e) => setSuperPhaseDeg(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Beats Controls */}
          {(['beat_frequency', 'beat_intensity'].includes(activeMode)) && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Source 1 Frequency (f1):</span>
                  <span className="text-cyan-300 font-bold">{freq1.toFixed(1)} Hz</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="0.5"
                  value={freq1}
                  onChange={(e) => setFreq1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Source 2 Frequency (f2):</span>
                  <span className="text-amber-300 font-bold">{freq2.toFixed(1)} Hz</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="0.5"
                  value={freq2}
                  onChange={(e) => setFreq2(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* DYNAMIC MATHEMATICAL SUMMARY CARD */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs font-mono">
            <div className="text-amber-400 font-bold border-b border-white/10 pb-1.5">
              Live Wave Quantities
            </div>
            <div className="grid grid-cols-2 gap-y-1 text-white/70">
              <div>Phase Velocity (v_w):</div>
              <div className="text-white text-right font-bold">{waveSpeedDerived.toFixed(2)} m/s</div>
              <div>Angular Wave Number (k):</div>
              <div className="text-white text-right font-bold">{waveNumber.toFixed(2)} rad/m</div>
              <div>Angular Frequency (ω):</div>
              <div className="text-amber-300 text-right font-bold">{angularFreq.toFixed(2)} rad/s</div>
              <div>Time Period (T):</div>
              <div className="text-cyan-300 text-right font-bold">{(1 / frequency).toFixed(3)} s</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
