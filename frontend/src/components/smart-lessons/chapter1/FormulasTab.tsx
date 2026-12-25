import { useState, useMemo } from 'react';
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
  XCircle,
  ExternalLink
} from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SI_BASE_QUANTITIES,
  SI_DERIVED_UNITS,
  SI_PREFIXES,
  UNIT_CONVERSIONS,
  SI_WRITING_RULES,
  SIGFIG_RULES,
  ROUNDING_RULES_NCERT,
  ARITHMETIC_PRECISION_RULES,
  DIMENSIONS_DATA,
  DIMENSIONAL_EQUIVALENCES,
  SYLLABUS_MODULES,
  VaultEntry,
  DimensionItem
} from './formulaVaultData';
import { ConceptData } from './chapter1Data';

interface FormulasTabProps {
  concept?: ConceptData;
  onSelectConcept?: (index: number) => void;
}

export function FormulasTab({ concept, onSelectConcept }: FormulasTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [dimensionCategory, setDimensionCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);

  // Quick preset keyword filters for fast search
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'MLT⁻²', query: 'MLT-2' },
    { label: 'Planck (h)', query: 'planck' },
    { label: 'Gravitational (G)', query: 'gravitational' },
    { label: 'Viscosity (η)', query: 'viscosity' },
    { label: 'Sig Fig Rounding', query: 'rounding' },
    { label: 'Permittivity (ε₀)', query: 'permittivity' },
    { label: 'Simple Pendulum', query: 'pendulum' },
    { label: 'Torque vs Work', query: 'torque' },
    { label: 'van der Waals', query: 'van der waals' },
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      '# IISER SmartPrep — Chapter 01: Units and Measurements Formula Vault',
      '## Master Formula & Dimension Index for IISER IAT 2026',
      '',
      '### 1. SI Base & Derived Relations:',
      '- Fundamental Equation: Q = n * u (n1*u1 = n2*u2)',
      '- Speed conversion: 1 km/h = 5/18 m/s',
      '- Force conversion: 1 N = 10^5 dyn',
      '- Energy conversion: 1 J = 10^7 erg',
      '- Density conversion: 1 g/cm^3 = 10^3 kg/m^3',
      '- Electronvolt: 1 eV = 1.602176634 × 10^-19 J',
      '',
      '### 2. Significant Figures & Rounding:',
      '- Mult/Div: Limited by minimum number of significant figures.',
      '- Add/Sub: Limited by minimum number of decimal places.',
      '- Round-half-to-even: Exact tie 5 rounds to the nearest even digit (2.345 -> 2.34; 2.355 -> 2.36).',
      '',
      '### 3. High-Yield Dimensional Equivalences:',
      ...DIMENSIONAL_EQUIVALENCES.map(d => `- ${d.dimension}: ${d.quantities.join(', ')}`),
      '',
      '### 4. Dimensional Homogeneity & Analysis:',
      '- Homogeneity: [A + B = C] requires [A] = [B] = [C].',
      '- Simple Pendulum: T ∝ √(l/g), k = 2π undetermined by dimensions.',
      '- Spring-Mass: T ∝ √(m/k), k = 2π undetermined by dimensions.',
      '- Limitations: Cannot determine dimensionless constants, sum of terms, or transcendental forms.'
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
      const inVariables = card.variables?.some((v) => v.meaning.toLowerCase().includes(q) || v.symbol.toLowerCase().includes(q)) || false;

      return (
        matchesModule &&
        matchesType &&
        (inTitle || inSubtitle || inLatex || inPlainText || inDesc || inUnit || inDim || inSearchTerms || inAliases || inVariables)
      );
    });
  }, [selectedModule, selectedType, searchTerm]);

  // Filter dimensional reference items
  const filteredDimensions = useMemo(() => {
    return DIMENSIONS_DATA.filter((item) => {
      const matchesCat = dimensionCategory === 'All' || item.category === dimensionCategory;
      if (!searchTerm.trim()) return matchesCat;

      const q = searchTerm.toLowerCase().trim();
      const inQuantity = item.quantity.toLowerCase().includes(q);
      const inSymbol = item.symbol.toLowerCase().includes(q);
      const inUnit = item.siUnit.toLowerCase().includes(q);
      const inDim = item.dimension.toLowerCase().includes(q) || item.dimensionPlain.toLowerCase().includes(q);
      const inAliases = item.aliases.some((a) => a.toLowerCase().includes(q));
      const inNote = item.note?.toLowerCase().includes(q) || false;

      return matchesCat && (inQuantity || inSymbol || inUnit || inDim || inAliases || inNote);
    });
  }, [dimensionCategory, searchTerm]);

  // Filter 24 SI prefixes
  const filteredPrefixes = useMemo(() => {
    if (!searchTerm.trim()) return SI_PREFIXES;
    const q = searchTerm.toLowerCase().trim();
    return SI_PREFIXES.filter(
      (p) =>
        p.prefix.toLowerCase().includes(q) ||
        p.symbol.toLowerCase() === q ||
        p.powerFormatted.toLowerCase().includes(q) ||
        p.example.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  // Filter Unit Conversions
  const filteredConversions = useMemo(() => {
    if (!searchTerm.trim()) return UNIT_CONVERSIONS;
    const q = searchTerm.toLowerCase().trim();
    return UNIT_CONVERSIONS.filter(
      (c) =>
        c.from.toLowerCase().includes(q) ||
        c.to.toLowerCase().includes(q) ||
        c.relation.toLowerCase().includes(q) ||
        c.derivationOrNote.toLowerCase().includes(q)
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
      (selectedModule === 'mod3' && modId === 3) ||
      (selectedModule === 'mod4' && modId === 4) ||
      (selectedModule === 'mod5' && modId === 5) ||
      (selectedModule === 'mod6' && modId === 6) ||
      (selectedModule === 'mod7' && modId === 7)
    );
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading">
      {/* ── Top Header Banner (Exact Chapter 11 Gold/Amber Vault Style) ────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Sigma className="w-4 h-4" />
            <span>Formula Vault</span>
            <span className="text-white/30">•</span>
            <span className="text-white/60">Chapter 01 Physics</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCheatSheet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30 transition-all shrink-0 cursor-pointer font-heading"
              title="Copy verified summary cheat sheet"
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
          Chapter 01: Units and Measurements — Formula Reference
        </h1>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-4xl">
          Quickly reference SI units, significant-figure rules, dimensional formulae and dimensional analysis methods for IISER IAT Physics. Verified against BIPM SI Brochure v4.01 and Class 11 NCERT standards.
        </p>

        {/* Quick Statistics Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono text-white/50 border-t border-white/5">
          <span className="text-amber-400/90 font-semibold">7 Syllabus Modules</span>
          <span>•</span>
          <span>7 SI Base Constants</span>
          <span>•</span>
          <span>24 SI Prefixes</span>
          <span>•</span>
          <span>60+ Quantities Dimensional Catalog</span>
          <span>•</span>
          <span>NCERT Round-Half-to-Even Rules</span>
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
              placeholder="Search formulas, quantities, dimensions, symbols (e.g. velocity, MLT-2, newton, sigma, pendulum)..."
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
              { id: 'rule', label: 'Rules' },
              { id: 'method', label: 'Methods' },
              { id: 'demonstration', label: 'Demos' }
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

        {/* Five Syllabus Modules Navigation Pills (Contained horizontal scroll, no clipping) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 border-t border-white/5 -mx-1 px-1">
          <span className="text-[10px] font-mono uppercase font-bold text-white/30 shrink-0 mr-1 hidden sm:inline">
            Modules:
          </span>
          {SYLLABUS_MODULES.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setSelectedModule(mod.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading ${
                selectedModule === mod.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md'
                  : 'bg-[#040611] text-white/70 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {mod.shortTitle}
            </button>
          ))}
        </div>

        {/* Quick Keyword Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 -mx-1 px-1">
          <span className="text-[10px] font-mono uppercase font-bold text-white/30 shrink-0 mr-1">
            Quick:
          </span>
          {QUICK_SEARCH_CHIPS.map((chip, idx) => {
            const isActive = searchTerm.toLowerCase() === chip.query.toLowerCase() && (chip.query !== '' || searchTerm === '');
            return (
              <button
                key={idx}
                onClick={() => {
                  setSearchTerm(chip.query);
                  if (chip.query) setSelectedModule('all');
                }}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.08] border border-white/5'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Active Module Heading & Result Counter ────────────────────────── */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-white/60 px-1 font-mono">
        <span className="text-amber-400 font-semibold font-heading">
          {searchTerm
            ? `Search results for "${searchTerm}"`
            : selectedModule === 'all'
            ? 'Complete Formula Vault (All 5 Modules)'
            : SYLLABUS_MODULES.find((m) => m.id === selectedModule)?.title}
        </span>
        <span>
          Showing {filteredCards.length} Cards • {filteredDimensions.length} Dimensions
        </span>
      </div>

      {/* ── MODULE 01: INTERNATIONAL SYSTEM OF UNITS (Interactive Vault) ──── */}
      {isModuleActive(1) && (
        <div className="space-y-6">
          <div className="border-b border-amber-500/20 pb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">01</span>
              <span>International System of Units (SI)</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              SI base quantities defined through fixed fundamental constants, derived units, 24 official prefixes, and writing conventions.
            </p>
          </div>

          {/* Section 6.1: Seven SI Base Quantities Table */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden shadow-lg">
            <div className="p-4 bg-[#0B1028] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  Table 1.1 — The Seven Fundamental SI Base Quantities
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  Anchor of the 2019 SI redefinition: all 7 units are defined by fixing exact numerical values of defining constants.
                </p>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 shrink-0">
                BIPM SI Brochure 9th Ed.
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10 bg-[#040611] text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">Physical Quantity</th>
                    <th className="py-2.5 px-3">Dimension</th>
                    <th className="py-2.5 px-3">SI Base Unit</th>
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3">Defining Invariant Constant</th>
                    <th className="py-2.5 px-3">Key Concept / Precision Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {SI_BASE_QUANTITIES.map((b, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-white">{b.quantity}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-300">[{b.dimension}]</td>
                      <td className="py-2.5 px-3 text-cyan-300">{b.unit}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-white">{b.symbol}</td>
                      <td className="py-2.5 px-3 font-mono text-emerald-400 text-[11px]">{b.definingConstant}</td>
                      <td className="py-2.5 px-3 text-white/60 text-[11px] leading-relaxed">{b.definitionSummary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-[#040611] border-t border-white/5 text-[11px] text-white/50 font-sans">
              <strong className="text-amber-400">Essential Insight: </strong>
              The kilogram is the ONLY SI base unit with an SI prefix (kilo) built directly into its name. Gram is NOT the SI base unit of mass.
            </div>
          </div>

          {/* Section 6.2: Common SI Derived Units */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden shadow-lg">
            <div className="p-4 bg-[#0B1028] border-b border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  Table 1.2 — Common SI Derived Units Expressed in SI Base Units
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  Coherent expressions linking named derived units to fundamental SI base units.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[360px] overflow-y-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[550px]">
                <thead className="sticky top-0 bg-[#040611] border-b border-white/10 z-10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2 px-3">Physical Quantity</th>
                    <th className="py-2 px-3">Unit Name</th>
                    <th className="py-2 px-3">Symbol</th>
                    <th className="py-2 px-3">In SI Base Units</th>
                    <th className="py-2 px-3">Dimensional Formula</th>
                    <th className="py-2 px-3">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {SI_DERIVED_UNITS.map((d, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2 px-3 font-semibold text-white">{d.quantity}</td>
                      <td className="py-2 px-3 text-cyan-300">{d.unitName}</td>
                      <td className="py-2 px-3 font-mono font-bold text-white">{d.symbol}</td>
                      <td className="py-2 px-3 font-mono text-emerald-400 text-[11px]">{d.baseUnitEquivalent}</td>
                      <td className="py-2 px-3 font-mono font-bold text-amber-300 text-[11px]">[{d.dimensionalFormula}]</td>
                      <td className="py-2 px-3 text-white/50 text-[11px]">{d.note || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 6.3: The 24 Official SI Prefixes (Searchable) */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden shadow-lg">
            <div className="p-4 bg-[#0B1028] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  Table 1.3 — All 24 Official SI Prefixes (10³⁰ to 10⁻³⁰)
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  Includes the latest CGPM additions: quetta (Q, 10³⁰), ronna (R, 10²⁷), ronto (r, 10⁻²⁷), and quecto (q, 10⁻³⁰).
                </p>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 shrink-0">
                {filteredPrefixes.length} Prefixes Shown
              </span>
            </div>

            <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[550px]">
                <thead className="sticky top-0 bg-[#040611] border-b border-white/10 z-10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2 px-3">Power</th>
                    <th className="py-2 px-3">Prefix</th>
                    <th className="py-2 px-3">Symbol</th>
                    <th className="py-2 px-3">Multiplier (Decimal Factor)</th>
                    <th className="py-2 px-3">Standard Example & Precision Nuance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {filteredPrefixes.map((p, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-white/[0.02] transition-colors ${
                        p.power >= 0 ? 'bg-amber-500/[0.015]' : 'bg-cyan-500/[0.015]'
                      }`}
                    >
                      <td className="py-2 px-3 font-mono font-bold text-amber-300">{p.powerFormatted}</td>
                      <td className="py-2 px-3 font-semibold text-white capitalize">{p.prefix}</td>
                      <td className="py-2 px-3 font-mono font-bold text-cyan-300 text-sm">{p.symbol}</td>
                      <td className="py-2 px-3 font-mono text-white/60 text-[11px] truncate max-w-[180px]">{p.factor}</td>
                      <td className="py-2 px-3 text-white/70 text-[11px]">{p.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-[#040611] border-t border-white/5 text-[11px] text-white/50 font-sans flex flex-col sm:flex-row justify-between gap-1">
              <span>
                <strong className="text-amber-400">Capitalization Rule: </strong>
                Prefixes for 10⁶ and above use uppercase (M, G, T, P, E, Z, Y, R, Q). Prefixes for 10³ and below use lowercase (k, h, da, d, c, m, µ, n, p, f, a, z, y, r, q).
              </span>
              <span className="text-cyan-300 font-mono text-[10.5px]">Binary prefixes: Ki=1024, Mi=1048576 (IEC)</span>
            </div>
          </div>

          {/* Section 6.5: Key Unit Conversions Table */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden shadow-lg">
            <div className="p-4 bg-[#0B1028] border-b border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  Table 1.4 — Fundamental Unit Conversions & Conversion Factors
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  Derived from dimensional equivalence ratios n₁u₁ = n₂u₂.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[550px]">
                <thead>
                  <tr className="border-b border-white/10 bg-[#040611] text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">From</th>
                    <th className="py-2.5 px-3">To (SI)</th>
                    <th className="py-2.5 px-3">Exact Mathematical Relation</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Exam Derivation & Pitfall</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {filteredConversions.map((c, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-white">{c.from}</td>
                      <td className="py-2.5 px-3 text-cyan-300 font-mono">{c.to}</td>
                      <td className="py-2.5 px-3 font-mono text-amber-300 font-bold">{c.relation}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          {c.isExact ? 'Exact' : 'Empirical'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-white/60 text-[11px]">{c.derivationOrNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 6.7: SI Unit Writing Rules & Conventions */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-4 sm:p-5 space-y-4">
            <div className="border-b border-white/10 pb-2">
              <h4 className="text-sm font-bold text-white font-heading">
                SI Unit Writing Rules & Notation Conventions (BIPM & NCERT)
              </h4>
              <p className="text-[11px] text-white/60 font-sans">
                Official typographical standards tested heavily in IISER IAT conceptual and statement-based questions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {SI_WRITING_RULES.map((rule) => (
                <div key={rule.id} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <h5 className="text-xs font-bold text-white font-heading">{rule.ruleTitle}</h5>
                  </div>
                  <p className="text-[11px] text-white/70 leading-relaxed font-sans">{rule.requirement}</p>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1">
                    <div className="p-2 rounded bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 flex items-start gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[9px] uppercase font-bold text-emerald-400/80">Correct</div>
                        <div className="break-all">{rule.correct}</div>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-rose-950/20 border border-rose-500/20 text-rose-300 flex items-start gap-1">
                      <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[9px] uppercase font-bold text-rose-400/80">Incorrect</div>
                        <div className="break-all">{rule.incorrect}</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-white/50 italic font-sans">{rule.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODULE 02: SIGNIFICANT FIGURES (Rules & Demonstrations) ──────── */}
      {isModuleActive(2) && (
        <div className="space-y-6">
          <div className="border-b border-amber-500/20 pb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">02</span>
              <span>Significant Figures & Reporting Precision</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Governing rules for counting significant figures, arithmetic calculation limits, and NCERT round-half-to-even.
            </p>
          </div>

          {/* Counting Rule Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SIGFIG_RULES.map((rule) => (
              <div
                key={rule.id}
                className="p-4 rounded-2xl bg-[#080C1F] border border-white/10 hover:border-amber-500/30 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-amber-400 uppercase font-semibold">
                    Counting Rule
                  </span>
                  <h4 className="text-sm font-bold text-white font-heading">{rule.name}</h4>
                  <p className="text-xs text-white/70 font-sans leading-relaxed">{rule.statement}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-[11px] font-mono text-white/50 uppercase">Examples:</div>
                  <div className="space-y-1.5">
                    {rule.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-2 rounded-lg bg-[#040611] border border-white/5 flex items-center justify-between text-xs"
                      >
                        <span className="font-mono text-amber-300 font-bold">{ex.value}</span>
                        <span className="text-[11px] font-mono text-cyan-300">{ex.count} sig fig{ex.count > 1 ? 's' : ''}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 rounded bg-amber-500/5 border border-amber-500/10 text-[11px] text-amber-300/80 font-sans">
                    <strong>IAT Nuance: </strong>
                    {rule.iatTrap}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* NCERT Round-Half-to-Even Demonstration */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h4 className="text-base font-bold text-white font-heading flex items-center gap-2">
                  <span>NCERT Standard Rounding Protocol (Round-Half-to-Even)</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    School & IAT Standard
                  </span>
                </h4>
                <p className="text-xs text-white/60 font-sans">
                  Unbiased rounding prevents systematic upward drift in scientific calculations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#040611] border border-white/5 space-y-2">
                <div className="text-xs font-mono font-bold text-cyan-300 uppercase">
                  Case 1 & 2: Clear Directional Cases (&lt; 5 or &gt; 5)
                </div>
                <div className="space-y-2 text-xs font-sans text-white/70">
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                    <strong className="text-white">Discarded &lt; 5: </strong>
                    Leave preceding digit unchanged.
                    <div className="font-mono text-amber-300 text-xs mt-1">2.342 → 2.34 (discarded 2 &lt; 5)</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                    <strong className="text-white">Discarded &gt; 5: </strong>
                    Increase preceding digit by 1.
                    <div className="font-mono text-amber-300 text-xs mt-1">2.347 → 2.35 (discarded 7 &gt; 5)</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5">
                    <strong className="text-white">5 followed by non-zero: </strong>
                    Always round up (strictly &gt; 5).
                    <div className="font-mono text-amber-300 text-xs mt-1">2.34501 → 2.35 (since 501 &gt; 500)</div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#040611] border border-amber-500/20 space-y-2">
                <div className="text-xs font-mono font-bold text-amber-400 uppercase">
                  Case 3: Exact Tie (Discarded is 5 or 5 followed ONLY by zeros)
                </div>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  Apply round-half-to-even: If the preceding digit is even, leave it unchanged. If it is odd, increase it by 1 to make it even.
                </p>
                <div className="space-y-2 text-xs font-mono pt-1">
                  <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 flex items-center justify-between">
                    <span>2.345 (preceding 4 is EVEN)</span>
                    <span className="font-bold">→ 2.34</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/20 text-amber-300 flex items-center justify-between">
                    <span>2.355 (preceding 5 is ODD)</span>
                    <span className="font-bold">→ 2.36</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-white/70 flex items-center justify-between">
                    <span>2.346 (not a tie: 6 &gt; 5)</span>
                    <span className="font-bold text-white">→ 2.35</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arithmetic Precision Demonstration: Mult/Div vs Add/Sub */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 uppercase font-semibold">
                  Multiplication & Division
                </span>
                <span className="text-[10px] font-mono text-white/40">Sig Figs Rule</span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                {ARITHMETIC_PRECISION_RULES.multiplicationDivision.title}
              </h4>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                {ARITHMETIC_PRECISION_RULES.multiplicationDivision.statement}
              </p>
              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 font-mono text-xs text-amber-300">
                {ARITHMETIC_PRECISION_RULES.multiplicationDivision.workedDemo}
              </div>
              <div className="text-[11px] text-white/50 font-sans">
                <strong>Guard Digits: </strong>
                {ARITHMETIC_PRECISION_RULES.multiplicationDivision.guardDigits}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold">
                  Addition & Subtraction
                </span>
                <span className="text-[10px] font-mono text-white/40">Decimal Place Rule</span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                {ARITHMETIC_PRECISION_RULES.additionSubtraction.title}
              </h4>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                {ARITHMETIC_PRECISION_RULES.additionSubtraction.statement}
              </p>
              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 font-mono text-xs text-cyan-300">
                {ARITHMETIC_PRECISION_RULES.additionSubtraction.workedDemo}
              </div>
              <div className="text-[11px] text-amber-400/80 font-sans">
                <strong>Critical Nuance: </strong>
                {ARITHMETIC_PRECISION_RULES.additionSubtraction.keyContrast}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODULE 03: DIMENSIONS OF PHYSICAL QUANTITIES (Searchable Catalog) */}
      {isModuleActive(3) && (
        <div className="space-y-6">
          <div className="border-b border-amber-500/20 pb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">03</span>
              <span>Dimensions of Physical Quantities</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Comprehensive dimensional reference across mechanics, elasticity, thermodynamics, electromagnetism, universal constants, and dimensionless ratios.
            </p>
          </div>

          {/* Master Searchable Dimensional Reference Table */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden shadow-lg space-y-0">
            <div className="p-4 bg-[#0B1028] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  Searchable Master Dimensional Reference
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  Instantly lookup SI unit, governing relation, and dimensional exponents [M L T I Θ N J].
                </p>
              </div>

              {/* Sub-category selector */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0 pb-1 sm:pb-0">
                {[
                  'All',
                  'Mechanics',
                  'Elasticity & Fluids',
                  'Thermal',
                  'Electromagnetism',
                  'Universal Constants',
                  'Dimensionless'
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setDimensionCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer font-heading ${
                      dimensionCategory === cat
                        ? 'bg-amber-500 text-black font-bold shadow'
                        : 'bg-[#040611] text-white/60 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
              <table className="w-full text-left text-xs font-sans border-collapse min-w-[700px]">
                <thead className="sticky top-0 bg-[#040611] border-b border-white/10 z-10">
                  <tr className="text-white/40 uppercase font-mono text-[10.5px]">
                    <th className="py-2.5 px-3">Physical Quantity</th>
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3">Governing Relation</th>
                    <th className="py-2.5 px-3">SI Unit</th>
                    <th className="py-2.5 px-3">Dimensional Formula</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Exam Nuance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {filteredDimensions.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-white">{item.quantity}</td>
                      <td className="py-2.5 px-3 font-mono text-cyan-300">{item.symbol}</td>
                      <td className="py-2.5 px-3 font-mono text-white/70">
                        <InlineMath math={item.governingRelation} />
                      </td>
                      <td className="py-2.5 px-3 text-white/90 font-mono text-[11px]">{item.siUnit}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-amber-300 text-[12.5px]">
                        <InlineMath math={item.dimension} />
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-white/60 border border-white/10 whitespace-nowrap">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-white/50 text-[11px] max-w-[200px] leading-tight">
                        {item.note || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-[#040611] border-t border-white/5 text-[11px] text-white/50 font-sans flex items-center justify-between">
              <span>Showing {filteredDimensions.length} physical quantities in selected view</span>
              <span className="text-amber-400/80 font-mono">Use search bar above to filter by name, unit, or dimension</span>
            </div>
          </div>

          {/* Section 8.9: High-Yield Dimensional Equivalences (IAT Trap Matrix) */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4 shadow-lg">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <div>
                <h4 className="text-sm font-bold text-white font-heading">
                  High-Yield Dimensional Equivalences (Same Dimensions, Different Physical Meaning)
                </h4>
                <p className="text-[11px] text-white/60 font-sans">
                  The most frequently tested category in IISER IAT and NEST.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {DIMENSIONAL_EQUIVALENCES.map((eq, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-amber-300 text-sm">
                      <InlineMath math={eq.latexDimension} />
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">
                      Shared Dimension
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white font-sans">
                    {eq.quantities.join(', ')}
                  </div>
                  <p className="text-[11px] text-white/60 font-sans leading-relaxed pt-1 border-t border-white/5">
                    <strong className="text-amber-400/90">Exam Insight: </strong>
                    {eq.examTrapNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODULE 04: DIMENSIONAL FORMULAE AND EQUATIONS ────────────────── */}
      {isModuleActive(4) && (
        <div className="space-y-6">
          <div className="border-b border-amber-500/20 pb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">04</span>
              <span>Dimensional Formulae and Equations</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Principle of homogeneity, algebraic operations, verified equations, and valid-vs-invalid demonstrations.
            </p>
          </div>

          {/* Section 9.4: Verified Equation Examples Matrix */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-4">
            <h4 className="text-sm font-bold text-white font-heading">
              Step-by-Step Dimensional Consistency Verification of Common Physical Equations
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: 'Velocity', eq: 'v = \\frac{s}{t}', lhs: '[v] = L T^{-1}', rhs: '\\left[\\frac{s}{t}\\right] = \\frac{L}{T} = L T^{-1}', valid: true },
                { name: 'Acceleration', eq: 'a = \\frac{\\Delta v}{\\Delta t}', lhs: '[a] = L T^{-2}', rhs: '\\frac{L T^{-1}}{T} = L T^{-2}', valid: true },
                { name: 'Force', eq: 'F = m a', lhs: '[F] = M L T^{-2}', rhs: '[m][a] = M \\cdot L T^{-2} = M L T^{-2}', valid: true },
                { name: 'Pressure', eq: 'p = \\frac{F}{A}', lhs: '[p] = M L^{-1} T^{-2}', rhs: '\\frac{M L T^{-2}}{L^2} = M L^{-1} T^{-2}', valid: true },
                { name: 'Work', eq: 'W = F s \\cos\\theta', lhs: '[W] = M L^2 T^{-2}', rhs: '[F][s][\\cos\\theta] = (M L T^{-2})(L)(1) = M L^2 T^{-2}', valid: true },
                { name: 'Power', eq: 'P = \\frac{W}{t}', lhs: '[P] = M L^2 T^{-3}', rhs: '\\frac{M L^2 T^{-2}}{T} = M L^2 T^{-3}', valid: true }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white font-heading">{item.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      Consistent
                    </span>
                  </div>
                  <div className="p-2 rounded bg-black/40 border border-white/5 text-center text-amber-300 font-mono">
                    <InlineMath math={item.eq} />
                  </div>
                  <div className="text-[11px] text-white/60 space-y-0.5 font-mono">
                    <div>LHS: <InlineMath math={item.lhs} /></div>
                    <div>RHS: <InlineMath math={item.rhs} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 9.5 & 9.6: Invalid vs Valid-But-False Demonstrations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Invalid Equation */}
            <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-rose-400 uppercase font-semibold">
                  Section 9.5 Demo
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px] font-mono">
                  Dimensionally Inconsistent
                </span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                Dimensionally Invalid Equation: v = u + at²
              </h4>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center text-rose-300 font-mono text-sm">
                <InlineMath math="v = u + a t^2" />
              </div>
              <div className="space-y-1.5 text-xs text-white/70 font-sans">
                <p>Testing dimensional homogeneity across each term:</p>
                <div className="p-2.5 rounded bg-[#040611] font-mono text-[11px] space-y-1 text-white/80">
                  <div>[v] = <span className="text-amber-300">L T⁻¹</span></div>
                  <div>[u] = <span className="text-amber-300">L T⁻¹</span></div>
                  <div>[at²] = (L T⁻²)(T²) = <span className="text-rose-400 font-bold">L</span></div>
                </div>
                <p className="text-[11px] text-rose-300/80 leading-relaxed pt-1">
                  <strong>Conclusion: </strong>
                  Since [L T⁻¹] ≠ [L], terms with incompatible dimensions are being added. This equation violates the Principle of Homogeneity and cannot represent any physical reality.
                </p>
              </div>
            </div>

            {/* Valid but Physically False */}
            <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 uppercase font-semibold">
                  Section 9.6 Demo
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-mono">
                  Valid but False
                </span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                Dimensionally Consistent but Incorrect: s = ut + at²
              </h4>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center text-amber-300 font-mono text-sm">
                <InlineMath math="s = u t + a t^2" />
              </div>
              <div className="space-y-1.5 text-xs text-white/70 font-sans">
                <p>Testing dimensional homogeneity across each term:</p>
                <div className="p-2.5 rounded bg-[#040611] font-mono text-[11px] space-y-1 text-white/80">
                  <div>[s] = <span className="text-amber-300">L</span></div>
                  <div>[ut] = (L T⁻¹)(T) = <span className="text-amber-300">L</span></div>
                  <div>[at²] = (L T⁻²)(T²) = <span className="text-amber-300">L</span></div>
                </div>
                <p className="text-[11px] text-amber-300/80 leading-relaxed pt-1">
                  <strong>Critical Insight: </strong>
                  Every term has dimension [L], passing dimensional analysis completely. Yet the real physical equation is s = ut + ½at². This proves dimensional consistency is a <em>necessary</em> condition, but <em>never a sufficient</em> condition for physical validity.
                </p>
              </div>
            </div>
          </div>

          {/* Section 9.7: Seven Common Student Mistakes */}
          <div className="rounded-2xl bg-[#080C1F] border border-white/10 p-5 space-y-3">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h4 className="text-sm font-bold text-white font-heading">
                Seven High-Risk Dimensional Traps in IISER IAT
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-sans text-white/70">
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">1.</span>
                <span><strong>Ignoring constant dimensions: </strong>Assuming that physical constants (like G, h, k_B, ε₀, μ₀) are dimensionless numbers.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">2.</span>
                <span><strong>Unit vs Dimension confusion: </strong>Confusing unit m (metre) with dimension M (mass), or unit s (second) with variable s (displacement) or entropy S.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">3.</span>
                <span><strong>Treating all dimensionless quantities as identical: </strong>Plane angle (rad) and strain are both dimensionless, but plane angle has an SI unit and geometric interpretation.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">4.</span>
                <span><strong>Adding terms with incompatible dimensions: </strong>Attempting to calculate F + v or work + torque.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">5.</span>
                <span><strong>Assuming sufficiency: </strong>Assuming that because an option in a multiple-choice question is dimensionally consistent, it must be the correct formula.</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2">
                <span className="font-mono text-amber-400 font-bold">6.</span>
                <span><strong>Transcendental argument oversight: </strong>Forgetting that arguments of sin(kx), exp(-at), or ln(V₂/V₁) MUST be strictly dimensionless ([kx] = 1).</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 flex items-start gap-2 md:col-span-2">
                <span className="font-mono text-amber-400 font-bold">7.</span>
                <span><strong>Overlooking domain approximations: </strong>Dimensional analysis reveals T ∝ √(l/g), but conceals that this relation holds ONLY for small oscillation angles (θ ≪ 1 rad).</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODULE 05: DIMENSIONAL ANALYSIS AND APPLICATIONS ─────────────── */}
      {isModuleActive(5) && (
        <div className="space-y-6">
          <div className="border-b border-amber-500/20 pb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">05</span>
              <span>Dimensional Analysis and Applications</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Finding unknown dimensions, Rayleigh’s power-law method, simple pendulum and spring-mass derivations, and the 7 limitations.
            </p>
          </div>

          {/* Derivations Comparison: Pendulum vs Spring-Mass */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Simple Pendulum Derivation */}
            <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 uppercase font-semibold">
                  Rayleigh Derivation 1
                </span>
                <span className="text-[10px] font-mono text-white/40">Simple Pendulum</span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                Period of an Ideal Simple Pendulum
              </h4>
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-center text-amber-300 font-mono text-xs">
                <InlineMath math="T = k \\, l^a g^b m^c \implies T \propto \sqrt{\frac{l}{g}}" />
              </div>
              <div className="space-y-1.5 text-xs text-white/70 font-sans">
                <p>Dimensional equation:</p>
                <div className="p-2 rounded bg-[#040611] font-mono text-[11px] text-white/90">
                  <InlineMath math="M^0 L^0 T^1 = L^a (L T^{-2})^b M^c = M^c L^{a+b} T^{-2b}" />
                </div>
                <div className="text-[11px] font-mono text-white/80 space-y-0.5 pt-1">
                  <div>• Powers of M: c = 0 (Period is independent of bob mass!)</div>
                  <div>• Powers of T: -2b = 1 → b = -1/2</div>
                  <div>• Powers of L: a + b = 0 → a = 1/2</div>
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 font-sans">
                  <strong>Limitation: </strong>
                  The dimensionless factor k = 2π cannot be determined by dimensional analysis alone; it requires Newtonian mechanics under small-angle approximation (θ ≪ 1).
                </div>
              </div>
            </div>

            {/* Spring-Mass Oscillator Derivation */}
            <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold">
                  Rayleigh Derivation 2
                </span>
                <span className="text-[10px] font-mono text-white/40">Harmonic Oscillator</span>
              </div>
              <h4 className="text-sm font-bold text-white font-heading">
                Period of a Spring–Mass System
              </h4>
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-center text-cyan-300 font-mono text-xs">
                <InlineMath math="T = k \\, m^a k_s^b \implies T \propto \sqrt{\frac{m}{k_s}}" />
              </div>
              <div className="space-y-1.5 text-xs text-white/70 font-sans">
                <p>Dimensional equation (with [k_s] = MT⁻²):</p>
                <div className="p-2 rounded bg-[#040611] font-mono text-[11px] text-white/90">
                  <InlineMath math="M^0 L^0 T^1 = M^a (M T^{-2})^b = M^{a+b} T^{-2b}" />
                </div>
                <div className="text-[11px] font-mono text-white/80 space-y-0.5 pt-1">
                  <div>• Powers of T: -2b = 1 → b = -1/2</div>
                  <div>• Powers of M: a + b = 0 → a = 1/2</div>
                </div>
                <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-[11px] text-cyan-300 font-sans">
                  <strong>Exact Result: </strong>
                  SHM calculus gives T = 2π √(m/k_s). Quadrupling mass doubles the period; quadrupling spring stiffness halves the period.
                </div>
              </div>
            </div>
          </div>

          {/* Section 10.7: The Seven Fundamental Limitations of Dimensional Analysis */}
          <div className="rounded-2xl bg-[#080C1F] border border-amber-500/30 p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <div>
                <h4 className="text-base font-bold text-white font-heading">
                  The Seven Fundamental Limitations of Dimensional Analysis
                </h4>
                <p className="text-xs text-white/60 font-sans">
                  Direct syllabus requirement tested in IISER IAT conceptual analysis questions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-sans text-white/70">
              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">1. Undetermined Dimensionless Constants</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Cannot determine dimensionless numerical multipliers such as 1/2, π, 2π, or 4π/3 (e.g. T = 2π√(l/g) vs T = √(l/g)).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">2. Cannot Select Governing Variables</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Cannot independently deduce which physical variables matter. If a governing parameter is omitted from the start, the analysis produces an erroneous result.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">3. Cannot Derive Sums or Differences</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Fails for equations containing additive terms, such as s = ut + ½at² or v² = u² + 2as. Rayleigh’s method works strictly on monomial power products.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">4. Constraint Bottleneck (&gt; 3 Variables in Mechanics)</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  In mechanics with 3 base dimensions (M, L, T), if an unknown depends on 4 or more independent variables, the system has more unknowns than equations, leaving undetermined exponents.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">5. Transcendental Function Breakdown</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Cannot derive expressions containing trigonometric functions (sin ωt), exponential decays (e⁻ᵏᵗ), or logarithms (ln V₂/V₁).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300 font-heading">6. Necessity Without Sufficiency</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  A formula that passes dimensional tests is not guaranteed to be physically true (e.g., s = ut + at² is dimensionally consistent, but physically incorrect).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 md:col-span-2">
                <div className="font-bold text-amber-300 font-heading">7. Blind to Domain Approximations & Regimes</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Does not indicate whether an equation requires small-angle approximations (θ ≪ 1), laminar vs turbulent flow, or relativistic velocities (v ≈ c).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ALL MASTER FORMULA CARDS GRID (Follows Chapter 11 Card Structure) ── */}
      <div className="space-y-4">
        <div className="border-b border-white/10 pb-2 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Master Formula & Rule Cards</span>
          </h3>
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
                    <div className="py-1 text-amber-300">
                      <BlockMath math={card.latex} />
                    </div>
                  </div>

                  {/* Variables Breakdown (if available) */}
                  {card.variables && card.variables.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-white/5 font-sans text-xs">
                      <div className="text-[10px] font-mono text-white/40 uppercase">Symbols & Variables:</div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-white/60 text-[11px]">
                        {card.variables.map((v, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1">
                            <strong className="text-white/80 font-mono">{v.symbol}</strong>: {v.meaning}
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
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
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
              className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-bold text-xs cursor-pointer font-heading"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
