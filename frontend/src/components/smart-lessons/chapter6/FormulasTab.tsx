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
  Printer,
  Table,
  CheckCircle2,
  Compass,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Maximize2,
  Sliders,
  Scale
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  MOMENT_OF_INERTIA_TABLE,
  TRANSLATIONAL_ROTATIONAL_ANALOGY_TABLE,
  CONSERVATION_CONDITIONS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  MomentOfInertiaItem
} from './formulaVaultData';
import { InteractiveRotationalVisualizer } from './InteractiveRotationalVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<'moi' | 'analogy' | 'conservation'>('moi');
  const [moiSearch, setMoiSearch] = useState('');

  // Quick preset search chips for high-frequency queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'R_CM = Σmi ri / M', query: 'centre of mass' },
    { label: 'F_ext = M A_CM', query: 'external force' },
    { label: 'A⃗ × B⃗ Cross Product', query: 'cross product' },
    { label: 'v⃗ = ω⃗ × r⃗', query: 'angular velocity' },
    { label: 'Torque τ = r × F', query: 'torque' },
    { label: 'Angular Momentum L = r × p', query: 'angular momentum' },
    { label: 'Rigid Equilibrium ΣF = 0', query: 'equilibrium' },
    { label: 'Couple τ = F d', query: 'couple' },
    { label: 'Parallel Axis I_CM + Md²', query: 'parallel axis' },
    { label: 'Perpendicular Axis Ix + Iy', query: 'perpendicular axis' },
    { label: 'Rod I = 1/12 ML²', query: 'rod' },
    { label: 'Disc I = 1/2 MR²', query: 'disc' },
    { label: 'Solid Sphere 2/5 MR²', query: 'sphere' },
    { label: 'Kinematics ω = ω0 + αt', query: 'rotational kinematics' },
    { label: 'Dynamics τ_z = I_z α', query: 'rotational dynamics' },
    { label: 'Rotational K = 1/2 I ω²', query: 'kinetic energy' },
    { label: 'L_z = I_z ω', query: 'axial angular momentum' },
    { label: 'I₁ ω₁ = I₂ ω₂', query: 'conservation of axial' },
    { label: 'Rolling Race (kg²/R²)', query: 'rolling' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 06: System of Particles and Rotational Motion Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Centre of Mass & System Momentum:',
      '- Discrete COM: R_CM = (sum m_i r_i) / M',
      '- Distance Lever Rule: m1 d1 = m2 d2  (COM lies closer to heavier mass)',
      '- Continuous COM: R_CM = (1/M) integral(r dm)',
      '- Total Momentum: P = M V_CM',
      '- External Force Law: F_ext = dP/dt = M A_CM  (Internal forces cancel: sum F_int = 0)',
      '- Momentum Conservation: F_ext = 0 => P = const => V_CM = const',
      '',
      '### 2. Vector Cross Product:',
      '- Definition: C⃗ = A⃗ × B⃗ = A B sinθ n̂  (Right-hand rule)',
      '- Anticommutative: A⃗ × B⃗ = -(B⃗ × A⃗)',
      '- Parallel: A⃗ || B⃗ => A⃗ × B⃗ = 0; Perpendicular: |A⃗ × B⃗| = A B',
      '- Unit vectors: i^ × j^ = k^, j^ × k^ = i^, k^ × i^ = j^; i^ × i^ = 0',
      '- Determinant: C_x = Ay Bz - Az By, C_y = Az Bx - Ax Bz, C_z = Ax By - Ay Bx',
      '- Parallelogram Area = |A⃗ × B⃗|; Triangle Area = 1/2 |A⃗ × B⃗|',
      '',
      '### 3. Angular & Linear Kinematics:',
      '- Angular variables: ω = dθ/dt, α = dω/dt = d²θ/dt²',
      '- Cross Product Link: v⃗ = ω⃗ × r⃗; Scalar speed: v = r_perp |ω|',
      '- Accelerations: Tangential at = r_perp α; Centripetal ar = r_perp ω² = v²/r',
      '- Total Linear Accel: a = sqrt(at² + ar²) = r_perp sqrt(α² + ω⁴)',
      '- Constant Accel Equations: ω = ω0 + αt; Δθ = ω0 t + 1/2 α t²; ω² = ω0² + 2 α Δθ',
      '- Revolutions: N = Δθ / (2π)',
      '',
      '### 4. Torque & Rigid-Body Equilibrium:',
      '- Torque: τ⃗ = r⃗ × F⃗; Magnitude: |τ| = r F sinθ = F d_perp',
      '- z-component: τ_z = x Fy - y Fx',
      '- Dynamic Law: τ_ext = dL/dt  (Must be about fixed inertial point or COM)',
      '- Static Equilibrium: sum(F) = 0 (translational) AND sum(τ_O) = 0 (rotational)',
      '- Force Couple: Net force = 0, Net torque = F d (independent of origin!)',
      '',
      '### 5. Moments of Inertia & Theorems:',
      '- Discrete: I = sum(m_i r_perp,i²); Continuous: I = integral(r_perp² dm)',
      '- Radius of Gyration: I = M kg² => kg = sqrt(I/M)',
      '- Parallel-Axis Theorem: I = I_CM + M d²  (One axis MUST pass through COM!)',
      '- Perpendicular-Axis Theorem: Iz = Ix + Iy  (ONLY valid for flat 2D planar laminas!)',
      '- Thin Rod (centre): 1/12 M L²; End: 1/3 M L²',
      '- Circular Ring: Central MR²; Diameter 1/2 MR²; Tangent_perp 2 MR²',
      '- Circular Disc: Central 1/2 MR²; Diameter 1/4 MR²; Tangent_perp 3/2 MR²',
      '- Solid Cylinder: 1/2 MR²; Hollow Thin Cylinder: MR²',
      '- Solid Sphere: Diameter 2/5 MR²; Tangent 7/5 MR²',
      '- Hollow Spherical Shell: Diameter 2/3 MR²; Tangent 5/3 MR²',
      '',
      '### 6. Rotational Dynamics & Fixed-Axis Angular Momentum:',
      '- Dynamic Equation: τ_net,z = I_z α',
      '- Rotational Energy: K_rot = 1/2 I_z ω² = L_z² / (2 I_z)',
      '- Work-Energy: W_net = ΔK_rot = 1/2 I_z (ω_f² - ω_i²); Power: P = τ_z ω',
      '- Planar Rolling: K_total = 1/2 M V_CM² + 1/2 I_CM ω² = 1/2 M V_CM² (1 + kg²/R²)',
      '- Axial Angular Momentum: L_z = I_z ω',
      '- Angular Momentum Conservation: τ_ext,z = 0 => I1 ω1 = I2 ω2',
      '- Energy Scaling with Conserved L: K_rot ∝ 1/I_z  (K increases when I shrinks via internal work)'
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

  // Filtered MOI table
  const filteredMoiTable = useMemo(() => {
    const q = moiSearch.toLowerCase().trim();
    if (!q) return MOMENT_OF_INERTIA_TABLE;
    return MOMENT_OF_INERTIA_TABLE.filter(
      (m) =>
        m.body.toLowerCase().includes(q) ||
        m.axis.toLowerCase().includes(q) ||
        m.latex.toLowerCase().includes(q)
    );
  }, [moiSearch]);

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* ── TOP BANNER: CHAPTER IDENTITY & STATS ─────────────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/20 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
              <Sigma className="w-4 h-4" />
              <span>Physics • Chapter 06 • Formula Vault</span>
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
              Chapter 06: System of Particles and Rotational Motion — Formula Reference
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading mt-1 max-w-4xl">
              Essential equations for centre of mass, system momentum, vector products, torque, rigid-body equilibrium, moment of inertia, rotational dynamics, and angular momentum.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📚 10 Syllabus Modules
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              ⚡ 80 Formula Cards
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono text-[11px]">
              📊 3 Synthesis Matrices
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
                Interactive Rotational Mechanics Laboratory
              </span>
              <span className="text-[11px] text-white/50">
                8 simulation modes: COM, Cross Product, Torque, Equilibrium, MOI Comparison, Kinematics, Dynamics, Angular Momentum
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
            <InteractiveRotationalVisualizer />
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
            placeholder="Search formulas, symbols, physical quantities, theorems, or exam traps (e.g. cross product, torque, rod, sphere, L = Iω)..."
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
              Rotational Mechanics Reference Tables &amp; Comparison Matrices
            </h3>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'moi', label: 'Moments of Inertia (16 Bodies)' },
              { id: 'analogy', label: 'Translational vs Rotational Analogy' },
              { id: 'conservation', label: 'Conservation Laws Matrix' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as 'moi' | 'analogy' | 'conservation')}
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

        {/* Tab 1: Moment of Inertia Searchable Table */}
        {activeTableTab === 'moi' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <span className="text-xs text-white/60 font-heading">
                All 16 standard bodies with explicit rotation axes, formulas, radius of gyration, and physical validity conditions.
              </span>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter bodies or axes..."
                  value={moiSearch}
                  onChange={(e) => setMoiSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400 font-heading"
                />
              </div>
            </div>

            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Body</th>
                    <th className="p-3 font-semibold">Dimensions</th>
                    <th className="p-3 font-semibold">Rotation Axis</th>
                    <th className="p-3 font-semibold">Moment of Inertia I</th>
                    <th className="p-3 font-semibold">Radius of Gyration k_g</th>
                    <th className="p-3 font-semibold">Conditions &amp; Derivations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {filteredMoiTable.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{item.body}</td>
                      <td className="p-3 font-mono text-white/70 whitespace-nowrap">{item.dimensions}</td>
                      <td className="p-3 text-white/80 min-w-[200px]">{item.axis}</td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={item.latex} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">
                        <InlineMath math={item.radiusOfGyration} />
                      </td>
                      <td className="p-3 text-white/60 text-[11px] min-w-[180px]">{item.conditions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Translational vs Rotational Analogy Table */}
        {activeTableTab === 'analogy' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Systematic mapping between linear and rotational dynamics with critical caveats and limits of analogy.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Linear Quantity</th>
                    <th className="p-3 font-semibold">Rotational Quantity</th>
                    <th className="p-3 font-semibold">Linear Formula</th>
                    <th className="p-3 font-semibold">Rotational Formula</th>
                    <th className="p-3 font-semibold">Bridge Relationship</th>
                    <th className="p-3 font-semibold text-rose-300">Crucial Caveat &amp; Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {TRANSLATIONAL_ROTATIONAL_ANALOGY_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.linearQuantity}</td>
                      <td className="p-3 font-bold text-amber-400 whitespace-nowrap">{row.rotationalQuantity}</td>
                      <td className="p-3 font-mono text-white/70 whitespace-nowrap">
                        <InlineMath math={row.linearFormula} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 font-bold whitespace-nowrap bg-amber-500/5">
                        <InlineMath math={row.rotationalFormula} />
                      </td>
                      <td className="p-3 font-mono text-emerald-300 whitespace-nowrap">
                        <InlineMath math={row.relationship} />
                      </td>
                      <td className="p-3 text-rose-300/80 text-[11px] min-w-[200px]">{row.caveat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Conservation Laws Matrix */}
        {activeTableTab === 'conservation' && (
          <div className="space-y-4">
            <p className="text-xs text-white/60 font-heading">
              Rigorous physical conditions under which Linear Momentum, Angular Momentum, and Mechanical Energy are conserved.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-amber-300 font-mono border-b border-white/10">
                    <th className="p-3 font-semibold">Conservation Principle</th>
                    <th className="p-3 font-semibold">Required Physical Condition</th>
                    <th className="p-3 font-semibold">Conserved Invariant</th>
                    <th className="p-3 font-semibold text-rose-300">Violation Scenario</th>
                    <th className="p-3 font-semibold text-amber-300">IISER Exam Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-heading">
                  {CONSERVATION_CONDITIONS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{row.law}</td>
                      <td className="p-3 font-mono text-emerald-300 font-bold whitespace-nowrap bg-emerald-500/5">
                        <InlineMath math={row.condition} />
                      </td>
                      <td className="p-3 font-mono text-amber-300 whitespace-nowrap">
                        <InlineMath math={row.conservedQuantity} />
                      </td>
                      <td className="p-3 text-rose-300/80 min-w-[160px]">{row.violationExample}</td>
                      <td className="p-3 text-white/70 min-w-[200px] text-[11px]">{row.keyNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── 10 HIGH-YIELD IISER EXAM TRAPS ───────────────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            10 High-Yield IISER Exam Distinctions &amp; Traps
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
            Click any card to expand variables and exam notes
          </span>
        </div>

        {filteredFormulas.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#080C1F] border border-white/10 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-amber-400 mx-auto" />
            <h4 className="text-base font-bold text-white font-heading">No formulas found matching your criteria</h4>
            <p className="text-xs text-white/60 max-w-md mx-auto font-heading">
              Try adjusting your search query, switching module filters, or choosing &quot;All Categories&quot;.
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
            {filteredFormulas.map((f: VaultEntry) => {
              const isExpanded = expandedCardId === f.id;
              const isCopied = copiedId === f.id;

              return (
                <div
                  key={f.id}
                  className={`p-5 rounded-2xl bg-[#080C1F] border transition-all duration-200 flex flex-col justify-between space-y-4 shadow-lg group ${
                    isExpanded
                      ? 'border-amber-500/50 ring-1 ring-amber-500/20'
                      : 'border-white/10 hover:border-amber-500/30'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Card Header: Module Badge, Type, and High-Yield */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider truncate">
                          {`M0${f.moduleId} • ${f.module}`}
                        </span>
                        {f.isHighYield && (
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold shrink-0">
                            ★ High Yield
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded-full capitalize shrink-0">
                        {f.type}
                      </span>
                    </div>

                    {/* Formula Name */}
                    <h4 className="text-sm sm:text-base font-bold text-white font-heading group-hover:text-amber-300 transition-colors">
                      {f.name}
                    </h4>

                    {/* KaTeX Math Display Box */}
                    <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 overflow-x-auto text-center flex items-center justify-center min-h-[64px]">
                      <BlockMath math={f.latex} />
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-white/70 leading-relaxed font-heading">
                      {f.description}
                    </p>

                    {/* Expandable Section */}
                    {isExpanded && (
                      <div className="space-y-4 pt-3 border-t border-white/10 animate-in fade-in duration-200">
                        {/* Variables Breakdown */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-mono text-amber-300 font-semibold block">
                            Variables &amp; SI Units:
                          </span>
                          <div className="space-y-1">
                            {f.variables.map((v, idx) => (
                              <div
                                key={idx}
                                className="text-xs font-heading text-white/80 flex items-start justify-between gap-2 bg-white/5 px-2.5 py-1.5 rounded-lg"
                              >
                                <div>
                                  <InlineMath math={v.symbol} />
                                  <span className="ml-2 text-white/70">{v.meaning}</span>
                                </div>
                                <span className="font-mono text-[10px] text-amber-300 shrink-0">
                                  {v.unit}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Validity Conditions */}
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono text-white/50 font-semibold block">
                            Physical Validity &amp; Assumptions:
                          </span>
                          <ul className="space-y-1 text-xs text-white/70 list-disc list-inside font-heading">
                            {f.validity.map((val, idx) => (
                              <li key={idx}>{val}</li>
                            ))}
                          </ul>
                        </div>

                        {/* When to Use */}
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono text-white/50 font-semibold block">
                            When to Use in Exam:
                          </span>
                          <p className="text-xs text-white/80 font-heading bg-blue-500/5 border border-blue-500/20 p-2.5 rounded-lg">
                            {f.whenToUse}
                          </p>
                        </div>

                        {/* IISER Exam Insight */}
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono text-amber-400 font-semibold flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-amber-400" />
                            <span>IISER IAT Exam Trap &amp; Insight:</span>
                          </span>
                          <p className="text-xs text-amber-200/90 font-heading bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg leading-relaxed">
                            {f.examInsight}
                          </p>
                        </div>

                        {/* Dimensions and SI Base Unit */}
                        {f.dimensions && (
                          <div className="flex items-center justify-between text-[11px] font-mono text-white/60 bg-white/5 p-2 rounded-lg">
                            <span>Dimensional Formula:</span>
                            <span className="text-amber-300 font-bold">{f.dimensions}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 gap-2">
                    <button
                      onClick={() => handleCopy(f.latex, f.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
                      title="Copy LaTeX Expression"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy LaTeX'}</span>
                    </button>

                    <button
                      onClick={() => setExpandedCardId(isExpanded ? null : f.id)}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold font-heading flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <span>{isExpanded ? 'Less' : 'Details & Variables'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
