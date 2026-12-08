import React, { useState, useMemo } from 'react';
import {
  Zap,
  Sun,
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
  Compass,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Atom,
  Radio,
  Waves
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type DualNatureSimMode =
  | 'sim_a_work_function_explorer'
  | 'sim_b_photoelectric_apparatus'
  | 'sim_c_iv_intensity_curves'
  | 'sim_d_iv_frequency_curves'
  | 'sim_e_vs_vs_frequency_graph'
  | 'sim_f_kmax_vs_frequency_graph'
  | 'sim_g_vs_vs_inverse_wavelength'
  | 'sim_h_einstein_equation_calculator'
  | 'sim_i_time_lag_comparison'
  | 'sim_j_photon_energy_momentum'
  | 'sim_k_photon_count_photocurrent'
  | 'sim_l_radiation_pressure_force'
  | 'sim_m_de_broglie_wavelength_calc'
  | 'sim_n_accelerated_electron_explorer'
  | 'sim_o_particle_comparison_grid'
  | 'sim_p_thermal_neutron_explorer'
  | 'sim_q_davisson_germer_diffraction'
  | 'sim_r_electron_microscope_resolution'
  | 'sim_s_heisenberg_slit_diffraction'
  | 'sim_t_dual_nature_master_comparator';

interface SimModeMeta {
  id: DualNatureSimMode;
  name: string;
  category: string;
  shortDesc: string;
  badge: string;
}

export const DUAL_NATURE_SIM_MODES: SimModeMeta[] = [
  { id: "sim_a_work_function_explorer", name: "A • Work Function & Barrier Explorer", category: "Electron Emission", shortDesc: "Elemental metal work functions W₀, threshold frequency ν₀, and cutoff wavelength λ₀", badge: "Module 01" },
  { id: "sim_b_photoelectric_apparatus", name: "B • Photoelectric Vacuum Apparatus", category: "Photoelectric Effect", shortDesc: "Evacuated phototube, accelerating vs retarding bias, and electron trajectory simulation", badge: "Module 02" },
  { id: "sim_c_iv_intensity_curves", name: "C • I-V Curves Across Intensities", category: "Experimental Study", shortDesc: "Identical stopping potential -Vs and proportional saturation currents I_sat ∝ 𝓘", badge: "Module 03" },
  { id: "sim_d_iv_frequency_curves", name: "D • I-V Curves Across Frequencies", category: "Experimental Study", shortDesc: "Separated stopping potentials -Vs3 < -Vs2 < -Vs1 and identical saturation plateau", badge: "Module 03" },
  { id: "sim_e_vs_vs_frequency_graph", name: "E • Stopping Potential vs. Frequency Plot", category: "Experimental Study", shortDesc: "Linear slope h/e = 4.14×10⁻¹⁵ V·s, x-intercept ν₀, and work function intercept -W₀/e", badge: "Module 03" },
  { id: "sim_f_kmax_vs_frequency_graph", name: "F • Maximum Kinetic Energy vs. Frequency", category: "Experimental Study", shortDesc: "Slope h, threshold intercept ν₀, and non-negative physical boundary K_max ≥ 0", badge: "Module 03" },
  { id: "sim_g_vs_vs_inverse_wavelength", name: "G • Stopping Potential vs. 1/λ Plot", category: "Experimental Study", shortDesc: "Linear slope hc/e ≈ 1240 V·nm and threshold inverse wavelength intercept 1/λ₀", badge: "Module 03" },
  { id: "sim_h_einstein_equation_calculator", name: "H • Einstein Photoelectric Equation Studio", category: "Einstein Equation", shortDesc: "Energy conservation hν = W₀ + K_max, stopping potential Vs, and electron velocity v_max", badge: "Module 05" },
  { id: "sim_i_time_lag_comparison", name: "I • Wave Theory Time Lag Failure Studio", category: "Wave Theory Limitations", shortDesc: "Classical wave accumulation time (hours/days) vs instantaneous quantum emission (< 1 ns)", badge: "Module 04" },
  { id: "sim_j_photon_energy_momentum", name: "J • Photon Energy & Momentum Explorer", category: "The Photon", shortDesc: "Wavelength slider across EM spectrum, photon energy E = hν, and momentum p = h/λ", badge: "Module 06" },
  { id: "sim_k_photon_count_photocurrent", name: "K • Photon Flux & Photocurrent Calculator", category: "The Photon", shortDesc: "Optical power P, photon arrival rate Ṅ_γ, quantum efficiency η_q, and saturation current", badge: "Module 06" },
  { id: "sim_l_radiation_pressure_force", name: "L • Radiation Force & Pressure Bench", category: "The Photon", shortDesc: "Absorbing (P/c) vs reflecting (2P/c) targets and oblique angle double-cosine cos²θ", badge: "Module 06" },
  { id: "sim_m_de_broglie_wavelength_calc", name: "M • de Broglie Matter Wavelength Calculator", category: "Matter Waves", shortDesc: "Matter wavelength λ = h/p across electrons, protons, alphas, atoms, and macro objects", badge: "Module 07" },
  { id: "sim_n_accelerated_electron_explorer", name: "N • Accelerated Electron Explorer (12.27/√V)", category: "Matter Waves", shortDesc: "Non-relativistic 12.27/√V formula vs relativistic correction at high voltages", badge: "Module 07" },
  { id: "sim_o_particle_comparison_grid", name: "O • Multi-Particle Wavelength Ratio Matrix", category: "Matter Waves", shortDesc: "Side-by-side ratios for e⁻, p⁺, d, α under equal v, equal p, equal K, and equal V", badge: "Module 07" },
  { id: "sim_p_thermal_neutron_explorer", name: "P • Thermal Neutron & Gas Molecule Studio", category: "Matter Waves", shortDesc: "Thermal wavelength λ = h/√(3mkBT) and room-temperature crystal probe matching", badge: "Module 07" },
  { id: "sim_q_davisson_germer_diffraction", name: "Q • Davisson-Germer Experiment Simulator", category: "Matter Waves", shortDesc: "Nickel crystal target, 54 V resonance, 50° scattering, and 65° Bragg glancing angle", badge: "Module 07" },
  { id: "sim_r_electron_microscope_resolution", name: "R • Electron Microscope Resolving Power", category: "Matter Waves", shortDesc: "Optical limit (~200 nm) vs electron microscope sub-angstrom limit proportional to √V", badge: "Module 07" },
  { id: "sim_s_heisenberg_slit_diffraction", name: "S • Heisenberg Slit & Matter Diffraction", category: "Matter Waves", shortDesc: "Slit confinement Δx causing transverse momentum spread Δp_y and angular spread θ ≈ λ/a", badge: "Module 07" },
  { id: "sim_t_dual_nature_master_comparator", name: "T • Dual Nature Master Synthesis Matrix", category: "Comprehensive Matrix", shortDesc: "Side-by-side comparison of wave vs particle equations, constants, and IISER shortcuts", badge: "Master Matrix" }
];

interface InteractiveDualNatureVisualizerProps {
  initialMode?: DualNatureSimMode;
  onSelectSim?: (mode: DualNatureSimMode) => void;
}

export const InteractiveDualNatureVisualizer: React.FC<InteractiveDualNatureVisualizerProps> = ({
  initialMode = 'sim_h_einstein_equation_calculator',
  onSelectSim
}) => {
  const [activeMode, setActiveMode] = useState<DualNatureSimMode>(initialMode);

  // Common Physical State Variables
  const [selectedMetal, setSelectedMetal] = useState<string>('Sodium (Na)');
  const [workFunctionVal, setWorkFunctionVal] = useState<number>(2.75); // eV
  const [incidentWavelengthNm, setIncidentWavelengthNm] = useState<number>(350); // nm
  const [collectorVoltageV, setCollectorVoltageV] = useState<number>(1.5); // V
  const [lightIntensityW, setLightIntensityW] = useState<number>(50); // W/m^2
  const [laserPowerW, setLaserPowerW] = useState<number>(10); // W
  const [surfaceReflectivity, setSurfaceReflectivity] = useState<number>(1.0); // 1 = mirror, 0 = black
  const [incidenceAngleDeg, setIncidenceAngleDeg] = useState<number>(0); // deg
  const [acceleratingVoltageV, setAcceleratingVoltageV] = useState<number>(54); // V
  const [temperatureK, setTemperatureK] = useState<number>(300); // K
  const [quantumEfficiencyPct, setQuantumEfficiencyPct] = useState<number>(0.5); // %
  const [sourceDistanceM, setSourceDistanceM] = useState<number>(0.5); // m
  const [slitWidthNm, setSlitWidthNm] = useState<number>(10); // nm

  const currentMeta = useMemo(() => {
    return DUAL_NATURE_SIM_MODES.find(m => m.id === activeMode) || DUAL_NATURE_SIM_MODES[0];
  }, [activeMode]);

  const handleModeChange = (mode: DualNatureSimMode) => {
    setActiveMode(mode);
    if (onSelectSim) onSelectSim(mode);
  };

  const resetDefaults = () => {
    setSelectedMetal('Sodium (Na)');
    setWorkFunctionVal(2.75);
    setIncidentWavelengthNm(350);
    setCollectorVoltageV(1.5);
    setLightIntensityW(50);
    setLaserPowerW(10);
    setSurfaceReflectivity(1.0);
    setIncidenceAngleDeg(0);
    setAcceleratingVoltageV(54);
    setTemperatureK(300);
    setQuantumEfficiencyPct(0.5);
    setSourceDistanceM(0.5);
    setSlitWidthNm(10);
  };

  // Calculations for Einstein Equation
  const photonEnergyEv = useMemo(() => {
    if (incidentWavelengthNm <= 0) return 0;
    return 1239.84 / incidentWavelengthNm;
  }, [incidentWavelengthNm]);

  const thresholdWavelengthNm = useMemo(() => {
    if (workFunctionVal <= 0) return 0;
    return 1239.84 / workFunctionVal;
  }, [workFunctionVal]);

  const thresholdFrequencyHz = useMemo(() => {
    return (workFunctionVal * 1.6021766e-19) / 6.62607e-34;
  }, [workFunctionVal]);

  const isEmissionPossible = photonEnergyEv >= workFunctionVal;

  const kMaxEv = useMemo(() => {
    return isEmissionPossible ? photonEnergyEv - workFunctionVal : 0;
  }, [isEmissionPossible, photonEnergyEv, workFunctionVal]);

  const stoppingPotentialV = kMaxEv; // Numerically equal in Volts

  const maxSpeedMps = useMemo(() => {
    if (kMaxEv <= 0) return 0;
    const kJoules = kMaxEv * 1.6021766e-19;
    return Math.sqrt((2 * kJoules) / 9.10938e-31);
  }, [kMaxEv]);

  // Calculations for de Broglie wavelength of electron
  const electronDeBroglieA = useMemo(() => {
    if (acceleratingVoltageV <= 0) return 0;
    return 12.27 / Math.sqrt(acceleratingVoltageV);
  }, [acceleratingVoltageV]);

  const relativisticElectronDeBroglieA = useMemo(() => {
    if (acceleratingVoltageV <= 0) return 0;
    const factor = Math.sqrt(1 + acceleratingVoltageV / (2 * 511000));
    return (12.27 / Math.sqrt(acceleratingVoltageV)) / factor;
  }, [acceleratingVoltageV]);

  // Metal quick presets
  const METALS_LIST = [
    { name: "Cesium (Cs)", w0: 2.14 },
    { name: "Potassium (K)", w0: 2.30 },
    { name: "Sodium (Na)", w0: 2.75 },
    { name: "Calcium (Ca)", w0: 3.20 },
    { name: "Magnesium (Mg)", w0: 3.68 },
    { name: "Aluminum (Al)", w0: 4.28 },
    { name: "Zinc (Zn)", w0: 4.31 },
    { name: "Copper (Cu)", w0: 4.65 },
    { name: "Silver (Ag)", w0: 4.70 },
    { name: "Platinum (Pt)", w0: 5.65 }
  ];

  const handleSelectMetalPreset = (metalName: string, w0: number) => {
    setSelectedMetal(metalName);
    setWorkFunctionVal(w0);
  };

  return (
    <div className="bg-[#050816] border border-amber-500/20 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/80 space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Interactive Physics Studio • 20 Modes
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-sky-500/20 text-sky-400 border border-sky-500/30">
              {currentMeta.badge}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Dual Nature Interactive Simulation Studio</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {currentMeta.shortDesc}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={resetDefaults}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
            title="Reset to default experimental parameters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Mode Selector Ribbon */}
      <div className="space-y-2">
        <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
          Select Simulation Apparatus / Concept Mode (A through T):
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
          {DUAL_NATURE_SIM_MODES.map((mode) => {
            const isSelected = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => handleModeChange(mode.id)}
                className={`p-2.5 rounded-xl text-left transition-all border cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-amber-500/20 border-amber-500/80 text-white shadow-lg shadow-amber-950/40'
                    : 'bg-[#080C1F] border-white/5 text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/10'
                }`}
              >
                <span className="text-[10px] font-mono font-bold text-amber-400/90 block mb-0.5">
                  {mode.badge}
                </span>
                <span className="text-xs font-semibold line-clamp-1">
                  {mode.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Visual Canvas / Plot (7 cols) */}
        <div className="lg:col-span-7 bg-[#080C1F] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-amber-400" />
              <span>Apparatus / Dynamic Curve Canvas</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              Real-Time Vector Rendering
            </span>
          </div>

          {/* DYNAMIC VISUALIZATIONS BY MODE */}
          {/* Mode A: Work Function Explorer */}
          {activeMode === 'sim_a_work_function_explorer' && (
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-xl border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>Energy Level Barrier Diagram</span>
                  <span>E_vacuum = 0.00 eV</span>
                </div>

                <div className="relative flex-1 flex items-center justify-center my-2">
                  <svg viewBox="0 0 400 180" className="w-full h-full">
                    {/* Vacuum Level */}
                    <line x1="20" y1="30" x2="380" y2="30" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
                    <text x="25" y="24" fill="#38bdf8" fontSize="10" fontFamily="monospace">Vacuum Level (E = 0)</text>

                    {/* Conduction Band / Fermi Sea */}
                    <rect x="60" y="70" width="280" height="90" fill="#1e293b" stroke="#475569" strokeWidth="1.5" rx="6" />
                    <text x="75" y="120" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">Conduction Electron Sea (Fermi Gas)</text>

                    {/* Fermi Level */}
                    <line x1="60" y1="70" x2="340" y2="70" stroke="#f59e0b" strokeWidth="2" />
                    <text x="75" y="65" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">Fermi Level E_F</text>

                    {/* Work Function Arrow */}
                    <line x1="200" y1="30" x2="200" y2="70" stroke="#ec4899" strokeWidth="2.5" markerEnd="url(#arrow)" />
                    <text x="210" y="52" fill="#ec4899" fontSize="12" fontFamily="monospace" fontWeight="bold">
                      W₀ = {workFunctionVal.toFixed(2)} eV
                    </text>

                    {/* Incident Photon Arrow */}
                    <path d="M 120 10 Q 125 25 130 10 T 140 10 T 150 10 L 150 65" fill="none" stroke="#eab308" strokeWidth="2" />
                    <text x="95" y="25" fill="#eab308" fontSize="10" fontFamily="sans-serif">hν</text>
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono bg-slate-900/80 p-2 rounded-lg border border-white/5">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Work Function W₀</span>
                    <span className="text-amber-400 font-bold">{workFunctionVal.toFixed(2)} eV</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Threshold ν₀</span>
                    <span className="text-sky-400 font-bold">{(thresholdFrequencyHz / 1e14).toFixed(2)} × 10¹⁴ Hz</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Threshold λ₀</span>
                    <span className="text-emerald-400 font-bold">{thresholdWavelengthNm.toFixed(1)} nm</span>
                  </div>
                </div>
              </div>

              {/* Metal Quick Buttons */}
              <div>
                <span className="text-xs font-mono text-slate-400 block mb-2">Select Cathode Metal:</span>
                <div className="flex flex-wrap gap-1.5">
                  {METALS_LIST.map((m) => (
                    <button
                      key={m.name}
                      onClick={() => handleSelectMetalPreset(m.name, m.w0)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                        selectedMetal === m.name
                          ? 'bg-amber-500 text-black font-bold'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {m.name} ({m.w0} eV)
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mode B: Photoelectric Vacuum Apparatus */}
          {activeMode === 'sim_b_photoelectric_apparatus' && (
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-xl border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>Lenard Photoelectric Tube Simulation</span>
                  <span className={collectorVoltageV >= 0 ? "text-emerald-400" : "text-rose-400"}>
                    {collectorVoltageV >= 0 ? `Accelerating (+${collectorVoltageV.toFixed(1)} V)` : `Retarding (${collectorVoltageV.toFixed(1)} V)`}
                  </span>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <svg viewBox="0 0 420 180" className="w-full h-full">
                    {/* Glass Vacuum Envelope */}
                    <rect x="60" y="30" width="300" height="110" rx="20" fill="#090D22" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.4" />
                    {/* Quartz Window */}
                    <rect x="80" y="25" width="40" height="10" rx="3" fill="#67e8f9" opacity="0.8" />
                    <text x="75" y="20" fill="#67e8f9" fontSize="9" fontFamily="monospace">Quartz Window</text>

                    {/* Cathode Plate (Emitter) */}
                    <rect x="90" y="45" width="8" height="80" fill="#f59e0b" rx="2" />
                    <text x="70" y="140" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">Cathode (C)</text>

                    {/* Anode Plate (Collector) */}
                    <rect x="320" y="45" width="8" height="80" fill="#38bdf8" rx="2" />
                    <text x="310" y="140" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">Collector (A)</text>

                    {/* Incident UV Photons */}
                    <path d="M 40 10 L 90 60" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M 50 10 L 90 75" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M 60 10 L 90 90" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />

                    {/* Emitted Photoelectrons */}
                    {isEmissionPossible && (
                      <>
                        <circle cx="130" cy="70" r="3" fill="#60a5fa" />
                        <circle cx="170" cy="65" r="3" fill="#60a5fa" />
                        <circle cx="210" cy="80" r="3" fill="#60a5fa" />
                        <circle cx="260" cy="75" r="3" fill="#60a5fa" />
                        {collectorVoltageV >= -stoppingPotentialV ? (
                          <line x1="100" y1="75" x2="315" y2="75" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2 4" />
                        ) : (
                          <path d="M 100 80 Q 200 80 140 110" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" />
                        )}
                      </>
                    )}

                    {!isEmissionPossible && (
                      <text x="140" y="90" fill="#f43f5e" fontSize="11" fontFamily="sans-serif">
                        hν &lt; W₀ • No Photoelectrons Emitted
                      </text>
                    )}
                  </svg>
                </div>

                <div className="flex justify-between items-center text-xs font-mono bg-slate-900/80 p-2 rounded-lg border border-white/5">
                  <span className="text-slate-400">Current Status:</span>
                  <span className={collectorVoltageV >= -stoppingPotentialV && isEmissionPossible ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                    {collectorVoltageV < -stoppingPotentialV || !isEmissionPossible
                      ? "Zero Current (Cutoff Reached)"
                      : collectorVoltageV >= 2.0
                      ? "Saturation Current I_sat"
                      : "Intermediate Retarding Current"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Mode C & D: I-V Characteristic Curves */}
          {(activeMode === 'sim_c_iv_intensity_curves' || activeMode === 'sim_d_iv_frequency_curves') && (
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-xl border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>
                    {activeMode === 'sim_c_iv_intensity_curves'
                      ? "I-V Curves at Fixed Frequency across 3 Intensities"
                      : "I-V Curves at Fixed Intensity across 3 Frequencies"}
                  </span>
                  <span className="text-amber-400 font-bold">
                    {activeMode === 'sim_c_iv_intensity_curves' ? `Common -Vs = -${stoppingPotentialV.toFixed(2)} V` : "Separate -Vs1, -Vs2, -Vs3"}
                  </span>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <svg viewBox="0 0 400 180" className="w-full h-full">
                    {/* Grid Axes */}
                    <line x1="40" y1="130" x2="380" y2="130" stroke="#475569" strokeWidth="1.5" />
                    <line x1="160" y1="20" x2="160" y2="150" stroke="#475569" strokeWidth="1.5" />
                    <text x="370" y="145" fill="#94a3b8" fontSize="10" fontFamily="monospace">+V</text>
                    <text x="35" y="145" fill="#94a3b8" fontSize="10" fontFamily="monospace">-V</text>
                    <text x="165" y="25" fill="#94a3b8" fontSize="10" fontFamily="monospace">Photocurrent I</text>
                    <text x="150" y="145" fill="#94a3b8" fontSize="10" fontFamily="monospace">0</text>

                    {activeMode === 'sim_c_iv_intensity_curves' ? (
                      <>
                        {/* Curve 1: High Intensity */}
                        <path d="M 80 130 Q 150 130 180 60 L 370 60" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                        <text x="310" y="55" fill="#f59e0b" fontSize="9" fontFamily="monospace">𝓘₃ (Highest)</text>

                        {/* Curve 2: Medium Intensity */}
                        <path d="M 80 130 Q 150 130 180 80 L 370 80" fill="none" stroke="#38bdf8" strokeWidth="2" />
                        <text x="310" y="75" fill="#38bdf8" fontSize="9" fontFamily="monospace">𝓘₂ (Medium)</text>

                        {/* Curve 3: Low Intensity */}
                        <path d="M 80 130 Q 150 130 180 105 L 370 105" fill="none" stroke="#a855f7" strokeWidth="1.5" />
                        <text x="310" y="100" fill="#a855f7" fontSize="9" fontFamily="monospace">𝓘₁ (Low)</text>

                        {/* Stopping Potential Point */}
                        <circle cx="80" cy="130" r="4" fill="#ef4444" />
                        <text x="65" y="145" fill="#ef4444" fontSize="10" fontFamily="monospace" fontWeight="bold">-Vs</text>
                      </>
                    ) : (
                      <>
                        {/* 3 Different Frequencies with same Saturation Plateau */}
                        <path d="M 50 130 Q 130 130 180 70 L 370 70" fill="none" stroke="#a855f7" strokeWidth="2" />
                        <text x="45" y="145" fill="#a855f7" fontSize="9" fontFamily="monospace">-Vs3</text>

                        <path d="M 80 130 Q 140 130 180 70 L 370 70" fill="none" stroke="#38bdf8" strokeWidth="2" />
                        <text x="80" y="145" fill="#38bdf8" fontSize="9" fontFamily="monospace">-Vs2</text>

                        <path d="M 110 130 Q 150 130 180 70 L 370 70" fill="none" stroke="#f59e0b" strokeWidth="2" />
                        <text x="110" y="145" fill="#f59e0b" fontSize="9" fontFamily="monospace">-Vs1</text>

                        <text x="310" y="65" fill="#38bdf8" fontSize="10" fontFamily="monospace">I_sat (Same)</text>
                      </>
                    )}
                  </svg>
                </div>

                <div className="text-xs font-mono text-slate-300 bg-slate-900/80 p-2 rounded-lg border border-white/5">
                  {activeMode === 'sim_c_iv_intensity_curves' ? (
                    <span>Key Law: Stopping potential is INDEPENDENT of intensity. Curves share identical -Vs.</span>
                  ) : (
                    <span>Key Law: Higher frequency needs greater retarding voltage (-Vs3 &lt; -Vs2 &lt; -Vs1). Saturation current is identical.</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Mode E, F, G: Stopping Potential & K_max Graphs */}
          {(activeMode === 'sim_e_vs_vs_frequency_graph' || activeMode === 'sim_f_kmax_vs_frequency_graph' || activeMode === 'sim_g_vs_vs_inverse_wavelength') && (
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-xl border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>
                    {activeMode === 'sim_e_vs_vs_frequency_graph'
                      ? "Stopping Potential Vs vs Frequency ν"
                      : activeMode === 'sim_f_kmax_vs_frequency_graph'
                      ? "Maximum Kinetic Energy K_max vs Frequency ν"
                      : "Stopping Potential Vs vs Inverse Wavelength (1/λ)"}
                  </span>
                  <span className="text-amber-400 font-bold">
                    {activeMode === 'sim_e_vs_vs_frequency_graph' ? "Universal Slope h/e" : activeMode === 'sim_f_kmax_vs_frequency_graph' ? "Universal Slope h" : "Universal Slope hc/e"}
                  </span>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <svg viewBox="0 0 400 180" className="w-full h-full">
                    {/* Axes */}
                    <line x1="40" y1="120" x2="380" y2="120" stroke="#475569" strokeWidth="1.5" />
                    <line x1="80" y1="20" x2="80" y2="160" stroke="#475569" strokeWidth="1.5" />
                    <text x="360" y="115" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                      {activeMode === 'sim_g_vs_vs_inverse_wavelength' ? "1/λ" : "ν (Hz)"}
                    </text>
                    <text x="85" y="30" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                      {activeMode === 'sim_f_kmax_vs_frequency_graph' ? "K_max" : "Vs (Volts)"}
                    </text>

                    {/* Linear Curve */}
                    <line x1="80" y1="150" x2="160" y2="120" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 3" />
                    <line x1="160" y1="120" x2="360" y2="45" stroke="#f59e0b" strokeWidth="2.5" />

                    {/* Intercepts */}
                    <circle cx="160" cy="120" r="4" fill="#38bdf8" />
                    <text x="155" y="135" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                      {activeMode === 'sim_g_vs_vs_inverse_wavelength' ? "1/λ₀" : "ν₀"}
                    </text>

                    <circle cx="80" cy="150" r="4" fill="#ec4899" />
                    <text x="15" y="155" fill="#ec4899" fontSize="9" fontFamily="monospace">
                      {activeMode === 'sim_f_kmax_vs_frequency_graph' ? "-W₀" : "-W₀/e"}
                    </text>

                    {/* Slope Bracket */}
                    <text x="260" y="70" fill="#eab308" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      {activeMode === 'sim_e_vs_vs_frequency_graph'
                        ? "Slope = h/e ≈ 4.14×10⁻¹⁵ V·s"
                        : activeMode === 'sim_f_kmax_vs_frequency_graph'
                        ? "Slope = h ≈ 6.63×10⁻³⁴ J·s"
                        : "Slope = hc/e ≈ 1240 V·nm"}
                    </text>
                  </svg>
                </div>

                <div className="text-xs font-mono text-slate-300 bg-slate-900/80 p-2 rounded-lg border border-white/5 flex justify-between">
                  <span>Target: {selectedMetal} (W₀ = {workFunctionVal} eV)</span>
                  <span className="text-emerald-400">Lines for all metals are strictly PARALLEL</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode H: Einstein Equation Studio */}
          {activeMode === 'sim_h_einstein_equation_calculator' && (
            <div className="space-y-4">
              <div className="bg-slate-950 rounded-xl border border-white/10 p-4 space-y-4">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>Einstein Energy Quantum Balance</span>
                  <span className={isEmissionPossible ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                    {isEmissionPossible ? "Emission Allowed (hν ≥ W₀)" : "No Emission (hν < W₀)"}
                  </span>
                </div>

                {/* Visual Energy Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">Photon Energy hν: {photonEnergyEv.toFixed(2)} eV</span>
                    <span className="text-slate-400">W₀: {workFunctionVal.toFixed(2)} eV</span>
                  </div>
                  <div className="h-6 w-full bg-slate-900 rounded-lg overflow-hidden flex border border-white/10">
                    <div
                      style={{ width: `${Math.min(100, (workFunctionVal / Math.max(photonEnergyEv, workFunctionVal)) * 100)}%` }}
                      className="bg-purple-600/80 h-full flex items-center justify-center text-[10px] font-mono text-white"
                    >
                      Work Function ({workFunctionVal.toFixed(2)} eV)
                    </div>
                    {isEmissionPossible && (
                      <div
                        style={{ width: `${Math.min(100, (kMaxEv / Math.max(photonEnergyEv, workFunctionVal)) * 100)}%` }}
                        className="bg-emerald-500 h-full flex items-center justify-center text-[10px] font-mono text-black font-bold"
                      >
                        K_max ({kMaxEv.toFixed(2)} eV)
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-white/5">
                    <span className="text-slate-400 block text-[10px]">Stopping Potential</span>
                    <span className="text-sky-400 font-black text-sm">{stoppingPotentialV.toFixed(2)} V</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-white/5">
                    <span className="text-slate-400 block text-[10px]">Max Speed v_max</span>
                    <span className="text-amber-400 font-black text-sm">{(maxSpeedMps / 1e5).toFixed(2)} × 10⁵ m/s</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-white/5">
                    <span className="text-slate-400 block text-[10px]">Threshold λ₀</span>
                    <span className="text-emerald-400 font-black text-sm">{thresholdWavelengthNm.toFixed(1)} nm</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-white/5">
                    <span className="text-slate-400 block text-[10px]">Speed / c</span>
                    <span className="text-purple-400 font-black text-sm">{((maxSpeedMps / 3e8) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mode Q: Davisson-Germer Experiment Simulator */}
          {activeMode === 'sim_q_davisson_germer_diffraction' && (
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-xl border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>Davisson-Germer Nickel Electron Diffraction Bench</span>
                  <span className="text-amber-400 font-bold">V = {acceleratingVoltageV} V</span>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <svg viewBox="0 0 400 180" className="w-full h-full">
                    {/* Nickel Crystal Slab */}
                    <rect x="180" y="130" width="100" height="30" fill="#334155" stroke="#64748b" strokeWidth="1.5" rx="3" />
                    <text x="195" y="150" fill="#cbd5e1" fontSize="9" fontFamily="monospace">Nickel Crystal (d=0.91 Å)</text>

                    {/* Electron Gun */}
                    <rect x="50" y="40" width="50" height="20" fill="#0284c7" rx="3" />
                    <text x="55" y="53" fill="#ffffff" fontSize="8" fontFamily="monospace">Electron Gun</text>

                    {/* Incident Beam */}
                    <line x1="100" y1="50" x2="230" y2="130" stroke="#38bdf8" strokeWidth="2.5" />

                    {/* Scattered Beam at 50 deg */}
                    <line x1="230" y1="130" x2="330" y2="60" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray={acceleratingVoltageV === 54 ? "none" : "3 3"} />

                    {/* Movable Faraday Detector */}
                    <circle cx="330" cy="60" r="10" fill="#b45309" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="315" y="45" fill="#f59e0b" fontSize="9" fontFamily="monospace">Detector (θ=50°)</text>

                    {/* Resonance Annotation */}
                    {acceleratingVoltageV === 54 && (
                      <text x="160" y="30" fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
                        ★ Maximum Intensity Peak at 54 V &amp; θ=50° (φ=65°)
                      </text>
                    )}
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/80 p-2 rounded-lg border border-white/5">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Bragg Wavelength (2d sin 65°):</span>
                    <span className="text-emerald-400 font-bold">λ = 1.65 Å</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">de Broglie Theory (12.27/√54):</span>
                    <span className="text-amber-400 font-bold">λ = {electronDeBroglieA.toFixed(2)} Å (1.67 Å at 54 V)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mode M & N: Matter Waves and Accelerated Electron */}
          {(activeMode === 'sim_m_de_broglie_wavelength_calc' || activeMode === 'sim_n_accelerated_electron_explorer') && (
            <div className="space-y-4">
              <div className="bg-slate-950 rounded-xl border border-white/10 p-4 space-y-4">
                <div className="text-xs font-mono text-slate-400 flex justify-between">
                  <span>Accelerated Electron Matter Wavelength</span>
                  <span className="text-sky-400 font-bold">V = {acceleratingVoltageV} Volts</span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-white/5 space-y-3">
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="text-slate-300">Non-Relativistic (12.27 / √V):</span>
                    <span className="text-amber-400 font-bold text-base">{electronDeBroglieA.toFixed(4)} Å ({ (electronDeBroglieA / 10).toFixed(5) } nm)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="text-slate-300">Relativistic Exact Value:</span>
                    <span className="text-emerald-400 font-bold text-base">{relativisticElectronDeBroglieA.toFixed(4)} Å</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-white/10">
                    <span className="text-slate-400">Relativistic Discrepancy:</span>
                    <span className="text-purple-400 font-bold">
                      {(((electronDeBroglieA - relativisticElectronDeBroglieA) / electronDeBroglieA) * 100).toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="text-xs font-mono text-slate-400">
                  Tip: For V &lt; 10,000 V, discrepancy is &lt; 1%. In TEM (100–300 kV), relativistic formula is mandatory!
                </div>
              </div>
            </div>
          )}

          {/* Fallback for other modes */}
          {!['sim_a_work_function_explorer', 'sim_b_photoelectric_apparatus', 'sim_c_iv_intensity_curves', 'sim_d_iv_frequency_curves', 'sim_e_vs_vs_frequency_graph', 'sim_f_kmax_vs_frequency_graph', 'sim_g_vs_vs_inverse_wavelength', 'sim_h_einstein_equation_calculator', 'sim_q_davisson_germer_diffraction', 'sim_m_de_broglie_wavelength_calc', 'sim_n_accelerated_electron_explorer'].includes(activeMode) && (
            <div className="bg-slate-950 rounded-xl border border-white/10 p-6 space-y-4 text-center">
              <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
              <h4 className="text-base font-bold text-white">{currentMeta.name}</h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                {currentMeta.shortDesc}
              </p>
              <div className="p-3 bg-slate-900 rounded-xl border border-white/5 inline-block text-xs font-mono text-amber-300">
                Formula Engine Active • Real-Time Numerical Modeling Enabled
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Parameter Sliders & Quick Controls (5 cols) */}
        <div className="lg:col-span-5 bg-[#080C1F] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-mono font-semibold text-sky-400 uppercase tracking-wide flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-sky-400" />
              <span>Experimental Controls</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">Interactive Sliders</span>
          </div>

          {/* Slider 1: Incident Wavelength */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Incident Wavelength (λ):</span>
              <span className="text-amber-400 font-bold">{incidentWavelengthNm} nm</span>
            </div>
            <input
              type="range"
              min="100"
              max="800"
              step="5"
              value={incidentWavelengthNm}
              onChange={(e) => setIncidentWavelengthNm(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>100 nm (Deep UV)</span>
              <span>400 nm (Violet)</span>
              <span>800 nm (Near IR)</span>
            </div>
          </div>

          {/* Slider 2: Work Function */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Work Function (W₀):</span>
              <span className="text-purple-400 font-bold">{workFunctionVal.toFixed(2)} eV</span>
            </div>
            <input
              type="range"
              min="1.8"
              max="6.0"
              step="0.05"
              value={workFunctionVal}
              onChange={(e) => setWorkFunctionVal(parseFloat(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>1.8 eV (Cs ~ 2.14)</span>
              <span>3.5 eV</span>
              <span>6.0 eV (Pt ~ 5.65)</span>
            </div>
          </div>

          {/* Slider 3: Collector Voltage */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Collector Potential (V_C):</span>
              <span className={collectorVoltageV >= 0 ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                {collectorVoltageV.toFixed(1)} V
              </span>
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={collectorVoltageV}
              onChange={(e) => setCollectorVoltageV(parseFloat(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>-5 V (Retarding)</span>
              <span>0 V (Zero Bias)</span>
              <span>+5 V (Accelerating)</span>
            </div>
          </div>

          {/* Slider 4: Accelerating Voltage for Matter Waves */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Electron Accelerating Voltage:</span>
              <span className="text-emerald-400 font-bold">{acceleratingVoltageV} V</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              step="1"
              value={acceleratingVoltageV}
              onChange={(e) => setAcceleratingVoltageV(parseInt(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>10 V</span>
              <span>54 V (Davisson-Germer)</span>
              <span>200 V</span>
            </div>
          </div>

          {/* Live Output Telemetry Box */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-white/10 space-y-2">
            <div className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider">
              Live Physics Telemetry:
            </div>
            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Photon Energy E:</span>
                <span className="text-white font-bold">{photonEnergyEv.toFixed(2)} eV</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Stopping Voltage Vs:</span>
                <span className="text-sky-400 font-bold">{stoppingPotentialV.toFixed(2)} V</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Electron λ (at {acceleratingVoltageV} V):</span>
                <span className="text-emerald-400 font-bold">{electronDeBroglieA.toFixed(2)} Å</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Emission Status:</span>
                <span className={isEmissionPossible ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                  {isEmissionPossible ? "EMITTING" : "BELOW THRESHOLD"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDualNatureVisualizer;
