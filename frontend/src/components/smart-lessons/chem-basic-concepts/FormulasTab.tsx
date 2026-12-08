// =======================================================================
// IISER SmartPrep — Chapter 01: Some Basic Concepts of Chemistry
// Premium Formula Vault Component
// Chemistry • NCERT Class 11 Chapter 01 • IISER IAT 2026 Core Syllabus
// =======================================================================

import React, { useState, useMemo } from 'react';
import {
  Sigma,
  Search,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Layers,
  AlertTriangle,
  ChevronDown,
  X,
  Table,
  CheckCircle2,
  Activity,
  Sliders,
  Zap,
  Eye,
  ShieldAlert,
  Atom,
  Scale,
  Cpu,
  Target,
  Info,
  Printer,
  ArrowLeft
} from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  EXAM_INSIGHTS,
  NUMERICAL_TESTS,
  MASTER_REFERENCE_TABLES,
  SEARCH_CHIPS
} from './formulaVaultData';
import {
  MatterDaltonAndLawsVisualizer,
  AtomicMassAndMoleBridgeVisualizer,
  CompositionAndFormulaVisualizer,
  LimitingReagentStoichVisualizer
} from './ConceptMapVisuals';

interface FormulasTabProps {
  onSelectFormula?: (formulaId: string) => void;
  onBackToRead?: () => void;
}

const VISUALIZER_TABS = [
  {
    label: 'Matter, Dalton & Laws',
    description: 'Explore matter classification, Dalton postulates, conservation of mass, and multiple proportions',
    Component: MatterDaltonAndLawsVisualizer,
  },
  {
    label: 'Atomic Mass & Mole Bridge',
    description: 'Interactive isotopic weighted-average mass calculator and Mass ↔ Moles ↔ Particles ↔ Gas bridge',
    Component: AtomicMassAndMoleBridgeVisualizer,
  },
  {
    label: 'Composition & Empirical Lab',
    description: 'Compute elemental mass percentages, empirical mole-ratio normalization, and molecular scaling k',
    Component: CompositionAndFormulaVisualizer,
  },
  {
    label: 'Limiting Reagent & Stoichiometry',
    description: 'Interactive reaction extent ξ_max, excess reactant leftover, % purity, and % yield simulator',
    Component: LimitingReagentStoichVisualizer,
  },
];

export const FormulasTab: React.FC<FormulasTabProps> = ({ onBackToRead }) => {
  // State hooks
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [isTablesModalOpen, setIsTablesModalOpen] = useState(false);
  const [activeTableTab, setActiveTableTab] = useState<number>(1);
  const [isInsightsDrawerOpen, setIsInsightsDrawerOpen] = useState(false);
  const [insightsSeverityFilter, setInsightsSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const [isNumericalDrawerOpen, setIsNumericalDrawerOpen] = useState(false);
  const [numericalSearchQuery, setNumericalSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerExpanded, setIsVisualizerExpanded] = useState(false);
  const [activeVisualizerTab, setActiveVisualizerTab] = useState<number>(0);

  // Copy single formula LaTeX handler
  const handleCopy = (id: string, latex: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(latex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Copy full chapter cheat sheet
  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chemistry Chapter 01: Some Basic Concepts of Chemistry',
      '## Verified Formula & Stoichiometry Cheat Sheet (IISER IAT 2026)',
      '',
      ...FORMULA_VAULT_CARDS.map(
        (c) => `- [${c.moduleId}] ${c.title}: ${c.latex}`
      ),
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Card expand/collapse
  const toggleCard = (id: string) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedCards(new Set(FORMULA_VAULT_CARDS.map((c) => c.id)));
  const collapseAll = () => setExpandedCards(new Set());

  // Filtered formula cards
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((card) => {
      if (activeCategory !== 'all' && card.category !== activeCategory) {
        return false;
      }
      if (highYieldOnly && !card.isHighYield) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const titleMatch = card.title.toLowerCase().includes(q);
        const catMatch = card.category.toLowerCase().includes(q);
        const descMatch = card.description.toLowerCase().includes(q);
        const ltxMatch = card.latex.toLowerCase().includes(q);
        const examMatch = card.examApplication?.toLowerCase().includes(q);
        const tipsMatch = card.iiserTips?.toLowerCase().includes(q);
        const trapMatch = card.commonTrap?.toLowerCase().includes(q);
        const varMatch = card.variables?.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.unit.toLowerCase().includes(q)
        );
        return Boolean(
          titleMatch ||
            catMatch ||
            descMatch ||
            ltxMatch ||
            examMatch ||
            tipsMatch ||
            trapMatch ||
            varMatch
        );
      }
      return true;
    });
  }, [searchQuery, activeCategory, highYieldOnly]);

  // Filtered insights (traps)
  const filteredInsights = useMemo(() => {
    if (insightsSeverityFilter === 'all') return EXAM_INSIGHTS;
    return EXAM_INSIGHTS.filter((item) => item.severity === insightsSeverityFilter);
  }, [insightsSeverityFilter]);

  // Filtered numerical tests
  const filteredNumericalTests = useMemo(() => {
    if (!numericalSearchQuery.trim()) return NUMERICAL_TESTS;
    const q = numericalSearchQuery.toLowerCase().trim();
    return NUMERICAL_TESTS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.module.toLowerCase().includes(q) ||
        t.formula.toLowerCase().includes(q) ||
        t.given.toLowerCase().includes(q) ||
        t.result.toLowerCase().includes(q) ||
        t.keyTakeaway.toLowerCase().includes(q)
    );
  }, [numericalSearchQuery]);

  const renderModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Atom':
        return <Atom className="w-3.5 h-3.5 shrink-0" />;
      case 'Scale':
        return <Scale className="w-3.5 h-3.5 shrink-0" />;
      case 'Cpu':
        return <Cpu className="w-3.5 h-3.5 shrink-0" />;
      case 'Sigma':
        return <Sigma className="w-3.5 h-3.5 shrink-0" />;
      case 'Sliders':
        return <Sliders className="w-3.5 h-3.5 shrink-0" />;
      case 'Sparkles':
        return <Sparkles className="w-3.5 h-3.5 shrink-0" />;
      case 'Activity':
        return <Activity className="w-3.5 h-3.5 shrink-0" />;
      case 'Zap':
        return <Zap className="w-3.5 h-3.5 shrink-0" />;
      default:
        return <Layers className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const renderTableCell = (cell: string) => {
    if (cell.includes('$')) {
      return <FormattedMathText text={cell} />;
    }
    if (/[\\^_=]/.test(cell)) {
      return <InlineMath math={cell} />;
    }
    return cell;
  };

  const ActiveVisualizerComponent = VISUALIZER_TABS[activeVisualizerTab]?.Component;

  return (
    <div className="w-full space-y-6 pb-16 animate-fadeIn text-slate-100 font-sans">
      {/* 1. HERO HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1026] via-[#080C1F] to-[#04060F] border border-amber-500/20 p-6 sm:p-8 shadow-2xl">
        {/* Ambient Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* Badge Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/30">
                <Sigma className="w-3.5 h-3.5" />
                Chemistry • Chapter 01 • Formula Vault
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Check className="w-3 h-3" />
                IISER IAT 2026 Core Syllabus
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                {FORMULA_VAULT_CARDS.length} Formulas Verified
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCheatSheet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold text-xs border border-amber-500/30 transition cursor-pointer"
                title="Copy full Chemistry Chapter 01 formula summary"
              >
                {copiedCheatSheet ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied Vault!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-semibold text-xs border border-white/10 transition cursor-pointer"
                title="Print Formula Vault"
              >
                <Printer className="w-3.5 h-3.5 text-amber-400" />
                <span>Print</span>
              </button>

              {onBackToRead && (
                <button
                  type="button"
                  onClick={onBackToRead}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs border border-white/10 transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Detailed Read</span>
                </button>
              )}
            </div>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-amber-400">
              Some Basic Concepts of Chemistry Formula Vault
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
              Complete IISER IAT &amp; NCERT Class 11 reference spanning matter &amp; its nature, Dalton’s atomic theory, atoms, molecules, elements &amp; compounds, combination laws, isotopic &amp; molar masses, the Avogadro mole bridge, percentage composition, empirical &amp; molecular formulae, equation balancing, and limiting-reagent stoichiometry.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsVisualizerExpanded(!isVisualizerExpanded)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition shadow-lg cursor-pointer"
            >
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>{isVisualizerExpanded ? 'Collapse Visual Studio' : 'Interactive Visualizers (4)'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  isVisualizerExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setIsTablesModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition shadow-lg cursor-pointer"
            >
              <Table className="w-4 h-4 text-amber-400" />
              <span>Quick Reference Tables ({MASTER_REFERENCE_TABLES.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setIsInsightsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition shadow-lg cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Warnings &amp; Traps ({EXAM_INSIGHTS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setIsNumericalDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 transition shadow-lg cursor-pointer"
            >
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Numerical Benchmarks ({NUMERICAL_TESTS.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. COLLAPSIBLE VISUALIZER STUDIO */}
      {isVisualizerExpanded && (
        <div className="rounded-3xl bg-[#080C1F] border border-cyan-500/30 p-5 sm:p-7 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-cyan-400" />
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Interactive Stoichiometry &amp; Mole Visualizer Studio
              </h2>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {VISUALIZER_TABS.map((v, idx) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setActiveVisualizerTab(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === idx
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <p className="text-xs text-slate-400">
              {VISUALIZER_TABS[activeVisualizerTab]?.description}
            </p>
            {ActiveVisualizerComponent && <ActiveVisualizerComponent />}
          </div>
        </div>
      )}

      {/* 3. SEARCH & FILTER CONTROLS */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formulas, laws, mole bridge, empirical k, POAC, vapour density, titration, limiting reagent..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#080C1F]/90 border border-white/10 focus:border-amber-400/50 text-sm text-white placeholder-slate-500 focus:outline-none transition shadow-inner"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* High Yield Toggle */}
          <button
            type="button"
            onClick={() => setHighYieldOnly(!highYieldOnly)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer border ${
              highYieldOnly
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg shadow-amber-500/20'
                : 'bg-[#080C1F]/90 text-slate-300 border-white/10 hover:border-white/20'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>High-Yield Only</span>
          </button>

          {/* Expand / Collapse All */}
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={expandAll}
              className="px-3 py-2 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-300 transition cursor-pointer border border-white/5"
              title="Expand all formula cards"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-3 py-2 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-300 transition cursor-pointer border border-white/5"
              title="Collapse all formula cards"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* 30 Quick Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-slate-500 text-[11px] font-mono whitespace-nowrap pl-1">
            Quick:
          </span>
          {SEARCH_CHIPS.slice(0, 20).map((chip, idx) => {
            const label = chip.split(' ').slice(0, 3).join(' ');
            const isActive = searchQuery.toLowerCase() === label.toLowerCase();
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSearchQuery(isActive ? '' : label)}
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition cursor-pointer text-[11px] font-medium border ${
                  isActive
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/40 font-bold'
                    : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. SYLLABUS MODULE RIBBON (ALL 9 SYLLABUS AREAS) */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/10 text-xs">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeCategory === 'all'
                ? 'bg-white/15 text-white font-bold border border-white/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>All Topics ({FORMULA_VAULT_CARDS.length})</span>
          </button>

          {SYLLABUS_MODULES.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() =>
                setActiveCategory(activeCategory === mod.title ? 'all' : mod.title)
              }
              className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                activeCategory === mod.title
                  ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {renderModuleIcon(mod.icon)}
              <span>{mod.shortTitle}</span>
              <span className="ml-0.5 px-1.5 py-0.2 rounded-md bg-white/10 text-[10px] text-slate-300 font-mono">
                {mod.cardCount}
              </span>
            </button>
          ))}
        </div>

        {/* Result summary counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1 font-mono">
          <span>
            Showing <strong className="text-amber-300">{filteredCards.length}</strong> of{' '}
            {FORMULA_VAULT_CARDS.length} Chemistry formulas
            {activeCategory !== 'all' ? ` • ${activeCategory}` : ''}
          </span>
          {highYieldOnly && (
            <span className="text-amber-300 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> High-Yield Filter Active
            </span>
          )}
        </div>
      </div>

      {/* 5. FORMULA CARDS GRID (2-COLUMNS RESPONSIVE) */}
      {filteredCards.length === 0 ? (
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-10 text-center space-y-3">
          <p className="text-sm text-slate-300">
            No formulas match "{searchQuery}" under the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
              setHighYieldOnly(false);
            }}
            className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-semibold cursor-pointer transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {filteredCards.map((card) => {
            const isExpanded = expandedCards.has(card.id);
            const isCopied = copiedId === card.id;

            return (
              <div
                key={card.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                  card.isHighYield
                    ? 'bg-gradient-to-b from-[#0D132D] via-[#090D22] to-[#060919] border-amber-500/30 hover:border-amber-400/50 shadow-lg'
                    : 'bg-gradient-to-b from-[#090D22] via-[#070A1C] to-[#040614] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Card Header & Primary Formula */}
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                          {card.id} • Topic 0{card.moduleId}
                        </span>
                        {card.isHighYield && (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                            <Sparkles className="w-2.5 h-2.5" />
                            High Yield
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        <FormattedMathText text={card.title} />
                      </h3>
                    </div>

                    {/* Copy Button */}
                    <button
                      type="button"
                      onClick={(e) => handleCopy(card.id, card.latex, e)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer shrink-0"
                      title="Copy LaTeX"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* KaTeX + mhchem Display */}
                  <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-center overflow-x-auto text-amber-300">
                    <BlockMath math={card.latex} bare />
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <FormattedMathText text={card.description} />
                  </p>

                  {/* Toggle Details Button */}
                  <button
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    className="w-full pt-2 flex items-center justify-between text-xs font-medium text-slate-400 hover:text-amber-300 transition cursor-pointer border-t border-white/5"
                  >
                    <span>
                      {isExpanded
                        ? 'Hide Variables, Conditions & Exam Traps'
                        : 'Show Variables, Validity & IISER Traps'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-0 border-t border-white/5 space-y-3.5 bg-black/25 text-xs">
                    {/* Variables Grid */}
                    {card.variables && card.variables.length > 0 && (
                      <div className="space-y-1.5 pt-3">
                        <span className="font-mono text-[11px] text-slate-400 font-semibold tracking-wider uppercase block">
                          Variables &amp; Quantities
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {card.variables.map((v, idx) => (
                            <div
                              key={idx}
                              className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-start gap-2"
                            >
                              <span className="font-mono font-bold text-amber-300 whitespace-nowrap shrink-0">
                                <InlineMath math={v.symbol} />
                              </span>
                              <div className="text-[11px] text-slate-300 leading-snug min-w-0">
                                <FormattedMathText text={v.meaning} />
                                {v.unit && (
                                  <span className="block text-[10px] text-slate-400 font-mono mt-0.5">
                                    [{renderTableCell(v.unit)}]
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Domain of Validity */}
                    {card.validity && card.validity.length > 0 && (
                      <div className="p-3 rounded-xl bg-blue-950/25 border border-blue-500/20 text-blue-200/90 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[11px] text-blue-400">
                          <Info className="w-3.5 h-3.5 shrink-0" />
                          <span>Domain of Validity &amp; Chemical Assumptions</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-300">
                          {card.validity.map((cond, idx) => (
                            <li key={idx}>
                              <FormattedMathText text={cond} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Exam Application */}
                    {card.examApplication && (
                      <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/20 text-emerald-200/90 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[11px] text-emerald-400">
                          <Zap className="w-3.5 h-3.5 shrink-0" />
                          <span>IISER IAT Exam Application</span>
                        </div>
                        <p className="text-[11px] leading-relaxed">
                          <FormattedMathText text={card.examApplication} />
                        </p>
                      </div>
                    )}

                    {/* High Yield Tip */}
                    {card.iiserTips && (
                      <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/20 text-amber-200/90 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[11px] text-amber-400">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span>High-Yield Tip &amp; Shortcut</span>
                        </div>
                        <p className="text-[11px] leading-relaxed">
                          <FormattedMathText text={card.iiserTips} />
                        </p>
                      </div>
                    )}

                    {/* Common Pitfall / Trap */}
                    {card.commonTrap && (
                      <div className="p-3 rounded-xl bg-rose-950/25 border border-rose-500/20 text-rose-200/90 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[11px] text-rose-400">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>Common Pitfall &amp; Exam Trap</span>
                        </div>
                        <p className="text-[11px] leading-relaxed">
                          <FormattedMathText text={card.commonTrap} />
                        </p>
                      </div>
                    )}

                    {/* Cross-references */}
                    {card.crossRefs && card.crossRefs.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-mono text-slate-500">Related:</span>
                        {card.crossRefs.map((ref, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 font-mono text-[10px] text-slate-400"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 6. MASTER REFERENCE TABLES MODAL */}
      {isTablesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#080C1F] border border-amber-500/30 rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  <span>Master Reference Tables ({MASTER_REFERENCE_TABLES.length})</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Laws of combination, atomic masses, STP dual standards, empirical multipliers &amp; stoichiometry archetypes
                </p>
              </div>
              <button
                type="button"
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
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTableTab(idx + 1)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer font-medium ${
                    activeTableTab === idx + 1
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  T0{idx + 1}: {t.title.split(': ')[1]?.split(' ')[0] || `Table ${idx + 1}`}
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
                    <h4 className="text-sm font-bold text-white mb-0.5">
                      <FormattedMathText text={activeTable.title} />
                    </h4>
                    <p className="text-xs text-slate-400">
                      <FormattedMathText text={activeTable.subtitle} />
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/60">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-amber-400 font-mono bg-white/5">
                          {activeTable.headers.map((h, i) => (
                            <th key={i} className="p-3 whitespace-nowrap">
                              {renderTableCell(h)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        {activeTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3">
                                {renderTableCell(cell)}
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
                      <FormattedMathText text={activeTable.keyTakeaway} />
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* 7. CONCEPTUAL WARNINGS & TRAPS DRAWER */}
      {isInsightsDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl h-full bg-[#080C1F] border-l border-rose-500/30 p-5 sm:p-7 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  <span>{EXAM_INSIGHTS.length} Conceptual Warnings &amp; Traps</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  High-risk IISER IAT pitfalls in Mole Concept, Atomic Masses, Empirical Formulae &amp; Stoichiometry
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInsightsDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Severity Filter Tabs */}
            <div className="flex items-center gap-1.5 text-xs">
              {(['all', 'critical', 'high', 'medium'] as const).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setInsightsSeverityFilter(sev)}
                  className={`px-3 py-1 rounded-lg uppercase tracking-wider font-mono text-[10px] transition cursor-pointer ${
                    insightsSeverityFilter === sev
                      ? 'bg-rose-500 text-white font-bold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            {/* Insights List */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              {filteredInsights.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 hover:border-rose-500/30 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-cyan-400 uppercase font-semibold">
                      {item.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.severity === 'critical'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : item.severity === 'high'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white">
                    <FormattedMathText text={item.title} />
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <FormattedMathText text={item.description} />
                  </p>

                  {/* Wrong Assumption vs Correct Rule */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="p-2.5 rounded-xl bg-red-950/25 border border-red-500/20 text-red-200">
                      <span className="font-bold text-red-400 block text-[10px] uppercase font-mono mb-0.5">
                        Wrong Assumption
                      </span>
                      <p className="text-[11px] leading-snug">
                        <FormattedMathText text={item.wrongAssumption} />
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-950/25 border border-emerald-500/20 text-emerald-200">
                      <span className="font-bold text-emerald-400 block text-[10px] uppercase font-mono mb-0.5">
                        Correct Rule
                      </span>
                      <p className="text-[11px] leading-snug">
                        <FormattedMathText text={item.correctRule} />
                      </p>
                    </div>
                  </div>

                  {item.trapScenario && (
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-[11px] text-slate-400">
                      <span className="font-bold text-amber-400">Trap Scenario: </span>
                      <FormattedMathText text={item.trapScenario} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. NUMERICAL VALIDATION BENCHMARKS DRAWER */}
      {isNumericalDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl h-full bg-[#080C1F] border-l border-emerald-500/30 p-5 sm:p-7 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>{NUMERICAL_TESTS.length} Numerical Validation Tests</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Verified calculations across isotopic averages, mole bridge, empirical derivation, POAC &amp; LR stoichiometry
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsNumericalDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Benchmark Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={numericalSearchQuery}
                onChange={(e) => setNumericalSearchQuery(e.target.value)}
                placeholder="Search benchmark problems (e.g. boron, hydrate, eudiometry, H2SO4, POAC)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            {/* Tests List */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              {filteredNumericalTests.map((test) => (
                <div
                  key={test.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 hover:border-emerald-500/30 transition text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      {test.module}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <Check className="w-2.5 h-2.5" />
                      VERIFIED PASS
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white">{test.title}</h4>

                  <div className="space-y-1.5 text-slate-300 bg-black/30 p-3 rounded-xl border border-white/5">
                    <div>
                      <span className="text-slate-400 font-mono text-[11px]">Given: </span>
                      <span className="text-cyan-300">
                        <InlineMath math={test.given} />
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-mono text-[11px]">Formula: </span>
                      <span className="text-amber-300">
                        <InlineMath math={test.formula} />
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-mono text-[11px]">Steps: </span>
                      <span className="text-slate-200">
                        <InlineMath math={test.calculation} />
                      </span>
                    </div>
                    <div className="pt-1.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono font-bold text-emerald-400">
                      <span>Result: {test.result}</span>
                      {test.unit && (
                        <span className="text-[10px] text-slate-400 font-normal">
                          [{test.unit}]
                        </span>
                      )}
                    </div>
                  </div>

                  {test.keyTakeaway && (
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300">
                      <span className="font-bold text-emerald-400">Takeaway: </span>
                      <FormattedMathText text={test.keyTakeaway} />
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
