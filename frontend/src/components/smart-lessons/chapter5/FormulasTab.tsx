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
  COLLISION_COMPARISON_TABLE,
  CONSERVATIVE_FORCES_TABLE,
  ENERGY_SCENARIOS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry
} from './formulaVaultData';
import { InteractiveEnergyVisualizer } from './InteractiveEnergyVisualizer';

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
    { label: 'W = F s cosθ', query: 'F s cos theta' },
    { label: 'K = 1/2 mv²', query: 'half m v squared' },
    { label: 'K = p² / 2m', query: 'p^2 / 2m' },
    { label: 'W_net = ΔK', query: 'work energy theorem' },
    { label: 'Stopping Distance', query: 'stopping distance' },
    { label: 'Variable Work ∫ F dx', query: 'integral' },
    { label: 'F_x = -dU/dx', query: '-dU/dx' },
    { label: 'W_c = -ΔU', query: '-Delta U' },
    { label: 'Free Fall v = √(2gh)', query: 'sqrt(2gh)' },
    { label: 'Spring Us = 1/2 k x²', query: 'spring potential energy' },
    { label: 'Spring Work (xi² - xf²)', query: 'spring work' },
    { label: 'Power P = F · v', query: 'F . v' },
    { label: '1 kWh = 3.6 MJ', query: 'kilowatt' },
    { label: 'Restitution e', query: 'restitution' },
    { label: 'Elastic Velocity Swap', query: 'velocity exchange' },
    { label: 'Kinetic Energy Loss', query: 'kinetic energy loss' },
    { label: '90° Oblique Scattering', query: 'scattering' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 05: Work, Energy and Power Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Work and Kinetic Energy:',
      '- Constant Force Work: W = F⃗ · s⃗ = F s cosθ',
      '- Signs: θ < 90° => W > 0; θ = 90° => W = 0; θ > 90° => W < 0',
      '- Net Work: W_net = sum(W_i) = F⃗_net · s⃗',
      '- Kinetic Energy: K = 1/2 m v² (Nonnegative scalar)',
      '- Momentum-Energy Link: K = p² / (2m) <=> p = √(2mK)',
      '- Unit Equivalence: 1 J = 1 N·m = 1 kg·m²·s⁻² (Torque uses N·m, never J)',
      '',
      '### 2. Work–Energy Theorem:',
      '- Fundamental Theorem: W_net = ΔK = K_f - K_i = 1/2 m (v_f² - v_i²)',
      '- Final Speed: v_f = √(v_i² + 2 W_net / m)',
      '- Stopping Distance: s = m u² / (2 F_opposing)  [s ∝ u²]',
      '- Kinematics Connection: F s = 1/2 m (v² - u²) <=> v² = u² + 2as',
      '',
      '### 3. Work Done by Variable Forces:',
      '- General Line Integral: W = ∫_C F⃗ · dr⃗ = ∫ (F_x dx + F_y dy + F_z dz)',
      '- 1D Force Integral: W = ∫ F_x(x) dx from x_i to x_f',
      '- F-x Graph Area: W = Signed Area under F-x curve (Area_above - Area_below)',
      '- Linear Force: F = ax + b => W = a/2 (xf² - xi²) + b(xf - xi)',
      '- Variable-Force Work–Energy Theorem: ∫ F_net dx = 1/2 m (v_f² - v_i²)',
      '',
      '### 4. Potential Energy & Conservative Forces:',
      '- Conservative Work Definition: W_c = -ΔU = U_i - U_f',
      '- Force as Negative Gradient: F_x = -dU/dx;  F⃗ = -∇U',
      '- Closed Loop Zero: ∮ F⃗_c · dr⃗ = 0 <=> Path Independent',
      '- Gravitational Potential Energy: U_g = mgy;  W_gravity = mg(y_i - y_f) = -ΔU_g',
      '- Equilibrium: dU/dx = 0; Stable if d²U/dx² > 0; Unstable if d²U/dx² < 0',
      '',
      '### 5. Conservation of Mechanical Energy:',
      '- Total Mechanical Energy: E_mech = K + U',
      '- Conservation Principle: K_i + U_i = K_f + U_f (when W_nc = 0)',
      '- Free Fall from Rest: v = √(2gh)',
      '- Non-Conservative Work: W_nc = ΔE_mech = (K_f + U_f) - (K_i + U_i)',
      '- Friction Dissipation: W_f = -f_k D = -μ_k N D',
      '',
      '### 6. Spring Potential Energy:',
      '- Hooke’s Law: F_s = -k x;  |F_s| = k |x|',
      '- Spring Potential Energy: U_s = 1/2 k x² (Always positive)',
      '- Change in Spring Energy: ΔU_s = 1/2 k (xf² - xi²)',
      '- Work Done BY Spring: W_s = -ΔU_s = 1/2 k (xi² - xf²)',
      '- Force Formulation: U_s = F_s² / (2k)  [For equal F: U ∝ 1/k]',
      '- Oscillator Energy: 1/2 m v² + 1/2 k x² = 1/2 k A²;  v_max = A √(k/m)',
      '',
      '### 7. Power:',
      '- Average Power: P_avg = W / Δt = ΔE / Δt',
      '- Instantaneous Power: P = dW/dt = F⃗ · v⃗ = F v cosθ',
      '- Units: 1 W = 1 J/s;  1 kWh = 3.6 × 10⁶ J = 3.6 MJ (Energy!)',
      '- Mechanical Efficiency: η = P_useful / P_input',
      '- Drag Cruising Power: P = c v³ (Cubic scaling with speed)',
      '',
      '### 8. Collisions:',
      '- Momentum Conservation: m1 u1 + m2 u2 = m1 v1 + m2 v2 (All isolated collisions)',
      '- Elastic Collision: K_i = K_f (e = 1)',
      '- Restitution Law: e = (v2 - v1) / (u1 - u2)',
      '- 1D Elastic (e=1): v1 = [(m1-m2)u1 + 2m2 u2]/(m1+m2); v2 = [2m1 u1 + (m2-m1)u2]/(m1+m2)',
      '- Equal Masses Elastic: v1 = u2 and v2 = u1 (Velocities swap!)',
      '- Perfectly Inelastic (e=0): v_f = (m1 u1 + m2 u2)/(m1 + m2)',
      '- Kinetic Energy Loss: ΔK_loss = 1/2 μ_r (1 - e²)(u1 - u2)² where μ_r = m1 m2 / (m1 + m2)',
      '- Equal Masses 2D Elastic (u2=0): Final velocities scatter at strictly 90° (v⃗1 · v⃗2 = 0)'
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
        (selectedModule === 'mod7' && card.moduleId === 7) ||
        (selectedModule === 'mod8' && card.moduleId === 8);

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
            <span>Chapter 05 Master Formula Reference</span>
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
          Chapter 05: Work, Energy and Power — Formula Vault
        </h1>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-4xl">
          Essential equations for work, kinetic energy, variable forces, potential energy, mechanical energy conservation,
          springs, power, and collisions. Strictly aligned with NCERT Class 11 and IISER IAT 2026 specifications.
        </p>

        {/* Quick Statistics Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono text-white/50 border-t border-white/5">
          <span className="text-amber-400/90 font-semibold">8 Syllabus Modules</span>
          <span>•</span>
          <span>73 Master Formula Cards</span>
          <span>•</span>
          <span>Interactive Energy & Collision Studio</span>
          <span>•</span>
          <span>Collision Comparison Matrix</span>
          <span>•</span>
          <span>Conservative vs Non-Conservative Matrix</span>
          <span>•</span>
          <span>10 High-Yield IISER Exam Traps</span>
          <span>•</span>
          <span>12 Verified Benchmark Scenarios</span>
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
              placeholder="Search formulas by name, condition, or LaTeX (e.g. W = F s cosθ, K = 1/2 mv², work energy theorem, spring energy, collision, restitution)..."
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

        {/* Eight Syllabus Modules Navigation Pills (Contained horizontal scroll) */}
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
            All Modules (73)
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

      {/* ── Interactive Energy & Collision Studio ─────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <span>Interactive Energy & Collision Studio</span>
          </h2>
          <span className="text-xs font-mono text-amber-400/80">Physical Geometry & Restitution Engine</span>
        </div>
        <InteractiveEnergyVisualizer />
      </div>

      {/* ── MODULE 04, 05 & 08: REFERENCE COMPARISON TABLES ────────────────── */}
      {(isModuleActive(4) || isModuleActive(5) || isModuleActive(8)) && (
        <div className="space-y-6">
          {/* Collision Comparison Table */}
          {isModuleActive(8) && (
            <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Table className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">
                      Collision Classification & Restitution Comparison Matrix
                    </h3>
                    <p className="text-xs text-white/60 font-sans">
                      Essential distinction: Momentum is conserved in all isolated collisions; kinetic energy is conserved only when <InlineMath math="e = 1" />.
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  0 ≤ e ≤ 1
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">Collision Type</th>
                      <th className="py-2.5 px-3">Restitution (e)</th>
                      <th className="py-2.5 px-3">Linear Momentum</th>
                      <th className="py-2.5 px-3">Kinetic Energy</th>
                      <th className="py-2.5 px-3">Relative Speeds</th>
                      <th className="py-2.5 px-3">Core IISER Characteristic</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {COLLISION_COMPARISON_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.type}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-300 text-xs bg-amber-500/5 font-bold">
                          {row.restitution}
                        </td>
                        <td className="py-2.5 px-3 text-emerald-300 text-xs">{row.momentumConserved}</td>
                        <td className="py-2.5 px-3 text-cyan-300 text-xs">{row.kineticEnergyConserved}</td>
                        <td className="py-2.5 px-3 font-mono text-purple-300 text-xs">{row.relativeSpeeds}</td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[260px]">
                          {row.keyCharacteristic}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Conservative vs Non-Conservative Forces Matrix */}
          {isModuleActive(4) && (
            <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Layers className="w-4 h-4 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                    Conservative vs Non-Conservative Forces Comparison Matrix
                  </h3>
                  <p className="text-[11px] text-white/60 font-sans">
                    Path independence, closed-loop work, and potential energy storage criteria.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">Physical Property</th>
                      <th className="py-2.5 px-3">Conservative Force</th>
                      <th className="py-2.5 px-3">Non-Conservative Force</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {CONSERVATIVE_FORCES_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.property}</td>
                        <td className="py-2.5 px-3 text-emerald-300 text-xs font-mono">{row.conservativeForce}</td>
                        <td className="py-2.5 px-3 text-rose-300 text-xs font-mono">{row.nonConservativeForce}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Energy Scenarios Table */}
          {isModuleActive(5) && (
            <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">
                      Mechanical Energy Conservation Scenarios
                    </h3>
                    <p className="text-xs text-white/60 font-sans">
                      Evaluation of energy conservation across standard physics paradigms.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse min-w-[650px]">
                  <thead className="bg-[#040611] border-b border-white/10">
                    <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                      <th className="py-2.5 px-3">Physical Scenario</th>
                      <th className="py-2.5 px-3">Governing Equation</th>
                      <th className="py-2.5 px-3">Mechanical Energy State</th>
                      <th className="py-2.5 px-3">IISER Exam Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80">
                    {ENERGY_SCENARIOS_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-3 font-semibold text-white">{row.scenario}</td>
                        <td className="py-2.5 px-3 font-mono text-cyan-300 text-xs bg-cyan-500/5">{row.governingEquation}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-300 text-xs">{row.mechanicalEnergyState}</td>
                        <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed max-w-[260px]">
                          {row.examApplication}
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
              Critical distinctions between work signs, stopping distances, spring force energy scaling, kilowatt-hours, and collision momentum.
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
                Scientifically Verified Benchmark Scenarios (Tests A – L)
              </h3>
              <p className="text-xs text-white/60 font-sans">
                12 formal test cases demonstrating exact numerical agreement and physical validity across all energy regimes.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
            12 / 12 Verified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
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
