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
  CircleDot
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  WAVE_TYPES_TABLE,
  WAVE_QUANTITIES_TABLE,
  PROGRESSIVE_WAVE_TABLE,
  WAVE_SPEED_TABLE,
  SUPERPOSITION_TABLE,
  REFLECTION_TABLE,
  BEATS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  WaveTypeTableItem,
  WaveQuantitiesTableItem,
  ProgressiveWaveTableItem,
  WaveSpeedTableItem,
  SuperpositionTableItem,
  ReflectionTableItem,
  BeatsTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveWavesVisualizer } from './InteractiveWavesVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    'types' | 'quantities' | 'progressive' | 'speed' | 'superposition' | 'reflection' | 'beats'
  >('progressive');

  // 27 Quick preset search chips for high-frequency Waves queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'v = fλ = ω/k', query: 'fundamental' },
    { label: 'y = A sin(kx - ωt)', query: 'right-moving' },
    { label: 'y = A sin(kx + ωt)', query: 'left-moving' },
    { label: 'u_p = -v_w(∂y/∂x)', query: 'slope' },
    { label: 'u_p,max = Aω', query: 'max particle speed' },
    { label: 'a_p = -ω²y', query: 'particle acceleration' },
    { label: 'v = √(F_T/μ)', query: 'string speed' },
    { label: 'v = √(γp/ρ)', query: 'sound speed' },
    { label: 'v = √(γRT/M)', query: 'sound temperature' },
    { label: 'v ∝ √T', query: 'temperature dependence' },
    { label: 'A_R = √(A1² + A2² + 2A1A2 cos δ)', query: 'resultant amplitude' },
    { label: 'Constructive δ = 2nπ', query: 'constructive' },
    { label: 'Destructive δ = (2n+1)π', query: 'destructive' },
    { label: 'Equal cancellation A_R = 0', query: 'complete cancellation' },
    { label: 'I_R = 4I_0 cos²(δ/2)', query: 'interference intensity' },
    { label: 'Standing 2A sin(kx) cos(ωt)', query: 'standing wave' },
    { label: 'Nodes at n(λ/2)', query: 'nodes' },
    { label: 'Antinodes at (2n+1)(λ/4)', query: 'antinodes' },
    { label: 'Fixed end Δφ = π', query: 'fixed end' },
    { label: 'Free end Δφ = 0', query: 'free end' },
    { label: 'Hanging rope 2√(L/g)', query: 'hanging rope' },
    { label: 'Beat freq f_b = |f1 - f2|', query: 'beat frequency' },
    { label: 'Beat period T_b = 1/f_b', query: 'beat period' },
    { label: 'Carrier pitch (f1 + f2)/2', query: 'carrier' },
    { label: 'Wax loading f ↓', query: 'wax' },
    { label: 'Prong filing f ↑', query: 'filing' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 14: Waves Formula Vault',
      '## Master Reference for IISER IAT 2026',
      '',
      '### 1. Transverse & Longitudinal Waves:',
      '- Time Period & Frequency: f = 1/T = N / Delta t,  T = 1/f',
      '- Angular Frequency: omega = 2 pi f = 2 pi / T',
      '- Wavelength (Spatial Periodicity): y(x + lambda, t) = y(x, t)',
      '- Angular Wave Number: k = 2 pi / lambda',
      '- Transverse Condition: u_p _|_ v_w (Can be polarized; requires shear modulus G > 0)',
      '- Longitudinal Condition: u_p || v_w (Cannot be polarized; propagates in solids, liquids, gases via bulk modulus B)',
      '',
      '### 2. Displacement Relation in a Progressive Wave:',
      '- Right-Moving Wave: y(x,t) = A sin(kx - omega t + phi)',
      '- Left-Moving Wave: y(x,t) = A sin(kx + omega t + phi)',
      '- Phase Velocity: v_w = omega / k = f lambda',
      '- Instantaneous Phase: psi = kx - omega t + phi',
      '- Spatial Phase Difference: Delta psi = k Delta x = (2 pi / lambda) Delta x',
      '- Temporal Phase Difference: |Delta psi| = omega Delta t = (2 pi / T) Delta t',
      '- Path Difference Relation: delta = (2 pi / lambda) Delta r',
      '- Particle Velocity: u_p = dy/dt = -A omega cos(kx - omega t + phi)',
      '- Maximum Particle Speed: u_p,max = A omega',
      '- Particle Acceleration: a_p = d^2y/dt^2 = -omega^2 y',
      '- Velocity-Slope Identity: u_p = -v_w (dy/dx) [Right],  u_p = +v_w (dy/dx) [Left]',
      '- 1D Wave Equation: d^2y/dt^2 = v_w^2 (d^2y/dx^2)',
      '',
      '### 3. Speed of a Travelling Wave:',
      '- Fundamental Relation: v_w = f lambda = lambda / T = omega / k',
      '- String Linear Density: mu = m_string / L = rho A_cross = rho pi r^2',
      '- Stretched String Speed: v_w = sqrt(F_T / mu)',
      '- Tension Relation: F_T = mu v_w^2  (v_w proportional to sqrt(F_T),  v_w proportional to 1/sqrt(mu))',
      '- Heavy Vertical Rope: v_w(y) = sqrt(gy),  t_total = 2 sqrt(L/g)',
      '- Sound Speed in Fluid: v_w = sqrt(B_s / rho)',
      '- Laplace Sound Speed in Ideal Gas: v_w = sqrt(gamma_g p / rho) = sqrt(gamma_g R T / M_mol)',
      '- Temperature Dependence: v_w proportional to sqrt(T) (in Kelvin!),  v2/v1 = sqrt(T2/T1)',
      '- Sound Speed in Thin Rod: v_w ~ sqrt(Y / rho)',
      '- Media Interface: f_1 = f_2 = f_source,  lambda2 / lambda1 = v2 / v1',
      '- Average String Power: P_avg = 1/2 mu A^2 omega^2 v_w',
      '',
      '### 4. Principle of Superposition of Waves:',
      '- Superposition: y_net = y1 + y2',
      '- Resultant Amplitude: A_R = sqrt(A1^2 + A2^2 + 2 A1 A2 cos delta)',
      '- Equal Amplitude (A1 = A2 = A): A_R = 2A |cos(delta/2)|',
      '- Constructive Interference: delta = 2n pi,  Delta r = n lambda  ->  A_max = A1 + A2',
      '- Destructive Interference: delta = (2n+1) pi,  Delta r = (n + 1/2) lambda  ->  A_min = |A1 - A2|',
      '- Complete Cancellation: A_R = 0  iff  A1 = A2 and delta = (2n+1) pi',
      '- Resultant Intensity: I_R = I1 + I2 + 2 sqrt(I1 I2) cos delta  ->  I_max = 4 I_0,  I_min = 0 (if I1 = I2)',
      '- Ideal Standing Wave: y_R = 2A sin(kx) cos(omega t)',
      '- Standing Amplitude Envelope: A_local(x) = 2A |sin(kx)|',
      '- Node Positions: x_n = n (lambda / 2)  [Separation = lambda/2]',
      '- Antinode Positions: x_a = (2n+1)(lambda / 4)  [Separation = lambda/2]',
      '- Node-to-Antinode Separation: lambda / 4',
      '',
      '### 5. Reflection of Waves:',
      '- Fixed-End Reflection: Rigid boundary (y = 0) -> Inverted pulse (Delta phi = pi rad). Node at boundary.',
      '- Free-End Reflection: Zero slope (dy/dx = 0) -> Upright pulse (Delta phi = 0 rad). Antinode at boundary.',
      '- Reflection Invariants: f_r = f_i,  v_r = v_i,  lambda_r = lambda_i  (Speed magnitude & frequency unchanged).',
      '- Acoustic Boundaries: Closed pipe end = displacement node / pressure antinode. Open pipe end = displacement antinode / pressure node.',
      '- Interface Amplitudes: A_r = [(v2 - v1)/(v1 + v2)] A_i,  A_t = [2v2/(v1 + v2)] A_i',
      '',
      '### 6. Beats:',
      '- Beat Frequency: f_b = |f1 - f2|  (Number of loudness maxima per second)',
      '- Beat Period: T_b = 1 / f_b = 1 / |f1 - f2|',
      '- Carrier Frequency: f_c = (f1 + f2) / 2  (Rapid musical pitch heard)',
      '- Resultant Wave (Equal A): y_R(t) = 2A cos[pi(f1 - f2)t] sin[pi(f1 + f2)t]',
      '- Beat Amplitude Envelope: A_beat(t) = 2A |cos[pi(f1 - f2)t]|',
      '- Unequal Amplitudes: A_max = A1 + A2,  A_min = |A1 - A2|  (No complete silence if A1 != A2)',
      '- Wax Loading Rule: Adding wax increases inertia -> natural frequency strictly DECREASES (f v).',
      '- Prong Filing Rule: Filing removes mass -> natural frequency strictly INCREASES (f ^).'
    ].join('\n');

    navigator.clipboard.writeText(lines);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter cards by module, classification, and multi-field search
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((card) => {
      const matchesModule =
        selectedModule === 'all' ||
        card.moduleId === parseInt(selectedModule.replace('module-', ''), 10);

      const matchesType = selectedType === 'all' || card.type === selectedType;

      if (!searchTerm.trim()) {
        return matchesModule && matchesType;
      }

      const q = searchTerm.toLowerCase().trim();
      const matchesText =
        card.name.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q) ||
        card.latex.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q) ||
        card.examInsight.toLowerCase().includes(q) ||
        card.variables.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.unit.toLowerCase().includes(q)
        );

      return matchesModule && matchesType && matchesText;
    });
  }, [searchTerm, selectedModule, selectedType]);

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading">
      {/* ── 1. CHAPTER HEADER CARD ────────────────────────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
              <Sigma className="w-3.5 h-3.5" />
              Formula Vault • Chapter 14
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              6 Syllabus Modules • 85+ Verified Equations
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                isVisualizerOpen
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <Waves className="w-3.5 h-3.5" />
              <span>{isVisualizerOpen ? 'Hide Interactive Lab' : 'Launch Interactive Lab'}</span>
            </button>

            <button
              onClick={handleCopyCheatSheet}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copy entire Chapter 14 formula summary as formatted markdown"
            >
              {copiedCheatSheet ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied Vault!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export Cheat Sheet</span>
                  <span className="sm:hidden">Export</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight font-heading">
            Chapter 14: Waves — Formula Reference
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-3xl">
            Essential equations for transverse and longitudinal waves, progressive wave motion (<InlineMath math="y = A\sin(kx - \omega t + \phi)" />), wave speed on stretched strings (<InlineMath math="v = \sqrt{F_T/\mu}" />), Laplace sound speed in gases (<InlineMath math="v = \sqrt{\gamma p / \rho}" />), superposition and interference (<InlineMath math="A_R = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\delta}" />), boundary reflection, standing waves, and acoustic beats (<InlineMath math="f_b = |f_1 - f_2|" />).
          </p>
        </div>
      </div>

      {/* ── 2. INTERACTIVE SIMULATION LAB DRAWER ───────────────────────────── */}
      {isVisualizerOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
          <InteractiveWavesVisualizer />
        </div>
      )}

      {/* ── 3. SEARCH & FILTER CONTROLS ────────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        {/* Search input */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search formulas (e.g., 'v = f lambda', 'sound speed in gas', 'slope velocity', 'fixed end', 'beats')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#040611] border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-500 font-sans transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/40 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 27 Quick Search Chips */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/40">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>High-Yield Fast Filters:</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const isActive = searchTerm === chip.query;
              return (
                <button
                  key={chip.label}
                  onClick={() => setSearchTerm(chip.query)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-amber-500 text-black font-bold shadow-sm'
                      : 'bg-[#040611] text-white/60 hover:text-white hover:bg-white/5 border border-white/10'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Module Filter Pills */}
        <div className="space-y-1.5 pt-1 border-t border-white/5">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3 h-3 text-amber-400" />
              <span>Syllabus Modules:</span>
            </span>
            <span className="text-amber-400 font-bold">
              Showing {filteredCards.length} of {FORMULA_VAULT_CARDS.length} Equations
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading ${
                selectedModule === 'all'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
              }`}
            >
              All Modules ({FORMULA_VAULT_CARDS.length})
            </button>
            {SYLLABUS_MODULES.map((mod) => {
              const isSelected = selectedModule === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                      : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
                  }`}
                >
                  <span>{mod.number}.</span>
                  <span>{mod.shortTitle}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-black/20 text-black' : 'bg-white/5 text-white/40'}`}>
                    {mod.cardCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Classification Type Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          <span className="text-[11px] font-mono text-white/40 shrink-0 mr-1 hidden sm:inline">Type:</span>
          {[
            { id: 'all', label: 'All Types' },
            { id: 'core', label: 'Core Laws' },
            { id: 'equation', label: 'Equations' },
            { id: 'theorem', label: 'Theorems' },
            { id: 'rule', label: 'Rules & Bounds' }
          ].map((t) => {
            const isActive = selectedType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-white/20 text-white font-bold border border-white/30'
                    : 'bg-[#040611] text-white/50 hover:text-white border border-white/5'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 4. SPECIALIZED SCIENTIFIC REFERENCE TABLES ─────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Specialized Quick-Reference Tables
            </h3>
          </div>

          {/* Table Tab Selector */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {[
              { id: 'progressive', label: '1. Progressive Equations' },
              { id: 'speed', label: '2. Wave Speed Systems' },
              { id: 'superposition', label: '3. Superposition & Standing' },
              { id: 'reflection', label: '4. Boundary Reflection' },
              { id: 'beats', label: '5. Beats Dynamics' },
              { id: 'types', label: '6. Wave Types Taxonomy' },
              { id: 'quantities', label: '7. Fundamental Quantities' }
            ].map((tab) => {
              const isActive = activeTableTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTableTab(tab.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-black font-bold'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table 1: Progressive Wave Equations */}
        {activeTableTab === 'progressive' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Parameter / Form</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Right-Moving (+x)</th>
                  <th className="py-2.5 px-3">Left-Moving (-x)</th>
                  <th className="py-2.5 px-3">Physical Meaning</th>
                  <th className="py-2.5 px-3">Sign / Boundary Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {PROGRESSIVE_WAVE_TABLE.map((row) => (
                  <tr key={row.parameterOrForm} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.parameterOrForm}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.rightMovingExpression} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.leftMovingExpression} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.physicalInterpretation}</td>
                    <td className="py-2.5 px-3 text-amber-200/90">{row.boundaryOrSignRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 2: Wave Speed Systems */}
        {activeTableTab === 'speed' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Medium / System</th>
                  <th className="py-2.5 px-3">Speed Formula</th>
                  <th className="py-2.5 px-3">Elastic Modulus</th>
                  <th className="py-2.5 px-3">Inertial Density</th>
                  <th className="py-2.5 px-3">Scaling Law</th>
                  <th className="py-2.5 px-3">Key Assumptions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {WAVE_SPEED_TABLE.map((row) => (
                  <tr key={row.mediumOrSystem} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.mediumOrSystem}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold"><InlineMath math={row.governingSpeedFormula} /></td>
                    <td className="py-2.5 px-3 font-mono text-amber-300">{row.elasticModulusFactor}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300">{row.inertialDensityFactor}</td>
                    <td className="py-2.5 px-3 text-white/80">{row.temperatureOrTensionDependence}</td>
                    <td className="py-2.5 px-3 text-amber-200/90 max-w-xs">{row.keyPhysicalAssumptions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 3: Superposition & Interference */}
        {activeTableTab === 'superposition' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Interference Regime</th>
                  <th className="py-2.5 px-3">Phase Condition (δ)</th>
                  <th className="py-2.5 px-3">Path Diff (Δr)</th>
                  <th className="py-2.5 px-3">Resultant Amplitude</th>
                  <th className="py-2.5 px-3">Resultant Intensity</th>
                  <th className="py-2.5 px-3">Manifestation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {SUPERPOSITION_TABLE.map((row) => (
                  <tr key={row.interferenceRegime} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.interferenceRegime}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.phaseDifferenceCondition} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.pathDifferenceCondition} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300 font-bold"><InlineMath math={row.resultantAmplitude} /></td>
                    <td className="py-2.5 px-3 font-mono text-rose-300"><InlineMath math={row.resultantIntensity} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.physicalManifestation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 4: Boundary Reflection */}
        {activeTableTab === 'reflection' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Boundary Type</th>
                  <th className="py-2.5 px-3">Phase Shift (Δφ)</th>
                  <th className="py-2.5 px-3">Boundary Constraint</th>
                  <th className="py-2.5 px-3">Reflected Wave Form</th>
                  <th className="py-2.5 px-3">Standing Wave Node/Antinode</th>
                  <th className="py-2.5 px-3">Acoustic Pipe Term</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {REFLECTION_TABLE.map((row) => (
                  <tr key={row.boundaryType} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.boundaryType}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-300 font-bold"><InlineMath math={row.displacementPhaseChange} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.boundaryConstraint}</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 text-[11px]"><InlineMath math={row.reflectedWaveExpression} /></td>
                    <td className="py-2.5 px-3 text-amber-300 font-bold">{row.resultingInterference}</td>
                    <td className="py-2.5 px-3 text-white/80">{row.soundAnalogy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 5: Beats Dynamics */}
        {activeTableTab === 'beats' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Parameter / Action</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Formula</th>
                  <th className="py-2.5 px-3">Physical Meaning</th>
                  <th className="py-2.5 px-3">IISER Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {BEATS_TABLE.map((row) => (
                  <tr key={row.parameterOrMetric} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.parameterOrMetric}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold"><InlineMath math={row.mathematicalFormula} /></td>
                    <td className="py-2.5 px-3 text-white/80">{row.physicalMeaning}</td>
                    <td className="py-2.5 px-3 text-rose-300/90 max-w-xs">{row.iiserExamPitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 6: Wave Types Taxonomy */}
        {activeTableTab === 'types' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Wave Type</th>
                  <th className="py-2.5 px-3">Particle Vibration</th>
                  <th className="py-2.5 px-3">Structure</th>
                  <th className="py-2.5 px-3">Polarization</th>
                  <th className="py-2.5 px-3">Examples</th>
                  <th className="py-2.5 px-3">Key Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {WAVE_TYPES_TABLE.map((row) => (
                  <tr key={row.waveType} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.waveType}</td>
                    <td className="py-2.5 px-3 text-cyan-300">{row.particleMotion}</td>
                    <td className="py-2.5 px-3 text-white/70">{row.structuralFeatures}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300">{row.polarizationCapability}</td>
                    <td className="py-2.5 px-3 text-emerald-300/90">{row.typicalExamples}</td>
                    <td className="py-2.5 px-3 text-rose-300/90 max-w-xs">{row.keyExamTrap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table 7: Fundamental Quantities */}
        {activeTableTab === 'quantities' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-mono">
                  <th className="py-2.5 px-3">Quantity</th>
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">Defining Formula</th>
                  <th className="py-2.5 px-3">SI Unit</th>
                  <th className="py-2.5 px-3">Dimensions</th>
                  <th className="py-2.5 px-3">Physical Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-white/80">
                {WAVE_QUANTITIES_TABLE.map((row) => (
                  <tr key={row.quantity} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">{row.quantity}</td>
                    <td className="py-2.5 px-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300"><InlineMath math={row.definingFormula} /></td>
                    <td className="py-2.5 px-3 font-mono text-emerald-300"><InlineMath math={row.siUnit} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/60"><InlineMath math={row.dimensions} /></td>
                    <td className="py-2.5 px-3 text-white/70">{row.physicalSignificance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── 5. MASTER FORMULA CARDS GRID ───────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Comprehensive Formula Cards ({filteredCards.length})
            </h3>
          </div>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-amber-400 hover:text-amber-300 font-mono cursor-pointer"
            >
              Clear Search Filter
            </button>
          )}
        </div>

        {filteredCards.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <HelpCircle className="w-8 h-8 text-white/30 mx-auto" />
            <h4 className="text-sm font-bold text-white">No matching formulas found</h4>
            <p className="text-xs text-white/60 max-w-sm mx-auto font-sans">
              Try searching for &quot;fundamental&quot;, &quot;string speed&quot;, &quot;sound speed in gas&quot;, &quot;fixed end&quot;, &quot;beats&quot;, or click one of the quick chips above.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedModule('all');
                setSelectedType('all');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold font-mono hover:bg-amber-400 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card: VaultEntry) => {
              const isExpanded = expandedCardId === card.id;
              const isCopied = copiedId === card.id;

              return (
                <div
                  key={card.id}
                  className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Top tags row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold uppercase">
                          Mod {card.moduleId} • {card.category}
                        </span>
                        {card.isHighYield && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold">
                            High-Yield
                          </span>
                        )}
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/5 uppercase">
                          {card.type}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(card.latex, card.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                        title="Copy LaTeX formula"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Formula Name */}
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                      {card.name}
                    </h4>

                    {/* LaTeX Formula Block */}
                    <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 text-center overflow-x-auto no-scrollbar">
                      <BlockMath math={card.latex} />
                    </div>

                    {/* Description */}
                    <p className="text-xs text-white/70 leading-relaxed font-sans">
                      {card.description}
                    </p>

                    {/* Expandable Deep Details */}
                    {isExpanded && (
                      <div className="space-y-3 pt-3 border-t border-white/10 animate-in fade-in duration-200">
                        {/* Variables list */}
                        {card.variables.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[11px] font-mono font-bold text-white/50 uppercase block">
                              Variable Definitions:
                            </span>
                            <div className="grid grid-cols-1 gap-1 text-xs">
                              {card.variables.map((v, idx) => (
                                <div key={idx} className="flex items-baseline justify-between gap-2 py-0.5 border-b border-white/5 font-sans">
                                  <span className="font-mono text-amber-300 shrink-0 font-bold">
                                    <InlineMath math={v.symbol} />
                                  </span>
                                  <span className="text-white/70 text-right flex-1 truncate">{v.meaning}</span>
                                  <span className="font-mono text-white/40 text-[11px] shrink-0">
                                    [<InlineMath math={v.unit} />]
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Validity conditions */}
                        {card.validity.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">
                              Validity Conditions & Assumptions:
                            </span>
                            <ul className="list-disc list-inside space-y-0.5 text-xs text-white/70 font-sans">
                              {card.validity.map((cond, idx) => (
                                <li key={idx}>{cond}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Sign Convention */}
                        {card.signConvention && (
                          <div className="p-2.5 rounded-lg bg-white/5 text-xs text-white/80 font-sans">
                            <strong className="text-cyan-300 font-mono block text-[11px] mb-0.5">Sign Convention:</strong>
                            {card.signConvention}
                          </div>
                        )}

                        {/* When to use */}
                        <div className="p-2.5 rounded-lg bg-white/5 text-xs text-white/80 font-sans">
                          <strong className="text-amber-300 font-mono block text-[11px] mb-0.5">When to Use:</strong>
                          {card.whenToUse}
                        </div>

                        {/* IISER IAT Insight */}
                        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 font-sans">
                          <strong className="text-amber-400 font-bold block text-[11px] mb-1 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                            IISER IAT Insight & Pitfall:
                          </strong>
                          {card.examInsight}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                    <button
                      onClick={() => setExpandedCardId(isExpanded ? null : card.id)}
                      className="text-amber-400 hover:text-amber-300 font-mono text-[11px] flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Less details' : 'View full analysis'}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {card.dimensions && (
                      <span className="text-[10px] font-mono text-white/40">
                        Dim: <InlineMath math={card.dimensions} />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 6. 30 CRITICAL IISER IAT EXAM TRAPS & WARNINGS ─────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              30 High-Yield IISER IAT Conceptual Pitfalls & Traps
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Frequently tested misconceptions in Waves that trip up students every year in IISER IAT and JEE Advanced.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
          {EXAM_INSIGHTS.map((trap) => (
            <div
              key={trap.id}
              className="p-4 rounded-xl bg-[#040611] border border-white/10 hover:border-amber-500/30 transition-all space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white font-heading">{trap.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                  {trap.highYieldTag}
                </span>
              </div>

              <div className="text-xs space-y-1 font-sans">
                <p className="text-rose-300/90">
                  <strong className="text-rose-400 font-mono">Common Trap: </strong>
                  {trap.trap}
                </p>
                <p className="text-emerald-300/90">
                  <strong className="text-emerald-400 font-mono">Correct Concept: </strong>
                  {trap.correctConcept}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 font-mono text-xs text-amber-300 text-center">
                <InlineMath math={trap.formula} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 7. 26 SCIENTIFIC NUMERICAL VALIDATION TESTS ────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              26 Scientific Benchmark Numerical Validation Tests (Tests A–Z)
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Rigorous test-suite validating all equations against standard OpenStax, Halliday-Resnick, NCERT, and IISER IAT benchmarks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
          {VERIFIED_TEST_CASES.map((tc: TestCase) => (
            <div
              key={tc.id}
              className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-amber-400 font-bold">{tc.id.toUpperCase()}</span>
                  <span className="text-white/40">{tc.category}</span>
                </div>
                <h5 className="text-xs font-bold text-white font-heading">{tc.name}</h5>

                {/* Input specifications */}
                <div className="p-2 rounded bg-white/5 space-y-0.5 text-[11px] font-mono text-white/70">
                  {Object.entries(tc.inputs).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-1 truncate">
                      <span className="text-white/40">{k}:</span>
                      <span className="text-white font-semibold">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="font-mono text-xs text-cyan-300 py-1 text-center">
                  <InlineMath math={tc.expectedFormula} />
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-1">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-white/50">Expected:</span>
                  <span className="text-emerald-400 font-bold">{tc.expectedResult}</span>
                </div>
                <p className="text-[10px] text-white/50 font-sans leading-tight">
                  {tc.scientificCheck}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
