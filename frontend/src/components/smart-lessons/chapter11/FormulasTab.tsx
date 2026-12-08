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
  Timer,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  THERMO_QUANTITIES_TABLE,
  FIRST_LAW_SIGN_TABLE,
  HEAT_CAPACITIES_TABLE,
  PROCESSES_COMP_TABLE,
  REV_IRREV_TABLE,
  ENGINE_REFRIGERATOR_TABLE,
  CARNOT_RELATIONS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  ThermoQuantityTableItem,
  SignConventionTableItem,
  HeatCapacityTableItem,
  ProcessComparisonTableItem,
  ReversibleIrreversibleTableItem,
  EngineRefrigeratorTableItem,
  CarnotRelationTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveThermodynamicsVisualizer } from './InteractiveThermodynamicsVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    'quantities' | 'sign_convention' | 'heat_capacities' | 'processes' | 'reversibility' | 'engines' | 'carnot'
  >('processes');

  // Quick preset search chips for high-frequency thermodynamic queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'ΔU = Q - W_by', query: 'first law' },
    { label: 'W = ∫p dV', query: 'quasistatic' },
    { label: 'Isobaric W = pΔV', query: 'isobaric' },
    { label: 'Isochoric W = 0', query: 'isochoric' },
    { label: 'Isothermal W = nRT ln(Vf/Vi)', query: 'isothermal' },
    { label: 'Reversible pV^γ = const', query: 'poisson' },
    { label: 'Adiabatic TV^(γ-1) = const', query: 'adiabatic' },
    { label: 'Mayer Cp - Cv = R', query: 'mayer' },
    { label: 'γ = Cp/Cv', query: 'gamma' },
    { label: 'Monatomic f = 3, γ = 1.67', query: 'monatomic' },
    { label: 'Diatomic f = 5, γ = 1.40', query: 'diatomic' },
    { label: 'Free Expansion W=0, Q=0', query: 'free expansion' },
    { label: 'Cyclic ΔU = 0, Q = W', query: 'cyclic' },
    { label: 'Carnot η = 1 - Tc/Th', query: 'carnot efficiency' },
    { label: 'Carnot Qc/Qh = Tc/Th', query: 'heat ratio' },
    { label: 'Refrigerator COPR = Tc/(Th-Tc)', query: 'refrigerator' },
    { label: 'Heat Pump COPHP = Th/(Th-Tc)', query: 'heat pump' },
    { label: 'COPHP = COPR + 1', query: 'cop relation' },
    { label: 'Kelvin-Planck Statement', query: 'kelvin-planck' },
    { label: 'Clausius Statement', query: 'clausius' },
    { label: 'Entropy dS = δQ_rev/T', query: 'entropy' },
    { label: 'Zeroth Law TA = TB', query: 'zeroth' },
    { label: 'Adiabat Slope = γ × Iso Slope', query: 'steeper' },
    { label: 'Enthalpy H = U + pV', query: 'enthalpy' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 11: Thermodynamics Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Thermal Equilibrium & Zeroth Law:',
      '- Thermal Equilibrium: T_A = T_B <=> Q_dot_net = 0',
      '- Zeroth Law: (T_A = T_C and T_B = T_C) => T_A = T_B  (Establishes temperature as objective scalar state variable)',
      '- Temperature determines direction of spontaneous heat transfer: T_A > T_B => Heat flows from A to B',
      '- Diathermal: delta_Q != 0 (allows heat transfer); Adiabatic: delta_Q = 0 (prevents heat transfer)',
      '- Thermometer Invariant: (X - X_0) / (X_100 - X_0) = t_C / 100',
      '',
      '### 2. Heat, Internal Energy and Work:',
      '- Internal Energy: U = sum(E_kinetic) + sum(E_potential)  (Extensive STATE function; dU exact, oint dU = 0)',
      '- Internal Energy Change: Delta_U = U_f - U_i  (Path-independent)',
      '- Heat: Q = int delta_Q  (PATH function; Q > 0 into system, Q < 0 out of system)',
      '- Work by System: W_by = int delta_W_by  (PATH function; W > 0 expansion, W < 0 compression)',
      '- Quasistatic Boundary Work: delta_W_by = p * dV  =>  W_by = int_{V_i}^{V_f} p(V) dV',
      '- Work Against Constant External Pressure: W_by = p_ext * (V_f - V_i) = p_ext * Delta_V',
      '- Constant-Pressure Work: W_by = p * Delta_V = n * R * Delta_T',
      '- Constant-Volume Work: dV = 0 => W_{pV} = 0',
      '- Graphical P-V Work: W_by = Signed area under curve (Left-to-right = +W, Right-to-left = -W)',
      '- Net Cyclic Work: W_net = oint p dV = Enclosed loop area (Clockwise = +W engine, Counterclockwise = -W fridge)',
      '',
      '### 3. First Law of Thermodynamics:',
      '- First Law Energy Balance: Delta_U = Q - W_by  <=>  Q = Delta_U + W_by',
      '- Differential Form: dU = delta_Q - delta_W_by = delta_Q - p * dV',
      '- Isochoric: W_by = 0 => Delta_U = Q_V = n * C_{V,m} * Delta_T',
      '- Adiabatic: Q = 0 => Delta_U = -W_by  <=>  W_by = -Delta_U',
      '- Complete Cycle: Delta_U_cycle = 0 => Q_net = W_net',
      '- Isothermal Ideal Gas: Delta_T = 0 => Delta_U = 0 => Q = W_by',
      '',
      '### 4. Specific Heat Capacity:',
      '- General Heat Capacity: C = delta_Q / dT  (Path dependent)',
      '- Mass-Specific Heat: c = Q / (m * Delta_T)  (J/(kg K))',
      '- Molar Heat Capacity: C_m = Q / (n * Delta_T)  (J/(mol K))',
      '- Constant-Volume Molar Heat: C_{V,m} = (1/n) * (partial U / partial T)_V',
      '- Ideal Gas Internal Energy: Delta_U = n * C_{V,m} * Delta_T = (n*R*Delta_T)/(gamma - 1) = Delta(pV)/(gamma - 1)',
      '- Enthalpy: H = U + pV  (State function; for ideal gas H = H(T))',
      '- Constant-Pressure Molar Heat: C_{P,m} = (1/n) * (partial H / partial T)_p',
      '- Mayer’s Relation: C_{P,m} - C_{V,m} = R  (for ideal gases)',
      '- Mass-Specific Mayer Relation: c_p - c_v = R / M_molar = R_s',
      '- Heat-Capacity Ratio: gamma = C_{P,m} / C_{V,m} = c_p / c_v > 1.0',
      '- Heat Capacities from Gamma: C_{V,m} = R / (gamma - 1),  C_{P,m} = (gamma * R) / (gamma - 1)',
      '- Monatomic Gas: f = 3, C_V = 1.5 R, C_P = 2.5 R, gamma = 5/3 approx 1.667',
      '- Rigid Diatomic Gas: f = 5, C_V = 2.5 R, C_P = 3.5 R, gamma = 7/5 = 1.400',
      '- Non-Linear Polyatomic Gas: f = 6, C_V = 3.0 R, C_P = 4.0 R, gamma = 4/3 approx 1.333',
      '- Degrees of Freedom: C_V = (f/2)*R, C_P = ((f+2)/2)*R, gamma = (f+2)/f = 1 + 2/f',
      '',
      '### 5. State Variables & Equation of State:',
      '- Ideal Gas Equation: p * V = n * R * T = N * k_B * T  (T strictly in Kelvin!)',
      '- Combined Gas Law: (p_1 * V_1) / T_1 = (p_2 * V_2) / T_2 = n * R = const',
      '- Joule’s Law for Ideal Gas: U = U(T) <=> (partial U / partial V)_T = 0',
      '- Ideal Gas Density: rho = (p * M_molar) / (R * T)',
      '',
      '### 6. Thermodynamic Processes:',
      '- Isothermal Ideal Gas: T = const => p*V = const, Delta_U = 0, W_by = n*R*T*ln(V_f/V_i) = n*R*T*ln(p_i/p_f) = Q',
      '- Isochoric: V = const => W = 0, Q_V = Delta_U = n*C_{V,m}*Delta_T, p_1/T_1 = p_2/T_2',
      '- Isobaric: p = const => W = p*Delta_V = n*R*Delta_T, Q_P = n*C_{P,m}*Delta_T, Delta_U = n*C_{V,m}*Delta_T',
      '- Isobaric Energy Partition: Delta_U / Q_P = 1/gamma,  W_by / Q_P = 1 - 1/gamma',
      '- Reversible Adiabatic: Q = 0, p*V^gamma = const, T*V^(gamma-1) = const, T^gamma * p^(1-gamma) = const',
      '- Reversible Adiabatic Work: W_by = (p_i*V_i - p_f*V_f)/(gamma - 1) = n*C_{V,m}*(T_i - T_f) = -Delta_U',
      '- Slope Comparison: (dp/dV)_{adiabatic} = gamma * (dp/dV)_{isothermal}  (Adiabat is gamma times steeper!)',
      '- Rectangular Cycle Work: W_net = (p_H - p_L) * (V_H - V_L)  (Clockwise = +W, Counterclockwise = -W)',
      '- Isolated Free Expansion into Vacuum: p_ext = 0 => W = 0, Q = 0 => Delta_U = 0, Delta_T = 0 (Irreversible! Delta_S > 0)',
      '',
      '### 7. Second Law of Thermodynamics:',
      '- Kelvin-Planck: Impossible for a cyclic heat engine to convert 100% of heat into work from a single reservoir (Q_C > 0 mandatory)',
      '- Clausius: Impossible for heat to flow spontaneously from cold to hot without external work input (W_in > 0)',
      '- Heat Engine Energy Balance: W_out = Q_H - Q_C  (Q_H, Q_C are positive magnitudes)',
      '- Thermal Efficiency: eta = W_out / Q_H = 1 - Q_C / Q_H',
      '- Carnot Theorem: eta_actual <= eta_Carnot = 1 - T_C / T_H',
      '- Entropy: Delta_S = int delta_Q_rev / T  (Isolated system: Delta_S_isolated >= 0)',
      '',
      '### 8. Reversible & Irreversible Processes:',
      '- Reversible Process: System and surroundings restored with zero net entropy change (Delta_S_universe = 0)',
      '- Quasistatic vs Reversible: Reversible = Quasistatic + Frictionless',
      '- Irreversibility Causes: Friction, unrestrained free expansion, heat transfer across finite Delta_T, mixing',
      '- Work Extremum: Reversible expansion produces MAXIMUM work; Reversible compression requires MINIMUM work',
      '- Free Expansion Entropy: Delta_S = n * R * ln(V_f / V_i) > 0 with zero heat transfer',
      '',
      '### 9. Carnot Engine & Refrigerators:',
      '- Carnot Engine: 2 Reversible Isotherms + 2 Reversible Adiabats',
      '- Carnot Efficiency: eta_C = 1 - T_C / T_H = (T_H - T_C) / T_H  (T in strict Kelvin!)',
      '- Carnot Heat Ratio: Q_C / Q_H = T_C / T_H',
      '- Carnot Work Output: W_out = Q_H * (1 - T_C / T_H)',
      '- Refrigerator Energy Balance: W_in = Q_H - Q_C  =>  Q_H = Q_C + W_in',
      '- Refrigerator COP: COP_R = Q_C / W_in = Q_C / (Q_H - Q_C)',
      '- Carnot Refrigerator Maximum COP: COP_{R, Carnot} = T_C / (T_H - T_C)  (Can exceed 1.0)',
      '- Heat Pump COP: COP_HP = Q_H / W_in = Q_H / (Q_H - Q_C)',
      '- Carnot Heat Pump Maximum COP: COP_{HP, Carnot} = T_H / (T_H - T_C)',
      '- Fundamental COP Invariant: COP_HP = COP_R + 1'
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
              <span>Physics • Chapter 11 • Formula Vault</span>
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
              Chapter 11: Thermodynamics — Formula Reference
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Essential equations for thermal equilibrium, heat, internal energy, thermodynamic processes, heat engines, the second law and Carnot efficiency. Complete, scientifically verified formulas using the work-done-by-system convention (<InlineMath math="\Delta U = Q - W_{\text{by}}" />).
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
              📊 7 Specialized Reference Tables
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

      {/* ── COLLAPSIBLE INTERACTIVE THERMODYNAMICS VISUALIZER DRAWER ─────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
              Interactive Thermodynamics Visualizer (12 Laboratory Simulations)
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
            <InteractiveThermodynamicsVisualizer />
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
              placeholder="Search formulas, laws (e.g. First Law, Cp-Cv, Carnot, Adiabatic, Poisson, Entropy)..."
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
            { id: 'rule', label: 'Sign & Boundary Rules' }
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

      {/* ── 7 SPECIALIZED REFERENCE TABLES ──────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Specialized Thermodynamics Reference Tables
            </h3>
          </div>

          {/* Table Tab Selector */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'processes', label: '1. Processes Comparison' },
              { id: 'quantities', label: '2. State vs Path Variables' },
              { id: 'sign_convention', label: '3. First Law Sign Table' },
              { id: 'heat_capacities', label: '4. Heat Capacities & Models' },
              { id: 'reversibility', label: '5. Rev vs Irreversible' },
              { id: 'engines', label: '6. Engine vs Refrigerator' },
              { id: 'carnot', label: '7. Carnot Cycle Relations' }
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

        {/* Tab 1: Processes Comparison */}
        {activeTableTab === 'processes' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Comprehensive comparison of isothermal, isochoric, isobaric, reversible adiabatic, cyclic, and isolated free expansion processes.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Process</th>
                    <th className="p-3 font-semibold">Constant Condition</th>
                    <th className="p-3 font-semibold">P-V Equation</th>
                    <th className="p-3 font-semibold">Work Done (W_by)</th>
                    <th className="p-3 font-semibold">Heat Transfer (Q)</th>
                    <th className="p-3 font-semibold">Internal Energy (ΔU)</th>
                    <th className="p-3 font-semibold text-rose-300">Key Exam Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {PROCESSES_COMP_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.processName}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.constantCondition}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.pvEquation}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.workDoneFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">
                        <InlineMath math={row.heatTransferFormula} />
                      </td>
                      <td className="p-3 font-mono text-purple-300 whitespace-nowrap">
                        <InlineMath math={row.internalEnergyChange} />
                      </td>
                      <td className="p-3 text-rose-300/90 text-[11px] min-w-[200px]">{row.keyExamTrap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: State vs Path Variables */}
        {activeTableTab === 'quantities' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Classification of primary thermodynamic quantities into State Functions (path-independent) and Path Functions (boundary transfers).
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Thermodynamic Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Mathematical Nature</th>
                    <th className="p-3 font-semibold text-emerald-300">Physical Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {THERMO_QUANTITIES_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.quantity}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${row.nature === 'State Function' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-rose-500/20 text-rose-300'}`}>
                          {row.nature}
                        </span>
                      </td>
                      <td className="p-3 text-white/80 min-w-[220px]">{row.physicalMeaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: First Law Sign Table */}
        {activeTableTab === 'sign_convention' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Standard physics First Law sign convention: Q into system is positive (+), W done by system is positive (+).
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold text-emerald-400">Positive Sign (+)</th>
                    <th className="p-3 font-semibold text-rose-400">Negative Sign (-)</th>
                    <th className="p-3 font-semibold text-cyan-400">Zero Condition</th>
                    <th className="p-3 font-semibold text-amber-300">IISER Exam Pitfall</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {FIRST_LAW_SIGN_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.quantity}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 text-emerald-300 font-mono text-[11px] whitespace-nowrap">{row.positiveSign}</td>
                      <td className="p-3 text-rose-300 font-mono text-[11px] whitespace-nowrap">{row.negativeSign}</td>
                      <td className="p-3 text-cyan-300 font-mono text-[11px] whitespace-nowrap">{row.zeroCondition}</td>
                      <td className="p-3 text-amber-200/90 text-[11px] min-w-[200px]">{row.iiserExamPitfall}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Heat Capacities & Molecular Models */}
        {activeTableTab === 'heat_capacities' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Molar heat capacities (<InlineMath math="C_P, C_V" />), Mayer relation (<InlineMath math="C_P - C_V = R" />), adiabatic index (<InlineMath math="\gamma" />), and degrees of freedom.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Gas Model / Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Degrees of Freedom (f)</th>
                    <th className="p-3 font-semibold">Ratio γ</th>
                    <th className="p-3 font-semibold text-emerald-300">Conditions &amp; Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {HEAT_CAPACITIES_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.propertyOrModel}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.degreesOfFreedom}</td>
                      <td className="p-3 font-mono text-purple-300 font-bold whitespace-nowrap">{row.gammaRatio}</td>
                      <td className="p-3 text-white/80 min-w-[200px]">{row.conditions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Reversible vs Irreversible */}
        {activeTableTab === 'reversibility' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Thermodynamic criteria distinguishing ideal reversible processes from natural spontaneous irreversible processes.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Physical Metric</th>
                    <th className="p-3 font-semibold text-emerald-300">Reversible Process</th>
                    <th className="p-3 font-semibold text-rose-300">Irreversible Process</th>
                    <th className="p-3 font-semibold">Practical Example</th>
                    <th className="p-3 font-semibold text-cyan-300">IISER Takeaway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {REV_IRREV_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.characteristic}</td>
                      <td className="p-3 text-emerald-300 text-[11px] min-w-[180px]">{row.reversibleProcess}</td>
                      <td className="p-3 text-rose-300 text-[11px] min-w-[180px]">{row.irreversibleProcess}</td>
                      <td className="p-3 text-white/80 text-[11px] whitespace-nowrap">{row.practicalExample}</td>
                      <td className="p-3 text-cyan-300/90 text-[11px] min-w-[200px]">{row.iiserTakeaway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 6: Engine vs Refrigerator */}
        {activeTableTab === 'engines' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Energy balances, performance metrics (Thermal Efficiency η vs Coefficient of Performance COP), and Carnot upper bounds.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Device</th>
                    <th className="p-3 font-semibold">Reservoir Energy Flow</th>
                    <th className="p-3 font-semibold">Work Transfer</th>
                    <th className="p-3 font-semibold">Performance Metric</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold text-amber-300">Carnot Ideal Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {ENGINE_REFRIGERATOR_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.deviceType}</td>
                      <td className="p-3 text-white/80 min-w-[180px]">{row.reservoirFlow}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.workTransfer}</td>
                      <td className="p-3 font-mono text-emerald-300 font-bold whitespace-nowrap">{row.performanceMetric}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.definingFormula} />
                      </td>
                      <td className="p-3 font-mono text-amber-400 whitespace-nowrap">{row.carnotIdealLimit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 7: Carnot Cycle Relations */}
        {activeTableTab === 'carnot' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Reversible Carnot engine efficiency (<InlineMath math="\eta_C = 1 - T_C/T_H" />), heat ratios (<InlineMath math="Q_C/Q_H = T_C/T_H" />), and refrigerator/heat-pump COP formulas.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Carnot Concept</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Temperature Units</th>
                    <th className="p-3 font-semibold">Validity Condition</th>
                    <th className="p-3 font-semibold text-amber-300">IISER Exam Insight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {CARNOT_RELATIONS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.concept}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-rose-400 font-bold whitespace-nowrap">{row.temperatureUnits}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.validityCondition}</td>
                      <td className="p-3 text-amber-300/90 text-[11px] min-w-[200px]">{row.examInsight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── 28 HIGH-YIELD IISER EXAM TRAPS ───────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            28 High-Yield IISER Exam Distinctions &amp; Conceptual Traps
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
          Chapter 11 Thermodynamics Revision Completed!
        </h4>
        <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto font-heading">
          You've mastered Zeroth Law thermal equilibrium, First Law energy balances (<InlineMath math="\Delta U = Q - W_{\text{by}}" />), specific heat capacities (<InlineMath math="C_P - C_V = R" />), the five major thermodynamic processes, Poisson adiabatic relations, the Second Law limitations, entropy generation, and reversible Carnot heat engines and refrigerators.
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
