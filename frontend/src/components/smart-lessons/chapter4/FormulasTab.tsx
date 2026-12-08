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
  FRICTION_COMPARISON_TABLE,
  COMMON_FORCES_TABLE,
  CIRCULAR_DYNAMICS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry
} from './formulaVaultData';
import { InteractiveForcesVisualizer } from './InteractiveForcesVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);

  // Quick preset search chips for high-frequency queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'F_net = m a', query: 'F_net = m' },
    { label: 'dp/dt (Differential)', query: 'dp/dt' },
    { label: '|fs| ≤ μs N (Self-Adjusting)', query: 'self-adjusting' },
    { label: 'fs,max = μs N', query: 'limiting friction' },
    { label: 'fk = μk N', query: 'kinetic friction' },
    { label: 'Incline a = g(sinθ - μ cosθ)', query: 'rough incline' },
    { label: 'Angle of Repose (tanθ = μs)', query: 'angle of repose' },
    { label: 'v_max = √(μs r g)', query: 'flat circular road' },
    { label: 'Banked v0 = √(rg tanθ)', query: 'banked road design' },
    { label: 'Atwood Machine (a & T)', query: 'atwood machine' },
    { label: "Lami's Theorem", query: 'lami' },
    { label: 'Apparent Weight N = m(g ± a)', query: 'apparent weight' },
    { label: 'Vertical Circle 6mg', query: '6mg' },
    { label: 'Rocket Propulsion', query: 'rocket' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 04: Laws of Motion Formula Vault',
      '## Master Newtonian Dynamics Reference for IISER IAT 2026',
      '',
      "### 1. Newton's Laws of Motion:",
      "- First Law: F_net = 0 <=> v = constant <=> a = 0 (Inertial frames only)",
      "- Second Law (General): F_net = dp/dt = d(mv)/dt",
      "- Second Law (Constant Mass): F_net = m*a (Fx = m*ax, Fy = m*ay, Fz = m*az)",
      '- Third Law: F_AB = -F_BA (Equal and opposite, acts on DIFFERENT bodies)',
      '- Internal Forces Sum: sum(F_int) = 0; F_net,ext = M_total * a_cm',
      '',
      '### 2. Impulse & Momentum Conservation:',
      '- Linear Momentum: p = m*v',
      '- Impulse: J = integral(F dt) = delta_p = m*(v2 - v1) = Area under F-t curve',
      '- Average Force: F_avg = delta_p / delta_t',
      '- Momentum Conservation: F_net,ext = 0 => P_total = constant',
      '- Two-Body Recoil: v1 = -(m2/m1)*v2; Energy ratio: K1/K2 = m2/m1',
      '',
      '### 3. Equilibrium of a Particle:',
      "- Translational Equilibrium: sum(F) = 0 <=> sum(Fx) = 0, sum(Fy) = 0, sum(Fz) = 0",
      "- Lami's Theorem: F1 / sin(alpha) = F2 / sin(beta) = F3 / sin(gamma)",
      '- Symmetrical Suspension: 2T sin(theta) = mg => T = mg / (2 sin(theta))',
      '',
      '### 4. Common Forces & Friction:',
      '- Weight: W = m*g; Normal Reaction: N = mg (flat), N = mg cos(theta) (incline)',
      '- Apparent Weight in Elevator: N = m(g + a) [upward accel], N = m(g - a) [downward accel]',
      '- Springs: F_s = -k*x; Series: 1/k_eq = 1/k1 + 1/k2; Parallel: k_eq = k1 + k2; Cut: k*L = const',
      '- Static Friction (Self-adjusting): |f_s| <= f_s,max = mu_s * N',
      '- Kinetic Friction: f_k = mu_k * N (mu_k <= mu_s)',
      '- Angle of Repose & Friction: tan(theta_r) = mu_s = tan(lambda)',
      '- Total Contact Reaction: R = sqrt(N^2 + f^2) <= N * sqrt(1 + mu_s^2)',
      '- Rough Incline Down: a_down = g*(sin(theta) - mu_k * cos(theta))',
      '- Rough Incline Up: a_up = -g*(sin(theta) + mu_k * cos(theta)) [t_up < t_down]',
      '- Time Ratio: t_rough / t_smooth = eta => mu_k = tan(theta) * (1 - 1/eta^2)',
      '- Connected Blocks: a = F/(m1 + m2); Interface N = [m2/(m1+m2)]*F',
      '- Atwood Machine: a = [(m2 - m1)/(m1 + m2)]*g; T = [2*m1*m2/(m1 + m2)]*g; Pulley hook = 2T',
      '',
      '### 5. Circular Motion Dynamics:',
      '- Centripetal Acceleration: a_c = v^2 / r = omega^2 * r',
      '- Centripetal Force: F_c = m*v^2 / r (Resultant inward force, not a separate force)',
      '- Flat Circular Road Max Speed: v_max = sqrt(mu_s * r * g)',
      '- Frictionless Banked Road: tan(theta) = v0^2 / (r*g) => v0 = sqrt(r * g * tan(theta))',
      '- Rough Banked Road Max Speed: v_max = sqrt(r*g * [(mu_s + tan(theta))/(1 - mu_s*tan(theta))])',
      '- Conical Pendulum: T = mg / cos(theta); Period = 2*pi * sqrt((L*cos(theta))/g)',
      '- Vertical Circle Apex: v_top,min = sqrt(g*r); Tension T_top = m*v^2/r - mg >= 0',
      '- Vertical Circle Bottom: v_bottom,min = sqrt(5*g*r); Tension T_bottom = mg + m*v^2/r',
      '- Universal Tension Invariant: T_bottom - T_top = 6*m*g'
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
        (selectedModule === 'mod3' && card.moduleId === 3) ||
        (selectedModule === 'mod4' && card.moduleId === 4) ||
        (selectedModule === 'mod5' && card.moduleId === 5) ||
        (selectedModule === 'mod6' && card.moduleId === 6) ||
        (selectedModule === 'mod7' && card.moduleId === 7);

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
  }, [searchTerm, selectedModule, selectedType]);

  const toggleExpand = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const isModuleActive = (modId: number) => {
    return selectedModule === 'all' || selectedModule === `mod${modId}`;
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 pb-16 font-sans">
      {/* ── Top Header Banner (Exact Chapter 01 Design Pattern) ──────────── */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2 relative overflow-hidden shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Sigma className="w-4 h-4 text-amber-400" />
            <span>Chapter 04 Master Formula Reference</span>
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
          Chapter 04: Laws of Motion — Formula Vault
        </h1>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-4xl">
          Master classical Newtonian dynamics, free-body diagrams, momentum conservation, contact forces, friction
          transitions, and circular dynamics. Verified against NCERT Physics Class 11 and official IISER IAT 2026 specifications.
        </p>

        {/* Quick Statistics Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono text-white/50 border-t border-white/5">
          <span className="text-amber-400/90 font-semibold">7 Syllabus Modules</span>
          <span>•</span>
          <span>66 Master Formula Cards</span>
          <span>•</span>
          <span>Interactive FBD & Friction Lab</span>
          <span>•</span>
          <span>Friction Comparison Matrix</span>
          <span>•</span>
          <span>10 High-Yield IISER Exam Traps</span>
          <span>•</span>
          <span>10 Verified Benchmark Scenarios</span>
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
              placeholder="Search formulas by name, condition, or LaTeX (e.g. F = ma, dp/dt, static friction, atwood, banked road, 6mg)..."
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

        {/* Seven Syllabus Modules Navigation Pills (Contained horizontal scroll) */}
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
            All Modules (66)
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

      {/* ── Interactive Newtonian Dynamics Studio ─────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <span>Interactive Newtonian Dynamics Lab</span>
          </h2>
          <span className="text-xs font-mono text-amber-400/80">Physical Geometry & FBD Engine</span>
        </div>
        <InteractiveForcesVisualizer />
      </div>

      {/* ── MODULE 06 & 07: REFERENCE COMPARISON TABLES ────────────────────── */}
      {(isModuleActive(6) || isModuleActive(7)) && (
        <div className="space-y-6">
          {/* Friction Comparison Table */}
          {isModuleActive(6) && (
            <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">
                      Friction Classification & Behavior Comparison Matrix
                    </h3>
                    <p className="text-xs text-white/60 font-sans">
                      Essential distinction: Static friction is self-adjusting (<InlineMath math="|f_s| \le \mu_s N" />); kinetic friction is constant (<InlineMath math="f_k = \mu_k N" />).
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  μ_k ≤ μ_s
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">Friction Type</th>
                      <th className="py-2.5 px-3">Magnitude Expression</th>
                      <th className="py-2.5 px-3">Direction Rule</th>
                      <th className="py-2.5 px-3">Dissipative Work</th>
                      <th className="py-2.5 px-3">Core IISER Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {FRICTION_COMPARISON_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.type}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-300 text-xs bg-amber-500/5">
                          {row.magnitude}
                        </td>
                        <td className="py-2.5 px-3 font-sans text-cyan-300 text-xs">{row.direction}</td>
                        <td className="py-2.5 px-3 text-white/70 text-xs">{row.dissipative}</td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[260px]">
                          {row.keyRule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Common Forces & FBD Matrix */}
          {isModuleActive(6) && (
            <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Layers className="w-4 h-4 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                    Common Forces in Mechanics Free-Body Diagram Matrix
                  </h3>
                  <p className="text-[11px] text-white/60 font-sans">
                    Standard forces encountered across classical mechanics with physical origin and drawing rules.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">Force</th>
                      <th className="py-2.5 px-3">Symbol</th>
                      <th className="py-2.5 px-3">Physical Nature</th>
                      <th className="py-2.5 px-3">Direction</th>
                      <th className="py-2.5 px-3">Magnitude Formula</th>
                      <th className="py-2.5 px-3">FBD Drawing Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {COMMON_FORCES_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.forceName}</td>
                        <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">{row.symbol}</td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px]">{row.physicalOrigin}</td>
                        <td className="py-2.5 px-3 text-white/80 text-[11px]">{row.direction}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-300 text-xs bg-amber-500/5">
                          {row.magnitudeFormula}
                        </td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[240px]">
                          {row.fbdRule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Circular Dynamics Force Balance Table */}
          {isModuleActive(7) && (
            <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">
                      Circular Dynamics Force Balance & Turning Comparison
                    </h3>
                    <p className="text-xs text-white/60 font-sans">
                      Breakdown of physical forces supplying centripetal acceleration across flat, banked, and vertical orbits.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">System</th>
                      <th className="py-2.5 px-3">Radial Centripetal Provider</th>
                      <th className="py-2.5 px-3">Vertical Balance</th>
                      <th className="py-2.5 px-3">Critical Formula</th>
                      <th className="py-2.5 px-3">Exam Nuance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {CIRCULAR_DYNAMICS_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.system}</td>
                        <td className="py-2.5 px-3 font-mono text-cyan-300 text-xs">{row.centripetalProvider}</td>
                        <td className="py-2.5 px-3 font-mono text-white/80 text-xs">{row.verticalBalance}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-300 text-xs bg-amber-500/5">
                          {row.criticalFormula}
                        </td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[240px]">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── HIGH-YIELD IISER EXAM INSIGHTS & TRAP MATRIX ──────────────────── */}
      <div className="rounded-2xl bg-[#080C1F] border border-amber-500/20 p-5 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-base font-bold text-white font-heading">
              10 High-Yield IISER Exam Traps & Conceptual Insights
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Critical distinctions between Newton’s laws, self-adjusting friction, third-law misconceptions, and Atwood dynamics.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {EXAM_INSIGHTS.map((item) => (
            <div key={item.id} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white text-xs font-heading">
                  #{item.id}: {item.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 shrink-0">
                  {item.examFrequency}
                </span>
              </div>

              <div className="text-[10px] font-mono text-white/40">{item.concept}</div>

              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-[10.5px] text-rose-300/90 leading-tight">
                <strong>Common Trap: </strong>
                {item.trap}
              </div>

              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10.5px] text-emerald-300 leading-tight">
                <strong>Correct Approach: </strong>
                {item.correctApproach}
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
                Scientifically Verified Benchmark Scenarios (Tests A – J)
              </h3>
              <p className="text-xs text-white/60 font-sans">
                10 formal test cases demonstrating exact numerical agreement and physical validity across all mechanics regimes.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
            10 / 10 Verified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {VERIFIED_TEST_CASES.map((tc) => (
            <div key={tc.id} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-amber-400">{tc.id.toUpperCase()}</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Passed
                  </span>
                </div>
                <div className="font-semibold text-white font-heading text-[11px]">{tc.name}</div>
                <div className="text-[10px] text-white/50 font-mono">Input: {tc.input}</div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <div className="text-[10px] text-white/60 space-y-0.5">
                  {tc.steps.map((st, i) => (
                    <div key={i} className="font-mono text-[9.5px] text-white/50">
                      • {st}
                    </div>
                  ))}
                </div>
                <div className="p-1.5 rounded bg-emerald-500/10 font-mono text-emerald-300 font-bold text-center text-[10.5px]">
                  {tc.expectedResult}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ALL MASTER FORMULA CARDS GRID (Exact Chapter 01 Design Pattern) ─ */}
      <div className="space-y-4">
        <div className="border-b border-white/10 pb-2 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Master Formula & Rule Cards</span>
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
                  <div className="flex flex-wrap items-center gap-2 pt-1 font-sans">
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
          <div className="p-8 rounded-2xl bg-[#080C1F] border border-white/10 text-center text-white/40 text-sm space-y-2 font-sans">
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
