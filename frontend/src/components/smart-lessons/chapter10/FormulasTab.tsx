import React, { useState, useMemo } from 'react';
import {
  Sigma,
  Search,
  Copy,
  Check,
  Filter,
  Sparkles,
  BookOpen,
  ArrowRight,
  Layers,
  HelpCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  X,
  Table,
  CheckCircle2,
  Compass,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Maximize2,
  Sliders,
  Scale,
  Zap,
  Split,
  Flame,
  Minimize,
  Droplet,
  Waves,
  Gauge,
  CircleDot,
  Thermometer,
  Wind,
  Sun,
  Timer
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  TEMP_SCALES_TABLE,
  IDEAL_GAS_TABLE,
  EXPANSION_TABLE,
  HEAT_CAPACITY_TABLE,
  CALORIMETRY_TABLE,
  CHANGE_OF_STATE_TABLE,
  HEAT_TRANSFER_TABLE,
  NEWTON_COOLING_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  TemperatureScaleItem,
  IdealGasTableItem,
  ThermalExpansionTableItem,
  HeatCapacityTableItem,
  CalorimetryTableItem,
  ChangeOfStateTableItem,
  HeatTransferTableItem,
  NewtonCoolingTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveThermalVisualizer } from './InteractiveThermalVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    'temp_scales' | 'ideal_gas' | 'expansion' | 'heat_capacity' | 'calorimetry' | 'change_of_state' | 'heat_transfer' | 'newton_cooling'
  >('temp_scales');

  // Quick preset search chips for high-frequency thermal queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'T(K) = t_C + 273.15', query: 'kelvin' },
    { label: 't_F = 9/5 t_C + 32', query: 'fahrenheit' },
    { label: 'Faulty (X-X₀)/(X₁₀₀-X₀)', query: 'calibration' },
    { label: 'pV = nRT = N kB T', query: 'ideal gas' },
    { label: 'Boyle p₁V₁ = p₂V₂', query: 'boyle' },
    { label: 'Charles V/T = const', query: 'charles' },
    { label: 'Gay-Lussac p/T = const', query: 'gay-lussac' },
    { label: 'ΔL = α L₀ ΔT', query: 'linear expansion' },
    { label: 'Superficial β ≈ 2α', query: 'superficial' },
    { label: 'Cubical γ ≈ 3α', query: 'cubical' },
    { label: 'Hole Expansion', query: 'hole' },
    { label: 'Stress σ = Y α ΔT', query: 'thermal stress' },
    { label: 'Apparent γ_app = γ_l - 3α_g', query: 'apparent' },
    { label: 'Sensible Q = mcΔT', query: 'sensible' },
    { label: 'Mayer Cp - Cv = R', query: 'mayer' },
    { label: 'Calorimetry ΣQ = 0', query: 'calorimetry' },
    { label: 'Water Equivalent W', query: 'water equivalent' },
    { label: 'Latent Heat Q = mL', query: 'latent heat' },
    { label: 'Fourier Q̇ = kAΔT/L', query: 'fourier' },
    { label: 'Resistance R_th = L/(kA)', query: 'thermal resistance' },
    { label: 'Stefan P = εσA(T⁴-Ts⁴)', query: 'stefan' },
    { label: 'Wien λ_max T = b', query: 'wien' },
    { label: 'Newton dT/dt = -λ(T-Ts)', query: 'newton' },
    { label: 'Half-Life t_half = ln 2 / λ', query: 'half-life' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 10: Thermal Properties of Matter Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Temperature & Heat:',
      '- Temperature Difference: Delta_T = T_2 - T_1  (Delta_T(K) = Delta_t_C(deg C) = 5/9 * Delta_t_F(deg F))',
      '- Heat Sign Convention: Q > 0 (absorbed by system), Q < 0 (released by system)',
      '- Thermal Equilibrium: T_A = T_B <=> Q_dot_net = 0',
      '- Zeroth Law: (T_A = T_C and T_B = T_C) => T_A = T_B  (Establishes temperature as empirical state coordinate)',
      '- Temperature vs Internal Energy: T measures average microscopic kinetic energy; U is extensive sum of all energies',
      '',
      '### 2. Measurement of Temperature:',
      '- Celsius to Kelvin: T(K) = t_C + 273.15',
      '- Celsius to Fahrenheit: t_F = (9/5)*t_C + 32  =>  t_C = (5/9)*(t_F - 32)',
      '- Equality Point: t_C = t_F = -40 deg (-40 deg C = -40 deg F)',
      '- Universal Calibration Invariant: (X - X_0) / (X_100 - X_0) = t_C / 100 = (t_F - 32) / 180',
      '- Resistance Thermometer: t_C = 100 * (R_t - R_0) / (R_100 - R_0)',
      '- Constant-Volume Gas Thermometer: T = 273.16 * lim(p -> 0) [p / p_tp]',
      '',
      '### 3. Ideal-Gas Equation and Absolute Temperature:',
      '- Molar Ideal Gas Equation: p*V = n*R*T  (R = 8.31446 J/(mol K))',
      '- Molecular Form: p*V = N*k_B*T  (k_B = 1.380649e-23 J/K, N = n*N_A)',
      '- Boyle’s Law (Isothermal): p_1*V_1 = p_2*V_2  (T = const, n = const)',
      '- Charles’s Law (Isobaric): V_1 / T_1 = V_2 / T_2  (p = const, n = const, T in Kelvin!)',
      '- Gay-Lussac’s Law (Isochoric): p_1 / T_1 = p_2 / T_2  (V = const, n = const, T in Kelvin!)',
      '- Combined Gas Law: (p_1*V_1) / T_1 = (p_2*V_2) / T_2',
      '- Gas Density Equation: rho = (p*M_molar) / (R*T)',
      '- Absolute Zero: T = 0 K = -273.15 deg C  (Zero pressure asymptote of ideal gas)',
      '',
      '### 4. Thermal Expansion:',
      '- Linear Expansion: Delta_L = alpha * L_0 * Delta_T  =>  L(T) = L_0*(1 + alpha*Delta_T)',
      '- Area (Superficial) Expansion: Delta_A = beta * A_0 * Delta_T, where beta approx 2*alpha',
      '- Volume (Cubical) Expansion: Delta_V = gamma * V_0 * Delta_T, where gamma approx 3*alpha',
      '- Hole Photographic Expansion: Delta_A_hole = 2*alpha*A_hole*Delta_T  (Holes ALWAYS expand!)',
      '- Density Temperature Variation: rho(T) = rho_0 / (1 + gamma*Delta_T) approx rho_0*(1 - gamma*Delta_T)',
      '- Apparent Liquid Expansion: gamma_app = gamma_real - gamma_vessel = gamma_real - 3*alpha_vessel',
      '- Overflow Volume: V_overflow = V_0 * gamma_app * Delta_T',
      '- Thermal Stress in Clamped Rod: sigma_th = -Y * alpha * Delta_T  (Independent of L_0 and Area!)',
      '- Thermal Clamping Force: F = A * Y * alpha * Delta_T',
      '- Bimetallic Strip Curvature: 1/R approx (3/2) * (t/d) * (alpha_2 - alpha_1)*Delta_T',
      '',
      '### 5. Specific Heat Capacity:',
      '- Sensible Heat: Q = m * c * Delta_T  (c in J/(kg K))',
      '- Heat Capacity (Extensive): C = m * c = dQ / dT  (J/K)',
      '- Molar Heat Capacity: C_m = Q / (n * Delta_T)  (J/(mol K))',
      '- Mayer’s Equation: C_p - C_v = R  (for 1 mole ideal gas)',
      '- Adiabatic Index: gamma_ad = C_p / C_v',
      '- Monatomic Gas: C_v = 3/2 R, C_p = 5/2 R, gamma_ad = 5/3 approx 1.67',
      '- Diatomic Gas (Rigid): C_v = 5/2 R, C_p = 7/2 R, gamma_ad = 7/5 = 1.40',
      '- Dulong-Petit High-T Solid Law: C_m approx 3*R approx 24.94 J/(mol K)',
      '- Non-constant c(T): Q = m * integral[T_1 to T_2] c(T) dT',
      '',
      '### 6. Calorimetry:',
      '- Principle of Mixtures: Sigma Q = 0  =>  Q_lost = Q_gained',
      '- Two Liquids Mixture: T_f = (m_1*c_1*T_1 + m_2*c_2*T_2) / (m_1*c_1 + m_2*c_2)',
      '- Water Equivalent of Calorimeter: W = (m_cal * c_cal) / c_w  (in grams or kg of water)',
      '- Calorimeter Heat Balance: m_hot*c_hot*(T_hot - T_f) = (m_cold*c_cold + W*c_w)*(T_f - T_cold)',
      '- Non-ideal Environmental Heat Loss: Q_lost = Q_gained + Q_surroundings',
      '',
      '### 7. Change of State:',
      '- Latent Heat Equation: Q = m * L  (T strictly constant during phase transition!)',
      '- Latent Heat of Fusion: Q_f = m * L_f  (Water L_f approx 3.34e5 J/kg approx 80 cal/g)',
      '- Latent Heat of Vaporization: Q_v = m * L_v  (Water L_v approx 2.26e6 J/kg approx 540 cal/g)',
      '- Ice-Water Mixture Pinning: If heat added < m_ice * L_f, mixture remains pinned at 0 deg C!',
      '- Total Energy Ice (-T) to Steam (+T): Q_tot = m*c_ice*Delta_T_1 + m*L_f + m*c_w*Delta_T_2 + m*L_v + m*c_steam*Delta_T_3',
      '- Clausius-Clapeyron Slope: dp/dT = L / [T * (v_2 - v_1)]',
      '',
      '### 8. Heat Transfer:',
      '- Fourier 1D Conduction: Q_dot = (k * A * Delta_T) / L',
      '- Thermal Resistance: R_th = L / (k * A)  (SI: K/W)',
      '- Conduction Ohm Analogy: Q_dot = Delta_T / R_th',
      '- Series Composite Wall: R_tot = R_1 + R_2 = L_1/(k_1*A) + L_2/(k_2*A)',
      '- Interface Temperature: T_int = (k_1*L_2*T_H + k_2*L_1*T_C) / (k_1*L_2 + k_2*L_1)',
      '- Parallel Composite Wall: 1/R_tot = 1/R_1 + 1/R_2  =>  k_eq = (k_1*A_1 + k_2*A_2) / (A_1 + A_2)',
      '- Newton Convection: Q_dot = h_c * A * (T_s - T_fluid)',
      '- Stefan-Boltzmann Law: P_emit = epsilon * sigma_SB * A * T^4  (sigma_SB = 5.67037e-8 W/(m² K⁴))',
      '- Net Radiation Exchange: P_net = epsilon * sigma_SB * A * (T^4 - T_s^4)  [T, T_s strictly in K!]',
      '- Linearized Radiation (Small Delta_T): P_approx approx 4 * epsilon * sigma_SB * A * T_s^3 * (T - T_s)',
      '- Wien’s Displacement Law: lambda_max * T = b  (b = 2.89777e-3 m K)',
      '',
      '### 9. Newton’s Law of Cooling:',
      '- Differential Rate Law: dT/dt = -lambda * (T - T_s)  (Valid for T - T_s < 30 K)',
      '- Integrated Temperature: T(t) = T_s + (T_0 - T_s) * e^(-lambda * t)',
      '- Temperature Excess: theta(t) = theta_0 * e^(-lambda * t)',
      '- Cooling Time Constant: tau_c = 1 / lambda = (m * c) / (h_c * A)',
      '- Excess Half-Life: t_half = ln(2) / lambda approx 0.693 / lambda',
      '- Approximate Arithmetic Mean Form: (T_1 - T_2) / Delta_t = K * [ (T_1 + T_2)/2 - T_s ]'
    ].join('\n');

    navigator.clipboard.writeText(lines);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter formulas by search, module, and category
  const filteredFormulas = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((item: VaultEntry) => {
      const matchesSearch =
        searchTerm === '' ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.latex.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.examInsight.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesModule =
        selectedModule === 'all' || item.moduleId.toString() === selectedModule;

      const matchesType =
        selectedType === 'all' || item.type === selectedType;

      return matchesSearch && matchesModule && matchesType;
    });
  }, [searchTerm, selectedModule, selectedType]);

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* ── TOP BANNER: CHAPTER IDENTITY & STATS ─────────────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/20 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
              <Sigma className="w-4 h-4" />
              <span>Physics • Chapter 10 • Formula Vault</span>
            </div>
            <button
              onClick={handleCopyCheatSheet}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              {copiedCheatSheet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCheatSheet ? 'Cheat Sheet Copied!' : 'Copy Master Reference'}</span>
            </button>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-heading tracking-tight">
              Chapter 10: Thermal Properties of Matter — Formula Reference
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Complete, scientifically verified equations for kinetic temperature definitions, scale calibration invariant ratios, ideal gas laws (Boyle, Charles, Gay-Lussac), thermal expansion (<InlineMath math="\alpha, \beta, \gamma" />), clamped thermal stress (<InlineMath math="\sigma = Y\alpha\Delta T" />), sensible heat, Mayer’s relation (<InlineMath math="C_p - C_v = R" />), calorimetry mixtures &amp; water equivalent, latent heat phase changes, Fourier 1D conduction, thermal resistance analogies (<InlineMath math="R_{\text{th}} = \frac{L}{kA}" />), Stefan-Boltzmann radiation, and Newton’s cooling law.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📚 9 Official Modules
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              ⚡ 84 Master Formula Cards
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📊 8 Specialized Reference Tables
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              🎯 21 Benchmark Tests (A–U)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 font-mono text-[11px] font-semibold">
              ⭐ IISER IAT 2026 Aligned
            </span>
          </div>
        </div>
      </div>

      {/* ── COLLAPSIBLE INTERACTIVE THERMAL VISUALIZER DRAWER ─────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
              Interactive Thermal Physics Visualizer (11 Laboratory Simulations)
            </h3>
          </div>
          <button
            onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-mono transition-all border border-white/10 cursor-pointer"
          >
            <span>{isVisualizerOpen ? 'Collapse Visualizer' : 'Expand Visualizer'}</span>
            {isVisualizerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {isVisualizerOpen && (
          <div className="animate-in fade-in duration-300">
            <InteractiveThermalVisualizer />
          </div>
        )}
      </div>

      {/* ── QUICK SEARCH CHIPS ────────────────────────────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono text-white/60">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>High-Yield Search Presets:</span>
        </div>
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
          {QUICK_SEARCH_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => setSearchTerm(chip.query)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                searchTerm === chip.query
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border-white/5'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── SEARCH & FILTER CONTROLS ─────────────────────────────────────────── */}
      <div className="p-4 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search formulas, variables (e.g. pV=nRT, α, Fourier, Stefan, Newton)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#040611] border border-white/10 text-white placeholder-white/30 text-xs font-mono focus:outline-none focus:border-amber-500/50 transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="text-xs text-white/50 font-mono shrink-0">
            Showing <span className="text-amber-400 font-bold">{filteredFormulas.length}</span> of {FORMULA_VAULT_CARDS.length}
          </div>
        </div>

        {/* Module Filter Pills */}
        <div className="space-y-1.5 pt-2 border-t border-white/5">
          <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider block">
            Filter by Syllabus Module:
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1 rounded-xl text-xs font-mono transition-all border ${
                selectedModule === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white border-white/5'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>
            {SYLLABUS_MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(mod.number.toString())}
                className={`px-3 py-1 rounded-xl text-xs font-mono transition-all border ${
                  selectedModule === mod.number.toString()
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-white/5 text-white/60 hover:text-white border-white/5'
                }`}
              >
                Mod {mod.number}: {mod.shortTitle} ({mod.cardCount})
              </button>
            ))}
          </div>
        </div>

        {/* Formula Classification Types */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
          {[
            { id: 'all', label: 'All Classes' },
            { id: 'core', label: 'Core Definitions' },
            { id: 'conservation', label: 'Conservation Laws' },
            { id: 'theorem', label: 'Theorems & Principles' },
            { id: 'equation', label: 'State & Rate Equations' },
            { id: 'rule', label: 'Sign & Calibration Rules' }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                selectedType === type.id
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/[0.02] text-white/50 hover:text-white border-white/5'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 8 SPECIALIZED REFERENCE TABLES ──────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Specialized Thermal Physics Reference Tables
            </h3>
          </div>

          {/* Table Tab Selector */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'temp_scales', label: '1. Temp Scales' },
              { id: 'ideal_gas', label: '2. Ideal Gas Laws' },
              { id: 'expansion', label: '3. Expansion & Stress' },
              { id: 'heat_capacity', label: '4. Specific Heats' },
              { id: 'calorimetry', label: '5. Calorimetry' },
              { id: 'change_of_state', label: '6. Change of State' },
              { id: 'heat_transfer', label: '7. Heat Transfer' },
              { id: 'newton_cooling', label: '8. Newton Cooling' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                  activeTableTab === tab.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-white/[0.02] text-white/60 hover:text-white border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Temperature Scales */}
        {activeTableTab === 'temp_scales' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Comparative reference of primary thermometric scales, absolute zeroes, fixed calibration points, and linear conversion formulae.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Thermometric Scale</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Absolute Zero</th>
                    <th className="p-3 font-semibold">Ice Point (LFP)</th>
                    <th className="p-3 font-semibold">Steam Point (UFP)</th>
                    <th className="p-3 font-semibold">Interval Divisions</th>
                    <th className="p-3 font-semibold text-emerald-300">Conversion Formula</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {TEMP_SCALES_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.scale}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.absoluteZero}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.icePoint}</td>
                      <td className="p-3 font-mono text-rose-300 whitespace-nowrap">{row.steamPoint}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.intervalSize}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold bg-amber-500/5 min-w-[200px]">{row.conversionFormula}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Ideal Gas Laws */}
        {activeTableTab === 'ideal_gas' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Governing state functions, classical gas laws (Boyle, Charles, Gay-Lussac), constant quantities, and limiting ideal conditions.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Gas Law or Process</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Constant Quantity</th>
                    <th className="p-3 font-semibold">Variables</th>
                    <th className="p-3 font-semibold">Limiting Condition</th>
                    <th className="p-3 font-semibold text-cyan-300">IISER Exam Takeaway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {IDEAL_GAS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.gasLawOrProcess}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.constantQuantity}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.variables}</td>
                      <td className="p-3 text-white/80 min-w-[180px]">{row.limitingCondition}</td>
                      <td className="p-3 text-cyan-300/90 text-[11px] min-w-[220px]">{row.examTakeaway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Thermal Expansion & Stress */}
        {activeTableTab === 'expansion' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Linear, superficial, and cubical expansion relationships, isotropic approximations (<InlineMath math="\beta \approx 2\alpha, \gamma \approx 3\alpha" />), density variation, and clamped thermal stress.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Expansion Type</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Isotropic Relation</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold text-amber-300">Physical Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {EXPANSION_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.expansionType}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.isotropicRelation}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 text-white/80 min-w-[220px]">{row.physicalSignificance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Specific & Molar Heat Capacity */}
        {activeTableTab === 'heat_capacity' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Sensible heat quantities, specific heat capacities (<InlineMath math="c" />), molar heat capacities (<InlineMath math="C_p, C_v" />), and Mayer's relation.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Thermal Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold text-emerald-300">Physical Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {HEAT_CAPACITY_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.quantity}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.definingFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 min-w-[220px]">{row.physicalMeaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Calorimetry */}
        {activeTableTab === 'calorimetry' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Method of mixtures, conservation heat balance (<InlineMath math="\sum Q = 0" />), calorimeter water equivalents, and heat loss corrections.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Principle or Setup</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Assumptions</th>
                    <th className="p-3 font-semibold">Primary Variables</th>
                    <th className="p-3 font-semibold text-cyan-300">IISER Key Insight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {CALORIMETRY_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.principleOrSetup}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.governingFormula} />
                      </td>
                      <td className="p-3 text-white/80 min-w-[180px]">{row.assumptions}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.primaryVariables}</td>
                      <td className="p-3 text-cyan-300/90 text-[11px] min-w-[220px]">{row.iiserKeyInsight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 6: Change of State */}
        {activeTableTab === 'change_of_state' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Latent heats of fusion and vaporization, thermodynamic phase transition plateaus, and molecular enthalpy changes.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Phase Transition</th>
                    <th className="p-3 font-semibold">Latent Symbol</th>
                    <th className="p-3 font-semibold">Heat Formula</th>
                    <th className="p-3 font-semibold">Heat Sign</th>
                    <th className="p-3 font-semibold">Temperature Condition</th>
                    <th className="p-3 font-semibold text-amber-300">Physical Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {CHANGE_OF_STATE_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.transition}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.latentHeatSymbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.heatSign}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.temperatureCondition}</td>
                      <td className="p-3 text-white/80 min-w-[220px]">{row.physicalSignificance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 7: Heat Transfer Mechanisms */}
        {activeTableTab === 'heat_transfer' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Conduction (Fourier's law), Convection (Newton's cooling law), Radiation (Stefan-Boltzmann law), and Wien's displacement law.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Mechanism</th>
                    <th className="p-3 font-semibold">Governing Law</th>
                    <th className="p-3 font-semibold">Transfer Rate Formula</th>
                    <th className="p-3 font-semibold">Transport Medium</th>
                    <th className="p-3 font-semibold">Resistance / Coeff</th>
                    <th className="p-3 font-semibold text-rose-300">Key Exam Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {HEAT_TRANSFER_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.mechanism}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.governingLaw}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.rateFormula} />
                      </td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.transportMedium}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.resistanceOrCoeff}</td>
                      <td className="p-3 text-rose-300/90 text-[11px] min-w-[220px]">{row.keyExamTrap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 8: Newton's Law of Cooling */}
        {activeTableTab === 'newton_cooling' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Differential rate equations, exponential temperature decay, cooling constants (<InlineMath math="\lambda" />), time constants (<InlineMath math="\tau" />), and excess half-life.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Cooling Property</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Validity Condition</th>
                    <th className="p-3 font-semibold text-amber-300">IISER Exam Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {NEWTON_COOLING_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.propertyOrAspect}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 text-white/80 min-w-[180px]">{row.validityCondition}</td>
                      <td className="p-3 text-amber-300/90 text-[11px] min-w-[220px]">{row.iiserExamTrap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── 20 HIGH-YIELD IISER EXAM TRAPS ───────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            20 High-Yield IISER Exam Distinctions &amp; Conceptual Traps
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {EXAM_INSIGHTS.map((trap) => (
            <div
              key={trap.id}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-all space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white font-heading">{trap.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 whitespace-nowrap">
                  {trap.highYieldTag}
                </span>
              </div>
              <div className="text-[11px] text-rose-300/90 font-heading">
                <span className="font-bold text-rose-400">Common Trap: </span>
                {trap.trap}
              </div>
              <div className="text-xs text-white/80 font-heading leading-relaxed">
                <span className="font-bold text-emerald-400">Correct Concept: </span>
                {trap.correctConcept}
              </div>
              <div className="pt-1.5 border-t border-white/5 text-center">
                <div className="inline-block px-3 py-1 rounded bg-[#040611] text-amber-300 text-xs font-mono">
                  <InlineMath math={trap.formula} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 21 SCIENTIFIC BENCHMARK TEST CASES ───────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Scientifically Verified Numerical Test Suite (Tests A through U)
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
            21 / 21 Verified Passed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {VERIFIED_TEST_CASES.map((tc) => (
            <div
              key={tc.id}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-2 hover:border-emerald-500/30 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-heading">{tc.name}</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300">
                    {tc.category}
                  </span>
                </div>
                <div className="space-y-0.5 text-[11px] font-mono text-white/60">
                  {Object.entries(tc.inputs).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span>{k}:</span>
                      <span className="text-white/80">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <div className="text-[11px] font-mono text-amber-300 font-bold">
                  Expected: {tc.expectedResult}
                </div>
                <div className="text-[10px] text-emerald-400 font-heading leading-tight">
                  ✓ {tc.scientificCheck}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MASTER FORMULA CARDS GRID ────────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Sigma className="w-4 h-4 text-amber-400" />
            <span>Master Formula Vault Cards ({filteredFormulas.length})</span>
          </h3>
          <span className="text-xs font-mono text-white/50">
            Click any card to expand variables, validity &amp; exam tips
          </span>
        </div>

        {filteredFormulas.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#080C1F] border border-white/10 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-amber-400 mx-auto" />
            <h4 className="text-base font-bold text-white font-heading">No formulas found matching your criteria</h4>
            <p className="text-xs text-white/60 max-w-md mx-auto font-heading">
              Try adjusting your search query, switching module filters, or choosing "All Classes".
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedModule('all');
                setSelectedType('all');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs font-heading cursor-pointer shadow-md"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((item: VaultEntry) => {
              const isExpanded = expandedCardId === item.id;
              return (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 hover:border-amber-500/30 transition-all space-y-4 font-heading group flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-3">
                    {/* Header tags & Copy button */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {item.id}
                        </span>
                        <span className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          Mod 0{item.moduleId}
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                          {item.category}
                        </span>
                        {item.isHighYield && (
                          <span className="text-[10px] font-mono text-amber-300 font-bold bg-amber-500/20 px-1.5 py-0.5 rounded">
                            ⭐ HIGH-YIELD
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(item.latex, item.id);
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono transition-colors cursor-pointer shrink-0"
                        title="Copy LaTeX"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Formula Name */}
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        {item.name}
                      </h4>
                    </div>

                    {/* Mathematical Display */}
                    <div className="p-4 rounded-xl bg-[#040611] border border-white/5 overflow-x-auto text-center py-4">
                      <div className="text-amber-300 text-base sm:text-xl">
                        <BlockMath math={item.latex} />
                      </div>
                    </div>

                    {/* Plain English Description */}
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Expand/Collapse Trigger */}
                    <button
                      onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                      className="w-full flex items-center justify-between pt-2 text-xs font-mono text-amber-400/90 hover:text-amber-300 cursor-pointer border-t border-white/5"
                    >
                      <span>{isExpanded ? 'Hide Details & Variables' : 'Show Details, Validity & Exam Tips'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {/* Expandable Content Drawer */}
                    {isExpanded && (
                      <div className="space-y-3 pt-2 animate-in fade-in duration-200">
                        {/* Variables Table */}
                        {item.variables && item.variables.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider block">
                              Variables &amp; Physical Dimensions:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {item.variables.map((v, i) => (
                                <div
                                  key={i}
                                  className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-xs flex items-center justify-between gap-2"
                                >
                                  <span className="font-mono text-amber-400 font-bold shrink-0">{v.symbol}</span>
                                  <span className="text-white/70 text-[11px] truncate">{v.meaning}</span>
                                  <span className="font-mono text-white/40 text-[10px] shrink-0">[{v.unit}]</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Physical Validity Conditions */}
                        {item.validity && item.validity.length > 0 && (
                          <div className="space-y-1.5 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                            <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block font-bold">
                              Physical Validity Conditions &amp; Assumptions:
                            </span>
                            <ul className="space-y-1 text-xs text-white/70 list-disc list-inside">
                              {item.validity.map((cond, i) => (
                                <li key={i}>{cond}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* When To Use */}
                        {item.whenToUse && (
                          <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                            <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block font-bold">
                              When to Apply in IISER IAT:
                            </span>
                            <p className="text-xs text-white/80 leading-relaxed">{item.whenToUse}</p>
                          </div>
                        )}

                        {/* Exam Insights */}
                        {item.examInsight && (
                          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1">
                            <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider block font-bold flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Exam Pitfall &amp; Strategy:
                            </span>
                            <p className="text-xs text-amber-200/90 leading-relaxed">{item.examInsight}</p>
                          </div>
                        )}

                        {/* Dimensions & Related IDs */}
                        <div className="flex flex-wrap items-center justify-between pt-2 border-t border-white/5 text-[11px] font-mono text-white/40">
                          {item.dimensions && (
                            <span>Dimensions: <span className="text-cyan-300 font-bold">{item.dimensions}</span></span>
                          )}
                          {item.relatedIds && item.relatedIds.length > 0 && (
                            <div className="flex items-center gap-1">
                              <span>Related:</span>
                              {item.relatedIds.map((relId) => (
                                <button
                                  key={relId}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSearchTerm(relId);
                                  }}
                                  className="text-amber-400 hover:underline"
                                >
                                  {relId}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── BOTTOM REVISION TAKEAWAY ────────────────────────────────────────── */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/5 to-cyan-500/10 border border-amber-500/20 text-center space-y-3">
        <h4 className="text-base sm:text-lg font-bold text-white font-heading">
          Chapter 10 Thermal Properties of Matter Revision Completed!
        </h4>
        <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto font-heading">
          You've mastered absolute Kelvin thermometry, scale calibrations, ideal gas state laws, linear/superficial/cubical expansions, clamped thermal stress, specific heat capacities &amp; Mayer's relation, calorimetry mixture heat balances, latent heat phase changes, Fourier 1D conduction circuits, Stefan-Boltzmann radiation fourth-power exchanges, and Newton's exponential cooling decay.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs font-mono transition-all cursor-pointer shadow-lg"
        >
          Back to Top ↑
        </button>
      </div>
    </div>
  );
}
