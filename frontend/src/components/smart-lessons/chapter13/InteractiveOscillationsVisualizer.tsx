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

export type OscillationsSimMode =
  | 'shm_kinematics'
  | 'circular_projection'
  | 'phase_space_orbit'
  | 'spring_oscillator'
  | 'vertical_spring'
  | 'spring_combinations'
  | 'energy_conservation'
  | 'energy_time_doubling'
  | 'simple_pendulum'
  | 'pendulum_exact_vs_approx'
  | 'seconds_pendulum'
  | 'periodic_vs_shm';

interface SimModeInfo {
  id: OscillationsSimMode;
  label: string;
  category: string;
  badge: string;
  summary: string;
}

const SIM_MODES: SimModeInfo[] = [
  {
    id: 'shm_kinematics',
    label: '1. x(t), v(t), a(t) Waveforms',
    category: 'Kinematics',
    badge: 'Phase Shifts',
    summary: 'Synchronized waveforms showing π/2 and π phase leads among displacement, velocity, and acceleration.'
  },
  {
    id: 'circular_projection',
    label: '2. Reference Circle Phasor',
    category: 'Kinematics',
    badge: 'UCM Projection',
    summary: 'Diameter projection of Uniform Circular Motion generating Simple Harmonic Motion.'
  },
  {
    id: 'phase_space_orbit',
    label: '3. v-x Phase Space Orbit',
    category: 'Dynamics',
    badge: 'Trajectory Ellipse',
    summary: 'Closed clockwise phase trajectory showing maximum velocity at equilibrium and zero velocity at extrema.'
  },
  {
    id: 'spring_oscillator',
    label: '4. Horizontal Spring-Mass',
    category: 'Forces',
    badge: 'Hooke\'s Law',
    summary: 'Hooke\'s law restoring force F = -kx and acceleration a = -kx/m in a horizontal frictionless oscillator.'
  },
  {
    id: 'vertical_spring',
    label: '5. Vertical Spring Shift',
    category: 'Forces',
    badge: 'Equilibrium Shift',
    summary: 'Static gravity shift ΔL_eq = mg/k with perfectly invariant oscillation period T = 2π√(m/k).'
  },
  {
    id: 'spring_combinations',
    label: '6. Series & Parallel Springs',
    category: 'Forces',
    badge: 'Effective Stiffness',
    summary: 'Compare series (1/k_eff = 1/k_1 + 1/k_2) vs parallel (k_eff = k_1 + k_2) and spring cutting (k\' = nk).'
  },
  {
    id: 'energy_conservation',
    label: '7. Energy vs Displacement',
    category: 'Energy',
    badge: 'Parabolic Curves',
    summary: 'Quadratic potential U(x) and inverted kinetic K(x) intersecting at x = ±A/√2 where K = U = E/2.'
  },
  {
    id: 'energy_time_doubling',
    label: '8. Energy Frequency 2ω',
    category: 'Energy',
    badge: '2f Frequency',
    summary: 'Sin²(ωt) and cos²(ωt) oscillate at twice the mechanical frequency (2ω, period T/2) around average E/2.'
  },
  {
    id: 'simple_pendulum',
    label: '9. Simple Pendulum Isochronism',
    category: 'Pendulum',
    badge: 'Small-Angle Regime',
    summary: 'Isochronous small-angle oscillations T = 2π√(L/g) independent of bob mass m and amplitude θ_0.'
  },
  {
    id: 'pendulum_exact_vs_approx',
    label: '10. Exact vs Approx Pendulum',
    category: 'Pendulum',
    badge: 'Borda Expansion',
    summary: 'Restoring torque -mgL sin θ vs -mgL θ and non-linear period lengthening for large amplitudes.'
  },
  {
    id: 'seconds_pendulum',
    label: '11. Seconds Pendulum & Clock',
    category: 'Pendulum',
    badge: 'Gravimetry & Heat',
    summary: 'T = 2.0 s standard length L ≈ 0.993 m, thermal expansion time loss, and altitude clock drift.'
  },
  {
    id: 'periodic_vs_shm',
    label: '12. Journey Times & Non-Uniform',
    category: 'Kinematics',
    badge: 'T/12 vs T/6',
    summary: 'Non-uniform speed in SHM: center-to-half takes T/12, while half-to-extreme takes T/6.'
  }
];

export function InteractiveOscillationsVisualizer() {
  const [activeMode, setActiveMode] = useState<OscillationsSimMode>('shm_kinematics');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [simTime, setSimTime] = useState<number>(0);

  // Common physics parameters
  const [amplitude, setAmplitude] = useState<number>(0.10); // in meters (10 cm)
  const [mass, setMass] = useState<number>(0.50); // in kg
  const [stiffness, setStiffness] = useState<number>(20); // in N/m
  const [phaseAngleDeg, setPhaseAngleDeg] = useState<number>(0); // in degrees
  const [gravity, setGravity] = useState<number>(9.80); // in m/s^2
  const [pendulumLength, setPendulumLength] = useState<number>(1.00); // in meters
  const [pendulumAngleDeg, setPendulumAngleDeg] = useState<number>(15); // in degrees

  // Spring combinations parameters
  const [k1, setK1] = useState<number>(20);
  const [k2, setK2] = useState<number>(30);
  const [cutParts, setCutParts] = useState<number>(3); // n

  // Thermal pendulum parameter
  const [tempDelta, setTempDelta] = useState<number>(10); // deg C
  const [alphaExpansion, setAlphaExpansion] = useState<number>(1.2e-5); // per deg C (steel/brass)

  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Derived quantities
  const omegaSpring = useMemo(() => Math.sqrt(stiffness / mass), [stiffness, mass]);
  const periodSpring = useMemo(() => (2 * Math.PI) / omegaSpring, [omegaSpring]);
  const freqSpring = useMemo(() => 1 / periodSpring, [periodSpring]);

  const omegaPendulum = useMemo(() => Math.sqrt(gravity / pendulumLength), [gravity, pendulumLength]);
  const periodPendulumSmall = useMemo(() => 2 * Math.PI * Math.sqrt(pendulumLength / gravity), [pendulumLength, gravity]);

  // Animation loop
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
    setAmplitude(0.10);
    setMass(0.50);
    setStiffness(20);
    setPhaseAngleDeg(0);
    setGravity(9.80);
    setPendulumLength(1.00);
    setPendulumAngleDeg(15);
    setK1(20);
    setK2(30);
    setCutParts(3);
    setTempDelta(10);
  };

  const phaseRad = (phaseAngleDeg * Math.PI) / 180;

  // Instantaneous spring oscillator state
  const currentPhase = (omegaSpring * simTime + phaseRad) % (2 * Math.PI);
  const currentX = amplitude * Math.cos(omegaSpring * simTime + phaseRad);
  const currentV = -amplitude * omegaSpring * Math.sin(omegaSpring * simTime + phaseRad);
  const currentA = -amplitude * omegaSpring * omegaSpring * Math.cos(omegaSpring * simTime + phaseRad);
  const currentF = -stiffness * currentX;

  const currentU = 0.5 * stiffness * currentX * currentX;
  const currentK = 0.5 * mass * currentV * currentV;
  const currentE = 0.5 * stiffness * amplitude * amplitude;

  // Pendulum angle in radians
  const theta0Rad = (pendulumAngleDeg * Math.PI) / 180;
  const currentTheta = theta0Rad * Math.cos(omegaPendulum * simTime);

  // Exact vs Borda period
  const bordaPeriod = periodPendulumSmall * (1 + 0.25 * Math.sin(theta0Rad / 2) * Math.sin(theta0Rad / 2));
  const bordaPercentError = ((bordaPeriod - periodPendulumSmall) / periodPendulumSmall) * 100;

  return (
    <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#080C1F] border border-amber-500/30 shadow-2xl space-y-6 text-white font-sans">
      {/* ── HEADER ───────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-amber-400" />
              Interactive Oscillations Laboratory
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              12 High-Precision Simulation Modes
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
            Simple Harmonic Motion & Pendulum Dynamics
          </h3>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl font-sans">
            Explore phase relationships, Hooke&apos;s restoring force, equilibrium gravity shifts, energy frequency doubling (<InlineMath math="2\omega" />), and pendulum isochronism with real-time interactive physics solvers.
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

      {/* ── 12 SIMULATION MODE PILL SELECTOR ──────────────────────────────── */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono text-white/50">
          <span className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>Select Active Simulation Mode:</span>
          </span>
          <span className="text-amber-400 font-bold">Mode {SIM_MODES.findIndex((m) => m.id === activeMode) + 1} of 12</span>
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
          <span>T = {periodSpring.toFixed(3)} s</span>
          <span>ω = {omegaSpring.toFixed(2)} rad/s</span>
        </div>
      </div>

      {/* ── MAIN SIMULATION INTERFACE (CANVAS + CONTROLS) ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT / TOP: INTERACTIVE SVG VIEWPORT (7 Cols) */}
        <div className="lg:col-span-7 bg-[#040611] rounded-2xl border border-white/10 p-4 sm:p-5 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden">
          
          {/* MODE 1: x(t), v(t), a(t) SYNCHRONIZED WAVEFORMS */}
          {activeMode === 'shm_kinematics' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Synchronized Kinematic Waves (0 to 2T)</span>
                <span className="text-white/50">Displacement leads Velocity by -π/2, leads Acceleration by -π</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto overflow-visible select-none">
                <defs>
                  <linearGradient id="gridGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {/* Background & Axes */}
                <rect x="0" y="0" width="500" height="240" fill="url(#gridGrad)" rx="8" />
                <line x1="50" y1="50" x2="480" y2="50" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="3 3" />
                <line x1="50" y1="120" x2="480" y2="120" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="3 3" />
                <line x1="50" y1="190" x2="480" y2="190" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="3 3" />
                <line x1="50" y1="10" x2="50" y2="230" stroke="#ffffff" strokeOpacity="0.3" />

                {/* Y-axis Labels */}
                <text x="15" y="54" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">x(t)</text>
                <text x="15" y="124" fill="#06b6d4" fontSize="11" fontFamily="monospace" fontWeight="bold">v(t)</text>
                <text x="15" y="194" fill="#ef4444" fontSize="11" fontFamily="monospace" fontWeight="bold">a(t)</text>

                {/* Waveforms over 2 cycles */}
                {(() => {
                  const pointsX: string[] = [];
                  const pointsV: string[] = [];
                  const pointsA: string[] = [];
                  const totalT = 2 * periodSpring;
                  for (let i = 0; i <= 200; i++) {
                    const t = (i / 200) * totalT;
                    const px = 50 + (i / 200) * 420;
                    const valX = Math.cos(omegaSpring * t + phaseRad);
                    const valV = -Math.sin(omegaSpring * t + phaseRad);
                    const valA = -Math.cos(omegaSpring * t + phaseRad);

                    pointsX.push(`${px},${50 - valX * 30}`);
                    pointsV.push(`${px},${120 - valV * 30}`);
                    pointsA.push(`${px},${190 - valA * 30}`);
                  }

                  // Current time marker
                  const cycleProgress = (simTime % totalT) / totalT;
                  const currentMarkerPx = 50 + cycleProgress * 420;
                  const curValX = 50 - Math.cos(omegaSpring * simTime + phaseRad) * 30;
                  const curValV = 120 - (-Math.sin(omegaSpring * simTime + phaseRad)) * 30;
                  const curValA = 190 - (-Math.cos(omegaSpring * simTime + phaseRad)) * 30;

                  return (
                    <>
                      {/* Waveform Polylines */}
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={pointsX.join(' ')} />
                      <polyline fill="none" stroke="#06b6d4" strokeWidth="2" points={pointsV.join(' ')} />
                      <polyline fill="none" stroke="#ef4444" strokeWidth="2" points={pointsA.join(' ')} />

                      {/* Vertical Time Sweep Line */}
                      <line x1={currentMarkerPx} y1="15" x2={currentMarkerPx} y2="225" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 2" />

                      {/* Dynamic Points on Curves */}
                      <circle cx={currentMarkerPx} cy={curValX} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx={currentMarkerPx} cy={curValV} r="4" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx={currentMarkerPx} cy={curValA} r="4" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
                    </>
                  );
                })()}

                {/* Grid Markers */}
                <text x="50" y="235" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">0</text>
                <text x="155" y="235" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">T/2</text>
                <text x="260" y="235" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">T</text>
                <text x="365" y="235" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">3T/2</text>
                <text x="470" y="235" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">2T</text>
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300">
                  x = {(currentX * 100).toFixed(1)} cm
                </div>
                <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                  v = {currentV.toFixed(2)} m/s
                </div>
                <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-300">
                  a = {currentA.toFixed(2)} m/s²
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: CIRCULAR MOTION PROJECTION & PHASOR */}
          {activeMode === 'circular_projection' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Reference Circle & Diameter Projection</span>
                <span className="text-white/50">Radius A = {(amplitude * 100).toFixed(0)} cm, ω = {omegaSpring.toFixed(1)} rad/s</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Reference circle centered at (150, 120), radius R = 85 */}
                <circle cx="150" cy="120" r="85" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="45" y1="120" x2="255" y2="120" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <line x1="150" y1="15" x2="150" y2="225" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2 2" />

                {(() => {
                  const angle = omegaSpring * simTime + phaseRad;
                  const px = 150 + 85 * Math.cos(angle);
                  const py = 120 - 85 * Math.sin(angle); // Screen Y inverted
                  const projX = px;
                  const projY = 120;

                  return (
                    <>
                      {/* Phasor arm */}
                      <line x1="150" y1="120" x2={px} y2={py} stroke="#f59e0b" strokeWidth="2.5" />
                      <circle cx="150" cy="120" r="4" fill="#ffffff" />
                      <circle cx={px} cy={py} r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />

                      {/* Projection drop line */}
                      <line x1={px} y1={py} x2={projX} y2={projY} stroke="#ffffff" strokeOpacity="0.5" strokeDasharray="3 3" />
                      <circle cx={projX} cy={projY} r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2" />

                      {/* Velocity vector on circle */}
                      <line
                        x1={px}
                        y1={py}
                        x2={px - 40 * Math.sin(angle)}
                        y2={py - 40 * Math.cos(angle)}
                        stroke="#06b6d4"
                        strokeWidth="2"
                        markerEnd="url(#arrow)"
                      />

                      {/* Right side projection rail */}
                      <rect x="290" y="105" width="180" height="30" rx="4" fill="#ffffff" fillOpacity="0.05" stroke="#ffffff" strokeOpacity="0.1" />
                      <line x1="380" y1="95" x2="380" y2="145" stroke="#ffffff" strokeOpacity="0.3" strokeDasharray="2 2" />
                      {/* Projected SHM mass */}
                      <rect
                        x={380 + (currentX / amplitude) * 70 - 12}
                        y="110"
                        width="24"
                        height="20"
                        rx="4"
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </>
                  );
                })()}

                {/* Text Labels */}
                <text x="150" y="225" fill="#ffffff" fillOpacity="0.5" fontSize="10" textAnchor="middle" fontFamily="monospace">
                  Reference Circle in UCM
                </text>
                <text x="380" y="160" fill="#10b981" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  SHM Projection x = A cos(ωt + φ)
                </text>
              </svg>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono flex items-center justify-between">
                <span>Phase Angle: {((currentPhase * 180) / Math.PI).toFixed(0)}°</span>
                <span>x(t) = {(currentX * 100).toFixed(1)} cm</span>
                <span>vx = {currentV.toFixed(2)} m/s</span>
              </div>
            </div>
          )}

          {/* MODE 3: v-x PHASE SPACE ORBIT */}
          {activeMode === 'phase_space_orbit' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Phase Space Trajectory (Clockwise Orbit)</span>
                <span className="text-white/50">Equation: (x/A)² + (v/v_max)² = 1</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Axes */}
                <line x1="50" y1="120" x2="450" y2="120" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <line x1="250" y1="20" x2="250" y2="220" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <text x="460" y="124" fill="#ffffff" fontSize="11" fontFamily="monospace">x</text>
                <text x="254" y="25" fill="#06b6d4" fontSize="11" fontFamily="monospace">v</text>

                {/* Ellipse orbit */}
                <ellipse cx="250" cy="120" rx="140" ry="75" fill="none" stroke="#f59e0b" strokeWidth="2.5" />

                {/* Orbit directions arrows */}
                <path d="M 250 45 L 260 41 L 260 49 Z" fill="#f59e0b" />
                <path d="M 250 195 L 240 191 L 240 199 Z" fill="#f59e0b" />

                {/* Extrema labels */}
                <text x="395" y="136" fill="#ffffff" fillOpacity="0.6" fontSize="9" fontFamily="monospace">+A</text>
                <text x="95" y="136" fill="#ffffff" fillOpacity="0.6" fontSize="9" fontFamily="monospace">-A</text>
                <text x="258" y="50" fill="#06b6d4" fontSize="9" fontFamily="monospace">+v_max</text>
                <text x="258" y="198" fill="#06b6d4" fontSize="9" fontFamily="monospace">-v_max</text>

                {(() => {
                  const px = 250 + (currentX / amplitude) * 140;
                  const vmax = amplitude * omegaSpring;
                  const py = 120 - (currentV / vmax) * 75;

                  return (
                    <>
                      {/* Current State Point */}
                      <circle cx={px} cy={py} r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                      <line x1="250" y1="120" x2={px} y2={py} stroke="#10b981" strokeOpacity="0.4" strokeDasharray="3 3" />
                    </>
                  );
                })()}
              </svg>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  Normalized Radius: {Math.sqrt(Math.pow(currentX / amplitude, 2) + Math.pow(currentV / (amplitude * omegaSpring), 2)).toFixed(3)} (= 1.000)
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10 text-amber-300">
                  Clockwise rotation is an invariant of convention v = dx/dt.
                </div>
              </div>
            </div>
          )}

          {/* MODE 4: HORIZONTAL SPRING-MASS */}
          {activeMode === 'spring_oscillator' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Frictionless Horizontal Spring-Mass</span>
                <span className="text-white/50">F = -kx, a = -(k/m)x</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-auto select-none">
                {/* Rigid Wall */}
                <rect x="30" y="30" width="15" height="150" fill="#334155" />
                <line x1="45" y1="30" x2="45" y2="180" stroke="#ffffff" strokeWidth="2" />
                {/* Floor */}
                <line x1="45" y1="180" x2="470" y2="180" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />

                {/* Equilibrium marker */}
                <line x1="250" y1="60" x2="250" y2="180" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="3 3" />
                <text x="250" y="50" fill="#ffffff" fillOpacity="0.4" fontSize="10" textAnchor="middle" fontFamily="monospace">x = 0</text>

                {(() => {
                  const blockWidth = 50;
                  const blockHeight = 40;
                  const blockCenterX = 250 + (currentX / amplitude) * 120;
                  const blockLeft = blockCenterX - blockWidth / 2;

                  // Generate spring coils
                  const coilCount = 14;
                  const startX = 45;
                  const endX = blockLeft;
                  const springLength = endX - startX;
                  const step = springLength / coilCount;

                  const springPoints: string[] = [`${startX},150`];
                  for (let i = 1; i < coilCount; i++) {
                    const cx = startX + i * step;
                    const cy = i % 2 === 0 ? 138 : 162;
                    springPoints.push(`${cx},${cy}`);
                  }
                  springPoints.push(`${endX},150`);

                  return (
                    <>
                      {/* Spring Coils */}
                      <polyline fill="none" stroke="#94a3b8" strokeWidth="3" points={springPoints.join(' ')} />

                      {/* Mass Block */}
                      <rect
                        x={blockLeft}
                        y="140"
                        width={blockWidth}
                        height={blockHeight}
                        rx="6"
                        fill="#f59e0b"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <text x={blockCenterX} y="165" fill="#000000" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                        {mass} kg
                      </text>

                      {/* Restoring Force Vector */}
                      {Math.abs(currentF) > 0.05 && (
                        <line
                          x1={blockCenterX}
                          y1="120"
                          x2={blockCenterX + (currentF > 0 ? 50 : -50)}
                          y2="120"
                          stroke="#ef4444"
                          strokeWidth="3"
                        />
                      )}
                    </>
                  );
                })()}
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Restoring Force: <span className="text-red-400 font-bold">{currentF.toFixed(2)} N</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Stiffness: <span className="text-amber-300 font-bold">{stiffness} N/m</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Period: <span className="text-emerald-300 font-bold">{periodSpring.toFixed(3)} s</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 5: VERTICAL SPRING EQUILIBRIUM SHIFT */}
          {activeMode === 'vertical_spring' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Vertical Spring Shift (Gravity Independence)</span>
                <span className="text-white/50">ΔL_eq = mg/k, T = 2π√(m/k)</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Ceiling */}
                <rect x="50" y="15" width="400" height="10" fill="#334155" />

                {/* Unstretched reference */}
                <line x1="80" y1="25" x2="80" y2="90" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="80" cy="90" r="4" fill="#94a3b8" />
                <text x="80" y="105" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Unstretched (L0)</text>

                {/* Equilibrium Line */}
                {(() => {
                  const deltaLeq = (mass * gravity) / stiffness; // in meters
                  const eqY = 110 + deltaLeq * 100;
                  const massY = eqY + (currentX / amplitude) * 45;

                  return (
                    <>
                      <line x1="150" y1={eqY} x2="450" y2={eqY} stroke="#10b981" strokeDasharray="4 3" strokeWidth="1.5" />
                      <text x="460" y={eqY + 4} fill="#10b981" fontSize="10" fontFamily="monospace">New Eq (mg = kΔL)</text>

                      {/* Spring Coils */}
                      <path
                        d={`M 250 25 Q 235 45 250 65 Q 265 85 250 105 Q 235 125 250 ${massY - 20}`}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="3"
                      />

                      {/* Hanging Mass */}
                      <rect
                        x="230"
                        y={massY - 20}
                        width="40"
                        height="35"
                        rx="4"
                        fill="#38bdf8"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text x="250" y={massY} fill="#000000" fontSize="10" fontWeight="bold" textAnchor="middle">
                        {mass} kg
                      </text>

                      {/* Gravitational force vs Spring force arrows */}
                      <line x1="285" y1={massY} x2="285" y2={massY + 30} stroke="#ef4444" strokeWidth="2" />
                      <text x="295" y={massY + 25} fill="#ef4444" fontSize="9" fontFamily="monospace">mg</text>
                      <line x1="285" y1={massY} x2="285" y2={massY - 30} stroke="#10b981" strokeWidth="2" />
                      <text x="295" y={massY - 15} fill="#10b981" fontSize="9" fontFamily="monospace">k(ΔL+x)</text>
                    </>
                  );
                })()}
              </svg>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-white/80">
                <strong className="text-amber-300 font-heading">Key Concept:</strong> Gravity only shifts the center of oscillation downward by <InlineMath math="\Delta L_{\text{eq}} = mg/k = {((mass * gravity) / stiffness).toFixed(3)} \text{ m}" />. The frequency and time period (<InlineMath math="T = 2\pi\sqrt{m/k}" />) remain <strong>completely independent of g</strong>!
              </div>
            </div>
          )}

          {/* MODE 6: SERIES VS PARALLEL SPRINGS */}
          {activeMode === 'spring_combinations' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Spring Combinations & Spring Cutting</span>
                <span className="text-white/50">Series: 1/k_s = 1/k_1 + 1/k_2 | Parallel: k_p = k_1 + k_2</span>
              </div>
              {(() => {
                const kSeries = (k1 * k2) / (k1 + k2);
                const kParallel = k1 + k2;
                const tSeries = 2 * Math.PI * Math.sqrt(mass / kSeries);
                const tParallel = 2 * Math.PI * Math.sqrt(mass / kParallel);
                const kCut = k1 * cutParts;
                const tCut = 2 * Math.PI * Math.sqrt(mass / kCut);

                return (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      {/* Series Box */}
                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-cyan-400 font-bold font-heading">Series Combination</span>
                          <span className="text-[10px] font-mono text-white/50">Same Force, Added Δx</span>
                        </div>
                        <div className="text-lg font-bold font-mono text-white">
                          k_series = {kSeries.toFixed(2)} N/m
                        </div>
                        <div className="text-xs font-mono text-white/70">
                          Period T_s = {tSeries.toFixed(3)} s
                        </div>
                      </div>

                      {/* Parallel Box */}
                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-amber-400 font-bold font-heading">Parallel Combination</span>
                          <span className="text-[10px] font-mono text-white/50">Same Δx, Added Force</span>
                        </div>
                        <div className="text-lg font-bold font-mono text-white">
                          k_parallel = {kParallel.toFixed(2)} N/m
                        </div>
                        <div className="text-xs font-mono text-white/70">
                          Period T_p = {tParallel.toFixed(3)} s
                        </div>
                      </div>
                    </div>

                    {/* Spring Cutting Box */}
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-emerald-400 font-bold font-heading">Spring Cut into {cutParts} Equal Pieces</span>
                        <span className="text-[10px] font-mono text-amber-300">k&apos; = n · k</span>
                      </div>
                      <div className="flex items-center justify-between font-mono text-xs text-white/80">
                        <span>Original k = {k1} N/m</span>
                        <span>New k&apos; = {kCut} N/m</span>
                        <span>New Period T&apos; = {tCut.toFixed(3)} s (= T/√{cutParts})</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* MODE 7: ENERGY VS DISPLACEMENT PARABOLAS */}
          {activeMode === 'energy_conservation' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Energy vs Displacement Curves</span>
                <span className="text-white/50">Intersection at x = ±A/√2 where K = U = E/2</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Axes */}
                <line x1="50" y1="200" x2="450" y2="200" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <line x1="250" y1="30" x2="250" y2="210" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <text x="460" y="204" fill="#ffffff" fontSize="11" fontFamily="monospace">x</text>
                <text x="254" y="25" fill="#f59e0b" fontSize="11" fontFamily="monospace">E</text>

                {/* Total Energy Line E = const */}
                <line x1="90" y1="60" x2="410" y2="60" stroke="#a855f7" strokeWidth="2.5" strokeDasharray="4 2" />
                <text x="420" y="64" fill="#a855f7" fontSize="10" fontFamily="monospace" fontWeight="bold">E_total</text>

                {/* Potential Energy Parabola: U = 0.5 k x^2 */}
                <path d="M 90 60 Q 250 200 410 60" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                <text x="110" y="80" fill="#ef4444" fontSize="10" fontFamily="monospace">U(x)</text>

                {/* Kinetic Energy Parabola: K = E - U */}
                <path d="M 90 200 Q 250 60 410 200" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
                <text x="110" y="180" fill="#06b6d4" fontSize="10" fontFamily="monospace">K(x)</text>

                {/* Intersection markers at x = ±A/√2 */}
                {(() => {
                  const factor = 1 / Math.sqrt(2); // 0.707
                  const leftInterX = 250 - factor * 160;
                  const rightInterX = 250 + factor * 160;
                  const interY = 130;

                  return (
                    <>
                      <circle cx={leftInterX} cy={interY} r="5" fill="#f59e0b" stroke="#ffffff" />
                      <circle cx={rightInterX} cy={interY} r="5" fill="#f59e0b" stroke="#ffffff" />
                      <line x1={leftInterX} y1={interY} x2={leftInterX} y2="200" stroke="#f59e0b" strokeDasharray="2 2" />
                      <line x1={rightInterX} y1={interY} x2={rightInterX} y2="200" stroke="#f59e0b" strokeDasharray="2 2" />
                      <text x={leftInterX} y="215" fill="#f59e0b" fontSize="9" textAnchor="middle" fontFamily="monospace">-A/√2</text>
                      <text x={rightInterX} y="215" fill="#f59e0b" fontSize="9" textAnchor="middle" fontFamily="monospace">+A/√2</text>
                    </>
                  );
                })()}

                {/* Dynamic state marker */}
                {(() => {
                  const currPx = 250 + (currentX / amplitude) * 160;
                  const currPyU = 200 - (currentU / currentE) * 140;
                  const currPyK = 200 - (currentK / currentE) * 140;

                  return (
                    <>
                      <line x1={currPx} y1="40" x2={currPx} y2="200" stroke="#ffffff" strokeOpacity="0.4" strokeDasharray="2 2" />
                      <circle cx={currPx} cy={currPyU} r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx={currPx} cy={currPyK} r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
                    </>
                  );
                })()}
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                  K = {(currentK * 1000).toFixed(1)} mJ ({( (currentK / currentE) * 100).toFixed(0)}%)
                </div>
                <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-300">
                  U = {(currentU * 1000).toFixed(1)} mJ ({( (currentU / currentE) * 100).toFixed(0)}%)
                </div>
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-purple-300 font-bold">
                  E = {(currentE * 1000).toFixed(1)} mJ (100%)
                </div>
              </div>
            </div>
          )}

          {/* MODE 8: ENERGY TIME EVOLUTION (2ω FREQUENCY DOUBLING) */}
          {activeMode === 'energy_time_doubling' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Energy Frequency Doubling (f_energy = 2f_shm)</span>
                <span className="text-white/50">T_energy = T/2, Mean Energy = E/2</span>
              </div>
              <svg viewBox="0 0 500 230" className="w-full h-auto select-none">
                <line x1="50" y1="200" x2="480" y2="200" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />
                <line x1="50" y1="30" x2="50" y2="210" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />

                {/* E_total line */}
                <line x1="50" y1="50" x2="480" y2="50" stroke="#a855f7" strokeWidth="2" strokeDasharray="3 3" />
                <text x="20" y="54" fill="#a855f7" fontSize="10" fontFamily="monospace">E</text>

                {/* E/2 average line */}
                <line x1="50" y1="125" x2="480" y2="125" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 2" />
                <text x="15" y="129" fill="#ffffff" fillOpacity="0.5" fontSize="10" fontFamily="monospace">E/2</text>

                {(() => {
                  const pointsU: string[] = [];
                  const pointsK: string[] = [];
                  const totalT = 2 * periodSpring;

                  for (let i = 0; i <= 200; i++) {
                    const t = (i / 200) * totalT;
                    const px = 50 + (i / 200) * 430;
                    const cosVal = Math.cos(omegaSpring * t + phaseRad);
                    const sinVal = Math.sin(omegaSpring * t + phaseRad);
                    const uFrac = cosVal * cosVal;
                    const kFrac = sinVal * sinVal;

                    pointsU.push(`${px},${200 - uFrac * 150}`);
                    pointsK.push(`${px},${200 - kFrac * 150}`);
                  }

                  const cycleProgress = (simTime % totalT) / totalT;
                  const currentMarkerPx = 50 + cycleProgress * 430;

                  return (
                    <>
                      <polyline fill="none" stroke="#ef4444" strokeWidth="2" points={pointsU.join(' ')} />
                      <polyline fill="none" stroke="#06b6d4" strokeWidth="2" points={pointsK.join(' ')} />
                      <line x1={currentMarkerPx} y1="30" x2={currentMarkerPx} y2="210" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 2" />
                    </>
                  );
                })()}

                {/* Time markers */}
                <text x="50" y="215" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">0</text>
                <text x="155" y="215" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">T/2</text>
                <text x="260" y="215" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">T</text>
                <text x="365" y="215" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">3T/2</text>
                <text x="470" y="215" fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">2T</text>
              </svg>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-white/80">
                <strong className="text-amber-300 font-heading">Exam Warning:</strong> While displacement and velocity execute 1 full cycle in time <InlineMath math="T" />, potential and kinetic energies complete <strong>2 full cycles</strong> in the same time! Thus <InlineMath math="f_{\text{energy}} = 2f_{\text{shm}}" />.
              </div>
            </div>
          )}

          {/* MODE 9: SIMPLE PENDULUM ISOCHRONISM */}
          {activeMode === 'simple_pendulum' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Small-Angle Simple Pendulum</span>
                <span className="text-white/50">T = 2π√(L/g) [Independent of Mass]</span>
              </div>
              <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
                {/* Ceiling */}
                <line x1="150" y1="20" x2="350" y2="20" stroke="#ffffff" strokeWidth="2" />
                <circle cx="250" cy="20" r="4" fill="#ffffff" />

                {/* Equilibrium vertical line */}
                <line x1="250" y1="20" x2="250" y2="210" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="3 3" />

                {(() => {
                  const L_px = 160;
                  const bobX = 250 + L_px * Math.sin(currentTheta);
                  const bobY = 20 + L_px * Math.cos(currentTheta);

                  return (
                    <>
                      {/* String */}
                      <line x1="250" y1="20" x2={bobX} y2={bobY} stroke="#94a3b8" strokeWidth="2" />

                      {/* Bob */}
                      <circle cx={bobX} cy={bobY} r="14" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                      <text x={bobX} y={bobY + 4} fill="#000000" fontSize="10" fontWeight="bold" textAnchor="middle">
                        m
                      </text>

                      {/* Angle arc */}
                      <path
                        d={`M 250 70 A 50 50 0 0 ${currentTheta >= 0 ? 1 : 0} ${250 + 50 * Math.sin(currentTheta)} ${20 + 50 * Math.cos(currentTheta)}`}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                      />
                    </>
                  );
                })()}
              </svg>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Length: <span className="text-amber-300 font-bold">{pendulumLength.toFixed(2)} m</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Gravity: <span className="text-cyan-300 font-bold">{gravity} m/s²</span>
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  Period: <span className="text-emerald-300 font-bold">{periodPendulumSmall.toFixed(3)} s</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 10: EXACT VS APPROX PENDULUM (BORDA SERIES) */}
          {activeMode === 'pendulum_exact_vs_approx' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Exact (-mgL sin θ) vs Small-Angle (-mgL θ)</span>
                <span className="text-white/50">Borda Formula: T = T_0(1 + ¼ sin²(θ_0/2))</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-auto select-none">
                {/* Comparison curve from 0 to 90 deg */}
                <line x1="50" y1="190" x2="460" y2="190" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
                <line x1="50" y1="20" x2="50" y2="200" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />

                <text x="470" y="194" fill="#ffffff" fontSize="10" fontFamily="monospace">θ (deg)</text>
                <text x="20" y="25" fill="#f59e0b" fontSize="10" fontFamily="monospace">Torque</text>

                {(() => {
                  const pointsLinear: string[] = [];
                  const pointsExact: string[] = [];

                  for (let deg = 0; deg <= 90; deg += 2) {
                    const rad = (deg * Math.PI) / 180;
                    const px = 50 + (deg / 90) * 400;
                    const yLinear = 190 - (rad / 1.57) * 150;
                    const yExact = 190 - (Math.sin(rad) / 1.0) * 150;

                    pointsLinear.push(`${px},${yLinear}`);
                    pointsExact.push(`${px},${yExact}`);
                  }

                  const curPx = 50 + (pendulumAngleDeg / 90) * 400;

                  return (
                    <>
                      <polyline fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" points={pointsLinear.join(' ')} />
                      <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={pointsExact.join(' ')} />
                      <line x1={curPx} y1="20" x2={curPx} y2="190" stroke="#ffffff" strokeDasharray="2 2" />
                    </>
                  );
                })()}

                <text x="320" y="60" fill="#38bdf8" fontSize="10" fontFamily="monospace">Small-Angle Approximation (θ)</text>
                <text x="320" y="80" fill="#f59e0b" fontSize="10" fontFamily="monospace">Exact Restoring Torque (sin θ)</text>
              </svg>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  Amplitude θ_0: <span className="text-white font-bold">{pendulumAngleDeg}°</span>
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  Period Lengthening: <span className="text-amber-300 font-bold">+{bordaPercentError.toFixed(2)}%</span>
                </div>
              </div>
            </div>
          )}

          {/* MODE 11: SECONDS PENDULUM & THERMAL CLOCK DRIFT */}
          {activeMode === 'seconds_pendulum' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Seconds Pendulum & Thermal Clock Drift</span>
                <span className="text-white/50">T = 2.0 s, L = g/π² ≈ 0.993 m</span>
              </div>
              {(() => {
                const lSeconds = gravity / (Math.PI * Math.PI);
                const fractionalTimeDrift = 0.5 * alphaExpansion * tempDelta;
                const dailyTimeLossSec = 86400 * fractionalTimeDrift;

                return (
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white font-bold font-heading">Exact Length for T = 2.000 s</span>
                        <span className="text-amber-400 font-mono">L = g / π²</span>
                      </div>
                      <div className="text-2xl font-bold font-mono text-emerald-400">
                        L = {lSeconds.toFixed(4)} m
                      </div>
                      <p className="text-xs text-white/70">
                        At standard gravity g = 9.80665 m/s², the seconds pendulum has half-period = 1 s (one tick per second).
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-amber-300 font-bold font-heading">Thermal Expansion Drift</span>
                        <span className="text-white/60 font-mono">ΔT/T = ½ α Δθ</span>
                      </div>
                      <div className="flex items-center justify-between font-mono text-xs text-white">
                        <span>Temperature Rise: +{tempDelta} °C</span>
                        <span>Daily Time Loss: <strong className="text-red-400">-{dailyTimeLossSec.toFixed(2)} s/day</strong></span>
                      </div>
                      <p className="text-[11px] text-white/60">
                        In summer, pendulum expands (<InlineMath math="\Delta L > 0" />) → period increases → clock runs SLOW and loses time!
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* MODE 12: JOURNEY TIMES: NON-UNIFORM SHM (T/12 vs T/6) */}
          {activeMode === 'periodic_vs_shm' && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Non-Uniform Velocity in SHM</span>
                <span className="text-white/50">0 → A/2 takes T/12, while A/2 → A takes T/6</span>
              </div>
              <svg viewBox="0 0 500 180" className="w-full h-auto select-none">
                {/* Horizontal Motion Track */}
                <line x1="50" y1="90" x2="450" y2="90" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />

                {/* Key positions */}
                <line x1="250" y1="70" x2="250" y2="110" stroke="#10b981" strokeWidth="2" />
                <text x="250" y="60" fill="#10b981" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">0 (Mean)</text>

                <line x1="350" y1="75" x2="350" y2="105" stroke="#f59e0b" strokeWidth="2" />
                <text x="350" y="65" fill="#f59e0b" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">A/2</text>

                <line x1="450" y1="70" x2="450" y2="110" stroke="#ef4444" strokeWidth="2" />
                <text x="450" y="60" fill="#ef4444" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">+A (Extreme)</text>

                {/* Interval 1: 0 to A/2 */}
                <rect x="250" y="115" width="100" height="25" rx="4" fill="#10b981" fillOpacity="0.15" stroke="#10b981" strokeWidth="1" />
                <text x="300" y="132" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  t = T/12 (Fast!)
                </text>

                {/* Interval 2: A/2 to A */}
                <rect x="350" y="115" width="100" height="25" rx="4" fill="#f59e0b" fillOpacity="0.15" stroke="#f59e0b" strokeWidth="1" />
                <text x="400" y="132" fill="#f59e0b" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  t = T/6 (Slow!)
                </text>
              </svg>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-1.5">
                <div className="text-amber-300 font-bold">Why the difference?</div>
                <div className="text-white/80">
                  Because velocity is maximum near the center (<InlineMath math="v = \omega A" />) and slows to zero at the extreme. The first half of the distance (<InlineMath math="0 \to A/2" />) takes <strong>twice as fast</strong> as the second half (<InlineMath math="A/2 \to A" />).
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

          {/* SLIDERS BASED ON ACTIVE MODE */}
          {/* Mode 1, 2, 3, 4, 7, 8, 12 controls: Amplitude, Mass, Stiffness */}
          {(['shm_kinematics', 'circular_projection', 'phase_space_orbit', 'spring_oscillator', 'vertical_spring', 'energy_conservation', 'energy_time_doubling', 'periodic_vs_shm'].includes(activeMode)) && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Amplitude (A):</span>
                  <span className="text-amber-300 font-bold">{(amplitude * 100).toFixed(0)} cm</span>
                </div>
                <input
                  type="range"
                  min="0.02"
                  max="0.25"
                  step="0.01"
                  value={amplitude}
                  onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Oscillator Mass (m):</span>
                  <span className="text-cyan-300 font-bold">{mass.toFixed(2)} kg</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="2.00"
                  step="0.05"
                  value={mass}
                  onChange={(e) => setMass(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Spring Constant (k):</span>
                  <span className="text-red-300 font-bold">{stiffness.toFixed(0)} N/m</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={stiffness}
                  onChange={(e) => setStiffness(parseFloat(e.target.value))}
                  className="w-full accent-red-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Phase Constant (φ):</span>
                  <span className="text-purple-300 font-bold">{phaseAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={phaseAngleDeg}
                  onChange={(e) => setPhaseAngleDeg(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Mode 6 controls: Spring Combinations */}
          {activeMode === 'spring_combinations' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Spring 1 Stiffness (k1):</span>
                  <span className="text-cyan-300 font-bold">{k1} N/m</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={k1}
                  onChange={(e) => setK1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Spring 2 Stiffness (k2):</span>
                  <span className="text-amber-300 font-bold">{k2} N/m</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={k2}
                  onChange={(e) => setK2(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Cut Spring into n parts:</span>
                  <span className="text-emerald-300 font-bold">{cutParts} parts</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={cutParts}
                  onChange={(e) => setCutParts(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Mode 9, 10, 11 controls: Simple Pendulum */}
          {(['simple_pendulum', 'pendulum_exact_vs_approx', 'seconds_pendulum'].includes(activeMode)) && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Pendulum Length (L):</span>
                  <span className="text-amber-300 font-bold">{pendulumLength.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.20"
                  max="2.50"
                  step="0.05"
                  value={pendulumLength}
                  onChange={(e) => setPendulumLength(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">Initial Amplitude (θ_0):</span>
                  <span className="text-cyan-300 font-bold">{pendulumAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="80"
                  step="2"
                  value={pendulumAngleDeg}
                  onChange={(e) => setPendulumAngleDeg(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              {/* Planetary Gravity Presets */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-white/50">Gravitational Acceleration:</span>
                <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-mono">
                  {[
                    { name: 'Earth', g: 9.80 },
                    { name: 'Moon', g: 1.62 },
                    { name: 'Mars', g: 3.72 },
                    { name: 'Jupiter', g: 24.79 }
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => setGravity(preset.g)}
                      className={`p-1.5 rounded transition-all cursor-pointer ${
                        gravity === preset.g
                          ? 'bg-amber-500 text-black font-bold'
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <div>{preset.name}</div>
                      <div className="text-[9px] opacity-70">{preset.g}</div>
                    </button>
                  ))}
                </div>
              </div>

              {activeMode === 'seconds_pendulum' && (
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/70">Temperature Rise (Δθ):</span>
                    <span className="text-red-400 font-bold">+{tempDelta} °C</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    step="1"
                    value={tempDelta}
                    onChange={(e) => setTempDelta(parseFloat(e.target.value))}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                </div>
              )}
            </div>
          )}

          {/* DYNAMIC MATHEMATICAL SUMMARY CARD */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs font-mono">
            <div className="text-amber-400 font-bold border-b border-white/10 pb-1.5">
              Live State Variables
            </div>
            <div className="grid grid-cols-2 gap-y-1 text-white/70">
              <div>Angular Frequency (ω):</div>
              <div className="text-white text-right font-bold">
                {activeMode.includes('pendulum') ? omegaPendulum.toFixed(3) : omegaSpring.toFixed(3)} rad/s
              </div>
              <div>Linear Frequency (f):</div>
              <div className="text-white text-right font-bold">
                {activeMode.includes('pendulum') ? (1 / periodPendulumSmall).toFixed(3) : freqSpring.toFixed(3)} Hz
              </div>
              <div>Natural Time Period (T):</div>
              <div className="text-amber-300 text-right font-bold">
                {activeMode.includes('pendulum') ? periodPendulumSmall.toFixed(3) : periodSpring.toFixed(3)} s
              </div>
              <div>Total Energy (E):</div>
              <div className="text-purple-300 text-right font-bold">
                {(currentE * 1000).toFixed(1)} mJ
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
