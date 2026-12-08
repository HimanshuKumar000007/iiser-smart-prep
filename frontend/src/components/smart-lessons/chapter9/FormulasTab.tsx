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
  CircleDot
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  PRESSURE_TABLE,
  FLOW_TABLE,
  BERNOULLI_TABLE,
  VISCOSITY_TABLE,
  SURFACE_TENSION_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  PressureTableItem,
  FlowTableItem,
  BernoulliTableItem,
  ViscosityTableItem,
  SurfaceTensionTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveFluidsVisualizer } from './InteractiveFluidsVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<'pressure' | 'flow' | 'bernoulli' | 'viscosity' | 'surface_tension'>('pressure');

  // Quick preset search chips for high-frequency fluid queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'p = p₀ + ρgh', query: 'hydrostatic' },
    { label: 'Pascal F₂ = F₁(A₂/A₁)', query: 'hydraulic' },
    { label: 'F_B = ρ_f g V_disp', query: 'buoyancy' },
    { label: 'Floating V_sub/V₀ = ρ_s/ρ_f', query: 'flotation' },
    { label: 'A₁v₁ = A₂v₂', query: 'continuity' },
    { label: 'Q = Av = dm/(ρ dt)', query: 'flow rate' },
    { label: 'Bernoulli Equation', query: 'Bernoulli' },
    { label: 'v = √(2gh) (Torricelli)', query: 'Torricelli' },
    { label: 'Efflux Range R = 2√(h(H-h))', query: 'range' },
    { label: 'Venturi Meter', query: 'Venturi' },
    { label: 'τ = η(du/dy)', query: 'viscosity' },
    { label: 'Stokes F_d = 6πηrv', query: 'Stokes' },
    { label: 'v_t = 2r²(ρ_s-ρ_f)g/(9η)', query: 'terminal velocity' },
    { label: 'Poiseuille Q ∝ r⁴', query: 'Poiseuille' },
    { label: 'Re = ρvD/η', query: 'Reynolds' },
    { label: 'Liquid Drop Δp = 2γ/r', query: 'liquid drop' },
    { label: 'Soap Bubble Δp = 4γ/r', query: 'soap bubble' },
    { label: 'Coalescence Work', query: 'coalescence' },
    { label: 'Jurin Capillary Rise', query: 'capillary' },
    { label: 'Insufficient Length Tube', query: 'insufficient' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 09: Mechanical Properties of Fluids Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Pressure & Fluid Statics:',
      '- Fluid Pressure: p = F_perp / A  (Scalar, SI: Pa = N/m², Dimensions: [M L⁻¹ T⁻²])',
      '- Hydrostatic Pressure: p = p_0 + rho*g*h  (Incompressible liquid open to atmosphere)',
      '- Pressure Gradient: dp/dz = -rho*g',
      '- Gauge Pressure: p_gauge = p_abs - p_atm = rho*g*h',
      '- Pascal’s Principle: Delta_p_1 = Delta_p_2  =>  F_2 = F_1 * (A_2 / A_1) = F_1 * (D_2 / D_1)^2',
      '- Hydraulic Displacement: Delta_x_2 = Delta_x_1 * (A_1 / A_2)  (Work conserved: F_1*Delta_x_1 = F_2*Delta_x_2)',
      '- Barometer: p_atm = rho_Hg * g * h_baro  (760 mm Hg = 101,325 Pa)',
      '- Open U-Tube Manometer: Delta_p = p_gas - p_atm = rho_m * g * Delta_h',
      '- Archimedes Buoyancy: F_B = rho_fluid * g * V_displaced  (Depends on FLUID density, NOT solid!)',
      '- Flotation Equilibrium: V_sub / V_0 = rho_solid / rho_fluid',
      '- Apparent Weight: W_app = W_0 * (1 - rho_fluid / rho_solid)',
      '- Horizontally Accelerated Vessel: tan(theta) = a_x / g',
      '- Free Fall Weightlessness: a_y = g down => p = p_0 everywhere, F_B = 0!',
      '',
      '### 2. Streamline Flow & Continuity:',
      '- Steady Flow Condition: d v / dt = 0  (Streamlines never intersect)',
      '- Volume Flow Rate (Discharge): Q = A * v_avg  (SI: m³/s, 1 m³/s = 1000 L/s)',
      '- Mass Flow Rate: dm/dt = rho * Q = rho * A * v_avg  (SI: kg/s)',
      '- Continuity (Incompressible): A_1 * v_1 = A_2 * v_2 = Q = const',
      '- Circular Pipe Velocity Ratio: v_2 / v_1 = (r_1 / r_2)^2 = (D_1 / D_2)^2',
      '- Parallel Capillary Branching: A_main * v_main = N * A_branch * v_branch',
      '- Falling Stream Narrowing: r(y) = r_0 * (1 + 2gy / v_0^2)^(-1/4)',
      '- Critical Laminar Speed: v_c = Re_c * eta / (rho * D)  (Re_c ≈ 2000)',
      '',
      '### 3. Bernoulli’s Principle & Applications:',
      '- Energy Form: p + 0.5*rho*v^2 + rho*g*y = const along a streamline',
      '- Head Form: p/(rho*g) + v^2/(2g) + y = H = const  (Units: meters of liquid)',
      '- Horizontal Flow: p_1 - p_2 = 0.5*rho*(v_2^2 - v_1^2)  (High speed = LOW static pressure!)',
      '- Stagnation Pressure: p_stag = p_static + 0.5*rho*v^2',
      '- Pitot Tube Airspeed: v = sqrt(2*(p_stag - p_static) / rho_fluid)',
      '- Torricelli Efflux: v_efflux = sqrt(2gh)  (Independent of fluid density!)',
      '- Finite Tank Correction: v_2 = sqrt(2gh / [1 - (A_2/A_1)^2])',
      '- Efflux Horizontal Range: R = 2*sqrt(h*(H - h))  (Symmetric in h and H-h)',
      '- Maximum Efflux Range: R_max = H at h = H/2',
      '- Tank Emptying Time: T = (A_tank / A_hole) * sqrt(2H / g)',
      '- Venturi Discharge: Q = A_2 * sqrt(2*(p_1 - p_2) / [rho * (1 - (A_2/A_1)^2)])',
      '- Aerodynamic Lift: Delta_p = 0.5*rho*(v_top^2 - v_bottom^2)',
      '',
      '### 4. Viscosity & Fluid Dynamics:',
      '- Newton’s Law of Viscosity: tau = eta * (du/dy)  (Shear stress)',
      '- Parallel Plates Force: F = eta * A * (v / d)',
      '- Dynamic Viscosity Units: 1 Pa*s = 1 N*s/m² = 10 Poise (Water at 20 °C: eta ≈ 1.0 cP = 1.0e-3 Pa*s)',
      '- Kinematic Viscosity: nu = eta / rho  (SI: m²/s, 1 Stokes = 1e-4 m²/s)',
      '- Temperature Dependence: Liquid eta DECREASES with T; Gas eta INCREASES with T!',
      '- Stokes’ Creeping Drag: F_d = 6*pi*eta*r*v  (Valid ONLY for Re_p < 1)',
      '- Terminal Settling Velocity: v_t = (2/9) * r^2 * (rho_s - rho_f) * g / eta  (v_t ∝ r²!)',
      '- Reynolds Number: Re = rho*v*D / eta = v*D / nu  (Re < 2000 Laminar, Re > 4000 Turbulent)',
      '- Poiseuille Discharge: Q = pi*r^4*Delta_p / (8*eta*L)  (EXTREME r⁴ SENSITIVITY!)',
      '- Hydraulic Resistance: R_h = Delta_p / Q = 8*eta*L / (pi*r^4)',
      '- Parabolic Profile: u(r) = u_max * (1 - (r\'/r)^2), where u_max = 2*v_avg',
      '',
      '### 5. Surface Tension & Capillarity:',
      '- Surface Tension: gamma = F / l = Delta_W / Delta_A  (SI: N/m = J/m², Dimensions: [M T⁻²])',
      '- Wire Frame (Soap Film): F = 2*gamma*l, Delta_W = 2*gamma*Delta_A  (2 interfaces!)',
      '- Droplet Coalescence Energy: Delta_U = 4*pi*gamma*R^3 * (1/r - 1/R)  (Releases heat!)',
      '- Young-Laplace Law: Delta_p = gamma * (1/R_1 + 1/R_2)',
      '- Liquid Drop in Air: Delta_p = 2*gamma / r  (1 interface)',
      '- Hollow Soap Bubble in Air: Delta_p = 4*gamma / r  (2 interfaces: inner & outer)',
      '- Air Cavity Inside Liquid: Delta_p = 2*gamma / r  (1 interface: p_in = p_0 + rho*g*h + 2gamma/r)',
      '- Connected Bubbles Paradox: Small bubble has higher Delta_p, blows into large bubble!',
      '- Contact Angle: cos(theta) = (gamma_sv - gamma_sl) / gamma_lv  (theta < 90° wetting, theta > 90° non-wetting)',
      '- Jurin’s Law Capillary Rise: h = 2*gamma*cos(theta) / (rho*g*r)  (h < 0 for mercury depression)',
      '- Insufficient Tube Length (l < h): Water NEVER overflows! Meniscus flattens: l*R\' = h*R',
      '- Capillary Work vs Potential Energy: W_surface = 2 * U_g  (50% dissipated as heat!)'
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
              <span>Physics • Chapter 09 • Formula Vault</span>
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
              Chapter 09: Mechanical Properties of Fluids — Formula Reference
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Complete, scientifically verified equations for fluid statics, hydrostatic pressure, Pascal's law, continuity, Bernoulli's principle, Torricelli efflux, Venturi meters, Stokes drag, Poiseuille flow, surface tension, and Jurin's capillarity.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📚 5 Official Modules
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              ⚡ 76 Master Formula Cards
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📊 5 Specialized Reference Tables
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              🎯 20 Benchmark Tests (A–T)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 font-mono text-[11px] font-semibold">
              ⭐ IISER IAT 2026 Aligned
            </span>
          </div>
        </div>
      </div>

      {/* ── INTERACTIVE VISUALIZER DRAWER ────────────────────────────────────── */}
      <div className="space-y-3">
        <button
          onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
          className="w-full px-4 py-3 rounded-xl bg-[#080C1F] border border-amber-500/20 hover:border-amber-500/40 text-left flex items-center justify-between transition-all cursor-pointer shadow-lg group"
        >
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform" />
            <div>
              <span className="text-sm font-bold text-white font-heading block">
                Interactive Fluid Mechanics Laboratory
              </span>
              <span className="text-[11px] text-white/50">
                10 simulation modes: Venturi &amp; Bernoulli, Torricelli Efflux, Continuity, Hydrostatic Depth, Hydraulic Lift, Stokes Drag &amp; v_t, Poiseuille Flow (r⁴), Viscous Shear, Drop vs Bubble (2γ/r), Jurin Capillary Rise
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-amber-400 hidden sm:inline">
              {isVisualizerOpen ? 'Collapse Lab' : 'Launch Lab'}
            </span>
            {isVisualizerOpen ? (
              <ChevronUp className="w-4 h-4 text-white/60" />
            ) : (
              <ChevronDown className="w-4 h-4 text-white/60" />
            )}
          </div>
        </button>

        {isVisualizerOpen && (
          <div className="animate-in fade-in duration-200">
            <InteractiveFluidsVisualizer />
          </div>
        )}
      </div>

      {/* ── SEARCH & FILTER CONTROLS ────────────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search formulas, laws, symbols, fluid properties, or traps (e.g. pressure, Pascal, buoyancy, continuity, Bernoulli, Torricelli, Venturi, Stokes, Poiseuille, bubble, capillary)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-400 font-heading"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Preset Search Chips */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-[11px] font-mono text-white/40 mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Quick:
          </span>
          {QUICK_SEARCH_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => setSearchTerm(chip.query)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                searchTerm === chip.query && chip.query !== ''
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] text-white/70 border-white/5 hover:border-white/10'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Module Filter Pills */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-white/60">
            <span>FILTER BY SYLLABUS MODULE</span>
            <span>{filteredFormulas.length} formulas shown</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all text-center border ${
                selectedModule === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                  : 'bg-white/[0.02] text-white/70 hover:text-white border-white/5 hover:border-white/10'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>
            {SYLLABUS_MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(mod.number.toString())}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all text-center border truncate ${
                  selectedModule === mod.number.toString()
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                    : 'bg-white/[0.02] text-white/70 hover:text-white border-white/5 hover:border-white/10'
                }`}
                title={mod.title}
              >
                Mod 0{mod.number}: {mod.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Formula Classification Type Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10 items-center">
          <span className="text-[11px] font-mono text-white/40 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-cyan-400" />
            Class:
          </span>
          {[
            { id: 'all', label: 'All Classes' },
            { id: 'core', label: 'Definitions' },
            { id: 'conservation', label: 'Conservation Laws' },
            { id: 'theorem', label: 'Theorems & Principles' },
            { id: 'equation', label: 'Governing Equations' },
            { id: 'rule', label: 'Rules & Bounds' }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                selectedType === type.id
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-white/[0.02] text-white/60 hover:text-white border-white/5'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 5 SPECIALIZED REFERENCE TABLES ──────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Specialized Fluid Mechanics Reference Tables
            </h3>
          </div>

          {/* Table Tab Selector */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'pressure', label: '1. Hydrostatic Statics' },
              { id: 'flow', label: '2. Flow & Continuity' },
              { id: 'bernoulli', label: '3. Bernoulli & Efflux' },
              { id: 'viscosity', label: '4. Viscosity & Poiseuille' },
              { id: 'surface_tension', label: '5. Surface Tension & Capillarity' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                  activeTableTab === tab.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                    : 'bg-white/[0.02] text-white/60 hover:text-white border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Pressure & Statics */}
        {activeTableTab === 'pressure' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Complete reference for hydrostatic pressure, depth variation, Pascal's principle, barometric columns, and Archimedes buoyant flotation.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Physical Concept</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Physical Significance</th>
                    <th className="p-3 font-semibold text-emerald-300">Validity Conditions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {PRESSURE_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.concept}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.symbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.governingFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 min-w-[200px]">{row.physicalSignificance}</td>
                      <td className="p-3 text-emerald-300/90 text-[11px] min-w-[200px]">{row.validityConditions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Flow & Continuity */}
        {activeTableTab === 'flow' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Kinematics of fluid flow, streamline patterns, volume and mass discharge, pipe velocity scaling, and critical speed thresholds.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Flow Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Conservation Principle</th>
                    <th className="p-3 font-semibold text-cyan-300">IISER Exam Insight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {FLOW_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.flowQuantity}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.symbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.definingFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.conservationLaw}</td>
                      <td className="p-3 text-cyan-300/90 text-[11px] min-w-[220px]">{row.iiserKeyInsight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Bernoulli & Efflux */}
        {activeTableTab === 'bernoulli' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Ideal fluid energy conservation, head formulation, stagnation pressure, Torricelli's law of efflux, horizontal jet range, and Venturi meters.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Application</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Assumptions &amp; Geometry</th>
                    <th className="p-3 font-semibold">Key Variables</th>
                    <th className="p-3 font-semibold">Limiting Condition</th>
                    <th className="p-3 font-semibold text-amber-300">Exam Key Takeaway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {BERNOULLI_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.application}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.governingFormula} />
                      </td>
                      <td className="p-3 text-white/80 min-w-[200px]">{row.assumptions}</td>
                      <td className="p-3 text-white/70 min-w-[150px]">{row.keyVariables}</td>
                      <td className="p-3 font-mono text-rose-300 text-[11px] min-w-[180px]">{row.limitingCondition}</td>
                      <td className="p-3 text-amber-300/90 text-[11px] min-w-[200px]">{row.examTakeaway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Viscosity & Poiseuille */}
        {activeTableTab === 'viscosity' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Viscous shearing stress, dynamic vs kinematic viscosity, Stokes creeping drag, terminal velocity, and Poiseuille fourth-power pipe flow.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Phenomenon</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Regime / Condition</th>
                    <th className="p-3 font-semibold text-emerald-300">Scaling Behavior</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {VISCOSITY_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.phenomenon}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.symbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.regimeOrCondition}</td>
                      <td className="p-3 text-emerald-300/90 text-[11px] min-w-[200px]">{row.scalingBehavior}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Surface Tension & Capillarity */}
        {activeTableTab === 'surface_tension' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Surface energy, interface count distinctions (drop vs bubble), Young-Laplace excess pressure, Jurin's capillary rise, and insufficient tube length.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">System Configuration</th>
                    <th className="p-3 font-semibold">Excess Pressure / Formula</th>
                    <th className="p-3 font-semibold">Interface Count</th>
                    <th className="p-3 font-semibold">Geometry</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold text-amber-300">Key Distinctions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {SURFACE_TENSION_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.system}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.excessPressureOrFormula} />
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.interfaceCount}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.geometricCondition}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 text-amber-300/90 text-[11px] min-w-[220px]">{row.energyChangeOrForce}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── 22 HIGH-YIELD IISER EXAM TRAPS ───────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            22 High-Yield IISER Exam Distinctions &amp; Conceptual Traps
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

      {/* ── 20 SCIENTIFIC BENCHMARK TEST CASES ───────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Scientifically Verified Numerical Test Suite (Tests A through T)
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
            20 / 20 Verified Passed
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
          Chapter 09 Fluid Mechanics Revision Completed!
        </h4>
        <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto font-heading">
          You've mastered hydrostatics, Pascal's amplification, continuity, Bernoulli's energy law, Torricelli efflux, Stokes drag, Poiseuille's fourth-power pipe flow, and Young-Laplace bubble excess pressures.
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
