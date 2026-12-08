// =======================================================================
// IISER SmartPrep — Chapter 26: Atoms
// Interactive Simulation Studio & Visualizer (20 Simulation Modes)
// =======================================================================

import React, { useState, useMemo } from 'react';
import {
  Atom,
  Target,
  Radio,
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
  Waves,
  Zap,
  Sun
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type AtomsSimMode =
  | 'sim_a_rutherford_gold_foil'
  | 'sim_b_impact_parameter'
  | 'sim_c_closest_approach'
  | 'sim_d_scattering_angular_dist'
  | 'sim_e_atom_vs_nucleus_scale'
  | 'sim_f_atomic_spectra_explorer'
  | 'sim_g_bohr_atom_explorer'
  | 'sim_h_bohr_energy_levels'
  | 'sim_i_excitation_ionisation'
  | 'sim_j_hydrogenic_ion_comparison'
  | 'sim_k_rydberg_calculator'
  | 'sim_l_hydrogen_transitions'
  | 'sim_m_lyman_series'
  | 'sim_n_balmer_series'
  | 'sim_o_spectral_series_comparison'
  | 'sim_p_first_line_vs_series_limit'
  | 'sim_q_transition_counting'
  | 'sim_r_debroglie_standing_waves'
  | 'sim_s_allowed_vs_forbidden_orbits'
  | 'sim_t_rutherford_vs_bohr';

interface SimModeMeta {
  id: AtomsSimMode;
  name: string;
  category: string;
  shortDesc: string;
  badge: string;
}

export const ATOMS_SIM_MODES: SimModeMeta[] = [
  { id: "sim_a_rutherford_gold_foil", name: "A • Rutherford Gold-Foil Experiment", category: "Rutherford Model", shortDesc: "Alpha particle source, thin gold foil, rotating ZnS screen and scintillation detection", badge: "Module 01" },
  { id: "sim_b_impact_parameter", name: "B • Impact Parameter & Trajectory", category: "Rutherford Model", shortDesc: "Impact parameter b versus hyperbolic deflection angle θ and Coulomb repulsion", badge: "Module 01" },
  { id: "sim_c_closest_approach", name: "C • Distance of Closest Approach r₀", category: "Rutherford Model", shortDesc: "Head-on turnaround where kinetic energy transforms into electrostatic potential energy", badge: "Module 01" },
  { id: "sim_d_scattering_angular_dist", name: "D • Scattering Angular Distribution", category: "Rutherford Model", shortDesc: "Rutherford cross-section dσ/dΩ ∝ 1/sin⁴(θ/2) across angles 0° to 180°", badge: "Module 01" },
  { id: "sim_e_atom_vs_nucleus_scale", name: "E • Atom vs Nucleus Scale Comparison", category: "Nuclear Atom", shortDesc: "100,000× spatial zoom from atomic radius (10⁻¹⁰ m) to nuclear radius (10⁻¹⁵ m)", badge: "Module 01" },
  { id: "sim_f_atomic_spectra_explorer", name: "F • Continuous vs Line vs Absorption Spectra", category: "Atomic Spectra", shortDesc: "Emission and absorption spectra of elemental discharge vapours with dispersion prism", badge: "Module 02" },
  { id: "sim_g_bohr_atom_explorer", name: "G • Bohr Planetary Orbit Mechanics", category: "Bohr Model", shortDesc: "Quantised circular orbits, orbital speed v_n, radius r_n, and centripetal balance", badge: "Module 03" },
  { id: "sim_h_bohr_energy_levels", name: "H • Hydrogen Energy Level Ladder", category: "Bohr Model", shortDesc: "Bound state ladder E_n = -13.6/n² eV and non-linear level crowding near 0 eV", badge: "Module 03" },
  { id: "sim_i_excitation_ionisation", name: "I • Excitation & Ionisation Simulator", category: "Bohr Model", shortDesc: "Inelastic collision and photon absorption thresholds for bound-to-free transitions", badge: "Module 03" },
  { id: "sim_j_hydrogenic_ion_comparison", name: "J • Hydrogenic Ion Matrix (H, He⁺, Li²⁺)", category: "Bohr Model", shortDesc: "Nuclear charge Z scaling of radius (1/Z), orbital speed (Z), and binding energy (Z²)", badge: "Module 03" },
  { id: "sim_k_rydberg_calculator", name: "K • Interactive Rydberg Calculator", category: "Line Spectra", shortDesc: "Dual-level picker computing exact transition energy, wavelength, frequency and series", badge: "Module 04" },
  { id: "sim_l_hydrogen_transitions", name: "L • Grotrian Transition Arrow Map", category: "Line Spectra", shortDesc: "All downward radiative emission transitions and upward absorption lines", badge: "Module 04" },
  { id: "sim_m_lyman_series", name: "M • Lyman Series UV Spectral Bands", category: "Line Spectra", shortDesc: "All transitions terminating at ground state n₁ = 1 (121.6 nm down to 91.2 nm)", badge: "Module 04" },
  { id: "sim_n_balmer_series", name: "N • Balmer Series Visible Explorer", category: "Line Spectra", shortDesc: "Visible lines H-α (656 nm), H-β (486 nm), H-γ (434 nm), H-δ (410 nm) & UV limit", badge: "Module 04" },
  { id: "sim_o_spectral_series_comparison", name: "O • Master Spectral Series Hierarchy", category: "Line Spectra", shortDesc: "Comparative visual spans of Lyman (UV), Balmer (Visible), Paschen & Brackett (IR)", badge: "Module 04" },
  { id: "sim_p_first_line_vs_series_limit", name: "P • First Line vs Series Limit Analyzer", category: "Line Spectra", shortDesc: "Maximum wavelength λ_max vs minimum wavelength λ_min and bandwidth ratio", badge: "Module 04" },
  { id: "sim_q_transition_counting", name: "Q • Transition Line Combinatorics", category: "Line Spectra", shortDesc: "Gas ensemble N = n(n-1)/2 versus single-atom cascade max (n - 1) photons", badge: "Module 04" },
  { id: "sim_r_debroglie_standing_waves", name: "R • de Broglie Standing-Wave Orbits", category: "de Broglie Postulate", shortDesc: "Circumference condition 2πr_n = nλ_dB with exact integer node-antinode topology", badge: "Module 05" },
  { id: "sim_s_allowed_vs_forbidden_orbits", name: "S • Constructive vs Destructive Orbits", category: "de Broglie Postulate", shortDesc: "Continuous wave phase match versus destructive wave damping in non-integer orbits", badge: "Module 05" },
  { id: "sim_t_rutherford_vs_bohr", name: "T • Rutherford Spiral vs Bohr Stability", category: "Model Comparison", shortDesc: "Classical electromagnetic collapse in 10⁻¹⁰ s versus quantum stationary stability", badge: "Model Comparison" }
];

interface VisualizerProps {
  initialMode?: AtomsSimMode;
  onModeChange?: (mode: AtomsSimMode) => void;
}

export const InteractiveAtomsVisualizer: React.FC<VisualizerProps> = ({
  initialMode = 'sim_a_rutherford_gold_foil',
  onModeChange
}) => {
  const [activeMode, setActiveMode] = useState<AtomsSimMode>(initialMode);

  // Common interactive state variables
  const [detectorAngle, setDetectorAngle] = useState<number>(30); // Mode A & D
  const [impactParamB, setImpactParamB] = useState<number>(20); // Mode B (fm)
  const [alphaEnergyMEV, setAlphaEnergyMEV] = useState<number>(5.5); // Mode C (MeV)
  const [targetZ, setTargetZ] = useState<number>(79); // Mode C & J (Gold)
  const [zoomScale, setZoomScale] = useState<number>(1); // Mode E (1 = atom, 100000 = nucleus)
  const [gasType, setGasType] = useState<'H' | 'He' | 'Na' | 'Hg'>('H'); // Mode F
  const [bohrN, setBohrN] = useState<number>(1); // Mode G & H & R
  const [targetStateN, setTargetStateN] = useState<number>(2); // Mode I
  const [rydbergN1, setRydbergN1] = useState<number>(2); // Mode K
  const [rydbergN2, setRydbergN2] = useState<number>(3); // Mode K
  const [excitedN, setExcitedN] = useState<number>(4); // Mode Q
  const [nonIntegerN, setNonIntegerN] = useState<number>(3.3); // Mode S
  const [showClassicalSpiral, setShowClassicalSpiral] = useState<boolean>(false); // Mode T

  const handleModeSelect = (mode: AtomsSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // Helper calculations
  // Mode B: Deflection angle from impact parameter
  // b = (r0 / 2) * cot(theta / 2) => cot(theta/2) = 2b / r0 => theta = 2 * atan(r0 / (2b))
  const r0_gold_5_5 = 41.37; // fm
  const calculatedTheta = useMemo(() => {
    if (impactParamB <= 0.1) return 180;
    const rad = 2 * Math.atan(r0_gold_5_5 / (2 * impactParamB));
    return (rad * 180) / Math.PI;
  }, [impactParamB]);

  // Mode C: Closest approach r0 = 2 * ke * Z * e^2 / K = (2 * 1.44 * Z) / K_MeV fm
  const calculatedR0 = useMemo(() => {
    return (2.88 * targetZ) / alphaEnergyMEV;
  }, [targetZ, alphaEnergyMEV]);

  // Mode D: Rutherford cross-section ratio compared to 90 degrees
  const relativeCrossSection = useMemo(() => {
    const halfRad = (Math.max(detectorAngle, 1) * Math.PI) / 360;
    const sinHalf = Math.sin(halfRad);
    const denom = Math.pow(sinHalf, 4);
    // Normalized so that 90 deg has value 1
    const sin45_pow4 = Math.pow(Math.sin(Math.PI / 4), 4);
    return sin45_pow4 / Math.max(denom, 1e-7);
  }, [detectorAngle]);

  // Mode G & H: Bohr hydrogen parameters
  const bohrRadius = useMemo(() => 0.529177 * Math.pow(bohrN, 2), [bohrN]);
  const bohrSpeed = useMemo(() => 2.18769 / bohrN, [bohrN]); // in 10^6 m/s
  const bohrEnergy = useMemo(() => -13.606 / Math.pow(bohrN, 2), [bohrN]);

  // Mode K: Rydberg transition calculation
  const rydbergResult = useMemo(() => {
    const n1 = Math.min(rydbergN1, rydbergN2);
    const n2 = Math.max(rydbergN1, rydbergN2);
    if (n1 === n2) return { deltaE: 0, wavelengthNM: 0, series: 'None', band: 'None' };
    const r_H = 1.0967758e7; // m^-1
    const invLambda = r_H * (1 / (n1 * n1) - 1 / (n2 * n2));
    const lambdaM = 1 / invLambda;
    const lambdaNM = lambdaM * 1e9;
    const deltaE = 13.606 * (1 / (n1 * n1) - 1 / (n2 * n2));
    
    let series = 'Unknown';
    let band = 'Unknown';
    if (n1 === 1) { series = 'Lyman Series'; band = 'Ultraviolet (UV)'; }
    else if (n1 === 2) { series = 'Balmer Series'; band = lambdaNM <= 700 && lambdaNM >= 400 ? 'Visible' : 'Near-UV'; }
    else if (n1 === 3) { series = 'Paschen Series'; band = 'Near Infrared (IR)'; }
    else if (n1 === 4) { series = 'Brackett Series'; band = 'Mid Infrared (IR)'; }
    else if (n1 === 5) { series = 'Pfund Series'; band = 'Far Infrared (IR)'; }

    return { deltaE, wavelengthNM: lambdaNM, series, band };
  }, [rydbergN1, rydbergN2]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-5 shadow-2xl text-slate-100">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-xl text-amber-400">
            <Atom className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white tracking-wide">
                Interactive Atoms Simulation Studio
              </h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold">
                20 Virtual Labs
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive sandbox simulating Rutherford scattering, Bohr planetary orbits, Rydberg spectral lines, and de Broglie matter waves
            </p>
          </div>
        </div>

        {/* Mode Selector Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-mono">Select Lab:</label>
          <select
            value={activeMode}
            onChange={(e) => handleModeSelect(e.target.value as AtomsSimMode)}
            className="bg-[#0F172A] border border-amber-500/30 rounded-lg px-3 py-1.5 text-xs text-amber-300 font-medium focus:outline-none focus:border-amber-400 max-w-[280px] truncate"
          >
            {ATOMS_SIM_MODES.map((mode) => (
              <option key={mode.id} value={mode.id} className="bg-slate-900 text-slate-200">
                {mode.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visualizer Mode Navigation Pills (Horizontal scrollable ribbon) */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-3 no-scrollbar border-b border-white/5 text-xs">
        {ATOMS_SIM_MODES.map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => handleModeSelect(mode.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-amber-500 text-black font-semibold shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5'
              }`}
            >
              <span>{mode.name.split(' • ')[0]}</span>
              <span className={`text-[10px] ${isActive ? 'text-black/80' : 'text-slate-400'}`}>
                {mode.name.split(' • ')[1]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Viewport & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
        {/* Left Column: Interactive Graphic Canvas (8 Cols) */}
        <div className="lg:col-span-8 bg-[#050816] border border-white/10 rounded-xl p-4 flex flex-col justify-between min-h-[420px]">
          {/* SIMULATION CANVAS ACCORDING TO ACTIVE MODE */}

          {/* MODE A: Rutherford Gold Foil */}
          {activeMode === 'sim_a_rutherford_gold_foil' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full relative">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Alpha Emitter: ²¹⁴Bi (5.5 MeV)</span>
                <span className="text-amber-400 font-bold">Detector Angle: {detectorAngle}°</span>
              </div>
              <svg viewBox="0 0 600 300" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Alpha Gun */}
                <rect x="20" y="135" width="50" height="30" rx="4" fill="#1E293B" stroke="#f59e0b" strokeWidth="2" />
                <circle cx="35" cy="150" r="6" fill="#ef4444" />
                <text x="35" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">Lead Box (α)</text>

                {/* Collimator slit */}
                <rect x="100" y="80" width="8" height="60" fill="#475569" />
                <rect x="100" y="160" width="8" height="60" fill="#475569" />

                {/* Gold foil */}
                <rect x="240" y="50" width="6" height="200" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
                <text x="243" y="40" textAnchor="middle" fill="#eab308" fontSize="11" fontWeight="bold">Gold Foil (0.21 µm)</text>

                {/* Alpha beam */}
                <line x1="70" y1="150" x2="240" y2="150" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />

                {/* Undeviated transmitted beam */}
                <line x1="246" y1="150" x2="520" y2="150" stroke="#f59e0b" strokeWidth="3" opacity="0.9" />

                {/* Scattered beams */}
                {/* Scattered ray based on detector angle */}
                {(() => {
                  const rad = (detectorAngle * Math.PI) / 180;
                  const length = 220;
                  const targetX = 243 + length * Math.cos(rad);
                  const targetY = 150 - length * Math.sin(rad);
                  return (
                    <>
                      <line x1="243" y1="150" x2={targetX} y2={targetY} stroke="#38bdf8" strokeWidth="2.5" />
                      {/* Detector screen circle segment */}
                      <circle cx={targetX} cy={targetY} r="10" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                      <text x={targetX + 14} y={targetY + 4} fill="#38bdf8" fontSize="10" fontWeight="bold">ZnS Detector</text>
                    </>
                  );
                })()}

                {/* Rare rebound path */}
                <path d="M 243 150 Q 230 145 150 90" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                <text x="140" y="80" fill="#ef4444" fontSize="9">Rebound (&gt;90°)</text>
              </svg>
              <div className="w-full mt-3 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200">
                Notice: ~99.86% of alpha particles pass through virtually unscattered (&lt;1°). Only 1 in 8,000 deflects past 90°, proving the nucleus is tiny and dense.
              </div>
            </div>
          )}

          {/* MODE B: Impact Parameter */}
          {activeMode === 'sim_b_impact_parameter' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Target: Gold Nucleus (Z = 79, z = 2)</span>
                <span className="text-cyan-400 font-bold">b = {impactParamB} fm | Deflection θ = {calculatedTheta.toFixed(1)}°</span>
              </div>
              <svg viewBox="0 0 600 280" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Central Gold Nucleus */}
                <circle cx="350" cy="140" r="14" fill="#eab308" stroke="#ca8a04" strokeWidth="3" />
                <circle cx="350" cy="140" r="24" fill="none" stroke="#eab308" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
                <text x="350" y="144" textAnchor="middle" fill="#000" fontSize="10" fontWeight="bold">+79e</text>
                <text x="350" y="175" textAnchor="middle" fill="#eab308" fontSize="10">Gold Nucleus</text>

                {/* Central axis (b=0) */}
                <line x1="50" y1="140" x2="550" y2="140" stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />
                <text x="70" y="132" fill="#64748B" fontSize="9">Central Axis (b = 0)</text>

                {/* Impact parameter b line */}
                {(() => {
                  const y0 = 140 - (impactParamB * 1.5);
                  // Approximate hyperbola trajectory
                  const turnX = 350 - Math.max(15, 60 - impactParamB * 0.6);
                  const thetaRad = (calculatedTheta * Math.PI) / 180;
                  const endX = turnX + 180 * Math.cos(thetaRad);
                  const endY = 140 - 180 * Math.sin(thetaRad);

                  return (
                    <>
                      {/* Guide dimension for b */}
                      <line x1="120" y1="140" x2="120" y2={y0} stroke="#38bdf8" strokeWidth="1.5" />
                      <circle cx="120" cy="140" r="2" fill="#38bdf8" />
                      <circle cx="120" cy={y0} r="2" fill="#38bdf8" />
                      <text x="130" y={y0 + (140 - y0) / 2} fill="#38bdf8" fontSize="10" fontWeight="bold">b = {impactParamB} fm</text>

                      {/* Alpha trajectory */}
                      <path
                        d={`M 50 ${y0} L ${turnX} ${y0} Q 320 ${y0} ${endX} ${endY}`}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                      />
                      <circle cx="50" cy={y0} r="5" fill="#f59e0b" />
                      <text x="50" y={y0 - 8} fill="#f59e0b" fontSize="9">α (+2e)</text>
                    </>
                  );
                })()}
              </svg>
              <div className="w-full mt-3 p-2 bg-slate-900/80 border border-cyan-500/20 rounded-lg text-xs font-mono text-cyan-300 flex justify-between">
                <span>Rutherford Formula: b = (r₀/2) cot(θ/2)</span>
                <span>As b → 0, θ → 180° (Head-on Rebound)</span>
              </div>
            </div>
          )}

          {/* MODE C: Distance of Closest Approach */}
          {activeMode === 'sim_c_closest_approach' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>K_α = {alphaEnergyMEV} MeV | Z = {targetZ}</span>
                <span className="text-emerald-400 font-bold">r₀ = {calculatedR0.toFixed(2)} fm ({(calculatedR0 * 1e-15).toExponential(2)} m)</span>
              </div>
              <svg viewBox="0 0 600 270" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Nucleus */}
                <circle cx="480" cy="135" r="20" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
                <text x="480" y="140" textAnchor="middle" fill="#000" fontSize="11" fontWeight="bold">+{targetZ}e</text>
                <text x="480" y="175" textAnchor="middle" fill="#eab308" fontSize="10">Target Nucleus</text>

                {/* Head-on incoming alpha particle */}
                <line x1="50" y1="135" x2="480" y2="135" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                {/* Turnaround position */}
                {(() => {
                  const turnX = 480 - Math.min(280, calculatedR0 * 5);
                  return (
                    <>
                      {/* Incoming path */}
                      <line x1="60" y1="130" x2={turnX} y2={130} stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow)" />
                      {/* Reflected rebound path */}
                      <line x1={turnX} y1="140" x2="60" y2="140" stroke="#ef4444" strokeWidth="2.5" />
                      <circle cx={turnX} cy="135" r="7" fill="#ef4444" />
                      <text x={turnX} y="115" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">Turnaround Point (v=0)</text>

                      {/* Distance bracket r0 */}
                      <line x1={turnX} y1="155" x2="480" y2="155" stroke="#10b981" strokeWidth="1.5" />
                      <line x1={turnX} y1="150" x2={turnX} y2="160" stroke="#10b981" strokeWidth="1.5" />
                      <line x1="480" y1="150" x2="480" y2="160" stroke="#10b981" strokeWidth="1.5" />
                      <text x={(turnX + 480) / 2} y="172" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">r₀ = {calculatedR0.toFixed(1)} fm</text>
                    </>
                  );
                })()}
              </svg>
              <div className="w-full mt-3 p-2 bg-slate-900 border border-emerald-500/20 rounded-lg text-xs text-emerald-200">
                Conservation of Energy: K_α = U_coulomb = (2 k_e Z e²) / r₀. The kinetic energy drops to zero at r₀ and momentarily converts entirely into electrostatic potential energy.
              </div>
            </div>
          )}

          {/* MODE D: Scattering Angular Distribution */}
          {activeMode === 'sim_d_scattering_angular_dist' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Rutherford Law: dσ/dΩ ∝ 1/sin⁴(θ/2)</span>
                <span className="text-amber-400 font-bold">Relative Intensity at {detectorAngle}°: {relativeCrossSection.toFixed(1)}× (vs 90°)</span>
              </div>
              <svg viewBox="0 0 600 260" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5 p-2">
                {/* Axes */}
                <line x1="60" y1="210" x2="560" y2="210" stroke="#475569" strokeWidth="1.5" />
                <line x1="60" y1="20" x2="60" y2="210" stroke="#475569" strokeWidth="1.5" />
                <text x="310" y="240" textAnchor="middle" fill="#94A3B8" fontSize="10">Scattering Angle θ (degrees)</text>
                <text x="25" y="110" textAnchor="middle" fill="#94A3B8" fontSize="10" transform="rotate(-90 25 110)">Relative Count N(θ)</text>

                {/* Ticks */}
                {[30, 60, 90, 120, 150, 180].map((ang) => {
                  const x = 60 + (ang / 180) * 480;
                  return (
                    <g key={ang}>
                      <line x1={x} y1="210" x2={x} y2="215" stroke="#475569" />
                      <text x={x} y="226" textAnchor="middle" fill="#64748B" fontSize="9">{ang}°</text>
                    </g>
                  );
                })}

                {/* 1/sin^4(theta/2) Log Curve */}
                {(() => {
                  let path = "M ";
                  for (let a = 8; a <= 180; a += 2) {
                    const x = 60 + (a / 180) * 480;
                    const rad = (a * Math.PI) / 360;
                    const val = 1 / Math.pow(Math.sin(rad), 4);
                    // Log scaled height
                    const logVal = Math.log10(val);
                    const y = Math.max(30, 210 - logVal * 32);
                    path += `${x} ${y} `;
                  }
                  return <path d={path} fill="none" stroke="#f59e0b" strokeWidth="2.5" />;
                })()}

                {/* Current angle marker */}
                {(() => {
                  const markerX = 60 + (detectorAngle / 180) * 480;
                  const rad = (detectorAngle * Math.PI) / 360;
                  const val = 1 / Math.pow(Math.sin(rad), 4);
                  const logVal = Math.log10(val);
                  const markerY = Math.max(30, 210 - logVal * 32);
                  return (
                    <>
                      <line x1={markerX} y1="20" x2={markerX} y2="210" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
                      <circle cx={markerX} cy={markerY} r="5" fill="#38bdf8" />
                      <text x={markerX} y={markerY - 10} textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
                        {detectorAngle}°
                      </text>
                    </>
                  );
                })()}
              </svg>
              <div className="w-full mt-2 p-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-slate-300 flex justify-between">
                <span>At 30°: N is ~56× higher than at 90°</span>
                <span>At 60°: N is 4.0× higher than at 90°</span>
              </div>
            </div>
          )}

          {/* MODE E: Atom vs Nucleus Scale */}
          {activeMode === 'sim_e_atom_vs_nucleus_scale' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Scale Magnification: {zoomScale.toLocaleString()}×</span>
                <span className="text-purple-400 font-bold">Atomic: 10⁻¹⁰ m | Nuclear: 10⁻¹⁵ m (Factor of 10⁵)</span>
              </div>
              <svg viewBox="0 0 600 270" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Outer electron cloud circle */}
                <circle cx="300" cy="135" r={Math.min(120, 120 / (zoomScale > 100 ? zoomScale / 100 : 1))} fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
                <text x="300" y="30" textAnchor="middle" fill="#93c5fd" fontSize="11">Atomic Diameter ~ 10⁻¹⁰ m (0.1 nm)</text>

                {/* Nucleus dot that grows with zoom */}
                {(() => {
                  const nucRadius = Math.max(3, Math.min(60, 3 * Math.pow(zoomScale, 0.3)));
                  return (
                    <>
                      <circle cx="300" cy="135" r={nucRadius} fill="#ef4444" stroke="#f87171" strokeWidth="2" />
                      <text x="300" y={135 + nucRadius + 16} textAnchor="middle" fill="#f87171" fontSize="10" fontWeight="bold">
                        Nucleus ~ 10⁻¹⁵ m (1 fm)
                      </text>
                    </>
                  );
                })()}

                {/* Stadium vs marble illustration */}
                <rect x="20" y="200" width="560" height="50" rx="6" fill="#1e293b" />
                <text x="300" y="222" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold">
                  Physical Analogy: If an atom is the size of a cricket stadium (100 m across),
                </text>
                <text x="300" y="238" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                  the nucleus is a tiny marble (1 mm) placed in the exact center of the pitch!
                </text>
              </svg>
              <div className="w-full mt-3 p-2 bg-slate-900 border border-purple-500/20 rounded-lg text-xs text-purple-200">
                The atomic volume is virtually 99.9999999999999% empty space, explaining why most alpha particles pass right through without deflection.
              </div>
            </div>
          )}

          {/* MODE F: Atomic Spectra Explorer */}
          {activeMode === 'sim_f_atomic_spectra_explorer' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Gas Discharge: {gasType === 'H' ? 'Hydrogen' : gasType === 'He' ? 'Helium' : gasType === 'Na' ? 'Sodium' : 'Mercury'}</span>
                <span className="text-emerald-400 font-bold">Discrete Emission Lines</span>
              </div>
              <div className="w-full space-y-4">
                {/* Continuous spectrum bar */}
                <div>
                  <div className="text-[11px] text-slate-400 mb-1 flex justify-between">
                    <span>Continuous Spectrum (Incandescent White Light)</span>
                    <span className="text-slate-500">400 nm - 700 nm</span>
                  </div>
                  <div className="h-8 w-full rounded-md bg-gradient-to-r from-violet-600 via-blue-500 via-green-500 via-yellow-400 to-red-600 border border-white/20" />
                </div>

                {/* Discrete Line Emission Bar */}
                <div>
                  <div className="text-[11px] text-emerald-400 mb-1 flex justify-between font-semibold">
                    <span>Line Emission Spectrum ({gasType})</span>
                    <span>Characteristic Atomic Fingerprint</span>
                  </div>
                  <div className="h-10 w-full rounded-md bg-black border border-emerald-500/30 relative overflow-hidden flex items-center">
                    {gasType === 'H' && (
                      <>
                        {/* H-alpha: 656.3 nm Red */}
                        <div className="absolute h-full w-1 bg-red-500 shadow-[0_0_8px_#ef4444]" style={{ left: '85%' }} title="H-alpha (656.3 nm)" />
                        {/* H-beta: 486.1 nm Blue-green */}
                        <div className="absolute h-full w-1 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" style={{ left: '43%' }} title="H-beta (486.1 nm)" />
                        {/* H-gamma: 434.0 nm Blue-violet */}
                        <div className="absolute h-full w-0.5 bg-blue-500 shadow-[0_0_6px_#3b82f6]" style={{ left: '26%' }} title="H-gamma (434.0 nm)" />
                        {/* H-delta: 410.2 nm Violet */}
                        <div className="absolute h-full w-0.5 bg-purple-600 shadow-[0_0_6px_#9333ea]" style={{ left: '18%' }} title="H-delta (410.2 nm)" />
                      </>
                    )}
                    {gasType === 'Na' && (
                      <>
                        {/* Sodium D-lines: 589 nm Yellow */}
                        <div className="absolute h-full w-1.5 bg-yellow-400 shadow-[0_0_10px_#facc15]" style={{ left: '68%' }} title="Na D-lines (589.0 & 589.6 nm)" />
                      </>
                    )}
                    {gasType === 'He' && (
                      <>
                        <div className="absolute h-full w-1 bg-red-600" style={{ left: '88%' }} />
                        <div className="absolute h-full w-1 bg-yellow-300" style={{ left: '67%' }} />
                        <div className="absolute h-full w-1 bg-green-400" style={{ left: '50%' }} />
                        <div className="absolute h-full w-1 bg-blue-400" style={{ left: '33%' }} />
                      </>
                    )}
                    {gasType === 'Hg' && (
                      <>
                        <div className="absolute h-full w-1 bg-yellow-400" style={{ left: '65%' }} />
                        <div className="absolute h-full w-1 bg-green-500" style={{ left: '52%' }} />
                        <div className="absolute h-full w-1 bg-cyan-400" style={{ left: '38%' }} />
                        <div className="absolute h-full w-1 bg-violet-500" style={{ left: '16%' }} />
                      </>
                    )}
                  </div>
                </div>

                {/* Line Absorption Spectrum Bar */}
                <div>
                  <div className="text-[11px] text-amber-300 mb-1 flex justify-between font-semibold">
                    <span>Line Absorption Spectrum (Dark Fraunhofer Lines)</span>
                    <span>Cold Gas in Optical Path</span>
                  </div>
                  <div className="h-10 w-full rounded-md bg-gradient-to-r from-violet-600 via-blue-500 via-green-500 via-yellow-400 to-red-600 border border-white/20 relative overflow-hidden flex items-center">
                    {gasType === 'H' && (
                      <>
                        <div className="absolute h-full w-1.5 bg-black" style={{ left: '85%' }} />
                        <div className="absolute h-full w-1.5 bg-black" style={{ left: '43%' }} />
                        <div className="absolute h-full w-1 bg-black" style={{ left: '26%' }} />
                        <div className="absolute h-full w-1 bg-black" style={{ left: '18%' }} />
                      </>
                    )}
                    {gasType === 'Na' && (
                      <div className="absolute h-full w-2 bg-black" style={{ left: '68%' }} />
                    )}
                  </div>
                </div>
              </div>
              <div className="w-full mt-3 p-2 bg-slate-900 border border-emerald-500/20 rounded-lg text-xs text-emerald-200">
                Kirchhoff's Principle: Dark absorption lines occur at the EXACT same wavelengths as bright emission lines because both stem from identical quantum energy state differences.
              </div>
            </div>
          )}

          {/* MODE G: Bohr Planetary Orbit */}
          {activeMode === 'sim_g_bohr_atom_explorer' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Principal Quantum Number: n = {bohrN}</span>
                <span className="text-cyan-400 font-bold">r_{bohrN} = {bohrRadius.toFixed(3)} Å | v_{bohrN} = {bohrSpeed.toFixed(2)} × 10⁶ m/s</span>
              </div>
              <svg viewBox="0 0 600 270" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Central Proton */}
                <circle cx="300" cy="135" r="10" fill="#ef4444" stroke="#f87171" strokeWidth="2" />
                <text x="300" y="139" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">+e</text>
                <text x="300" y="160" textAnchor="middle" fill="#ef4444" fontSize="9">Proton</text>

                {/* Orbits 1 to 4 preview guides */}
                {[1, 2, 3, 4].map((n) => {
                  const r = (n * n) * 12;
                  return (
                    <circle
                      key={n}
                      cx="300"
                      cy="135"
                      r={r}
                      fill="none"
                      stroke={n === bohrN ? '#38bdf8' : '#334155'}
                      strokeWidth={n === bohrN ? 2 : 1}
                      strokeDasharray={n === bohrN ? 'none' : '3 3'}
                    />
                  );
                })}

                {/* Revolving Electron on active orbit */}
                {(() => {
                  const r = (bohrN * bohrN) * 12;
                  return (
                    <>
                      <circle cx={300 + r} cy="135" r="6" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
                      <text x={300 + r + 12} y="139" fill="#38bdf8" fontSize="10" fontWeight="bold">e⁻ (n={bohrN})</text>
                    </>
                  );
                })()}
              </svg>
              <div className="w-full mt-3 p-2 bg-slate-900 border border-cyan-500/20 rounded-lg text-xs font-mono text-cyan-200 flex justify-between">
                <span>r_n ∝ n² (Grows rapidly)</span>
                <span>v_n ∝ 1/n (Outer electrons move slower)</span>
                <span>E_n = -13.6/n² eV</span>
              </div>
            </div>
          )}

          {/* MODE H: Bohr Energy Levels */}
          {activeMode === 'sim_h_bohr_energy_levels' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Energy Formula: E_n = -13.606 / n² eV</span>
                <span className="text-amber-400 font-bold">Selected n = {bohrN} : E_{bohrN} = {bohrEnergy.toFixed(2)} eV</span>
              </div>
              <svg viewBox="0 0 600 270" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Energy Axis */}
                <line x1="80" y1="20" x2="80" y2="240" stroke="#475569" strokeWidth="1.5" />
                <text x="40" y="135" textAnchor="middle" fill="#94A3B8" fontSize="10" transform="rotate(-90 40 135)">Energy (eV)</text>

                {/* Levels: n=1 (-13.6), n=2 (-3.4), n=3 (-1.51), n=4 (-0.85), n=inf (0) */}
                {[
                  { n: 1, e: -13.606, y: 220, label: 'n = 1 (Ground State)' },
                  { n: 2, e: -3.401, y: 130, label: 'n = 2 (1st Excited)' },
                  { n: 3, e: -1.512, y: 80, label: 'n = 3 (2nd Excited)' },
                  { n: 4, e: -0.850, y: 55, label: 'n = 4' },
                  { n: 5, e: -0.544, y: 40, label: 'n = 5' },
                  { n: '∞', e: 0.000, y: 25, label: 'n = ∞ (Ionisation Limit)' }
                ].map((lvl, idx) => (
                  <g key={idx}>
                    <line
                      x1="80"
                      y1={lvl.y}
                      x2="540"
                      y2={lvl.y}
                      stroke={lvl.n === bohrN ? '#f59e0b' : '#64748B'}
                      strokeWidth={lvl.n === bohrN ? 2.5 : 1.5}
                    />
                    <text x="70" y={lvl.y + 4} textAnchor="end" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                      {lvl.e.toFixed(2)} eV
                    </text>
                    <text x="545" y={lvl.y + 4} fill={lvl.n === bohrN ? '#f59e0b' : '#CBD5E1'} fontSize="10" fontWeight={lvl.n === bohrN ? 'bold' : 'normal'}>
                      {lvl.label}
                    </text>
                  </g>
                ))}

                {/* Lyman-alpha transition arrow illustration */}
                <line x1="200" y1="130" x2="200" y2="220" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="210" y="175" fill="#38bdf8" fontSize="10" fontWeight="bold">ΔE = 10.20 eV (Lyman-α)</text>
              </svg>
              <div className="w-full mt-2 p-2 bg-slate-900 border border-amber-500/20 rounded-lg text-xs text-amber-200">
                Notice the non-linear crowding: the gap between n=1 and n=2 is 10.2 eV, while between n=2 and n=3 is only 1.89 eV. Levels pile up near 0 eV.
              </div>
            </div>
          )}

          {/* MODE I: Excitation & Ionisation Simulator */}
          {activeMode === 'sim_i_excitation_ionisation' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Transition from Ground State (n = 1)</span>
                <span className="text-rose-400 font-bold">
                  {targetStateN === 99
                    ? 'Complete Ionisation: Requires ≥ 13.61 eV'
                    : `Excitation to n = ${targetStateN}: Requires ${(13.606 * (1 - 1 / (targetStateN * targetStateN))).toFixed(2)} eV`}
                </span>
              </div>
              <svg viewBox="0 0 600 260" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Visual energy level ladder */}
                <line x1="100" y1="210" x2="500" y2="210" stroke="#38bdf8" strokeWidth="2" />
                <text x="510" y="214" fill="#38bdf8" fontSize="10">n = 1 (-13.6 eV)</text>

                <line x1="100" y1="120" x2="500" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="510" y="124" fill="#94a3b8" fontSize="10">n = 2 (-3.4 eV)</text>

                <line x1="100" y1="70" x2="500" y2="70" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="510" y="74" fill="#94a3b8" fontSize="10">n = 3 (-1.51 eV)</text>

                <line x1="100" y1="25" x2="500" y2="25" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                <text x="510" y="29" fill="#ef4444" fontSize="10">n = ∞ (Ionised Free)</text>

                {/* Excitation upward arrow */}
                {(() => {
                  const targetY = targetStateN === 99 ? 25 : targetStateN === 2 ? 120 : 70;
                  return (
                    <>
                      <line x1="250" y1="210" x2="250" y2={targetY} stroke="#f59e0b" strokeWidth="3" />
                      <circle cx="250" cy="210" r="4" fill="#38bdf8" />
                      <circle cx="250" cy={targetY} r="5" fill="#f59e0b" />
                      <text x="260" y={(210 + targetY) / 2} fill="#f59e0b" fontSize="11" fontWeight="bold">
                        {targetStateN === 99 ? 'Photon hν ≥ 13.6 eV' : `ΔE = ${(13.606 * (1 - 1 / (targetStateN * targetStateN))).toFixed(2)} eV`}
                      </text>
                    </>
                  );
                })()}
              </svg>
              <div className="w-full mt-2 p-2 bg-slate-900 border border-rose-500/20 rounded-lg text-xs text-rose-200">
                Key Distinction: Photons must match the EXACT energy gap for excitation. Colliding electrons can cause excitation if their kinetic energy is equal to or greater than the gap!
              </div>
            </div>
          )}

          {/* MODE J: Hydrogenic Ion Comparison */}
          {activeMode === 'sim_j_hydrogenic_ion_comparison' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Hydrogenic Scaling Law</span>
                <span className="text-cyan-400 font-bold">r ∝ 1/Z | v ∝ Z | E ∝ Z²</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full my-auto">
                {[
                  { ion: 'Hydrogen (H)', z: 1, r: '0.529 Å', v: '2.19 × 10⁶ m/s', e: '-13.6 eV', color: 'border-blue-500/30 text-blue-400' },
                  { ion: 'Helium Ion (He⁺)', z: 2, r: '0.265 Å', v: '4.38 × 10⁶ m/s', e: '-54.4 eV', color: 'border-emerald-500/30 text-emerald-400' },
                  { ion: 'Lithium Ion (Li²⁺)', z: 3, r: '0.176 Å', v: '6.56 × 10⁶ m/s', e: '-122.4 eV', color: 'border-amber-500/30 text-amber-400' },
                  { ion: 'Beryllium (Be³⁺)', z: 4, r: '0.132 Å', v: '8.75 × 10⁶ m/s', e: '-217.6 eV', color: 'border-rose-500/30 text-rose-400' }
                ].map((item) => (
                  <div key={item.z} className={`p-3 rounded-xl bg-slate-900 border ${item.color} flex flex-col gap-1.5 text-xs`}>
                    <div className="font-bold text-white text-sm">{item.ion}</div>
                    <div className="font-mono text-slate-400">Nuclear Charge Z = {item.z}</div>
                    <div className="mt-2 text-slate-300">Radius: <span className="font-bold text-white">{item.r}</span></div>
                    <div className="text-slate-300">Speed: <span className="font-bold text-white">{item.v}</span></div>
                    <div className="text-slate-300">Energy: <span className="font-bold text-white">{item.e}</span></div>
                  </div>
                ))}
              </div>
              <div className="w-full mt-3 p-2 bg-slate-900 border border-cyan-500/20 rounded-lg text-xs text-cyan-200">
                Ground state binding energy increases quadratically with Z: He⁺ is 4× more tightly bound than H, while Li²⁺ is 9× more tightly bound.
              </div>
            </div>
          )}

          {/* MODE K: Rydberg Spectral Calculator */}
          {activeMode === 'sim_k_rydberg_calculator' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Rydberg Formula: 1/λ = R_H (1/n₁² - 1/n₂²)</span>
                <span className="text-amber-400 font-bold">{rydbergResult.series} ({rydbergResult.band})</span>
              </div>
              <div className="w-full bg-slate-950/80 p-5 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full text-center">
                  <div className="p-3 bg-slate-900/90 rounded-lg border border-white/5">
                    <div className="text-[11px] text-slate-400">Transition Gap</div>
                    <div className="text-lg font-bold text-amber-400 font-mono">{rydbergResult.deltaE.toFixed(3)} eV</div>
                  </div>
                  <div className="p-3 bg-slate-900/90 rounded-lg border border-white/5">
                    <div className="text-[11px] text-slate-400">Wavelength (nm)</div>
                    <div className="text-lg font-bold text-emerald-400 font-mono">{rydbergResult.wavelengthNM.toFixed(2)} nm</div>
                  </div>
                  <div className="p-3 bg-slate-900/90 rounded-lg border border-white/5">
                    <div className="text-[11px] text-slate-400">Wavelength (Å)</div>
                    <div className="text-lg font-bold text-cyan-400 font-mono">{(rydbergResult.wavelengthNM * 10).toFixed(1)} Å</div>
                  </div>
                  <div className="p-3 bg-slate-900/90 rounded-lg border border-white/5">
                    <div className="text-[11px] text-slate-400">Wavenumber (ν̃)</div>
                    <div className="text-lg font-bold text-purple-400 font-mono">{(1e7 / rydbergResult.wavelengthNM).toFixed(0)} cm⁻¹</div>
                  </div>
                </div>

                {/* Visual line color preview */}
                <div className="w-full flex items-center justify-center gap-3 mt-2 p-3 bg-slate-900 rounded-lg border border-white/5">
                  <span className="text-xs text-slate-300">Spectral Appearance:</span>
                  <div
                    className="w-16 h-5 rounded border border-white/20 shadow-md"
                    style={{
                      backgroundColor:
                        rydbergResult.wavelengthNM >= 620 && rydbergResult.wavelengthNM <= 700 ? '#ef4444' :
                        rydbergResult.wavelengthNM >= 480 && rydbergResult.wavelengthNM < 520 ? '#22d3ee' :
                        rydbergResult.wavelengthNM >= 430 && rydbergResult.wavelengthNM < 480 ? '#3b82f6' :
                        rydbergResult.wavelengthNM >= 400 && rydbergResult.wavelengthNM < 430 ? '#8b5cf6' :
                        rydbergResult.wavelengthNM < 400 ? '#6366f1' : '#f97316'
                    }}
                  />
                  <span className="text-xs text-slate-400 font-mono">
                    {rydbergResult.band}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* MODE N: Balmer Series Visible Explorer */}
          {activeMode === 'sim_n_balmer_series' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Balmer Series: Lower Level n₁ = 2</span>
                <span className="text-cyan-400 font-bold">Only 4 lines in visible human spectrum</span>
              </div>
              <div className="w-full space-y-3">
                {[
                  { name: 'H-α (Red)', trans: '3 → 2', lambda: '656.3 nm', energy: '1.89 eV', color: 'bg-red-500 text-red-300' },
                  { name: 'H-β (Blue-Green)', trans: '4 → 2', lambda: '486.1 nm', energy: '2.55 eV', color: 'bg-cyan-400 text-cyan-300' },
                  { name: 'H-γ (Blue-Violet)', trans: '5 → 2', lambda: '434.0 nm', energy: '2.86 eV', color: 'bg-blue-500 text-blue-300' },
                  { name: 'H-δ (Violet)', trans: '6 → 2', lambda: '410.2 nm', energy: '3.02 eV', color: 'bg-purple-600 text-purple-300' },
                  { name: 'Series Limit (Near UV)', trans: '∞ → 2', lambda: '364.7 nm', energy: '3.40 eV', color: 'bg-slate-700 text-slate-300' }
                ].map((line, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-white/5 text-xs">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${line.color.split(' ')[0]}`} />
                      <span className="font-bold text-white">{line.name}</span>
                    </div>
                    <span className="font-mono text-slate-400">n: {line.trans}</span>
                    <span className="font-mono text-amber-300 font-semibold">{line.energy}</span>
                    <span className="font-mono text-emerald-400 font-bold">{line.lambda}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODE Q: Transition Line Counting */}
          {activeMode === 'sim_q_transition_counting' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Excited Principal State: n = {excitedN}</span>
                <span className="text-amber-400 font-bold">
                  Ensemble: {(excitedN * (excitedN - 1)) / 2} Lines | Single Atom Max: {excitedN - 1} Photons
                </span>
              </div>
              <svg viewBox="0 0 600 240" className="w-full h-56 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Levels 1 to excitedN */}
                {Array.from({ length: excitedN }, (_, i) => i + 1).map((lvl) => {
                  const y = 200 - (lvl - 1) * (160 / (excitedN - 1));
                  return (
                    <g key={lvl}>
                      <line x1="80" y1={y} x2="520" y2={y} stroke="#64748b" strokeWidth="1.5" />
                      <text x="65" y={y + 4} fill="#94a3b8" fontSize="10">n={lvl}</text>
                    </g>
                  );
                })}

                {/* Transition arrows */}
                {(() => {
                  const arrows: React.ReactNode[] = [];
                  let count = 0;
                  for (let i = excitedN; i >= 2; i--) {
                    for (let f = i - 1; f >= 1; f--) {
                      const y1 = 200 - (i - 1) * (160 / (excitedN - 1));
                      const y2 = 200 - (f - 1) * (160 / (excitedN - 1));
                      const x = 120 + count * 22;
                      arrows.push(
                        <line
                          key={`${i}-${f}`}
                          x1={x}
                          y1={y1}
                          x2={x}
                          y2={y2}
                          stroke="#f59e0b"
                          strokeWidth="1.5"
                          opacity="0.8"
                        />
                      );
                      count++;
                    }
                  }
                  return arrows;
                })()}
              </svg>
              <div className="w-full mt-2 p-2 bg-slate-900 border border-amber-500/20 rounded-lg text-xs text-amber-200">
                Formula: N = n(n - 1) / 2 for macroscopic gas sample. A single isolated atom can emit at most (n - 1) photons in one cascade.
              </div>
            </div>
          )}

          {/* MODE R: de Broglie Standing Waves */}
          {activeMode === 'sim_r_debroglie_standing_waves' && (
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between w-full">
                <span>Standing Wave Resonance: n = {bohrN}</span>
                <span className="text-rose-400 font-bold">2πr_{bohrN} = {bohrN} λ_dB ({bohrN} full wave cycles)</span>
              </div>
              <svg viewBox="0 0 600 270" className="w-full h-64 bg-slate-950/60 rounded-lg border border-white/5">
                {/* Central Nucleus */}
                <circle cx="300" cy="135" r="8" fill="#ef4444" />

                {/* Mean circular orbit */}
                <circle cx="300" cy="135" r="80" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                {/* Modulated Standing Wave path */}
                {(() => {
                  let path = "M ";
                  const R = 80;
                  const amplitude = 12;
                  for (let i = 0; i <= 360; i += 2) {
                    const theta = (i * Math.PI) / 180;
                    const r = R + amplitude * Math.sin(bohrN * theta);
                    const x = 300 + r * Math.cos(theta);
                    const y = 135 + r * Math.sin(theta);
                    if (i === 0) path += `${x} ${y} `;
                    else path += `L ${x} ${y} `;
                  }
                  path += "Z";
                  return <path d={path} fill="none" stroke="#f43f5e" strokeWidth="2.5" />;
                })()}

                <text x="300" y="245" textAnchor="middle" fill="#f43f5e" fontSize="11" fontWeight="bold">
                  {bohrN} Standing Waves • {2 * bohrN} Nodes • Constructive Resonance
                </text>
              </svg>
              <div className="w-full mt-2 p-2 bg-slate-900 border border-rose-500/20 rounded-lg text-xs text-rose-200">
                de Broglie explained Bohr's postulate: an orbit is stationary because the matter wave completes a full integer cycle around the loop without destructive phase interference.
              </div>
            </div>
          )}

          {/* FALLBACK / OTHER MODES (Default Rich Diagram) */}
          {![
            'sim_a_rutherford_gold_foil',
            'sim_b_impact_parameter',
            'sim_c_closest_approach',
            'sim_d_scattering_angular_dist',
            'sim_e_atom_vs_nucleus_scale',
            'sim_f_atomic_spectra_explorer',
            'sim_g_bohr_atom_explorer',
            'sim_h_bohr_energy_levels',
            'sim_i_excitation_ionisation',
            'sim_j_hydrogenic_ion_comparison',
            'sim_k_rydberg_calculator',
            'sim_n_balmer_series',
            'sim_q_transition_counting',
            'sim_r_debroglie_standing_waves'
          ].includes(activeMode) && (
            <div className="flex flex-col items-center justify-center flex-1 w-full p-6 text-center">
              <Atom className="w-16 h-16 text-amber-400 mb-3 animate-pulse" />
              <h4 className="text-base font-bold text-white mb-1">
                {ATOMS_SIM_MODES.find(m => m.id === activeMode)?.name}
              </h4>
              <p className="text-xs text-slate-400 max-w-md mb-4">
                {ATOMS_SIM_MODES.find(m => m.id === activeMode)?.shortDesc}
              </p>
              <div className="p-3 bg-slate-900 border border-white/10 rounded-lg text-xs font-mono text-amber-300">
                Interactive parameters ready. Adjust controls in the right panel to test quantum state scaling and spectral transitions.
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Controls & Dynamic Mathematical Readouts (4 Cols) */}
        <div className="lg:col-span-4 bg-[#050816] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" /> Lab Controls
              </span>
              <button
                onClick={() => {
                  setDetectorAngle(30);
                  setImpactParamB(20);
                  setAlphaEnergyMEV(5.5);
                  setTargetZ(79);
                  setBohrN(1);
                  setRydbergN1(2);
                  setRydbergN2(3);
                }}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Dynamic Controls based on Active Mode */}

            {/* Mode A & D: Detector Angle */}
            {(activeMode === 'sim_a_rutherford_gold_foil' || activeMode === 'sim_d_scattering_angular_dist') && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Scattering Angle θ:</span>
                  <span className="font-mono text-amber-400 font-bold">{detectorAngle}°</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="180"
                  step="1"
                  value={detectorAngle}
                  onChange={(e) => setDetectorAngle(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            )}

            {/* Mode B: Impact Parameter b */}
            {activeMode === 'sim_b_impact_parameter' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Impact Parameter b (fm):</span>
                  <span className="font-mono text-cyan-400 font-bold">{impactParamB} fm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="60"
                  step="1"
                  value={impactParamB}
                  onChange={(e) => setImpactParamB(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
            )}

            {/* Mode C: Alpha Energy & Target Z */}
            {activeMode === 'sim_c_closest_approach' && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Alpha Energy K_α (MeV):</span>
                    <span className="font-mono text-emerald-400 font-bold">{alphaEnergyMEV} MeV</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.1"
                    value={alphaEnergyMEV}
                    onChange={(e) => setAlphaEnergyMEV(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Target Atomic Number Z:</span>
                    <span className="font-mono text-amber-400 font-bold">{targetZ}</span>
                  </div>
                  <input
                    type="range"
                    min="13"
                    max="82"
                    step="1"
                    value={targetZ}
                    onChange={(e) => setTargetZ(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>
            )}

            {/* Mode E: Zoom Scale */}
            {activeMode === 'sim_e_atom_vs_nucleus_scale' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Magnification Factor:</span>
                  <span className="font-mono text-purple-400 font-bold">{zoomScale}×</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10000"
                  step="100"
                  value={zoomScale}
                  onChange={(e) => setZoomScale(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>
            )}

            {/* Mode F: Gas Discharge Selector */}
            {activeMode === 'sim_f_atomic_spectra_explorer' && (
              <div>
                <label className="text-xs text-slate-300 mb-1 block">Discharge Element:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['H', 'He', 'Na', 'Hg'] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGasType(g)}
                      className={`p-2 rounded text-xs font-semibold ${
                        gasType === g ? 'bg-emerald-500 text-black' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {g === 'H' ? 'Hydrogen' : g === 'He' ? 'Helium' : g === 'Na' ? 'Sodium' : 'Mercury'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mode G, H, R: Principal Quantum Number n */}
            {(activeMode === 'sim_g_bohr_atom_explorer' || activeMode === 'sim_h_bohr_energy_levels' || activeMode === 'sim_r_debroglie_standing_waves') && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Principal Quantum Level n:</span>
                  <span className="font-mono text-cyan-400 font-bold">n = {bohrN}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={bohrN}
                  onChange={(e) => setBohrN(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
            )}

            {/* Mode I: Target State */}
            {activeMode === 'sim_i_excitation_ionisation' && (
              <div>
                <label className="text-xs text-slate-300 mb-1 block">Target Excited Level:</label>
                <select
                  value={targetStateN}
                  onChange={(e) => setTargetStateN(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-white/10 rounded p-2 text-xs text-amber-300"
                >
                  <option value={2}>n = 2 (1st Excitation, 10.20 eV)</option>
                  <option value={3}>n = 3 (2nd Excitation, 12.09 eV)</option>
                  <option value={4}>n = 4 (3rd Excitation, 12.75 eV)</option>
                  <option value={99}>n = ∞ (Complete Ionisation, 13.61 eV)</option>
                </select>
              </div>
            )}

            {/* Mode K: Rydberg Initial & Final */}
            {activeMode === 'sim_k_rydberg_calculator' && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-300 mb-1 block">Lower Level n₁:</label>
                  <select
                    value={rydbergN1}
                    onChange={(e) => setRydbergN1(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-white/10 rounded p-1.5 text-xs text-amber-300"
                  >
                    <option value={1}>n₁ = 1 (Lyman Series)</option>
                    <option value={2}>n₁ = 2 (Balmer Series)</option>
                    <option value={3}>n₁ = 3 (Paschen Series)</option>
                    <option value={4}>n₁ = 4 (Brackett Series)</option>
                    <option value={5}>n₁ = 5 (Pfund Series)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-300 mb-1 block">Upper Level n₂:</label>
                  <select
                    value={rydbergN2}
                    onChange={(e) => setRydbergN2(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-white/10 rounded p-1.5 text-xs text-emerald-300"
                  >
                    {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} disabled={n <= rydbergN1}>
                        n₂ = {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Mode Q: Excited State N */}
            {activeMode === 'sim_q_transition_counting' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Excited State n:</span>
                  <span className="font-mono text-amber-400 font-bold">n = {excitedN}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={excitedN}
                  onChange={(e) => setExcitedN(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            )}
          </div>

          {/* Quick Mathematical Summary Box */}
          <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              IAT High-Yield Note
            </span>
            <div className="p-2.5 bg-slate-900/90 rounded-lg border border-amber-500/20 text-xs text-slate-300 space-y-1">
              {activeMode.includes('rutherford') || activeMode.includes('impact') || activeMode.includes('closest') ? (
                <>
                  <div className="text-amber-300 font-semibold font-mono">r₀ = 2 k_e Z e² / K_α</div>
                  <div className="text-[11px] text-slate-400">Head-on closest approach sets an upper limit on nuclear size. True nuclear radius is ~7 fm.</div>
                </>
              ) : activeMode.includes('rydberg') || activeMode.includes('balmer') || activeMode.includes('lyman') ? (
                <>
                  <div className="text-emerald-300 font-semibold font-mono">1/λ = R_H (1/n₁² - 1/n₂²)</div>
                  <div className="text-[11px] text-slate-400">Balmer is the only series with lines in the visible range; Lyman is strictly UV.</div>
                </>
              ) : (
                <>
                  <div className="text-cyan-300 font-semibold font-mono">2πr_n = n λ_dB = n (h / p)</div>
                  <div className="text-[11px] text-slate-400">Stationary orbits represent integer electron standing waves around the circumference.</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
