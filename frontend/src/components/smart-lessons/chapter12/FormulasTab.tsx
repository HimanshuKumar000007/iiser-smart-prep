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
  Flame,
  Wind,
  Gauge,
  Thermometer,
  ShieldAlert,
  Clock,
  RefreshCw
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  MOLECULAR_QUANTITIES_TABLE,
  GAS_LAWS_TABLE,
  MOLECULAR_SPEEDS_TABLE,
  EQUIPARTITION_TABLE,
  SPECIFIC_HEATS_TABLE,
  MEAN_FREE_PATH_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  MolecularQuantityTableItem,
  GasLawTableItem,
  MolecularSpeedTableItem,
  EquipartitionTableItem,
  SpecificHeatTableItem,
  MeanFreePathTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveKineticVisualizer } from './InteractiveKineticVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    'quantities' | 'gas_laws' | 'speeds' | 'equipartition' | 'specific_heats' | 'mean_free_path'
  >('speeds');

  // 25+ Quick preset search chips for high-frequency kinetic theory queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'p = ⅓ρv_rms²', query: 'kinetic pressure' },
    { label: 'v_rms = √(3RT/M)', query: 'rms speed' },
    { label: 'v_avg = √(8RT/πM)', query: 'average speed' },
    { label: 'v_mp = √(2RT/M)', query: 'most probable' },
    { label: 'v_mp < v_avg < v_rms', query: 'speed ratio' },
    { label: 'K_trans = (3/2)k_B T', query: 'kinetic energy' },
    { label: 'U = (f/2)nRT', query: 'internal energy' },
    { label: 'Equipartition ½k_B T', query: 'equipartition' },
    { label: 'Mayer: C_P - C_V = R', query: 'mayer' },
    { label: 'γ = 1 + 2/f', query: 'gamma' },
    { label: 'Monatomic f = 3, γ = 5/3', query: 'monatomic' },
    { label: 'Diatomic f = 5, γ = 7/5', query: 'diatomic' },
    { label: 'Vibration f = 7, γ = 9/7', query: 'vibration' },
    { label: 'Non-Linear f = 6, γ = 4/3', query: 'polyatomic' },
    { label: 'λ = 1/(√2 π d² n_N)', query: 'mean free path' },
    { label: 'λ = k_B T / (√2 π d² p)', query: 'pressure lambda' },
    { label: 'Collision cross-section πd²', query: 'cross-section' },
    { label: 'Collision rate z = v_avg/λ', query: 'collision frequency' },
    { label: 'Collision time τ = 1/z', query: 'collision time' },
    { label: 'pV = nRT = N k_B T', query: 'ideal gas' },
    { label: 'Density ρ = pM/(RT)', query: 'density' },
    { label: 'Number density n_N = p/(k_B T)', query: 'number density' },
    { label: 'At const V: λ = const', query: 'constant volume' },
    { label: 'Maxwell distribution', query: 'maxwell' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 12: Kinetic Theory Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Molecular Quantities & Ideal Gas State:',
      '- Avogadro Constant: N_A = 6.02214076 x 10^23 mol^-1',
      '- Particle Count: N = n N_A',
      '- Molecule Mass: m = M_mol / N_A',
      '- State Equation: pV = nRT = N k_B T',
      '- Number Density: n_N = N / V = p / (k_B T)',
      '- Gas Density: rho = m n_N = p M_mol / (RT)',
      '',
      '### 2. Kinetic Theory of Pressure & Energy:',
      '- Kinetic Pressure: p = (1/3) rho v_rms^2 = (1/3) n_N m v_rms^2',
      '- Pressure-Energy Identity: p = (2/3) E_vol = (2/3) (K_trans / V)',
      '- Average Translational KE: K_trans = (3/2) k_B T (Universal for all ideal gases)',
      '- Total Translational KE: K_trans,total = (3/2) n R T',
      '',
      '### 3. Characteristic Molecular Speeds:',
      '- Most Probable Speed: v_mp = sqrt(2RT / M_mol) = sqrt(2 k_B T / m)',
      '- Mean (Average) Speed: v_avg = sqrt(8RT / (pi M_mol)) = sqrt(8 k_B T / (pi m))',
      '- Root-Mean-Square Speed: v_rms = sqrt(3RT / M_mol) = sqrt(3 k_B T / m) = sqrt(3p / rho)',
      '- Speed Ratio: v_mp : v_avg : v_rms = sqrt(2) : sqrt(8/pi) : sqrt(3) ~ 1 : 1.128 : 1.225',
      '- Speed Hierarchy: v_mp < v_avg < v_rms ALWAYS',
      '',
      '### 4. Law of Equipartition of Energy:',
      '- Equipartition: Each active quadratic term has mean energy = (1/2) k_B T',
      '- Translational: f_trans = 3 in 3D',
      '- Rotational: f_rot = 2 (linear), f_rot = 3 (non-linear)',
      '- Vibrational: 1 mode = 2 quadratic terms (1 KE + 1 PE) = 1 k_B T',
      '- Internal Energy: U = (f/2) n R T,  Delta U = (f/2) n R Delta T',
      '',
      '### 5. Specific Heat Capacities & Mayer\'s Relation:',
      '- Mayer\'s Relation: C_P,m - C_V,m = R',
      '- Constant Volume: C_V,m = (f/2) R = R / (gamma - 1)',
      '- Constant Pressure: C_P,m = ((f+2)/2) R = gamma R / (gamma - 1)',
      '- Adiabatic Index: gamma = C_P / C_V = 1 + 2/f',
      '- Monatomic (f = 3): C_V = 1.5R, C_P = 2.5R, gamma = 5/3 ~ 1.67',
      '- Diatomic Rigid (f = 5): C_V = 2.5R, C_P = 3.5R, gamma = 7/5 = 1.40',
      '- Diatomic + Vib (f = 7): C_V = 3.5R, C_P = 4.5R, gamma = 9/7 ~ 1.29',
      '- Polyatomic Bent (f = 6): C_V = 3.0R, C_P = 4.0R, gamma = 4/3 ~ 1.33',
      '',
      '### 6. Mean Free Path & Collision Dynamics:',
      '- Collision Cross-Section: sigma = pi d^2 = 4 pi r^2',
      '- Master Mean Free Path: lambda = 1 / (sqrt(2) pi d^2 n_N) = k_B T / (sqrt(2) pi d^2 p)',
      '- Pressure Dependency (const T): lambda proportional to 1/p',
      '- Isobaric Dependency (const p): lambda proportional to T',
      '- Isochoric Dependency (const V): lambda = CONSTANT (independent of T!)',
      '- Collision Frequency: z_coll = v_avg / lambda = sqrt(2) pi d^2 n_N v_avg',
      '- Mean Collision Time: tau_coll = 1 / z_coll = lambda / v_avg'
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
              Formula Vault • Chapter 12
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              6 Syllabus Modules • 84 Verified Equations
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
              <Atom className="w-3.5 h-3.5" />
              <span>{isVisualizerOpen ? 'Hide Interactive Lab' : 'Launch Interactive Lab'}</span>
            </button>

            <button
              onClick={handleCopyCheatSheet}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copy entire Chapter 12 formula summary as formatted markdown"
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
            Chapter 12: Kinetic Theory — Formula Reference
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-3xl">
            Complete, authoritative formula reference connecting microscopic molecular collisions to macroscopic gas pressure, absolute temperature, characteristic speeds (<InlineMath math="v_{\text{mp}} < v_{\text{avg}} < v_{\text{rms}}" />), classical equipartition of energy, molar heat capacities, and the Clausius-Maxwell mean free path (<InlineMath math="\lambda = \frac{k_B T}{\sqrt{2}\pi d^2 p}" />).
          </p>
        </div>
      </div>

      {/* ── 2. INTERACTIVE SIMULATION LAB DRAWER ───────────────────────────── */}
      {isVisualizerOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
          <InteractiveKineticVisualizer />
        </div>
      )}

      {/* ── 3. SEARCH & FILTER CONTROLS ────────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        {/* Search input */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search formulas (e.g., 'rms speed', 'v_mp < v_avg', 'mean free path', 'equipartition', 'Mayer')..."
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

        {/* 6 Module Filter Pills */}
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
              { id: 'speeds', label: '1. Molecular Speeds' },
              { id: 'mean_free_path', label: '2. Mean Free Path' },
              { id: 'equipartition', label: '3. Equipartition' },
              { id: 'specific_heats', label: '4. Specific Heats & γ' },
              { id: 'gas_laws', label: '5. Gas Laws' },
              { id: 'quantities', label: '6. Quantities & Units' }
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

        {/* Table 1: Characteristic Speeds */}
        {activeTableTab === 'speeds' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Characteristic Speed</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Molecular Formula</th>
                  <th className="py-2.5 px-3">Molar Formula</th>
                  <th className="py-2.5 px-3">Ratio to v_mp</th>
                  <th className="py-2.5 px-3">Physical Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {MOLECULAR_SPEEDS_TABLE.map((row) => (
                  <tr key={row.speedType} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.speedType}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.formulaMolecular} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.formulaMolar} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-400 font-bold">{row.ratioToVmp}</td>
                    <td className="py-2.5 px-3 text-white/70 max-w-xs">{row.physicalMeaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 2: Mean Free Path & Collision Parameters */}
        {activeTableTab === 'mean_free_path' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Parameter</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Defining Formula</th>
                  <th className="py-2.5 px-3">At Const T</th>
                  <th className="py-2.5 px-3">At Const p</th>
                  <th className="py-2.5 px-3">At Const V</th>
                  <th className="py-2.5 px-3">Key Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {MEAN_FREE_PATH_TABLE.map((row) => (
                  <tr key={row.parameter} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.parameter}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.formula} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/70"><InlineMath math={row.variationConstantT} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/70"><InlineMath math={row.variationConstantP} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-400 font-bold"><InlineMath math={row.variationConstantV} /></td>
                    <td className="py-2.5 px-3 text-amber-200/80 max-w-xs">{row.commonMisconception}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 3: Equipartition of Energy */}
        {activeTableTab === 'equipartition' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Molecular Geometry</th>
                  <th className="py-2.5 px-3">f_trans</th>
                  <th className="py-2.5 px-3">f_rot</th>
                  <th className="py-2.5 px-3">f_vib</th>
                  <th className="py-2.5 px-3">Total Active f</th>
                  <th className="py-2.5 px-3">Mean Energy per Molecule</th>
                  <th className="py-2.5 px-3">Example Gases</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {EQUIPARTITION_TABLE.map((row) => (
                  <tr key={row.molecularGeometry} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.molecularGeometry}</td>
                    <td className="py-2.5 px-3 font-mono">{row.fTrans}</td>
                    <td className="py-2.5 px-3 font-mono">{row.fRot}</td>
                    <td className="py-2.5 px-3 font-mono">{row.fVibModes}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-400 font-bold">{row.fTotalQuadratic}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.averageEnergyPerMolecule} /></td>
                    <td className="py-2.5 px-3 text-white/60">{row.exampleGases}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 4: Specific Heat Capacities & Gamma */}
        {activeTableTab === 'specific_heats' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Gas Model</th>
                  <th className="py-2.5 px-3">Active f</th>
                  <th className="py-2.5 px-3">C_V,m</th>
                  <th className="py-2.5 px-3">C_P,m</th>
                  <th className="py-2.5 px-3">Adiabatic Index (γ)</th>
                  <th className="py-2.5 px-3">Mayer's Check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {SPECIFIC_HEATS_TABLE.map((row) => (
                  <tr key={row.gasClassification} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.gasClassification}</td>
                    <td className="py-2.5 px-3 font-mono text-white/70">{row.activeDegreesOfFreedom}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.cvMolar} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.cpMolar} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-400 font-bold"><InlineMath math={row.gammaRatio} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/60">{row.mayersCheck}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 5: Gas Laws */}
        {activeTableTab === 'gas_laws' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Law Name</th>
                  <th className="py-2.5 px-3">Constant Constraint</th>
                  <th className="py-2.5 px-3">Mathematical Equation</th>
                  <th className="py-2.5 px-3">Graphical Feature</th>
                  <th className="py-2.5 px-3">IISER Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {GAS_LAWS_TABLE.map((row) => (
                  <tr key={row.lawName} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.lawName}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.constantCondition} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.mathematicalEquation} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.graphicalFeature}</td>
                    <td className="py-2.5 px-3 text-amber-200/90">{row.iiserExamTrap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 6: Molecular Quantities & Units */}
        {activeTableTab === 'quantities' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Quantity</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">SI Unit</th>
                  <th className="py-2.5 px-3">Dimensions</th>
                  <th className="py-2.5 px-3">Defining Formula</th>
                  <th className="py-2.5 px-3">Physical Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {MOLECULAR_QUANTITIES_TABLE.map((row) => (
                  <tr key={row.quantity} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.quantity}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.siUnit} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/60"><InlineMath math={row.dimensions} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.definingFormula} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.physicalSignificance}</td>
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
              Try searching for &quot;rms speed&quot;, &quot;mean free path&quot;, &quot;equipartition&quot;, &quot;mayer&quot;, or click one of the quick chips above.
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

      {/* ── 6. 29 CRITICAL IISER IAT EXAM TRAPS & WARNINGS ─────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              29 High-Yield IISER IAT Conceptual Pitfalls & Traps
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Frequently tested misconceptions in Kinetic Theory that trip up students every year.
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

      {/* ── 7. 21 SCIENTIFIC NUMERICAL VALIDATION TESTS ────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              21 Scientific Benchmark Numerical Validation Tests (Tests A–U)
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Rigorous test-suite validating all equations against standard OpenStax, NCERT, and IISER IAT standards.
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
