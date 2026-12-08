// =======================================================================
// IISER SmartPrep — Chapter 27: Nuclei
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
  Flame,
  Scale,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type NucleiSimMode =
  | 'sim_a_nuclear_composition_explorer'
  | 'sim_b_isotopes_isobars_isotones'
  | 'sim_c_atomic_mass_unit_scale'
  | 'sim_d_nuclear_radius_calculator'
  | 'sim_e_nuclear_size_scaling'
  | 'sim_f_nuclear_density_invariance'
  | 'sim_g_mass_defect_calculator'
  | 'sim_h_binding_energy_curve'
  | 'sim_i_nuclear_force_potential'
  | 'sim_j_decay_modes_transformation'
  | 'sim_k_radioactive_decay_curve'
  | 'sim_l_half_life_ladder'
  | 'sim_m_activity_calculator'
  | 'sim_n_mean_lifetime_comparator'
  | 'sim_o_decay_modes_matrix'
  | 'sim_p_q_value_reaction_calculator'
  | 'sim_q_fission_energy_explorer'
  | 'sim_r_fusion_energy_explorer'
  | 'sim_s_fission_vs_fusion_curve'
  | 'sim_t_master_nuclear_formula_lab';

interface SimModeMeta {
  id: NucleiSimMode;
  name: string;
  category: string;
  shortDesc: string;
  badge: string;
}

export const NUCLEI_SIM_MODES: SimModeMeta[] = [
  { id: "sim_a_nuclear_composition_explorer", name: "A • Nuclear Composition Explorer", category: "Composition", shortDesc: "Atomic number Z, mass number A, neutron count N, nuclear charge +Ze and electron cloud balance", badge: "Module 01" },
  { id: "sim_b_isotopes_isobars_isotones", name: "B • Isotopes, Isobars & Isotones", category: "Nuclear Species", shortDesc: "Side-by-side atomic comparator of nuclidic species with identical Z, identical A, or identical N", badge: "Module 01" },
  { id: "sim_c_atomic_mass_unit_scale", name: "C • Unified Atomic Mass Unit Scale", category: "Mass Standards", shortDesc: "1 u = 1/12 m(¹²C) = 1.66054×10⁻²⁷ kg = 931.494 MeV/c² with fundamental nucleon masses", badge: "Module 01" },
  { id: "sim_d_nuclear_radius_calculator", name: "D • Nuclear Radius Calculator", category: "Nuclear Size", shortDesc: "Radius R = r₀ A¹/³ with r₀ = 1.2 fm, diameter, cross-section, volume and geometric scaling", badge: "Module 02" },
  { id: "sim_e_nuclear_size_scaling", name: "E • Nuclear Size Comparative Scaling", category: "Nuclear Size", shortDesc: "Geometric volume and radius comparison between two arbitrary nuclei (e.g., ¹H vs ²⁰⁸Pb)", badge: "Module 02" },
  { id: "sim_f_nuclear_density_invariance", name: "F • Nuclear Density Invariance Explorer", category: "Nuclear Density", shortDesc: "Proof that nuclear matter density ρ ≈ 2.3×10¹⁷ kg/m³ is universally constant across all nuclei", badge: "Module 02" },
  { id: "sim_g_mass_defect_calculator", name: "G • Mass Defect & Binding Energy", category: "Binding Energy", shortDesc: "Exact mass defect Δm = Z m_H + N m_n - M_atom and total binding energy E_b = Δm c²", badge: "Module 03" },
  { id: "sim_h_binding_energy_curve", name: "H • Binding Energy per Nucleon Curve", category: "Binding Energy", shortDesc: "Interactive B/A vs A curve highlighting light fusion plateau, ⁵⁶Fe peak (8.75 MeV), and heavy fission slope", badge: "Module 03" },
  { id: "sim_i_nuclear_force_potential", name: "I • Nuclear Force Potential Well", category: "Nuclear Force", shortDesc: "Repulsive core (r < 0.5 fm), deep attractive well (-100 MeV at 0.8 fm), and short-range cutoff (> 3 fm)", badge: "Module 04" },
  { id: "sim_j_decay_modes_transformation", name: "J • Alpha, Beta & Gamma Transformation", category: "Radioactivity", shortDesc: "Daughter nucleus transmutation, emitted particles, ΔA, ΔZ, recoil kinematics and neutrino emission", badge: "Module 05" },
  { id: "sim_k_radioactive_decay_curve", name: "K • Exponential Radioactive Decay Law", category: "Radioactivity", shortDesc: "Continuous decay curve N(t) = N₀ e^(-λt) with interactive time scrubbing and surviving fraction", badge: "Module 05" },
  { id: "sim_l_half_life_ladder", name: "L • Multi-Step Half-Life Ladder", category: "Radioactivity", shortDesc: "Discrete geometric progression 50% → 25% → 12.5% → 6.25% → 3.125% over n half-lives", badge: "Module 05" },
  { id: "sim_m_activity_calculator", name: "M • Activity & Decays per Second", category: "Radioactivity", shortDesc: "Disintegration rate A = λN, Becquerel to Curie conversion, sample mass and Avogadro scaling", badge: "Module 05" },
  { id: "sim_n_mean_lifetime_comparator", name: "N • Mean Lifetime vs Half-Life", category: "Radioactivity", shortDesc: "Comparative analysis of τ = 1/λ = 1.443 T₁/₂ where fraction falls to 1/e ≈ 36.8%", badge: "Module 05" },
  { id: "sim_o_decay_modes_matrix", name: "O • Decay Modes Comparative Matrix", category: "Radioactivity", shortDesc: "Alpha, Beta-minus, Beta-plus, Electron Capture, and Gamma rays compared side-by-side", badge: "Module 05" },
  { id: "sim_p_q_value_reaction_calculator", name: "P • Nuclear Reaction Q-Value Calculator", category: "Reactions", shortDesc: "Exoergic (Q > 0) vs Endoergic (Q < 0) energy balance and threshold kinetic energy E_th", badge: "Module 06" },
  { id: "sim_q_fission_energy_explorer", name: "Q • ²³⁵U Fission Energy Explorer", category: "Nuclear Fission", shortDesc: "200 MeV per fission event, mass yield in Joules and kWh, and coal equivalent benchmarking", badge: "Module 06" },
  { id: "sim_r_fusion_energy_explorer", name: "R • D-T Fusion Energy Explorer", category: "Nuclear Fusion", shortDesc: "17.6 MeV per D-T event, 3.52 MeV/nucleon yield, Coulomb barrier and kinetic energy partition", badge: "Module 06" },
  { id: "sim_s_fission_vs_fusion_curve", name: "S • Fission vs Fusion on the B/A Curve", category: "Energy Comparison", shortDesc: "Comparative energetics: why fusion yields 4× more energy per unit mass than fission", badge: "Module 06" },
  { id: "sim_t_master_nuclear_formula_lab", name: "T • Master Nuclear Physics Formula Lab", category: "Master Lab", shortDesc: "Integrated calculation studio bridging nuclear size, binding energy, decay and reaction energetics", badge: "Master Lab" }
];

interface VisualizerProps {
  initialMode?: NucleiSimMode;
  onModeChange?: (mode: NucleiSimMode) => void;
}

export const InteractiveNucleiVisualizer: React.FC<VisualizerProps> = ({
  initialMode = 'sim_a_nuclear_composition_explorer',
  onModeChange
}) => {
  const [activeMode, setActiveMode] = useState<NucleiSimMode>(initialMode);

  // Mode A & B & D & F States
  const [selectedZ, setSelectedZ] = useState<number>(6); // Carbon
  const [selectedA, setSelectedA] = useState<number>(12);
  const [elementSymbol, setElementSymbol] = useState<string>('C');

  // Mode D & E States
  const [sliderA, setSliderA] = useState<number>(27); // Aluminum
  const [compareA1, setCompareA1] = useState<number>(1); // H
  const [compareA2, setCompareA2] = useState<number>(208); // Pb

  // Mode G States (Mass Defect)
  const [massDefectNuclide, setMassDefectNuclide] = useState<'4He' | '12C' | '16O' | '56Fe' | '238U'>('4He');

  // Mode H States (Binding Energy Curve)
  const [hoveredA, setHoveredA] = useState<number>(56);

  // Mode I States (Nuclear Force Potential)
  const [forceRadius, setForceRadius] = useState<number>(0.8); // fm

  // Mode J States (Decay Modes)
  const [activeDecayMode, setActiveDecayMode] = useState<'alpha' | 'beta_minus' | 'beta_plus' | 'gamma'>('alpha');

  // Mode K & L States (Decay Laws)
  const [halfLifeVal, setHalfLifeVal] = useState<number>(10); // arbitrary time units or hours
  const [elapsedTime, setElapsedTime] = useState<number>(10);
  const [initialAtoms, setInitialAtoms] = useState<number>(1000);
  const [ladderSteps, setLadderSteps] = useState<number>(3);

  // Mode M States (Activity)
  const [isotopePreset, setIsotopePreset] = useState<'226Ra' | '60Co' | '131I' | '14C' | '238U'>('226Ra');
  const [sampleMassGrams, setSampleMassGrams] = useState<number>(1.0);

  // Mode P States (Q-Value)
  const [reactionPreset, setReactionPreset] = useState<'DT_fusion' | 'alpha_Al' | 'fission_U235'>('DT_fusion');

  // Mode Q States (Fission)
  const [fissionMassGrams, setFissionMassGrams] = useState<number>(1000); // 1 kg

  // Mode R States (Fusion)
  const [fusionMassGrams, setFusionMassGrams] = useState<number>(1000); // 1 kg

  const handleModeSelect = (mode: NucleiSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // Helper Calculations
  // Mode D: Radius
  const r0 = 1.2; // fm
  const calculatedRadius = useMemo(() => {
    return r0 * Math.pow(sliderA, 1 / 3);
  }, [sliderA]);

  const calculatedVolume = useMemo(() => {
    // V = (4/3) * pi * R^3 = (4/3) * pi * r0^3 * A in fm^3
    return (4 / 3) * Math.PI * Math.pow(calculatedRadius, 3);
  }, [calculatedRadius]);

  // Mode G Nuclidic data
  const nuclideData = {
    '4He': { Z: 2, N: 2, A: 4, Matom: 4.002603, name: 'Helium-4' },
    '12C': { Z: 6, N: 6, A: 12, Matom: 12.000000, name: 'Carbon-12' },
    '16O': { Z: 8, N: 8, A: 16, Matom: 15.994915, name: 'Oxygen-16' },
    '56Fe': { Z: 26, N: 30, A: 56, Matom: 55.934937, name: 'Iron-56' },
    '238U': { Z: 92, N: 146, A: 238, Matom: 238.050788, name: 'Uranium-238' }
  };

  const currentNuclide = nuclideData[massDefectNuclide];
  const mH = 1.007825;
  const mn = 1.008665;
  const deltaM_calc = useMemo(() => {
    const rawDelta = currentNuclide.Z * mH + currentNuclide.N * mn - currentNuclide.Matom;
    return Math.max(0, rawDelta);
  }, [currentNuclide]);

  const totalEb_calc = useMemo(() => deltaM_calc * 931.494, [deltaM_calc]);
  const ebPerNucleon_calc = useMemo(() => totalEb_calc / currentNuclide.A, [totalEb_calc, currentNuclide]);

  // Mode K Calculations
  const decayConst = useMemo(() => Math.LN2 / halfLifeVal, [halfLifeVal]);
  const survivingFraction = useMemo(() => Math.exp(-decayConst * elapsedTime), [decayConst, elapsedTime]);
  const remainingAtoms = useMemo(() => initialAtoms * survivingFraction, [initialAtoms, survivingFraction]);
  const decayedAtoms = useMemo(() => initialAtoms - remainingAtoms, [initialAtoms, remainingAtoms]);

  // Mode M Calculations
  const isotopeInfo = {
    '226Ra': { T_half_years: 1600, M_mol: 226, name: 'Radium-226' },
    '60Co': { T_half_years: 5.27, M_mol: 60, name: 'Cobalt-60' },
    '131I': { T_half_days: 8.02, M_mol: 131, name: 'Iodine-131' },
    '14C': { T_half_years: 5730, M_mol: 14, name: 'Carbon-14' },
    '238U': { T_half_years: 4.468e9, M_mol: 238, name: 'Uranium-238' }
  };

  const activityCalc = useMemo(() => {
    const iso = isotopeInfo[isotopePreset];
    let halfLifeSec = 0;
    if ('T_half_years' in iso) {
      halfLifeSec = iso.T_half_years * 365.25 * 86400;
    } else if ('T_half_days' in iso) {
      halfLifeSec = iso.T_half_days * 86400;
    }
    const lambdaSec = Math.LN2 / halfLifeSec;
    const NA = 6.022e23;
    const totalNuclei = (sampleMassGrams / iso.M_mol) * NA;
    const actBq = lambdaSec * totalNuclei;
    const actCi = actBq / 3.7e10;
    return { totalNuclei, lambdaSec, actBq, actCi, halfLifeSec, name: iso.name };
  }, [isotopePreset, sampleMassGrams]);

  // Mode Q & R Calculations
  const u235FissionCalc = useMemo(() => {
    const NA = 6.022e23;
    const totalFissions = (fissionMassGrams / 235) * NA;
    const energyMeV = totalFissions * 200;
    const energyJoules = energyMeV * 1.60218e-13;
    const energyKWh = energyJoules / 3.6e6;
    const coalEquivKg = energyJoules / 3e7; // 30 MJ/kg of coal
    return { totalFissions, energyMeV, energyJoules, energyKWh, coalEquivKg };
  }, [fissionMassGrams]);

  const dtFusionCalc = useMemo(() => {
    const NA = 6.022e23;
    // 1 D (2g) + 1 T (3g) = 5g of mixture produces 17.6 MeV
    const totalEvents = (fusionMassGrams / 5) * NA;
    const energyMeV = totalEvents * 17.6;
    const energyJoules = energyMeV * 1.60218e-13;
    const energyKWh = energyJoules / 3.6e6;
    const coalEquivKg = energyJoules / 3e7;
    return { totalEvents, energyMeV, energyJoules, energyKWh, coalEquivKg };
  }, [fusionMassGrams]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Visual Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-amber-500/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner">
            <Atom className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Interactive Nuclei Simulation Studio
              </h3>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                20 Scientific Labs
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Real-time nuclear physics computational modeling • Quantum binding energies & decay kinetics
            </p>
          </div>
        </div>

        {/* Mode Selector Dropdown for quick access */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-amber-300 font-medium hidden sm:inline-block">Select Lab:</label>
          <select
            value={activeMode}
            onChange={(e) => handleModeSelect(e.target.value as NucleiSimMode)}
            className="bg-[#0B1120] border border-amber-500/40 rounded-lg px-3 py-1.5 text-xs text-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer shadow-md"
          >
            {NUCLEI_SIM_MODES.map((mode) => (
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
          {NUCLEI_SIM_MODES.map((mode) => {
            const isActive = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => handleModeSelect(mode.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20 scale-[1.02]'
                    : 'bg-[#0B1120]/80 text-slate-300 hover:bg-[#131C31] hover:text-white border border-slate-800'
                }`}
              >
                <span>{mode.name.split(' • ')[0]}</span>
                <span className={`text-[10px] hidden md:inline-block ${isActive ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                  {mode.name.split(' • ')[1]?.slice(0, 15)}...
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Simulation Viewport & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Top Canvas & Graphics (7 Cols on desktop) */}
        <div className="lg:col-span-7 bg-[#050816] border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden shadow-inner">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Mode A: Nuclear Composition Explorer */}
          {activeMode === 'sim_a_nuclear_composition_explorer' && (
            <div className="w-full flex flex-col items-center">
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Electron Orbit Lines */}
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/20 animate-[spin_12s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-dashed border-cyan-500/30 animate-[spin_8s_linear_infinite_reverse]" />
                
                {/* Stylized Nucleus Cluster */}
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-600/30 border border-amber-500/50 flex flex-wrap items-center justify-center p-3 gap-1 shadow-[0_0_30px_rgba(245,158,11,0.25)]">
                  {Array.from({ length: Math.min(selectedA, 28) }).map((_, i) => {
                    const isProton = i < selectedZ;
                    return (
                      <div
                        key={i}
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold shadow-sm ${
                          isProton
                            ? 'bg-rose-500 text-white shadow-rose-500/50'
                            : 'bg-sky-500 text-white shadow-sky-500/50'
                        }`}
                        title={isProton ? 'Proton (+e)' : 'Neutron (0)'}
                      >
                        {isProton ? '+' : '0'}
                      </div>
                    );
                  })}
                  {selectedA > 28 && (
                    <span className="text-[10px] text-amber-300 font-bold">+{selectedA - 28}</span>
                  )}
                </div>
              </div>

              {/* Composition Readout */}
              <div className="grid grid-cols-4 gap-2 w-full mt-4 text-center">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Mass Number (A)</span>
                  <span className="text-lg font-bold text-amber-400">{selectedA}</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Protons (Z)</span>
                  <span className="text-lg font-bold text-rose-400">{selectedZ}</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Neutrons (N)</span>
                  <span className="text-lg font-bold text-sky-400">{selectedA - selectedZ}</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Nuclear Charge</span>
                  <span className="text-lg font-bold text-emerald-400">+{selectedZ}e</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode B: Isotopes, Isobars & Isotones */}
          {activeMode === 'sim_b_isotopes_isobars_isotones' && (
            <div className="w-full flex flex-col items-center">
              <div className="grid grid-cols-3 gap-3 w-full">
                {/* Isotope Trio */}
                <div className="bg-[#0B1120] p-3 rounded-xl border border-amber-500/30 text-center">
                  <span className="text-[11px] font-bold text-amber-300 block mb-1">Isotopes (Same Z)</span>
                  <div className="flex justify-around my-2 text-sm">
                    <div>
                      <span className="text-xs text-slate-400 block">¹₁H</span>
                      <span className="text-[10px] text-rose-400">N = 0</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">²₁H (D)</span>
                      <span className="text-[10px] text-sky-400">N = 1</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">³₁H (T)</span>
                      <span className="text-[10px] text-emerald-400">N = 2</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Identical chemical properties, differing nuclear masses.</p>
                </div>

                {/* Isobar Pair */}
                <div className="bg-[#0B1120] p-3 rounded-xl border border-cyan-500/30 text-center">
                  <span className="text-[11px] font-bold text-cyan-300 block mb-1">Isobars (Same A)</span>
                  <div className="flex justify-around my-2 text-sm">
                    <div>
                      <span className="text-xs text-slate-400 block">¹⁴₆C</span>
                      <span className="text-[10px] text-rose-400">Z=6, N=8</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">¹⁴₇N</span>
                      <span className="text-[10px] text-sky-400">Z=7, N=7</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Different elements, distinct chemical and decay properties.</p>
                </div>

                {/* Isotone Pair */}
                <div className="bg-[#0B1120] p-3 rounded-xl border border-rose-500/30 text-center">
                  <span className="text-[11px] font-bold text-rose-300 block mb-1">Isotones (Same N)</span>
                  <div className="flex justify-around my-2 text-sm">
                    <div>
                      <span className="text-xs text-slate-400 block">³₁H</span>
                      <span className="text-[10px] text-amber-400">N = 2</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">⁴₂He</span>
                      <span className="text-[10px] text-emerald-400">N = 2</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Identical neutron excess N = A - Z, completely different Z & A.</p>
                </div>
              </div>

              <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                <strong>IAT Golden Rule:</strong> Chemical behavior is dictated entirely by <em>Z</em> (atomic electron configuration). Nuclear stability is governed by the <em>N/Z</em> ratio and binding energy.
              </div>
            </div>
          )}

          {/* Mode C: Atomic Mass Unit Scale */}
          {activeMode === 'sim_c_atomic_mass_unit_scale' && (
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="bg-[#0B1120] border border-amber-500/30 p-4 rounded-xl w-full text-center">
                <div className="text-xs font-semibold text-amber-400 mb-1">Carbon-12 Mass Standard Definition</div>
                <div className="text-sm text-slate-200">
                  <InlineMath math="1\text{ u} = \frac{1}{12} M({}^{12}\text{C}) = 1.660539 \times 10^{-27}\text{ kg} = 931.494\text{ MeV}/c^2" />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full text-center text-xs">
                <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Proton (m_p)</span>
                  <span className="text-amber-400 font-bold">1.007276 u</span>
                  <span className="text-slate-500 block text-[9px]">938.272 MeV</span>
                </div>
                <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Neutron (m_n)</span>
                  <span className="text-sky-400 font-bold">1.008665 u</span>
                  <span className="text-slate-500 block text-[9px]">939.565 MeV</span>
                </div>
                <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Hydrogen-1 Atom (m_H)</span>
                  <span className="text-emerald-400 font-bold">1.007825 u</span>
                  <span className="text-slate-500 block text-[9px]">938.783 MeV</span>
                </div>
                <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Electron (m_e)</span>
                  <span className="text-rose-400 font-bold">0.000549 u</span>
                  <span className="text-slate-500 block text-[9px]">0.511 MeV</span>
                </div>
              </div>

              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-xs text-rose-200 text-center w-full">
                <strong>Mass Gap:</strong> <InlineMath math="m_n - m_p = 1.293\text{ MeV}/c^2 > m_e c^2 (0.511\text{ MeV})" />. Therefore, an isolated free neutron decays spontaneously into a proton via <InlineMath math="n \to p + e^- + \bar{\nu}_e" /> (<InlineMath math="T_{1/2} \approx 10.2\text{ min}" />).
              </div>
            </div>
          )}

          {/* Mode D: Nuclear Radius Calculator */}
          {activeMode === 'sim_d_nuclear_radius_calculator' && (
            <div className="w-full flex flex-col items-center">
              {/* Dynamic Scaled Sphere SVG */}
              <div className="relative w-48 h-48 flex items-center justify-center my-2">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <defs>
                    <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#d97706" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {/* Outer glow circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r={Math.min(85, Math.max(15, calculatedRadius * 11))}
                    fill="url(#nucleusGlow)"
                  />
                  {/* Core circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r={Math.min(80, Math.max(12, calculatedRadius * 10))}
                    fill="#f59e0b"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                  {/* Radius line indicator */}
                  <line
                    x1="100"
                    y1="100"
                    x2={100 + Math.min(80, Math.max(12, calculatedRadius * 10))}
                    y2="100"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={100 + Math.min(40, calculatedRadius * 5)}
                    y="94"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    R = {calculatedRadius.toFixed(2)} fm
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full mt-3 text-center">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Radius (R)</span>
                  <span className="text-base font-bold text-amber-400">{calculatedRadius.toFixed(3)} fm</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Diameter (2R)</span>
                  <span className="text-base font-bold text-cyan-400">{(2 * calculatedRadius).toFixed(3)} fm</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Volume (V ∝ A)</span>
                  <span className="text-base font-bold text-emerald-400">{calculatedVolume.toFixed(1)} fm³</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode E: Nuclear Size Scaling Comparison */}
          {activeMode === 'sim_e_nuclear_size_scaling' && (
            <div className="w-full flex flex-col items-center">
              <div className="flex items-center justify-around w-full my-4">
                {/* Nucleus 1 */}
                <div className="flex flex-col items-center">
                  <div
                    className="rounded-full bg-amber-500/80 border-2 border-amber-300 flex items-center justify-center text-xs font-bold text-slate-950 transition-all duration-300 shadow-lg"
                    style={{
                      width: `${Math.max(24, Math.pow(compareA1, 1 / 3) * 16)}px`,
                      height: `${Math.max(24, Math.pow(compareA1, 1 / 3) * 16)}px`
                    }}
                  >
                    A₁={compareA1}
                  </div>
                  <span className="text-xs text-amber-300 mt-2 font-medium">
                    R₁ = {(r0 * Math.pow(compareA1, 1 / 3)).toFixed(2)} fm
                  </span>
                </div>

                <div className="text-center px-4">
                  <span className="text-xs text-slate-400 block">Radius Ratio</span>
                  <span className="text-lg font-bold text-cyan-400">
                    {(Math.pow(compareA2 / compareA1, 1 / 3)).toFixed(3)}×
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-1">
                    Volume Ratio: {(compareA2 / compareA1).toFixed(1)}×
                  </span>
                </div>

                {/* Nucleus 2 */}
                <div className="flex flex-col items-center">
                  <div
                    className="rounded-full bg-cyan-500/80 border-2 border-cyan-300 flex items-center justify-center text-xs font-bold text-slate-950 transition-all duration-300 shadow-lg"
                    style={{
                      width: `${Math.min(130, Math.max(30, Math.pow(compareA2, 1 / 3) * 16))}px`,
                      height: `${Math.min(130, Math.max(30, Math.pow(compareA2, 1 / 3) * 16))}px`
                    }}
                  >
                    A₂={compareA2}
                  </div>
                  <span className="text-xs text-cyan-300 mt-2 font-medium">
                    R₂ = {(r0 * Math.pow(compareA2, 1 / 3)).toFixed(2)} fm
                  </span>
                </div>
              </div>

              <div className="p-3 bg-[#0B1120] border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                <InlineMath math="\frac{R_2}{R_1} = \left(\frac{A_2}{A_1}\right)^{1/3}, \quad \frac{V_2}{V_1} = \frac{A_2}{A_1}" />
              </div>
            </div>
          )}

          {/* Mode F: Nuclear Density Invariance Explorer */}
          {activeMode === 'sim_f_nuclear_density_invariance' && (
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="bg-[#0B1120] border border-emerald-500/30 p-4 rounded-xl w-full text-center">
                <span className="text-xs font-bold text-emerald-400 block mb-1">Universality of Nuclear Density</span>
                <div className="text-sm text-slate-200">
                  <InlineMath math="\rho = \frac{M}{V} = \frac{A \cdot m_N}{\frac{4}{3}\pi r_0^3 A} = \frac{3 m_N}{4\pi r_0^3} \approx 2.3 \times 10^{17}\text{ kg/m}^3" />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  The mass number <em>A</em> cancels exactly out of numerator and denominator! Nuclear density is entirely independent of nuclear size.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 w-full text-center text-xs">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Water Density</span>
                  <span className="text-base font-bold text-sky-400">1.0 × 10³ kg/m³</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Solid Iron (Fe)</span>
                  <span className="text-base font-bold text-amber-400">7.87 × 10³ kg/m³</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-emerald-500/40 bg-emerald-500/10">
                  <span className="text-emerald-300 block text-[10px]">Nuclear Matter</span>
                  <span className="text-base font-bold text-emerald-400">2.3 × 10¹⁷ kg/m³</span>
                </div>
              </div>

              <p className="text-[11px] text-amber-300 text-center">
                💡 1 cubic centimetre (1 cm³) of pure nuclear matter weighs approximately <strong>230 million metric tons</strong>!
              </p>
            </div>
          )}

          {/* Mode G: Mass Defect & Binding Energy */}
          {activeMode === 'sim_g_mass_defect_calculator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="flex items-center justify-between w-full bg-[#0B1120] p-3 rounded-xl border border-rose-500/30">
                <div>
                  <span className="text-xs text-slate-400 block">Selected Nuclide</span>
                  <span className="text-lg font-bold text-rose-400">{currentNuclide.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Atomic Mass (M_atom)</span>
                  <span className="text-base font-bold text-slate-200">{currentNuclide.Matom.toFixed(6)} u</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center">
                <div className="bg-[#0B1120] p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Mass Defect (Δm)</span>
                  <span className="text-base font-bold text-amber-400">{deltaM_calc.toFixed(6)} u</span>
                </div>
                <div className="bg-[#0B1120] p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Total E_b</span>
                  <span className="text-base font-bold text-rose-400">{totalEb_calc.toFixed(2)} MeV</span>
                </div>
                <div className="bg-[#0B1120] p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">E_b / A</span>
                  <span className="text-base font-bold text-emerald-400">{ebPerNucleon_calc.toFixed(3)} MeV</span>
                </div>
              </div>

              <div className="w-full bg-slate-900 p-2.5 rounded-lg text-xs text-slate-300 border border-slate-800 text-center">
                <InlineMath math="\Delta m = Z m_H + N m_n - M_{\text{atom}}, \quad E_b = \Delta m \times 931.494\text{ MeV}" />
              </div>
            </div>
          )}

          {/* Mode H: Binding Energy per Nucleon Curve */}
          {activeMode === 'sim_h_binding_energy_curve' && (
            <div className="w-full flex flex-col items-center">
              {/* Interactive SVG B/A vs A Curve */}
              <div className="w-full h-56 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 400 220">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="40" y2="190" stroke="#334155" strokeWidth="1.5" />
                  <line x1="40" y1="190" x2="390" y2="190" stroke="#334155" strokeWidth="1.5" />
                  <text x="380" y="205" fill="#94a3b8" fontSize="10" textAnchor="end">A (Mass Number)</text>
                  <text x="15" y="25" fill="#94a3b8" fontSize="10" textAnchor="middle" transform="rotate(-90 15 25)">B/A (MeV)</text>

                  {/* Y Axis Ticks: 0, 2, 4, 6, 8, 10 MeV */}
                  {[0, 2, 4, 6, 8].map((val) => {
                    const y = 190 - (val / 10) * 170;
                    return (
                      <g key={val}>
                        <line x1="35" y1={y} x2="40" y2={y} stroke="#64748b" />
                        <text x="30" y={y + 3} fill="#64748b" fontSize="9" textAnchor="end">{val}</text>
                      </g>
                    );
                  })}

                  {/* Curve Path */}
                  <path
                    d="M 42 170 Q 48 65, 52 70 T 60 60 T 75 50 Q 110 41.25, 130 41.25 T 200 52 T 300 59 T 380 61"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />

                  {/* Distinct Peak Points */}
                  {/* Deuterium */}
                  <circle cx="42" cy="171" r="3.5" fill="#38bdf8" />
                  <text x="48" y="173" fill="#38bdf8" fontSize="8">²H (1.11)</text>

                  {/* He-4 Spike */}
                  <circle cx="52" cy="70" r="4" fill="#f43f5e" />
                  <text x="54" y="65" fill="#f43f5e" fontSize="8" fontWeight="bold">⁴He (7.07)</text>

                  {/* Fe-56 Peak */}
                  <circle cx="130" cy="41.25" r="5" fill="#10b981" />
                  <text x="130" y="32" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle">⁵⁶Fe (8.75 MeV)</text>

                  {/* U-238 Tail */}
                  <circle cx="380" cy="61" r="4" fill="#a855f7" />
                  <text x="375" y="75" fill="#a855f7" fontSize="8" textAnchor="end">²³⁸U (7.6 MeV)</text>

                  {/* Fusion and Fission Arrow Regions */}
                  <line x1="45" y1="100" x2="100" y2="70" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />
                  <text x="70" y="115" fill="#38bdf8" fontSize="8" textAnchor="middle">Fusion Jump ↗</text>

                  <line x1="370" y1="90" x2="240" y2="75" stroke="#c084fc" strokeWidth="2" />
                  <text x="300" y="105" fill="#c084fc" fontSize="8" textAnchor="middle">↖ Fission Jump</text>
                </svg>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-amber-500/30 rounded-lg text-xs text-amber-200 text-center w-full">
                <strong>Key Physics Insight:</strong> Both nuclear fusion of light nuclei and nuclear fission of heavy nuclei move product nuclei <em>upward</em> toward the ⁵⁶Fe stability summit!
              </div>
            </div>
          )}

          {/* Mode I: Nuclear Force Potential Well */}
          {activeMode === 'sim_i_nuclear_force_potential' && (
            <div className="w-full flex flex-col items-center">
              {/* Potential Well SVG */}
              <div className="w-full h-52 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  {/* Axis */}
                  <line x1="40" y1="90" x2="380" y2="90" stroke="#475569" strokeWidth="1.5" />
                  <line x1="80" y1="20" x2="80" y2="180" stroke="#475569" strokeWidth="1.5" />
                  <text x="375" y="82" fill="#94a3b8" fontSize="10" textAnchor="end">r (fm)</text>
                  <text x="75" y="30" fill="#94a3b8" fontSize="10" textAnchor="end">V(r) [MeV]</text>
                  <text x="72" y="94" fill="#94a3b8" fontSize="9" textAnchor="end">0</text>

                  {/* Curve: Infinite repulsive wall at r < 0.5, minimum at r=0.8, decays to 0 at r > 3 */}
                  <path
                    d="M 90 25 C 92 60, 95 150, 115 165 C 135 175, 160 120, 200 95 C 240 91, 300 90, 360 90"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                  />

                  {/* Marker at Minimum: r = 0.8 fm, V = -100 MeV */}
                  <circle cx="120" cy="167" r="4.5" fill="#10b981" />
                  <text x="120" y="185" fill="#10b981" fontSize="9" fontWeight="bold" textAnchor="middle">r₀ ≈ 0.8 fm (Min: -100 MeV)</text>

                  {/* Repulsive and Attractive Labels */}
                  <text x="70" y="45" fill="#f43f5e" fontSize="9" textAnchor="end">Repulsive Core</text>
                  <text x="180" y="140" fill="#38bdf8" fontSize="9">Strong Attraction</text>
                  <text x="290" y="80" fill="#64748b" fontSize="9">Negligible (r &gt; 3 fm)</text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs mt-2">
                <div className="p-2 bg-slate-900 rounded-lg border border-rose-500/30">
                  <span className="text-rose-400 font-bold block">r &lt; 0.5 fm</span>
                  <span className="text-slate-400 text-[10px]">Hard repulsive core</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-lg border border-emerald-500/30">
                  <span className="text-emerald-400 font-bold block">r ≈ 0.8 fm</span>
                  <span className="text-slate-400 text-[10px]">Equilibrium minimum</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-lg border border-sky-500/30">
                  <span className="text-sky-400 font-bold block">r &gt; 3.0 fm</span>
                  <span className="text-slate-400 text-[10px]">Falls rapidly to 0</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode J: Alpha, Beta & Gamma Transformation */}
          {activeMode === 'sim_j_decay_modes_transformation' && (
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setActiveDecayMode('alpha')}
                  className={`px-3 py-1 text-xs rounded-lg font-semibold ${
                    activeDecayMode === 'alpha' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  α Decay
                </button>
                <button
                  onClick={() => setActiveDecayMode('beta_minus')}
                  className={`px-3 py-1 text-xs rounded-lg font-semibold ${
                    activeDecayMode === 'beta_minus' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  β⁻ Decay
                </button>
                <button
                  onClick={() => setActiveDecayMode('beta_plus')}
                  className={`px-3 py-1 text-xs rounded-lg font-semibold ${
                    activeDecayMode === 'beta_plus' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  β⁺ Decay
                </button>
                <button
                  onClick={() => setActiveDecayMode('gamma')}
                  className={`px-3 py-1 text-xs rounded-lg font-semibold ${
                    activeDecayMode === 'gamma' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  γ Decay
                </button>
              </div>

              <div className="bg-[#0B1120] border border-slate-800 p-4 rounded-xl w-full text-center">
                {activeDecayMode === 'alpha' && (
                  <div>
                    <div className="text-base font-bold text-amber-400 mb-1">
                      <InlineMath math="{}^A_Z X \longrightarrow {}^{A-4}_{Z-2} Y + {}^4_2\text{He} + Q_\alpha" />
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      Emission of a helium-4 nucleus. Mass number drops by 4; atomic number drops by 2.
                    </p>
                    <div className="mt-3 text-[11px] text-amber-300">
                      Kinetic energy sharing: <InlineMath math="K_\alpha \approx \frac{A-4}{A} Q, \quad K_Y \approx \frac{4}{A} Q" />
                    </div>
                  </div>
                )}

                {activeDecayMode === 'beta_minus' && (
                  <div>
                    <div className="text-base font-bold text-sky-400 mb-1">
                      <InlineMath math="{}^A_Z X \longrightarrow {}^A_{Z+1} Y + e^- + \bar{\nu}_e" />
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      Nuclear neutron transforms into a proton, emitting an electron and an antineutrino (<InlineMath math="n \to p + e^- + \bar{\nu}_e" />).
                    </p>
                    <div className="mt-3 text-[11px] text-sky-300">
                      Continuous spectrum: energy shared between electron and antineutrino.
                    </div>
                  </div>
                )}

                {activeDecayMode === 'beta_plus' && (
                  <div>
                    <div className="text-base font-bold text-rose-400 mb-1">
                      <InlineMath math="{}^A_Z X \longrightarrow {}^A_{Z-1} Y + e^+ + \nu_e" />
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      Nuclear proton transforms into a neutron, emitting a positron and a neutrino (<InlineMath math="p \to n + e^+ + \nu_e" />).
                    </p>
                    <div className="mt-3 text-[11px] text-rose-300">
                      Requires threshold: <InlineMath math="Q_{\beta^+} = [M(Z) - M(Z-1) - 2m_e]c^2 > 0" />
                    </div>
                  </div>
                )}

                {activeDecayMode === 'gamma' && (
                  <div>
                    <div className="text-base font-bold text-purple-400 mb-1">
                      <InlineMath math="{}^A_Z X^* \longrightarrow {}^A_Z X + \gamma" />
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      De-excitation of an excited nuclear isomeric state to ground state by emitting high-energy photon. No change in A or Z.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mode K: Radioactive Decay Curve */}
          {activeMode === 'sim_k_radioactive_decay_curve' && (
            <div className="w-full flex flex-col items-center">
              <div className="w-full h-52 relative my-1">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <line x1="40" y1="20" x2="40" y2="180" stroke="#475569" strokeWidth="1.5" />
                  <line x1="40" y1="180" x2="380" y2="180" stroke="#475569" strokeWidth="1.5" />
                  <text x="375" y="195" fill="#94a3b8" fontSize="10" textAnchor="end">Time t</text>
                  <text x="35" y="25" fill="#94a3b8" fontSize="10" textAnchor="end">N(t)</text>

                  {/* Exponential Curve */}
                  <path
                    d="M 40 30 Q 120 120, 200 155 T 380 178"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />

                  {/* Marker for Current Time */}
                  {(() => {
                    const normTime = Math.min(1, elapsedTime / (halfLifeVal * 4));
                    const x = 40 + normTime * 320;
                    const y = 180 - survivingFraction * 150;
                    return (
                      <g>
                        <circle cx={x} cy={y} r="5" fill="#f59e0b" />
                        <line x1={x} y1={y} x2={x} y2="180" stroke="#f59e0b" strokeDasharray="2 2" />
                        <line x1="40" y1={y} x2={x} y2={y} stroke="#f59e0b" strokeDasharray="2 2" />
                        <text x={x + 8} y={y - 8} fill="#f59e0b" fontSize="10" fontWeight="bold">
                          {(survivingFraction * 100).toFixed(1)}%
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs mt-2">
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Surviving Fraction</span>
                  <span className="text-base font-bold text-emerald-400">{(survivingFraction * 100).toFixed(2)}%</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Decayed Fraction</span>
                  <span className="text-base font-bold text-rose-400">{((1 - survivingFraction) * 100).toFixed(2)}%</span>
                </div>
                <div className="bg-[#0B1120] p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Active Rate (λ)</span>
                  <span className="text-base font-bold text-amber-400">{decayConst.toFixed(4)} /unit</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode L: Half-Life Multi-Step Ladder */}
          {activeMode === 'sim_l_half_life_ladder' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="w-full bg-[#0B1120] p-3 rounded-xl border border-amber-500/30 flex items-center justify-around">
                {[1, 2, 3, 4, 5].map((step) => {
                  const frac = Math.pow(0.5, step);
                  const isCurrent = ladderSteps === step;
                  return (
                    <button
                      key={step}
                      onClick={() => setLadderSteps(step)}
                      className={`flex flex-col items-center p-2 rounded-lg transition-all ${
                        isCurrent ? 'bg-amber-500/20 border border-amber-500 text-amber-300 scale-105' : 'text-slate-400'
                      }`}
                    >
                      <span className="text-xs font-bold">{step} T₁/₂</span>
                      <span className="text-sm font-bold text-white">{(frac * 100).toFixed(frac < 0.1 ? 3 : 1)}%</span>
                      <span className="text-[9px] text-slate-500">1/{Math.pow(2, step)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl w-full text-center">
                <div className="text-xs text-slate-400 mb-1">After {ladderSteps} Half-Lives (t = {ladderSteps} T₁/₂):</div>
                <div className="text-base font-bold text-amber-400">
                  <InlineMath math={`N = N_0 \left(\frac{1}{2}\right)^{${ladderSteps}} = \frac{N_0}{${Math.pow(2, ladderSteps)}} \approx ${(Math.pow(0.5, ladderSteps) * 100).toFixed(3)}\% N_0`} />
                </div>
                <p className="text-xs text-rose-300 mt-2">
                  Amount Decayed = <InlineMath math={`(1 - 1/${Math.pow(2, ladderSteps)}) N_0 = ${( (1 - Math.pow(0.5, ladderSteps)) * 100 ).toFixed(3)}\%`} />
                </p>
              </div>
            </div>
          )}

          {/* Mode M: Activity Calculator */}
          {activeMode === 'sim_m_activity_calculator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="flex justify-between items-center w-full bg-[#0B1120] p-3 rounded-xl border border-emerald-500/30">
                <div>
                  <span className="text-xs text-slate-400 block">Isotope Preset</span>
                  <span className="text-base font-bold text-emerald-400">{activityCalc.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Atoms (N)</span>
                  <span className="text-sm font-bold text-slate-200">{activityCalc.totalNuclei.toExponential(3)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full text-center">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Activity in Becquerel (Bq)</span>
                  <span className="text-lg font-bold text-amber-400">{activityCalc.actBq.toExponential(3)} Bq</span>
                  <span className="text-[9px] text-slate-500 block">1 Bq = 1 decay/s</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Activity in Curies (Ci)</span>
                  <span className="text-lg font-bold text-cyan-400">{activityCalc.actCi.toFixed(4)} Ci</span>
                  <span className="text-[9px] text-slate-500 block">1 Ci = 3.7 × 10¹⁰ Bq</span>
                </div>
              </div>

              <div className="p-2.5 bg-[#0B1120] border border-slate-800 rounded-lg text-xs text-slate-300 text-center w-full">
                <InlineMath math="\mathcal{A} = \lambda N = \frac{\ln 2}{T_{1/2}} \left(\frac{m}{M_{\text{mol}}} N_A\right)" />
              </div>
            </div>
          )}

          {/* Mode N: Mean Lifetime vs Half-Life */}
          {activeMode === 'sim_n_mean_lifetime_comparator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="grid grid-cols-2 gap-3 w-full">
                <div className="p-3 bg-[#0B1120] rounded-xl border border-amber-500/30 text-center">
                  <span className="text-xs font-bold text-amber-400 block mb-1">Half-Life (T₁/₂)</span>
                  <div className="text-sm text-slate-200 my-1">
                    <InlineMath math="T_{1/2} = \frac{\ln 2}{\lambda} \approx 0.693 \tau" />
                  </div>
                  <span className="text-xs text-emerald-400 font-bold block">Remaining = 50.0%</span>
                  <p className="text-[10px] text-slate-400 mt-1">Time to reduce to exactly half</p>
                </div>

                <div className="p-3 bg-[#0B1120] rounded-xl border border-cyan-500/30 text-center">
                  <span className="text-xs font-bold text-cyan-400 block mb-1">Mean Lifetime (τ)</span>
                  <div className="text-sm text-slate-200 my-1">
                    <InlineMath math="\tau = \frac{1}{\lambda} \approx 1.443 T_{1/2}" />
                  </div>
                  <span className="text-xs text-cyan-400 font-bold block">Remaining = 1/e ≈ 36.8%</span>
                  <p className="text-[10px] text-slate-400 mt-1">Average lifetime of all nuclei</p>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                <strong>Key IAT Contrast:</strong> In 1 mean life (τ), fraction remaining is <InlineMath math="1/e \approx 36.8\%" /> (fraction decayed is <InlineMath math="63.2\%" />). In 1 half-life (<InlineMath math="T_{1/2}" />), remaining is exactly <InlineMath math="50\%" />. Since <InlineMath math="\tau > T_{1/2}" />, more atoms decay in 1 mean life!
              </div>
            </div>
          )}

          {/* Mode O: Decay Modes Comparative Matrix */}
          {activeMode === 'sim_o_decay_modes_matrix' && (
            <div className="w-full flex flex-col items-center overflow-x-auto">
              <table className="w-full text-[11px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700 text-amber-300">
                    <th className="py-1.5 px-2">Property</th>
                    <th className="py-1.5 px-2">Alpha (α)</th>
                    <th className="py-1.5 px-2">Beta (β⁻/β⁺)</th>
                    <th className="py-1.5 px-2">Gamma (γ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-slate-400">Nature</td>
                    <td className="py-1.5 px-2">⁴₂He nucleus</td>
                    <td className="py-1.5 px-2">High-speed e⁻ / e⁺</td>
                    <td className="py-1.5 px-2">EM photon</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-slate-400">Charge</td>
                    <td className="py-1.5 px-2 text-rose-400">+2e</td>
                    <td className="py-1.5 px-2 text-sky-400">-e / +e</td>
                    <td className="py-1.5 px-2 text-slate-400">0</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-slate-400">Mass</td>
                    <td className="py-1.5 px-2">4 u (6.64×10⁻²⁷ kg)</td>
                    <td className="py-1.5 px-2">m_e (9.1×10⁻³¹ kg)</td>
                    <td className="py-1.5 px-2">0 (rest mass)</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-slate-400">Ionising Power</td>
                    <td className="py-1.5 px-2 text-amber-400 font-bold">10,000 (Highest)</td>
                    <td className="py-1.5 px-2 text-sky-400">100</td>
                    <td className="py-1.5 px-2 text-purple-400">1 (Lowest)</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-slate-400">Penetration</td>
                    <td className="py-1.5 px-2">Stopped by paper</td>
                    <td className="py-1.5 px-2">Stopped by 5mm Al</td>
                    <td className="py-1.5 px-2 text-emerald-400 font-bold">Thick Pb required</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Mode P: Nuclear Reaction Q-Value Calculator */}
          {activeMode === 'sim_p_q_value_reaction_calculator' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="flex justify-center gap-2 mb-1">
                <button
                  onClick={() => setReactionPreset('DT_fusion')}
                  className={`px-3 py-1 text-xs rounded-lg ${reactionPreset === 'DT_fusion' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                >
                  D-T Fusion
                </button>
                <button
                  onClick={() => setReactionPreset('alpha_Al')}
                  className={`px-3 py-1 text-xs rounded-lg ${reactionPreset === 'alpha_Al' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                >
                  Endoergic Alpha
                </button>
              </div>

              <div className="bg-[#0B1120] p-3 rounded-xl border border-slate-800 w-full text-center">
                {reactionPreset === 'DT_fusion' ? (
                  <div>
                    <div className="text-sm text-slate-200 mb-1">
                      <InlineMath math="{}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} + {}^1_0 n + 17.59\text{ MeV}" />
                    </div>
                    <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/40 font-bold">
                      Exoergic (Q = +17.59 MeV &gt; 0)
                    </span>
                    <p className="text-[11px] text-slate-400 mt-2">Spontaneous energy release; threshold kinetic energy is zero.</p>
                  </div>
                ) : (
                  <div>
                    <div className="text-sm text-slate-200 mb-1">
                      <InlineMath math="{}^{14}_7\text{N} + {}^4_2\text{He} \longrightarrow {}^{17}_8\text{O} + {}^1_1\text{H} - 1.19\text{ MeV}" />
                    </div>
                    <span className="px-2 py-0.5 text-xs bg-rose-500/20 text-rose-300 rounded border border-rose-500/40 font-bold">
                      Endoergic (Q = -1.19 MeV &lt; 0)
                    </span>
                    <p className="text-[11px] text-rose-300 mt-2">
                      Threshold kinetic energy: <InlineMath math="K_{\text{th}} = |Q|\left(1 + \frac{m_\alpha}{m_N}\right) = 1.19 \times \left(1 + \frac{4}{14}\right) \approx 1.53\text{ MeV}" />
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mode Q: U-235 Fission Energy Explorer */}
          {activeMode === 'sim_q_fission_energy_explorer' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="bg-[#0B1120] border border-amber-500/30 p-3 rounded-xl w-full text-center">
                <span className="text-xs font-bold text-amber-400 block mb-1">²³⁵U Thermal Fission Yield</span>
                <div className="text-xs text-slate-300">
                  <InlineMath math="{}^1_0 n + {}^{235}_{92}\text{U} \longrightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3{}^1_0 n + 200\text{ MeV}" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Energy (Joules)</span>
                  <span className="text-base font-bold text-amber-400">{u235FissionCalc.energyJoules.toExponential(2)} J</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Electrical (kWh)</span>
                  <span className="text-base font-bold text-cyan-400">{u235FissionCalc.energyKWh.toExponential(2)} kWh</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Coal Equivalent</span>
                  <span className="text-base font-bold text-emerald-400">{(u235FissionCalc.coalEquivKg / 1000).toFixed(0)} Metric Tons</span>
                </div>
              </div>

              <p className="text-[11px] text-amber-300 text-center">
                Complete fission of <strong>1 kg of Uranium-235</strong> produces as much energy as burning approximately <strong>2,700 tons of high-grade coal</strong>!
              </p>
            </div>
          )}

          {/* Mode R: D-T Fusion Energy Explorer */}
          {activeMode === 'sim_r_fusion_energy_explorer' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="bg-[#0B1120] border border-orange-500/30 p-3 rounded-xl w-full text-center">
                <span className="text-xs font-bold text-orange-400 block mb-1">Deuterium-Tritium Thermonuclear Fusion</span>
                <div className="text-xs text-slate-300">
                  <InlineMath math="{}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} (3.52\text{ MeV}) + {}^1_0 n (14.08\text{ MeV}) + 17.59\text{ MeV}" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full text-center text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Yield per Nucleon</span>
                  <span className="text-base font-bold text-orange-400">3.52 MeV/nucleon</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Energy in 1 kg Fuel</span>
                  <span className="text-base font-bold text-cyan-400">{dtFusionCalc.energyJoules.toExponential(2)} J</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Coal Equivalent</span>
                  <span className="text-base font-bold text-emerald-400">{(dtFusionCalc.coalEquivKg / 1000).toFixed(0)} Metric Tons</span>
                </div>
              </div>

              <div className="p-2.5 bg-orange-500/10 border border-orange-500/20 rounded-lg text-xs text-orange-200 text-center w-full">
                <strong>Kinetic Partition:</strong> By conservation of momentum, the lighter neutron receives 80% (14.08 MeV) of the released kinetic energy, while the heavier alpha carries 20% (3.52 MeV).
              </div>
            </div>
          )}

          {/* Mode S: Fission vs Fusion Curve Comparison */}
          {activeMode === 'sim_s_fission_vs_fusion_curve' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="grid grid-cols-2 gap-3 w-full text-xs">
                <div className="p-3 bg-[#0B1120] border border-amber-500/30 rounded-xl text-center">
                  <span className="text-xs font-bold text-amber-400 block mb-1">Nuclear Fusion (D + T)</span>
                  <div className="text-sm font-bold text-white my-1">3.52 MeV / nucleon</div>
                  <p className="text-[10px] text-slate-400">Jumps from 1.1 MeV/u (²H) to 7.07 MeV/u (⁴He). Massive yield per kilogram.</p>
                </div>
                <div className="p-3 bg-[#0B1120] border border-cyan-500/30 rounded-xl text-center">
                  <span className="text-xs font-bold text-cyan-400 block mb-1">Nuclear Fission (²³⁵U)</span>
                  <div className="text-sm font-bold text-white my-1">0.85 MeV / nucleon</div>
                  <p className="text-[10px] text-slate-400">Jumps from 7.6 MeV/u (²³⁵U) to ~8.5 MeV/u (fragments). High total energy per event.</p>
                </div>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl w-full text-center text-xs">
                <p className="text-amber-300 font-semibold mb-1">Why Fusion Yields 4.14× More Energy Per Unit Mass:</p>
                <p className="text-slate-300">
                  <InlineMath math="\frac{(E/M)_{\text{fusion}}}{(E/M)_{\text{fission}}} = \frac{17.6\text{ MeV}/5\text{ u}}{200\text{ MeV}/236\text{ u}} = \frac{3.52\text{ MeV/u}}{0.85\text{ MeV/u}} \approx 4.14" />
                </p>
              </div>
            </div>
          )}

          {/* Mode T: Master Nuclear Physics Formula Lab */}
          {activeMode === 'sim_t_master_nuclear_formula_lab' && (
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="text-xs font-bold text-amber-400">Master Nuclear Formula Cross-Reference</div>
              <div className="grid grid-cols-2 gap-2 w-full text-xs">
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[10px]">Nuclear Radius</span>
                  <InlineMath math="R = r_0 A^{1/3}" />
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[10px]">Nuclear Density</span>
                  <InlineMath math="\rho \approx 2.3 \times 10^{17}\text{ kg/m}^3" />
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[10px]">Mass-Energy Defect</span>
                  <InlineMath math="E_b = \Delta m \cdot 931.5\text{ MeV}" />
                </div>
                <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-center">
                  <span className="text-slate-400 block text-[10px]">Activity</span>
                  <InlineMath math="\mathcal{A} = \lambda N = \frac{\ln 2}{T_{1/2}} N" />
                </div>
              </div>
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 text-center w-full">
                Use the interactive controls on the right panel to test real parameter modifications and immediate quantitative feedback!
              </div>
            </div>
          )}
        </div>

        {/* Right / Controls & Parameters Panel (5 Cols on desktop) */}
        <div className="lg:col-span-5 bg-[#0B1120] border border-slate-800 rounded-xl p-4 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                Interactive Parameters
              </h4>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                {NUCLEI_SIM_MODES.find(m => m.id === activeMode)?.badge}
              </span>
            </div>

            {/* Dynamic Controls depending on mode */}
            {/* Mode A Controls */}
            {activeMode === 'sim_a_nuclear_composition_explorer' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Atomic Number (Z):</span>
                    <span className="text-rose-400 font-bold">{selectedZ}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="92"
                    value={selectedZ}
                    onChange={(e) => {
                      const newZ = parseInt(e.target.value);
                      setSelectedZ(newZ);
                      if (selectedA < newZ * 2) setSelectedA(newZ * 2);
                    }}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Mass Number (A):</span>
                    <span className="text-amber-400 font-bold">{selectedA}</span>
                  </div>
                  <input
                    type="range"
                    min={selectedZ}
                    max="238"
                    value={selectedA}
                    onChange={(e) => setSelectedA(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="p-3 bg-slate-900/90 rounded-lg text-xs text-slate-300 border border-slate-800">
                  <span className="text-amber-400 font-semibold block mb-1">Nuclide Notation:</span>
                  <div className="text-center text-sm font-bold text-slate-100">
                    <InlineMath math={`{}^{${selectedA}}_{${selectedZ}}\text{X}`} />
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1 text-center">
                    N/Z Ratio: {((selectedA - selectedZ) / selectedZ).toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {/* Mode D & E Controls */}
            {(activeMode === 'sim_d_nuclear_radius_calculator' || activeMode === 'sim_e_nuclear_size_scaling') && (
              <div className="space-y-4">
                {activeMode === 'sim_d_nuclear_radius_calculator' ? (
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Mass Number (A):</span>
                      <span className="text-amber-400 font-bold">{sliderA}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="240"
                      value={sliderA}
                      onChange={(e) => setSliderA(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>¹H (1)</span>
                      <span>²⁷Al (27)</span>
                      <span>⁵⁶Fe (56)</span>
                      <span>²³⁸U (238)</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>Nucleus 1 Mass (A₁):</span>
                        <span className="text-amber-400 font-bold">{compareA1}</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="240"
                        value={compareA1}
                        onChange={(e) => setCompareA1(parseInt(e.target.value))}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>Nucleus 2 Mass (A₂):</span>
                        <span className="text-cyan-400 font-bold">{compareA2}</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="240"
                        value={compareA2}
                        onChange={(e) => setCompareA2(parseInt(e.target.value))}
                        className="w-full accent-cyan-500 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-800">
                  <span className="text-amber-400 font-semibold block mb-1">Radius Formula:</span>
                  <div className="text-center text-sm font-bold text-slate-100">
                    <InlineMath math="R = r_0 A^{1/3} \quad (r_0 \approx 1.2\text{ fm})" />
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1 text-center">
                    Note: Volume scales linearly with A: <InlineMath math="V \propto R^3 \propto A" />
                  </span>
                </div>
              </div>
            )}

            {/* Mode G Controls */}
            {activeMode === 'sim_g_mass_defect_calculator' && (
              <div className="space-y-4">
                <label className="text-xs text-slate-300 block">Select Benchmark Nuclide:</label>
                <div className="grid grid-cols-1 gap-2">
                  {(['4He', '12C', '16O', '56Fe', '238U'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setMassDefectNuclide(key)}
                      className={`p-2 rounded-lg text-xs text-left flex items-center justify-between border ${
                        massDefectNuclide === key
                          ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>{nuclideData[key].name}</span>
                      <span className="text-[10px] font-mono">A = {nuclideData[key].A}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mode K Controls */}
            {activeMode === 'sim_k_radioactive_decay_curve' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Half-Life (T₁/₂):</span>
                    <span className="text-emerald-400 font-bold">{halfLifeVal} units</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="50"
                    value={halfLifeVal}
                    onChange={(e) => setHalfLifeVal(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Elapsed Time (t):</span>
                    <span className="text-amber-400 font-bold">{elapsedTime} units</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={halfLifeVal * 4}
                    value={elapsedTime}
                    onChange={(e) => setElapsedTime(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-800">
                  <span className="text-emerald-400 font-semibold block mb-1">Decay Law:</span>
                  <div className="text-center text-sm font-bold text-slate-100">
                    <InlineMath math="N(t) = N_0 e^{-\lambda t} = N_0 \left(\frac{1}{2}\right)^{t / T_{1/2}}" />
                  </div>
                </div>
              </div>
            )}

            {/* Mode M Controls */}
            {activeMode === 'sim_m_activity_calculator' && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Radioisotope:</label>
                  <select
                    value={isotopePreset}
                    onChange={(e) => setIsotopePreset(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-amber-300 cursor-pointer"
                  >
                    <option value="226Ra">Radium-226 (T₁/₂ = 1600 yr)</option>
                    <option value="60Co">Cobalt-60 (T₁/₂ = 5.27 yr)</option>
                    <option value="131I">Iodine-131 (T₁/₂ = 8.02 days)</option>
                    <option value="14C">Carbon-14 (T₁/₂ = 5730 yr)</option>
                    <option value="238U">Uranium-238 (T₁/₂ = 4.47×10⁹ yr)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Sample Mass (grams):</span>
                    <span className="text-amber-400 font-bold">{sampleMassGrams} g</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="100"
                    step="0.1"
                    value={sampleMassGrams}
                    onChange={(e) => setSampleMassGrams(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Mode Q & R Controls */}
            {(activeMode === 'sim_q_fission_energy_explorer' || activeMode === 'sim_r_fusion_energy_explorer') && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Fuel Mass (grams):</span>
                    <span className="text-amber-400 font-bold">
                      {activeMode === 'sim_q_fission_energy_explorer' ? fissionMassGrams : fusionMassGrams} g
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5000"
                    step="10"
                    value={activeMode === 'sim_q_fission_energy_explorer' ? fissionMassGrams : fusionMassGrams}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (activeMode === 'sim_q_fission_energy_explorer') setFissionMassGrams(val);
                      else setFusionMassGrams(val);
                    }}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>1 g</span>
                    <span>1,000 g (1 kg)</span>
                    <span>5,000 g (5 kg)</span>
                  </div>
                </div>
              </div>
            )}

            {/* General Info Box for other modes */}
            {!['sim_a_nuclear_composition_explorer', 'sim_d_nuclear_radius_calculator', 'sim_e_nuclear_size_scaling', 'sim_g_mass_defect_calculator', 'sim_k_radioactive_decay_curve', 'sim_m_activity_calculator', 'sim_q_fission_energy_explorer', 'sim_r_fusion_energy_explorer'].includes(activeMode) && (
              <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-800 space-y-2">
                <div className="text-amber-400 font-semibold">Lab Description</div>
                <p className="text-slate-400 text-[11px]">
                  {NUCLEI_SIM_MODES.find(m => m.id === activeMode)?.shortDesc}
                </p>
                <div className="text-[10px] text-emerald-400 pt-2 border-t border-slate-800">
                  Aligned with official IISER IAT syllabus & NCERT Chapter 13.
                </div>
              </div>
            )}
          </div>

          {/* Quick reset / action footer */}
          <div className="pt-4 border-t border-slate-800 mt-4 flex items-center justify-between text-xs">
            <span className="text-[11px] text-slate-500">Physics Studio v2.0</span>
            <button
              onClick={() => {
                setSelectedZ(6);
                setSelectedA(12);
                setSliderA(27);
                setCompareA1(1);
                setCompareA2(208);
                setElapsedTime(10);
                setSampleMassGrams(1.0);
                setFissionMassGrams(1000);
                setFusionMassGrams(1000);
              }}
              className="flex items-center gap-1 text-slate-400 hover:text-amber-400 transition-colors"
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
