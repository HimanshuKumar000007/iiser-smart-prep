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
  CircleDot,
  Box,
  Disc,
  Battery,
  BatteryCharging,
  Power
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  POTENTIAL_DIFFERENCE_TABLE,
  POTENTIAL_DUE_TO_CHARGES_TABLE,
  EQUIPOTENTIAL_SURFACES_TABLE,
  POTENTIAL_ENERGY_TABLE,
  CONDUCTORS_TABLE,
  DIELECTRICS_TABLE,
  BASIC_CAPACITANCE_TABLE,
  PARALLEL_PLATE_TABLE,
  DIELECTRIC_EFFECTS_TABLE,
  CAPACITOR_COMBINATIONS_TABLE,
  CAPACITOR_ENERGY_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  PotentialDifferenceTableItem,
  PotentialDueToChargesTableItem,
  EquipotentialSurfacesTableItem,
  PotentialEnergyTableItem,
  ConductorsTableItem,
  DielectricsTableItem,
  BasicCapacitanceTableItem,
  ParallelPlateTableItem,
  DielectricEffectsTableItem,
  CapacitorCombinationsTableItem,
  CapacitorEnergyTableItem,
  ExamInsight,
  VerifiedTestCase
} from './formulaVaultData';
import { InteractivePotentialCapacitanceVisualizer } from './InteractivePotentialCapacitanceVisualizer';

export const FormulasTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModule, setActiveModule] = useState<string>('all');
  const [activeType, setActiveType] = useState<string>('all');
  const [expandedCardIds, setExpandedCardIds] = useState<Set<string>>(new Set(['mod1-potential-def', 'mod12-disconnected-dielectric']));
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState<boolean>(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState<boolean>(false);
  const [isTablesModalOpen, setIsTablesModalOpen] = useState<boolean>(false);
  const [activeTableTab, setActiveTableTab] = useState<number>(0);
  const [isTrapsDrawerOpen, setIsTrapsDrawerOpen] = useState<boolean>(false);
  const [isTestsDrawerOpen, setIsTestsDrawerOpen] = useState<boolean>(false);

  // ── Search Keyword Chips (28 chips) ───────────────────────────────────
  const searchChips = [
    'Electrostatic Potential', 'Potential Difference', 'Potential Gradient',
    'Point Charge Potential', 'Dipole Potential', 'Equatorial Potential',
    'System of Charges', 'Charged Ring', 'Spherical Shell', 'Solid Sphere Center',
    'Equipotential Surfaces', 'Zero Work', 'System Potential Energy',
    'Dipole in External Field', 'Stable Equilibrium', 'Conductor Interior E=0',
    'Cavity Shielding', 'Dielectric Polarisation', 'Bound Surface Charge',
    'Capacitance Definition', 'Isolated Sphere', 'Parallel Plate Capacitor',
    'Battery Disconnected', 'Battery Connected', 'Partial Dielectric Slab',
    'Capacitors in Series', 'Capacitors in Parallel', 'Charge Sharing Energy Loss'
  ];

  // ── Copy Handlers ─────────────────────────────────────────────────────
  const copyFormulaLatex = (latex: string, id: string) => {
    navigator.clipboard.writeText(latex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyCheatSheet = () => {
    const lines = [
      'IISER SmartPrep — Chapter 16: Electrostatic Potential and Capacitance Quick Formula Cheat Sheet',
      '==================================================================================================',
      '1. Potential: V = W_ext / q_0 = -\int E.dr; \Delta V = -\int_A^B E.dr',
      '2. Gradient: E = -dV/dr; \vec{E} = -\vec{\nabla}V',
      '3. Point Charge: V = kq/r; E = kq/r^2; V_ratio = r_2/r_1',
      '4. Dipole: V(r,\theta) \approx kp\cos\theta / r^2; Axial: V = \pm kp/r^2; Equatorial: V = 0',
      '5. Ring (Axis): V = kQ / \sqrt{R^2 + x^2}; Center: V = kQ/R',
      '6. Shell: Outside (r >= R): V = kQ/r; Inside (r <= R): V = kQ/R = constant; E_in = 0',
      '7. Solid Sphere: Outside: kQ/r; Inside: (kQ/2R)(3 - r^2/R^2); Center: V = 1.5 V_surface',
      '8. Equipotential: dV = 0 \implies W = 0; \vec{E} \perp Surface; Spacing \Delta r \propto 1/E',
      '9. Pair Potential Energy: U = k q_1 q_2 / r_{12}; Three Charges: U = k(q1 q2/r12 + q2 q3/r23 + q1 q3/r13)',
      '10. Dipole in External Field: U = -\vec{p}.\vec{E} = -pE\cos\theta; Stable (\theta=0): -pE; Unstable (\theta=180): +pE',
      '11. Conductor Equilibrium: E_in = 0; V_in = V_surf = const; E_surf = (\sigma/\varepsilon_0)n; \sigma \propto 1/R_curv',
      '12. Dielectrics: P = \varepsilon_0 \chi_e E; \kappa = 1 + \chi_e; \sigma_b = P_\perp = \sigma_f(1 - 1/\kappa); E_net = E_0/\kappa',
      '13. Capacitance: C = Q/V; Isolated Sphere: C = 4\pi\varepsilon_0 R = 711 \mu F (Earth)',
      '14. Parallel Plate: C_0 = \varepsilon_0 A / d; E = \sigma/\varepsilon_0 = V/d; Force F = Q^2/(2\varepsilon_0 A) = 0.5 QE',
      '15. Battery Disconnected (Fixed Q): C = \kappa C_0; V = V_0/\kappa; E = E_0/\kappa; U = U_0/\kappa',
      '16. Battery Connected (Fixed V): C = \kappa C_0; V = V_0; Q = \kappa Q_0; E = E_0; U = \kappa U_0; W_batt = 2\Delta U_C',
      '17. Partial Slab: C = \varepsilon_0 A / (d - t + t/\kappa); Metal slab (\kappa \to \infty): C = \varepsilon_0 A / (d - t)',
      '18. Partial Area: C = (\varepsilon_0/d)(A_1 + \kappa A_2)',
      '19. Series: 1/C_eq = \sum 1/C_i; C_eq = C_1 C_2 / (C_1 + C_2); Q_1 = Q_2 = Q_total; V_1 = V (C_2/(C_1+C_2))',
      '20. Parallel: C_eq = C_1 + C_2; V_1 = V_2 = V; Q_1 = Q (C_1/(C_1+C_2))',
      '21. Charge Sharing: V_common = (C_1 V_1 + C_2 V_2)/(C_1 + C_2); \Delta U_loss = 0.5 (C_1 C_2 / (C_1+C_2)) (V_1 - V_2)^2',
      '22. Stored Energy: U = 0.5 C V^2 = Q^2 / (2C) = 0.5 Q V',
      '23. Energy Density: u_E = 0.5 \varepsilon_0 E^2 (vacuum); u_E = 0.5 \kappa \varepsilon_0 E^2 (dielectric)'
    ].join('\n');
    navigator.clipboard.writeText(lines);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2000);
  };

  const toggleExpand = (id: string) => {
    setExpandedCardIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedCardIds(new Set(FORMULA_VAULT_CARDS.map(c => c.id)));
  };

  const collapseAll = () => {
    setExpandedCardIds(new Set());
  };

  // ── Filtered Cards Computation ─────────────────────────────────────────
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter(card => {
      // Module filter
      if (activeModule !== 'all' && card.module !== activeModule) {
        return false;
      }
      // Type filter
      if (activeType !== 'all' && card.type !== activeType) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const inName = card.name.toLowerCase().includes(q);
        const inDesc = card.description.toLowerCase().includes(q);
        const inLatex = card.latex.toLowerCase().includes(q);
        const inModule = card.module.toLowerCase().includes(q);
        const inCategory = card.category.toLowerCase().includes(q);
        const inVars = card.variables.some(v => v.symbol.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q));
        const inInsight = card.examInsight.toLowerCase().includes(q);
        return inName || inDesc || inLatex || inModule || inCategory || inVars || inInsight;
      }
      return true;
    });
  }, [searchQuery, activeModule, activeType]);

  return (
    <div className="w-full bg-[#050816] text-white min-h-screen py-6 px-3 sm:px-6 lg:px-8 space-y-8">
      {/* ── HERO BANNER ──────────────────────────────────────────────── */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#080C1F] via-[#0A102A] to-[#0D1538] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow decorative effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Chapter 16 • Physics Formula Vault</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
              Chapter 16: Electrostatic Potential and Capacitance — Formula Reference
            </h1>
            <p className="text-white/70 text-sm sm:text-base max-w-4xl leading-relaxed">
              Essential equations for electric potential, electrostatic potential energy, equipotential surfaces, conductors, dielectrics, capacitor combinations and stored energy.
            </p>
          </div>

          {/* Metric Badges Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-white/60">Syllabus Modules:</span>
              <span className="font-bold text-white">14</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
              <Sigma className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-white/60">Master Cards:</span>
              <span className="font-bold text-white">{FORMULA_VAULT_CARDS.length}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
              <Table className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-white/60">Reference Tables:</span>
              <span className="font-bold text-white">11</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-white/60">Exam Warnings:</span>
              <span className="font-bold text-white">{EXAM_INSIGHTS.length}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-white/60">Validation Tests:</span>
              <span className="font-bold text-white">{VERIFIED_TEST_CASES.length}</span>
            </div>
          </div>

          {/* Interactive Feature Action Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
            <button
              onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-all shadow-[0_0_16px_rgba(245,158,11,0.3)]"
            >
              <Activity className="w-4 h-4" />
              <span>{isVisualizerOpen ? 'Hide Visualizer Studio' : 'Launch Visualizer Studio'}</span>
            </button>

            <button
              onClick={() => setIsTablesModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
            >
              <Table className="w-4 h-4 text-amber-400" />
              <span>Reference Tables (11)</span>
            </button>

            <button
              onClick={() => setIsTrapsDrawerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Exam Warnings (45)</span>
            </button>

            <button
              onClick={() => setIsTestsDrawerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Validation Tests (29)</span>
            </button>

            <button
              onClick={copyCheatSheet}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors ml-auto"
            >
              {copiedCheatSheet ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
              <span>{copiedCheatSheet ? 'Cheat Sheet Copied!' : 'Copy Master Cheat Sheet'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── EMBEDDED VISUALIZER STUDIO ─────────────────────────────────── */}
      {isVisualizerOpen && (
        <div className="transition-all animate-in fade-in slide-in-from-top-4 duration-300">
          <InteractivePotentialCapacitanceVisualizer />
        </div>
      )}

      {/* ── SEARCH & FILTER CONTROLS ───────────────────────────────────── */}
      <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-4 shadow-xl">
        {/* Search Bar Input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search 108 formulas by name, equation, symbol, quantity, or exam keyword (e.g., 'dielectric', 'equipotential', 'battery', 'charge sharing')..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 28 Quick Filter Keyword Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
          <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" /> Fast Filter:
          </span>
          {searchChips.map(chip => (
            <button
              key={chip}
              onClick={() => setSearchQuery(chip)}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                searchQuery === chip
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* 14 Module Selector Tabs */}
        <div className="space-y-1.5 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" /> Syllabus Modules (14 Topics)
            </span>
            <div className="flex items-center gap-3">
              <button onClick={expandAll} className="text-amber-400 hover:underline">Expand All</button>
              <span className="text-white/20">•</span>
              <button onClick={collapseAll} className="text-white/40 hover:underline">Collapse All</button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
            <button
              onClick={() => setActiveModule('all')}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeModule === 'all'
                  ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>

            {SYLLABUS_MODULES.map(mod => (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.title)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeModule === mod.title
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                <span>{mod.number}. {mod.shortTitle}</span>
                <span className="ml-1.5 opacity-60">({mod.cardCount})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Formula Classification Types Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs">
          <span className="text-white/40 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-amber-400" /> Type:
          </span>
          {[
            { id: 'all', label: 'All Types' },
            { id: 'core', label: 'Core Definitions' },
            { id: 'equation', label: 'Equations' },
            { id: 'theorem', label: 'Theorems' },
            { id: 'conservation', label: 'Conservation Laws' },
            { id: 'rule', label: 'Rules & Bounds' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveType(t.id)}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                activeType === t.id
                  ? 'bg-white/20 text-white font-bold border border-white/30'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
          <span className="ml-auto text-white/40 font-mono">
            Showing {filteredCards.length} of {FORMULA_VAULT_CARDS.length} formulas
          </span>
        </div>
      </div>

      {/* ── FORMULA CARDS GRID ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCards.length === 0 ? (
          <div className="col-span-2 rounded-2xl border border-white/10 bg-[#080C1F] p-12 text-center space-y-3">
            <HelpCircle className="w-10 h-10 text-white/30 mx-auto" />
            <h4 className="font-display font-bold text-lg text-white">No Matching Formulas Found</h4>
            <p className="text-sm text-white/50 max-w-md mx-auto">
              No formulas matched your search query "{searchQuery}". Try selecting "All Modules" or search for broader keywords like "capacitance" or "potential".
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveModule('all'); setActiveType('all'); }}
              className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCards.map(card => {
            const isExpanded = expandedCardIds.has(card.id);
            const isCopied = copiedId === card.id;

            return (
              <div
                key={card.id}
                id={card.id}
                className="rounded-2xl border border-white/10 bg-[#080C1F] hover:border-amber-400/40 transition-all shadow-lg flex flex-col justify-between overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white/60">
                        Module {card.moduleId} • {card.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        card.type === 'core' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                        card.type === 'theorem' ? 'bg-blue-400/10 text-blue-400 border border-blue-400/20' :
                        card.type === 'conservation' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' :
                        card.type === 'rule' ? 'bg-purple-400/10 text-purple-400 border border-purple-400/20' :
                        'bg-white/5 text-white/60'
                      }`}>
                        {card.type}
                      </span>
                      {card.isHighYield && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-400" /> High Yield
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => copyFormulaLatex(card.latex, card.id)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors"
                      title="Copy LaTeX"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                    {card.name}
                  </h3>

                  {/* Math Display Box */}
                  <div className="p-3.5 rounded-xl bg-[#050816] border border-white/5 overflow-x-auto text-amber-300 flex items-center justify-center my-2 shadow-inner">
                    <BlockMath math={card.latex} />
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Expandable Deep Dive Drawer */}
                <div className="border-t border-white/10 bg-[#0A0E24]">
                  <button
                    onClick={() => toggleExpand(card.id)}
                    className="w-full px-5 py-2.5 flex items-center justify-between text-xs font-semibold text-amber-400 hover:text-amber-300 hover:bg-white/5 transition-colors"
                  >
                    <span>{isExpanded ? 'Hide Deep Dive Details' : 'View Variables, Units, Validity & IISER Tip'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {isExpanded && (
                    <div className="p-5 pt-2 space-y-4 border-t border-white/5 text-xs text-white/80">
                      {/* Variables Breakdown Table */}
                      <div>
                        <span className="font-bold text-white text-[11px] uppercase tracking-wider block mb-1.5 text-white/60">
                          Variable Breakdown & SI Units
                        </span>
                        <div className="rounded-lg border border-white/10 overflow-hidden bg-black/20">
                          <table className="w-full text-left text-[11px]">
                            <thead className="bg-white/5 border-b border-white/10 text-white/60">
                              <tr>
                                <th className="p-2">Symbol</th>
                                <th className="p-2">Physical Quantity</th>
                                <th className="p-2">SI Unit</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                              {card.variables.map((v, i) => (
                                <tr key={i} className="hover:bg-white/[0.02]">
                                  <td className="p-2 font-mono text-amber-400 font-bold">
                                    <InlineMath math={v.symbol} />
                                  </td>
                                  <td className="p-2 text-white/80">{v.meaning}</td>
                                  <td className="p-2 font-mono text-white/60">{v.unit}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Dimensions & When to Use */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {card.dimensions && (
                          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">Dimensions</span>
                            <span className="font-mono text-amber-400 font-bold">{card.dimensions}</span>
                          </div>
                        )}
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1 sm:col-span-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">When to Use</span>
                          <span className="text-white/80">{card.whenToUse}</span>
                        </div>
                      </div>

                      {/* Validity Conditions */}
                      {card.validity && card.validity.length > 0 && (
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">Validity & Approximations</span>
                          <ul className="list-disc list-inside space-y-0.5 text-white/70">
                            {card.validity.map((cond, i) => (
                              <li key={i}>{cond}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Sign Convention */}
                      {card.signConvention && (
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">Sign & Reference Conventions</span>
                          <span className="text-white/80">{card.signConvention}</span>
                        </div>
                      )}

                      {/* IISER IAT High-Yield Insight */}
                      {card.examInsight && (
                        <div className="p-3 rounded-lg bg-amber-400/10 border border-amber-400/30 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> IISER IAT High-Yield Insight
                          </span>
                          <p className="text-white/90 leading-relaxed">{card.examInsight}</p>
                        </div>
                      )}

                      {/* Related Formulas Links */}
                      {card.relatedIds && card.relatedIds.length > 0 && (
                        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] text-white/40 uppercase font-semibold mr-1">Related:</span>
                          {card.relatedIds.map(relId => (
                            <button
                              key={relId}
                              onClick={() => {
                                const target = document.getElementById(relId);
                                if (target) {
                                  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                  setExpandedCardIds(prev => new Set(prev).add(relId));
                                } else {
                                  setSearchQuery(relId);
                                }
                              }}
                              className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 text-[10px] font-mono text-amber-400 transition-colors"
                            >
                              {relId}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── 11 REFERENCE TABLES MODAL ──────────────────────────────────── */}
      {isTablesModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  Quick Reference Tables (11 Essential Summaries)
                </h3>
                <p className="text-xs text-white/50">High-yield comparative tables matching official IISER IAT curriculum</p>
              </div>
              <button
                onClick={() => setIsTablesModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Table Tabs */}
            <div className="flex gap-2 overflow-x-auto p-3 border-b border-white/10 bg-[#050816] scrollbar-thin scrollbar-thumb-white/10">
              {[
                '01. Potential & Diff',
                '02. Potential Due to Charges',
                '03. Equipotentials',
                '04. Potential Energy',
                '05. Conductors',
                '06. Dielectrics',
                '07. Basic Capacitance',
                '08. Parallel Plate',
                '09. Dielectric Effects',
                '10. Combinations',
                '11. Capacitor Energy'
              ].map((name, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTableTab(idx)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeTableTab === idx
                      ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            {/* Table Content Area */}
            <div className="p-6 overflow-y-auto space-y-4 max-h-[calc(90vh-140px)]">
              {activeTableTab === 0 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-amber-400">Table 01 — Electrostatic Potential and Potential Difference</h4>
                  <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-white/60 border-b border-white/10">
                        <tr>
                          <th className="p-3">Physical Quantity</th>
                          <th className="p-3">Symbol</th>
                          <th className="p-3">Defining Formula</th>
                          <th className="p-3">Relation to Work</th>
                          <th className="p-3">SI Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {POTENTIAL_DIFFERENCE_TABLE.map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold text-white">{row.quantity}</td>
                            <td className="p-3 font-mono text-amber-400"><InlineMath math={row.symbol} /></td>
                            <td className="p-3 font-mono text-white/80"><InlineMath math={row.definingFormula} /></td>
                            <td className="p-3 text-white/70">{row.relationToWork}</td>
                            <td className="p-3 font-mono text-white/60">{row.siUnit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTableTab === 1 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-amber-400">Table 02 — Potential Due to Different Charge Configurations</h4>
                  <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-white/60 border-b border-white/10">
                        <tr>
                          <th className="p-3">Configuration</th>
                          <th className="p-3">Potential Formula</th>
                          <th className="p-3">Distance Scaling</th>
                          <th className="p-3">Exam Insight</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {POTENTIAL_DUE_TO_CHARGES_TABLE.map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold text-white">{row.configuration}</td>
                            <td className="p-3 font-mono text-amber-400"><InlineMath math={row.potentialFormula} /></td>
                            <td className="p-3 font-mono text-white/70"><InlineMath math={row.distanceScaling} /></td>
                            <td className="p-3 text-white/80">{row.examInsight}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTableTab === 8 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-amber-400">Table 09 — Dielectric Effects: Battery Disconnected vs Connected</h4>
                  <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-white/60 border-b border-white/10">
                        <tr>
                          <th className="p-3">Parameter</th>
                          <th className="p-3">Initial</th>
                          <th className="p-3">Battery Disconnected (Q = const)</th>
                          <th className="p-3">Battery Connected (V = const)</th>
                          <th className="p-3">Factor of Change</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {DIELECTRIC_EFFECTS_TABLE.map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold text-white">{row.parameter}</td>
                            <td className="p-3 font-mono text-white/80"><InlineMath math={row.initialValue} /></td>
                            <td className="p-3 font-mono text-amber-400"><InlineMath math={row.batteryDisconnected} /></td>
                            <td className="p-3 font-mono text-emerald-400"><InlineMath math={row.batteryConnected} /></td>
                            <td className="p-3 text-white/70">{row.factorOfChange}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTableTab === 9 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-amber-400">Table 10 — Capacitor Combinations & Charge Sharing</h4>
                  <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-white/60 border-b border-white/10">
                        <tr>
                          <th className="p-3">Configuration</th>
                          <th className="p-3">Equivalent Capacitance</th>
                          <th className="p-3">Charge & Voltage Distribution</th>
                          <th className="p-3">Exam Pitfall</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {CAPACITOR_COMBINATIONS_TABLE.map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold text-white">{row.configuration}</td>
                            <td className="p-3 font-mono text-amber-400"><InlineMath math={row.equivalentCapacitance} /></td>
                            <td className="p-3 font-mono text-white/80"><InlineMath math={row.chargeDistribution} /></td>
                            <td className="p-3 text-rose-300/90">{row.examPitfall}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTableTab === 10 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-amber-400">Table 11 — Capacitor Stored Energy and Energy Density</h4>
                  <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-white/60 border-b border-white/10">
                        <tr>
                          <th className="p-3">Energy Representation</th>
                          <th className="p-3">Formula</th>
                          <th className="p-3">Variables</th>
                          <th className="p-3">Best Used When</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {CAPACITOR_ENERGY_TABLE.map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02]">
                            <td className="p-3 font-semibold text-white">{row.energyForm}</td>
                            <td className="p-3 font-mono text-amber-400"><InlineMath math={row.formula} /></td>
                            <td className="p-3 text-white/70">{row.primaryVariables}</td>
                            <td className="p-3 text-white/80">{row.recommendedUse}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── EXAM WARNINGS DRAWER ───────────────────────────────────────── */}
      {isTrapsDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-end p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="rounded-l-2xl sm:rounded-2xl border border-white/10 bg-[#080C1F] w-full max-w-2xl h-full sm:max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#0A0F29]">
              <div>
                <h3 className="font-display font-bold text-lg text-rose-400 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                  45 Critical IISER IAT Conceptual Traps
                </h3>
                <p className="text-xs text-white/50">Avoid lethal misconceptions that cost marks in IAT 2026/2027</p>
              </div>
              <button
                onClick={() => setIsTrapsDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {EXAM_INSIGHTS.map((trap, idx) => (
                <div key={trap.id} className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                      Trap #{idx + 1} • {trap.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{trap.title}</h4>
                  <div className="text-xs space-y-1.5">
                    <p className="text-white/80"><strong className="text-emerald-400">Physics Rule:</strong> {trap.rule}</p>
                    <p className="text-rose-300"><strong className="text-rose-400">Common Mistake:</strong> {trap.trap}</p>
                    <p className="text-amber-300"><strong className="text-amber-400">Exam Strategy:</strong> {trap.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── VALIDATION TESTS DRAWER ────────────────────────────────────── */}
      {isTestsDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-end p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="rounded-l-2xl sm:rounded-2xl border border-white/10 bg-[#080C1F] w-full max-w-2xl h-full sm:max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#0A0F29]">
              <div>
                <h3 className="font-display font-bold text-lg text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  29 Scientific Numerical Validation Tests
                </h3>
                <p className="text-xs text-white/50">Rigorous test bench verifying calculations against theoretical physics benchmarks</p>
              </div>
              <button
                onClick={() => setIsTestsDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {VERIFIED_TEST_CASES.map(tc => (
                <div key={tc.id} className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      {tc.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-300">
                      {tc.status.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{tc.name}</h4>
                  <div className="text-xs space-y-1 font-mono">
                    <p className="text-white/60">Input: <span className="text-white">{tc.inputDescription}</span></p>
                    <p className="text-white/60">Formula: <span className="text-amber-400">{tc.formula}</span></p>
                    <p className="text-white/60">Expected: <span className="text-emerald-400 font-bold">{tc.expectedValue}</span></p>
                  </div>
                  <p className="text-[11px] text-white/70 italic border-t border-white/5 pt-1.5">
                    {tc.significance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormulasTab;
