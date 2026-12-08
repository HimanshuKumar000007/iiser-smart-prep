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
  Atom,
  Wind,
  Gauge,
  Thermometer,
  ShieldAlert,
  Clock,
  RefreshCw,
  Waves,
  CircleDot
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  PERIODIC_MOTION_TABLE,
  SHM_DISPLACEMENT_TABLE,
  CIRCULAR_MOTION_PROJECTION_TABLE,
  KINEMATICS_EXTREMA_TABLE,
  FORCE_AND_SPRING_TABLE,
  SHM_ENERGY_TABLE,
  SIMPLE_PENDULUM_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  PeriodicMotionTableItem,
  SHMDisplacementTableItem,
  CircularMotionProjectionTableItem,
  KinematicsExtremaTableItem,
  ForceAndSpringTableItem,
  SHMEnergyTableItem,
  SimplePendulumTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveOscillationsVisualizer } from './InteractiveOscillationsVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    'periodic' | 'displacement' | 'circular' | 'kinematics' | 'spring' | 'energy' | 'pendulum'
  >('kinematics');

  // 25+ Quick preset search chips for high-frequency Oscillations queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'a = -ω²x (Defining)', query: 'defining' },
    { label: 'x = A cos(ωt + φ)', query: 'displacement' },
    { label: 'v = ±ω√(A² - x²)', query: 'velocity' },
    { label: 'a_max = ω²A', query: 'max acceleration' },
    { label: 'v_max = ωA', query: 'max velocity' },
    { label: 'T = 2π√(m/k)', query: 'spring period' },
    { label: 'T = 2π√(L/g)', query: 'pendulum period' },
    { label: 'F = -kx', query: 'hooke' },
    { label: 'U = ½kx²', query: 'potential energy' },
    { label: 'K = ½k(A² - x²)', query: 'kinetic energy' },
    { label: 'E = ½kA²', query: 'total energy' },
    { label: 'K = U at x = A/√2', query: 'equal energy' },
    { label: 'Energy frequency 2ω', query: 'energy frequency' },
    { label: '0 to A/2 in T/12', query: 'journey time' },
    { label: 'A/2 to A in T/6', query: 'journey time' },
    { label: 'Vertical shift ΔL = mg/k', query: 'vertical spring' },
    { label: 'Series: 1/k_s = 1/k1 + 1/k2', query: 'series' },
    { label: 'Parallel: k_p = k1 + k2', query: 'parallel' },
    { label: 'Cut spring k\' = nk', query: 'cut spring' },
    { label: 'Seconds pendulum L = g/π²', query: 'seconds pendulum' },
    { label: 'Thermal drift ΔT/T = ½αΔθ', query: 'thermal' },
    { label: 'Borda expansion sin²(θ/2)', query: 'borda' },
    { label: 'Effective mass m + m_s/3', query: 'spring mass' },
    { label: 'U-tube liquid T = 2π√(h/g)', query: 'u-tube' },
    { label: 'Floating cylinder T = 2π√(m/Aρg)', query: 'floating' },
    { label: 'Phase difference π/2 & π', query: 'phase lead' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 13: Oscillations Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Periodic & Oscillatory Motions:',
      '- Time Period & Frequency: T = 1/f,  f = 1/T,  omega = 2 pi f = 2 pi / T',
      '- Harmonic Criterion: f(t + T) = f(t)',
      '- Fourier Superposition: Any periodic motion = superposition of harmonic sines and cosines.',
      '',
      '### 2. Simple Harmonic Motion (SHM) Defining Laws:',
      '- Acceleration-Displacement Relation: a = -omega^2 x',
      '- Differential Equation: d^2x/dt^2 + omega^2 x = 0',
      '- Standard Displacement: x(t) = A cos(omega t + phi)  or  x(t) = A sin(omega t + phi\')',
      '- Angular Frequency: omega = 2 pi / T = sqrt(k / m)',
      '',
      '### 3. SHM Kinematics & Reference Circle:',
      '- Velocity vs Position: v(x) = +/- omega sqrt(A^2 - x^2)',
      '- Velocity vs Time: v(t) = -A omega sin(omega t + phi)',
      '- Maximum Velocity: v_max = omega A  (at equilibrium x = 0)',
      '- Acceleration vs Time: a(t) = -A omega^2 cos(omega t + phi) = -omega^2 x(t)',
      '- Maximum Acceleration: a_max = omega^2 A  (at extrema x = +/- A)',
      '- Phase Relations: Velocity leads displacement by pi/2; acceleration leads velocity by pi/2 and displacement by pi.',
      '- Phase Space Trajectory: (x/A)^2 + (v / v_max)^2 = 1 (Clockwise ellipse)',
      '',
      '### 4. Journey Times & Non-Uniform Motion:',
      '- Center to Half-Amplitude (0 -> A/2): t = T / 12  (Fast transit)',
      '- Half-Amplitude to Extreme (A/2 -> A): t = T / 6  (Twice as long as 0 -> A/2!)',
      '- Complete Quarter Cycle (0 -> A): t = T / 4 = T/12 + T/6',
      '',
      '### 5. Force Law & Spring Systems:',
      '- Restoring Force: F = -k x = -m omega^2 x',
      '- Force Constant: k = m omega^2 = 4 pi^2 m / T^2',
      '- Mass-Spring Period: T = 2 pi sqrt(m / k)',
      '- Vertical Spring Equilibrium Shift: Delta L_eq = m g / k',
      '- Vertical Spring Period: T = 2 pi sqrt(m / k) (Completely independent of g!)',
      '- Series Springs: 1 / k_s = 1 / k_1 + 1 / k_2  ->  k_s = k_1 k_2 / (k_1 + k_2)',
      '- Parallel Springs: k_p = k_1 + k_2',
      '- Spring Cut into n parts: k\' = n k  ->  T\' = T / sqrt(n)',
      '- Spring Effective Mass: m_eff = m + m_spring / 3',
      '',
      '### 6. Energy in Simple Harmonic Motion:',
      '- Potential Energy: U(x) = 1/2 k x^2 = 1/2 m omega^2 x^2',
      '- Kinetic Energy: K(x) = 1/2 m v^2 = 1/2 k (A^2 - x^2)',
      '- Total Mechanical Energy: E = K + U = 1/2 k A^2 = 1/2 m omega^2 A^2 = CONSTANT',
      '- Equal Energy Position: K = U = E / 2 occurs strictly at x = +/- A / sqrt(2) ~ 0.707 A',
      '- At x = A / 2: U = E / 4 (25%), K = 3E / 4 (75%)',
      '- Energy Time Frequency: U(t) and K(t) oscillate at 2 omega (frequency 2f, period T/2)',
      '- Time-Averaged Energies: <K>_time = <U>_time = E / 2',
      '- Position-Averaged Energies: <K>_pos = (2/3) E,  <U>_pos = (1/3) E',
      '',
      '### 7. The Simple Pendulum:',
      '- Restoring Torque: tau = -m g L sin(theta) ~ -m g L theta',
      '- Angular Frequency: omega = sqrt(g / L)',
      '- Small-Angle Period: T = 2 pi sqrt(L / g) (Strictly independent of bob mass m!)',
      '- Borda Formula: T ~ T_0 [1 + 1/4 sin^2(theta_0 / 2)] ~ T_0 [1 + theta_0^2 / 16]',
      '- Seconds Pendulum: T = 2.000 s  ->  L = g / pi^2 ~ 0.993 m',
      '- Thermal Drift: Delta T / T = 1/2 alpha Delta theta',
      '- Daily Time Loss / Gain: Delta t = 43200 alpha Delta theta s/day',
      '- Pendulum in Accelerating Lift: T = 2 pi sqrt(L / g_eff) where g_eff = g +/- a'
    ].join('\n');

    navigator.clipboard.writeText(lines);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter cards by module, classification, and multi-field search
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((card) => {
      const matchesModule =
        selectedModule === 'all' ||
        card.moduleId === parseInt(selectedModule.replace('module-', ''), 10);

      const matchesType = selectedType === 'all' || card.type === selectedType;

      if (!searchTerm.trim()) {
        return matchesModule && matchesType;
      }

      const q = searchTerm.toLowerCase().trim();
      const matchesText =
        card.name.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q) ||
        card.latex.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q) ||
        card.examInsight.toLowerCase().includes(q) ||
        card.variables.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.unit.toLowerCase().includes(q)
        );

      return matchesModule && matchesType && matchesText;
    });
  }, [searchTerm, selectedModule, selectedType]);

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading">
      {/* ── 1. CHAPTER HEADER CARD ────────────────────────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
              <Sigma className="w-3.5 h-3.5" />
              Formula Vault • Chapter 13
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              7 Syllabus Modules • 90+ Verified Equations
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                isVisualizerOpen
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <Waves className="w-3.5 h-3.5" />
              <span>{isVisualizerOpen ? 'Hide Interactive Lab' : 'Launch Interactive Lab'}</span>
            </button>

            <button
              onClick={handleCopyCheatSheet}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copy entire Chapter 13 formula summary as formatted markdown"
            >
              {copiedCheatSheet ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied Vault!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export Cheat Sheet</span>
                  <span className="sm:hidden">Export</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight font-heading">
            Chapter 13: Oscillations — Premium Formula Index
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-3xl">
            Complete, authoritative formula repository covering frequency (<InlineMath math="f = 1/T" />), the fundamental SHM defining law (<InlineMath math="a = -\omega^2 x" />), displacement harmonic solutions (<InlineMath math="x = A\cos(\omega t + \phi)" />), position-dependent velocity (<InlineMath math="v = \pm\omega\sqrt{A^2 - x^2}" />), Hooke&apos;s law, vertical equilibrium shift (<InlineMath math="\Delta L = mg/k" />), energy frequency doubling (<InlineMath math="2\omega" />), and simple pendulum isochronism (<InlineMath math="T = 2\pi\sqrt{L/g}" />).
          </p>
        </div>
      </div>

      {/* ── 2. INTERACTIVE SIMULATION LAB DRAWER ───────────────────────────── */}
      {isVisualizerOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
          <InteractiveOscillationsVisualizer />
        </div>
      )}

      {/* ── 3. SEARCH & FILTER CONTROLS ────────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        {/* Search input */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search formulas (e.g., 'a = -ω²x', 'velocity in shm', 'equal energy', 'series springs', 'borda')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#040611] border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-500 font-sans transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/40 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 25+ Quick Search Chips */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/40">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>High-Yield Fast Filters:</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const isActive = searchTerm === chip.query;
              return (
                <button
                  key={chip.label}
                  onClick={() => setSearchTerm(chip.query)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-amber-500 text-black font-bold shadow-sm'
                      : 'bg-[#040611] text-white/60 hover:text-white hover:bg-white/5 border border-white/10'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Module Filter Pills */}
        <div className="space-y-1.5 pt-1 border-t border-white/5">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3 h-3 text-amber-400" />
              <span>Syllabus Modules:</span>
            </span>
            <span className="text-amber-400 font-bold">
              Showing {filteredCards.length} of {FORMULA_VAULT_CARDS.length} Equations
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading ${
                selectedModule === 'all'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>
            {SYLLABUS_MODULES.map((mod) => {
              const isSelected = selectedModule === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                      : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
                  }`}
                >
                  <span>{mod.number}.</span>
                  <span>{mod.shortTitle}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-black/20 text-black' : 'bg-white/5 text-white/40'}`}>
                    {mod.cardCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Classification Type Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          <span className="text-[11px] font-mono text-white/40 shrink-0 mr-1 hidden sm:inline">Type:</span>
          {[
            { id: 'all', label: 'All Types' },
            { id: 'core', label: 'Core Laws' },
            { id: 'equation', label: 'Equations' },
            { id: 'conservation', label: 'Conservation' },
            { id: 'theorem', label: 'Theorems' },
            { id: 'rule', label: 'Rules & Bounds' }
          ].map((t) => {
            const isActive = selectedType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-white/20 text-white font-bold border border-white/30'
                    : 'bg-[#040611] text-white/50 hover:text-white border border-white/5'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 4. SPECIALIZED SCIENTIFIC REFERENCE TABLES ─────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Specialized Quick-Reference Tables
            </h3>
          </div>

          {/* Table Tab Selector */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {[
              { id: 'kinematics', label: '1. Kinematics Extrema' },
              { id: 'energy', label: '2. Energy in SHM' },
              { id: 'spring', label: '3. Springs & Systems' },
              { id: 'pendulum', label: '4. Pendulum Systems' },
              { id: 'circular', label: '5. Reference Circle' },
              { id: 'displacement', label: '6. Displacement Forms' },
              { id: 'periodic', label: '7. Motion Taxonomy' }
            ].map((tab) => {
              const isActive = activeTableTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTableTab(tab.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-black font-bold'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table 1: Kinematics Extrema */}
        {activeTableTab === 'kinematics' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Quantity</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">General Formula</th>
                  <th className="py-2.5 px-3">At Equilibrium (x = 0)</th>
                  <th className="py-2.5 px-3">At Extrema (x = ±A)</th>
                  <th className="py-2.5 px-3">Phase Rel. to x</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {KINEMATICS_EXTREMA_TABLE.map((row) => (
                  <tr key={row.quantity} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.quantity}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.generalFormula} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.atEquilibrium} /></td>
                    <td className="py-2.5 px-3 font-mono text-rose-300 font-bold"><InlineMath math={row.atExtremes} /></td>
                    <td className="py-2.5 px-3 text-amber-200/90 font-mono text-[11px]">{row.phaseRelativeToX}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 2: SHM Energy */}
        {activeTableTab === 'energy' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Energy Type</th>
                  <th className="py-2.5 px-3">vs Displacement x</th>
                  <th className="py-2.5 px-3">vs Time t</th>
                  <th className="py-2.5 px-3">Max Value</th>
                  <th className="py-2.5 px-3">Min Value</th>
                  <th className="py-2.5 px-3">Equal Energy Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {SHM_ENERGY_TABLE.map((row) => (
                  <tr key={row.energyType} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.energyType}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.vsDisplacement} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.vsTime} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.maxValue} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/50">{row.minValue}</td>
                    <td className="py-2.5 px-3 font-mono text-purple-300 font-bold"><InlineMath math={row.equalEnergyPosition} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 3: Springs & Force Systems */}
        {activeTableTab === 'spring' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Configuration</th>
                  <th className="py-2.5 px-3">Restoring Force</th>
                  <th className="py-2.5 px-3">Effective Stiffness</th>
                  <th className="py-2.5 px-3">Angular Freq ω</th>
                  <th className="py-2.5 px-3">Time Period T</th>
                  <th className="py-2.5 px-3">Key Validity Condition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {FORCE_AND_SPRING_TABLE.map((row) => (
                  <tr key={row.configuration} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.configuration}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.restoringForceEq} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300 font-bold"><InlineMath math={row.effectiveStiffness} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.angularFrequency} /></td>
                    <td className="py-2.5 px-3 font-mono text-rose-300"><InlineMath math={row.timePeriod} /></td>
                    <td className="py-2.5 px-3 text-white/70 max-w-xs">{row.validityCondition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 4: Pendulum Systems */}
        {activeTableTab === 'pendulum' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Regime / Case</th>
                  <th className="py-2.5 px-3">Exact Expression</th>
                  <th className="py-2.5 px-3">Approximation</th>
                  <th className="py-2.5 px-3">Time Period</th>
                  <th className="py-2.5 px-3">Dependences</th>
                  <th className="py-2.5 px-3">Limitations & Pitfalls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {SIMPLE_PENDULUM_TABLE.map((row) => (
                  <tr key={row.regimeOrParameter} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.regimeOrParameter}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.exactExpression} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.smallAngleApproximation} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300 font-bold"><InlineMath math={row.periodFormula} /></td>
                    <td className="py-2.5 px-3 text-white/80">{row.dependences}</td>
                    <td className="py-2.5 px-3 text-amber-200/90 max-w-xs">{row.limitations}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 5: Reference Circle & Phasors */}
        {activeTableTab === 'circular' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Quantity in UCM</th>
                  <th className="py-2.5 px-3">UCM Expression</th>
                  <th className="py-2.5 px-3">Diameter Projection</th>
                  <th className="py-2.5 px-3">SHM Equivalent</th>
                  <th className="py-2.5 px-3">Phase Relationship</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {CIRCULAR_MOTION_PROJECTION_TABLE.map((row) => (
                  <tr key={row.quantityInUCM} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.quantityInUCM}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.ucmExpression} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.diameterProjection} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300 font-bold"><InlineMath math={row.shmEquivalent} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.phaseRelationship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 6: SHM Displacement Forms */}
        {activeTableTab === 'displacement' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Parameter / Form</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Cosine Form</th>
                  <th className="py-2.5 px-3">Sine Form</th>
                  <th className="py-2.5 px-3">Initial Condition (t = 0)</th>
                  <th className="py-2.5 px-3">Physical Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {SHM_DISPLACEMENT_TABLE.map((row) => (
                  <tr key={row.parameter} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.parameter}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.cosineForm} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.sineForm} /></td>
                    <td className="py-2.5 px-3 font-mono text-rose-300">{row.initialCondition}</td>
                    <td className="py-2.5 px-3 text-white/70">{row.physicalMeaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 7: Periodic & Oscillatory Motions */}
        {activeTableTab === 'periodic' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Motion Type</th>
                  <th className="py-2.5 px-3">Defining Characteristic</th>
                  <th className="py-2.5 px-3">Mathematical Condition</th>
                  <th className="py-2.5 px-3">Period / Frequency</th>
                  <th className="py-2.5 px-3">Practical Example</th>
                  <th className="py-2.5 px-3">IISER Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {PERIODIC_MOTION_TABLE.map((row) => (
                  <tr key={row.motionType} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.motionType}</td>
                    <td className="py-2.5 px-3 text-white/80">{row.characteristic}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.mathematicalRelation} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.periodOrFrequency} /></td>
                    <td className="py-2.5 px-3 text-emerald-300/90">{row.practicalExample}</td>
                    <td className="py-2.5 px-3 text-rose-300/90 max-w-xs">{row.examPitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── 5. MASTER FORMULA CARDS GRID ───────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Comprehensive Formula Cards ({filteredCards.length})
            </h3>
          </div>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-amber-400 hover:text-amber-300 font-mono cursor-pointer"
            >
              Clear Search Filter
            </button>
          )}
        </div>

        {filteredCards.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <HelpCircle className="w-8 h-8 text-white/30 mx-auto" />
            <h4 className="text-sm font-bold text-white">No matching formulas found</h4>
            <p className="text-xs text-white/60 max-w-sm mx-auto font-sans">
              Try searching for &quot;defining&quot;, &quot;velocity in shm&quot;, &quot;equal energy&quot;, &quot;series springs&quot;, or click one of the quick chips above.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedModule('all');
                setSelectedType('all');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold font-mono hover:bg-amber-400 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card: VaultEntry) => {
              const isExpanded = expandedCardId === card.id;
              const isCopied = copiedId === card.id;

              return (
                <div
                  key={card.id}
                  className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Top tags row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold uppercase">
                          Mod {card.moduleId} • {card.category}
                        </span>
                        {card.isHighYield && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold">
                            High-Yield
                          </span>
                        )}
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/5 uppercase">
                          {card.type}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(card.latex, card.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                        title="Copy LaTeX formula"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Formula Name */}
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                      {card.name}
                    </h4>

                    {/* LaTeX Formula Block */}
                    <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 text-center overflow-x-auto no-scrollbar">
                      <BlockMath math={card.latex} />
                    </div>

                    {/* Description */}
                    <p className="text-xs text-white/70 leading-relaxed font-sans">
                      {card.description}
                    </p>

                    {/* Expandable Deep Details */}
                    {isExpanded && (
                      <div className="space-y-3 pt-3 border-t border-white/10 animate-in fade-in duration-200">
                        {/* Variables list */}
                        {card.variables.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[11px] font-mono font-bold text-white/50 uppercase block">
                              Variable Definitions:
                            </span>
                            <div className="grid grid-cols-1 gap-1 text-xs">
                              {card.variables.map((v, idx) => (
                                <div key={idx} className="flex items-baseline justify-between gap-2 py-0.5 border-b border-white/5 font-sans">
                                  <span className="font-mono text-amber-300 shrink-0 font-bold">
                                    <InlineMath math={v.symbol} />
                                  </span>
                                  <span className="text-white/70 text-right flex-1 truncate">{v.meaning}</span>
                                  <span className="font-mono text-white/40 text-[11px] shrink-0">
                                    [<InlineMath math={v.unit} />]
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Validity conditions */}
                        {card.validity.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">
                              Validity Conditions & Assumptions:
                            </span>
                            <ul className="list-disc list-inside space-y-0.5 text-xs text-white/70 font-sans">
                              {card.validity.map((cond, idx) => (
                                <li key={idx}>{cond}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Sign Convention */}
                        {card.signConvention && (
                          <div className="p-2.5 rounded-lg bg-white/5 text-xs text-white/80 font-sans">
                            <strong className="text-cyan-300 font-mono block text-[11px] mb-0.5">Sign Convention:</strong>
                            {card.signConvention}
                          </div>
                        )}

                        {/* When to use */}
                        <div className="p-2.5 rounded-lg bg-white/5 text-xs text-white/80 font-sans">
                          <strong className="text-amber-300 font-mono block text-[11px] mb-0.5">When to Use:</strong>
                          {card.whenToUse}
                        </div>

                        {/* IISER IAT Insight */}
                        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans">
                          <strong className="text-amber-400 font-bold block text-[11px] mb-1 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                            IISER IAT Insight & Pitfall:
                          </strong>
                          {card.examInsight}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                    <button
                      onClick={() => setExpandedCardId(isExpanded ? null : card.id)}
                      className="text-amber-400 hover:text-amber-300 font-mono text-[11px] flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Less details' : 'View full analysis'}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {card.dimensions && (
                      <span className="text-[10px] font-mono text-white/40">
                        Dim: <InlineMath math={card.dimensions} />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 6. 30 CRITICAL IISER IAT EXAM TRAPS & WARNINGS ─────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              30 High-Yield IISER IAT Conceptual Pitfalls & Traps
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Frequently tested misconceptions in Oscillations that trip up students every year in IISER IAT and JEE Advanced.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
          {EXAM_INSIGHTS.map((trap) => (
            <div
              key={trap.id}
              className="p-4 rounded-xl bg-[#040611] border border-white/10 hover:border-amber-500/30 transition-all space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white font-heading">{trap.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                  {trap.highYieldTag}
                </span>
              </div>

              <div className="text-xs space-y-1 font-sans">
                <p className="text-rose-300/90">
                  <strong className="text-rose-400 font-mono">Common Trap: </strong>
                  {trap.trap}
                </p>
                <p className="text-emerald-300/90">
                  <strong className="text-emerald-400 font-mono">Correct Concept: </strong>
                  {trap.correctConcept}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 font-mono text-xs text-amber-300 text-center">
                <InlineMath math={trap.formula} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 7. 24 SCIENTIFIC NUMERICAL VALIDATION TESTS ────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              24 Scientific Benchmark Numerical Validation Tests (Tests A–X)
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Rigorous test-suite validating all equations against standard OpenStax, Halliday-Resnick, NCERT, and IISER IAT benchmarks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
          {VERIFIED_TEST_CASES.map((tc: TestCase) => (
            <div
              key={tc.id}
              className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-amber-400 font-bold">{tc.id.toUpperCase()}</span>
                  <span className="text-white/40">{tc.category}</span>
                </div>
                <h5 className="text-xs font-bold text-white font-heading">{tc.name}</h5>

                {/* Input specifications */}
                <div className="p-2 rounded bg-white/5 space-y-0.5 text-[11px] font-mono text-white/70">
                  {Object.entries(tc.inputs).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-1 truncate">
                      <span className="text-white/40">{k}:</span>
                      <span className="text-white font-semibold">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="font-mono text-xs text-cyan-300 py-1 text-center">
                  <InlineMath math={tc.expectedFormula} />
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-1">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-white/50">Expected:</span>
                  <span className="text-emerald-400 font-bold">{tc.expectedResult}</span>
                </div>
                <p className="text-[10px] text-white/50 font-sans leading-tight">
                  {tc.scientificCheck}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
