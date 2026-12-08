// =======================================================================
// IISER SmartPrep — Permutations, Combinations & Binomial Vault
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
  PascalTriangleBinomialVisualizer,
  PermutationCombinationComparisonVisualizer,
  StarsAndBarsPartitionVisualizer,
  GeneralTermMiddleTermVisualizer
} from './ConceptMapVisuals';

interface FormulasTabProps {
  onSelectFormula?: (formulaId: string) => void;
}

export function FormulasTab({ onSelectFormula }: FormulasTabProps) {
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
  }, [activeCategory, highYieldOnly, searchQuery]);

  // Filtered traps
  const filteredInsights = useMemo(() => {
    return EXAM_INSIGHTS.filter(insight => {
      if (insightsSeverityFilter === 'all') return true;
      return insight.severity === insightsSeverityFilter;
    });
  }, [insightsSeverityFilter]);

  // Filtered numerical tests
  const filteredNumericalTests = useMemo(() => {
    return NUMERICAL_TESTS.filter(test => {
      if (!numericalSearchQuery.trim()) return true;
      const q = numericalSearchQuery.toLowerCase();
      return (
        (test.title && test.title.toLowerCase().includes(q)) ||
        (test.formula && test.formula.toLowerCase().includes(q)) ||
        (test.given && test.given.toLowerCase().includes(q)) ||
        (test.result && String(test.result).toLowerCase().includes(q)) ||
        (test.keyTakeaway && test.keyTakeaway.toLowerCase().includes(q))
      );
    });
  }, [numericalSearchQuery]);

  return (
    <div className="w-full space-y-8 animate-fadeIn pb-16">
      {/* 1. HERO HEADER */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 bg-gradient-to-br from-[#0A0E27] via-[#060818] to-[#03040B] p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300">
              <Sigma className="w-3.5 h-3.5" />
              Mathematics • Basic Counting Techniques • Formula Vault
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              IISER IAT 2026 Core Syllabus
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              {FORMULA_VAULT_CARDS.length} Formulas Verified
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-amber-200 bg-clip-text text-transparent font-heading">
              Permutations, Combinations & Binomial Vault
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Complete IISER IAT reference: fundamental principles of counting, permutations, combinations, and binomial expansion
            </p>
          </div>

          {/* 4 Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setIsVisualizerExpanded(!isVisualizerExpanded)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg cursor-pointer ${
                isVisualizerExpanded
                  ? 'bg-cyan-500 text-slate-950 shadow-cyan-500/25 ring-2 ring-cyan-400'
                  : 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25'
              }`}
            >
              <Activity className="w-4 h-4" />
              {isVisualizerExpanded ? 'Hide Visualizer Studio' : 'Interactive Studio'}
            </button>

            <button
              onClick={() => setIsTablesModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 transition shadow-lg cursor-pointer"
            >
              <Table className="w-4 h-4" />
              Master Tables ({MASTER_REFERENCE_TABLES.length})
            </button>

            <button
              onClick={() => setIsInsightsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 transition shadow-lg cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              Warnings &amp; Traps ({EXAM_INSIGHTS.length})
            </button>

            <button
              onClick={() => setIsNumericalDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 transition shadow-lg cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Validation Benchmarks ({NUMERICAL_TESTS.length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. COLLAPSIBLE VISUALIZER STUDIO */}
      {isVisualizerExpanded && (
        <div className="bg-[#050816] rounded-2xl border border-cyan-500/20 p-4 sm:p-6 shadow-2xl relative overflow-hidden animate-fadeIn space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                Interactive Mathematics Visualizer Studio
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Pascal's Triangle
              </h3>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              
                <button
                  key="0"
                  onClick={() => setActiveVisualizerTab(0)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    activeVisualizerTab === 0
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  Pascal's Triangle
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
                  Perm vs Comb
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
                  Stars & Bars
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
                  General Term
                </button>
            </div>
          </div>
          <div className="pt-2">
            
            {activeVisualizerTab === 0 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Binomial coefficient generator and expansion coefficients</p>
                <PascalTriangleBinomialVisualizer />
              </div>
            )}
            {activeVisualizerTab === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Arrangements (order matters) vs selections (order ignores)</p>
                <PermutationCombinationComparisonVisualizer />
              </div>
            )}
            {activeVisualizerTab === 2 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Non-negative and positive integer solutions of linear equations</p>
                <StarsAndBarsPartitionVisualizer />
              </div>
            )}
            {activeVisualizerTab === 3 && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Tr+1 locator, middle terms, and term independent of x</p>
                <GeneralTermMiddleTermVisualizer />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. SEARCH & TOOLBAR */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by equation, concept, variable, or exam application..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* High-yield filter toggle */}
          <button
            onClick={() => setHighYieldOnly(!highYieldOnly)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer border ${
              highYieldOnly
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-lg shadow-amber-500/10'
                : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${highYieldOnly ? 'fill-amber-400 text-amber-400' : ''}`} />
            High-Yield Only
          </button>

          {/* Expand/Collapse All */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={expandAll}
              className="px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap pl-1">Quick Filters:</span>
          {SEARCH_CHIPS.map((chip, idx) => {
            const isActive = searchQuery.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={idx}
                onClick={() => setSearchQuery(isActive ? '' : chip)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] whitespace-nowrap transition cursor-pointer border ${
                  isActive
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. SYLLABUS MODULE NAVIGATION RIBBON */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/10">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 cursor-pointer border ${
            activeCategory === 'all'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          All Modules ({FORMULA_VAULT_CARDS.length})
        </button>

        {SYLLABUS_MODULES.map((mod) => {
          const isActive = activeCategory === mod.title;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveCategory(isActive ? 'all' : mod.title)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition whitespace-nowrap flex items-center gap-2 cursor-pointer border ${
                isActive
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20 font-bold'
                  : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <span>{mod.shortTitle}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                isActive ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-white/5 text-slate-400'
              }`}>
                {mod.cardCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Counter */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Showing <strong className="text-white">{filteredCards.length}</strong> of{' '}
          <strong className="text-white">{FORMULA_VAULT_CARDS.length}</strong> formulas
        </span>
        {highYieldOnly && (
          <span className="text-amber-400 font-mono text-[11px] flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400" />
            High-Yield Exam Filter Active
          </span>
        )}
      </div>

      {/* 5. FORMULA CARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCards.map((card) => {
          const isExpanded = expandedCards.has(card.id);
          const isCopied = copiedId === card.id;

          return (
            <div
              key={card.id}
              className="rounded-2xl border border-white/10 bg-slate-900/50 hover:border-amber-500/30 transition-all p-5 shadow-xl flex flex-col justify-between space-y-4"
            >
              {/* Card Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    {card.category}
                  </span>
                  {card.isHighYield && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      High Yield
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white font-heading">
                  {card.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* KaTeX Equation Box */}
              <div className="relative rounded-xl bg-slate-950/80 border border-white/10 p-4 flex items-center justify-center min-h-[72px]">
                <div className="overflow-x-auto max-w-full text-center py-1">
                  <BlockMath math={card.latex} />
                </div>
                <button
                  onClick={() => handleCopy(card.id, card.latex)}
                  title="Copy LaTeX formula"
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Expand/Collapse Trigger */}
              <button
                onClick={() => toggleCard(card.id)}
                className="w-full flex items-center justify-between pt-2 border-t border-white/5 text-xs text-slate-400 hover:text-white transition cursor-pointer font-medium"
              >
                <span>{isExpanded ? 'Hide Deep Dive & Context' : 'Variables, Validity & Exam Traps'}</span>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div className="space-y-3 pt-3 border-t border-white/10 text-xs animate-fadeIn">
                  {/* Variables glossary */}
                  {card.variables && card.variables.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-300 font-mono flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        Variables &amp; Glossary
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {card.variables.map((v, i) => (
                          <div key={i} className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-start justify-between gap-2">
                            <span className="font-mono text-cyan-300 font-bold">
                              <InlineMath math={v.symbol} />
                            </span>
                            <span className="text-[11px] text-slate-300 text-right">{v.meaning}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Domain of Validity */}
                  {card.validity && card.validity.length > 0 && (
                    <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-cyan-200/90 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[11px] text-cyan-400">
                        <Info className="w-3.5 h-3.5" />
                        Domain of Validity &amp; Boundary Conditions
                      </div>
                      <p className="text-[11px] leading-relaxed">{card.validity.join(' ')}</p>
                    </div>
                  )}

                  {/* IISER IAT Exam Application */}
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
                  Analytical classifications and formula summaries for Permutations, Combinations & Binomial Vault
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
                  High-risk exam pitfalls and misconceptions in Basic Counting Techniques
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
            <div className="flex items-center gap-1.5 pb-2 border-b border-white/5 text-xs">
              {(['all', 'critical', 'high', 'medium'] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setInsightsSeverityFilter(sev)}
                  className={`px-3 py-1 rounded-lg uppercase tracking-wider font-mono text-[11px] font-bold transition cursor-pointer ${
                    insightsSeverityFilter === sev
                      ? 'bg-rose-500 text-slate-950 shadow-md shadow-rose-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            {/* Traps List */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {filteredInsights.map((insight) => (
                <div
                  key={insight.id}
                  className="p-4 rounded-xl border border-rose-500/20 bg-rose-950/10 space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white text-sm">{insight.title}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                      insight.severity === 'critical'
                        ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                        : insight.severity === 'high'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {insight.severity}
                    </span>
                  </div>

                  <p className="text-slate-300 leading-relaxed">{insight.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                    <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-200">
                      <span className="font-bold text-rose-400 block mb-1">WRONG ASSUMPTION</span>
                      {insight.wrongAssumption}
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-200">
                      <span className="font-bold text-emerald-400 block mb-1">CORRECT RULE</span>
                      {insight.correctRule}
                    </div>
                  </div>

                  {insight.trapScenario && (
                    <div className="text-[11px] text-slate-400 bg-white/5 p-2 rounded-lg border border-white/5">
                      <strong className="text-amber-400">Exam Scenario: </strong>
                      {insight.trapScenario}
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
                  Numerical Validation Benchmarks
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Verified calculation test cases in Basic Counting Techniques
                </p>
              </div>
              <button
                onClick={() => setIsNumericalDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={numericalSearchQuery}
                onChange={(e) => setNumericalSearchQuery(e.target.value)}
                placeholder="Search test cases by title, formula, or parameters..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 font-sans"
              />
              {numericalSearchQuery && (
                <button
                  onClick={() => setNumericalSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Test Cases List */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {filteredNumericalTests.map((test) => (
                <div
                  key={test.id}
                  className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-950/10 space-y-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white text-sm">{test.title}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      VERIFIED PASS
                    </span>
                  </div>

                  <div className="p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px] text-cyan-300">
                    <InlineMath math={test.formula} />
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <div>
                      <span className="text-slate-500 font-mono">Given: </span>
                      {test.given}
                    </div>
                    <div>
                      <span className="text-slate-500 font-mono">Steps: </span>
                      <span className="font-mono text-slate-200">{test.calculation}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-mono">Result: </span>
                      <strong className="text-emerald-300 font-mono">{test.result} {test.unit}</strong>
                    </div>
                  </div>

                  {test.keyTakeaway && (
                    <div className="text-[11px] text-slate-400 bg-white/5 p-2 rounded-lg border border-white/5">
                      <strong className="text-amber-400">IAT Significance: </strong>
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
