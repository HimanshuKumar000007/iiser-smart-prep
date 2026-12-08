// =======================================================================
// IISER SmartPrep — Differential Equations Formula Vault
// Premium Formula Vault Component
// Mathematics • IISER IAT 2026 Core Syllabus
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
  Scale,
  Target,
  Flame,
  Cpu,
  Gauge,
  Star,
  Info
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  EXAM_INSIGHTS,
  NUMERICAL_TESTS,
  MASTER_REFERENCE_TABLES,
  SEARCH_CHIPS,
  VaultEntry,
  ExamInsight,
  VerifiedTestCase,
  MasterReferenceTable
} from './formulaVaultData';
import {
  DirectionFieldSlopeVisualizer,
  VariableSeparableVisualizer,
  IntegratingFactorLinearVisualizer,
  OrderDegreeClassificationVisualizer
} from './ConceptMapVisuals';

interface FormulasTabProps {
  onSelectFormula?: (formulaId: string) => void;
  onBackToRead?: () => void;
}

export function FormulasTab({ onSelectFormula, onBackToRead }: FormulasTabProps) {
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
  const [isVisualizerExpanded, setIsVisualizerExpanded] = useState(false);
  const [activeVisualizerTab, setActiveVisualizerTab] = useState<number>(0);

  // Copy LaTeX handler
  const handleCopy = (id: string, latex: string) => {
    navigator.clipboard.writeText(latex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Card expand/collapse
  const toggleCard = (id: string) => {
    const next = new Set(expandedCards);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedCards(next);
  };

  const expandAll = () => setExpandedCards(new Set(FORMULA_VAULT_CARDS.map(c => c.id)));
  const collapseAll = () => setExpandedCards(new Set());

  // Filtered formula cards
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter(card => {
      if (activeCategory !== 'all' && card.category !== activeCategory) {
        return false;
      }
      if (highYieldOnly && !card.isHighYield) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleMatch = card.title.toLowerCase().includes(q);
        const catMatch = card.category.toLowerCase().includes(q);
        const descMatch = card.description.toLowerCase().includes(q);
        const ltxMatch = card.latex.toLowerCase().includes(q);
        const examMatch = card.examApplication?.toLowerCase().includes(q);
        const tipsMatch = card.iiserTips?.toLowerCase().includes(q);
        const trapMatch = card.commonTrap?.toLowerCase().includes(q);
        const varMatch = card.variables?.some(v =>
          (v.symbol && v.symbol.toLowerCase().includes(q)) ||
          (v.meaning && v.meaning.toLowerCase().includes(q))
        );
        return titleMatch || catMatch || descMatch || ltxMatch || examMatch || tipsMatch || trapMatch || varMatch;
      }
      return true;
    });
  }, [searchQuery, activeCategory, highYieldOnly]);

  // Filtered insights (traps)
  const filteredInsights = useMemo(() => {
    return EXAM_INSIGHTS.filter(item => {
      if (insightsSeverityFilter !== 'all' && item.severity !== insightsSeverityFilter) {
        return false;
      }
      return true;
    });
  }, [insightsSeverityFilter]);

  // Filtered numerical tests
  const filteredNumericalTests = useMemo(() => {
    if (!numericalSearchQuery.trim()) return NUMERICAL_TESTS;
    const q = numericalSearchQuery.toLowerCase();
    return NUMERICAL_TESTS.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.module.toLowerCase().includes(q) ||
      t.formula.toLowerCase().includes(q) ||
      t.given.toLowerCase().includes(q) ||
      t.keyTakeaway.toLowerCase().includes(q)
    );
  }, [numericalSearchQuery]);

  return (
    <div className="w-full space-y-6 pb-16 animate-fadeIn text-slate-100 font-sans">
      {/* 1. HERO HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1026] via-[#080C1F] to-[#04060F] border border-amber-500/20 p-6 sm:p-8 shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* Badge Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/30">
              <Sigma className="w-3.5 h-3.5" />
              Mathematics • {"Differential Equations"} • Formula Vault
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Check className="w-3 h-3" />
              IISER IAT 2026 Core Syllabus
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
              {FORMULA_VAULT_CARDS.length} Formulas Verified
            </span>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-amber-400">
              {"Differential Equations Formula Vault"}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              {"Complete IISER IAT reference: order and degree, variable separable, homogeneous equations, and first-order linear integrating factors"}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setIsVisualizerExpanded(!isVisualizerExpanded)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition shadow-lg cursor-pointer"
            >
              <Eye className="w-4 h-4 text-cyan-400" />
              {isVisualizerExpanded ? 'Collapse Visual Studio' : 'Interactive Visualizers (4)'}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isVisualizerExpanded ? 'rotate-180' : ''}`} />
            </button>

            <button
              onClick={() => setIsTablesModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition shadow-lg cursor-pointer"
            >
              <Table className="w-4 h-4 text-amber-400" />
              Quick Reference Tables ({MASTER_REFERENCE_TABLES.length})
            </button>

            <button
              onClick={() => setIsInsightsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition shadow-lg cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              Warnings &amp; Traps ({EXAM_INSIGHTS.length})
            </button>

            <button
              onClick={() => setIsNumericalDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 transition shadow-lg cursor-pointer"
            >
              <Target className="w-4 h-4 text-emerald-400" />
              Numerical Benchmarks ({NUMERICAL_TESTS.length})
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
                Interactive Mathematical Visualizer Studio
              </h2>
            </div>
            {/* Visualizer Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              
                <button
                  key="0"
                  onClick={() => setActiveVisualizerTab(0)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === 0
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {"Slope Fields Studio"}
                </button>
                <button
                  key="1"
                  onClick={() => setActiveVisualizerTab(1)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === 1
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {"Variable Separable Lab"}
                </button>
                <button
                  key="2"
                  onClick={() => setActiveVisualizerTab(2)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === 2
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {"Integrating Factors Lab"}
                </button>
                <button
                  key="3"
                  onClick={() => setActiveVisualizerTab(3)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === 3
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {"Order & Degree Classifier"}
                </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="pt-2">
            
            {activeVisualizerTab === 0 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">{"First-order direction fields, isoclines, and solution integral curves"}</p>
                <DirectionFieldSlopeVisualizer />
              </div>
            )}
            {activeVisualizerTab === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">{"Separation of variables, differential isolation, integration constants"}</p>
                <VariableSeparableVisualizer />
              </div>
            )}
            {activeVisualizerTab === 2 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">{"Linear DE dy/dx + Py = Q, integrating factor IF = exp(int P dx)"}</p>
                <IntegratingFactorLinearVisualizer />
              </div>
            )}
            {activeVisualizerTab === 3 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">{"Highest derivative order, polynomial degree restrictions, non-algebraic"}</p>
                <OrderDegreeClassificationVisualizer />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. SEARCH & FILTER CONTROLS */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by formula name, symbol, category, exam keyword, or concept..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#080C1F]/90 border border-white/10 focus:border-amber-400/50 text-sm text-white placeholder-slate-500 focus:outline-none transition shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* High Yield Toggle */}
          <button
            onClick={() => setHighYieldOnly(!highYieldOnly)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer border ${
              highYieldOnly
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg shadow-amber-500/20'
                : 'bg-[#080C1F]/90 text-slate-300 border-white/10 hover:border-white/20'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            High-Yield Only
          </button>

          {/* Expand / Collapse All */}
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              onClick={expandAll}
              className="px-3 py-2 rounded-xl text-xs bg-white/5 hover:bg-white/10 text-slate-300 transition cursor-pointer border border-white/5"
              title="Expand all formula cards"
            >
              Expand All
            </button>
            <button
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
          <span className="text-slate-500 text-[11px] font-mono whitespace-nowrap pl-1">Quick:</span>
          {SEARCH_CHIPS.slice(0, 18).map((chip, idx) => {
            const label = chip.split(' ').slice(0, 3).join(' ');
            return (
              <button
                key={idx}
                onClick={() => setSearchQuery(searchQuery === label ? '' : label)}
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition cursor-pointer text-[11px] font-medium border ${
                  searchQuery.toLowerCase() === label.toLowerCase()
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

      {/* 4. SYLLABUS MODULE RIBBON */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/10 text-xs">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            activeCategory === 'all'
              ? 'bg-white/15 text-white font-bold border border-white/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          All Modules ({FORMULA_VAULT_CARDS.length})
        </button>
        {SYLLABUS_MODULES.map((mod) => (
          <button
            key={mod.id}
            onClick={() => setActiveCategory(activeCategory === mod.title ? 'all' : mod.title)}
            className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeCategory === mod.title
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-400/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {mod.shortTitle || mod.title}
            <span className="ml-1 px-1.5 py-0.2 rounded-md bg-white/10 text-[10px] text-slate-300 font-mono">
              {mod.cardCount || FORMULA_VAULT_CARDS.filter(c => c.category === mod.title).length || 3}
            </span>
          </button>
        ))}
      </div>

      {/* 5. FORMULA CARDS GRID (2-COLUMNS RESPONSIVE) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {filteredCards.map((card) => {
          const isExpanded = expandedCards.has(card.id);
          const isCopied = copiedId === card.id;

          return (
            <div
              key={card.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                card.isHighYield
                  ? 'bg-gradient-to-b from-[#0D132D] via-[#090D22] to-[#060919] border-amber-500/30 hover:border-amber-400/50 shadow-lg'
                  : 'bg-gradient-to-b from-[#090D22] via-[#070A1C] to-[#040614] border-white/10 hover:border-white/20'
              }`}
            >
              {/* Card Header */}
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                        {card.id} • Mod {card.moduleId}
                      </span>
                      {card.isHighYield && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                          <Sparkles className="w-2.5 h-2.5" />
                          High Yield
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {card.title}
                    </h3>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(card.id, card.latex)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer relative"
                    title="Copy LaTeX"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* KaTeX Formula Display */}
                <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-center overflow-x-auto text-amber-300">
                  <BlockMath math={card.latex} />
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {card.description}
                </p>

                {/* Toggle Details Button */}
                <button
                  onClick={() => toggleCard(card.id)}
                  className="w-full pt-2 flex items-center justify-between text-xs font-medium text-slate-400 hover:text-amber-300 transition cursor-pointer border-t border-white/5"
                >
                  <span>{isExpanded ? 'Hide Derivations & Variables' : 'Show Variables, Validity & Pitfalls'}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expanded Details Section */}
              {isExpanded && (
                <div className="p-4 sm:p-5 pt-0 border-t border-white/5 space-y-4 bg-black/20 text-xs">
                  {/* Variables Grid */}
                  {card.variables && card.variables.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <span className="font-mono text-[11px] text-slate-400 font-semibold tracking-wider uppercase">
                        Variables &amp; Quantities
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {card.variables.map((v, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-start gap-2">
                            <span className="font-mono font-bold text-amber-300 whitespace-nowrap">
                              <InlineMath math={v.symbol} />
                            </span>
                            <div className="text-[11px] text-slate-300 leading-tight">
                              <span>{v.meaning}</span>
                              {v.unit && (
                                <span className="block text-[10px] text-slate-500 font-mono">[{v.unit}]</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Domain of Validity */}
                  {card.validity && card.validity.length > 0 && (
                    <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20 text-blue-200/90 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[11px] text-blue-400">
                        <Info className="w-3.5 h-3.5" />
                        Domain of Validity &amp; Mathematical Assumptions
                      </div>
                      <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-300">
                        {card.validity.map((cond, idx) => (
                          <li key={idx}>{cond}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Exam Application */}
                  {card.examApplication && (
                    <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-200/90 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[11px] text-emerald-400">
                        <Zap className="w-3.5 h-3.5" />
                        IISER IAT Exam Application
                      </div>
                      <p className="text-[11px] leading-relaxed">{card.examApplication}</p>
                    </div>
                  )}

                  {/* High Yield Tip */}
                  {card.iiserTips && (
                    <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200/90 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[11px] text-amber-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        High-Yield Tip &amp; Shortcut
                      </div>
                      <p className="text-[11px] leading-relaxed">{card.iiserTips}</p>
                    </div>
                  )}

                  {/* Common Pitfall / Trap */}
                  {card.commonTrap && (
                    <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-200/90 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[11px] text-rose-400">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Common Pitfall &amp; Exam Trap
                      </div>
                      <p className="text-[11px] leading-relaxed">{card.commonTrap}</p>
                    </div>
                  )}

                  {/* Cross-references */}
                  {card.crossRefs && card.crossRefs.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-500">Related:</span>
                      {card.crossRefs.map((ref, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 font-mono text-[10px] text-slate-400">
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

      {/* 6. MASTER REFERENCE TABLES MODAL */}
      {isTablesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#080C1F] border border-amber-500/30 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  Master Reference Tables
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Analytical classifications and formula summaries for {"Differential Equations Formula Vault"}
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
                              {/[\\^_=]/.test(h) ? <InlineMath math={h} /> : h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        {activeTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3">
                                {typeof cell === 'string' && /[\\^_=]/.test(cell) ? (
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

      {/* 7. CONCEPTUAL WARNINGS & TRAPS DRAWER */}
      {isInsightsDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl h-full bg-[#080C1F] border-l border-rose-500/30 p-5 sm:p-7 shadow-2xl flex flex-col space-y-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  {EXAM_INSIGHTS.length} Conceptual Warnings &amp; Traps
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  High-risk exam pitfalls and misconceptions in {"Differential Equations"}
                </p>
              </div>
              <button
                onClick={() => setIsInsightsDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Severity Filter Tabs */}
            <div className="flex items-center gap-1.5 text-xs">
              {(['all', 'critical', 'high', 'medium'] as const).map(sev => (
                <button
                  key={sev}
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
              {filteredInsights.map(item => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 hover:border-rose-500/30 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-500 uppercase">{item.category}</span>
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

                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

                  {/* Wrong Assumption vs Correct Rule */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="p-2.5 rounded-xl bg-red-950/20 border border-red-500/20 text-red-200">
                      <span className="font-bold text-red-400 block text-[10px] uppercase font-mono mb-0.5">Wrong Assumption</span>
                      <p className="text-[11px] leading-tight">{item.wrongAssumption}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-200">
                      <span className="font-bold text-emerald-400 block text-[10px] uppercase font-mono mb-0.5">Correct Rule</span>
                      <p className="text-[11px] leading-tight">{item.correctRule}</p>
                    </div>
                  </div>

                  {item.trapScenario && (
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-[11px] text-slate-400">
                      <span className="font-bold text-amber-400">Trap Scenario: </span>
                      {item.trapScenario}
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
                  {NUMERICAL_TESTS.length} Numerical Validation Tests
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Verified benchmark solutions &amp; calculation steps in {"Differential Equations"}
                </p>
              </div>
              <button
                onClick={() => setIsNumericalDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Benchmark Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={numericalSearchQuery}
                onChange={(e) => setNumericalSearchQuery(e.target.value)}
                placeholder="Search benchmark tests..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            {/* Tests List */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              {filteredNumericalTests.map(test => (
                <div
                  key={test.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 hover:border-emerald-500/30 transition text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-500 uppercase">{test.module}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <Check className="w-2.5 h-2.5" />
                      VERIFIED PASS
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white">{test.title}</h4>

                  <div className="space-y-1 text-slate-300">
                    <p><span className="text-slate-500 font-mono">Given:</span> {test.given}</p>
                    <p><span className="text-slate-500 font-mono">Formula:</span> {/[\\^_=]/.test(test.formula) ? <InlineMath math={test.formula} /> : test.formula}</p>
                    <p className="text-slate-400 text-[11px]"><span className="text-slate-500 font-mono">Steps:</span> {test.calculation}</p>
                    <p className="font-mono font-bold text-emerald-400">
                      Result: {test.result} {test.unit && <span className="text-slate-500 font-normal">({test.unit})</span>}
                    </p>
                  </div>

                  {test.keyTakeaway && (
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300">
                      <span className="font-bold text-emerald-400">Takeaway: </span>
                      {test.keyTakeaway}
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
}
