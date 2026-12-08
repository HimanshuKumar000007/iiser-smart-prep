// =======================================================================
// IISER SmartPrep — Chapter 28: Semiconductor Electronics
// Interactive Simulation Studio & Visualizer (20 Simulation Modes)
// =======================================================================

import React, { useState, useMemo } from 'react';
import {
  Atom,
  Sliders,
  RotateCcw,
  Maximize2,
  Info,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Layers,
  Split,
  Eye,
  CircleDot,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Waves,
  Zap,
  Flame,
  Scale,
  Clock,
  ShieldAlert,
  Radio,
  Cpu
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type SemiconductorSimMode =
  | 'sim_a_energy_band_classification'
  | 'sim_b_silicon_vs_germanium'
  | 'sim_c_intrinsic_pair_generation'
  | 'sim_d_carrier_drift_dynamics'
  | 'sim_e_intrinsic_conductivity_calc'
  | 'sim_f_n_type_doping_explorer'
  | 'sim_g_p_type_doping_explorer'
  | 'sim_h_doping_carrier_calculator'
  | 'sim_i_energy_band_diagram_comparison'
  | 'sim_j_pn_junction_formation'
  | 'sim_k_junction_depletion_explorer'
  | 'sim_l_forward_bias_diode'
  | 'sim_m_reverse_bias_diode'
  | 'sim_n_diode_iv_characteristic'
  | 'sim_o_diode_models_comparison'
  | 'sim_p_half_wave_rectifier'
  | 'sim_q_full_wave_centre_tapped'
  | 'sim_r_full_wave_bridge'
  | 'sim_s_rectifier_waveform_synchronizer'
  | 'sim_t_master_rectifier_calculator';

interface SimModeMeta {
  id: SemiconductorSimMode;
  name: string;
  category: string;
  shortDesc: string;
  badge: string;
}

export const SEMICONDUCTOR_SIM_MODES: SimModeMeta[] = [
  { id: "sim_a_energy_band_classification", name: "A • Energy-Band Classification", category: "Classification", shortDesc: "Metals, semiconductors, and insulators compared by valence/conduction bands and energy gap Eg", badge: "Module 01" },
  { id: "sim_b_silicon_vs_germanium", name: "B • Silicon vs Germanium Explorer", category: "Material Benchmark", shortDesc: "Band gap, knee voltage, intrinsic concentration, mobility and thermal leakage comparison", badge: "Module 01" },
  { id: "sim_c_intrinsic_pair_generation", name: "C • Intrinsic Electron-Hole Pair Generation", category: "Intrinsic Carriers", shortDesc: "Silicon covalent lattice showing thermal pair creation, free electrons, and valence holes", badge: "Module 02" },
  { id: "sim_d_carrier_drift_dynamics", name: "D • Electron and Hole Drift Dynamics", category: "Transport Dynamics", shortDesc: "Electric field vector, electron drift vs hole drift velocity, and constructive current flow", badge: "Module 02" },
  { id: "sim_e_intrinsic_conductivity_calc", name: "E • Intrinsic Conductivity Calculator", category: "Transport Dynamics", shortDesc: "Evaluates sigma_i = e n_i (mu_n + mu_p) and resistivity rho_i with custom mobility sliders", badge: "Module 02" },
  { id: "sim_f_n_type_doping_explorer", name: "F • n-Type Doping (Pentavalent Donors)", category: "Extrinsic Doping", shortDesc: "Phosphorus/Arsenic lattice substitution, extra electron, and fixed positive donor ion N_D^+", badge: "Module 03" },
  { id: "sim_g_p_type_doping_explorer", name: "G • p-Type Doping (Trivalent Acceptors)", category: "Extrinsic Doping", shortDesc: "Boron/Aluminum lattice substitution, valence hole creation, and fixed negative acceptor ion N_A^-", badge: "Module 03" },
  { id: "sim_h_doping_carrier_calculator", name: "H • Doping & Mass-Action Calculator", category: "Extrinsic Doping", shortDesc: "Evaluates majority carrier, minority carrier n*p = n_i^2, conductivity, and resistivity", badge: "Module 03" },
  { id: "sim_i_energy_band_diagram_comparison", name: "I • Energy Band Comparison (Intrinsic vs n vs p)", category: "Band Alignment", shortDesc: "Conduction edge, valence edge, and Fermi level shift toward conduction band or valence band", badge: "Module 03" },
  { id: "sim_j_pn_junction_formation", name: "J • p–n Junction Formation Explorer", category: "Junction Formation", shortDesc: "Carrier diffusion, recombination, space-charge depletion layer, and built-in field n -> p", badge: "Module 04" },
  { id: "sim_k_junction_depletion_explorer", name: "K • Junction Depletion & Barrier Explorer", category: "Depletion Layer", shortDesc: "Depletion width W and barrier V_eff as a function of doping N_A, N_D and bias voltage", badge: "Module 04" },
  { id: "sim_l_forward_bias_diode", name: "L • Forward-Bias Diode Conduction", category: "Diode Biasing", shortDesc: "Anode (+), Cathode (-), barrier lowering (V_bi - V_F), depletion narrowing, and forward current", badge: "Module 05" },
  { id: "sim_m_reverse_bias_diode", name: "M • Reverse-Bias Diode & Depletion Widening", category: "Diode Biasing", shortDesc: "Anode (-), Cathode (+), barrier widening (V_bi + V_R), and reverse saturation leakage -I_s", badge: "Module 05" },
  { id: "sim_n_diode_iv_characteristic", name: "N • Interactive Diode I–V Characteristic", category: "Diode Characteristics", shortDesc: "Full Shockley exponential forward curve, knee voltage, reverse leakage, and breakdown", badge: "Module 05" },
  { id: "sim_o_diode_models_comparison", name: "O • Diode Circuit Models Comparison", category: "Diode Models", shortDesc: "Ideal zero-drop model vs 0.7 V piecewise linear drop vs Shockley exponential model", badge: "Module 05" },
  { id: "sim_p_half_wave_rectifier", name: "P • Half-Wave Rectifier Circuit & Waveforms", category: "Rectifiers", shortDesc: "Single diode circuit, positive half-cycle conduction, V_DC = V_m/pi, and ripple f_r = f_in", badge: "Module 06" },
  { id: "sim_q_full_wave_centre_tapped", name: "Q • Full-Wave Centre-Tapped Rectifier", category: "Rectifiers", shortDesc: "Two-diode circuit with centre-tapped transformer, unidirectional load current, V_DC = 2V_m/pi", badge: "Module 06" },
  { id: "sim_r_full_wave_bridge", name: "R • Full-Wave Bridge Rectifier", category: "Rectifiers", shortDesc: "Four-diode bridge with diagonal pair conduction, no centre tap required, PIV = V_m", badge: "Module 06" },
  { id: "sim_s_rectifier_waveform_synchronizer", name: "S • Synchronized Rectifier Waveform Lab", category: "Waveform Analysis", shortDesc: "Multi-trace oscilloscope overlay of AC input, half-wave, and full-wave DC with RMS/DC lines", badge: "Module 06" },
  { id: "sim_t_master_rectifier_calculator", name: "T • Master Rectifier Parameter Calculator", category: "Master Lab", shortDesc: "Integrated calculation studio computing V_DC, V_rms, ripple factor, efficiency, and PIV", badge: "Master Lab" }
];

interface VisualizerProps {
  initialMode?: SemiconductorSimMode;
  onModeChange?: (mode: SemiconductorSimMode) => void;
}

export const InteractiveSemiconductorVisualizer: React.FC<VisualizerProps> = ({
  initialMode = 'sim_a_energy_band_classification',
  onModeChange
}) => {
  const [activeMode, setActiveMode] = useState<SemiconductorSimMode>(initialMode);

  // Mode A State
  const [selectedMaterial, setSelectedMaterial] = useState<'metal' | 'semiconductor' | 'insulator'>('semiconductor');

  // Mode D & E State (Drift and Intrinsic Conductivity)
  const [appliedEField, setAppliedEField] = useState<number>(1000); // V/m
  const [intrinsicNi, setIntrinsicNi] = useState<number>(1.5e16); // m^-3
  const [muN, setMuN] = useState<number>(0.135); // m^2/(Vs)
  const [muP, setMuP] = useState<number>(0.048); // m^2/(Vs)

  // Mode F, G, H State (Doping)
  const [dopingType, setDopingType] = useState<'n' | 'p'>('n');
  const [dopantDensity, setDopantDensity] = useState<number>(1e22); // m^-3

  // Mode K State (Junction Depletion)
  const [junctionNA, setJunctionNA] = useState<number>(1e22); // m^-3
  const [junctionND, setJunctionND] = useState<number>(1e22); // m^-3
  const [junctionBias, setJunctionBias] = useState<number>(0); // Volts (-5 to +0.7)

  // Mode N & O State (Diode I-V)
  const [diodeVoltage, setDiodeVoltage] = useState<number>(0.65); // V
  const [diodeTemp, setDiodeTemp] = useState<number>(300); // K
  const [diodeIs, setDiodeIs] = useState<number>(1e-9); // 1 nA
  const [diodeEta, setDiodeEta] = useState<number>(1); // ideality

  // Mode P, Q, R, S, T State (Rectifiers)
  const [acInputPeak, setAcInputPeak] = useState<number>(10); // V_m
  const [acFrequency, setAcFrequency] = useState<number>(50); // Hz
  const [loadResistor, setLoadResistor] = useState<number>(1000); // Ohms
  const [diodeModelChoice, setDiodeModelChoice] = useState<'ideal' | 'practical_0.7'>('ideal');

  const handleModeSelect = (mode: SemiconductorSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // Helper Calculations
  const q_e = 1.6021766e-19;
  const k_B = 1.380649e-23;

  // Mode D Drift velocities
  const v_dn = useMemo(() => muN * appliedEField, [muN, appliedEField]);
  const v_dp = useMemo(() => muP * appliedEField, [muP, appliedEField]);

  // Mode E Intrinsic Conductivity
  const sigma_i = useMemo(() => q_e * intrinsicNi * (muN + muP), [intrinsicNi, muN, muP]);
  const rho_i = useMemo(() => (sigma_i > 0 ? 1 / sigma_i : 0), [sigma_i]);

  // Mode H Extrinsic Doping Calculations
  const extrinsicCalcs = useMemo(() => {
    let n = 0;
    let p = 0;
    let majorityType = '';
    let majorityCarrier = '';
    let minorityCarrier = '';
    if (dopingType === 'n') {
      n = dopantDensity;
      p = (intrinsicNi * intrinsicNi) / dopantDensity;
      majorityType = 'n-Type';
      majorityCarrier = 'Electrons';
      minorityCarrier = 'Holes';
    } else {
      p = dopantDensity;
      n = (intrinsicNi * intrinsicNi) / dopantDensity;
      majorityType = 'p-Type';
      majorityCarrier = 'Holes';
      minorityCarrier = 'Electrons';
    }
    const sigma = q_e * (n * muN + p * muP);
    const rho = sigma > 0 ? 1 / sigma : 0;
    return { n, p, sigma, rho, majorityType, majorityCarrier, minorityCarrier };
  }, [dopingType, dopantDensity, intrinsicNi, muN, muP]);

  // Mode K Junction Built-in Potential & Depletion Width
  const junctionCalcs = useMemo(() => {
    const V_T = (k_B * 300) / q_e; // 0.02585 V
    const ratio = (junctionNA * junctionND) / (intrinsicNi * intrinsicNi);
    const V_bi = Math.max(0.1, V_T * Math.log(Math.max(1, ratio)));
    
    // Effective barrier
    let V_eff = V_bi - junctionBias;
    if (V_eff < 0.01) V_eff = 0.01;

    // Depletion width W
    const eps_s = 11.7 * 8.854187e-12; // F/m
    const factor = (2 * eps_s * V_eff) / q_e;
    const invDoping = 1 / junctionNA + 1 / junctionND;
    const W = Math.sqrt(factor * invDoping); // in metres
    const x_p = W * (junctionND / (junctionNA + junctionND));
    const x_n = W * (junctionNA / (junctionNA + junctionND));

    return { V_bi, V_eff, W_um: W * 1e6, xp_um: x_p * 1e6, xn_um: x_n * 1e6 };
  }, [junctionNA, junctionND, intrinsicNi, junctionBias]);

  // Mode N Diode Shockley Current
  const diodeCurrentCalc = useMemo(() => {
    const V_T = (k_B * diodeTemp) / q_e;
    const exponent = diodeVoltage / (diodeEta * V_T);
    let currentA = 0;
    if (exponent > 40) {
      currentA = diodeIs * Math.exp(40);
    } else {
      currentA = diodeIs * (Math.exp(exponent) - 1);
    }
    const currentMA = currentA * 1000;
    const dynamicR = diodeVoltage > 0.1 && currentA > 1e-6 ? (diodeEta * V_T) / currentA : 1e6;
    const staticR = currentA !== 0 ? Math.abs(diodeVoltage / currentA) : 1e6;
    return { currentMA, currentA, dynamicR, staticR, V_T };
  }, [diodeVoltage, diodeTemp, diodeIs, diodeEta]);

  // Mode P, Q, R, T Rectifier Calculations
  const rectifierCalcs = useMemo(() => {
    const drop = diodeModelChoice === 'practical_0.7' ? 0.7 : 0.0;
    const vPeakHalf = Math.max(0, acInputPeak - drop);
    const vPeakBridge = Math.max(0, acInputPeak - 2 * drop);

    // Half-wave
    const vDCHalf = vPeakHalf / Math.PI;
    const vRMSHalf = vPeakHalf / 2;
    const iDCHalf = (vDCHalf / loadResistor) * 1000; // mA
    const iRMSHalf = (vRMSHalf / loadResistor) * 1000; // mA
    const pivHalf = acInputPeak;

    // Full-wave centre-tap
    const vDCFullCT = (2 * vPeakHalf) / Math.PI;
    const vRMSFullCT = vPeakHalf / Math.SQRT2;
    const iDCFullCT = (vDCFullCT / loadResistor) * 1000; // mA
    const iRMSFullCT = (vRMSFullCT / loadResistor) * 1000; // mA
    const pivFullCT = 2 * acInputPeak;

    // Full-wave bridge
    const vDCBridge = (2 * vPeakBridge) / Math.PI;
    const vRMSBridge = vPeakBridge / Math.SQRT2;
    const iDCBridge = (vDCBridge / loadResistor) * 1000; // mA
    const iRMSBridge = (vRMSBridge / loadResistor) * 1000; // mA
    const pivBridge = acInputPeak;

    return {
      half: { vDC: vDCHalf, vRMS: vRMSHalf, iDC: iDCHalf, iRMS: iRMSHalf, piv: pivHalf, freq: acFrequency, gamma: 1.211, eff: 40.53 },
      centreTap: { vDC: vDCFullCT, vRMS: vRMSFullCT, iDC: iDCFullCT, iRMS: iRMSFullCT, piv: pivFullCT, freq: 2 * acFrequency, gamma: 0.483, eff: 81.06 },
      bridge: { vDC: vDCBridge, vRMS: vRMSBridge, iDC: iDCBridge, iRMS: iRMSBridge, piv: pivBridge, freq: 2 * acFrequency, gamma: 0.483, eff: 81.06 }
    };
  }, [acInputPeak, acFrequency, loadResistor, diodeModelChoice]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Visual Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-amber-500/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner">
            <Cpu className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Interactive Semiconductor Simulation Studio
              </h3>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                20 Scientific Labs
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Real-time solid-state electronics modeling • Energy bands, p–n junctions, diode I–V & AC rectifiers
            </p>
          </div>
        </div>

        {/* Quick Mode Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-amber-300 font-medium hidden sm:inline-block">Select Lab:</label>
          <select
            value={activeMode}
            onChange={(e) => handleModeSelect(e.target.value as SemiconductorSimMode)}
            className="bg-[#0B1120] border border-amber-500/40 rounded-lg px-3 py-1.5 text-xs text-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer shadow-md"
          >
            {SEMICONDUCTOR_SIM_MODES.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Ribbon of All 20 Simulation Tabs */}
      <div className="mb-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-amber-500/30 scrollbar-track-transparent">
        <div className="flex gap-1.5 min-w-max">
          {SEMICONDUCTOR_SIM_MODES.map((mode) => {
            const isActive = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => handleModeSelect(mode.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20 scale-[1.02]'
                    : 'bg-[#0B1120]/80 text-slate-300 hover:bg-[#131C31] hover:text-white border border-slate-800'
                }`}
              >
                <span>{mode.name.split(' • ')[0]}</span>
                <span className={`text-[10px] hidden md:inline-block ${isActive ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                  {mode.name.split(' • ')[1]?.slice(0, 16)}...
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Simulation Viewport & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Graphics & Canvas (7 Cols) */}
        <div className="lg:col-span-7 bg-[#050816] border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden shadow-inner">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Mode A: Energy Band Classification */}
          {activeMode === 'sim_a_energy_band_classification' && (
            <div className="w-full flex flex-col items-center">
              <div className="flex justify-center gap-2 mb-3">
                {(['metal', 'semiconductor', 'insulator'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMaterial(m)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                      selectedMaterial === m ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Band SVG */}
              <div className="w-64 h-56 relative my-2 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 240 200">
                  {selectedMaterial === 'metal' && (
                    <g>
                      {/* Overlapping Band */}
                      <rect x="40" y="30" width="160" height="80" fill="#38bdf8" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2" />
                      <rect x="40" y="70" width="160" height="90" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="2" />
                      {/* Fermi Level */}
                      <line x1="30" y1="75" x2="210" y2="75" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4" />
                      <text x="215" y="78" fill="#ef4444" fontSize="9" fontWeight="bold">E_F</text>
                      <text x="120" y="55" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">Conduction Band</text>
                      <text x="120" y="135" fill="#f59e0b" fontSize="11" textAnchor="middle" fontWeight="bold">Valence Band</text>
                      <text x="120" y="88" fill="#ffffff" fontSize="9" textAnchor="middle" fontWeight="bold">Overlapping Bands (E_g = 0)</text>
                    </g>
                  )}

                  {selectedMaterial === 'semiconductor' && (
                    <g>
                      {/* Conduction Band */}
                      <rect x="40" y="20" width="160" height="50" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="2" />
                      <text x="120" y="50" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">Conduction Band (E_C)</text>
                      
                      {/* Gap */}
                      <line x1="195" y1="70" x2="195" y2="130" stroke="#e2e8f0" strokeWidth="1.5" markerEnd="url(#arrow)" />
                      <text x="205" y="105" fill="#fbbf24" fontSize="10" fontWeight="bold">E_g ≈ 1.12 eV</text>

                      {/* Fermi Level near midgap */}
                      <line x1="30" y1="100" x2="180" y2="100" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x="25" y="103" fill="#ef4444" fontSize="9" textAnchor="end" fontWeight="bold">E_{'{'}Fi{'}'}</text>

                      {/* Valence Band */}
                      <rect x="40" y="130" width="160" height="55" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="2" />
                      <text x="120" y="162" fill="#f59e0b" fontSize="11" textAnchor="middle" fontWeight="bold">Valence Band (E_V)</text>
                    </g>
                  )}

                  {selectedMaterial === 'insulator' && (
                    <g>
                      {/* Conduction Band (Empty) */}
                      <rect x="40" y="15" width="160" height="40" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
                      <text x="120" y="40" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">Conduction Band (Empty)</text>

                      {/* Huge Gap */}
                      <line x1="195" y1="55" x2="195" y2="145" stroke="#e2e8f0" strokeWidth="1.5" />
                      <text x="205" y="105" fill="#f43f5e" fontSize="10" fontWeight="bold">E_g &gt; 5 eV</text>

                      {/* Valence Band (Full) */}
                      <rect x="40" y="145" width="160" height="45" fill="#f59e0b" fillOpacity="0.5" stroke="#f59e0b" strokeWidth="2" />
                      <text x="120" y="172" fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">Valence Band (Full)</text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full mt-2">
                {selectedMaterial === 'metal' && "Metals: Conduction and valence bands overlap or single band is partially filled; infinite available electron states without thermal activation."}
                {selectedMaterial === 'semiconductor' && "Semiconductors: Modest forbidden gap (0.5 to 3 eV); thermal energy easily excites electron-hole pairs at room temperature."}
                {selectedMaterial === 'insulator' && "Insulators: Large forbidden gap (Eg > 3 eV); thermal energy is insufficient to promote electrons across the gap."}
              </div>
            </div>
          )}

          {/* Mode B: Silicon vs Germanium */}
          {activeMode === 'sim_b_silicon_vs_germanium' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="grid grid-cols-2 gap-3 w-full text-xs">
                <div className="p-3 bg-[#0B1120] rounded-xl border border-sky-500/30 text-center space-y-1.5">
                  <span className="text-sm font-bold text-sky-400 block">Silicon (Si)</span>
                  <div className="text-slate-300 font-mono text-[11px]">Band Gap: <strong>1.12 eV</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">Knee Voltage: <strong>≈ 0.7 V</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">n_i (300 K): <strong>1.5 × 10¹⁶ m⁻³</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">Leakage I_s: <strong>~ pA to nA (Low)</strong></div>
                  <div className="text-emerald-400 font-mono text-[10px]">Max Temp: ~ 150°C to 200°C</div>
                </div>

                <div className="p-3 bg-[#0B1120] rounded-xl border border-amber-500/30 text-center space-y-1.5">
                  <span className="text-sm font-bold text-amber-400 block">Germanium (Ge)</span>
                  <div className="text-slate-300 font-mono text-[11px]">Band Gap: <strong>0.66 eV</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">Knee Voltage: <strong>≈ 0.3 V</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">n_i (300 K): <strong>2.4 × 10¹⁹ m⁻³</strong></div>
                  <div className="text-slate-300 font-mono text-[11px]">Leakage I_s: <strong>~ μA (High)</strong></div>
                  <div className="text-rose-400 font-mono text-[10px]">Max Temp: ~ 75°C to 85°C</div>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                <strong>IAT High-Yield Note:</strong> Silicon is preferred over Germanium for rectifiers and ICs because its larger band gap keeps thermal leakage current I_s thousands of times lower and permits operation up to 200°C.
              </div>
            </div>
          )}

          {/* Mode C: Intrinsic Electron-Hole Pair Generation */}
          {activeMode === 'sim_c_intrinsic_pair_generation' && (
            <div className="w-full flex flex-col items-center">
              <div className="relative w-64 h-56 flex items-center justify-center my-2">
                {/* 2D Silicon Covalent Lattice */}
                <svg className="w-full h-full" viewBox="0 0 240 200">
                  {/* Grid Lines representing covalent bonds */}
                  <line x1="60" y1="50" x2="180" y2="50" stroke="#475569" strokeWidth="3" />
                  <line x1="60" y1="150" x2="180" y2="150" stroke="#475569" strokeWidth="3" />
                  <line x1="60" y1="50" x2="60" y2="150" stroke="#475569" strokeWidth="3" />
                  <line x1="180" y1="50" x2="180" y2="150" stroke="#475569" strokeWidth="3" />
                  <line x1="120" y1="30" x2="120" y2="170" stroke="#475569" strokeWidth="3" />
                  <line x1="40" y1="100" x2="200" y2="100" stroke="#475569" strokeWidth="3" />

                  {/* Silicon Cores (+4) */}
                  {[
                    { x: 60, y: 50 }, { x: 120, y: 50 }, { x: 180, y: 50 },
                    { x: 60, y: 100 }, { x: 120, y: 100 }, { x: 180, y: 100 },
                    { x: 60, y: 150 }, { x: 120, y: 150 }, { x: 180, y: 150 }
                  ].map((pt, i) => (
                    <circle key={i} cx={pt.x} cy={pt.y} r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
                  ))}
                  {[
                    { x: 60, y: 50 }, { x: 120, y: 50 }, { x: 180, y: 50 },
                    { x: 60, y: 100 }, { x: 120, y: 100 }, { x: 180, y: 100 },
                    { x: 60, y: 150 }, { x: 120, y: 150 }, { x: 180, y: 150 }
                  ].map((pt, i) => (
                    <text key={i} x={pt.x} y={pt.y + 4} fill="#38bdf8" fontSize="9" fontWeight="bold" textAnchor="middle">Si⁺⁴</text>
                  ))}

                  {/* Broken Bond: Vacancy (Hole) */}
                  <circle cx="120" cy="75" r="6" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" />
                  <text x="135" y="78" fill="#f59e0b" fontSize="9" fontWeight="bold">Hole (+e)</text>

                  {/* Excited Free Electron */}
                  <circle cx="150" cy="85" r="5" fill="#38bdf8" />
                  <text x="160" y="92" fill="#38bdf8" fontSize="9" fontWeight="bold">Free e⁻</text>
                  <path d="M 124 75 Q 140 70, 146 82" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" markerEnd="url(#arrow)" />
                </svg>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                <InlineMath math="n = p = n_i \implies \text{Thermal excitation breaks covalent bonds, producing equal electrons &amp; holes}" />
              </div>
            </div>
          )}

          {/* Mode D: Carrier Drift Dynamics */}
          {activeMode === 'sim_d_carrier_drift_dynamics' && (
            <div className="w-full flex flex-col items-center space-y-3">
              {/* Drift Visualization SVG */}
              <div className="w-full h-44 relative bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-center p-2">
                <svg className="w-full h-full" viewBox="0 0 360 160">
                  {/* Electric field arrow */}
                  <line x1="40" y1="25" x2="320" y2="25" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow)" />
                  <text x="180" y="18" fill="#ef4444" fontSize="11" textAnchor="middle" fontWeight="bold">
                    Applied Electric Field E → ({appliedEField} V/m)
                  </text>

                  {/* Electron Drift Track */}
                  <rect x="30" y="45" width="300" height="40" rx="6" fill="#0284c7" fillOpacity="0.15" stroke="#0284c7" strokeWidth="1" />
                  <circle cx="220" cy="65" r="7" fill="#38bdf8" />
                  <text x="220" y="68" fill="#0f172a" fontSize="9" fontWeight="bold" textAnchor="middle">-e</text>
                  <line x1="210" y1="65" x2="130" y2="65" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
                  <text x="120" y="68" fill="#38bdf8" fontSize="10" fontWeight="bold">v_dn = {v_dn.toFixed(1)} m/s (← Left)</text>

                  {/* Hole Drift Track */}
                  <rect x="30" y="95" width="300" height="40" rx="6" fill="#d97706" fillOpacity="0.15" stroke="#d97706" strokeWidth="1" />
                  <circle cx="140" cy="115" r="7" fill="#f59e0b" />
                  <text x="140" y="118" fill="#0f172a" fontSize="9" fontWeight="bold" textAnchor="middle">+e</text>
                  <line x1="150" y1="115" x2="230" y2="115" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
                  <text x="240" y="118" fill="#f59e0b" fontSize="10" fontWeight="bold">v_dp = {v_dp.toFixed(1)} m/s (Right →)</text>

                  {/* Conventional Current Label */}
                  <text x="180" y="150" fill="#10b981" fontSize="10" textAnchor="middle" fontWeight="bold">
                    Conventional Current I = I_n + I_p (Both flow toward the Right →)
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full text-center text-xs">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-sky-500/30">
                  <span className="text-slate-400 block text-[10px]">Electron Drift Velocity</span>
                  <span className="text-base font-bold text-sky-400">{v_dn.toFixed(2)} m/s (Opposite E)</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-amber-500/30">
                  <span className="text-slate-400 block text-[10px]">Hole Drift Velocity</span>
                  <span className="text-base font-bold text-amber-400">{v_dp.toFixed(2)} m/s (Along E)</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode E: Intrinsic Conductivity Calculator */}
          {activeMode === 'sim_e_intrinsic_conductivity_calc' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="bg-[#0B1120] border border-emerald-500/30 p-3 rounded-xl w-full text-center">
                <span className="text-xs font-bold text-emerald-400 block mb-1">Intrinsic Semiconductor Conductivity</span>
                <div className="text-sm text-slate-200">
                  <InlineMath math="\sigma_i = e n_i (\mu_n + \mu_p), \quad \rho_i = \frac{1}{\sigma_i}" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full text-center text-xs">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Conductivity (\sigma_i)</span>
                  <span className="text-base font-bold text-emerald-400">{sigma_i.toExponential(3)} S/m</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Resistivity (\rho_i)</span>
                  <span className="text-base font-bold text-amber-400">{rho_i.toFixed(1)} \Omega\cdot m</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 text-center">
                Electron mobility: {muN} m²/(Vs) • Hole mobility: {muP} m²/(Vs) • Ratio: {(muN / muP).toFixed(2)}×
              </p>
            </div>
          )}

          {/* Mode F & G: n-Type & p-Type Doping Explorer */}
          {(activeMode === 'sim_f_n_type_doping_explorer' || activeMode === 'sim_g_p_type_doping_explorer') && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="p-3 bg-[#0B1120] rounded-xl border border-slate-800 w-full text-center">
                {activeMode === 'sim_f_n_type_doping_explorer' ? (
                  <div>
                    <span className="text-sm font-bold text-sky-400 block mb-1">n-Type Semiconductor: Pentavalent Donor (e.g. Phosphorus P)</span>
                    <p className="text-xs text-slate-300">
                      4 of 5 valence electrons bond covalently with Si neighbors. The 5th electron is loosely bound (E_C - E_D ≈ 0.045 eV) and is promoted to the conduction band at 300 K, leaving a <strong>fixed positive ion (P⁺)</strong>.
                    </p>
                    <div className="mt-2 text-xs text-sky-300 font-bold">
                      Majority: Electrons (n ≈ N_D) • Minority: Holes (p ≈ n_i²/N_D) • Net Charge: ZERO
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-sm font-bold text-rose-400 block mb-1">p-Type Semiconductor: Trivalent Acceptor (e.g. Boron B)</span>
                    <p className="text-xs text-slate-300">
                      Boron has only 3 valence electrons, leaving an empty bond vacancy (hole). At 300 K, a neighboring valence electron jumps in to complete the bond, creating a mobile hole in the valence band and leaving a <strong>fixed negative ion (B⁻)</strong>.
                    </p>
                    <div className="mt-2 text-xs text-rose-300 font-bold">
                      Majority: Holes (p ≈ N_A) • Minority: Electrons (n ≈ n_i²/N_A) • Net Charge: ZERO
                    </div>
                  </div>
                )}
              </div>

              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                <strong>Crucial Distinction:</strong> Doping creates free mobile carriers accompanied by immobile fixed ionic cores locked in the lattice.
              </div>
            </div>
          )}

          {/* Mode H: Doping & Mass-Action Calculator */}
          {activeMode === 'sim_h_doping_carrier_calculator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="flex justify-between items-center w-full bg-[#0B1120] p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 block">Doping Classification</span>
                  <span className="text-base font-bold text-amber-400">{extrinsicCalcs.majorityType} Semiconductor</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Mass-Action Constant</span>
                  <span className="text-xs font-mono text-slate-300">n_i² = {(intrinsicNi * intrinsicNi).toExponential(1)} m⁻⁶</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full text-center text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Majority ({extrinsicCalcs.majorityCarrier})</span>
                  <span className="text-base font-bold text-emerald-400">
                    {(dopingType === 'n' ? extrinsicCalcs.n : extrinsicCalcs.p).toExponential(2)} m⁻³
                  </span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Minority ({extrinsicCalcs.minorityCarrier})</span>
                  <span className="text-base font-bold text-rose-400">
                    {(dopingType === 'n' ? extrinsicCalcs.p : extrinsicCalcs.n).toExponential(2)} m⁻³
                  </span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Conductivity (\sigma)</span>
                  <span className="text-base font-bold text-cyan-400">{extrinsicCalcs.sigma.toFixed(2)} S/m</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Resistivity (\rho)</span>
                  <span className="text-base font-bold text-amber-400">{extrinsicCalcs.rho.toFixed(4)} \Omega\cdot m</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode I: Energy Band Diagram Comparison */}
          {activeMode === 'sim_i_energy_band_diagram_comparison' && (
            <div className="w-full flex flex-col items-center">
              <div className="w-full h-56 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 380 180">
                  {/* Intrinsic Column */}
                  <g>
                    <text x="65" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle" fontWeight="bold">Intrinsic</text>
                    <line x1="20" y1="40" x2="110" y2="40" stroke="#38bdf8" strokeWidth="2" />
                    <text x="115" y="43" fill="#38bdf8" fontSize="9">E_C</text>
                    <line x1="20" y1="85" x2="110" y2="85" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text x="115" y="88" fill="#ef4444" fontSize="9">E_F (Midgap)</text>
                    <line x1="20" y1="130" x2="110" y2="130" stroke="#f59e0b" strokeWidth="2" />
                    <text x="115" y="133" fill="#f59e0b" fontSize="9">E_V</text>
                  </g>

                  {/* n-Type Column */}
                  <g>
                    <text x="190" y="20" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">n-Type</text>
                    <line x1="145" y1="40" x2="235" y2="40" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="145" y1="55" x2="235" y2="55" stroke="#a855f7" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="240" y="58" fill="#a855f7" fontSize="8">E_D</text>
                    <line x1="145" y1="65" x2="235" y2="65" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text x="240" y="68" fill="#ef4444" fontSize="9">E_F (near E_C)</text>
                    <line x1="145" y1="130" x2="235" y2="130" stroke="#f59e0b" strokeWidth="2" />
                  </g>

                  {/* p-Type Column */}
                  <g>
                    <text x="315" y="20" fill="#f43f5e" fontSize="10" textAnchor="middle" fontWeight="bold">p-Type</text>
                    <line x1="270" y1="40" x2="360" y2="40" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="270" y1="105" x2="360" y2="105" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text x="365" y="108" fill="#ef4444" fontSize="9">E_F (near E_V)</text>
                    <line x1="270" y1="115" x2="360" y2="115" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="365" y="118" fill="#10b981" fontSize="8">E_A</text>
                    <line x1="270" y1="130" x2="360" y2="130" stroke="#f59e0b" strokeWidth="2" />
                  </g>
                </svg>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                In n-type, donor states E_D lie just below E_C, shifting E_F upward. In p-type, acceptor states E_A lie just above E_V, shifting E_F downward.
              </div>
            </div>
          )}

          {/* Mode J: p–n Junction Formation Explorer */}
          {activeMode === 'sim_j_pn_junction_formation' && (
            <div className="w-full flex flex-col items-center">
              <div className="w-full h-52 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 380 180">
                  {/* p-region background */}
                  <rect x="20" y="30" width="120" height="100" fill="#f43f5e" fillOpacity="0.15" stroke="#f43f5e" strokeWidth="1.5" />
                  <text x="70" y="50" fill="#f43f5e" fontSize="12" fontWeight="bold">p-Region</text>
                  <text x="70" y="70" fill="#f43f5e" fontSize="9">Holes (Majority)</text>

                  {/* Depletion Region */}
                  <rect x="140" y="30" width="100" height="100" fill="#334155" fillOpacity="0.4" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x="190" y="20" fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">Depletion Layer (W)</text>
                  
                  {/* Fixed negative ions in p-depletion */}
                  <text x="165" y="70" fill="#f43f5e" fontSize="14" fontWeight="bold" textAnchor="middle">⊖ ⊖</text>
                  <text x="165" y="95" fill="#f43f5e" fontSize="14" fontWeight="bold" textAnchor="middle">⊖ ⊖</text>
                  <text x="165" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle">Fixed N_A⁻</text>

                  {/* Fixed positive ions in n-depletion */}
                  <text x="215" y="70" fill="#38bdf8" fontSize="14" fontWeight="bold" textAnchor="middle">⊕ ⊕</text>
                  <text x="215" y="95" fill="#38bdf8" fontSize="14" fontWeight="bold" textAnchor="middle">⊕ ⊕</text>
                  <text x="215" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle">Fixed N_D⁺</text>

                  {/* n-region background */}
                  <rect x="240" y="30" width="120" height="100" fill="#0284c7" fillOpacity="0.15" stroke="#0284c7" strokeWidth="1.5" />
                  <text x="290" y="50" fill="#38bdf8" fontSize="12" fontWeight="bold">n-Region</text>
                  <text x="290" y="70" fill="#38bdf8" fontSize="9">Electrons (Majority)</text>

                  {/* Built-in Field Arrow (n to p) */}
                  <line x1="230" y1="145" x2="150" y2="145" stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#arrow)" />
                  <text x="190" y="165" fill="#ef4444" fontSize="10" textAnchor="middle" fontWeight="bold">
                    Built-in Field E_bi (Points strictly n → p)
                  </text>
                </svg>
              </div>

              <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                Electrons diffuse n → p and holes diffuse p → n, unmasking fixed ions. Built-in electric field points n → p, halting further diffusion at equilibrium.
              </div>
            </div>
          )}

          {/* Mode K: Junction Depletion & Barrier Explorer */}
          {activeMode === 'sim_k_junction_depletion_explorer' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Built-in Barrier (V_bi)</span>
                  <span className="text-base font-bold text-amber-400">{junctionCalcs.V_bi.toFixed(3)} V</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Effective Barrier (V_eff)</span>
                  <span className="text-base font-bold text-cyan-400">{junctionCalcs.V_eff.toFixed(3)} V</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Depletion Width (W)</span>
                  <span className="text-base font-bold text-emerald-400">{junctionCalcs.W_um.toFixed(3)} μm</span>
                </div>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                <span className="text-amber-400 font-semibold block mb-0.5">Depletion Penetration Asymmetry:</span>
                p-side width: {junctionCalcs.xp_um.toFixed(3)} μm • n-side width: {junctionCalcs.xn_um.toFixed(3)} μm
                <div className="text-[11px] text-slate-400 mt-1">
                  <InlineMath math="x_p / x_n = N_D / N_A \implies \text{Depletion extends deeper into the more lightly doped side!}" />
                </div>
              </div>
            </div>
          )}

          {/* Mode L & M: Forward and Reverse Bias */}
          {(activeMode === 'sim_l_forward_bias_diode' || activeMode === 'sim_m_reverse_bias_diode') && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="p-4 bg-[#0B1120] rounded-xl border border-slate-800 w-full text-center">
                {activeMode === 'sim_l_forward_bias_diode' ? (
                  <div>
                    <span className="text-base font-bold text-emerald-400 block mb-1">Forward-Biased Diode: V_A &gt; V_K (Anode + , Cathode -)</span>
                    <p className="text-xs text-slate-300">
                      External voltage opposes the built-in electric field, lowering the effective potential barrier to <strong>(V_bi - V_F)</strong> and narrowing the depletion width W.
                    </p>
                    <div className="mt-3 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 font-bold">
                      Result: Massive exponential diffusion current (mA) once V_F overcomes the knee voltage (~ 0.7 V for Si).
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-base font-bold text-rose-400 block mb-1">Reverse-Biased Diode: V_A &lt; V_K (Anode - , Cathode +)</span>
                    <p className="text-xs text-slate-300">
                      External voltage aids the built-in electric field, increasing the effective barrier to <strong>(V_bi + V_R)</strong> and widening the depletion width W.
                    </p>
                    <div className="mt-3 p-2 bg-rose-500/10 border border-rose-500/30 rounded-lg text-xs text-rose-300 font-bold">
                      Result: Diffusion current is completely blocked; only a tiny voltage-independent minority carrier drift current -I_s (nA) flows.
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mode N: Interactive Diode I–V Characteristic */}
          {activeMode === 'sim_n_diode_iv_characteristic' && (
            <div className="w-full flex flex-col items-center">
              {/* Diode I-V Curve SVG */}
              <div className="w-full h-52 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 380 200">
                  {/* Axes */}
                  <line x1="80" y1="20" x2="80" y2="180" stroke="#475569" strokeWidth="1.5" />
                  <line x1="20" y1="140" x2="360" y2="140" stroke="#475569" strokeWidth="1.5" />
                  <text x="350" y="132" fill="#94a3b8" fontSize="10" textAnchor="end">Voltage V_D (V)</text>
                  <text x="75" y="25" fill="#94a3b8" fontSize="10" textAnchor="end">Current I_D (mA)</text>

                  {/* Curve path: Reverse leakage flat, sharp forward rise around 0.65 - 0.7 V */}
                  <path
                    d="M 30 145 L 80 141 L 220 141 Q 250 140, 270 120 T 290 30"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />

                  {/* Knee voltage indicator at ~ 0.7 V */}
                  <line x1="265" y1="135" x2="265" y2="145" stroke="#38bdf8" strokeWidth="2" />
                  <text x="265" y="155" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">V_γ ≈ 0.7 V</text>

                  {/* Reverse Saturation marker */}
                  <text x="50" y="160" fill="#94a3b8" fontSize="8">-I_s ≈ -1 nA</text>

                  {/* Operating Point Circle */}
                  {(() => {
                    const normV = Math.min(0.85, Math.max(-0.5, diodeVoltage));
                    let x = 80 + normV * 240;
                    let y = 140 - Math.min(110, Math.max(-5, diodeCurrentCalc.currentMA * 2.5));
                    return (
                      <g>
                        <circle cx={x} cy={y} r="5" fill="#ef4444" />
                        <text x={x + 8} y={y - 5} fill="#ef4444" fontSize="9" fontWeight="bold">
                          ({diodeVoltage.toFixed(2)} V, {diodeCurrentCalc.currentMA.toFixed(2)} mA)
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs mt-1">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Current (I_D)</span>
                  <span className="text-base font-bold text-amber-400">{diodeCurrentCalc.currentMA.toFixed(3)} mA</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Dynamic Res (r_d)</span>
                  <span className="text-base font-bold text-cyan-400">{diodeCurrentCalc.dynamicR.toFixed(2)} \Omega</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Static Res (R_DC)</span>
                  <span className="text-base font-bold text-emerald-400">{diodeCurrentCalc.staticR.toFixed(1)} \Omega</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode O: Diode Circuit Models Comparison */}
          {activeMode === 'sim_o_diode_models_comparison' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="grid grid-cols-3 gap-2 w-full text-xs">
                <div className="p-3 bg-[#0B1120] rounded-xl border border-sky-500/30 text-center">
                  <span className="font-bold text-sky-400 block mb-1">1. Ideal Model</span>
                  <p className="text-[10px] text-slate-300">V_drop = 0 V<br />Closed switch in forward<br />Open switch in reverse</p>
                </div>
                <div className="p-3 bg-[#0B1120] rounded-xl border border-amber-500/30 text-center">
                  <span className="font-bold text-amber-400 block mb-1">2. Practical Model</span>
                  <p className="text-[10px] text-slate-300">V_drop = 0.7 V (Si)<br />Battery drop V_gamma in forward<br />Open switch in reverse</p>
                </div>
                <div className="p-3 bg-[#0B1120] rounded-xl border border-emerald-500/30 text-center">
                  <span className="font-bold text-emerald-400 block mb-1">3. Shockley Model</span>
                  <p className="text-[10px] text-slate-300">I = I_s (e^{'{'}V/\eta V_T{'}'} - 1)<br />Smooth exponential curve<br />Accounts for temperature</p>
                </div>
              </div>
              <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                Use ideal model for high voltage mains rectifiers; use 0.7 V model for battery/bench circuits; use Shockley model for analog small-signal designs.
              </div>
            </div>
          )}

          {/* Mode P: Half-Wave Rectifier Circuit & Waveforms */}
          {activeMode === 'sim_p_half_wave_rectifier' && (
            <div className="w-full flex flex-col items-center space-y-3">
              {/* Waveform SVG */}
              <div className="w-full h-44 relative bg-slate-900/60 rounded-xl border border-slate-800 p-2">
                <svg className="w-full h-full" viewBox="0 0 360 140">
                  <line x1="20" y1="70" x2="340" y2="70" stroke="#475569" strokeWidth="1" />
                  
                  {/* Input AC ghost trace */}
                  <path
                    d="M 30 70 Q 75 10, 120 70 T 210 70 T 300 70"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  {/* Half-wave output trace: only positive half-cycles */}
                  <path
                    d="M 30 70 Q 75 15, 120 70 L 210 70 Q 255 15, 300 70"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />

                  {/* DC Average line */}
                  {(() => {
                    const yDC = 70 - (rectifierCalcs.half.vDC / acInputPeak) * 55;
                    return (
                      <g>
                        <line x1="30" y1={yDC} x2="330" y2={yDC} stroke="#10b981" strokeWidth="2" strokeDasharray="4 2" />
                        <text x="335" y={yDC + 3} fill="#10b981" fontSize="9" fontWeight="bold">V_DC = {rectifierCalcs.half.vDC.toFixed(2)} V</text>
                      </g>
                    );
                  })()}

                  <text x="40" y="20" fill="#f59e0b" fontSize="10" fontWeight="bold">Half-Wave Output (1 pulse per cycle)</text>
                </svg>
              </div>

              <div className="grid grid-cols-4 gap-2 w-full text-center text-xs">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[9px]">V_DC (V_m/π)</span>
                  <span className="text-sm font-bold text-amber-400">{rectifierCalcs.half.vDC.toFixed(2)} V</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[9px]">V_rms (V_m/2)</span>
                  <span className="text-sm font-bold text-cyan-400">{rectifierCalcs.half.vRMS.toFixed(2)} V</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[9px]">Ripple Freq (f_in)</span>
                  <span className="text-sm font-bold text-emerald-400">{rectifierCalcs.half.freq} Hz</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[9px]">PIV (V_m)</span>
                  <span className="text-sm font-bold text-rose-400">{rectifierCalcs.half.piv} V</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode Q & R: Full-Wave Rectifiers (Centre-Tap and Bridge) */}
          {(activeMode === 'sim_q_full_wave_centre_tapped' || activeMode === 'sim_r_full_wave_bridge') && (
            <div className="w-full flex flex-col items-center space-y-3">
              {/* Full-Wave Waveform SVG */}
              <div className="w-full h-44 relative bg-slate-900/60 rounded-xl border border-slate-800 p-2">
                <svg className="w-full h-full" viewBox="0 0 360 140">
                  <line x1="20" y1="100" x2="340" y2="100" stroke="#475569" strokeWidth="1" />

                  {/* Full-wave output trace: both half-cycles inverted upward */}
                  <path
                    d="M 30 100 Q 75 30, 120 100 Q 165 30, 210 100 Q 255 30, 300 100"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />

                  {/* DC Average line */}
                  {(() => {
                    const vDC = activeMode === 'sim_q_full_wave_centre_tapped' ? rectifierCalcs.centreTap.vDC : rectifierCalcs.bridge.vDC;
                    const yDC = 100 - (vDC / acInputPeak) * 70;
                    return (
                      <g>
                        <line x1="30" y1={yDC} x2="330" y2={yDC} stroke="#10b981" strokeWidth="2" strokeDasharray="4 2" />
                        <text x="335" y={yDC + 3} fill="#10b981" fontSize="9" fontWeight="bold">V_DC = {vDC.toFixed(2)} V</text>
                      </g>
                    );
                  })()}

                  <text x="40" y="20" fill="#f59e0b" fontSize="10" fontWeight="bold">
                    {activeMode === 'sim_q_full_wave_centre_tapped' ? "Centre-Tapped Full-Wave Output (2 pulses/cycle)" : "Bridge Rectifier Output (2 pulses/cycle)"}
                  </text>
                </svg>
              </div>

              {/* Data Cards */}
              <div className="grid grid-cols-4 gap-2 w-full text-center text-xs">
                {(() => {
                  const data = activeMode === 'sim_q_full_wave_centre_tapped' ? rectifierCalcs.centreTap : rectifierCalcs.bridge;
                  return (
                    <>
                      <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-400 block text-[9px]">V_DC (2V_m/π)</span>
                        <span className="text-sm font-bold text-amber-400">{data.vDC.toFixed(2)} V</span>
                      </div>
                      <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-400 block text-[9px]">V_rms (V_m/√2)</span>
                        <span className="text-sm font-bold text-cyan-400">{data.vRMS.toFixed(2)} V</span>
                      </div>
                      <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-400 block text-[9px]">Ripple Freq (2f_in)</span>
                        <span className="text-sm font-bold text-emerald-400">{data.freq} Hz</span>
                      </div>
                      <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                        <span className="text-slate-400 block text-[9px]">PIV</span>
                        <span className="text-sm font-bold text-rose-400">{data.piv} V</span>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Mode S: Rectifier Waveform Synchronizer */}
          {activeMode === 'sim_s_rectifier_waveform_synchronizer' && (
            <div className="w-full flex flex-col items-center space-y-2">
              <div className="w-full h-48 relative bg-slate-900/80 rounded-xl border border-slate-800 p-2">
                <svg className="w-full h-full" viewBox="0 0 360 160">
                  <line x1="20" y1="80" x2="340" y2="80" stroke="#475569" strokeWidth="1" />

                  {/* AC Input Sine */}
                  <path
                    d="M 30 80 Q 75 20, 120 80 T 210 80 T 300 80"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />

                  {/* Half-Wave Trace */}
                  <path
                    d="M 30 80 Q 75 25, 120 80 L 210 80 Q 255 25, 300 80"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />

                  {/* Full-Wave Trace */}
                  <path
                    d="M 30 80 Q 75 30, 120 80 Q 165 30, 210 80 Q 255 30, 300 80"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />

                  {/* Legend */}
                  <text x="30" y="20" fill="#94a3b8" fontSize="9">--- AC Input</text>
                  <text x="130" y="20" fill="#38bdf8" fontSize="9">— Half-Wave (50 Hz)</text>
                  <text x="240" y="20" fill="#f59e0b" fontSize="9" fontWeight="bold">— Full-Wave (100 Hz)</text>
                </svg>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                Notice frequency doubling: Full-wave has 2 positive humps per 1 AC period, cutting filter capacitor requirements in half!
              </div>
            </div>
          )}

          {/* Mode T: Master Rectifier Parameter Calculator */}
          {activeMode === 'sim_t_master_rectifier_calculator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="text-xs font-bold text-amber-400">Master Rectifier Comparison Workbench</div>
              <div className="grid grid-cols-3 gap-2 w-full text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[9px]">Half-Wave</span>
                  <div className="text-amber-400 font-bold my-0.5">V_DC = {rectifierCalcs.half.vDC.toFixed(2)} V</div>
                  <span className="text-[9px] text-slate-500">Ripple: 1.21 • Eff: 40.5%</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[9px]">Centre-Tapped</span>
                  <div className="text-cyan-400 font-bold my-0.5">V_DC = {rectifierCalcs.centreTap.vDC.toFixed(2)} V</div>
                  <span className="text-[9px] text-slate-500">Ripple: 0.48 • PIV: 2V_m</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[9px]">Bridge Rectifier</span>
                  <div className="text-emerald-400 font-bold my-0.5">V_DC = {rectifierCalcs.bridge.vDC.toFixed(2)} V</div>
                  <span className="text-[9px] text-slate-500">Ripple: 0.48 • PIV: V_m</span>
                </div>
              </div>

              <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                Use the interactive controls on the right panel to test parameter modifications across any topology!
              </div>
            </div>
          )}
        </div>

        {/* Right Controls & Parameter Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-[#0B1120] border border-slate-800 rounded-xl p-4 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                Interactive Parameters
              </h4>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                {SEMICONDUCTOR_SIM_MODES.find(m => m.id === activeMode)?.badge}
              </span>
            </div>

            {/* Dynamic Controls depending on mode */}
            {/* Mode D & E Controls */}
            {(activeMode === 'sim_d_carrier_drift_dynamics' || activeMode === 'sim_e_intrinsic_conductivity_calc') && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Electric Field (E):</span>
                    <span className="text-rose-400 font-bold">{appliedEField} V/m</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="100"
                    value={appliedEField}
                    onChange={(e) => setAppliedEField(parseInt(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Electron Mobility (\mu_n):</span>
                    <span className="text-sky-400 font-bold">{muN} m²/(Vs)</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.40"
                    step="0.005"
                    value={muN}
                    onChange={(e) => setMuN(parseFloat(e.target.value))}
                    className="w-full accent-sky-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Hole Mobility (\mu_p):</span>
                    <span className="text-amber-400 font-bold">{muP} m²/(Vs)</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.20"
                    step="0.005"
                    value={muP}
                    onChange={(e) => setMuP(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Mode F, G, H Controls */}
            {(activeMode === 'sim_f_n_type_doping_explorer' || activeMode === 'sim_g_p_type_doping_explorer' || activeMode === 'sim_h_doping_carrier_calculator') && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Dopant Type:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDopingType('n')}
                      className={`p-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                        dopingType === 'n' ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400'
                      }`}
                    >
                      n-Type (Donors N_D)
                    </button>
                    <button
                      onClick={() => setDopingType('p')}
                      className={`p-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                        dopingType === 'p' ? 'bg-rose-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400'
                      }`}
                    >
                      p-Type (Acceptors N_A)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Dopant Density:</span>
                    <span className="text-amber-400 font-bold">{dopantDensity.toExponential(1)} m⁻³</span>
                  </div>
                  <input
                    type="range"
                    min="19"
                    max="24"
                    step="0.2"
                    value={Math.log10(dopantDensity)}
                    onChange={(e) => setDopantDensity(Math.pow(10, parseFloat(e.target.value)))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Mode K Controls */}
            {activeMode === 'sim_k_junction_depletion_explorer' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Applied Bias Voltage:</span>
                    <span className={`font-bold ${junctionBias > 0 ? 'text-emerald-400' : junctionBias < 0 ? 'text-rose-400' : 'text-slate-300'}`}>
                      {junctionBias > 0 ? `+${junctionBias.toFixed(2)} V (Fwd)` : junctionBias < 0 ? `${junctionBias.toFixed(2)} V (Rev)` : '0.00 V (Equilibrium)'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-5"
                    max="0.65"
                    step="0.05"
                    value={junctionBias}
                    onChange={(e) => setJunctionBias(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>p-Side Doping (N_A):</span>
                    <span className="text-rose-400 font-bold">{junctionNA.toExponential(1)} m⁻³</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="23"
                    step="0.5"
                    value={Math.log10(junctionNA)}
                    onChange={(e) => setJunctionNA(Math.pow(10, parseFloat(e.target.value)))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>n-Side Doping (N_D):</span>
                    <span className="text-sky-400 font-bold">{junctionND.toExponential(1)} m⁻³</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="23"
                    step="0.5"
                    value={Math.log10(junctionND)}
                    onChange={(e) => setJunctionND(Math.pow(10, parseFloat(e.target.value)))}
                    className="w-full accent-sky-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Mode N & O Controls */}
            {(activeMode === 'sim_n_diode_iv_characteristic' || activeMode === 'sim_o_diode_models_comparison') && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Diode Voltage (V_D):</span>
                    <span className="text-amber-400 font-bold">{diodeVoltage.toFixed(3)} V</span>
                  </div>
                  <input
                    type="range"
                    min="-0.5"
                    max="0.8"
                    step="0.01"
                    value={diodeVoltage}
                    onChange={(e) => setDiodeVoltage(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Temperature (T):</span>
                    <span className="text-cyan-400 font-bold">{diodeTemp} K</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="400"
                    step="10"
                    value={diodeTemp}
                    onChange={(e) => setDiodeTemp(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Mode P, Q, R, S, T Controls */}
            {['sim_p_half_wave_rectifier', 'sim_q_full_wave_centre_tapped', 'sim_r_full_wave_bridge', 'sim_s_rectifier_waveform_synchronizer', 'sim_t_master_rectifier_calculator'].includes(activeMode) && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Input Peak Voltage (V_m):</span>
                    <span className="text-amber-400 font-bold">{acInputPeak} V (RMS: {(acInputPeak / Math.SQRT2).toFixed(1)} V)</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="50"
                    step="1"
                    value={acInputPeak}
                    onChange={(e) => setAcInputPeak(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Load Resistance (R_L):</span>
                    <span className="text-cyan-400 font-bold">{loadResistor} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={loadResistor}
                    onChange={(e) => setLoadResistor(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Diode Drop Model:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDiodeModelChoice('ideal')}
                      className={`p-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        diodeModelChoice === 'ideal' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Ideal (0 V drop)
                    </button>
                    <button
                      onClick={() => setDiodeModelChoice('practical_0.7')}
                      className={`p-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        diodeModelChoice === 'practical_0.7' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Practical (0.7 V drop)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* General Description if no specific controls */}
            {!['sim_d_carrier_drift_dynamics', 'sim_e_intrinsic_conductivity_calc', 'sim_f_n_type_doping_explorer', 'sim_g_p_type_doping_explorer', 'sim_h_doping_carrier_calculator', 'sim_k_junction_depletion_explorer', 'sim_n_diode_iv_characteristic', 'sim_o_diode_models_comparison', 'sim_p_half_wave_rectifier', 'sim_q_full_wave_centre_tapped', 'sim_r_full_wave_bridge', 'sim_s_rectifier_waveform_synchronizer', 'sim_t_master_rectifier_calculator'].includes(activeMode) && (
              <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-800 space-y-2">
                <div className="text-amber-400 font-semibold">Lab Overview</div>
                <p className="text-slate-400 text-[11px]">
                  {SEMICONDUCTOR_SIM_MODES.find(m => m.id === activeMode)?.shortDesc}
                </p>
                <div className="text-[10px] text-emerald-400 pt-2 border-t border-slate-800">
                  Aligned with official IISER IAT syllabus & NCERT Chapter 14.
                </div>
              </div>
            )}
          </div>

          {/* Quick reset / action footer */}
          <div className="pt-4 border-t border-slate-800 mt-4 flex items-center justify-between text-xs">
            <span className="text-[11px] text-slate-500">Physics Studio v2.0</span>
            <button
              onClick={() => {
                setSelectedMaterial('semiconductor');
                setAppliedEField(1000);
                setIntrinsicNi(1.5e16);
                setMuN(0.135);
                setMuP(0.048);
                setDopingType('n');
                setDopantDensity(1e22);
                setJunctionBias(0);
                setDiodeVoltage(0.65);
                setDiodeTemp(300);
                setAcInputPeak(10);
                setAcFrequency(50);
                setLoadResistor(1000);
                setDiodeModelChoice('ideal');
              }}
              className="flex items-center gap-1 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Parameters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
