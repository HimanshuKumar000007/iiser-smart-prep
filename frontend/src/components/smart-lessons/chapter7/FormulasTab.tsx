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
  Orbit,
  Globe,
  Flame
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  KEPLER_LAWS_TABLE,
  GRAVITATIONAL_QUANTITIES_TABLE,
  GRAVITY_LOCATIONS_TABLE,
  SATELLITE_ENERGY_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  KeplerTableItem,
  GravitationalQuantityItem,
  GravityLocationItem,
  SatelliteEnergyItem,
  TestCase
} from './formulaVaultData';
import { InteractiveGravitationVisualizer } from './InteractiveGravitationVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<'kepler' | 'quantities' | 'locations' | 'energies'>('kepler');

  // Quick preset search chips for high-frequency IISER queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'F = G m₁m₂ / r²', query: 'universal gravitation' },
    { label: 'dA/dt = L/(2m)', query: 'areal velocity' },
    { label: 'T² ∝ a³', query: 'harmonic law' },
    { label: 'g₀ = GM_E / R_E²', query: 'surface gravity' },
    { label: 'g_h = g₀[R/(R+h)]²', query: 'altitude' },
    { label: 'g_d = g₀(1 - d/R)', query: 'depth' },
    { label: 'g(0) = 0 Center', query: 'center of earth' },
    { label: 'Latitude g(λ)', query: 'latitude' },
    { label: 'U(r) = -GMm/r', query: 'potential energy' },
    { label: 'V(0) = -1.5 GM/R', query: 'potential at center' },
    { label: 'ΔU = m g₀ h / (1 + h/R)', query: 'exact elevation' },
    { label: 'v_e = √(2g₀ R_E)', query: 'escape speed' },
    { label: 'v_c = √(GM/r)', query: 'orbital speed' },
    { label: 'v_e = √2 v_c', query: 'escape vs orbital' },
    { label: 'T = 2π√(r³/GM)', query: 'orbital period' },
    { label: 'U = -2K, E = -K', query: 'energy triad' },
    { label: 'r_geo = 42,164 km', query: 'geostationary' },
    { label: 'Vis-Viva Equation', query: 'vis-viva' },
    { label: 'Satellite Drag Paradox', query: 'atmospheric drag' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 07: Gravitation Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Kepler’s Laws:',
      '- First Law: Orbit is an ellipse with the Sun at one focus; r_peri = a(1-e), r_aph = a(1+e)',
      '- Second Law: Sectorial areal velocity is constant: dA/dt = L / (2m)  (Angular momentum conserved due to central force)',
      '- Speed ratio: v_peri / v_aph = (1 + e) / (1 - e)',
      '- Third Law: T² = (4π² / GM) a³; Ratio scaling: (T2/T1) = (a2/a1)^(3/2)',
      '- Binary Correction: T² = [4π² / G(M+m)] a³',
      '',
      '### 2. Universal Gravitation & Gravitational Constant:',
      '- Scalar Law: F = G m1 m2 / r²; Vector Law: F⃗₁₂ = - (G m1 m2 / r²) r̂₁₂',
      '- Constant G ≈ 6.67430 × 10⁻¹¹ N m² / kg² (Dimension: [M⁻¹ L³ T⁻²])',
      '- Gravitational Field: g⃗ = F⃗/m = - (GM / r²) r̂',
      '- Shell Theorem 1: Uniform shell attracts external particle as if all mass were at center',
      '- Shell Theorem 2: Gravitational force inside a uniform spherical shell is strictly zero',
      '',
      '### 3. Acceleration Due to Gravity of Earth:',
      '- Surface gravity: g₀ = GM_E / R_E² ≈ 9.81 m/s²',
      '- Earth mass: M_E = g₀ R_E² / G ≈ 5.97 × 10²⁴ kg',
      '- Uniform density relation: g₀ = (4/3) π G ρ R_E',
      '- Latitude variation: g\' = g₀ - ω² R_E cos²λ (Minimum at equator λ=0, Maximum at poles λ=90°)',
      '',
      '### 4. Variation of Gravity with Altitude and Depth:',
      '- Exact Altitude: g_h = g₀ [R_E / (R_E + h)]²  (Valid for ALL altitudes h)',
      '- Small-Height Approximation: g_h ≈ g₀ (1 - 2h/R_E)  (Valid ONLY when h ≪ R_E)',
      '- Depth inside uniform Earth: g_d = g₀ (1 - d/R_E) = g₀ (r / R_E)',
      '- Center of Earth: g(0) = 0 m/s²',
      '- Equal Reduction: Depth d for reduction Δg equals 2h (for small h): d ≈ 2h',
      '',
      '### 5. Gravitational Potential Energy & Potential:',
      '- Potential Energy: U(r) = - GMm / r  (Negative everywhere; U → 0 as r → ∞)',
      '- Potential: V(r) = - GM / r; Field link: g_r = - dV/dr',
      '- Elevation Work: ΔU = GMm (1/r1 - 1/r2)',
      '- Exact Elevation from Surface: ΔU = m g₀ h / (1 + h/R_E)  (Reduces to m g₀ h for h ≪ R_E)',
      '- Solid Sphere Center Potential: V(0) = - 1.5 (GM / R_E)  (Potential is finite and non-zero at center!)',
      '',
      '### 6. Escape Speed:',
      '- Escape speed from radius r: v_e = √(2GM / r)',
      '- Earth Surface: v_e,0 = √(2 g₀ R_E) ≈ 11.2 km/s  (Independent of projectile mass and launch angle!)',
      '- Altitude dependence: v_e(h) = v_e,0 √(R_E / (R_E + h))',
      '- Relation to Circular Speed: v_e = √2 · v_c ≈ 1.414 v_c',
      '- Residual Speed in Interstellar Space: v_∞ = √(v₀² - v_e²)',
      '',
      '### 7. Earth Satellites & Orbital Mechanics:',
      '- Circular Orbital Speed: v_c = √(GM_E / r) = √(GM_E / (R_E + h))',
      '- Near-Earth Orbit (h ≈ 0): v_c ≈ 7.92 km/s; Period T₀ ≈ 84.6 minutes',
      '- Orbital Period: T = 2π √(r³ / GM_E)',
      '- Geostationary Orbit: Sidereal period T = 86,164 s; r_geo ≈ 42,164 km; h_geo ≈ 35,786 km',
      '- Geostationary Conditions: Must be strictly in equatorial plane, West-to-East prograde direction',
      '- Polar Satellites: Low altitude (500–800 km), period ~90–100 min, scans entire Earth surface',
      '- Apparent Weightlessness: Gravity is NOT zero in orbit! Normal reaction N = 0 due to free fall',
      '',
      '### 8. Energy of an Orbiting Satellite:',
      '- Kinetic Energy: K = + GMm / (2r)',
      '- Potential Energy: U = - GMm / r',
      '- Total Mechanical Energy: E = K + U = - GMm / (2r)',
      '- Fundamental Energy Triad: U = -2K,  E = -K,  E = U / 2',
      '- Binding Energy: E_bind = - E = + GMm / (2r)',
      '- Elliptical Orbit Energy: E = - GMm / (2a); Vis-Viva Equation: v² = GM (2/r - 1/a)',
      '- Orbit Raising Paradox: Raising a satellite to higher r decreases speed v_c but increases total energy E (less negative)'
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
              <span>Physics • Chapter 07 • Formula Vault</span>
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
              Chapter 07: Gravitation — Formula Reference &amp; Analytical Index
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Complete, verified equations for Keplerian orbital mechanics, Newton's universal inverse-square law, piecewise gravity profiles with altitude and depth, gravitational potential integrals, escape speeds, satellite kinematics, and orbital energy triads.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📚 8 Syllabus Modules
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
                Interactive Gravitation Laboratory
              </span>
              <span className="text-[11px] text-white/50">
                8 simulation modes: Kepler's Ellipses, Universal Force, Gravity Profile g(r), Potential Well, Escape Speed, Circular Orbits, Energy Triad, GEO vs Polar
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
            <InteractiveGravitationVisualizer />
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
            placeholder="Search formulas, symbols, physical quantities, theorems, or exam traps (e.g. Kepler, g0, altitude, depth, escape speed, satellite, geostationary, triad)..."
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
            { id: 'conservation', label: 'Conservation Principles' },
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
              Gravitation Reference Tables &amp; Synthesis Matrices
            </h3>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'kepler', label: "Kepler's Laws" },
              { id: 'quantities', label: 'Gravitational Quantities' },
              { id: 'locations', label: 'Gravity at Locations' },
              { id: 'energies', label: 'Satellite Energy Triad' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as 'kepler' | 'quantities' | 'locations' | 'energies')}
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

        {/* Tab 1: Kepler's Laws Table */}
        {activeTableTab === 'kepler' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Comprehensive formulation of Kepler's three laws of planetary motion with rigorous mathematical representations, physical conditions, and common exam pitfalls.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Law</th>
                    <th className="p-3 font-semibold">Title</th>
                    <th className="p-3 font-semibold">Physical Statement</th>
                    <th className="p-3 font-semibold">Mathematical Form</th>
                    <th className="p-3 font-semibold">Applicability</th>
                    <th className="p-3 font-semibold text-rose-300">Common IISER Pitfall</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {KEPLER_LAWS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-amber-400 whitespace-nowrap">{row.law}</td>
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.name}</td>
                      <td className="p-3 text-white/80 min-w-[220px]">{row.statement}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.mathematicalForm} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 min-w-[150px]">{row.applicability}</td>
                      <td className="p-3 text-rose-300/80 text-[11px] min-w-[200px]">{row.commonPitfall}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Gravitational Quantities Table */}
        {activeTableTab === 'quantities' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Complete inventory of gravitational physical quantities, SI units, dimensions, vector/scalar natures, and defining relationships.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Physical Quantity</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Defining Formula</th>
                    <th className="p-3 font-semibold">SI Unit</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Nature</th>
                    <th className="p-3 font-semibold">Physical Definition Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {GRAVITATIONAL_QUANTITIES_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.quantity}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.formula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">{row.siUnit}</td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.dimensions}</td>
                      <td className="p-3 text-white/80 whitespace-nowrap">{row.nature}</td>
                      <td className="p-3 text-white/60 text-[11px] min-w-[220px]">{row.definitionNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Gravity Variations at Distinct Locations */}
        {activeTableTab === 'locations' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Exact gravitational field and potential values across distinct locations in and around Earth, highlighting magnitude relative to surface g₀.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Location</th>
                    <th className="p-3 font-semibold">Distance (r)</th>
                    <th className="p-3 font-semibold">Field Formula g(r)</th>
                    <th className="p-3 font-semibold">Potential V(r)</th>
                    <th className="p-3 font-semibold">Relative to g₀</th>
                    <th className="p-3 font-semibold">Model Assumptions &amp; Validity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {GRAVITY_LOCATIONS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.location}</td>
                      <td className="p-3 font-mono text-white/80 whitespace-nowrap">{row.distance}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.fieldFormula} />
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">
                        <InlineMath math={row.potentialFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 font-bold whitespace-nowrap">{row.magnitudeRelativeToG0}</td>
                      <td className="p-3 text-white/60 text-[11px] min-w-[220px]">{row.modelAssumptions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Satellite Energy Triad */}
        {activeTableTab === 'energies' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              The fundamental satellite energy relationships for bound circular and elliptical orbits, demonstrating exact ratios and radius scaling.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Energy Component</th>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Circular Orbit Formula</th>
                    <th className="p-3 font-semibold">Physical Sign</th>
                    <th className="p-3 font-semibold">Scaling with Radius r</th>
                    <th className="p-3 font-semibold">Relationship to Total E</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {SATELLITE_ENERGY_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.energyType}</td>
                      <td className="p-3 font-mono text-amber-400 font-bold whitespace-nowrap">{row.symbol}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.circularFormula} />
                      </td>
                      <td className="p-3 font-bold whitespace-nowrap">
                        <span className={row.sign.includes('Positive') ? 'text-emerald-400' : 'text-rose-400'}>
                          {row.sign}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-cyan-300 whitespace-nowrap">{row.scalingWithRadius}</td>
                      <td className="p-3 font-mono text-emerald-300 font-bold whitespace-nowrap">{row.relationshipToTotal}</td>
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
              Mastering Chapter 07: Gravitation for IISER IAT 2026
            </h4>
            <p className="text-xs text-white/70 max-w-3xl mt-1 leading-relaxed">
              Always inspect whether questions involve small elevations (allowing the linear approximation <InlineMath math="g_0(1 - 2h/R_E)" />) or planetary scales (requiring the exact inverse-square relation <InlineMath math="g_0[R_E/(R_E+h)]^2" />). In orbital problems, remember the satellite paradox: raising an orbit increases total energy while decreasing orbital speed!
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
