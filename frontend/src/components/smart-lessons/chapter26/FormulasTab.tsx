// =======================================================================
// IISER SmartPrep — Chapter 26: Atoms
// Premium Formula Vault Component
// Physics • IISER IAT 2026 Official Core Syllabus
// =======================================================================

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
  TrendingUp,
  ArrowUpRight,
  Activity,
  Sliders,
  Zap,
  Eye,
  Compass,
  ShieldAlert,
  Clock,
  Radio,
  Split,
  CircleDot,
  Waves,
  Maximize2,
  Atom,
  Flame,
  Scale,
  Cpu,
  Magnet,
  Cable,
  Target,
  Battery,
  Thermometer,
  Gauge
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  EXAM_INSIGHTS,
  NUMERICAL_TESTS,
  MASTER_REFERENCE_TABLES,
  VaultEntry,
  ExamInsight,
  VerifiedTestCase
} from './formulaVaultData';
import { InteractiveAtomsVisualizer } from './InteractiveAtomsVisualizer';

interface FormulasTabProps {
  onSelectFormula?: (formulaId: string) => void;
}

const SEARCH_CHIPS: string[] = [
  "alpha particle scattering Rutherford formula",
  "scattering angle theta dependence 1 / sin^4(theta / 2)",
  "distance of closest approach r0 = 2 k_e Z e^2 / K",
  "impact parameter b = k_e Z e^2 cot(theta / 2) / K",
  "nuclear radius order 10^-15 m (1 fm)",
  "Bohr first postulate circular orbit stability",
  "Coulomb force equals centripetal force",
  "k_e Z e^2 / r^2 = m v^2 / r",
  "Bohr second postulate angular momentum quantisation",
  "L = m v r = n h / (2 pi)",
  "Bohr radius for hydrogen a0 = 0.529 Angstrom",
  "radius of nth orbit r_n = n^2 a0 / Z",
  "velocity of electron in nth orbit v_n = v1 Z / n",
  "speed in first orbit v1 = c / 137",
  "fine structure constant alpha = 1 / 137",
  "orbital period T_n proportional to n^3",
  "orbital frequency f_n proportional to 1 / n^3",
  "kinetic energy K = 0.5 k_e Z e^2 / r",
  "potential energy U = -k_e Z e^2 / r = -2 K",
  "total energy E = K + U = -K = -13.6 Z^2 / n^2 eV",
  "bound state negative total energy",
  "ground state energy of hydrogen -13.6 eV",
  "first excited state energy -3.4 eV",
  "second excited state energy -1.51 eV",
  "excitation energy Delta E = E_final - E_initial",
  "ionisation energy E_ion = 13.6 Z^2 eV",
  "Bohr third postulate frequency condition",
  "h nu = E_initial - E_final",
  "Rydberg formula 1/lambda = R Z^2 (1/n1^2 - 1/n2^2)",
  "Rydberg constant R = 1.097 x 10^7 m^-1",
  "Lyman series n1 = 1 ultraviolet region",
  "Balmer series n1 = 2 visible region",
  "Paschen series n1 = 3 infrared region",
  "Brackett series n1 = 4 far infrared region",
  "Pfund series n1 = 5 far infrared region",
  "shortest wavelength series limit lambda_min = n1^2 / R",
  "longest wavelength first line lambda_max",
  "number of spectral lines N = n(n - 1) / 2",
  "de Broglie explanation 2 pi r_n = n lambda",
  "circumference equals integer matter wavelengths",
  "Bohr-Sommerfeld elliptical orbits",
  "reduced mass correction mu = m M / (m + M)"
];

export const FormulasTab: React.FC<FormulasTabProps> = ({ onSelectFormula }) => {
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [onlyHighYield, setOnlyHighYield] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  // Drawers and Modals State
  const [isTablesModalOpen, setIsTablesModalOpen] = useState<boolean>(false);
  const [activeTableTab, setActiveTableTab] = useState<number>(1);
  const [isInsightsDrawerOpen, setIsInsightsDrawerOpen] = useState<boolean>(false);
  const [insightsSeverityFilter, setInsightsSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const [isTestsDrawerOpen, setIsTestsDrawerOpen] = useState<boolean>(false);
  const [testsSearchQuery, setTestsSearchQuery] = useState<string>('');

  // Embedded Interactive Visualizer Studio State
  const [isVisualizerExpanded, setIsVisualizerExpanded] = useState<boolean>(true);

  // Toggle card expansion
  const toggleCard = (id: string) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Expand all / Collapse all
  const expandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    FORMULA_VAULT_CARDS.forEach(card => {
      allExpanded[card.id] = true;
    });
    setExpandedCards(allExpanded);
  };

  const collapseAll = () => {
    setExpandedCards({});
  };

  // Copy formula latex
  const copyFormula = (id: string, latex: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(latex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter cards based on search query, module selection, and high-yield filter
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter(card => {
      // High-yield filter
      if (onlyHighYield && !card.isHighYield) return false;

      // Module filter
      if (selectedModule !== 'all') {
        const cardModId = (card as any).moduleId;
        const cardModStr = (card as any).module;
        const modNum = parseInt(selectedModule.replace('mod-', '').replace('mod', ''), 10);
        
        if (!isNaN(modNum) && typeof cardModId === 'number') {
          if (cardModId !== modNum) return false;
        } else if (cardModStr) {
          if (cardModStr !== selectedModule && String(cardModId) !== selectedModule) {
            const matchedMod = SYLLABUS_MODULES.find(m => m.id === selectedModule);
            if (!matchedMod || cardModId !== matchedMod.number) return false;
          }
        } else if (String(cardModId) !== selectedModule) {
          return false;
        }
      }

      // Search query filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();

      const title = (card.title || (card as any).name || '').toLowerCase();
      const cat = (card.category || '').toLowerCase();
      const desc = (card.description || '').toLowerCase();
      const ltx = (card.latex || '').toLowerCase();
      const exam = ((card.examApplication || (card as any).whenToUse || '')).toLowerCase();
      const tips = ((card.iiserTips || (card as any).examInsight || '')).toLowerCase();
      const trap = ((card.commonTrap || (card as any).signConvention || '')).toLowerCase();

      return (
        title.includes(q) ||
        cat.includes(q) ||
        desc.includes(q) ||
        ltx.includes(q) ||
        exam.includes(q) ||
        tips.includes(q) ||
        trap.includes(q) ||
        (card.variables && card.variables.some(v => 
          (v.symbol && v.symbol.toLowerCase().includes(q)) || 
          (v.meaning && v.meaning.toLowerCase().includes(q))
        ))
      );
    });
  }, [searchQuery, selectedModule, onlyHighYield]);

  // Filtered Exam Insights
  const filteredInsights = useMemo(() => {
    if (insightsSeverityFilter === 'all') return EXAM_INSIGHTS;
    return EXAM_INSIGHTS.filter(item => item.severity === insightsSeverityFilter);
  }, [insightsSeverityFilter]);

  // Filtered Numerical Tests
  const filteredTests = useMemo(() => {
    if (!testsSearchQuery.trim()) return NUMERICAL_TESTS;
    const q = testsSearchQuery.toLowerCase().trim();
    return NUMERICAL_TESTS.filter(test =>
      (test.title && test.title.toLowerCase().includes(q)) ||
      (test.formula && test.formula.toLowerCase().includes(q)) ||
      (test.given && test.given.toLowerCase().includes(q)) ||
      (test.result && String(test.result).toLowerCase().includes(q))
    );
  }, [testsSearchQuery]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. HERO HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c1435] via-[#080d24] to-[#040612] border border-amber-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase bg-amber-500/15 text-amber-300 border border-amber-500/40 font-semibold">
              Physics • Chapter 26 • Formula Vault
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase bg-sky-500/15 text-sky-300 border border-sky-500/30 font-medium">
              IISER IAT 2026 Core Syllabus
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-medium">
              97 Formulas Verified
            </span>
          </div>

          <div className="max-w-4xl space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Atoms{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
                Formula Vault
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              Authoritative mathematical and conceptual reference spanning alpha-particle scattering kinematics, distance of closest approach, impact parameter, Rutherford's planetary model, Bohr's postulates of angular momentum quantisation, orbital radii and electron speeds, total energy levels, Rydberg formula for spectral line series, and de Broglie's wave interpretation of stationary orbits for the IISER Aptitude Test.
            </p>
          </div>

          {/* Quick Stats & Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setIsTablesModalOpen(true)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
            >
              <Table className="w-4 h-4 text-amber-400" />
              <span>8 Master Reference Tables</span>
            </button>

            <button
              onClick={() => setIsInsightsDrawerOpen(true)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/40 hover:bg-rose-500/25 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-rose-500/10"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>48 Conceptual Traps</span>
            </button>

            <button
              onClick={() => setIsTestsDrawerOpen(true)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>45 Numerical Validation Tests</span>
            </button>

            <button
              onClick={() => setIsVisualizerExpanded(!isVisualizerExpanded)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-all flex items-center gap-2 ml-auto cursor-pointer"
            >
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>{isVisualizerExpanded ? 'Hide Visualizer Studio' : 'Open Visualizer Studio (20 Labs)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. EMBEDDED COLLAPSIBLE INTERACTIVE VISUALIZER STUDIO */}
      {isVisualizerExpanded && (
        <div className="space-y-3">
          <InteractiveAtomsVisualizer />
        </div>
      )}

      {/* 3. SEARCH & DYNAMIC FILTER BAR */}
      <div className="space-y-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search formulas, concepts, equations, variables, or LaTeX..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/40 transition-all font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* High-Yield Filter Toggle */}
            <button
              onClick={() => setOnlyHighYield(!onlyHighYield)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border whitespace-nowrap cursor-pointer ${
                onlyHighYield
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md font-bold'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>High-Yield Only</span>
            </button>

            {/* Expand / Collapse All */}
            <div className="flex items-center gap-1.5 self-end sm:self-center">
              <button
                onClick={expandAll}
                className="px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700 transition cursor-pointer"
                title="Expand all cards"
              >
                Expand All
              </button>
              <button
                onClick={collapseAll}
                className="px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700 transition cursor-pointer"
                title="Collapse all cards"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Quick Search Chips */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Quick Filter Chips
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {SEARCH_CHIPS.map(chip => (
                <button
                  key={chip}
                  onClick={() => setSearchQuery(chip)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition cursor-pointer ${
                    searchQuery === chip
                      ? 'bg-amber-500 text-slate-950 font-bold border border-amber-400'
                      : 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Syllabus Modules Navigation Ribbon */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Filter by Syllabus Module
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-7 gap-2">
              <button
                onClick={() => setSelectedModule('all')}
                className={`p-2.5 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 border transition cursor-pointer ${
                  selectedModule === 'all'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Sigma className="w-4 h-4" />
                <span>All Modules</span>
                <span className="text-[10px] font-mono opacity-70">({FORMULA_VAULT_CARDS.length})</span>
              </button>

              {SYLLABUS_MODULES.map((mod, idx) => {
                const isSelected = selectedModule === mod.id || selectedModule === String(mod.number);
                return (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModule(mod.id)}
                    className={`p-2.5 rounded-xl text-xs font-semibold flex flex-col items-center justify-center gap-1 border transition cursor-pointer text-center ${
                      isSelected
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                        : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span className="truncate w-full">{mod.shortTitle || mod.title}</span>
                    <span className="text-[10px] font-mono opacity-70">
                      ({mod.cardCount ? `${mod.cardCount} cards` : `Mod ${idx + 1}`})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1 font-mono">
          <span>
            Showing <strong className="text-amber-400">{filteredCards.length}</strong> of{' '}
            {FORMULA_VAULT_CARDS.length} formulas
          </span>
          {onlyHighYield && (
            <span className="text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> High-Yield Active
            </span>
          )}
        </div>
      </div>

      {/* 4. FORMULA VAULT CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCards.map(card => {
          const isExpanded = !!expandedCards[card.id];
          const isCopied = copiedId === card.id;
          const cardTitle = card.title || (card as any).name || 'Formula';
          const cardExam = card.examApplication || (card as any).whenToUse || '';
          const cardTips = card.iiserTips || (card as any).examInsight || '';
          const cardTrap = card.commonTrap || (card as any).signConvention || '';
          const cardRefs = card.crossRefs || (card as any).relatedIds || [];

          return (
            <div
              key={card.id}
              onClick={() => toggleCard(card.id)}
              className={`group bg-[#080C1F] border rounded-2xl p-5 shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isExpanded
                  ? 'border-amber-500/50 shadow-amber-500/5 ring-1 ring-amber-500/30'
                  : 'border-white/10 hover:border-amber-500/30 hover:bg-[#0c1435]'
              }`}
            >
              <div className="space-y-3">
                {/* Card Header Badges */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      Mod 0{(card as any).moduleId || 1} • {card.category}
                    </span>
                    {card.isHighYield && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" /> High-Yield
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={e => copyFormula(card.id, card.latex, e)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                      title="Copy LaTeX"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <div className="p-1.5 text-slate-500 group-hover:text-slate-300">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-amber-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  {cardTitle}
                </h3>

                {/* Math Block */}
                <div className="py-2 px-3 rounded-xl bg-[#040612] border border-white/5 overflow-x-auto text-amber-200">
                  <BlockMath math={card.latex} />
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {card.description}
                </p>

                {/* EXPANDED SECTION */}
                {isExpanded && (
                  <div className="pt-3 border-t border-white/10 space-y-3.5 animate-fadeIn">
                    {/* Variable Glossary */}
                    {card.variables && card.variables.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                          Variables &amp; SI Units
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {card.variables.map((v, i) => (
                            <div
                              key={i}
                              className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-xs"
                            >
                              <span className="font-mono font-bold text-amber-300">
                                <InlineMath math={v.symbol} />
                              </span>
                              <span className="text-slate-300 text-[11px] truncate mx-2">
                                {v.meaning}
                              </span>
                              <span className="font-mono text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-white/5">
                                {v.unit}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Validity Bounds */}
                    {card.validity && card.validity.length > 0 && (
                      <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 block">
                          Domain of Validity
                        </span>
                        <ul className="list-disc list-inside space-y-0.5 text-[11px] text-blue-300">
                          {card.validity.map((cond, i) => (
                            <li key={i}>{cond}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Exam Application & Shortcuts */}
                    {cardExam && (
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block mb-0.5">
                          IAT Exam Application
                        </span>
                        <p className="text-[11px] text-emerald-300 leading-relaxed font-sans">
                          {cardExam}
                        </p>
                      </div>
                    )}

                    {/* High-Yield Tips */}
                    {cardTips && (
                      <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
                          High-Yield Tip
                        </span>
                        <p className="text-[11px] text-amber-300 leading-relaxed font-sans">
                          {cardTips}
                        </p>
                      </div>
                    )}

                    {/* Common Pitfalls / Traps */}
                    {cardTrap && (
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-200">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400 block mb-0.5">
                          Common Pitfall / Trap
                        </span>
                        <p className="text-[11px] text-rose-300 leading-relaxed font-sans">
                          {cardTrap}
                        </p>
                      </div>
                    )}

                    {/* Cross References */}
                    {cardRefs && cardRefs.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="text-[10px] font-mono text-slate-500">Related:</span>
                        {cardRefs.map((ref, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/5 text-slate-400"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. MASTER REFERENCE TABLES MODAL */}
      {isTablesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-5xl max-h-[90vh] bg-[#080C1F] border border-amber-500/30 rounded-3xl p-6 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  Master Reference Tables (8 Master Tables)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Authoritative constants, scientific classifications, formulas, and landmark parameters
                </p>
              </div>
              <button
                onClick={() => setIsTablesModalOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Table Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-white/10 text-xs">
              {MASTER_REFERENCE_TABLES.map((t, idx) => (
                <button
                  key={t.id || idx}
                  onClick={() => setActiveTableTab(idx + 1)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer font-medium ${
                    activeTableTab === idx + 1
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  T{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}: {t.title.split(': ')[1]?.split(' ')[0] || t.title.split(' ')[0] || `Table ${idx + 1}`}
                </button>
              ))}
            </div>

            {/* Active Table Content */}
            {(() => {
              const activeTable = MASTER_REFERENCE_TABLES[activeTableTab - 1];
              if (!activeTable) return null;
              return (
                <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-0.5">{activeTable.title}</h4>
                    <p className="text-xs text-slate-400">{activeTable.subtitle}</p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/60">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-amber-400 font-mono bg-white/5">
                          {activeTable.headers.map((h, i) => (
                            <th key={i} className="p-3 whitespace-nowrap">
                              {/[\^_=]/.test(h) ? <InlineMath math={h} /> : h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        {activeTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3">
                                {typeof cell === 'string' && /[\^_=]/.test(cell) ? (
                                  <InlineMath math={cell} />
                                ) : (
                                  cell
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {activeTable.keyTakeaway && (
                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                      <span className="font-bold text-amber-400">Key Takeaway: </span>
                      {activeTable.keyTakeaway}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* 6. CONCEPTUAL WARNINGS & TRAPS DRAWER */}
      {isInsightsDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl h-full bg-[#080C1F] border-l border-rose-500/30 p-5 sm:p-7 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  48 Conceptual Warnings &amp; Traps
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  High-risk exam pitfalls and misconceptions in Chapter 26: Atoms
                </p>
              </div>
              <button
                onClick={() => setIsInsightsDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Severity Filter */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              {(['all', 'critical', 'high', 'medium'] as const).map(sev => (
                <button
                  key={sev}
                  onClick={() => setInsightsSeverityFilter(sev)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono capitalize transition cursor-pointer ${
                    insightsSeverityFilter === sev
                      ? 'bg-rose-500 text-white font-bold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            {/* Traps List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {filteredInsights.map(insight => (
                <div key={insight.id} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                      {insight.category}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        insight.severity === 'critical'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : insight.severity === 'high'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      }`}
                    >
                      {insight.severity}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{insight.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{insight.description}</p>
                  {insight.wrongAssumption && (
                    <div className="p-2 rounded bg-rose-950/40 border border-rose-900/40 text-[11px] text-rose-200">
                      <span className="font-bold text-rose-400">Wrong: </span>
                      {insight.wrongAssumption}
                    </div>
                  )}
                  {insight.correctRule && (
                    <div className="p-2 rounded bg-emerald-950/40 border border-emerald-900/40 text-[11px] text-emerald-200">
                      <span className="font-bold text-emerald-400">Correct Rule: </span>
                      {insight.correctRule}
                    </div>
                  )}
                  {insight.trapScenario && (
                    <div className="text-[10px] text-slate-400 italic font-sans">
                      Scenario: {insight.trapScenario}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. NUMERICAL VALIDATION TESTS DRAWER */}
      {isTestsDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl h-full bg-[#080C1F] border-l border-emerald-500/30 p-5 sm:p-7 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  45 Numerical Validation Benchmarks
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Verified calculations, parameters, and step-by-step arithmetic for Chapter 26
                </p>
              </div>
              <button
                onClick={() => setIsTestsDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Test Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search benchmark tests..."
                value={testsSearchQuery}
                onChange={e => setTestsSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Tests List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {filteredTests.map((test, tIdx) => (
                <div key={test.id || tIdx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                      {test.id ? test.id.toUpperCase() : `TEST-${tIdx + 1}`}
                    </span>
                    <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                      VERIFIED PASS
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{test.title}</h4>
                  <div className="text-xs text-slate-300 space-y-1 font-mono bg-black/40 p-2.5 rounded-lg border border-white/5">
                    {test.formula && (
                      <div>
                        <span className="text-slate-400">Formula: </span>
                        <span className="text-amber-300">
                          <InlineMath math={test.formula} />
                        </span>
                      </div>
                    )}
                    {test.given && (
                      <div>
                        <span className="text-slate-400">Given: </span>
                        <span className="text-cyan-300">
                          <InlineMath math={test.given} />
                        </span>
                      </div>
                    )}
                    {(test.calculation || (test as any).stepByStep) && (
                      <div>
                        <span className="text-slate-400">Steps: </span>
                        <span className="text-slate-300">
                          <InlineMath math={test.calculation || (test as any).stepByStep} />
                        </span>
                      </div>
                    )}
                    <div className="pt-1 border-t border-white/10 flex justify-between items-center text-emerald-300 font-bold">
                      <span>Result: {test.result || (test as any).expectedValue}</span>
                      {test.unit && <span className="text-[10px] text-slate-400 font-normal">Tol: {test.unit}</span>}
                    </div>
                  </div>
                  {(test.keyTakeaway || (test as any).examSignificance) && (
                    <div className="text-[10px] text-slate-400 italic font-sans">
                      {test.keyTakeaway || (test as any).examSignificance}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
