import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Magnet,
  Compass,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Zap,
  Sliders,
  Scale,
  RefreshCw,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  CircleDot,
  Radio,
  Cpu,
  Power,
  RotateCw,
  SunMedium
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type InductionSimMode =
  | 'sim_a_faraday_magnet'   // Sim A: Faraday's Magnet and Coil
  | 'sim_b_henry_two_coil'   // Sim B: Henry's Two-Coil Experiment
  | 'sim_c_magnetic_flux'    // Sim C: Magnetic Flux Explorer
  | 'sim_d_rotating_flux'    // Sim D: Rotating Flux Graph
  | 'sim_e_faraday_calc'     // Sim E: Faraday's Law Calculator
  | 'sim_f_flux_emf_sync'    // Sim F: Flux-Time and EMF-Time Comparison
  | 'sim_g_lenz_direction'   // Sim G: Lenz's Law Direction Explorer
  | 'sim_h_magnet_poles'     // Sim H: Magnet Motion and Induced Poles
  | 'sim_i_rod_on_rails'     // Sim I: Moving Rod on Rails
  | 'sim_j_rotating_rod'     // Sim J: Rotating Conducting Rod
  | 'sim_k_self_inductance'  // Sim K: Self-Inductance Explorer
  | 'sim_l_solenoid_ind'     // Sim L: Solenoid Inductance
  | 'sim_m_mutual_ind'       // Sim M: Mutual Induction Explorer
  | 'sim_n_inductor_energy'  // Sim N: Inductor Magnetic Energy
  | 'sim_o_ac_generator'     // Sim O: AC Generator (Slip rings, brushes, rotating coil)
  | 'sim_p_generator_sync'   // Sim P: Generator Synchronized Flux & EMF Graphs
  | 'sim_q_frequency_peak';  // Sim Q: Generator Frequency & Peak EMF Explorer

interface InteractiveInductionVisualizerProps {
  initialMode?: InductionSimMode;
  onModeChange?: (mode: InductionSimMode) => void;
  className?: string;
}

interface SimMenuItem {
  id: InductionSimMode;
  letter: string;
  title: string;
  category: string;
  badge?: string;
}

const SIM_MENU: SimMenuItem[] = [
  { id: 'sim_a_faraday_magnet', letter: 'A', title: "Faraday's Magnet & Coil", category: 'Faraday & Henry' },
  { id: 'sim_b_henry_two_coil', letter: 'B', title: "Henry's Two-Coil Experiment", category: 'Faraday & Henry' },
  { id: 'sim_c_magnetic_flux', letter: 'C', title: 'Magnetic Flux Explorer', category: 'Magnetic Flux' },
  { id: 'sim_d_rotating_flux', letter: 'D', title: 'Rotating Flux Graph', category: 'Magnetic Flux' },
  { id: 'sim_e_faraday_calc', letter: 'E', title: "Faraday's Law Calculator", category: "Faraday's Law" },
  { id: 'sim_f_flux_emf_sync', letter: 'F', title: 'Flux-EMF Synchronization', category: "Faraday's Law" },
  { id: 'sim_g_lenz_direction', letter: 'G', title: "Lenz's Law Direction", category: "Lenz's Law" },
  { id: 'sim_h_magnet_poles', letter: 'H', title: 'Magnet Motion & Induced Poles', category: "Lenz's Law" },
  { id: 'sim_i_rod_on_rails', letter: 'I', title: 'Moving Rod on Rails', category: 'Motional EMF' },
  { id: 'sim_j_rotating_rod', letter: 'J', title: 'Rotating Conducting Rod', category: 'Motional EMF' },
  { id: 'sim_k_self_inductance', letter: 'K', title: 'Self-Inductance Explorer', category: 'Inductance' },
  { id: 'sim_l_solenoid_ind', letter: 'L', title: 'Solenoid Inductance & Geometry', category: 'Inductance' },
  { id: 'sim_m_mutual_ind', letter: 'M', title: 'Mutual Induction Explorer', category: 'Inductance' },
  { id: 'sim_n_inductor_energy', letter: 'N', title: 'Inductor Stored Energy', category: 'Inductance' },
  { id: 'sim_o_ac_generator', letter: 'O', title: 'AC Generator Studio', category: 'AC Generator', badge: 'High Yield' },
  { id: 'sim_p_generator_sync', letter: 'P', title: 'Synchronized Generator Waves', category: 'AC Generator' },
  { id: 'sim_q_frequency_peak', letter: 'Q', title: 'Frequency & Peak Voltage', category: 'AC Generator' },
];

export const InteractiveInductionVisualizer: React.FC<InteractiveInductionVisualizerProps> = ({
  initialMode = 'sim_o_ac_generator',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<InductionSimMode>(initialMode);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  // Sync state if initialMode prop updates
  useEffect(() => {
    setActiveMode(initialMode);
  }, [initialMode]);

  const handleSelectMode = (mode: InductionSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // Animation loop timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTime(prev => (prev + 0.05) % 1000);
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Sim A State: Faraday Magnet & Coil
  const [simAPole, setSimAPole] = useState<'N' | 'S'>('N');
  const [simAMotion, setSimAMotion] = useState<'approaching' | 'receding' | 'rest'>('approaching');
  const [simASpeed, setSimASpeed] = useState<number>(2.0);
  const [simATurns, setSimATurns] = useState<number>(100);

  // Sim B State: Henry Two-Coil
  const [simBKey, setSimBKey] = useState<'open' | 'closing' | 'steady' | 'opening'>('steady');

  // Sim C State: Magnetic Flux Explorer
  const [simCB, setSimCB] = useState<number>(0.5);
  const [simCA, setSimCA] = useState<number>(0.02);
  const [simCTheta, setSimCTheta] = useState<number>(60);

  // Sim D State: Rotating Flux Graph
  const [simDB, setSimDB] = useState<number>(0.4);
  const [simDA, setSimDA] = useState<number>(0.05);
  const [simDOmega, setSimDOmega] = useState<number>(5.0);

  // Sim E State: Faraday Calculator
  const [simEN, setSimEN] = useState<number>(100);
  const [simEPhi1, setSimEPhi1] = useState<number>(0.01);
  const [simEPhi2, setSimEPhi2] = useState<number>(0.04);
  const [simEDt, setSimEDt] = useState<number>(0.1);

  // Sim F State: Flux-EMF Sync
  const [simFOmega, setSimFOmega] = useState<number>(4.0);

  // Sim G State: Lenz Direction Explorer
  const [simGScenario, setSimGScenario] = useState<
    'in_increasing' | 'in_decreasing' | 'out_increasing' | 'out_decreasing'
  >('in_increasing');

  // Sim H State: Magnet Poles & Motion
  const [simHScenario, setSimHScenario] = useState<
    'N_approach' | 'N_recede' | 'S_approach' | 'S_recede'
  >('N_approach');

  // Sim I State: Moving Rod on Rails
  const [simIB, setSimIB] = useState<number>(0.6);
  const [simILength, setSimILength] = useState<number>(0.5);
  const [simISpeed, setSimISpeed] = useState<number>(4.0);
  const [simIRes, setSimIRes] = useState<number>(3.0);

  // Sim J State: Rotating Rod
  const [simJB, setSimJB] = useState<number>(0.5);
  const [simJOmega, setSimJOmega] = useState<number>(10.0);
  const [simJLength, setSimJLength] = useState<number>(0.8);
  const [simJPivot, setSimJPivot] = useState<'end' | 'center'>('end');

  // Sim K State: Self Inductance
  const [simKL, setSimKL] = useState<number>(0.2);
  const [simKI, setSimKI] = useState<number>(3.0);
  const [simKdIdt, setSimKdIdt] = useState<number>(-15.0);

  // Sim L State: Solenoid Inductance
  const [simLTurns, setSimLTurns] = useState<number>(500);
  const [simLLength, setSimLLength] = useState<number>(0.5);
  const [simLRadius, setSimLRadius] = useState<number>(0.02);
  const [simLMuR, setSimLMuR] = useState<number>(1);

  // Sim M State: Mutual Induction
  const [simMM, setSimMM] = useState<number>(0.05);
  const [simMdI1, setSimMdI1] = useState<number>(40.0);

  // Sim N State: Inductor Energy
  const [simNL, setSimNL] = useState<number>(0.4);
  const [simNI, setSimNI] = useState<number>(3.0);

  // Sim O State: AC Generator
  const [simON, setSimON] = useState<number>(200);
  const [simOA, setSimOA] = useState<number>(0.05);
  const [simOB, setSimOB] = useState<number>(0.3);
  const [simOOmega, setSimOOmega] = useState<number>(20.0);

  // Sim Q State: Frequency & Peak EMF
  const [simQOmega, setSimQOmega] = useState<number>(50.0);
  const [simQN, setSimQN] = useState<number>(100);
  const [simQB, setSimQB] = useState<number>(0.4);
  const [simQA, setSimQA] = useState<number>(0.03);

  return (
    <div className={`w-full bg-[#080C1F] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl ${className}`}>
      {/* Top Header & Simulation Selector */}
      <div className="bg-[#050816] px-5 py-4 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
              Interactive Physics Lab
            </span>
            <span className="text-xs text-slate-400 font-mono">17 Production Simulations (A-Q)</span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Electromagnetic Induction Studio
          </h3>
        </div>

        {/* Global Animation Play / Pause / Reset Controls */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Simulate'}
          </button>
          <button
            onClick={() => setTime(0)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            title="Reset simulation time"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Simulation Mode Strip */}
      <div className="bg-[#060919] px-4 py-2 border-b border-slate-800/80 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700">
        <div className="flex items-center gap-1.5 min-w-max">
          {SIM_MENU.map(item => {
            const isSelected = activeMode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectMode(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}>
                  {item.letter}
                </span>
                <span>{item.title}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Simulation Viewport */}
      <div className="p-5 md:p-6 bg-[#080C1F]">
        {/* SIM A: FARADAY'S MAGNET AND COIL */}
        {activeMode === 'sim_a_faraday_magnet' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Magnet className="w-5 h-5 text-amber-400" />
                  Sim A: Faraday's Magnet and Coil Induction
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Galvanometer deflects ONLY during relative motion. No deflection when stationary with constant flux.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 01: Faraday & Henry
              </span>
            </div>

            {/* Canvas / Visual Display */}
            <div className="relative bg-[#050816] border border-slate-800 rounded-xl p-6 h-64 flex items-center justify-between overflow-hidden">
              {/* Magnet Graphic */}
              <div
                className="transition-transform duration-300 flex items-center"
                style={{
                  transform: `translateX(${
                    simAMotion === 'approaching'
                      ? Math.sin(time * 3) * 30 + 40
                      : simAMotion === 'receding'
                      ? -Math.sin(time * 3) * 30 - 20
                      : 0
                  }px)`
                }}
              >
                <div className="flex rounded-md overflow-hidden border border-slate-700 shadow-xl">
                  {simAPole === 'N' ? (
                    <>
                      <div className="bg-red-600 text-white font-bold text-xs px-3 py-6 flex items-center justify-center">S</div>
                      <div className="bg-blue-600 text-white font-bold text-xs px-3 py-6 flex items-center justify-center">N</div>
                    </>
                  ) : (
                    <>
                      <div className="bg-blue-600 text-white font-bold text-xs px-3 py-6 flex items-center justify-center">N</div>
                      <div className="bg-red-600 text-white font-bold text-xs px-3 py-6 flex items-center justify-center">S</div>
                    </>
                  )}
                </div>
                {simAMotion !== 'rest' && (
                  <div className="ml-2 flex items-center gap-1 text-xs font-bold text-amber-400 animate-pulse">
                    {simAMotion === 'approaching' ? (
                      <>v → {simASpeed} m/s</>
                    ) : (
                      <>← v {simASpeed} m/s</>
                    )}
                  </div>
                )}
              </div>

              {/* Coil Graphic */}
              <div className="relative flex flex-col items-center">
                <div className="w-16 h-36 border-4 border-amber-500/70 rounded-full flex flex-col justify-around py-2 bg-amber-500/5 shadow-inner">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-full h-1 bg-amber-400/80 rounded" />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-400 mt-2">N = {simATurns} turns</span>
              </div>

              {/* Galvanometer Graphic */}
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col items-center shadow-lg w-40">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Galvanometer</div>
                <div className="relative w-28 h-16 bg-slate-950 border border-slate-800 rounded-t-full flex items-end justify-center overflow-hidden pb-1">
                  {/* Dial ticks */}
                  <div className="absolute top-1 text-[8px] font-mono text-slate-500 flex justify-between w-20">
                    <span>-G</span>
                    <span>0</span>
                    <span>+G</span>
                  </div>
                  {/* Needle */}
                  {(() => {
                    let angle = 0;
                    if (simAMotion === 'approaching') {
                      angle = simAPole === 'N' ? -35 : 35;
                    } else if (simAMotion === 'receding') {
                      angle = simAPole === 'N' ? 35 : -35;
                    }
                    return (
                      <div
                        className="w-0.5 h-12 bg-amber-400 origin-bottom transition-transform duration-150"
                        style={{ transform: `rotate(${angle}deg)` }}
                      />
                    );
                  })()}
                </div>
                <div className="mt-2 text-xs font-mono font-bold text-amber-300">
                  {simAMotion === 'rest'
                    ? '0.00 μA (Rest)'
                    : simAMotion === 'approaching'
                    ? simAPole === 'N' ? '-14.2 μA (Deflected)' : '+14.2 μA (Deflected)'
                    : simAPole === 'N' ? '+14.2 μA (Deflected)' : '-14.2 μA (Deflected)'}
                </div>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">Facing Magnet Pole</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSimAPole('N')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                      simAPole === 'N'
                        ? 'bg-blue-600/20 text-blue-400 border-blue-500'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    North (N)
                  </button>
                  <button
                    onClick={() => setSimAPole('S')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                      simAPole === 'S'
                        ? 'bg-red-600/20 text-red-400 border-red-500'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    South (S)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">Relative Motion</label>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setSimAMotion('approaching')}
                    className={`flex-1 py-1 text-xs rounded border ${
                      simAMotion === 'approaching'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    Approach
                  </button>
                  <button
                    onClick={() => setSimAMotion('receding')}
                    className={`flex-1 py-1 text-xs rounded border ${
                      simAMotion === 'receding'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    Recede
                  </button>
                  <button
                    onClick={() => setSimAMotion('rest')}
                    className={`flex-1 py-1 text-xs rounded border ${
                      simAMotion === 'rest'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    At Rest
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Speed v: <span className="text-amber-300 font-mono">{simASpeed.toFixed(1)} m/s</span>
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={simASpeed}
                  onChange={e => setSimASpeed(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Coil Turns N: <span className="text-amber-300 font-mono">{simATurns}</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={simATurns}
                  onChange={e => setSimATurns(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>

            {/* Scientific Explanation Card */}
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 text-xs text-slate-300 space-y-1">
              <span className="font-bold text-amber-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Physical Rule (Faraday & Henry Discovery):
              </span>
              <p>
                An induced EMF exists strictly while relative motion alters the magnetic flux linkage. If the magnet is held fixed at the coil center,
                flux is maximum but <InlineMath math="\frac{d\Phi_B}{dt} = 0" />, yielding exactly zero induced current. Reversing motion reverses galvanometer deflection.
              </p>
            </div>
          </div>
        )}

        {/* SIM B: HENRY'S TWO-COIL EXPERIMENT */}
        {activeMode === 'sim_b_henry_two_coil' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-amber-400" />
                  Sim B: Henry's Two-Coil Mutual Induction Experiment
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Induced current occurs during current transient changes, NOT during steady primary DC current.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 01: Faraday & Henry
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Primary Circuit C1 */}
              <div className="border border-slate-800 rounded-lg p-4 bg-slate-900/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Primary Circuit (C₁)</span>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded font-bold ${
                    simBKey === 'steady' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {simBKey === 'open' ? 'I₁ = 0.0 A (Open)' : simBKey === 'steady' ? 'I₁ = 2.0 A (Steady)' : 'Transient dI₁/dt ≠ 0'}
                  </span>
                </div>
                <div className="h-28 border border-dashed border-slate-700 rounded-lg flex items-center justify-around p-2">
                  <div className="text-center">
                    <BatteryIcon className="w-8 h-8 text-amber-400 mx-auto" />
                    <span className="text-[10px] text-slate-400 font-mono">12V Battery</span>
                  </div>
                  <div className="text-center">
                    <div className={`w-10 h-6 border-2 rounded mx-auto flex items-center justify-center font-bold text-xs ${
                      simBKey === 'open' ? 'border-red-500 text-red-400' : 'border-emerald-500 text-emerald-400'
                    }`}>
                      {simBKey === 'open' ? 'OFF' : 'ON'}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Tap Key</span>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-16 border-2 border-amber-500 rounded-md flex flex-col justify-around py-1">
                      {[...Array(4)].map((_, i) => <div key={i} className="h-0.5 bg-amber-400" />)}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Coil C₁</span>
                  </div>
                </div>
              </div>

              {/* Secondary Circuit C2 */}
              <div className="border border-slate-800 rounded-lg p-4 bg-slate-900/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Secondary Circuit (C₂)</span>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded font-bold ${
                    simBKey === 'closing'
                      ? 'bg-amber-500/20 text-amber-300'
                      : simBKey === 'opening'
                      ? 'bg-orange-500/20 text-orange-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {simBKey === 'closing'
                      ? 'Kick -ΔV (Closing)'
                      : simBKey === 'opening'
                      ? 'Kick +ΔV (Opening)'
                      : 'Deflection = 0'}
                  </span>
                </div>
                <div className="h-28 border border-dashed border-slate-700 rounded-lg flex items-center justify-around p-2">
                  <div className="text-center">
                    <div className="w-12 h-16 border-2 border-cyan-500 rounded-md flex flex-col justify-around py-1">
                      {[...Array(4)].map((_, i) => <div key={i} className="h-0.5 bg-cyan-400" />)}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Coil C₂</span>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-14 bg-slate-950 border border-slate-800 rounded flex items-center justify-center font-mono text-xs font-bold text-amber-300">
                      {simBKey === 'closing' ? '-25 μA' : simBKey === 'opening' ? '+25 μA' : '0.0 μA'}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Galvanometer G</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { key: 'open', label: '1. Switch Open (Steady 0A)' },
                { key: 'closing', label: '2. Switch Closing (dI/dt > 0)' },
                { key: 'steady', label: '3. Steady DC (dI/dt = 0)' },
                { key: 'opening', label: '4. Switch Opening (dI/dt < 0)' },
              ].map(item => (
                <button
                  key={item.key}
                  onClick={() => setSimBKey(item.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    simBKey === item.key
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-xs text-slate-300">
              <span className="font-bold text-amber-400">Key takeaway for IISER IAT:</span> Secondary EMF{' '}
              <InlineMath math="\mathcal{E}_2 = -M \frac{dI_1}{dt}" /> is non-zero only during transient state changes. Even if primary current is 1000 A, if it is steady DC, secondary induced current is identically zero.
            </div>
          </div>
        )}

        {/* SIM C: MAGNETIC FLUX EXPLORER */}
        {activeMode === 'sim_c_magnetic_flux' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  Sim C: Magnetic Flux Vector Explorer
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="\Phi_B = \vec{B}\cdot\vec{A} = BA\cos\theta" />. Angle θ is strictly between <InlineMath math="\vec{B}" /> and the area normal vector <InlineMath math="\hat{n}" />.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 02: Magnetic Flux
              </span>
            </div>

            {/* Calculations & Visual 3D Orientation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Graphic Viewport */}
              <div className="lg:col-span-2 h-64 border border-slate-800 rounded-xl flex items-center justify-center relative bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
                {/* Horizontal B field lines */}
                <div className="absolute inset-0 flex flex-col justify-around opacity-25 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center w-full">
                      <div className="h-0.5 w-full bg-cyan-400" />
                      <ArrowRight className="w-4 h-4 text-cyan-400 -ml-2" />
                    </div>
                  ))}
                </div>

                {/* Rotating Surface Loop with Normal */}
                <div
                  className="relative transition-transform duration-300"
                  style={{ transform: `rotate(${-simCTheta}deg)` }}
                >
                  {/* Loop Plane */}
                  <div className="w-48 h-32 border-4 border-amber-400 bg-amber-500/10 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/10">
                    <span className="text-xs font-mono text-amber-300 font-bold">Loop Plane (A = {simCA} m²)</span>
                  </div>
                  {/* Normal Vector Arrow */}
                  <div className="absolute top-1/2 left-1/2 w-32 h-1 bg-red-400 origin-left flex items-center">
                    <div className="w-2 h-2 rounded-full bg-red-400 -ml-1" />
                    <span className="ml-auto text-[10px] font-mono text-red-300 font-bold pr-1">n̂</span>
                  </div>
                </div>

                {/* Angle Overlay */}
                <div className="absolute bottom-3 left-4 bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300">
                  θ = {simCTheta}° | cos({simCTheta}°) = {Math.cos(simCTheta * Math.PI / 180).toFixed(3)}
                </div>
              </div>

              {/* Numerical Metrics Panel */}
              <div className="space-y-4 flex flex-col justify-center">
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="text-xs text-slate-400 uppercase font-semibold">Magnetic Flux Result</div>
                  <div className="text-2xl font-black font-mono text-amber-400">
                    {(simCB * simCA * Math.cos(simCTheta * Math.PI / 180)).toFixed(4)} Wb
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {simCTheta < 90
                      ? 'Positive Flux: B aligned with normal'
                      : simCTheta === 90
                      ? 'Zero Flux: B parallel to loop surface'
                      : 'Negative Flux: B opposes chosen normal'}
                  </div>
                </div>

                {/* Quick Angle Presets */}
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">Quick Angle Presets</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: '0° (Max)', val: 0 },
                      { label: '60° (Half)', val: 60 },
                      { label: '90° (Zero)', val: 90 },
                      { label: '180° (-Max)', val: 180 }
                    ].map(p => (
                      <button
                        key={p.val}
                        onClick={() => setSimCTheta(p.val)}
                        className={`py-1.5 text-[11px] font-mono font-bold rounded-lg border transition-all ${
                          simCTheta === p.val
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Magnetic Field B: <span className="text-amber-300 font-mono">{simCB.toFixed(2)} T</span>
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.05"
                  value={simCB}
                  onChange={e => setSimCB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Area A: <span className="text-amber-300 font-mono">{simCA.toFixed(3)} m²</span>
                </label>
                <input
                  type="range"
                  min="0.005"
                  max="0.05"
                  step="0.005"
                  value={simCA}
                  onChange={e => setSimCA(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Angle θ (with Normal): <span className="text-amber-300 font-mono">{simCTheta}°</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="180"
                  step="1"
                  value={simCTheta}
                  onChange={e => setSimCTheta(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM D: ROTATING FLUX GRAPH */}
        {activeMode === 'sim_d_rotating_flux' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" />
                  Sim D: Rotating Loop Continuous Flux Graph
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="\Phi_B(t) = BA\cos(\omega t)" /> plotted synchronously with loop angle.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 02: Magnetic Flux
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Rotating Loop Graphic */}
              <div className="h-60 border border-slate-800 rounded-xl flex flex-col items-center justify-center relative bg-slate-950">
                <div
                  className="w-40 h-28 border-4 border-amber-400 bg-amber-500/10 rounded-md transition-transform duration-75 flex items-center justify-center shadow-lg"
                  style={{ transform: `rotate(${((time * simDOmega * 180 / Math.PI) % 360)}deg)` }}
                >
                  <div className="w-16 h-1 bg-red-400" />
                </div>
                <div className="mt-4 text-xs font-mono text-slate-400">
                  θ(t) = {(((time * simDOmega * 180 / Math.PI) % 360)).toFixed(0)}°
                </div>
              </div>

              {/* Dynamic SVG Waveform Plot */}
              <div className="h-60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between bg-slate-950">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>+Φ_max ({(simDB * simDA).toFixed(3)} Wb)</span>
                  <span className="text-amber-400 font-bold">
                    Φ(t) = {(simDB * simDA * Math.cos(time * simDOmega)).toFixed(4)} Wb
                  </span>
                </div>
                {/* SVG Curve */}
                <div className="h-36 w-full relative">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 200 100" preserveAspectRatio="none">
                    <line x1="0" y1="50" x2="200" y2="50" stroke="#334155" strokeDasharray="3 3" />
                    <path
                      d={(() => {
                        let pts = [];
                        for (let x = 0; x <= 200; x += 2) {
                          const phase = (x / 200) * 4 * Math.PI;
                          const y = 50 - 40 * Math.cos(phase);
                          pts.push(`${x},${y}`);
                        }
                        return `M ${pts.join(' L ')}`;
                      })()}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                    />
                    {/* Animated scrubber circle */}
                    {(() => {
                      const curPhase = (time * simDOmega) % (4 * Math.PI);
                      const curX = (curPhase / (4 * Math.PI)) * 200;
                      const curY = 50 - 40 * Math.cos(curPhase);
                      return <circle cx={curX} cy={curY} r="5" fill="#f59e0b" className="animate-ping" />;
                    })()}
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>0</span>
                  <span>T</span>
                  <span>2T</span>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  B: <span className="text-amber-300 font-mono">{simDB.toFixed(2)} T</span>
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={simDB}
                  onChange={e => setSimDB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Area A: <span className="text-amber-300 font-mono">{simDA.toFixed(3)} m²</span>
                </label>
                <input
                  type="range"
                  min="0.01"
                  max="0.1"
                  step="0.005"
                  value={simDA}
                  onChange={e => setSimDA(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Speed ω: <span className="text-amber-300 font-mono">{simDOmega.toFixed(1)} rad/s</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={simDOmega}
                  onChange={e => setSimDOmega(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM E: FARADAY'S LAW CALCULATOR */}
        {activeMode === 'sim_e_faraday_calc' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-amber-400" />
                  Sim E: Faraday's Law Numerical Calculator
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="\mathcal{E}_{\text{avg}} = -N \frac{\Delta\Phi_B}{\Delta t}" /> with strict sign convention tracking.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 03: Faraday's Law
              </span>
            </div>

            {/* Interactive Inputs and Calculated Output */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              <div className="space-y-4">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Parameters</div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Turns N: {simEN}</label>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={simEN}
                    onChange={e => setSimEN(parseInt(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Initial Flux Φ₁: {simEPhi1.toFixed(3)} Wb</label>
                  <input
                    type="range"
                    min="-0.1"
                    max="0.1"
                    step="0.005"
                    value={simEPhi1}
                    onChange={e => setSimEPhi1(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Final Flux Φ₂: {simEPhi2.toFixed(3)} Wb</label>
                  <input
                    type="range"
                    min="-0.1"
                    max="0.1"
                    step="0.005"
                    value={simEPhi2}
                    onChange={e => setSimEPhi2(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Time Interval Δt: {simEDt.toFixed(2)} s</label>
                  <input
                    type="range"
                    min="0.02"
                    max="1.0"
                    step="0.02"
                    value={simEDt}
                    onChange={e => setSimEDt(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>

              {/* Step by Step Results */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-around">
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">1. Flux Change per Turn</div>
                  <div className="text-sm font-mono text-cyan-300">
                    ΔΦ = {(simEPhi2 - simEPhi1).toFixed(4)} Wb
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">2. Total Flux Linkage Change</div>
                  <div className="text-sm font-mono text-cyan-300">
                    ΔΛ = N ΔΦ = {(simEN * (simEPhi2 - simEPhi1)).toFixed(4)} Wb-turn
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-800 pt-3">
                  <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">3. Average Induced EMF</div>
                  <div className="text-2xl font-black font-mono text-amber-400">
                    {(-simEN * (simEPhi2 - simEPhi1) / simEDt).toFixed(2)} V
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    Magnitude: |ℰ| = {Math.abs(-simEN * (simEPhi2 - simEPhi1) / simEDt).toFixed(2)} V
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIM F: FLUX-EMF SYNCHRONIZATION */}
        {activeMode === 'sim_f_flux_emf_sync' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  Sim F: Flux Linkage vs Induced EMF Synchronized Phase Alignment
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="\mathcal{E} = -d\Lambda/dt" />. Notice the 90° (quarter-cycle) phase lead of EMF slope over flux.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 03: Faraday's Law
              </span>
            </div>

            <div className="bg-[#050816] p-6 rounded-xl border border-slate-800 space-y-4">
              {/* Aligned Dual Plots */}
              <div className="space-y-4">
                {/* Top: Flux Linkage Curve */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-amber-300">
                    <span>Flux Linkage Λ(t) = Λ₀ cos(ωt)</span>
                    <span className="font-bold">Λ(t) = {Math.cos(time * simFOmega).toFixed(3)} Λ₀</span>
                  </div>
                  <div className="h-24 bg-slate-950 border border-slate-800 rounded-lg p-2 relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                      <line x1="0" y1="30" x2="200" y2="30" stroke="#334155" strokeDasharray="2 2" />
                      <path
                        d={(() => {
                          let pts = [];
                          for (let x = 0; x <= 200; x += 2) {
                            const y = 30 - 22 * Math.cos((x / 200) * 4 * Math.PI);
                            pts.push(`${x},${y}`);
                          }
                          return `M ${pts.join(' L ')}`;
                        })()}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />
                      {/* Scrubber marker */}
                      <line
                        x1={(time * simFOmega % (4 * Math.PI)) / (4 * Math.PI) * 200}
                        y1="0"
                        x2={(time * simFOmega % (4 * Math.PI)) / (4 * Math.PI) * 200}
                        y2="60"
                        stroke="#f43f5e"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                {/* Bottom: Induced EMF Curve */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-cyan-300">
                    <span>Induced EMF ℰ(t) = -dΛ/dt = Λ₀ω sin(ωt)</span>
                    <span className="font-bold">ℰ(t) = {Math.sin(time * simFOmega).toFixed(3)} ℰ_max</span>
                  </div>
                  <div className="h-24 bg-slate-950 border border-slate-800 rounded-lg p-2 relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                      <line x1="0" y1="30" x2="200" y2="30" stroke="#334155" strokeDasharray="2 2" />
                      <path
                        d={(() => {
                          let pts = [];
                          for (let x = 0; x <= 200; x += 2) {
                            const y = 30 - 22 * Math.sin((x / 200) * 4 * Math.PI);
                            pts.push(`${x},${y}`);
                          }
                          return `M ${pts.join(' L ')}`;
                        })()}
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="2"
                      />
                      {/* Scrubber marker */}
                      <line
                        x1={(time * simFOmega % (4 * Math.PI)) / (4 * Math.PI) * 200}
                        y1="0"
                        x2={(time * simFOmega % (4 * Math.PI)) / (4 * Math.PI) * 200}
                        y2="60"
                        stroke="#f43f5e"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Phase Shift Insight Card */}
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>
                  <strong className="text-amber-400">Quarter-Cycle Phase Lead:</strong> When Flux is at maximum crest (slope = 0), EMF is exactly zero. When Flux is zero (maximum rate of change), EMF magnitude peaks.
                </span>
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono font-bold text-xs">
                  Δφ = 90° (π/2)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SIM G: LENZ'S LAW DIRECTION EXPLORER */}
        {activeMode === 'sim_g_lenz_direction' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <RotateCw className="w-5 h-5 text-amber-400" />
                  Sim G: Lenz's Law Direction & Induced Field Explorer
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Induced current establishes a magnetic field <InlineMath math="\vec{B}_{\text{ind}}" /> that opposes the <em>change</em> in flux.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 04: Lenz's Law
              </span>
            </div>

            {/* Presets Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: 'in_increasing', label: 'Flux ⊗ Into Page Increasing' },
                { id: 'in_decreasing', label: 'Flux ⊗ Into Page Decreasing' },
                { id: 'out_increasing', label: 'Flux ⊙ Out of Page Increasing' },
                { id: 'out_decreasing', label: 'Flux ⊙ Out of Page Decreasing' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setSimGScenario(item.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    simGScenario === item.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Visual Canvas */}
            <div className="h-64 bg-[#050816] border border-slate-800 rounded-xl p-6 flex items-center justify-center relative overflow-hidden">
              {/* Loop with Circulation */}
              <div className="relative w-48 h-48 rounded-full border-4 border-amber-400 flex items-center justify-center bg-slate-950/60 shadow-xl">
                {/* Center Symbol for B_ext */}
                <div className="text-center space-y-1">
                  <div className="text-3xl font-black text-cyan-400 font-mono">
                    {simGScenario.startsWith('in') ? '⊗' : '⊙'}
                  </div>
                  <div className="text-[10px] font-mono text-cyan-300">
                    B_ext ({simGScenario.startsWith('in') ? 'Into Page' : 'Out of Page'})
                  </div>
                </div>

                {/* Induced Field Symbol */}
                <div className="absolute top-4 right-4 bg-slate-900 border border-slate-700 px-2 py-1 rounded text-[11px] font-mono text-amber-300">
                  B_ind:{' '}
                  {simGScenario === 'in_increasing'
                    ? '⊙ (Out)'
                    : simGScenario === 'in_decreasing'
                    ? '⊗ (In)'
                    : simGScenario === 'out_increasing'
                    ? '⊗ (In)'
                    : '⊙ (Out)'}
                </div>

                {/* Circulation Arrow Marker */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-300/40 animate-spin" />
              </div>

              {/* Direct Output Badge */}
              <div className="absolute bottom-4 left-6 bg-slate-900/90 border border-slate-700 px-4 py-2 rounded-xl text-xs font-mono">
                <span className="text-slate-400">Current Circulation: </span>
                <span className="text-amber-400 font-bold">
                  {simGScenario === 'in_increasing' || simGScenario === 'out_decreasing'
                    ? 'Counter-Clockwise (Anti-Clockwise)'
                    : 'Clockwise'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SIM H: MAGNET MOTION AND INDUCED POLES */}
        {activeMode === 'sim_h_magnet_poles' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Magnet className="w-5 h-5 text-amber-400" />
                  Sim H: Magnet Motion & Near-Face Induced Magnetic Polarity
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Approaching poles induce LIKE polarity (repulsion); receding poles induce OPPOSITE polarity (attraction).
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 04: Lenz's Law
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: 'N_approach', label: 'North Pole Approaching' },
                { id: 'N_recede', label: 'North Pole Receding' },
                { id: 'S_approach', label: 'South Pole Approaching' },
                { id: 'S_recede', label: 'South Pole Receding' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setSimHScenario(item.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                    simHScenario === item.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="bg-[#050816] border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-around gap-6">
              {/* Magnet graphic */}
              <div className="flex items-center gap-3">
                <div className="flex rounded-lg overflow-hidden border border-slate-700 shadow-2xl">
                  {simHScenario.startsWith('N') ? (
                    <>
                      <div className="bg-red-700 text-white font-bold text-sm px-4 py-8">S</div>
                      <div className="bg-blue-700 text-white font-bold text-sm px-4 py-8">N</div>
                    </>
                  ) : (
                    <>
                      <div className="bg-blue-700 text-white font-bold text-sm px-4 py-8">N</div>
                      <div className="bg-red-700 text-white font-bold text-sm px-4 py-8">S</div>
                    </>
                  )}
                </div>
                <div className="text-xs font-mono font-bold text-amber-400">
                  {simHScenario.endsWith('approach') ? '→ Approaching Coil' : '← Receding from Coil'}
                </div>
              </div>

              {/* Coil Face with Induced Pole */}
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full border-4 border-amber-400 flex items-center justify-center bg-slate-950 shadow-xl relative">
                  <span className="text-3xl font-black text-amber-300">
                    {simHScenario === 'N_approach'
                      ? 'N'
                      : simHScenario === 'N_recede'
                      ? 'S'
                      : simHScenario === 'S_approach'
                      ? 'S'
                      : 'N'}
                  </span>
                </div>
                <div className="mt-3 text-xs font-bold text-slate-300">
                  Near Face Polarity:{' '}
                  <span className="text-amber-400 font-mono">
                    {simHScenario === 'N_approach'
                      ? 'North (Repulsion opposes entry)'
                      : simHScenario === 'N_recede'
                      ? 'South (Attraction opposes departure)'
                      : simHScenario === 'S_approach'
                      ? 'South (Repulsion opposes entry)'
                      : 'North (Attraction opposes departure)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIM I: MOVING ROD ON RAILS */}
        {activeMode === 'sim_i_rod_on_rails' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-amber-400" />
                  Sim I: Moving Rod on Rails & Power Conservation
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Motional EMF <InlineMath math="|\mathcal{E}| = B\ell v" />, drag force <InlineMath math="F_{\text{drag}} = \frac{B^2\ell^2 v}{R}" />, mechanical power matches Joule heating.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 05: Motional EMF
              </span>
            </div>

            {/* Calculations & Visual Rails Display */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Rails Viewport */}
              <div className="lg:col-span-2 h-64 border border-slate-800 rounded-xl relative bg-slate-950 p-6 flex flex-col justify-between overflow-hidden">
                {/* Background B-field crosses */}
                <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 items-center justify-items-center opacity-20 pointer-events-none text-cyan-400 font-mono">
                  {[...Array(32)].map((_, i) => <span key={i}>⊗</span>)}
                </div>

                {/* Top rail */}
                <div className="h-2 w-full bg-slate-600 rounded relative z-10" />

                {/* Sliding rod */}
                <div
                  className="absolute top-6 bottom-6 w-3 bg-amber-400 rounded shadow-lg shadow-amber-500/30 z-20 transition-all"
                  style={{ left: `${30 + (Math.sin(time * 2) * 20 + 20)}%` }}
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono text-amber-300 whitespace-nowrap">
                    Rod (ℓ = {simILength} m)
                  </div>
                </div>

                {/* Bottom rail */}
                <div className="h-2 w-full bg-slate-600 rounded relative z-10" />

                {/* Left Load Resistor */}
                <div className="absolute left-6 top-6 bottom-6 w-10 border-l-2 border-slate-600 flex items-center justify-center z-10">
                  <div className="bg-slate-900 border border-slate-700 px-2 py-3 rounded text-[10px] font-mono text-amber-400 -rotate-90">
                    R = {simIRes} Ω
                  </div>
                </div>
              </div>

              {/* Real-time Math Output Card */}
              {(() => {
                const emf = simIB * simILength * simISpeed;
                const current = emf / simIRes;
                const drag = current * simILength * simIB;
                const pMech = drag * simISpeed;
                const pJoule = current * current * simIRes;

                return (
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-center">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Motional EMF</span>
                      <span className="text-xl font-bold font-mono text-amber-400">{emf.toFixed(3)} V</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Induced Current</span>
                      <span className="text-xl font-bold font-mono text-cyan-400">{current.toFixed(3)} A</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Retarding Magnetic Drag</span>
                      <span className="text-xl font-bold font-mono text-rose-400">{drag.toFixed(3)} N</span>
                    </div>
                    <div className="border-t border-slate-800 pt-2 flex items-center justify-between">
                      <span className="text-xs text-slate-300">P_mech = P_joule</span>
                      <span className="text-xs font-mono font-bold text-emerald-400">{pMech.toFixed(3)} W</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">B (Tesla): {simIB.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.05"
                  value={simIB}
                  onChange={e => setSimIB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Length ℓ (m): {simILength.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={simILength}
                  onChange={e => setSimILength(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Speed v (m/s): {simISpeed.toFixed(1)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={simISpeed}
                  onChange={e => setSimISpeed(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Resistance R (Ω): {simIRes.toFixed(1)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={simIRes}
                  onChange={e => setSimIRes(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM J: ROTATING CONDUCTING ROD */}
        {activeMode === 'sim_j_rotating_rod' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-amber-400" />
                  Sim J: Rotating Conducting Rod in Uniform B-Field
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="|\mathcal{E}| = \frac{1}{2} B \omega \ell^2" /> for an end-pivoted rod. Center-pivoted rod gives 0 V tip-to-tip!
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 05: Motional EMF
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Rotating Canvas View */}
              <div className="h-64 border border-slate-800 rounded-xl relative bg-slate-950 flex items-center justify-center overflow-hidden">
                <div
                  className="relative transition-transform duration-75 flex items-center"
                  style={{ transform: `rotate(${(time * simJOmega * 180 / Math.PI) % 360}deg)` }}
                >
                  {simJPivot === 'end' ? (
                    <div className="w-36 h-2 bg-amber-400 rounded-full origin-left flex items-center justify-end">
                      <div className="w-3 h-3 rounded-full bg-cyan-400" />
                    </div>
                  ) : (
                    <div className="w-52 h-2 bg-amber-400 rounded-full flex items-center justify-between">
                      <div className="w-3 h-3 rounded-full bg-cyan-400" />
                      <div className="w-3 h-3 rounded-full bg-red-400 mx-auto" />
                      <div className="w-3 h-3 rounded-full bg-cyan-400" />
                    </div>
                  )}
                </div>
                {/* Center Pivot Point */}
                <div className="w-4 h-4 rounded-full bg-slate-400 border-2 border-slate-950 z-30" />
              </div>

              {/* Calculations and Output */}
              {(() => {
                const emfEnd = 0.5 * simJB * simJOmega * (simJLength * simJLength);
                const emfCenterTip = 0.5 * simJB * simJOmega * ((simJLength / 2) * (simJLength / 2));
                const emfTipToTip = 0.0;

                return (
                  <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-around">
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={() => setSimJPivot('end')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                          simJPivot === 'end'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        End Pivoted
                      </button>
                      <button
                        onClick={() => setSimJPivot('center')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                          simJPivot === 'center'
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        Center Pivoted
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-slate-400 block font-semibold">Tip-to-Pivot Induced EMF:</span>
                        <span className="text-2xl font-bold font-mono text-amber-400">
                          {simJPivot === 'end' ? emfEnd.toFixed(3) : emfCenterTip.toFixed(3)} V
                        </span>
                      </div>
                      {simJPivot === 'center' && (
                        <div>
                          <span className="text-xs text-slate-400 block font-semibold">Tip-to-Tip Total EMF:</span>
                          <span className="text-2xl font-bold font-mono text-emerald-400">
                            {emfTipToTip.toFixed(3)} V (Zero Potential Difference)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">B (Tesla): {simJB.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.05"
                  value={simJB}
                  onChange={e => setSimJB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Angular Speed ω (rad/s): {simJOmega.toFixed(1)}</label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={simJOmega}
                  onChange={e => setSimJOmega(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Length ℓ (m): {simJLength.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.2"
                  max="1.5"
                  step="0.05"
                  value={simJLength}
                  onChange={e => setSimJLength(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM K: SELF-INDUCTANCE EXPLORER */}
        {activeMode === 'sim_k_self_inductance' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" />
                  Sim K: Self-Inductance Back-EMF & Stored Energy
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="\Lambda = L I" />, Back EMF <InlineMath math="\mathcal{E}_L = -L \frac{dI}{dt}" />, Stored Energy <InlineMath math="U_L = \frac{1}{2} L I^2" />.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 06: Inductance
              </span>
            </div>

            {/* Real-time Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-xs font-mono text-slate-400 uppercase">Self Flux Linkage (Λ)</span>
                <div className="text-2xl font-bold font-mono text-amber-400">
                  {(simKL * simKI).toFixed(3)} Wb-turn
                </div>
                <span className="text-[10px] text-slate-500">Λ = L · I</span>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-xs font-mono text-slate-400 uppercase">Self-Induced Back EMF (ℰ_L)</span>
                <div className="text-2xl font-bold font-mono text-cyan-400">
                  {(-simKL * simKdIdt).toFixed(2)} V
                </div>
                <span className="text-[10px] text-slate-500">
                  {simKdIdt < 0 ? 'Forward EMF (Aids current)' : 'Opposing Back EMF'}
                </span>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-xs font-mono text-slate-400 uppercase">Magnetic Stored Energy (U_L)</span>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {(0.5 * simKL * simKI * simKI).toFixed(3)} J
                </div>
                <span className="text-[10px] text-slate-500">U_L = ½ L I²</span>
              </div>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Inductance L (H): {simKL.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.05"
                  max="1.5"
                  step="0.05"
                  value={simKL}
                  onChange={e => setSimKL(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Current I (A): {simKI.toFixed(1)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={simKI}
                  onChange={e => setSimKI(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Rate dI/dt (A/s): {simKdIdt.toFixed(1)}</label>
                <input
                  type="range"
                  min="-30.0"
                  max="30.0"
                  step="2.0"
                  value={simKdIdt}
                  onChange={e => setSimKdIdt(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM L: SOLENOID INDUCTANCE */}
        {activeMode === 'sim_l_solenoid_ind' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Radio className="w-5 h-5 text-amber-400" />
                  Sim L: Solenoid Inductance & N² Geometric Scaling
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="L = \frac{\mu_r \mu_0 N^2 A}{\ell} = \mu_r \mu_0 n^2 A \ell" />. Quadruples when turn count N doubles.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 06: Inductance
              </span>
            </div>

            {(() => {
              const mu0 = 4 * Math.PI * 1e-7;
              const area = Math.PI * simLRadius * simLRadius;
              const ind = (simLMuR * mu0 * simLTurns * simLTurns * area) / simLLength;

              return (
                <div className="bg-[#050816] p-6 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-400 font-semibold uppercase">Geometry Summary</div>
                    <div className="text-xs text-slate-300 space-y-1 font-mono">
                      <div>Total Turns N: {simLTurns}</div>
                      <div>Length ℓ: {simLLength.toFixed(2)} m</div>
                      <div>Cross-section Radius r: {(simLRadius * 100).toFixed(1)} cm</div>
                      <div>Area A = πr²: {(area * 1e4).toFixed(2)} cm²</div>
                      <div>Turn density n = N/ℓ: {(simLTurns / simLLength).toFixed(0)} turns/m</div>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-center">
                    <span className="text-xs text-slate-400 font-semibold uppercase">Computed Self-Inductance</span>
                    <span className="text-3xl font-black font-mono text-amber-400 mt-1">
                      {(ind * 1e3).toFixed(3)} mH
                    </span>
                    <span className="text-xs font-mono text-slate-400 mt-0.5">
                      ({ind.toExponential(4)} H)
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* Sliders */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Turns N: {simLTurns}</label>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={simLTurns}
                  onChange={e => setSimLTurns(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Length ℓ (m): {simLLength.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.2"
                  max="1.5"
                  step="0.05"
                  value={simLLength}
                  onChange={e => setSimLLength(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Radius r (cm): {(simLRadius * 100).toFixed(1)}</label>
                <input
                  type="range"
                  min="0.01"
                  max="0.05"
                  step="0.005"
                  value={simLRadius}
                  onChange={e => setSimLRadius(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Core μ_r: {simLMuR}</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSimLMuR(1)}
                    className={`flex-1 py-1 text-xs rounded border ${
                      simLMuR === 1 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Air (1)
                  </button>
                  <button
                    onClick={() => setSimLMuR(500)}
                    className={`flex-1 py-1 text-xs rounded border ${
                      simLMuR === 500 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Iron (500)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIM M: MUTUAL INDUCTION EXPLORER */}
        {activeMode === 'sim_m_mutual_ind' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-400" />
                  Sim M: Mutual Induction & Neumann Reciprocity
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="|\mathcal{E}_2| = M \left|\frac{dI_1}{dt}\right|" /> with Neumann reciprocity <InlineMath math="M_{12} = M_{21} = M" />.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 06: Inductance
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              <div className="space-y-4">
                <div className="text-xs font-bold text-amber-400 uppercase">Driving Parameters</div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Mutual Inductance M: {(simMM * 1000).toFixed(0)} mH</label>
                  <input
                    type="range"
                    min="0.01"
                    max="0.2"
                    step="0.01"
                    value={simMM}
                    onChange={e => setSimMM(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Primary Rate dI₁/dt: {simMdI1.toFixed(1)} A/s</label>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    step="5"
                    value={simMdI1}
                    onChange={e => setSimMdI1(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>

              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-center">
                <span className="text-xs font-mono text-slate-400 uppercase">Induced Secondary EMF (ℰ₂)</span>
                <span className="text-3xl font-black font-mono text-amber-400 mt-1">
                  {(-simMM * simMdI1).toFixed(2)} V
                </span>
                <span className="text-xs font-mono text-slate-400 mt-0.5">
                  Magnitude: |ℰ₂| = {Math.abs(-simMM * simMdI1).toFixed(2)} V
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SIM N: INDUCTOR MAGNETIC ENERGY */}
        {activeMode === 'sim_n_inductor_energy' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" />
                  Sim N: Inductor Magnetic Energy Quadratic Curve
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <InlineMath math="U_L = \frac{1}{2} L I^2" />. Doubling current quadruples stored energy.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 06: Inductance
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Quadratic Graph */}
              <div className="h-60 border border-slate-800 rounded-xl p-4 bg-slate-950 flex flex-col justify-between">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>U_L vs Current I</span>
                  <span className="text-amber-400 font-bold">
                    U_L = {(0.5 * simNL * simNI * simNI).toFixed(2)} J
                  </span>
                </div>
                <div className="h-40 w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                    <line x1="0" y1="95" x2="200" y2="95" stroke="#334155" />
                    <line x1="10" y1="5" x2="10" y2="95" stroke="#334155" />
                    <path
                      d={(() => {
                        let pts = [];
                        for (let x = 0; x <= 10; x += 0.2) {
                          const svgX = 10 + (x / 10) * 180;
                          const u = 0.5 * simNL * x * x;
                          const maxU = 0.5 * simNL * 100;
                          const svgY = 95 - (u / maxU) * 85;
                          pts.push(`${svgX},${svgY}`);
                        }
                        return `M ${pts.join(' L ')}`;
                      })()}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                    />
                    {/* Active operating point */}
                    {(() => {
                      const curX = 10 + (simNI / 10) * 180;
                      const curU = 0.5 * simNL * simNI * simNI;
                      const maxU = 0.5 * simNL * 100;
                      const curY = 95 - (curU / maxU) * 85;
                      return <circle cx={curX} cy={curY} r="5" fill="#06b6d4" className="animate-ping" />;
                    })()}
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>I = 0 A</span>
                  <span>I = 5 A</span>
                  <span>I = 10 A</span>
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-4 flex flex-col justify-center">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Inductance L (H): {simNL.toFixed(2)}</label>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={simNL}
                    onChange={e => setSimNL(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Operating Current I (A): {simNI.toFixed(1)}</label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={simNI}
                    onChange={e => setSimNI(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIM O: AC GENERATOR STUDIO (HIGHEST PRIORITY) */}
        {activeMode === 'sim_o_ac_generator' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <SunMedium className="w-5 h-5 text-amber-400" />
                    Sim O: AC Generator Engineering Studio
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px] border border-amber-500/40">
                    Highest Priority
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Rotating armature coil, brass slip rings, carbon brushes, and real-time sinusoidal output <InlineMath math="\mathcal{E}(t) = NBA\omega\sin\omega t" />.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 07: AC Generator
              </span>
            </div>

            {/* Main Interactive Studio Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
              {/* Graphic Alternator 3D Representation */}
              <div className="lg:col-span-2 h-72 border border-slate-800 rounded-xl relative bg-slate-950 p-4 flex items-center justify-between overflow-hidden">
                {/* North Magnet Pole (Left) */}
                <div className="w-20 h-48 bg-gradient-to-r from-blue-900 to-blue-700 border border-blue-500 rounded-r-2xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl font-black text-white">N</span>
                </div>

                {/* Rotating Armature Coil (Center) */}
                <div className="relative flex flex-col items-center">
                  <div
                    className="w-36 h-40 border-4 border-amber-400 bg-amber-500/10 rounded-lg flex items-center justify-center transition-transform duration-75 shadow-xl shadow-amber-500/10"
                    style={{ transform: `rotateY(${((time * simOOmega * 180 / Math.PI) % 360)}deg)` }}
                  >
                    <div className="w-20 h-0.5 bg-red-400" />
                  </div>
                  {/* Shaft */}
                  <div className="w-2 h-16 bg-slate-500 -mt-2" />
                  {/* Slip Rings & Brushes */}
                  <div className="flex gap-2 -mt-1">
                    <div className="w-5 h-5 rounded-full border-2 border-amber-400 bg-amber-600/40" />
                    <div className="w-5 h-5 rounded-full border-2 border-amber-400 bg-amber-600/40" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1">Slip Rings & Brushes</span>
                </div>

                {/* South Magnet Pole (Right) */}
                <div className="w-20 h-48 bg-gradient-to-l from-red-900 to-red-700 border border-red-500 rounded-l-2xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl font-black text-white">S</span>
                </div>

                {/* Instantaneous Angle & State Badge */}
                {(() => {
                  const deg = ((time * simOOmega * 180 / Math.PI) % 360);
                  const isPerp = Math.abs(deg - 0) < 10 || Math.abs(deg - 180) < 10 || Math.abs(deg - 360) < 10;
                  const isPara = Math.abs(deg - 90) < 10 || Math.abs(deg - 270) < 10;

                  return (
                    <div className="absolute bottom-3 left-4 bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-mono">
                      <span>θ = {deg.toFixed(0)}° </span>
                      {isPerp && <span className="text-amber-400 font-bold">| Max Flux (EMF = 0)</span>}
                      {isPara && <span className="text-cyan-400 font-bold">| Zero Flux (Peak EMF)</span>}
                    </div>
                  );
                })()}
              </div>

              {/* Real-time Generator Electrical Metrics */}
              {(() => {
                const peakEmf = simON * simOB * simOA * simOOmega;
                const instEmf = peakEmf * Math.sin(time * simOOmega);
                const instFlux = simON * simOB * simOA * Math.cos(time * simOOmega);
                const freq = simOOmega / (2 * Math.PI);
                const period = 1 / freq;

                return (
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-center">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Instantaneous EMF ℰ(t)</span>
                      <span className="text-2xl font-bold font-mono text-amber-400">{instEmf.toFixed(2)} V</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Peak EMF ℰ_max</span>
                      <span className="text-xl font-bold font-mono text-cyan-400">{peakEmf.toFixed(2)} V</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">RMS EMF ℰ_rms</span>
                      <span className="text-base font-bold font-mono text-emerald-400">
                        {(peakEmf / Math.SQRT2).toFixed(2)} V
                      </span>
                    </div>
                    <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>f = {freq.toFixed(1)} Hz</span>
                      <span>T = {(period * 1000).toFixed(1)} ms</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Turns N: {simON}</label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={simON}
                  onChange={e => setSimON(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Area A (m²): {simOA.toFixed(3)}</label>
                <input
                  type="range"
                  min="0.01"
                  max="0.10"
                  step="0.005"
                  value={simOA}
                  onChange={e => setSimOA(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">B (Tesla): {simOB.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={simOB}
                  onChange={e => setSimOB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Speed ω (rad/s): {simOOmega.toFixed(0)}</label>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={simOOmega}
                  onChange={e => setSimOOmega(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIM P: GENERATOR SYNCHRONIZED FLUX & EMF GRAPHS */}
        {activeMode === 'sim_p_generator_sync' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" />
                  Sim P: Generator Synchronized Flux & EMF Waveforms
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  At flux maximum, EMF is zero. At flux zero, EMF magnitude is maximum.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 07: AC Generator
              </span>
            </div>

            <div className="bg-[#050816] p-6 rounded-xl border border-slate-800 space-y-4">
              <div className="h-64 border border-slate-800 rounded-xl p-4 bg-slate-950 flex flex-col justify-between">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-400 font-bold">—— Magnetic Flux Linkage Λ(t)</span>
                  <span className="text-cyan-400 font-bold">—— Induced EMF ℰ(t)</span>
                </div>

                <div className="h-44 w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                    <line x1="0" y1="50" x2="200" y2="50" stroke="#334155" />
                    {/* Flux Curve (Cosine) */}
                    <path
                      d={(() => {
                        let pts = [];
                        for (let x = 0; x <= 200; x += 2) {
                          const y = 50 - 35 * Math.cos((x / 200) * 4 * Math.PI);
                          pts.push(`${x},${y}`);
                        }
                        return `M ${pts.join(' L ')}`;
                      })()}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                    />
                    {/* EMF Curve (Sine) */}
                    <path
                      d={(() => {
                        let pts = [];
                        for (let x = 0; x <= 200; x += 2) {
                          const y = 50 - 35 * Math.sin((x / 200) * 4 * Math.PI);
                          pts.push(`${x},${y}`);
                        }
                        return `M ${pts.join(' L ')}`;
                      })()}
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="2.5"
                    />
                    {/* Scrubber vertical bar */}
                    <line
                      x1={(time * 4 % (4 * Math.PI)) / (4 * Math.PI) * 200}
                      y1="0"
                      x2={(time * 4 % (4 * Math.PI)) / (4 * Math.PI) * 200}
                      y2="100"
                      stroke="#e11d48"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>t = 0 (Λ = max, ℰ = 0)</span>
                  <span>T/4 (Λ = 0, ℰ = ℰ_max)</span>
                  <span>T/2 (Λ = -max, ℰ = 0)</span>
                  <span>3T/4 (Λ = 0, ℰ = -ℰ_max)</span>
                  <span>T (Cycle)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIM Q: GENERATOR FREQUENCY & PEAK EMF EXPLORER */}
        {activeMode === 'sim_q_frequency_peak' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" />
                  Sim Q: Generator Speed vs Frequency & Peak Voltage
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Doubling rotational speed ω doubles both the generated peak voltage <InlineMath math="\mathcal{E}_{\max}" /> AND output frequency <InlineMath math="f" />.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-amber-300 border border-slate-700">
                Module 07: AC Generator
              </span>
            </div>

            {(() => {
              const peak1 = simQN * simQB * simQA * simQOmega;
              const freq1 = simQOmega / (2 * Math.PI);
              const period1 = 1 / freq1;

              const peak2 = peak1 * 2;
              const freq2 = freq1 * 2;
              const period2 = period1 / 2;

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#050816] p-6 rounded-xl border border-slate-800">
                  <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-xs font-bold text-amber-400 uppercase">Standard Speed (ω = {simQOmega} rad/s)</span>
                    <div className="text-xl font-bold font-mono text-white">Peak EMF: {peak1.toFixed(1)} V</div>
                    <div className="text-sm font-mono text-cyan-300">Frequency: {freq1.toFixed(1)} Hz</div>
                    <div className="text-sm font-mono text-slate-400">Time Period: {(period1 * 1000).toFixed(1)} ms</div>
                  </div>

                  <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-xs font-bold text-emerald-400 uppercase">Doubled Speed (2ω = {simQOmega * 2} rad/s)</span>
                    <div className="text-xl font-bold font-mono text-emerald-400">Peak EMF: {peak2.toFixed(1)} V (2×)</div>
                    <div className="text-sm font-mono text-emerald-300">Frequency: {freq2.toFixed(1)} Hz (2×)</div>
                    <div className="text-sm font-mono text-slate-400">Time Period: {(period2 * 1000).toFixed(1)} ms (½)</div>
                  </div>
                </div>
              );
            })()}

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#050816] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Rotor Speed ω (rad/s): {simQOmega.toFixed(0)}</label>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={simQOmega}
                  onChange={e => setSimQOmega(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Turns N: {simQN}</label>
                <input
                  type="range"
                  min="50"
                  max="300"
                  step="25"
                  value={simQN}
                  onChange={e => setSimQN(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Field B (T): {simQB.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={simQB}
                  onChange={e => setSimQB(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple inline battery icon helper
const BatteryIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
    <line x1="22" y1="11" x2="22" y2="13" />
    <line x1="6" y1="11" x2="6" y2="13" />
    <line x1="10" y1="10" x2="10" y2="14" />
  </svg>
);

export default InteractiveInductionVisualizer;
