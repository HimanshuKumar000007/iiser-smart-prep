import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  Filter,
  Flame,
  FlaskConical,
  GitBranch,
  Layers,
  Lightbulb,
  Maximize2,
  Minimize2,
  Printer,
  Scale,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Table2,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { BlockMath, FormattedMathText, InlineMath } from './MathView';
import {
  BatteriesFuelCellsCorrosionVisualizer,
  ConductanceAndKohlrauschVisualizer,
  ElectrolysisAndFaradayVisualizer,
  GalvanicDaniellNernstVisualizer,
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

type StudioPanelKey = 'galvanic_nernst' | 'conductance' | 'electrolysis' | 'batteries_corrosion';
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
  teal: {
    activeBtn: 'bg-teal-500/20 border-teal-400/60 text-teal-200 shadow-lg shadow-teal-500/10',
    badge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    icon: 'text-teal-400',
  },
};

function renderModuleIcon(iconName: string, className: string) {
  switch (iconName) {
    case 'Compass':
      return <Compass className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Shield':
      return <Shield className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <FlaskConical className={className} />;
  }
}

/**
 * Renders prose containing KaTeX ($...$ / $$...$$) and inline code tokens (`...`).
 */
function RichProse({ text, className = '' }: { text: string; className?: string }) {
  if (!text.includes('`')) {
    return <FormattedMathText text={text} className={className} />;
  }
  const parts = text.split(/(`[^`$\n]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="mx-0.5 rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[0.88em] text-amber-200 border border-slate-700/70"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (!part) return null;
        return <FormattedMathText key={idx} text={part} />;
      })}
    </span>
  );
}

function renderMathCell(value: string) {
  if (value.includes('`')) {
    return <RichProse text={value} />;
  }
  if (value.includes('$')) {
    return <FormattedMathText text={value} />;
  }
  if (/[\\^_{}]/.test(value)) {
    return <InlineMath math={value} />;
  }
  return <span>{value}</span>;
}

const STUDIO_TABS: { key: StudioPanelKey; label: string; badge: string }[] = [
  { key: 'galvanic_nernst', label: 'Daniell, LOAN & Nernst Studio', badge: 'Mod 01–02' },
  { key: 'conductance', label: 'Conductance & Kohlrausch Lab', badge: 'Mod 03–04' },
  { key: 'electrolysis', label: 'Electrolysis & Faraday Solver', badge: 'Mod 05' },
  { key: 'batteries_corrosion', label: 'Batteries, Fuel Cells & Corrosion', badge: 'Mod 06–07' },
];

export const FormulasTab: React.FC<FormulasTabProps> = ({ onBackToRead }) => {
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
  const [activeStudioTab, setActiveStudioTab] = useState<StudioPanelKey>('galvanic_nernst');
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

  const moduleByNumber = useMemo(() => {
    const map = new Map<number, SyllabusModule>();
    for (const m of SYLLABUS_MODULES) {
      map.set(m.number, m);
    }
    return map;
  }, []);

  const cardById = useMemo(() => {
    const map = new Map<string, VaultEntry>();
    for (const c of FORMULA_VAULT_CARDS) {
      map.set(c.id, c);
    }
    return map;
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      for (const c of filteredCards) next.add(c.id);
      return next;
    });
  };

  const collapseAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      for (const c of filteredCards) next.delete(c.id);
      return next;
    });
  };

  const handleCopyLatex = async (id: string, latex: string) => {
    try {
      await navigator.clipboard.writeText(latex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleCopySummarySheet = async () => {
    const lines = filteredCards.map(
      (c, idx) => `${idx + 1}. [${c.category}] ${c.title}\n   $$${c.latex}$$`
    );
    const summaryText = `IISER SmartPrep — Electrochemistry Formula Vault (${filteredCards.length} cards)\n${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleJumpToCard = (targetId: string) => {
    const targetCard = cardById.get(targetId);
    if (!targetCard) return;
    setSelectedModule('all');
    setHighYieldOnly(false);
    setSearchQuery('');
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(targetId);
      return next;
    });
    setTimeout(() => {
      const el = document.getElementById(`vault-card-${targetId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* ================================================================ */}
      {/* PART 1: HERO TELEMETRY RIBBON & ACTION DOCK                      */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-[#0d1527] to-slate-950 p-5 sm:p-7 shadow-2xl">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 -bottom-20 h-56 w-56 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBackToRead && (
                <button
                  type="button"
                  onClick={onBackToRead}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:text-white print:hidden"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Detailed Read
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3 w-3" />
                Electrochemistry • Formula Vault
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                {NUMERICAL_TESTS.length} Worked Derivations
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-300">
                <AlertTriangle className="h-3 w-3" />
                {EXAM_INSIGHTS.length} Exam Traps
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Electrochemistry{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-amber-200 to-teal-300 bg-clip-text text-transparent">
                Complete Reference &amp; Formula Engine
              </span>
            </h1>

            <p className="text-sm text-slate-300/90 leading-relaxed">
              Every official NCERT Class 12 Unit 2 &amp; IISER IAT rule—from{' '}
              <strong className="text-cyan-200">galvanic cells, LOAN &amp; Latimer EMF</strong>,{' '}
              <strong className="text-emerald-200">Nernst, pH sensors &amp; concentration cells</strong>, and{' '}
              <strong className="text-amber-200">κ vs Λm dilution &amp; Kohlrausch’s Law</strong> to{' '}
              <strong className="text-rose-200">overpotential electrolysis &amp; Faraday laws</strong>,{' '}
              <strong className="text-indigo-200">batteries &amp; fuel cells (83%)</strong>, and{' '}
              <strong className="text-teal-200">corrosion &amp; sacrificial anodes</strong>.
            </p>
          </div>

          {/* Right Quick Action Dock */}
          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end print:hidden">
            <button
              type="button"
              onClick={() => setShowStudio((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                showStudio
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-lg shadow-cyan-500/20'
                  : 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20'
              }`}
            >
              <Zap className="h-4 w-4 text-cyan-300" />
              {showStudio ? 'Hide Interactive Studio' : 'Interactive Electrochem Studio'}
            </button>

            <button
              type="button"
              onClick={() => setShowTablesModal(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-indigo-200 transition hover:bg-indigo-500/20"
            >
              <Table2 className="h-4 w-4 text-indigo-300" />
              Quick Tables ({MASTER_REFERENCE_TABLES.length})
            </button>

            <button
              type="button"
              onClick={() => setShowTrapsDrawer(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-rose-200 transition hover:bg-rose-500/20"
            >
              <AlertTriangle className="h-4 w-4 text-rose-300" />
              Exam Traps ({EXAM_INSIGHTS.length})
            </button>

            <button
              type="button"
              onClick={() => setShowBenchmarksDrawer(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-emerald-200 transition hover:bg-emerald-500/20"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              Numerical Benchmarks ({NUMERICAL_TESTS.length})
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              title="Print compact cheat sheet"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
          </div>
        </div>

        {/* Live Telemetry Counters */}
        <div className="relative mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Formula Cards
            </div>
            <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-white">
              {FORMULA_VAULT_CARDS.length}{' '}
              <span className="text-xs font-medium text-cyan-400">
                across {SYLLABUS_MODULES.length} modules
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              High-Yield Core
            </div>
            <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-amber-300">
              {highYieldCount}{' '}
              <span className="text-xs font-medium text-slate-400">priority rules</span>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Master Data Matrices
            </div>
            <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-indigo-300">
              {MASTER_REFERENCE_TABLES.length}{' '}
              <span className="text-xs font-medium text-slate-400">Cells to Corrosion</span>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Currently Showing
            </div>
            <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-emerald-300">
              {filteredCards.length}{' '}
              <span className="text-xs font-medium text-slate-400">
                / {FORMULA_VAULT_CARDS.length} active
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 2: INTERACTIVE ELECTROCHEMISTRY STUDIO COLLAPSIBLE PANEL    */}
      {/* ================================================================ */}
      {showStudio && (
        <section className="rounded-3xl border border-cyan-500/30 bg-slate-950/90 p-4 sm:p-6 shadow-2xl space-y-4 print:hidden">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
                Interactive Simulation Deck
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Explore Nernst Cells, Conductance Curves, Faraday Electrolysis &amp; Corrosion Live
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {STUDIO_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveStudioTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    activeStudioTab === tab.key
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="rounded bg-slate-950/80 px-1.5 py-0.5 text-[10px] text-slate-300">
                    {tab.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-2 sm:p-4">
            {activeStudioTab === 'galvanic_nernst' && <GalvanicDaniellNernstVisualizer />}
            {activeStudioTab === 'conductance' && <ConductanceAndKohlrauschVisualizer />}
            {activeStudioTab === 'electrolysis' && <ElectrolysisAndFaradayVisualizer />}
            {activeStudioTab === 'batteries_corrosion' && <BatteriesFuelCellsCorrosionVisualizer />}
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* PART 3: SYLLABUS MODULE FILTER RIBBON                            */}
      {/* ================================================================ */}
      <section className="space-y-3 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-cyan-400" />
            Filter by Official NCERT / IISER Syllabus Topic
          </h2>
          <span className="text-xs text-slate-400">
            Click any topic to isolate its derivations &amp; exception checks
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <button
            type="button"
            onClick={() => setSelectedModule('all')}
            className={`shrink-0 inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold transition ${
              selectedModule === 'all'
                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200 shadow-lg shadow-cyan-500/10'
                : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <span>All 7 Modules</span>
            <span className="rounded-full bg-slate-950/70 px-2 py-0.5 text-[10px] text-slate-300">
              {FORMULA_VAULT_CARDS.length}
            </span>
          </button>

          {SYLLABUS_MODULES.map((mod) => {
            const accent = ACCENT_STYLES[mod.accent] ?? ACCENT_STYLES.cyan;
            const active = selectedModule === mod.number;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModule(mod.number)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? accent.activeBtn
                    : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {renderModuleIcon(mod.icon, `h-3.5 w-3.5 ${accent.icon}`)}
                <span>
                  0{mod.number}. {mod.shortTitle}
                </span>
                <span className="rounded-full bg-slate-950/70 px-1.5 py-0.5 text-[10px] text-slate-300">
                  {mod.cardCount}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 4: SEARCH ENGINE, QUICK CHIPS & VIEW CONTROLS               */}
      {/* ================================================================ */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5 space-y-3.5 print:hidden">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formula, constant, law or trap (e.g. Nernst, Kohlrausch, Grotthuss, Lambda_m, Faraday, Brine, Lead-Acid, Tin)..."
              aria-label="Search electrochemistry formulas"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950/90 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 transition focus:border-cyan-500/60 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHighYieldOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                highYieldOnly
                  ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  : 'border-slate-800 bg-slate-950/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              High-Yield ({highYieldCount})
            </button>

            <button
              type="button"
              onClick={expandAllVisible}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Expand All
            </button>

            <button
              type="button"
              onClick={collapseAllVisible}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Compact
            </button>

            <button
              type="button"
              onClick={handleCopySummarySheet}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-200"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied {filteredCards.length} Formulas</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Cheat Sheet</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* High-Frequency Search Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
            Quick Jump:
          </span>
          {SEARCH_CHIPS.map((chip) => {
            const active = searchQuery.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSearchQuery(active ? '' : chip)}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* PART 5: FORMULA VAULT CARDS GRID                                 */}
      {/* ================================================================ */}
      {filteredCards.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-10 text-center space-y-3">
          <FlaskConical className="mx-auto h-10 w-10 text-slate-500" />
          <h3 className="text-lg font-bold text-white">No matching formulas found</h3>
          <p className="text-sm text-slate-400">
            Clear the search query or turn off High-Yield filtering to inspect all{' '}
            {FORMULA_VAULT_CARDS.length} formulas.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedModule('all');
              setSearchQuery('');
              setHighYieldOnly(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredCards.map((card) => {
            const mod = moduleByNumber.get(card.moduleId);
            const accent = ACCENT_STYLES[mod?.accent ?? 'cyan'] ?? ACCENT_STYLES.cyan;
            const isExpanded = expandedIds.has(card.id);
            const isCopied = copiedId === card.id;

            return (
              <article
                id={`vault-card-${card.id}`}
                key={card.id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-6 shadow-xl transition-all hover:border-slate-700 break-inside-avoid"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                        >
                          {mod ? `Mod 0${mod.number}` : `Mod ${card.moduleId}`} • {card.category}
                        </span>
                        {card.isHighYield && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                            <Flame className="h-3 w-3" />
                            High-Yield
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                        <RichProse text={card.title} />
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 print:hidden">
                      <button
                        type="button"
                        onClick={() => handleCopyLatex(card.id, card.latex)}
                        title="Copy raw KaTeX equation"
                        aria-label={`Copy formula for ${card.title}`}
                        className="rounded-xl border border-slate-800 bg-slate-950/80 p-2 text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-200"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleExpand(card.id)}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        className="rounded-xl border border-slate-800 bg-slate-950/80 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Primary Equation Box */}
                  <div className="overflow-x-auto">
                    <BlockMath
                      math={card.latex}
                      className="my-0 px-3 sm:px-4 py-3.5 rounded-2xl bg-[#070B19] border border-cyan-500/20 text-amber-300 shadow-inner"
                    />
                  </div>

                  {/* Concise Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <RichProse text={card.description} />
                  </p>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="space-y-3.5 pt-2 border-t border-slate-800/80">
                      {/* Variable / Parameter Breakdown */}
                      {card.variables.length > 0 && (
                        <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/60">
                          <div className="bg-slate-900/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                            Terms, Parameters &amp; Stoichiometry
                          </div>
                          <div className="divide-y divide-slate-800/60">
                            {card.variables.map((v, idx) => (
                              <div
                                key={`${card.id}-v-${idx}`}
                                className="grid grid-cols-12 items-start gap-2 px-3 py-2 text-xs"
                              >
                                <div className="col-span-4 sm:col-span-3 font-semibold text-cyan-300 break-words">
                                  <InlineMath math={v.symbol} />
                                </div>
                                <div className="col-span-8 sm:col-span-6 text-slate-300">
                                  <RichProse text={v.meaning} />
                                </div>
                                <div className="col-span-12 sm:col-span-3 sm:text-right text-[11px] font-mono text-amber-300/90">
                                  {renderMathCell(v.unit)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Validity & Conditions */}
                      {card.validity && card.validity.length > 0 && (
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/50 px-3.5 py-2.5 space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                            <CheckCircle2 className="h-3 w-3" />
                            Conditions, Scope &amp; Exceptions
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300">
                            {card.validity.map((cond, idx) => (
                              <li key={`${card.id}-cond-${idx}`} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                                <RichProse text={cond} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Exam Application */}
                      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-emerald-100/90">
                        <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300 mr-1.5">
                          <Target className="h-3.5 w-3.5" />
                          Exam Application:
                        </span>
                        <RichProse text={card.examApplication} />
                      </div>

                      {/* IISER Shortcut / Tip */}
                      {card.iiserTips && (
                        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 px-3.5 py-2.5 text-xs text-amber-100/90">
                          <span className="inline-flex items-center gap-1.5 font-bold text-amber-300 mr-1.5">
                            <Lightbulb className="h-3.5 w-3.5" />
                            IISER IAT Insight:
                          </span>
                          <RichProse text={card.iiserTips} />
                        </div>
                      )}

                      {/* Common Exam Trap */}
                      {card.commonTrap && (
                        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-100/90">
                          <span className="inline-flex items-center gap-1.5 font-bold text-rose-300 mr-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Common Trap:
                          </span>
                          <RichProse text={card.commonTrap} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Cross References Footer */}
                {card.crossRefs.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-800/70 flex flex-wrap items-center gap-1.5 print:hidden">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-1">
                      Related:
                    </span>
                    {card.crossRefs.map((refId) => {
                      const target = cardById.get(refId);
                      return (
                        <button
                          key={`${card.id}-ref-${refId}`}
                          type="button"
                          onClick={() => handleJumpToCard(refId)}
                          className="rounded-lg border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] font-medium text-cyan-300 transition hover:border-cyan-500/50 hover:bg-cyan-500/10"
                        >
                          {target ? target.title.split(':')[0] : refId}
                        </button>
                      );
                    })}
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setShowTablesModal(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/90 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Table2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold">
                    Master Reference Data Matrices ({MASTER_REFERENCE_TABLES.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    High-yield cell regimes, E° &amp; λ° series, Nernst &amp; SI conductance units, electrolysis, batteries &amp; corrosion matrices.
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
            <div className="flex flex-wrap gap-1.5 border-b border-slate-800 bg-slate-900/50 px-5 py-3">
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
                        <RichProse text={table.title} />
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      <RichProse text={table.subtitle} />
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
                              <RichProse text={header} />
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
                    <RichProse text={table.keyTakeaway} />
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
                    High-Risk Exam Traps ({EXAM_INSIGHTS.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Misconceptions frequently tested in IISER IAT, JEE Advanced &amp; NEET.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTrapsDrawer(false)}
                aria-label="Close exam traps drawer"
                className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Severity Filters */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 px-5 py-3">
              {(['all', 'critical', 'high', 'medium'] as SeverityFilter[]).map((sev) => {
                const count =
                  sev === 'all'
                    ? EXAM_INSIGHTS.length
                    : EXAM_INSIGHTS.filter((t) => t.severity === sev).length;
                return (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setTrapSeverity(sev)}
                    className={`rounded-xl border px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${
                      trapSeverity === sev
                        ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {sev} ({count})
                  </button>
                );
              })}
            </div>

            {/* Traps List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {filteredTraps.map((trap) => {
                const sevBadge =
                  trap.severity === 'critical'
                    ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                    : trap.severity === 'high'
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                    : 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300';

                return (
                  <div
                    key={trap.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {trap.id.toUpperCase()} • {trap.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${sevBadge}`}
                      >
                        {trap.severity}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white">
                      <RichProse text={trap.title} />
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      <RichProse text={trap.description} />
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                        <div className="font-bold text-rose-300 mb-1">Wrong Assumption</div>
                        <div className="text-rose-100/90">
                          <RichProse text={trap.wrongAssumption} />
                        </div>
                      </div>
                      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                        <div className="font-bold text-emerald-300 mb-1">Correct Chemistry</div>
                        <div className="text-emerald-100/90">
                          <RichProse text={trap.correctRule} />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
                      <span className="font-bold text-amber-300">Trap Scenario: </span>
                      <RichProse text={trap.trapScenario} />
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
                    End-to-end worked numerical verification across every Electrochemistry topic.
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
                  placeholder="Filter benchmarks (Daniell, Nernst, pH, KCl, Kohlrausch, AgCl, Faraday, Fuel Cell, Rust)..."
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
                    <RichProse text={bench.title} />
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 overflow-x-auto text-slate-200">
                      <span className="font-bold text-slate-400 mr-2">Given:</span>
                      <RichProse text={bench.given} />
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 overflow-x-auto">
                      <div className="font-bold text-cyan-400 mb-1">Formula:</div>
                      <BlockMath
                        math={bench.formula}
                        className="my-0 py-1.5 px-3 rounded-lg bg-[#070B19] border border-cyan-500/20 text-cyan-200"
                      />
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 overflow-x-auto">
                      <div className="font-bold text-indigo-300 mb-1">Calculation:</div>
                      <BlockMath
                        math={bench.calculation}
                        className="my-0 py-1.5 px-3 rounded-lg bg-[#070B19] border border-indigo-500/20 text-indigo-100"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="font-bold text-emerald-300 mr-2">Verified Result:</span>
                      <span className="font-bold text-white">
                        <RichProse text={bench.result} />
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-emerald-300">
                      {renderMathCell(bench.unit)}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300">
                    <strong className="text-amber-300">Key Takeaway: </strong>
                    <RichProse text={bench.keyTakeaway} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
