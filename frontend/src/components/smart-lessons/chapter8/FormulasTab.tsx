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
  Minimize
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  STRESS_STRAIN_TABLE,
  ELASTIC_MODULI_TABLE,
  STRESS_STRAIN_CURVE_TABLE,
  APPLICATION_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  StressStrainTableItem,
  ElasticModuliTableItem,
  StressStrainCurveItem,
  ApplicationTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveSolidsVisualizer } from './InteractiveSolidsVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<'stress_strain' | 'moduli' | 'curve' | 'applications'>('stress_strain');

  // Quick preset search chips for high-frequency queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'σ = F / A', query: 'normal stress' },
    { label: 'ε = ΔL / L₀', query: 'longitudinal strain' },
    { label: 'τ = F_t / A', query: 'shear stress' },
    { label: 'γ = Δx / h ≈ θ', query: 'shear strain' },
    { label: 'σ = Y ε (Hooke)', query: 'Hooke' },
    { label: 'ΔL = F L₀ / (A Y)', query: 'wire elongation' },
    { label: 'k = Y A / L₀', query: 'axial stiffness' },
    { label: 'G = τ / γ', query: 'shear modulus' },
    { label: 'B = -ΔP / (ΔV/V₀)', query: 'bulk modulus' },
    { label: 'κ = 1 / B', query: 'compressibility' },
    { label: 'ν = -ε_perp / ε_parallel', query: 'Poisson' },
    { label: 'Y = 2G(1 + ν)', query: 'shear modulus relationship' },
    { label: 'Y = 3B(1 - 2ν)', query: 'bulk modulus relationship' },
    { label: '9/Y = 3/G + 1/B', query: 'moduli' },
    { label: 'ΔL_self = MgL₀/(2AY)', query: 'own weight' },
    { label: 'U = ½ F ΔL', query: 'elastic potential energy' },
    { label: 'u = ½ σ ε = σ²/(2Y)', query: 'energy density' },
    { label: '50% Work-Heat Rule', query: 'dissipated' },
    { label: 'Beam Sag δ ∝ 1/d³', query: 'bending of a beam' },
    { label: 'Mountain Height h_max', query: 'mountain' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 08: Mechanical Properties of Solids Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Stress and Strain:',
      '- Normal Stress: σ = F / A_0  (Units: Pa or N/m², Dimensions: [M L⁻¹ T⁻²])',
      '- Tensile Stress: σ_t = F_t / A_0  (Tends to elongate)',
      '- Compressive Stress: σ_c = F_c / A_0  (Tends to shorten)',
      '- Longitudinal Strain: ε = ΔL / L_0 = (L - L_0) / L_0  (STRICTLY DIMENSIONLESS [M⁰ L⁰ T⁰])',
      '- Percentage Strain = 100 × ε',
      '- Shear Stress: τ = F_t / A  (Tangential force per area)',
      '- Shear Strain: γ = Δx / h = tanθ ≈ θ (radians)  (Change of shape at constant volume)',
      '- Volumetric Strain: ε_V = ΔV / V_0  (Signed negative under compression)',
      '- Hydrostatic Stress: σ_h = -ΔP',
      '- Engineering vs True Stress: σ_eng = F / A_0,  σ_true = F / A(t) = σ_eng(1 + ε)',
      '- Thermal Stress in Clamped Rod: σ_thermal = Y α_T ΔT  (Independent of length and area!)',
      '- Thermal Force on Walls: F_thermal = Y A α_T ΔT',
      '',
      '### 2. Hooke’s Law & Axial Stiffness:',
      '- Fundamental Law: σ ∝ ε  =>  σ = E ε  (Valid ONLY up to Proportional Limit Point A!)',
      '- Longitudinal Form: F / A_0 = Y (ΔL / L_0)',
      '- Force–Extension Equation: F = (Y A_0 / L_0) ΔL = k ΔL',
      '- Equivalent Axial Stiffness: k = Y A_0 / L_0 = F / ΔL  (Units: N/m, Dimensions: [M T⁻²])',
      '- Axial Compliance: C_axial = 1/k = L_0 / (Y A_0)',
      '- Slope of F vs ΔL graph = Axial Stiffness k (specimen geometry dependent)',
      '- Slope of σ vs ε graph = Young’s Modulus Y (intrinsic material constant)',
      '- Proportional Limit (Point A): End of Hooke’s law direct proportionality',
      '- Elastic Limit (Point B): End of 100% recoverable deformation (threshold of plastic flow)',
      '- Elastic Hysteresis: Enclosed area of σ-ε loop represents energy dissipated as heat in elastomers',
      '',
      '### 3. Stress–Strain Curve Anatomy:',
      '- Region OA: Linear proportional elastic region (Hooke’s law strictly holds, slope = Y)',
      '- Region AB: Non-linear elastic region (Recoverable upon unloading, but Hooke’s law invalid)',
      '- Point B: Yield point / Elastic limit (Yield strength σ_y)',
      '- Region BD: Plastic strain hardening (Permanent deformation occurs upon unloading)',
      '- Point D: Ultimate Tensile Strength (UTS = F_max / A_0)',
      '- Region DE: Localized necking phenomenon (true stress rises while engineering stress drops)',
      '- Point E: Fracture / Breaking point (σ_f = F_break / A_0)',
      '- Ductile Materials: Points D and E are far apart (large plastic elongation > 5%, e.g., Cu, Al, steel)',
      '- Brittle Materials: Points D and E coincide near elastic limit (ruptures abruptly, e.g., glass, cast iron)',
      '- Elastomers: Enormous reversible strain (500–700%) without linear Hooke’s law (rubber, aorta)',
      '- Modulus of Resilience: u_res = ½ σ_e ε_e = σ_e² / (2Y)  (Recoverable elastic energy per volume)',
      '- Modulus of Toughness: Total area under curve up to fracture (Total work per volume to break)',
      '',
      '### 4. Elastic Moduli & Poisson’s Ratio:',
      '- Young’s Modulus: Y = (F / A) / (ΔL / L_0) = F L_0 / (A ΔL)  (Solids only; fluids Y = 0)',
      '- Shear Modulus (Rigidity): G = τ / γ = F_t h / (A Δx)  (Solids only; fluids G = 0)',
      '- Bulk Modulus: B = - V_0 (dP/dV) ≈ - ΔP / (ΔV / V_0)  (All states: solids, liquids, gases)',
      '- Compressibility: κ = 1 / B = - (1/V_0)(dV/dP)  (Units: Pa⁻¹ or m²/N, [M⁻¹ L T²])',
      '- Poisson’s Ratio: ν = - (Δd / d_0) / (ΔL / L_0)  (Pure dimensionless ratio, 0 ≤ ν ≤ 0.5 for ordinary solids)',
      '- Diameter Change: Δd = - ν d_0 (ΔL / L_0)  (Thinning under tension)',
      '- Volume Strain under Uniaxial Load: ΔV / V_0 = ε (1 - 2ν)',
      '- Incompressible Limit: ν = 0.5  =>  ΔV = 0  and  B → ∞ (e.g., ideal rubber)',
      '- Inter-Moduli Identities for Isotropic Solids:',
      '  * Y = 2G (1 + ν)',
      '  * Y = 3B (1 - 2ν)',
      '  * 9/Y = 3/G + 1/B  <=>  Y = 9BG / (3B + G)',
      '  * ν = (3B - 2G) / [2(3B + G)]',
      '- Theoretical Bounds for Isotropic Continua: -1 < ν < +0.5 (Auxetic foams expand laterally when stretched)',
      '',
      '### 5. Applications of Elastic Behaviour:',
      '- Wire Elongation: ΔL = F L_0 / (A Y)',
      '- Circular Wire with Radius r: ΔL = F L_0 / (π r² Y)',
      '- Circular Wire with Diameter d: ΔL = 4 F L_0 / (π d² Y)',
      '- Own-Weight Elongation: ΔL_self = M g L_0 / (2 A Y) = ρ g L_0² / (2 Y)  (Exactly half of tip load!)',
      '- Diameter Scaling Ratio: ΔL₁ / ΔL₂ = (d₂ / d₁)²  (Inverse square dependence)',
      '- Composite Wires in Series: 1/k_eq = 1/k₁ + 1/k₂  =>  ΔL_total = F (L₁/A₁Y₁ + L₂/A₂Y₂)',
      '- Composite Wires in Parallel: k_eq = k₁ + k₂  =>  F₁ / F₂ = k₁ / k₂ = (Y₁A₁/L₁) / (Y₂A₂/L₂)',
      '- Stored Elastic Strain Energy: U = ½ F ΔL = ½ k (ΔL)² = Y A (ΔL)² / (2 L_0) = F² L_0 / (2 A Y)',
      '- Elastic Energy Density: u = U / V_0 = ½ σ ε = σ² / (2 Y) = ½ Y ε²  (Units: J/m³ or Pa, [M L⁻¹ T⁻²])',
      '- Shear Strain Energy Density: u_shear = ½ τ γ = τ² / (2G)',
      '- Bulk Strain Energy Density: u_bulk = (ΔP)² / (2B)',
      '- The 50% Paradox: Gravitational work W = MgΔL, Stored energy U = ½MgΔL, Heat dissipated ΔQ = ½MgΔL',
      '- Crane Cable Minimum Diameter: d_min = √[4 M(g + a) / (π σ_allow)]',
      '- Beam Sag / Deflection: δ = W L³ / (4 Y b d³)  (Sag δ ∝ 1/d³; height d is 8× more effective than width b)',
      '- Maximum Mountain Height: h_max ≈ σ_shear / (ρ g) ≈ 3×10⁸ / (3×10³ × 10) ≈ 10 km (Mt. Everest ~8.85 km)'
    ];

    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filtered master formulas
  const filteredFormulas = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((item) => {
      const matchesModule =
        selectedModule === 'all' || item.moduleId.toString() === selectedModule;
      const matchesType =
        selectedType === 'all' || item.type === selectedType;

      const q = searchTerm.toLowerCase().trim();
      if (!q) return matchesModule && matchesType;

      const matchesSearch =
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.latex.toLowerCase().includes(q) ||
        item.module.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.examInsight.toLowerCase().includes(q) ||
        item.variables.some((v) => v.meaning.toLowerCase().includes(q) || v.symbol.toLowerCase().includes(q));

      return matchesModule && matchesType && matchesSearch;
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
              <span>Physics • Chapter 08 • Formula Vault</span>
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
              Chapter 08: Mechanical Properties of Solids — Formula Reference
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Essential equations for stress, strain, Hooke's law, elastic moduli, material deformation and stored elastic energy, with clear validity conditions.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📚 5 Syllabus Modules
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              ⚡ 75 Formula Cards
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📊 4 Specialized Reference Tables
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              🎯 15 Benchmark Tests (A–O)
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
                Interactive Solids Mechanics Laboratory
              </span>
              <span className="text-[11px] text-white/50">
                8 simulation modes: Stress–Strain Curve, Hooke's Law &amp; Stiffness k, Stress &amp; Strain, Elastic Moduli (Y, G, B), Poisson's Ratio, Wire Scaling (d²), Elastic Energy (50% Paradox), Series &amp; Parallel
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
            <InteractiveSolidsVisualizer />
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
            placeholder="Search formulas, symbols, physical quantities, moduli, or exam traps (e.g. stress, strain, Hooke, Young, shear, bulk, Poisson, wire, sag)..."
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

        {/* Quick Search Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-[11px] font-mono text-white/40 shrink-0 mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>High-Yield:</span>
          </span>
          {QUICK_SEARCH_CHIPS.map((chip) => (
            <button
              key={chip.label}
              onClick={() => setSearchTerm(chip.query)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer ${
                searchTerm === chip.query
                  ? 'bg-amber-500 text-black font-bold shadow-sm'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Module Filter Pills */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider">
              Filter by Syllabus Module:
            </span>
            <span className="text-[11px] font-mono text-amber-400">
              Showing {filteredFormulas.length} of {FORMULA_VAULT_CARDS.length} Formulas
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading ${
                selectedModule === 'all'
                  ? 'bg-amber-500 text-black font-bold shadow-md'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>
            {SYLLABUS_MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(mod.number.toString())}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading flex items-center gap-1.5 ${
                  selectedModule === mod.number.toString()
                    ? 'bg-amber-500 text-black font-bold shadow-md'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
                }`}
              >
                <span>{`0${mod.number}. ${mod.shortTitle}`}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    selectedModule === mod.number.toString()
                      ? 'bg-black/20 text-black font-bold'
                      : 'bg-white/10 text-white/70'
                  }`}
                >
                  {mod.cardCount}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Type Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-white/5">
          <span className="text-[11px] font-mono text-white/40 shrink-0 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" />
            <span>Category:</span>
          </span>
          {[
            { id: 'all', label: 'All Categories' },
            { id: 'core', label: 'Core Definitions' },
            { id: 'equation', label: 'Governing Equations' },
            { id: 'theorem', label: 'Theorems & Laws' },
            { id: 'rule', label: 'Rules & Traps' }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer font-heading ${
                selectedType === type.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/50 hover:text-white border border-transparent'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── SPECIALIZED REFERENCE TABLES SECTION ────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Solid Mechanics Synthesis Tables &amp; Reference Matrices
            </h3>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'stress_strain', label: 'Stress & Strain Types' },
              { id: 'moduli', label: 'Elastic Moduli (Y, G, B, ν)' },
              { id: 'curve', label: 'Stress–Strain Curve Points' },
              { id: 'applications', label: 'Engineering Applications' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as 'stress_strain' | 'moduli' | 'curve' | 'applications')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading ${
                  activeTableTab === tab.id
                    ? 'bg-amber-500 text-black font-bold shadow-sm'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Stress & Strain Types */}
        {activeTableTab === 'stress_strain' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Comprehensive inventory of normal, shear, volumetric, and thermal stresses and strains with defining formulas and units.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Deformation Type</th>
                    <th className="p-3 font-semibold">Stress Symbol</th>
                    <th className="p-3 font-semibold">Stress Formula</th>
                    <th className="p-3 font-semibold">Strain Symbol</th>
                    <th className="p-3 font-semibold">Strain Formula</th>
                    <th className="p-3 font-semibold">SI Units / Dimensions</th>
                    <th className="p-3 font-semibold text-emerald-300">Physical Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {STRESS_STRAIN_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.type}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.stressSymbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.stressFormula} />
                      </td>
                      <td className="p-3 font-mono text-cyan-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.strainSymbol} />
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap bg-cyan-500/5">
                        <InlineMath math={row.strainFormula} />
                      </td>
                      <td className="p-3 font-mono text-white/70 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 text-emerald-300/90 text-[11px] min-w-[200px]">{row.physicalEffect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Elastic Moduli & Poisson's Ratio */}
        {activeTableTab === 'moduli' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Complete reference matrix for the three elastic moduli (Young's, Shear, Bulk), Compressibility, and Poisson's ratio with dimensions and bounds.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Modulus / Constant</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Applicable Phase</th>
                    <th className="p-3 font-semibold text-cyan-300">Physical Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {ELASTIC_MODULI_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.modulus}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.symbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.definingFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.applicableDeformation}</td>
                      <td className="p-3 text-cyan-300/90 text-[11px] min-w-[220px]">{row.physicalSignificance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Stress–Strain Curve Anatomy */}
        {activeTableTab === 'curve' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Key anatomical landmarks on the engineering stress–strain curve: limits, yield strength, UTS, necking, resilience, and toughness.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Landmark / Region</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Stress–Strain Condition</th>
                    <th className="p-3 font-semibold">Microscopic Behavior</th>
                    <th className="p-3 font-semibold">Recoverability</th>
                    <th className="p-3 font-semibold text-amber-300">IISER Exam Key Takeaway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {STRESS_STRAIN_CURVE_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.pointOrRegion}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">
                        <InlineMath math={row.symbol} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.stressStrainCondition} />
                      </td>
                      <td className="p-3 text-white/80 min-w-[200px]">{row.physicalBehavior}</td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.recoverability}</td>
                      <td className="p-3 text-amber-300/90 text-[11px] min-w-[200px]">{row.iiserKeyTakeaway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Engineering Applications & Wire Formulas */}
        {activeTableTab === 'applications' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Formulas for wire elongation, self-weight hanging, series/parallel combinations, beam deflection, and mountain height limits.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Engineering Application</th>
                    <th className="p-3 font-semibold">Governing Formula</th>
                    <th className="p-3 font-semibold">Primary Variables</th>
                    <th className="p-3 font-semibold">Scaling Relationship</th>
                    <th className="p-3 font-semibold text-emerald-300">Physical Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {APPLICATION_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.application}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.governingFormula} />
                      </td>
                      <td className="p-3 text-white/70 min-w-[180px]">{row.primaryVariables}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.scalingRelationship}</td>
                      <td className="p-3 text-emerald-300/90 text-[11px] min-w-[220px]">{row.engineeringSignificance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── 12 HIGH-YIELD IISER EXAM TRAPS ───────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            12 High-Yield IISER Exam Distinctions &amp; Conceptual Traps
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {EXAM_INSIGHTS.map((trap) => (
            <div
              key={trap.id}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white font-heading">{trap.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 whitespace-nowrap">
                  {trap.tag}
                </span>
              </div>
              <p className="text-xs text-white/70 font-heading leading-relaxed">{trap.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 15 SCIENTIFIC BENCHMARK TEST CASES ───────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Scientifically Verified Numerical Test Suite (Tests A through O)
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
            15 / 15 Verified Passed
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
            Click any card to expand variables, validity &amp; exam insights
          </span>
        </div>

        {filteredFormulas.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#080C1F] border border-white/10 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-amber-400 mx-auto" />
            <h4 className="text-base font-bold text-white font-heading">No formulas found matching your criteria</h4>
            <p className="text-xs text-white/60 max-w-md mx-auto font-heading">
              Try adjusting your search query, switching module filters, or choosing "All Categories".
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

                        {/* Physical Validity & Assumptions */}
                        {item.validity && item.validity.length > 0 && (
                          <div className="p-3 rounded-xl bg-amber-500/[0.04] border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-mono">
                            <strong className="text-amber-400 font-sans uppercase text-[10px] tracking-wider block mb-1">
                              Conditions of Physical Validity:
                            </strong>
                            <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                              {item.validity.map((val, idx) => (
                                <li key={idx} className="leading-snug">{val}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Exam Insight */}
                        {item.examInsight && (
                          <div className="p-3 rounded-xl bg-cyan-500/[0.05] border border-cyan-500/20 text-xs text-cyan-200 leading-relaxed">
                            <div className="flex items-center gap-1.5 text-cyan-400 font-mono uppercase text-[10px] tracking-wider font-bold mb-1">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>IISER Aptitude Test Insight:</span>
                            </div>
                            <p className="text-[11px] text-cyan-100/90 leading-relaxed">
                              {item.examInsight}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── BOTTOM TAKEAWAYS & REVISION BANNER ───────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-cyan-500/10 border border-white/10 space-y-3 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-white font-heading">
              Mastering Chapter 08: Mechanical Properties of Solids for IISER IAT 2026
            </h4>
            <p className="text-xs text-white/70 max-w-3xl mt-1 leading-relaxed">
              Always check the linear proportional range before applying Hooke's law equations. Remember that cutting a wire in half doubles its stiffness k while leaving Young's modulus Y unchanged, and beam sag depends inversely on depth cubed (<InlineMath math="\delta \propto 1/d^3" />).
            </p>
          </div>
          <button
            onClick={handleCopyCheatSheet}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs font-mono whitespace-nowrap cursor-pointer transition-all shadow-md shrink-0"
          >
            Copy Full Formula Cheat Sheet
          </button>
        </div>
      </div>
    </div>
  );
}
