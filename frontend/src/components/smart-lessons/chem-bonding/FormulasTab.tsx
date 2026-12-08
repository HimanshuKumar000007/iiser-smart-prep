import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Atom,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  Droplets,
  Filter,
  Flame,
  FlaskConical,
  GitCommitHorizontal,
  Layers,
  Lightbulb,
  Link2,
  Maximize2,
  Minimize2,
  Orbit,
  Printer,
  Search,
  Shapes,
  ShieldCheck,
  Sparkles,
  Table2,
  Target,
  X,
} from 'lucide-react';
import { BlockMath, FormattedMathText, InlineMath } from './MathView';
import {
  DipoleAndVseprVisualizer,
  HybridAndVbtVisualizer,
  KosselBornHaberVisualizer,
  MotAndHBondVisualizer,
} from './ConceptMapVisuals';
import {
  EXAM_INSIGHTS,
  FORMULA_VAULT_CARDS,
  MASTER_REFERENCE_TABLES,
  NUMERICAL_TESTS,
  SEARCH_CHIPS,
  SYLLABUS_MODULES,
  type SyllabusModule,
  type VaultEntry,
} from './formulaVaultData';

interface FormulasTabProps {
  onBackToRead?: () => void;
}

type StudioPanelKey = 'kossel' | 'vsepr' | 'hybrid' | 'mot';
type SeverityFilter = 'all' | 'critical' | 'high' | 'medium';

const ACCENT_STYLES: Record<
  string,
  {
    activeBtn: string;
    badge: string;
    icon: string;
  }
> = {
  cyan: {
    activeBtn: 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200 shadow-lg shadow-cyan-500/10',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    icon: 'text-cyan-400',
  },
  emerald: {
    activeBtn: 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-lg shadow-emerald-500/10',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: 'text-emerald-400',
  },
  amber: {
    activeBtn: 'bg-amber-500/20 border-amber-400/60 text-amber-200 shadow-lg shadow-amber-500/10',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    icon: 'text-amber-400',
  },
  purple: {
    activeBtn: 'bg-purple-500/20 border-purple-400/60 text-purple-200 shadow-lg shadow-purple-500/10',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    icon: 'text-purple-400',
  },
  rose: {
    activeBtn: 'bg-rose-500/20 border-rose-400/60 text-rose-200 shadow-lg shadow-rose-500/10',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    icon: 'text-rose-400',
  },
  indigo: {
    activeBtn: 'bg-indigo-500/20 border-indigo-400/60 text-indigo-200 shadow-lg shadow-indigo-500/10',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    icon: 'text-indigo-400',
  },
};

function renderModuleIcon(iconName: string, className: string) {
  switch (iconName) {
    case 'GitCommitHorizontal':
      return <GitCommitHorizontal className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Shapes':
      return <Shapes className={className} />;
    case 'Link2':
      return <Link2 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Atom':
      return <Atom className={className} />;
    case 'Orbit':
      return <Orbit className={className} />;
    case 'Droplets':
      return <Droplets className={className} />;
    default:
      return <FlaskConical className={className} />;
  }
}

function renderMathCell(value: string) {
  if (value.includes('$')) {
    return <FormattedMathText text={value} />;
  }
  if (/[\\^_{}]/.test(value)) {
    return <InlineMath math={value} />;
  }
  return <span>{value}</span>;
}

const STUDIO_TABS: { key: StudioPanelKey; label: string; badge: string }[] = [
  { key: 'kossel', label: 'Formal Charge & Born–Haber', badge: 'Mod 01–02' },
  { key: 'vsepr', label: 'VSEPR Shapes & Dipole Vector', badge: 'Mod 03–04' },
  { key: 'hybrid', label: 'VBT Overlap & Hybridisation', badge: 'Mod 05–06' },
  { key: 'mot', label: 'LCAO MO & Hydrogen Bonding', badge: 'Mod 07–09' },
];

export function FormulasTab({ onBackToRead }: FormulasTabProps) {
  const [selectedModule, setSelectedModule] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(FORMULA_VAULT_CARDS.map((c) => c.id))
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Interactive Studio & Overlays
  const [showStudio, setShowStudio] = useState(false);
  const [activeStudioTab, setActiveStudioTab] = useState<StudioPanelKey>('vsepr');
  const [showTablesModal, setShowTablesModal] = useState(false);
  const [activeTableId, setActiveTableId] = useState<string>('all');
  const [showTrapsDrawer, setShowTrapsDrawer] = useState(false);
  const [trapSeverity, setTrapSeverity] = useState<SeverityFilter>('all');
  const [showBenchmarksDrawer, setShowBenchmarksDrawer] = useState(false);
  const [benchmarkQuery, setBenchmarkQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowTablesModal(false);
        setShowTrapsDrawer(false);
        setShowBenchmarksDrawer(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const highYieldCount = useMemo(
    () => FORMULA_VAULT_CARDS.filter((c) => c.isHighYield).length,
    []
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FORMULA_VAULT_CARDS.filter((card) => {
      if (selectedModule !== 'all' && card.moduleId !== selectedModule) return false;
      if (highYieldOnly && !card.isHighYield) return false;
      if (!q) return true;
      const hay = [
        card.id,
        card.category,
        card.title,
        card.latex,
        card.description,
        card.examApplication,
        card.iiserTips ?? '',
        card.commonTrap ?? '',
        ...card.crossRefs,
        ...(card.validity ?? []),
        ...card.variables.flatMap((v) => [v.symbol, v.meaning, v.unit]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedModule, highYieldOnly, searchQuery]);

  const filteredTraps = useMemo(() => {
    if (trapSeverity === 'all') return EXAM_INSIGHTS;
    return EXAM_INSIGHTS.filter((t) => t.severity === trapSeverity);
  }, [trapSeverity]);

  const filteredBenchmarks = useMemo(() => {
    const q = benchmarkQuery.trim().toLowerCase();
    if (!q) return NUMERICAL_TESTS;
    return NUMERICAL_TESTS.filter((b) =>
      [b.id, b.title, b.module, b.given, b.formula, b.calculation, b.result, b.keyTakeaway]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [benchmarkQuery]);

  const visibleTables = useMemo(() => {
    if (activeTableId === 'all') return MASTER_REFERENCE_TABLES;
    return MASTER_REFERENCE_TABLES.filter((t) => t.id === activeTableId);
  }, [activeTableId]);

  const allVisibleExpanded =
    filteredCards.length > 0 && filteredCards.every((c) => expandedIds.has(c.id));

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleExpandAll = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleExpanded) {
        filteredCards.forEach((c) => next.delete(c.id));
      } else {
        filteredCards.forEach((c) => next.add(c.id));
      }
      return next;
    });
  };

  const handleCopyLatex = async (card: VaultEntry) => {
    try {
      await navigator.clipboard.writeText(card.latex);
      setCopiedId(card.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === card.id ? null : cur));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted/SSR contexts
    }
  };

  const handleCopySummary = async () => {
    const summaryText = filteredCards
      .map(
        (c, i) =>
          `${i + 1}. [${c.category}] ${c.title}\n   LaTeX: ${c.latex}\n   Summary: ${c.description}`
      )
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(
        `IISER SmartPrep — Chapter 04: Chemical Bonding & Molecular Structure Formula Vault (${filteredCards.length} formulas)\n\n${summaryText}`
      );
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted/SSR contexts
    }
  };

  const resetFilters = () => {
    setSelectedModule('all');
    setSearchQuery('');
    setHighYieldOnly(false);
  };

  const isFiltered = selectedModule !== 'all' || highYieldOnly || searchQuery.trim() !== '';

  return (
    <div className="space-y-6 pb-16">
      {/* ================================================================ */}
      {/* PART 1: DARK NAVY HERO HEADER                                    */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 text-white shadow-2xl">
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl" />

        <div className="relative z-10 space-y-6">
          {/* Top badges + utility buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/15 px-3 py-1 text-xs font-bold tracking-wide text-cyan-300">
                <Shapes className="h-3.5 w-3.5" />
                Chemistry • Chapter 04 • Formula Vault
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                IISER IAT 2026 Core Syllabus
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {NUMERICAL_TESTS.length}/{NUMERICAL_TESTS.length} Benchmarks Verified
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied Summary
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Summary
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Vault
              </button>
              {onBackToRead && (
                <button
                  type="button"
                  onClick={onBackToRead}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Detailed Read
                </button>
              )}
            </div>
          </div>

          {/* Gradient Title & Syllabus Subtitle */}
          <div className="space-y-2.5 max-w-4xl">
            <h1 className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-2xl sm:text-4xl font-extrabold tracking-tight text-transparent">
              Chemical Bonding &amp; Molecular Structure Formula Vault
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Complete formula command center spanning Formal Charge &amp; Resonance, Born–Haber &amp;
              Fajans Polarization, Vector Dipoles, VSEPR Steric Shapes, VBT σ/π Overlap, Coulson/Bent/Drago
              Hybridisation, LCAO MO s–p Mixing, Diatomic Ions (CO⁺/O₂⁻), and Hydrogen Bonding.
            </p>
          </div>

          {/* 4 Quick Action Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => setShowStudio((v) => !v)}
              className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                showStudio
                  ? 'border-cyan-400/60 bg-cyan-500/20 text-white'
                  : 'border-slate-800 bg-slate-900/80 text-slate-200 hover:border-cyan-500/40 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    Interactive Lab
                  </div>
                  <div className="text-sm font-semibold">4 Bonding Visualizers</div>
                </div>
              </div>
              {showStudio ? (
                <ChevronUp className="h-4 w-4 text-cyan-300" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowTablesModal(true)}
              className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 text-left text-slate-200 transition hover:border-indigo-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Table2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                    Cheat Matrix
                  </div>
                  <div className="text-sm font-semibold">
                    {MASTER_REFERENCE_TABLES.length} Reference Tables
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-indigo-500/20 px-2 py-0.5 text-xs font-bold text-indigo-200">
                Open
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowTrapsDrawer(true)}
              className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 text-left text-slate-200 transition hover:border-rose-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    Misconception Radar
                  </div>
                  <div className="text-sm font-semibold">
                    {EXAM_INSIGHTS.length} IAT Exam Traps
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-200">
                Inspect
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowBenchmarksDrawer(true)}
              className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 text-left text-slate-200 transition hover:border-emerald-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Solved Drills
                  </div>
                  <div className="text-sm font-semibold">
                    {NUMERICAL_TESTS.length} Benchmarks Verified
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-200">
                Verify
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 2: COLLAPSIBLE INTERACTIVE VISUALIZER STUDIO                */}
      {/* ================================================================ */}
      {showStudio && (
        <section className="rounded-3xl border border-cyan-500/30 bg-slate-950/90 p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Compass className="h-5 w-5 text-cyan-400" />
                Chemical Bonding Interactive Visualizer Studio
              </h2>
              <p className="text-xs text-slate-400">
                Inspect Born–Haber energy budgets, 3D VSEPR domains &amp; dipole vectors, hybrid orbitals,
                and MO energy-level s–p crossover right beside the cards.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowStudio(false)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              Hide Studio
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {STUDIO_TABS.map((tab) => {
              const active = activeStudioTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveStudioTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                    active
                      ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-sm'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="rounded-md bg-slate-950/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-3 sm:p-4">
            {activeStudioTab === 'kossel' && <KosselBornHaberVisualizer />}
            {activeStudioTab === 'vsepr' && <DipoleAndVseprVisualizer />}
            {activeStudioTab === 'hybrid' && <HybridAndVbtVisualizer />}
            {activeStudioTab === 'mot' && <MotAndHBondVisualizer />}
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* PART 3: SEARCH BAR, TOGGLES & QUICK FILTER CHIPS                 */}
      {/* ================================================================ */}
      <section className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formulas, exceptions, geometries (VSEPR, Coulson, Bent, Drago, B2, CO+, H-bond)..."
              aria-label="Search Chemical Bonding formulas"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter & Expand Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHighYieldOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                highYieldOnly
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-sm'
                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-amber-500/40 hover:text-amber-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              High-Yield Only ({highYieldCount})
            </button>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              {allVisibleExpanded ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  Collapse All
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  Expand All
                </>
              )}
            </button>
          </div>
        </div>

        {/* Curated Quick Search Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <Filter className="h-3 w-3" />
            Quick Filters:
          </span>
          {SEARCH_CHIPS.slice(0, 18).map((chip) => {
            const active = searchQuery.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSearchQuery(active ? '' : chip)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 4: 9-MODULE SYLLABUS FILTER RIBBON                          */}
      {/* ================================================================ */}
      <section className="space-y-3">
        <div className="flex items-stretch gap-2.5 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedModule('all')}
            className={`shrink-0 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition ${
              selectedModule === 'all'
                ? 'border-cyan-400/60 bg-cyan-500/20 text-white shadow-lg shadow-cyan-500/10'
                : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            <BookmarkCheck className="h-4 w-4 text-cyan-400" />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Complete Syllabus
              </div>
              <div className="text-xs sm:text-sm font-bold">
                All Modules ({FORMULA_VAULT_CARDS.length})
              </div>
            </div>
          </button>

          {SYLLABUS_MODULES.map((mod: SyllabusModule) => {
            const active = selectedModule === mod.number;
            const style = ACCENT_STYLES[mod.accent] ?? ACCENT_STYLES.cyan;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModule(active ? 'all' : mod.number)}
                className={`shrink-0 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition ${
                  active
                    ? style.activeBtn
                    : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {renderModuleIcon(mod.icon, `h-4 w-4 ${style.icon}`)}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Module 0{mod.number}
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                    <span>{mod.shortTitle}</span>
                    <span className="rounded-md bg-slate-900/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-300">
                      {mod.cardCount}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Result Status Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
          <span>
            Showing <strong className="text-white">{filteredCards.length}</strong> of{' '}
            <strong className="text-white">{FORMULA_VAULT_CARDS.length}</strong> formula cards
            {selectedModule !== 'all'
              ? ` • Module 0${selectedModule}: ${
                  SYLLABUS_MODULES.find((m) => m.number === selectedModule)?.title ?? ''
                }`
              : ''}
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 5: 2-COLUMN RESPONSIVE FORMULA CARD GRID                    */}
      {/* ================================================================ */}
      {filteredCards.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-12 text-center space-y-3">
          <FlaskConical className="mx-auto h-10 w-10 text-slate-500" />
          <h3 className="text-lg font-bold text-white">No Matching Formula Cards</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            No formulas matched your current filter combination. Clear the search bar or reset
            module filters to view all {FORMULA_VAULT_CARDS.length} Chapter 04 formulas.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-400"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {filteredCards.map((card) => {
            const isExpanded = expandedIds.has(card.id);
            const mod = SYLLABUS_MODULES.find((m) => m.number === card.moduleId);
            const accent = ACCENT_STYLES[mod?.accent ?? 'cyan'] ?? ACCENT_STYLES.cyan;

            return (
              <article
                key={card.id}
                className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 shadow-xl transition hover:border-slate-700/90 space-y-4"
              >
                {/* Card Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${accent.badge}`}
                    >
                      Mod 0{card.moduleId} • {card.category}
                    </span>
                    {card.isHighYield && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                        <Flame className="h-3 w-3" />
                        High Yield
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyLatex(card)}
                      title="Copy raw LaTeX expression"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
                    >
                      {copiedId === card.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          LaTeX
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-3.5 w-3.5" />
                          Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-3.5 w-3.5" />
                          Details
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  <FormattedMathText text={card.title} />
                </h3>

                {/* KaTeX Formula Box */}
                <BlockMath
                  math={card.latex}
                  className="my-0 px-3 sm:px-4 py-3.5 rounded-2xl bg-[#070B19] border border-cyan-500/20 text-amber-300 shadow-inner"
                />

                {/* Description */}
                <div className="text-sm leading-relaxed text-slate-300">
                  <FormattedMathText text={card.description} />
                </div>

                {/* Expandable Detailed Breakdown */}
                {isExpanded && (
                  <div className="space-y-3.5 pt-2 border-t border-slate-800/80">
                    {/* Variable Glossary */}
                    {card.variables.length > 0 && (
                      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                        <div className="border-b border-slate-800 bg-slate-900 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Variable &amp; Structural Glossary
                        </div>
                        <div className="divide-y divide-slate-800/70">
                          {card.variables.map((v, idx) => (
                            <div
                              key={`${card.id}-var-${idx}`}
                              className="grid grid-cols-12 items-center gap-2 px-3.5 py-2 text-xs"
                            >
                              <div className="col-span-3 font-semibold text-cyan-300 overflow-x-auto">
                                <InlineMath math={v.symbol} />
                              </div>
                              <div className="col-span-6 text-slate-300 leading-snug">
                                <FormattedMathText text={v.meaning} />
                              </div>
                              <div className="col-span-3 text-right font-mono text-[11px] text-slate-400 overflow-x-auto">
                                {renderMathCell(v.unit)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Domain of Validity */}
                    {card.validity && card.validity.length > 0 && (
                      <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-3.5 space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          Domain of Validity &amp; Benchmarks
                        </div>
                        <ul className="space-y-1 text-xs text-slate-300 leading-relaxed">
                          {card.validity.map((rule, idx) => (
                            <li key={`${card.id}-val-${idx}`} className="flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                              <span>
                                <FormattedMathText text={rule} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* IISER IAT Exam Application */}
                    <div className="rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-3.5 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        <Target className="h-3.5 w-3.5" />
                        IISER IAT Exam Application
                      </div>
                      <p className="text-xs leading-relaxed text-slate-300">
                        <FormattedMathText text={card.examApplication} />
                      </p>
                    </div>

                    {/* High-Yield Shortcut & Common Trap */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {card.iiserTips && (
                        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-3.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                            <Lightbulb className="h-3.5 w-3.5" />
                            High-Yield Shortcut
                          </div>
                          <p className="text-xs leading-relaxed text-slate-300">
                            <FormattedMathText text={card.iiserTips} />
                          </p>
                        </div>
                      )}

                      {card.commonTrap && (
                        <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-3.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Common Trap
                          </div>
                          <p className="text-xs leading-relaxed text-slate-300">
                            <FormattedMathText text={card.commonTrap} />
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Cross-Reference Tags */}
                    {card.crossRefs.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[11px] font-semibold text-slate-500">
                          Linked To:
                        </span>
                        {card.crossRefs.map((ref) => (
                          <span
                            key={`${card.id}-ref-${ref}`}
                            className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-400"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* ================================================================ */}
      {/* PART 6: MASTER REFERENCE TABLES MODAL                            */}
      {/* ================================================================ */}
      {showTablesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setShowTablesModal(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/90 px-5 sm:px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Table2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Chapter 04 Master Reference Tables
                  </h2>
                  <p className="text-xs text-slate-400">
                    High-density revision matrices covering VSEPR topologies, MO diatomics, and
                    bonding anomalies.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTablesModal(false)}
                aria-label="Close reference tables modal"
                className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Table Selector Pills */}
            <div className="flex flex-wrap gap-1.5 border-b border-slate-800 bg-slate-950 px-5 sm:px-6 py-3">
              <button
                type="button"
                onClick={() => setActiveTableId('all')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  activeTableId === 'all'
                    ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                All ({MASTER_REFERENCE_TABLES.length})
              </button>
              {MASTER_REFERENCE_TABLES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTableId(t.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    activeTableId === t.id
                      ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {t.id.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {visibleTables.map((table) => (
                <div
                  key={table.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden"
                >
                  <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        <span className="mr-2 font-mono text-xs text-indigo-400">
                          {table.id.toUpperCase()}
                        </span>
                        <FormattedMathText text={table.title} />
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      <FormattedMathText text={table.subtitle} />
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/80">
                          {table.headers.map((header, idx) => (
                            <th
                              key={`${table.id}-h-${idx}`}
                              className="px-4 py-2.5 font-bold text-cyan-300 whitespace-nowrap"
                            >
                              <FormattedMathText text={header} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {table.rows.map((row, rIdx) => (
                          <tr
                            key={`${table.id}-r-${rIdx}`}
                            className="hover:bg-slate-800/40 transition-colors"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={`${table.id}-r-${rIdx}-c-${cIdx}`}
                                className="px-4 py-2.5 text-slate-200 align-top"
                              >
                                {renderMathCell(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="border-t border-slate-800 bg-indigo-500/5 px-4 py-2.5 text-xs text-indigo-200">
                    <strong className="text-indigo-300">Key Takeaway: </strong>
                    <FormattedMathText text={table.keyTakeaway} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* PART 7: CONCEPTUAL WARNINGS & TRAPS DRAWER                       */}
      {/* ================================================================ */}
      {showTrapsDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setShowTrapsDrawer(false)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col border-l border-slate-800 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/90 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold">
                    Conceptual Warnings &amp; Exam Traps ({EXAM_INSIGHTS.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    High-frequency IAT bonding misconceptions and exact theoretical corrections.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTrapsDrawer(false)}
                aria-label="Close conceptual traps drawer"
                className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Severity Filters */}
            <div className="flex flex-wrap gap-2 border-b border-slate-800 px-5 py-3">
              {(['all', 'critical', 'high', 'medium'] as SeverityFilter[]).map((sev) => {
                const count =
                  sev === 'all'
                    ? EXAM_INSIGHTS.length
                    : EXAM_INSIGHTS.filter((t) => t.severity === sev).length;
                const active = trapSeverity === sev;
                return (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setTrapSeverity(sev)}
                    className={`rounded-lg border px-3 py-1 text-xs font-bold capitalize transition ${
                      active
                        ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {sev} ({count})
                  </button>
                );
              })}
            </div>

            {/* Trap Cards */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {filteredTraps.map((trap) => {
                const sevBadge =
                  trap.severity === 'critical'
                    ? 'border-rose-500/40 bg-rose-500/20 text-rose-300'
                    : trap.severity === 'high'
                    ? 'border-amber-500/40 bg-amber-500/20 text-amber-300'
                    : 'border-cyan-500/40 bg-cyan-500/20 text-cyan-300';

                return (
                  <div
                    key={trap.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {trap.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${sevBadge}`}
                      >
                        {trap.severity}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white">
                      <FormattedMathText text={trap.title} />
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <FormattedMathText text={trap.description} />
                    </p>

                    <div className="grid grid-cols-1 gap-2.5">
                      <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-3 text-xs">
                        <div className="font-bold text-rose-300 mb-0.5">Wrong Assumption</div>
                        <div className="text-slate-300">
                          <FormattedMathText text={trap.wrongAssumption} />
                        </div>
                      </div>
                      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3 text-xs">
                        <div className="font-bold text-emerald-300 mb-0.5">Correct Rule</div>
                        <div className="text-slate-300">
                          <FormattedMathText text={trap.correctRule} />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
                      <span className="font-bold text-amber-300">Trap Scenario: </span>
                      <FormattedMathText text={trap.trapScenario} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* PART 8: NUMERICAL VALIDATION BENCHMARKS DRAWER                   */}
      {/* ================================================================ */}
      {showBenchmarksDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setShowBenchmarksDrawer(false)}
        >
          <div
            className="flex h-full w-full max-w-3xl flex-col border-l border-slate-800 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/90 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold">
                    Numerical Validation Benchmarks ({NUMERICAL_TESTS.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    End-to-end worked numerical verification across every Bonding module.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBenchmarksDrawer(false)}
                aria-label="Close benchmarks drawer"
                className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="border-b border-slate-800 px-5 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={benchmarkQuery}
                  onChange={(e) => setBenchmarkQuery(e.target.value)}
                  placeholder="Filter benchmarks (Born-Haber, Debye, XeOF4, Coulson, Bent, Drago, B2, O2+)..."
                  aria-label="Filter numerical benchmarks"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-9 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500/60 focus:outline-none"
                />
                {benchmarkQuery && (
                  <button
                    type="button"
                    onClick={() => setBenchmarkQuery('')}
                    aria-label="Clear benchmark search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Benchmark Cards */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {filteredBenchmarks.map((bench) => (
                <div
                  key={bench.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {bench.id.toUpperCase()} • {bench.module}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      VERIFIED PASS
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white">
                    <FormattedMathText text={bench.title} />
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 overflow-x-auto">
                      <span className="font-bold text-slate-400 mr-2">Given:</span>
                      <InlineMath math={bench.given} className="text-slate-200" />
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 overflow-x-auto">
                      <span className="font-bold text-slate-400 mr-2">Formula:</span>
                      <InlineMath math={bench.formula} className="text-cyan-300" />
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#070B19] p-3 overflow-x-auto">
                      <div className="font-bold text-slate-400 mb-1">Calculation:</div>
                      <InlineMath math={bench.calculation} className="text-amber-300" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-3 py-2 text-xs">
                    <div>
                      <span className="font-bold text-emerald-300">Verified Result: </span>
                      <span className="font-semibold text-white">{bench.result}</span>
                    </div>
                    <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {bench.unit}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-cyan-300">Takeaway: </strong>
                    <FormattedMathText text={bench.keyTakeaway} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
