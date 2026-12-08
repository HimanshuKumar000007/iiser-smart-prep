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
  Maximize2
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  SIGN_CONVENTION_MATRIX,
  GRAPH_INTERPRETATION_DATA,
  KINEMATIC_EQUATIONS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry
} from './formulaVaultData';
import { InteractiveMotionGraph } from './InteractiveMotionGraph';
import { ConceptData } from './chapter2Data';

interface FormulasTabProps {
  concept?: ConceptData;
  onSelectConcept?: (index: number) => void;
}

export function FormulasTab({ concept, onSelectConcept }: FormulasTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);

  // Quick preset search chips for high-frequency queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'v = u + at', query: 'v = u + at' },
    { label: 's = ut + ½at²', query: 'ut + 1/2at^2' },
    { label: 'v² = u² + 2as', query: 'v^2 = u^2 + 2as' },
    { label: 's = vt - ½at²', query: 'vt - 1/2at^2' },
    { label: 'Stopping Distance', query: 'stopping distance' },
    { label: 'Turning Point', query: 'turning point' },
    { label: 'n-th Second', query: 'nth second' },
    { label: 'Galileo Odd Numbers', query: 'galileo' },
    { label: 'Free Fall', query: 'free fall' },
    { label: 'v dv/dx', query: 'v dv/dx' },
    { label: 'Sign Conventions', query: 'speeding up' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 02: Motion in a Straight Line Formula Vault',
      '## Master Kinematics Formula & Rule Reference for IISER IAT 2026',
      '',
      '### 1. Velocity and Speed Definitions:',
      '- Displacement: Δx = x₂ - x₁',
      '- Distance vs Displacement: D ≥ |Δx| (Equality iff strictly unidirectional motion)',
      '- Average Velocity: v_avg = Δx / Δt (Secant slope on x-t graph)',
      '- Average Speed: v_speed,avg = D / Δt',
      '- Instantaneous Velocity: v = dx/dt (Tangent slope on x-t graph)',
      '- Instantaneous Speed: |v| = |dx/dt|',
      '- Calculus Integrals: Δx = ∫ v dt (Signed area under v-t); D = ∫ |v| dt (Total unsigned area)',
      '',
      '### 2. Acceleration Definitions & Graphs:',
      '- Average Acceleration: a_avg = Δv / Δt (Secant slope on v-t graph)',
      '- Instantaneous Acceleration: a = dv/dt = d²x/dt² (Tangent slope on v-t graph)',
      '- Position-domain Acceleration: a = v (dv/dx) = d/dx(½ v²)',
      '- Velocity change integral: Δv = ∫ a dt (Signed area under a-t graph)',
      '- Sign rule: Speed increases iff v and a have same sign; speed decreases iff v and a have opposite signs.',
      '- Turning point instant: t_turn = -u / a (occurs when v = 0 and u · a < 0).',
      '',
      '### 3. Five Kinematic Equations (Uniform Acceleration a = const):',
      '1. v = u + at               [Eliminates s]',
      '2. s = ut + ½ at²           [Eliminates v]',
      '3. v² = u² + 2as            [Eliminates t]',
      '4. s = ((u + v) / 2) * t    [Eliminates a]',
      '5. s = vt - ½ at²           [Eliminates u]',
      '',
      '### 4. High-Yield Special Cases & Scaling Laws:',
      '- Stopping Time: t_stop = u / |a|  (Linear in u)',
      '- Stopping Distance: D_stop = u² / (2|a|)  (Scales quadratically with u²)',
      '- nth-second displacement: s_n = u + ½ a (2n - 1)',
      '- Successive interval difference: Δs = s_{n+1} - s_n = a (Δt)² (Constant, independent of u and n)',
      "- Galileo's Odd Number Law (from rest, u = 0): s₁ : s₂ : s₃ : s₄ = 1 : 3 : 5 : 7 : ...",
      '- Free Fall: v = √(2gh), t = √(2h/g)',
      '- Vertical Throw: t_up = u/g, H = u²/(2g), T = 2u/g'
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter vault cards based on search and selected module/type
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((card) => {
      // Module filter
      const matchesModule =
        selectedModule === 'all' ||
        (selectedModule === 'mod1' && card.moduleId === 1) ||
        (selectedModule === 'mod2' && card.moduleId === 2) ||
        (selectedModule === 'mod3' && card.moduleId === 3);

      // Type filter
      const matchesType = selectedType === 'all' || card.entryType === selectedType;

      // Search filter
      if (!searchTerm.trim()) return matchesModule && matchesType;

      const q = searchTerm.toLowerCase().trim();
      const inTitle = card.title.toLowerCase().includes(q);
      const inSubtitle = card.subtitle?.toLowerCase().includes(q) || false;
      const inLatex = card.latex.toLowerCase().includes(q);
      const inPlainText = card.plainTextEquation?.toLowerCase().includes(q) || false;
      const inDesc = card.description.toLowerCase().includes(q);
      const inUnit = card.siUnit?.toLowerCase().includes(q) || false;
      const inDim = card.dimensionalFormula?.toLowerCase().includes(q) || false;
      const inSearchTerms = card.searchTerms.some((t) => t.toLowerCase().includes(q));
      const inAliases = card.aliases?.some((a) => a.toLowerCase().includes(q)) || false;
      const inVariables =
        card.variables?.some((v) => v.meaning.toLowerCase().includes(q) || v.symbol.toLowerCase().includes(q)) ||
        false;

      return (
        matchesModule &&
        matchesType &&
        (inTitle ||
          inSubtitle ||
          inLatex ||
          inPlainText ||
          inDesc ||
          inUnit ||
          inDim ||
          inSearchTerms ||
          inAliases ||
          inVariables)
      );
    });
  }, [selectedModule, selectedType, searchTerm]);

  // Filter graph interpretation items
  const filteredGraphs = useMemo(() => {
    if (!searchTerm.trim()) return GRAPH_INTERPRETATION_DATA;
    const q = searchTerm.toLowerCase().trim();
    return GRAPH_INTERPRETATION_DATA.filter(
      (g) =>
        g.graphType.toLowerCase().includes(q) ||
        g.feature.toLowerCase().includes(q) ||
        g.mathematicalMeaning.toLowerCase().includes(q) ||
        g.physicalSignificance.toLowerCase().includes(q) ||
        g.examTrapNote.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  // Filter sign convention items
  const filteredSignConventions = useMemo(() => {
    if (!searchTerm.trim()) return SIGN_CONVENTION_MATRIX;
    const q = searchTerm.toLowerCase().trim();
    return SIGN_CONVENTION_MATRIX.filter(
      (s) =>
        s.velocitySign.toLowerCase().includes(q) ||
        s.accelerationSign.toLowerCase().includes(q) ||
        s.speedTrend.toLowerCase().includes(q) ||
        s.directionOfMotion.toLowerCase().includes(q) ||
        s.physicalMeaning.toLowerCase().includes(q) ||
        s.example.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const toggleExpand = (id: string) => {
    setExpandedCardId(expandedCardId === id ? null : id);
  };

  const isModuleActive = (modId: number) => {
    if (selectedModule === 'all') return true;
    return (
      (selectedModule === 'mod1' && modId === 1) ||
      (selectedModule === 'mod2' && modId === 2) ||
      (selectedModule === 'mod3' && modId === 3)
    );
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading">
      {/* ── Top Header Banner (Exact Chapter 01 Gold/Amber Vault Style) ────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Sigma className="w-4 h-4" />
            <span>Formula Vault</span>
            <span className="text-white/30">•</span>
            <span className="text-white/60">Chapter 02 Physics</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCheatSheet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30 transition-all shrink-0 cursor-pointer font-heading"
              title="Copy complete verified summary cheat sheet"
            >
              {copiedCheatSheet ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied Vault!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-400" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-bold text-xs border border-white/10 transition-all shrink-0 cursor-pointer font-heading"
              title="Print Formula Vault"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>Print</span>
            </button>
          </div>
        </div>

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-heading tracking-tight">
          Chapter 02: Motion in a Straight Line — Formula Vault
        </h1>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-4xl">
          Complete, verified formula inventory, kinematic relationships, graph interpretations, sign convention rules,
          and interactive motion simulations for IISER Aptitude Test 2026. Strictly aligned with NCERT Class 11 and IAT
          specifications.
        </p>

        {/* Quick Statistics Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono text-white/50 border-t border-white/5">
          <span className="text-amber-400/90 font-semibold">3 Syllabus Modules</span>
          <span>•</span>
          <span>36 Master Equations & Rules</span>
          <span>•</span>
          <span>5 Core Kinematic Equations</span>
          <span>•</span>
          <span>Signed Area & Turning Point Visualizer</span>
          <span>•</span>
          <span>14 IISER Exam Trap Analyses</span>
          <span>•</span>
          <span>7 Verified Benchmark Cases</span>
        </div>
      </div>

      {/* ── Search & Filter Controls ──────────────────────────────────────── */}
      <div className="space-y-3 bg-[#080C1F] p-4 sm:p-5 rounded-2xl border border-white/10 shadow-md">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input with Clear Button */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search formulas, variables, graphs, cases (e.g. v=u+at, stopping distance, turning point, free fall)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-[#040611] border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 font-sans transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Entry Type Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 pb-1 sm:pb-0">
            <Filter className="w-3.5 h-3.5 text-white/40 shrink-0 ml-1 hidden sm:block" />
            {[
              { id: 'all', label: 'All Items' },
              { id: 'formula', label: 'Formulas' },
              { id: 'rule', label: 'Rules' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading ${
                  selectedType === t.id
                    ? 'bg-amber-500 text-black font-bold shadow'
                    : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Three Syllabus Modules Navigation Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 border-t border-white/5 -mx-1 px-1">
          <span className="text-[10px] font-mono uppercase font-bold text-white/30 shrink-0 mr-1 hidden sm:inline">
            Modules:
          </span>
          <button
            onClick={() => setSelectedModule('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading ${
              selectedModule === 'all'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md'
                : 'bg-[#040611] text-white/70 hover:text-white border border-white/10 hover:border-white/20'
            }`}
          >
            All Modules (36)
          </button>
          {SYLLABUS_MODULES.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setSelectedModule(`mod${mod.id}`)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading ${
                selectedModule === `mod${mod.id}`
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md'
                  : 'bg-[#040611] text-white/70 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {mod.badge}: {mod.title}
            </button>
          ))}
        </div>

        {/* Quick Keyword Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 -mx-1 px-1">
          <span className="text-[10px] font-mono uppercase font-bold text-white/30 shrink-0 mr-1">Quick:</span>
          {QUICK_SEARCH_CHIPS.map((chip, idx) => {
            const isActive =
              searchTerm.toLowerCase() === chip.query.toLowerCase() && (chip.query !== '' || searchTerm === '');
            return (
              <button
                key={idx}
                onClick={() => {
                  setSearchTerm(chip.query);
                  if (chip.query) setSelectedModule('all');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                    : 'bg-white/5 text-white/50 hover:text-white/80 border border-white/5'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Interactive Kinematics Engine (SVG Motion Visualizer) ─────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-400" />
            <span>Interactive Motion & Graph Visualizer</span>
          </h2>
          <span className="text-xs font-mono text-amber-400/80">Real-Time Calculus Engine</span>
        </div>
        <InteractiveMotionGraph />
      </div>

      {/* ── MODULE 01 & 02: SIGN CONVENTIONS & GRAPH INTERPRETATION ────────── */}
      {(isModuleActive(1) || isModuleActive(2)) && (
        <div className="space-y-6">
          {/* Master 5 Kinematic Equations Summary Table */}
          <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Table className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-white font-heading">
                    The Five Master Equations of Uniformly Accelerated Motion (a = const)
                  </h3>
                  <p className="text-xs text-white/60 font-sans">
                    Essential decision matrix: Choose your equation based on which parameter is eliminated.
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                da/dt = 0 Required
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[620px]">
                <thead className="bg-[#040611] border-b border-white/10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">Eq #</th>
                    <th className="py-2.5 px-3">Standard Name</th>
                    <th className="py-2.5 px-3">Mathematical Form</th>
                    <th className="py-2.5 px-3">Variable Eliminated</th>
                    <th className="py-2.5 px-3">Optimal Exam Application</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {KINEMATIC_EQUATIONS_TABLE.map((row) => (
                    <tr key={row.equationNumber} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-400">{row.equationNumber}</td>
                      <td className="py-2.5 px-3 font-semibold text-white">{row.name}</td>
                      <td className="py-2.5 px-3 font-mono text-amber-300 text-sm">
                        <InlineMath math={row.latex} />
                      </td>
                      <td className="py-2.5 px-3 font-mono text-rose-300/90 bg-rose-500/5">
                        {row.variableEliminated}
                      </td>
                      <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed">
                        {row.bestUsedWhen}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 1D Kinematic Sign Convention Matrix */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Compass className="w-4 h-4 text-amber-400" />
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                  1D Kinematics Sign Convention & Physical Meaning Matrix
                </h3>
                <p className="text-[11px] text-white/60 font-sans">
                  The primary source of conceptual sign errors in IISER IAT.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                <thead className="bg-[#040611] border-b border-white/10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">Velocity (v)</th>
                    <th className="py-2.5 px-3">Acceleration (a)</th>
                    <th className="py-2.5 px-3">Speed Trend</th>
                    <th className="py-2.5 px-3">Direction of Motion</th>
                    <th className="py-2.5 px-3">Physical State & Concrete Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {filteredSignConventions.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-300">{item.velocitySign}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-300">{item.accelerationSign}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                            item.speedTrend === 'Speeding Up'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                              : item.speedTrend === 'Slowing Down'
                              ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {item.speedTrend}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-medium text-white">{item.directionOfMotion}</td>
                      <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[280px]">
                        <div>{item.physicalMeaning}</div>
                        <div className="text-white/40 italic mt-0.5 font-mono text-[10px]">
                          e.g. {item.example}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Graph Interpretation Reference Table */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                  Motion Graph Master Interpretation Guide (x-t, v-t, a-t)
                </h3>
                <p className="text-[11px] text-white/60 font-sans">
                  Rigorous calculus meanings of tangents, slopes, concavity, and bounded areas.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[700px]">
                <thead className="bg-[#040611] border-b border-white/10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">Graph Type</th>
                    <th className="py-2.5 px-3">Feature</th>
                    <th className="py-2.5 px-3">Mathematical Meaning</th>
                    <th className="py-2.5 px-3">Physical Significance</th>
                    <th className="py-2.5 px-3">IISER Exam Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {filteredGraphs.map((g, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-white whitespace-nowrap">{g.graphType}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-300">{g.feature}</td>
                      <td className="py-2.5 px-3 font-mono text-cyan-300 whitespace-nowrap">
                        <InlineMath math={g.latex} />
                      </td>
                      <td className="py-2.5 px-3 text-white/70 text-[11px] leading-relaxed max-w-[240px]">
                        {g.physicalSignificance}
                      </td>
                      <td className="py-2.5 px-3 text-rose-300/80 text-[11px] leading-relaxed max-w-[240px] bg-rose-500/5">
                        {g.examTrapNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── HIGH-YIELD IISER EXAM INSIGHTS & TRAP MATRIX ──────────────────── */}
      <div className="rounded-2xl bg-[#080C1F] border border-amber-500/20 p-5 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-base font-bold text-white font-heading">
              14 High-Yield IISER Exam Traps & Conceptual Insights
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Critical distinctions between algebra shortcuts, calculus definitions, and physical subtleties.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {EXAM_INSIGHTS.map((item) => (
            <div key={item.id} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white text-xs font-heading">
                  #{item.id}. {item.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 shrink-0">
                  {item.category}
                </span>
              </div>

              <div className="p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-amber-300 text-xs text-center">
                <InlineMath math={item.latexSummary} />
              </div>

              <p className="text-[11px] text-white/70 font-sans leading-relaxed">{item.explanation}</p>

              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-[10.5px] text-rose-300/90 leading-tight">
                <strong>Common Trap: </strong>
                {item.commonMistake}
              </div>

              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10.5px] text-emerald-300 leading-tight">
                <strong>IISER Tip: </strong>
                {item.iiserTip}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── VERIFIED BENCHMARK TEST CASES ─────────────────────────────────── */}
      <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white font-heading">
                Scientifically Verified Benchmark Scenarios
              </h3>
              <p className="text-xs text-white/60 font-sans">
                7 formal test cases demonstrating exact numerical agreement and physical validity across all regimes.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
            7 / 7 Verified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {VERIFIED_TEST_CASES.map((tc) => (
            <div key={tc.id} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-amber-400">{tc.id}</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {tc.status}
                </span>
              </div>
              <div className="font-semibold text-white font-heading">{tc.name}</div>
              <div className="text-[11px] text-white/50 font-mono">Given: {tc.given}</div>
              <div className="p-2 rounded-lg bg-white/5 font-mono text-amber-300 text-center">
                <InlineMath math={tc.latexForm} />
              </div>
              <div className="text-[11px] text-white/70 leading-relaxed font-sans">{tc.notes}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ALL MASTER FORMULA CARDS GRID (Exact Chapter 01 Design Pattern) ─ */}
      <div className="space-y-4">
        <div className="border-b border-white/10 pb-2 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Master Kinematics Formula & Rule Cards</span>
          </h2>
          <span className="text-xs font-mono text-white/40">
            {filteredCards.length} Cards in current filter
          </span>
        </div>

        {filteredCards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card: VaultEntry) => {
              const isExpanded = expandedCardId === card.id;
              return (
                <div
                  key={card.id}
                  className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-4 group shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider font-semibold">
                          {card.moduleTitle}
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60 capitalize">
                          {card.entryType}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(card.latex, card.id)}
                        className="flex items-center gap-1 text-[11px] font-mono text-white/40 hover:text-white transition-colors cursor-pointer"
                        title="Copy LaTeX"
                      >
                        {copiedId === card.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>LaTeX</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h4 className="text-base font-bold text-white font-heading">{card.title}</h4>
                    {card.subtitle && (
                      <div className="text-xs font-mono text-cyan-300/80">{card.subtitle}</div>
                    )}
                    <p className="text-xs text-white/70 font-sans leading-relaxed">{card.description}</p>
                  </div>

                  {/* LaTeX Equation Block with Horizontal Scroll Protection */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 overflow-x-auto text-center">
                    <div className="py-1 text-amber-300 text-sm sm:text-base">
                      <BlockMath math={card.latex} />
                    </div>
                  </div>

                  {/* Badges: SI Unit & Dimensional Formula */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {card.siUnit && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70 border border-white/5">
                        SI: <strong className="text-white/90">{card.siUnit}</strong>
                      </span>
                    )}
                    {card.dimensionalFormula && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        Dim: <strong className="text-amber-200">{card.dimensionalFormula}</strong>
                      </span>
                    )}
                  </div>

                  {/* Variables Breakdown */}
                  {card.variables && card.variables.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-white/5 font-sans text-xs">
                      <div className="text-[10px] font-mono text-white/40 uppercase">Symbols & Variables:</div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-white/60 text-[11px]">
                        {card.variables.map((v, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1">
                            <strong className="text-white/80 font-mono">
                              <InlineMath math={v.symbol} />
                            </strong>
                            : {v.meaning}
                            {v.unit && <span className="text-amber-400/80 font-mono">({v.unit})</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Conditions & Expandable Details */}
                  <div className="space-y-2 pt-2 border-t border-white/5 font-sans text-xs">
                    {card.validityConditions && (
                      <div className="text-[11px] text-white/60 bg-[#040611] p-2.5 rounded-lg border border-white/5">
                        <strong className="text-amber-400/80">Condition: </strong>
                        {card.validityConditions}
                      </div>
                    )}

                    {card.restrictions && (
                      <div className="text-[11px] text-white/60 bg-[#040611] p-2.5 rounded-lg border border-white/5">
                        <strong className="text-rose-400/80">Restriction: </strong>
                        {card.restrictions}
                      </div>
                    )}

                    {/* Expandable Section for Exam Insight & Nuance */}
                    {card.examInsight && (
                      <div className="space-y-2">
                        <button
                          onClick={() => toggleExpand(card.id)}
                          className="flex items-center justify-between w-full text-[11px] font-semibold text-amber-400/90 hover:text-amber-300 cursor-pointer pt-1"
                        >
                          <span>IISER IAT Insight & Exam Nuance</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15 text-[11px] text-amber-200/90 leading-relaxed animate-in fade-in duration-200">
                            {card.examInsight}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#080C1F] border border-white/10 text-center text-white/40 text-sm space-y-2">
            <div>No formula cards match your current search and filters.</div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedModule('all');
                setSelectedType('all');
              }}
              className="text-xs text-amber-400 underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
