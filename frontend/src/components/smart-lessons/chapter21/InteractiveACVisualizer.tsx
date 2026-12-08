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
  Binary
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type ACSimMode =
  | 'sim_a_waveform_rms'         // Sim A: AC Sinusoidal Waveform & RMS Explorer
  | 'sim_b_resistor_phase'        // Sim B: Pure Resistor V-I Phase Relationship
  | 'sim_c_phasor_rotation'       // Sim C: Rotating Phasor Simulator
  | 'sim_d_inductor_lag'          // Sim D: Pure Inductor & 90-Deg Current Lag
  | 'sim_e_capacitor_lead'        // Sim E: Pure Capacitor & 90-Deg Current Lead
  | 'sim_f_xl_frequency'          // Sim F: Inductive Reactance vs Frequency
  | 'sim_g_xc_frequency'          // Sim G: Capacitive Reactance vs Frequency
  | 'sim_h_reactance_crossover'   // Sim H: Reactance Crossover (XL vs XC)
  | 'sim_i_series_lcr_triangle'   // Sim I: Series LCR Circuit Phasor & Impedance Triangle
  | 'sim_j_lcr_voltage_phasor'    // Sim J: Series LCR Voltage Phasor Addition
  | 'sim_k_lcr_resonance'         // Sim K: Series LCR Resonance & Frequency Response Curve
  | 'sim_l_quality_bandwidth'     // Sim L: Quality Factor & Bandwidth Explorer
  | 'sim_m_power_pulsation'       // Sim M: Instantaneous vs Average AC Power Pulsation
  | 'sim_n_power_triangle'        // Sim N: Power Triangle Explorer (P, Q, S)
  | 'sim_o_wattless_current'      // Sim O: Wattless Current Decomposition
  | 'sim_p_transformer_ratio'     // Sim P: Ideal Transformer Turns Ratio & Voltage/Current
  | 'sim_q_transformer_losses'    // Sim Q: Real Transformer Losses & Efficiency
  | 'sim_r_transmission_efficiency'; // Sim R: High-Voltage AC Power Transmission Efficiency

interface InteractiveACVisualizerProps {
  initialMode?: ACSimMode;
  onModeChange?: (mode: ACSimMode) => void;
  className?: string;
}

interface SimMenuItem {
  id: ACSimMode;
  letter: string;
  title: string;
  category: string;
  badge?: string;
}

const SIM_MENU: SimMenuItem[] = [
  { id: 'sim_a_waveform_rms', letter: 'A', title: 'AC Waveform & RMS Explorer', category: 'AC Fundamentals' },
  { id: 'sim_b_resistor_phase', letter: 'B', title: 'Pure Resistor Phase', category: 'AC Fundamentals' },
  { id: 'sim_c_phasor_rotation', letter: 'C', title: 'Rotating Phasor Simulator', category: 'Phasor Geometry', badge: 'Core' },
  { id: 'sim_d_inductor_lag', letter: 'D', title: 'Pure Inductor & 90° Lag', category: 'Pure Components' },
  { id: 'sim_e_capacitor_lead', letter: 'E', title: 'Pure Capacitor & 90° Lead', category: 'Pure Components' },
  { id: 'sim_f_xl_frequency', letter: 'F', title: 'Inductive Reactance vs f', category: 'Reactance' },
  { id: 'sim_g_xc_frequency', letter: 'G', title: 'Capacitive Reactance vs f', category: 'Reactance' },
  { id: 'sim_h_reactance_crossover', letter: 'H', title: 'Reactance Crossover (XL vs XC)', category: 'Reactance' },
  { id: 'sim_i_series_lcr_triangle', letter: 'I', title: 'LCR Impedance Triangle', category: 'Series LCR', badge: 'High Yield' },
  { id: 'sim_j_lcr_voltage_phasor', letter: 'J', title: 'LCR Voltage Phasor Addition', category: 'Series LCR' },
  { id: 'sim_k_lcr_resonance', letter: 'K', title: 'LCR Resonance Curve', category: 'Series LCR', badge: 'High Yield' },
  { id: 'sim_l_quality_bandwidth', letter: 'L', title: 'Q-Factor & Bandwidth', category: 'Series LCR' },
  { id: 'sim_m_power_pulsation', letter: 'M', title: 'Instantaneous Power Pulsation', category: 'AC Power' },
  { id: 'sim_n_power_triangle', letter: 'N', title: 'Power Triangle (P, Q, S)', category: 'AC Power' },
  { id: 'sim_o_wattless_current', letter: 'O', title: 'Wattless Current Vector', category: 'AC Power' },
  { id: 'sim_p_transformer_ratio', letter: 'P', title: 'Transformer Turns Ratio', category: 'Transformers' },
  { id: 'sim_q_transformer_losses', letter: 'Q', title: 'Transformer Losses & Efficiency', category: 'Transformers' },
  { id: 'sim_r_transmission_efficiency', letter: 'R', title: 'Grid Transmission Efficiency', category: 'Transformers' },
];

export const InteractiveACVisualizer: React.FC<InteractiveACVisualizerProps> = ({
  initialMode = 'sim_c_phasor_rotation',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<ACSimMode>(initialMode);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  useEffect(() => {
    setActiveMode(initialMode);
  }, [initialMode]);

  const handleSelectMode = (mode: ACSimMode) => {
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

  // Sim A State: AC Waveform & RMS
  const [simAVm, setSimAVm] = useState<number>(100);
  const [simAf, setSimAf] = useState<number>(50);

  // Sim B State: Pure Resistor
  const [simBR, setSimBR] = useState<number>(20);
  const [simBVrms, setSimBVrms] = useState<number>(100);

  // Sim C State: Rotating Phasor
  const [simCPhaseDeg, setSimCPhaseDeg] = useState<number>(45);
  const [simCSpeed, setSimCSpeed] = useState<number>(1.0);

  // Sim D State: Pure Inductor
  const [simDL, setSimDL] = useState<number>(0.2);
  const [simDf, setSimDf] = useState<number>(50);
  const [simDVrms, setSimDVrms] = useState<number>(100);

  // Sim E State: Pure Capacitor
  const [simEC, setSimEC] = useState<number>(100); // microfarads
  const [simEf, setSimEf] = useState<number>(50);
  const [simEVrms, setSimEVrms] = useState<number>(100);

  // Sim F State: Inductive Reactance vs f
  const [simFL, setSimFL] = useState<number>(0.2);

  // Sim G State: Capacitive Reactance vs f
  const [simGC, setSimGC] = useState<number>(50); // microfarads

  // Sim H State: Reactance Crossover
  const [simHL, setSimHL] = useState<number>(0.2);
  const [simHC, setSimHC] = useState<number>(50);

  // Sim I State: Series LCR Impedance Triangle
  const [simIR, setSimIR] = useState<number>(30);
  const [simIXL, setSimIXL] = useState<number>(60);
  const [simIXC, setSimIXC] = useState<number>(25);

  // Sim J State: LCR Voltage Phasors
  const [simJVR, setSimJVR] = useState<number>(60);
  const [simJVL, setSimJVL] = useState<number>(80);
  const [simJVC, setSimJVC] = useState<number>(35);

  // Sim K State: LCR Resonance Curve
  const [simKL, setSimKL] = useState<number>(0.2);
  const [simKC, setSimKC] = useState<number>(50);
  const [simKR, setSimKR] = useState<number>(30);
  const [simKV, setSimKV] = useState<number>(120);

  // Sim L State: Q-Factor and Bandwidth
  const [simLL, setSimLL] = useState<number>(0.2);
  const [simLC, setSimLC] = useState<number>(50);
  const [simLR, setSimLR] = useState<number>(20);

  // Sim M State: Power Pulsation
  const [simMPhaseDeg, setSimMPhaseDeg] = useState<number>(45);
  const [simMVrms, setSimMVrms] = useState<number>(120);
  const [simMIrms, setSimMIrms] = useState<number>(4);

  // Sim N State: Power Triangle
  const [simNP, setSimNP] = useState<number>(800); // W
  const [simNQ, setSimNQ] = useState<number>(600); // var

  // Sim O State: Wattless Current
  const [simOIrms, setSimOIrms] = useState<number>(10);
  const [simOPhaseDeg, setSimOPhaseDeg] = useState<number>(53.13);

  // Sim P State: Transformer Turns Ratio
  const [simPNp, setSimPNp] = useState<number>(500);
  const [simPNs, setSimPNs] = useState<number>(100);
  const [simPVp, setSimPVp] = useState<number>(240);
  const [simPRload, setSimPRload] = useState<number>(20);

  // Sim Q State: Transformer Losses & Efficiency
  const [simQPout, setSimQPout] = useState<number>(1000);
  const [simQRp, setSimQRp] = useState<number>(0.5);
  const [simQRs, setSimQRs] = useState<number>(0.2);
  const [simQLaminated, setSimQLaminated] = useState<boolean>(true);

  // Sim R State: Transmission Efficiency
  const [simRPowerMW, setSimRPowerMW] = useState<number>(10);
  const [simRRline, setSimRRline] = useState<number>(10);
  const [simRVoltageKV, setSimRVoltageKV] = useState<number>(132);

  // Category grouping for simulation picker
  const categories = Array.from(new Set(SIM_MENU.map(item => item.category)));

  return (
    <div className={`bg-[#080C1F] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col ${className}`}>
      {/* Studio Header Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold shadow-inner">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-400">Interactive AC Physics Studio</span>
              <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono">18 Simulations</span>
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
          {/* Simulation Viewport Components based on activeMode */}
          {activeMode === 'sim_a_waveform_rms' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Sinusoidal AC Waveform</span>
                <span className="text-xs font-mono text-amber-400">v(t) = {simAVm}·sin({(2 * Math.PI * simAf).toFixed(0)}t)</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                {/* Center axis */}
                <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="40" y1="20" x2="40" y2="200" stroke="#334155" strokeWidth="1" />
                {/* RMS guides */}
                <line x1="40" y1={110 - (simAVm / 200) * 80 * 0.7071} x2="480" y2={110 - (simAVm / 200) * 80 * 0.7071} stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
                <line x1="40" y1={110 + (simAVm / 200) * 80 * 0.7071} x2="480" y2={110 + (simAVm / 200) * 80 * 0.7071} stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
                {/* Wave path */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const tVal = (x / 440) * (2 / simAf) * 50 + time * 0.05;
                    const y = 110 - Math.sin(tVal * 2 * Math.PI * 0.5) * ((simAVm / 200) * 80);
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                <text x="45" y={105 - (simAVm / 200) * 80 * 0.7071} fill="#f59e0b" fontSize="10" fontFamily="monospace">+V_rms ({(simAVm * 0.7071).toFixed(1)} V)</text>
                <text x="45" y="30" fill="#38bdf8" fontSize="10" fontFamily="monospace">+V_m ({simAVm} V)</text>
                <text x="45" y="195" fill="#38bdf8" fontSize="10" fontFamily="monospace">-V_m (-{simAVm} V)</text>
                <text x="440" y="125" fill="#94a3b8" fontSize="10" fontFamily="monospace">t</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Peak Amplitude</div>
                  <div className="text-sky-400 font-bold">{simAVm} V</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">RMS (Root-Mean-Square)</div>
                  <div className="text-amber-400 font-bold">{(simAVm / Math.sqrt(2)).toFixed(2)} V</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Rectified Half-Cycle Avg</div>
                  <div className="text-emerald-400 font-bold">{(2 * simAVm / Math.PI).toFixed(2)} V</div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sim_b_resistor_phase' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Pure Resistor V-I Synchronization (φ = 0°)</span>
                <span className="text-xs font-mono text-emerald-400">In Phase</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                {/* Voltage Wave (Sky blue) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 70) + time;
                    const y = 110 - Math.sin(angle) * 75;
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                {/* Current Wave (Amber) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 70) + time;
                    const currentAmp = (simBVrms / simBR) * 10;
                    const y = 110 - Math.sin(angle) * Math.min(75, Math.max(15, currentAmp));
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <text x="50" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">v(t) [Voltage]</text>
                <text x="170" y="25" fill="#f59e0b" fontSize="10" fontFamily="monospace">i(t) [Current, in phase]</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">RMS Current</div>
                  <div className="text-amber-400 font-bold">{(simBVrms / simBR).toFixed(2)} A</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Phase Difference φ</div>
                  <div className="text-emerald-400 font-bold">0.0°</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Average Power</div>
                  <div className="text-purple-400 font-bold">{((simBVrms * simBVrms) / simBR).toFixed(1)} W</div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sim_c_phasor_rotation' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Rotating Phasor Diagram & Waveform Projection</span>
                <span className="text-xs font-mono text-amber-400">ω = {(simCSpeed * 2 * Math.PI).toFixed(1)} rad/s</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                {/* Left circle: Phasor wheel */}
                <circle cx="110" cy="110" r="70" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <line x1="40" y1="110" x2="180" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="110" y1="40" x2="110" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />

                {/* Rotating Voltage Phasor */}
                {(() => {
                  const theta = time * simCSpeed;
                  const vx = 110 + Math.cos(theta) * 65;
                  const vy = 110 - Math.sin(theta) * 65;
                  const phiRad = (simCPhaseDeg * Math.PI) / 180;
                  const ix = 110 + Math.cos(theta - phiRad) * 45;
                  const iy = 110 - Math.sin(theta - phiRad) * 45;
                  return (
                    <>
                      {/* Phasor vectors */}
                      <line x1="110" y1="110" x2={vx} y2={vy} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
                      <circle cx={vx} cy={vy} r="3" fill="#38bdf8" />
                      <line x1="110" y1="110" x2={ix} y2={iy} stroke="#f59e0b" strokeWidth="2" />
                      <circle cx={ix} cy={iy} r="2.5" fill="#f59e0b" />
                      {/* Projection line to wave */}
                      <line x1={vx} y1={vy} x2="220" y2={vy} stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                    </>
                  );
                })()}

                {/* Waveform projection right */}
                <line x1="220" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
                <path
                  d={Array.from({ length: 260 }).map((_, x) => {
                    const theta = time * simCSpeed - (x / 25);
                    const y = 110 - Math.sin(theta) * 65;
                    return `${x === 0 ? 'M' : 'L'} ${220 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <path
                  d={Array.from({ length: 260 }).map((_, x) => {
                    const theta = time * simCSpeed - (x / 25) - (simCPhaseDeg * Math.PI) / 180;
                    const y = 110 - Math.sin(theta) * 45;
                    return `${x === 0 ? 'M' : 'L'} ${220 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />
                <text x="50" y="35" fill="#38bdf8" fontSize="10" fontFamily="monospace">V Phasor</text>
                <text x="110" y="35" fill="#f59e0b" fontSize="10" fontFamily="monospace">I Phasor (lag={simCPhaseDeg}°)</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Phasor Angle ωt</div>
                  <div className="text-sky-400 font-bold">{(((time * simCSpeed * 180) / Math.PI) % 360).toFixed(0)}°</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Phase Lag φ</div>
                  <div className="text-amber-400 font-bold">{simCPhaseDeg}°</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Time Shift Δt</div>
                  <div className="text-emerald-400 font-bold">{((simCPhaseDeg / 360) * 20).toFixed(2)} ms</div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sim_d_inductor_lag' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Pure Inductor: Current Lags Voltage by 90° (π/2)</span>
                <span className="text-xs font-mono text-amber-400">X_L = {(2 * Math.PI * simDf * simDL).toFixed(1)} Ω</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                {/* Voltage Wave (Blue) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 50) + time;
                    const y = 110 - Math.sin(angle) * 70;
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                {/* Current Wave (Amber, lagging by 90 deg = pi/2) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 50) + time - Math.PI / 2;
                    const y = 110 - Math.sin(angle) * 50;
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <text x="50" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">v_L(t) = V_m·sin(ωt)</text>
                <text x="220" y="25" fill="#f59e0b" fontSize="10" fontFamily="monospace">i_L(t) = I_m·sin(ωt - 90°)</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Inductive Reactance</div>
                  <div className="text-sky-400 font-bold">{(2 * Math.PI * simDf * simDL).toFixed(2)} Ω</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">RMS Current</div>
                  <div className="text-amber-400 font-bold">{(simDVrms / (2 * Math.PI * simDf * simDL)).toFixed(2)} A</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Average Power Dissipated</div>
                  <div className="text-emerald-400 font-bold">0.0 W (Pure Reactive)</div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sim_e_capacitor_lead' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">Pure Capacitor: Current Leads Voltage by 90° (+π/2)</span>
                <span className="text-xs font-mono text-emerald-400">X_C = {(1 / (2 * Math.PI * simEf * (simEC * 1e-6))).toFixed(1)} Ω</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                {/* Voltage Wave (Blue) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 50) + time;
                    const y = 110 - Math.sin(angle) * 70;
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                {/* Current Wave (Emerald, leading by 90 deg = +pi/2) */}
                <path
                  d={Array.from({ length: 440 }).map((_, x) => {
                    const angle = (x / 50) + time + Math.PI / 2;
                    const y = 110 - Math.sin(angle) * 50;
                    return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <text x="50" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">v_C(t) = V_m·sin(ωt)</text>
                <text x="220" y="25" fill="#10b981" fontSize="10" fontFamily="monospace">i_C(t) = I_m·sin(ωt + 90°)</text>
              </svg>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Capacitive Reactance</div>
                  <div className="text-sky-400 font-bold">{(1 / (2 * Math.PI * simEf * (simEC * 1e-6))).toFixed(2)} Ω</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">RMS Current</div>
                  <div className="text-emerald-400 font-bold">{(simEVrms / (1 / (2 * Math.PI * simEf * (simEC * 1e-6)))).toFixed(2)} A</div>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Average Power Dissipated</div>
                  <div className="text-purple-400 font-bold">0.0 W (Pure Reactive)</div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'sim_f_xl_frequency' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">X_L = 2πfL (Linear Proportionality with Frequency)</span>
                <span className="text-xs font-mono text-sky-400">Slope = 2πL = {(2 * Math.PI * simFL).toFixed(3)} Ω/Hz</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                {/* Straight line for XL */}
                <line x1="50" y1="180" x2="450" y2="30" stroke="#38bdf8" strokeWidth="2.5" />
                <circle cx="250" cy="105" r="4" fill="#f59e0b" />
                <text x="260" y="105" fill="#f59e0b" fontSize="10" fontFamily="monospace">f = 50 Hz, X_L = {(2 * Math.PI * 50 * simFL).toFixed(1)} Ω</text>
                <text x="55" y="35" fill="#94a3b8" fontSize="10" fontFamily="monospace">X_L (Ω)</text>
                <text x="440" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">f (Hz)</text>
                <text x="45" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">0</text>
              </svg>
              <div className="mt-3 text-xs font-mono text-slate-300 bg-slate-900 p-2 rounded border border-slate-800">
                At DC (f = 0 Hz): <span className="text-emerald-400 font-bold">X_L = 0 Ω</span> (Inductor acts as a perfect short circuit).
              </div>
            </div>
          )}

          {activeMode === 'sim_g_xc_frequency' && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-400">X_C = 1/(2πfC) (Hyperbolic Decay with Frequency)</span>
                <span className="text-xs font-mono text-amber-400">C = {simGC} µF</span>
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                {/* Hyperbolic curve for XC */}
                <path
                  d={Array.from({ length: 400 }).map((_, i) => {
                    const fVal = 5 + (i / 400) * 195;
                    const xc = 1 / (2 * Math.PI * fVal * (simGC * 1e-6));
                    const y = Math.max(25, Math.min(180, 180 - (xc / 150) * 155));
                    return `${i === 0 ? 'M' : 'L'} ${50 + i} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
                <text x="55" y="35" fill="#94a3b8" fontSize="10" fontFamily="monospace">X_C (Ω)</text>
                <text x="440" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">f (Hz)</text>
              </svg>
              <div className="mt-3 text-xs font-mono text-slate-300 bg-slate-900 p-2 rounded border border-slate-800">
                At DC (f = 0 Hz): <span className="text-rose-400 font-bold">X_C → ∞</span> (Capacitor blocks steady direct current entirely).
              </div>
            </div>
          )}

          {activeMode === 'sim_h_reactance_crossover' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const f0 = 1 / (2 * Math.PI * Math.sqrt(simHL * (simHC * 1e-6)));
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Reactance Crossover & Resonance Frequency f_0</span>
                      <span className="text-xs font-mono text-amber-400">f_0 = {f0.toFixed(2)} Hz</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                      <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                      {/* XL line */}
                      <line x1="50" y1="180" x2="450" y2="30" stroke="#38bdf8" strokeWidth="2" />
                      {/* XC curve */}
                      <path
                        d={Array.from({ length: 400 }).map((_, i) => {
                          const fVal = 5 + (i / 400) * 195;
                          const xc = 1 / (2 * Math.PI * fVal * (simHC * 1e-6));
                          const y = Math.max(25, Math.min(180, 180 - (xc / 180) * 155));
                          return `${i === 0 ? 'M' : 'L'} ${50 + i} ${y.toFixed(1)}`;
                        }).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                      />
                      {/* Crossover dot */}
                      <circle cx="210" cy="120" r="5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
                      <line x1="210" y1="120" x2="210" y2="180" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="215" y="115" fill="#f59e0b" fontSize="10" fontFamily="monospace">f_0 ({f0.toFixed(1)} Hz)</text>
                      <text x="60" y="160" fill="#10b981" fontSize="9" fontFamily="monospace">Capacitive (XC {'>'} XL)</text>
                      <text x="320" y="60" fill="#38bdf8" fontSize="9" fontFamily="monospace">Inductive (XL {'>'} XC)</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Resonance Frequency f_0</div>
                        <div className="text-amber-400 font-bold">{f0.toFixed(2)} Hz</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Reactance at Resonance</div>
                        <div className="text-sky-400 font-bold">X_L = X_C = {(2 * Math.PI * f0 * simHL).toFixed(1)} Ω</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_i_series_lcr_triangle' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const netX = simIXL - simIXC;
                const Z = Math.sqrt(simIR * simIR + netX * netX);
                const phiRad = Math.atan2(netX, simIR);
                const phiDeg = (phiRad * 180) / Math.PI;
                const pf = simIR / Z;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Series LCR Impedance Triangle: Z = √(R² + (X_L - X_C)²)</span>
                      <span className="text-xs font-mono text-amber-400">Z = {Z.toFixed(2)} Ω</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Triangle origin at (100, 150) */}
                      <line x1="80" y1="150" x2="400" y2="150" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Base R (horizontal, Emerald) */}
                      <line x1="100" y1="150" x2={100 + simIR * 2.5} y2="150" stroke="#10b981" strokeWidth="3" />
                      {/* Vertical Net X (Sky blue) */}
                      <line
                        x1={100 + simIR * 2.5}
                        y1="150"
                        x2={100 + simIR * 2.5}
                        y2={150 - netX * 1.8}
                        stroke="#38bdf8"
                        strokeWidth="3"
                      />
                      {/* Hypotenuse Z (Amber) */}
                      <line
                        x1="100"
                        y1="150"
                        x2={100 + simIR * 2.5}
                        y2={150 - netX * 1.8}
                        stroke="#f59e0b"
                        strokeWidth="3.5"
                      />
                      {/* Labels */}
                      <text x={100 + (simIR * 2.5) / 2 - 10} y="168" fill="#10b981" fontSize="11" fontFamily="monospace">R = {simIR} Ω</text>
                      <text x={100 + simIR * 2.5 + 8} y={150 - (netX * 1.8) / 2} fill="#38bdf8" fontSize="11" fontFamily="monospace">X_L - X_C = {netX.toFixed(1)} Ω</text>
                      <text x={100 + (simIR * 2.5) / 2 - 25} y={150 - (netX * 1.8) / 2 - 10} fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">Z = {Z.toFixed(1)} Ω</text>
                      <text x="125" y="142" fill="#e2e8f0" fontSize="10" fontFamily="monospace">φ = {phiDeg.toFixed(1)}°</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Net Reactance X</div>
                        <div className="text-sky-400 font-bold">{netX.toFixed(2)} Ω ({netX >= 0 ? 'Inductive' : 'Capacitive'})</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Phase Angle φ</div>
                        <div className="text-amber-400 font-bold">{phiDeg.toFixed(2)}°</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Power Factor cos(φ)</div>
                        <div className="text-emerald-400 font-bold">{pf.toFixed(4)}</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_j_lcr_voltage_phasor' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const netVreactive = simJVL - simJVC;
                const Vtotal = Math.sqrt(simJVR * simJVR + netVreactive * netVreactive);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Component Voltages: V = √(V_R² + (V_L - V_C)²)</span>
                      <span className="text-xs font-mono text-amber-400">V_source = {Vtotal.toFixed(2)} V</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="80" y1="120" x2="460" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="120" y1="30" x2="120" y2="200" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      {/* V_R horizontal */}
                      <line x1="120" y1="120" x2={120 + simJVR * 1.5} y2="120" stroke="#10b981" strokeWidth="3" />
                      {/* V_L vertical up */}
                      <line x1="120" y1="120" x2="120" y2={120 - simJVL * 0.8} stroke="#38bdf8" strokeWidth="2.5" />
                      {/* V_C vertical down */}
                      <line x1="120" y1="120" x2="120" y2={120 + simJVC * 0.8} stroke="#f43f5e" strokeWidth="2.5" />
                      {/* Net reactive V_L - V_C */}
                      <line x1={120 + simJVR * 1.5} y1="120" x2={120 + simJVR * 1.5} y2={120 - netVreactive * 0.8} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
                      {/* Resultant V_source */}
                      <line x1="120" y1="120" x2={120 + simJVR * 1.5} y2={120 - netVreactive * 0.8} stroke="#f59e0b" strokeWidth="3.5" />
                      <text x="125" y={120 - simJVL * 0.8 + 12} fill="#38bdf8" fontSize="10" fontFamily="monospace">V_L ({simJVL} V)</text>
                      <text x="125" y={120 + simJVC * 0.8 - 5} fill="#f43f5e" fontSize="10" fontFamily="monospace">V_C ({simJVC} V)</text>
                      <text x={120 + (simJVR * 1.5) / 2} y="135" fill="#10b981" fontSize="10" fontFamily="monospace">V_R ({simJVR} V)</text>
                      <text x={120 + (simJVR * 1.5) / 2 - 10} y={120 - (netVreactive * 0.8) / 2} fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">V ({Vtotal.toFixed(1)} V)</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Net Reactive Voltage</div>
                        <div className="text-sky-400 font-bold">V_L - V_C = {netVreactive.toFixed(1)} V</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Scalar Sum vs Vector Sum</div>
                        <div className="text-rose-400 font-bold">Scalar: {simJVR + simJVL + simJVC} V ≠ Vector: {Vtotal.toFixed(1)} V</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_k_lcr_resonance' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const f0 = 1 / (2 * Math.PI * Math.sqrt(simKL * (simKC * 1e-6)));
                const Imax = simKV / simKR;
                const Ihalf = Imax / Math.SQRT2;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Series LCR Current vs Frequency Resonance Peak</span>
                      <span className="text-xs font-mono text-amber-400">I_max = {Imax.toFixed(2)} A at f_0 = {f0.toFixed(1)} Hz</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                      <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                      {/* Half-power current dashed line */}
                      <line x1="50" y1={180 - (Ihalf / Imax) * 140} x2="460" y2={180 - (Ihalf / Imax) * 140} stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Resonance curve */}
                      <path
                        d={Array.from({ length: 410 }).map((_, i) => {
                          const fVal = Math.max(1, (i / 410) * (f0 * 2.2));
                          const xl = 2 * Math.PI * fVal * simKL;
                          const xc = 1 / (2 * Math.PI * fVal * (simKC * 1e-6));
                          const z = Math.sqrt(simKR * simKR + (xl - xc) * (xl - xc));
                          const current = simKV / z;
                          const y = 180 - (current / Imax) * 140;
                          return `${i === 0 ? 'M' : 'L'} ${50 + i} ${y.toFixed(1)}`;
                        }).join(' ')}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                      />
                      <text x="55" y="35" fill="#94a3b8" fontSize="10" fontFamily="monospace">I (A)</text>
                      <text x="440" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">f (Hz)</text>
                      <text x="55" y={175 - (Ihalf / Imax) * 140} fill="#64748b" fontSize="9" fontFamily="monospace">I_max / √2 = {Ihalf.toFixed(2)} A</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Resonance Frequency</div>
                        <div className="text-amber-400 font-bold">{f0.toFixed(2)} Hz</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Peak Resonance Current</div>
                        <div className="text-emerald-400 font-bold">{Imax.toFixed(2)} A</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Resonance Power</div>
                        <div className="text-sky-400 font-bold">{((simKV * simKV) / simKR).toFixed(1)} W</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_l_quality_bandwidth' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const w0 = 1 / Math.sqrt(simLL * (simLC * 1e-6));
                const f0 = w0 / (2 * Math.PI);
                const Q = (w0 * simLL) / simLR;
                const deltaF = simLR / (2 * Math.PI * simLL);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Quality Factor Q = (ω_0 L) / R & Bandwidth Δf = f_0 / Q</span>
                      <span className="text-xs font-mono text-amber-400">Q = {Q.toFixed(2)}</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="50" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="1" />
                      <line x1="50" y1="20" x2="50" y2="180" stroke="#334155" strokeWidth="1" />
                      {/* Current R resonance curve */}
                      <path
                        d={Array.from({ length: 410 }).map((_, i) => {
                          const fVal = Math.max(1, (i / 410) * (f0 * 2.2));
                          const xl = 2 * Math.PI * fVal * simLL;
                          const xc = 1 / (2 * Math.PI * fVal * (simLC * 1e-6));
                          const z = Math.sqrt(simLR * simLR + (xl - xc) * (xl - xc));
                          const y = 180 - (100 / z);
                          return `${i === 0 ? 'M' : 'L'} ${50 + i} ${Math.max(25, y).toFixed(1)}`;
                        }).join(' ')}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                      />
                      <text x="210" y="45" fill="#f59e0b" fontSize="11" fontFamily="monospace">f_0 = {f0.toFixed(1)} Hz</text>
                      <text x="210" y="65" fill="#38bdf8" fontSize="10" fontFamily="monospace">Bandwidth Δf = {deltaF.toFixed(1)} Hz</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Q-Factor (Sharpness)</div>
                        <div className="text-amber-400 font-bold">{Q.toFixed(2)}</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Bandwidth Δf</div>
                        <div className="text-sky-400 font-bold">{deltaF.toFixed(2)} Hz</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Voltage Magnification</div>
                        <div className="text-emerald-400 font-bold">{Q.toFixed(2)} × V_source</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_m_power_pulsation' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const phiRad = (simMPhaseDeg * Math.PI) / 180;
                const Pavg = simMVrms * simMIrms * Math.cos(phiRad);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Instantaneous Power Pulsation p(t) = v(t)·i(t)</span>
                      <span className="text-xs font-mono text-amber-400">P_avg = {Pavg.toFixed(1)} W</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="40" y1="120" x2="480" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      {/* P_avg line */}
                      <line x1="40" y1={120 - (Pavg / (simMVrms * simMIrms)) * 60} x2="480" y2={120 - (Pavg / (simMVrms * simMIrms)) * 60} stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" />
                      {/* Instantaneous power wave p(t) */}
                      <path
                        d={Array.from({ length: 440 }).map((_, x) => {
                          const angle = (x / 40) + time;
                          const v = Math.sin(angle);
                          const i = Math.sin(angle - phiRad);
                          const p = v * i;
                          const y = 120 - p * 60;
                          return `${x === 0 ? 'M' : 'L'} ${40 + x} ${y.toFixed(1)}`;
                        }).join(' ')}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                      />
                      <text x="50" y="30" fill="#f59e0b" fontSize="10" fontFamily="monospace">p(t) (Double frequency 2f)</text>
                      <text x="50" y={115 - (Pavg / (simMVrms * simMIrms)) * 60} fill="#10b981" fontSize="10" fontFamily="monospace">P_avg = {Pavg.toFixed(0)} W</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Apparent Power S</div>
                        <div className="text-slate-200 font-bold">{(simMVrms * simMIrms).toFixed(0)} VA</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Average Real Power P</div>
                        <div className="text-emerald-400 font-bold">{Pavg.toFixed(1)} W</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Power Factor cos(φ)</div>
                        <div className="text-amber-400 font-bold">{Math.cos(phiRad).toFixed(3)}</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_n_power_triangle' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const S = Math.sqrt(simNP * simNP + simNQ * simNQ);
                const pf = simNP / S;
                const phiDeg = (Math.atan2(simNQ, simNP) * 180) / Math.PI;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Power Triangle: S² = P² + Q²</span>
                      <span className="text-xs font-mono text-amber-400">S = {S.toFixed(1)} VA</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="80" y1="160" x2="420" y2="160" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Horizontal Active Power P (Emerald) */}
                      <line x1="100" y1="160" x2={100 + (simNP / 12)} y2="160" stroke="#10b981" strokeWidth="3.5" />
                      {/* Vertical Reactive Power Q (Sky blue) */}
                      <line x1={100 + (simNP / 12)} y1="160" x2={100 + (simNP / 12)} y2={160 - (simNQ / 10)} stroke="#38bdf8" strokeWidth="3" />
                      {/* Hypotenuse Apparent Power S (Amber) */}
                      <line x1="100" y1="160" x2={100 + (simNP / 12)} y2={160 - (simNQ / 10)} stroke="#f59e0b" strokeWidth="3.5" />
                      {/* Labels */}
                      <text x={100 + (simNP / 24) - 20} y="178" fill="#10b981" fontSize="11" fontFamily="monospace">P = {simNP} W</text>
                      <text x={100 + (simNP / 12) + 8} y={160 - (simNQ / 20)} fill="#38bdf8" fontSize="11" fontFamily="monospace">Q = {simNQ} var</text>
                      <text x={100 + (simNP / 24) - 25} y={160 - (simNQ / 20) - 10} fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">S = {S.toFixed(0)} VA</text>
                      <text x="125" y="152" fill="#e2e8f0" fontSize="10" fontFamily="monospace">φ = {phiDeg.toFixed(1)}°</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Active Power P</div>
                        <div className="text-emerald-400 font-bold">{simNP} W</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Reactive Power Q</div>
                        <div className="text-sky-400 font-bold">{simNQ} var</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Power Factor cos(φ)</div>
                        <div className="text-amber-400 font-bold">{pf.toFixed(3)}</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_o_wattless_current' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const phiRad = (simOPhaseDeg * Math.PI) / 180;
                const Iactive = simOIrms * Math.cos(phiRad);
                const Iwattless = simOIrms * Math.sin(phiRad);
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Wattless Current: I_wattless = I_rms·sin(φ) (Pure Quadrature)</span>
                      <span className="text-xs font-mono text-amber-400">I_total = {simOIrms} A</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      <line x1="80" y1="160" x2="420" y2="160" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="100" y1="40" x2="100" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Active Current (Horizontal, in phase with V) */}
                      <line x1="100" y1="160" x2={100 + Iactive * 22} y2="160" stroke="#10b981" strokeWidth="3" />
                      {/* Wattless Current (Vertical down/up) */}
                      <line x1={100 + Iactive * 22} y1="160" x2={100 + Iactive * 22} y2={160 - Iwattless * 22} stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="3 3" />
                      {/* Total Current Vector */}
                      <line x1="100" y1="160" x2={100 + Iactive * 22} y2={160 - Iwattless * 22} stroke="#f59e0b" strokeWidth="3.5" />
                      <text x={100 + (Iactive * 22) / 2 - 20} y="178" fill="#10b981" fontSize="10" fontFamily="monospace">I_active = {Iactive.toFixed(2)} A</text>
                      <text x={100 + Iactive * 22 + 8} y={160 - (Iwattless * 22) / 2} fill="#f43f5e" fontSize="10" fontFamily="monospace">I_wattless = {Iwattless.toFixed(2)} A</text>
                      <text x={100 + (Iactive * 22) / 2 - 25} y={160 - (Iwattless * 22) / 2 - 8} fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">I = {simOIrms} A</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Active Current (Does Real Work)</div>
                        <div className="text-emerald-400 font-bold">{Iactive.toFixed(2)} A (P = V·I_active)</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Wattless Current (Zero Power)</div>
                        <div className="text-rose-400 font-bold">{Iwattless.toFixed(2)} A (P_avg = 0 W)</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_p_transformer_ratio' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const ratio = simPNs / simPNp;
                const Vs = simPVp * ratio;
                const Is = Vs / simPRload;
                const Ip = Is * ratio;
                const Pin = simPVp * Ip;
                const Pout = Vs * Is;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Ideal Transformer: V_s / V_p = N_s / N_p = I_p / I_s</span>
                      <span className="text-xs font-mono text-amber-400">Ratio a = {ratio.toFixed(3)} ({ratio > 1 ? 'Step-Up' : 'Step-Down'})</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Iron Core (Laminated gray square) */}
                      <rect x="160" y="35" width="180" height="150" rx="10" fill="none" stroke="#64748b" strokeWidth="24" />
                      <rect x="184" y="59" width="132" height="102" rx="4" fill="#020617" />
                      {/* Primary Winding (Left, Amber) */}
                      <line x1="100" y1="70" x2="160" y2="70" stroke="#f59e0b" strokeWidth="3" />
                      <line x1="100" y1="150" x2="160" y2="150" stroke="#f59e0b" strokeWidth="3" />
                      <rect x="148" y="70" width="24" height="80" rx="4" fill="#f59e0b" opacity="0.8" />
                      {/* Secondary Winding (Right, Emerald) */}
                      <line x1="340" y1="70" x2="400" y2="70" stroke="#10b981" strokeWidth="3" />
                      <line x1="340" y1="150" x2="400" y2="150" stroke="#10b981" strokeWidth="3" />
                      <rect x="328" y="70" width="24" height="80" rx="4" fill="#10b981" opacity="0.8" />
                      {/* Core labels */}
                      <text x="60" y="65" fill="#f59e0b" fontSize="10" fontFamily="monospace">V_p: {simPVp} V</text>
                      <text x="60" y="160" fill="#f59e0b" fontSize="10" fontFamily="monospace">N_p: {simPNp}</text>
                      <text x="405" y="65" fill="#10b981" fontSize="10" fontFamily="monospace">V_s: {Vs.toFixed(1)} V</text>
                      <text x="405" y="160" fill="#10b981" fontSize="10" fontFamily="monospace">N_s: {simPNs}</text>
                      <text x="215" y="115" fill="#94a3b8" fontSize="10" fontFamily="monospace">Soft Iron Core</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Secondary Voltage</div>
                        <div className="text-emerald-400 font-bold">{Vs.toFixed(1)} V</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Primary Current</div>
                        <div className="text-amber-400 font-bold">{Ip.toFixed(2)} A</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Power Transferred</div>
                        <div className="text-sky-400 font-bold">P_in = P_out = {Pin.toFixed(1)} W</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_q_transformer_losses' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const copperLoss = 25 * (simQRp + simQRs);
                const ironEddyLoss = simQLaminated ? 8 : 85;
                const hysteresisLoss = 12;
                const totalLoss = copperLoss + ironEddyLoss + hysteresisLoss;
                const Pin = simQPout + totalLoss;
                const efficiency = (simQPout / Pin) * 100;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">Real Transformer Efficiency & Loss Audit</span>
                      <span className="text-xs font-mono text-emerald-400">η = {efficiency.toFixed(2)}%</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800 p-2">
                      {/* Bar chart comparison of losses */}
                      <text x="40" y="30" fill="#94a3b8" fontSize="10" fontFamily="monospace">Energy Breakdown (Input: {Pin.toFixed(1)} W)</text>
                      {/* Output Power Bar */}
                      <rect x="40" y="45" width="380" height="24" rx="4" fill="#10b981" opacity="0.9" />
                      <text x="50" y="61" fill="#020617" fontWeight="bold" fontSize="10" fontFamily="monospace">Useful Output Power: {simQPout} W ({((simQPout / Pin) * 100).toFixed(1)}%)</text>
                      {/* Copper Loss */}
                      <rect x="40" y="78" width={Math.max(15, (copperLoss / Pin) * 380 * 4)} height="20" rx="3" fill="#f59e0b" />
                      <text x="40" y="112" fill="#f59e0b" fontSize="10" fontFamily="monospace">Copper Loss (I²R): {copperLoss.toFixed(1)} W</text>
                      {/* Eddy Current Loss */}
                      <rect x="40" y="122" width={Math.max(15, (ironEddyLoss / Pin) * 380 * 4)} height="20" rx="3" fill="#38bdf8" />
                      <text x="40" y="156" fill="#38bdf8" fontSize="10" fontFamily="monospace">Eddy Current Loss: {ironEddyLoss.toFixed(1)} W ({simQLaminated ? 'Laminated core' : 'Solid block!'})</text>
                      {/* Hysteresis */}
                      <rect x="40" y="165" width="30" height="20" rx="3" fill="#f43f5e" />
                      <text x="40" y="198" fill="#f43f5e" fontSize="10" fontFamily="monospace">Hysteresis Loss: {hysteresisLoss.toFixed(1)} W</text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Total Power Dissipated</div>
                        <div className="text-rose-400 font-bold">{totalLoss.toFixed(1)} W</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Core State</div>
                        <div className="text-sky-400 font-bold">{simQLaminated ? 'Laminated (Low Eddy)' : 'Solid (High Eddy)'}</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Overall Efficiency η</div>
                        <div className="text-emerald-400 font-bold">{efficiency.toFixed(2)}%</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {activeMode === 'sim_r_transmission_efficiency' && (
            <div className="flex-1 flex flex-col justify-between">
              {(() => {
                const Ptotal = simRPowerMW * 1e6; // W
                const Vline = simRVoltageKV * 1e3; // V
                const Iline = Ptotal / Vline; // A
                const Ploss = Iline * Iline * simRRline; // W
                const lossPct = (Ploss / Ptotal) * 100;
                return (
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">High-Voltage Grid Transmission: P_loss = (P / V)² · R_line</span>
                      <span className="text-xs font-mono text-amber-400">Loss: {lossPct.toFixed(3)}%</span>
                    </div>
                    <svg viewBox="0 0 500 220" className="w-full h-52 bg-slate-950/70 rounded-lg border border-slate-800">
                      {/* Power plant on left */}
                      <rect x="40" y="90" width="50" height="50" rx="4" fill="#334155" />
                      <text x="45" y="120" fill="#f59e0b" fontSize="9" fontFamily="monospace">Station</text>
                      {/* Step-up transformer */}
                      <circle cx="120" cy="115" r="16" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="135" cy="115" r="16" fill="none" stroke="#38bdf8" strokeWidth="2" />
                      {/* Transmission lines */}
                      <line x1="155" y1="115" x2="350" y2="115" stroke="#38bdf8" strokeWidth="3" />
                      {/* Step-down transformer */}
                      <circle cx="370" cy="115" r="16" fill="none" stroke="#38bdf8" strokeWidth="2" />
                      <circle cx="385" cy="115" r="16" fill="none" stroke="#10b981" strokeWidth="2" />
                      {/* City on right */}
                      <rect x="420" y="90" width="50" height="50" rx="4" fill="#1e293b" />
                      <text x="430" y="120" fill="#10b981" fontSize="9" fontFamily="monospace">City</text>
                      <text x="180" y="95" fill="#38bdf8" fontSize="11" fontFamily="monospace">Grid: {simRVoltageKV} kV ({Iline.toFixed(1)} A)</text>
                      <text x="180" y="145" fill={lossPct > 10 ? '#f43f5e' : '#10b981'} fontSize="11" fontWeight="bold" fontFamily="monospace">
                        Transmission Loss: {(Ploss / 1000).toFixed(1)} kW ({lossPct.toFixed(2)}%)
                      </text>
                    </svg>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Transmission Current</div>
                        <div className="text-sky-400 font-bold">{Iline.toFixed(1)} A</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Line Joule Loss</div>
                        <div className="text-rose-400 font-bold">{(Ploss / 1000).toFixed(1)} kW</div>
                      </div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Grid Efficiency</div>
                        <div className="text-emerald-400 font-bold">{(100 - lossPct).toFixed(2)}%</div>
                      </div>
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
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Parameters & Dynamic Controls</h3>
          </div>

          {/* Controls tailored for each mode */}
          {activeMode === 'sim_a_waveform_rms' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Peak Voltage V_m</span>
                  <span className="text-amber-400">{simAVm} V</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="350"
                  step="5"
                  value={simAVm}
                  onChange={e => setSimAVm(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Frequency f</span>
                  <span className="text-sky-400">{simAf} Hz</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={simAf}
                  onChange={e => setSimAf(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-300">Exam Note:</strong> In India, household line voltage is cited as 220 V RMS, meaning peak voltage reaches <InlineMath math="220\sqrt{2} \approx 311\text{ V}" />.
              </div>
            </div>
          )}

          {activeMode === 'sim_b_resistor_phase' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistance R</span>
                  <span className="text-emerald-400">{simBR} Ω</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={simBR}
                  onChange={e => setSimBR(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Applied Voltage V_rms</span>
                  <span className="text-sky-400">{simBVrms} V</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="240"
                  step="10"
                  value={simBVrms}
                  onChange={e => setSimBVrms(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400">Zero Phase Difference:</strong> Current and voltage in an ideal resistor cross zero and reach peaks simultaneously; power factor is strictly 1.0.
              </div>
            </div>
          )}

          {activeMode === 'sim_c_phasor_rotation' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Phase Difference φ (Lag of I behind V)</span>
                  <span className="text-amber-400">{simCPhaseDeg}°</span>
                </div>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  step="5"
                  value={simCPhaseDeg}
                  onChange={e => setSimCPhaseDeg(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Angular Velocity Multiplier</span>
                  <span className="text-sky-400">{simCSpeed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="3.0"
                  step="0.2"
                  value={simCSpeed}
                  onChange={e => setSimCSpeed(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-sky-400">Phasor Geometry:</strong> Phasors rotate counter-clockwise at angular speed ω. The vertical projection corresponds exactly to instantaneous sinusoidal value.
              </div>
            </div>
          )}

          {activeMode === 'sim_d_inductor_lag' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductance L</span>
                  <span className="text-sky-400">{simDL} H</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  value={simDL}
                  onChange={e => setSimDL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Frequency f</span>
                  <span className="text-amber-400">{simDf} Hz</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="5"
                  value={simDf}
                  onChange={e => setSimDf(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">90° Lag Rule:</strong> Current lags voltage because counter-EMF opposes rapid rise of current. At t = 0 when voltage is max, dI/dt is max, but I itself is 0.
              </div>
            </div>
          )}

          {activeMode === 'sim_e_capacitor_lead' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitance C</span>
                  <span className="text-emerald-400">{simEC} µF</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="250"
                  step="5"
                  value={simEC}
                  onChange={e => setSimEC(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Frequency f</span>
                  <span className="text-sky-400">{simEf} Hz</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="5"
                  value={simEf}
                  onChange={e => setSimEf(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400">90° Lead Rule:</strong> Current leads voltage because charge flows onto plates fastest when voltage is crossing zero (max dv/dt).
              </div>
            </div>
          )}

          {activeMode === 'sim_f_xl_frequency' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductance L</span>
                  <span className="text-sky-400">{simFL} H</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.8"
                  step="0.05"
                  value={simFL}
                  onChange={e => setSimFL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-sky-400">High Frequency Choke:</strong> Inductors oppose high frequencies strongly, which is why choke coils are used in filtering high-frequency noise without wasting real power.
              </div>
            </div>
          )}

          {activeMode === 'sim_g_xc_frequency' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitance C</span>
                  <span className="text-emerald-400">{simGC} µF</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={simGC}
                  onChange={e => setSimGC(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400">DC Blocker:</strong> As frequency decreases toward 0, reactance approaches infinity. Capacitors allow AC signals to pass while blocking DC bias voltages.
              </div>
            </div>
          )}

          {activeMode === 'sim_h_reactance_crossover' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductance L</span>
                  <span className="text-sky-400">{simHL} H</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.5"
                  step="0.05"
                  value={simHL}
                  onChange={e => setSimHL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitance C</span>
                  <span className="text-emerald-400">{simHC} µF</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="150"
                  step="5"
                  value={simHC}
                  onChange={e => setSimHC(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Crossover Condition:</strong> At the intersection point where <InlineMath math="X_L = X_C" />, the inductive and capacitive effects cancel completely, leaving pure resistance.
              </div>
            </div>
          )}

          {activeMode === 'sim_i_series_lcr_triangle' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistance R</span>
                  <span className="text-emerald-400">{simIR} Ω</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="2"
                  value={simIR}
                  onChange={e => setSimIR(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductive Reactance X_L</span>
                  <span className="text-sky-400">{simIXL} Ω</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="5"
                  value={simIXL}
                  onChange={e => setSimIXL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitive Reactance X_C</span>
                  <span className="text-rose-400">{simIXC} Ω</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="5"
                  value={simIXC}
                  onChange={e => setSimIXC(Number(e.target.value))}
                  className="w-full accent-rose-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Key Theorem:</strong> Net reactance is <InlineMath math="X_L - X_C" />. If <InlineMath math="X_L > X_C" />, the circuit is inductive (current lags). If <InlineMath math="X_C > X_L" />, it is capacitive (current leads).
              </div>
            </div>
          )}

          {activeMode === 'sim_j_lcr_voltage_phasor' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistor Voltage V_R</span>
                  <span className="text-emerald-400">{simJVR} V</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={simJVR}
                  onChange={e => setSimJVR(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductor Voltage V_L</span>
                  <span className="text-sky-400">{simJVL} V</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={simJVL}
                  onChange={e => setSimJVL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitor Voltage V_C</span>
                  <span className="text-rose-400">{simJVC} V</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={simJVC}
                  onChange={e => setSimJVC(Number(e.target.value))}
                  className="w-full accent-rose-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-rose-400">Crucial Trap:</strong> AC voltages add vectorially, not algebraically! A circuit with 80 V across R, 100 V across L, and 40 V across C has source voltage <InlineMath math="\sqrt{80^2 + (100-40)^2} = 100\text{ V}" />, not 220 V!
              </div>
            </div>
          )}

          {activeMode === 'sim_k_lcr_resonance' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistance R</span>
                  <span className="text-emerald-400">{simKR} Ω</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={simKR}
                  onChange={e => setSimKR(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Inductance L</span>
                  <span className="text-sky-400">{simKL} H</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.5"
                  step="0.05"
                  value={simKL}
                  onChange={e => setSimKL(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Capacitance C</span>
                  <span className="text-purple-400">{simKC} µF</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={simKC}
                  onChange={e => setSimKC(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Resonance Peak:</strong> Smaller resistance R produces a significantly taller and sharper resonance curve, yielding high selectivity.
              </div>
            </div>
          )}

          {activeMode === 'sim_l_quality_bandwidth' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistance R</span>
                  <span className="text-emerald-400">{simLR} Ω</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={simLR}
                  onChange={e => setSimLR(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Radio Tuning Selectivity:</strong> High Q means narrow bandwidth <InlineMath math="\Delta f" />, allowing a radio receiver to isolate a single broadcast station without picking up neighboring frequencies.
              </div>
            </div>
          )}

          {activeMode === 'sim_m_power_pulsation' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Phase Difference φ</span>
                  <span className="text-amber-400">{simMPhaseDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={simMPhaseDeg}
                  onChange={e => setSimMPhaseDeg(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400">Double Frequency Power:</strong> The power wave pulsates at <InlineMath math="2\omega" />. For pure reactive circuits (φ = 90°), positive and negative power lobes are identical, giving zero average power.
              </div>
            </div>
          )}

          {activeMode === 'sim_n_power_triangle' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Active Real Power P</span>
                  <span className="text-emerald-400">{simNP} W</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="1500"
                  step="50"
                  value={simNP}
                  onChange={e => setSimNP(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Reactive Power Q</span>
                  <span className="text-sky-400">{simNQ} var</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1200"
                  step="50"
                  value={simNQ}
                  onChange={e => setSimNQ(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Power Factor Correction:</strong> Adding shunt capacitors counteracts inductive reactive power, bringing Q near 0 and raising the power factor to near 1.0.
              </div>
            </div>
          )}

          {activeMode === 'sim_o_wattless_current' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Total Current I_rms</span>
                  <span className="text-amber-400">{simOIrms} A</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={simOIrms}
                  onChange={e => setSimOIrms(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Phase Lag Angle φ</span>
                  <span className="text-sky-400">{simOPhaseDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={simOPhaseDeg}
                  onChange={e => setSimOPhaseDeg(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-rose-400">Why Wattless?</strong> The component <InlineMath math="I\sin\phi" /> is perpendicular to voltage; its cycle-average power dissipation <InlineMath math="V(I\sin\phi)\cos(90^\circ) = 0\text{ W}" /> is identically zero.
              </div>
            </div>
          )}

          {activeMode === 'sim_p_transformer_ratio' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Primary Turns N_p</span>
                  <span className="text-amber-400">{simPNp}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={simPNp}
                  onChange={e => setSimPNp(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Secondary Turns N_s</span>
                  <span className="text-emerald-400">{simPNs}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={simPNs}
                  onChange={e => setSimPNs(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Primary Voltage V_p</span>
                  <span className="text-sky-400">{simPVp} V</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="240"
                  step="10"
                  value={simPVp}
                  onChange={e => setSimPVp(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Conservation of Energy:</strong> Stepping up voltage by 5x cuts the available current by 5x, conserving total power: <InlineMath math="V_p I_p = V_s I_s" />.
              </div>
            </div>
          )}

          {activeMode === 'sim_q_transformer_losses' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Useful Load Power P_out</span>
                  <span className="text-emerald-400">{simQPout} W</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="3000"
                  step="100"
                  value={simQPout}
                  onChange={e => setSimQPout(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-950/70 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-300">Core Construction</span>
                <button
                  onClick={() => setSimQLaminated(!simQLaminated)}
                  className={`px-3 py-1 text-xs rounded font-medium transition-all ${
                    simQLaminated
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {simQLaminated ? 'Laminated Core' : 'Solid Iron Block'}
                </button>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-sky-400">Eddy Current Reduction:</strong> Thin insulated iron laminations break up circulating eddy current loops, dropping eddy heating proportional to thickness squared (<InlineMath math="\propto t^2" />).
              </div>
            </div>
          )}

          {activeMode === 'sim_r_transmission_efficiency' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Power to Transmit</span>
                  <span className="text-amber-400">{simRPowerMW} MW</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={simRPowerMW}
                  onChange={e => setSimRPowerMW(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Grid Voltage</span>
                  <span className="text-sky-400">{simRVoltageKV} kV</span>
                </div>
                <div className="grid grid-cols-4 gap-1 mt-1">
                  {[11, 33, 132, 400].map(v => (
                    <button
                      key={v}
                      onClick={() => setSimRVoltageKV(v)}
                      className={`py-1 text-xs rounded font-mono ${
                        simRVoltageKV === v
                          ? 'bg-sky-500 text-slate-950 font-bold'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {v} kV
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                <strong className="text-amber-400">Why High Voltage?</strong> Line loss is <InlineMath math="P_{\text{loss}} \propto 1/V^2" />. Increasing transmission voltage from 11 kV to 132 kV (12x) slashes transmission line losses by a factor of 144!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
