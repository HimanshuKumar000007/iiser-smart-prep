import { useState, useMemo } from 'react';
import {
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  Scale,
  Atom,
  Lightbulb,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ListOrdered,
  FileCheck,
  Check,
  BookOpen,
  Info
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  SEVEN_BASE_UNITS,
  HISTORICAL_SYSTEMS,
  NON_SI_ACCEPTED_UNITS,
  COMMON_SI_PREFIXES,
  EXTENDED_SI_PREFIXES,
  DERIVED_UNITS,
  WRITING_RULES,
} from './siDetailedReadData';
import { SiInvarianceWidget } from './SiInvarianceWidget';
import { SiDefiningConstantsModal } from './SiDefiningConstantsModal';
import { SiDerivedUnitExpander } from './SiDerivedUnitExpander';
import { SiPrefixCalculator } from './SiPrefixCalculator';
import { SiWritingRulesTable } from './SiWritingRulesTable';
import { SiSolvedExamplesAccordion } from './SiSolvedExamplesAccordion';
import { SiMisconceptionDeck } from './SiMisconceptionDeck';

interface SIDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  hasNextConcept: boolean;
}

export function SIDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: SIDetailedReadProps) {
  const [activeBaseUnitId, setActiveBaseUnitId] = useState<string>('metre');

  // Expandable Drawers State
  const [showAllDerivedUnitsDrawer, setShowAllDerivedUnitsDrawer] = useState(false);
  const [showMarsDrawer, setShowMarsDrawer] = useState(false);
  const [showFullPrefixesDrawer, setShowFullPrefixesDrawer] = useState(false);
  const [showFullRulesDrawer, setShowFullRulesDrawer] = useState(false);
  const [showSpecializedNonSiDrawer, setShowSpecializedNonSiDrawer] = useState(false);
  const [showAdvancedLibraryDrawer, setShowAdvancedLibraryDrawer] = useState(false);

  const activeBaseUnit = useMemo(() => {
    return SEVEN_BASE_UNITS.find((u) => u.id === activeBaseUnitId) || SEVEN_BASE_UNITS[0];
  }, [activeBaseUnitId]);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full mx-auto space-y-12 text-[#CAD4E5] font-sans antialiased box-border">
      {/* ── LESSON HERO HEADER (Master Chapter 2 Style) ────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E170A] via-[#161208] to-[#0A0D1A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 01 • The International System of Units
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              The International System of Units (SI)
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From the foundational invariance law <span className="font-mono text-amber-300 font-bold">Q = n × u</span> to the landmark 2019 quantum definitions anchored to fundamental physical constants. Master the mathematical language of physics and unit analysis required for the IISER Aptitude Test.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Q = n × u
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              7 SI Base Units
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              2019 Redefinition
            </span>
          </div>
        </div>
      </div>



      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — INTRODUCTION TO THE SI                                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-01" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 01 • Foundational Motivation
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Why Do We Need Standard Units?
        </h2>

        {/* Narrative Explanation (200-250 words target) */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10182A] border border-white/10 space-y-4 shadow-sm text-[16px] leading-[1.8]">
          <p>
            Physics is fundamentally an exact, quantitative science. Stating that an object has a length of "5" is physically meaningless without an agreed-upon reference standard. A <strong>measurement</strong> is the act of comparing an unknown physical quantity with a known, fixed, reproducible standard called a <strong>unit</strong>.
          </p>
          <p>
            To avoid scientific confusion across laboratories worldwide, the 11th General Conference on Weights and Measures (CGPM) in 1960 formally established the <strong>Système International d'Unités (SI)</strong>. A standardized unit system guarantees that an experimental result in India, Japan, or Germany conveys identical physical reality.
          </p>
          <p>
            Consider a tabletop with a measured length of <span className="font-mono text-cyan-300 font-bold">5 m</span>. If measured in centimetres, the exact same length is written as <span className="font-mono text-cyan-300 font-bold">500 cm</span>. Notice a critical fact: changing the measuring unit changes the numerical value, but the physical distance of the table in objective reality remains completely unaltered.
          </p>
        </div>

        {/* Signature Key Takeaway Card: Q = n × u */}
        <div className="rounded-2xl border-2 border-violet-500/30 bg-gradient-to-r from-violet-950/40 via-[#10182A] to-[#0D1426] p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400 shrink-0" />
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-300 font-heading">
              KEY INSIGHT · THE INVARIANCE LAW OF MEASUREMENT
            </span>
          </div>

          <blockquote className="text-[16px] sm:text-[17px] text-[#F1F5FF] font-medium italic border-l-4 border-violet-400 pl-4 py-1 leading-snug">
            "A physical measurement expresses a physical quantity as the product of a numerical magnitude and a chosen unit standard."
          </blockquote>

          {/* Formula Display Box */}
          <div className="py-4 px-6 rounded-xl bg-[#162039] border border-violet-500/30 text-center">
            <div
              className="text-[22px] sm:text-[26px] font-mono font-bold text-cyan-200"
              dangerouslySetInnerHTML={{ __html: renderMath('Q = n \\times u', true) }}
            />
          </div>

          {/* Variable Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-3 rounded-xl bg-[#090D1E] border border-white/5">
              <span className="font-mono text-cyan-400 font-bold block text-[14px]">Q</span>
              <span className="text-white/70">Physical quantity (invariant in reality).</span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D1E] border border-white/5">
              <span className="font-mono text-cyan-400 font-bold block text-[14px]">n</span>
              <span className="text-white/70">Numerical value (a dimensionless number).</span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D1E] border border-white/5">
              <span className="font-mono text-cyan-400 font-bold block text-[14px]">u</span>
              <span className="text-white/70">Chosen unit standard (e.g., metre or centimetre).</span>
            </div>
          </div>

          <div className="text-[14px] text-white/80 leading-relaxed space-y-2 pt-2 border-t border-white/5">
            <p>
              Because the physical quantity <span className="font-mono text-white">Q</span> is constant across different unit choices:
            </p>
            <div
              className="py-1 text-center text-cyan-300 font-mono text-[16px]"
              dangerouslySetInnerHTML={{ __html: renderMath('Q = n_1 u_1 = n_2 u_2 = \\text{constant}', true) }}
            />
            <p>
              This implies that the numerical value is <strong>inversely proportional</strong> to the size of the chosen unit:
            </p>
            <div
              className="py-1 text-center text-violet-300 font-mono text-[16px]"
              dangerouslySetInnerHTML={{ __html: renderMath('n \\propto \\frac{1}{u}', true) }}
            />
            <p>
              When using a unit 100 times smaller (<span className="font-mono text-white">1 cm = 0.01 m</span>), you require 100 times more units to represent the same distance: <span className="font-mono text-cyan-300">5 m = 500 cm</span>.
            </p>
          </div>
        </div>

        {/* Optional Expandable Real-World Application: Mars Climate Orbiter */}
        <div className="rounded-xl border border-white/10 bg-[#0C1226] overflow-hidden">
          <div
            onClick={() => setShowMarsDrawer(!showMarsDrawer)}
            className="p-3.5 sm:p-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none"
          >
            <div className="flex items-center gap-2.5 text-[13px] font-bold text-cyan-300 font-heading">
              <Info className="w-4 h-4 text-cyan-400" />
              <span>Real-World Application: The \$327.6M Mars Climate Orbiter Mismatch</span>
            </div>
            <div className="flex items-center gap-1 text-[11.5px] text-white/50">
              <span>{showMarsDrawer ? 'Hide Details' : 'Read Case Study'}</span>
              {showMarsDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>
          {showMarsDrawer && (
            <div className="p-4 sm:p-5 border-t border-white/10 bg-[#080D1D] text-[13.5px] text-white/80 leading-relaxed space-y-2">
              <p>
                In September 1999, NASA lost the \$327.6 million Mars Climate Orbiter spacecraft as it approached the Martian atmosphere. The root cause was a failure in unit conversion between two engineering teams:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-white/70">
                <li>Lockheed Martin software calculated thruster impulse data in Imperial British units: pound-force-seconds (<span className="font-mono text-amber-300">lbf·s</span>).</li>
                <li>NASA's trajectory navigation team at the Jet Propulsion Laboratory assumed the data was in SI units: newton-seconds (<span className="font-mono text-cyan-300">N·s</span>).</li>
              </ul>
              <p>
                Because <span className="font-mono text-emerald-300">1 lbf ≈ 4.45 N</span>, the thruster firings exerted approximately 4.45 times the intended impulse. This pushed the spacecraft 170 km too deep into the Martian atmosphere, causing catastrophic structural failure. Standardized SI units are a matter of scientific survival.
              </p>
            </div>
          )}
        </div>

        {/* Section 01 Interactive Invariance Widget */}
        <SiInvarianceWidget />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — THE SEVEN SI BASE UNITS                                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-02" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 02 • Core Pillars of Measurement
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          The Seven Foundations of Measurement
        </h2>

        <p className="text-[16px] text-white/80 leading-relaxed">
          The International System of Units is anchored to seven mutually independent base quantities. Every other physical quantity in mechanics, electromagnetism, thermodynamics, and optics is derived from these seven building blocks.
        </p>

        {/* Master 7 Base Units Reference Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[560px] text-left text-[13.5px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Physical Quantity</th>
                <th className="py-3 px-4">SI Base Unit</th>
                <th className="py-3 px-3 font-mono text-cyan-300">Symbol</th>
                <th className="py-3 px-4 text-violet-300 font-mono">Defining Anchor (2019 Revision)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/85">
              {SEVEN_BASE_UNITS.map((unit) => (
                <tr
                  key={unit.id}
                  onClick={() => setActiveBaseUnitId(unit.id)}
                  className={`hover:bg-white/[0.04] cursor-pointer transition-colors ${
                    activeBaseUnitId === unit.id ? 'bg-cyan-500/10' : ''
                  }`}
                >
                  <td className="py-3 px-4 font-bold text-white font-heading">{unit.quantity}</td>
                  <td className="py-3 px-4 font-sans">{unit.name}</td>
                  <td className="py-3 px-3 font-mono font-bold text-cyan-400">
                    <span className="bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {unit.symbol}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] text-white/70">
                    <span className="text-cyan-300 font-bold">{unit.constantSymbol}</span> ({unit.definingConstant.split(' ')[0]})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>

        {/* Detailed Explanation for Each Unit (~70-90 words each, interactive selection) */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-[15px] font-bold text-white font-heading">
              Detailed Profiles of the Seven Base Units
            </h3>
            <span className="text-[11px] text-white/40">Select a unit to inspect its exact specifications:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {SEVEN_BASE_UNITS.map((u) => (
              <button
                key={u.id}
                onClick={() => setActiveBaseUnitId(u.id)}
                className={`px-3 py-1.5 rounded-xl text-[12.5px] font-medium transition-all cursor-pointer border ${
                  activeBaseUnitId === u.id
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {u.name} ({u.symbol})
              </button>
            ))}
          </div>

          {/* Active Unit Educational Profile Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0F162D] border border-cyan-500/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
                  Quantity: {activeBaseUnit.quantity}
                </span>
                <h4 className="text-[18px] sm:text-[20px] font-bold text-white font-heading mt-0.5">
                  {activeBaseUnit.name} (<span className="text-cyan-300 font-mono">{activeBaseUnit.symbol}</span>)
                </h4>
              </div>
              <span className="font-mono text-[12px] text-violet-300 bg-violet-950/50 px-3 py-1 rounded-xl border border-violet-500/30">
                Defining Anchor: {activeBaseUnit.constantSymbol}
              </span>
            </div>

            <div className="space-y-2 text-[14px] leading-relaxed">
              <p className="text-white/90">
                <strong className="text-white">Physical Meaning:</strong> {activeBaseUnit.meaning}
              </p>
              <p className="text-white/80 bg-[#070A18] p-3 rounded-xl border border-white/5 text-[13px] italic">
                "{activeBaseUnit.scientificExplanation}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              <div className="p-3 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block font-heading">
                  Practical Physical Example
                </span>
                <p className="text-white/75 leading-relaxed">{activeBaseUnit.practicalExample}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block font-heading">
                  Important Examination Fact
                </span>
                <p className="text-white/75 leading-relaxed">{activeBaseUnit.importantFact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Drawer: How Are the Seven SI Units Defined Today? */}
        <SiDefiningConstantsModal />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — HOW ARE OTHER UNITS FORMED?                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-03" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-400 font-heading">
            Section 03 • Structural Derivations
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          SI Derived Units: Building From the Base
        </h2>

        {/* Narrative Explanation (250-350 words target) */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10182A] border border-white/10 space-y-4 text-[16px] leading-[1.8]">
          <p>
            While base units represent fundamental physical quantities that cannot be broken down further, <strong>derived units</strong> are constructed algebraically through physical laws by multiplying and dividing base units.
          </p>
          <p>
            The SI is a <strong>coherent system</strong>: equations connecting derived units to base units require no arbitrary numerical conversion constants. The numerical factor is always strictly <strong>1</strong>.
          </p>
          <p>
            Consider the derivation of force from Newton's second law (<span className="font-mono text-cyan-300">F = ma</span>). Substituting base units:
          </p>
          <div
            className="py-2 text-center text-cyan-300 font-mono text-[16px]"
            dangerouslySetInnerHTML={{
              __html: renderMath('1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2 = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}', true)
            }}
          />
          <p>
            From force, all mechanical and thermal units cascade logically through four essential relations:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13.5px] font-mono">
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 flex items-center justify-between">
              <span className="text-white/60 font-sans text-[12.5px]">Force (Newton):</span>
              <span className="text-cyan-300 font-bold">1 N = 1 kg·m·s⁻²</span>
            </div>
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 flex items-center justify-between">
              <span className="text-white/60 font-sans text-[12.5px]">Energy (Joule):</span>
              <span className="text-cyan-300 font-bold">1 J = 1 kg·m²·s⁻²</span>
            </div>
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 flex items-center justify-between">
              <span className="text-white/60 font-sans text-[12.5px]">Power (Watt):</span>
              <span className="text-cyan-300 font-bold">1 W = 1 kg·m²·s⁻³</span>
            </div>
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 flex items-center justify-between">
              <span className="text-white/60 font-sans text-[12.5px]">Pressure (Pascal):</span>
              <span className="text-cyan-300 font-bold">1 Pa = 1 kg·m⁻¹·s⁻²</span>
            </div>
          </div>
        </div>

        {/* Compact Table of 8 Frequently Tested Derived Units */}
        <div className="space-y-1.5">
          <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
            <span>← Scroll table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[540px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Derived Quantity</th>
                <th className="py-3 px-3.5">Special Name</th>
                <th className="py-3 px-3 font-mono text-cyan-300">Symbol</th>
                <th className="py-3 px-4 font-mono text-violet-300">Base Unit Formulation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/85 font-sans">
              {[
                { q: 'Force, Weight', name: 'newton', sym: 'N', base: 'kg · m · s⁻²' },
                { q: 'Energy, Work, Heat', name: 'joule', sym: 'J', base: 'kg · m² · s⁻²' },
                { q: 'Power, Radiant Flux', name: 'watt', sym: 'W', base: 'kg · m² · s⁻³' },
                { q: 'Pressure, Stress', name: 'pascal', sym: 'Pa', base: 'kg · m⁻¹ · s⁻²' },
                { q: 'Frequency', name: 'hertz', sym: 'Hz', base: 's⁻¹' },
                { q: 'Electric Charge', name: 'coulomb', sym: 'C', base: 'A · s' },
                { q: 'Electric Potential (EMF)', name: 'volt', sym: 'V', base: 'kg · m² · s⁻³ · A⁻¹' },
                { q: 'Electric Resistance', name: 'ohm', sym: 'Ω', base: 'kg · m² · s⁻³ · A⁻²' },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-white/[0.03]">
                  <td className="py-2.5 px-4 font-medium text-white">{item.q}</td>
                  <td className="py-2.5 px-3.5">{item.name}</td>
                  <td className="py-2.5 px-3 font-mono font-bold text-cyan-300">{item.sym}</td>
                  <td className="py-2.5 px-4 font-mono text-violet-300 text-[12.5px]">{item.base}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>

        {/* Note on Radian and Steradian */}
        <div className="p-4 rounded-xl bg-[#0B1024] border border-cyan-500/20 text-[13.5px] text-white/80 space-y-1">
          <strong className="text-cyan-300 font-heading">Dimensionless Derived Units (Radian & Steradian):</strong>
          <p>
            The <strong>radian (rad)</strong> for plane angle (<span className="font-mono">θ = s / r = m / m = 1</span>) and the <strong>steradian (sr)</strong> for solid angle (<span className="font-mono">Ω = A / r² = m² / m² = 1</span>) have zero physical dimensions (<span className="font-mono">[M⁰ L⁰ T⁰]</span>). In 1995, the 20th CGPM formally abolished the legacy "supplementary" class and categorized them as dimensionless derived units.
          </p>
        </div>

        {/* Expandable Drawer: Explore All SI Derived Units */}
        <div className="rounded-xl border border-white/10 bg-[#0C1226] overflow-hidden">
          <div
            onClick={() => setShowAllDerivedUnitsDrawer(!showAllDerivedUnitsDrawer)}
            className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none text-[13px] font-bold text-cyan-300 font-heading"
          >
            <span>Explore All SI Derived Units (Complete 15-Unit Catalog & Deconstruction)</span>
            {showAllDerivedUnitsDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          {showAllDerivedUnitsDrawer && (
            <div className="p-4 border-t border-white/10 bg-[#080D1D]">
              <SiDerivedUnitExpander />
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — UNDERSTANDING LARGE AND SMALL UNITS                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-04" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-emerald-400 font-heading">
            Section 04 • Decimal Scaling
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          SI Prefixes and Powers of Ten
        </h2>

        {/* Narrative Explanation (350-450 words target) */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10182A] border border-white/10 space-y-4 text-[16px] leading-[1.8]">
          <p>
            Physical quantities in science span staggering ranges of magnitude: from the mass of the observable universe (<span className="font-mono text-cyan-300">~10⁵³ kg</span>) to the mass of an electron (<span className="font-mono text-cyan-300">9.1 × 10⁻³¹ kg</span>). Rather than writing endless zeros, the SI employs standard decimal prefixes attached directly to unit names.
          </p>
          <p>
            Below are the core prefixes frequently encountered in IISER IAT problems:
          </p>

          {/* Compact Prefix Table (G to p) */}
          <div className="space-y-1.5">
            <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
              <span>← Scroll table horizontally →</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080D1D]">
              <table className="w-full min-w-[500px] text-left text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                    <th className="py-2.5 px-3.5">Prefix</th>
                    <th className="py-2.5 px-3 font-mono text-cyan-300">Symbol</th>
                    <th className="py-2.5 px-3.5 font-mono text-violet-300">Factor</th>
                    <th className="py-2.5 px-4">Practical Scientific Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/85 font-sans">
                  {[
                    { p: 'giga', s: 'G', f: '10⁹', ex: '5 GHz processor clock = 5 × 10⁹ Hz' },
                    { p: 'mega', s: 'M', f: '10⁶', ex: '1 MW electrical power station = 10⁶ W' },
                    { p: 'kilo', s: 'k', f: '10³', ex: '1 km distance = 10³ m' },
                    { p: 'centi', s: 'c', f: '10⁻²', ex: '1 cm = 10⁻² m = 0.01 m' },
                    { p: 'milli', s: 'm', f: '10⁻³', ex: '1 mm = 10⁻³ m = 0.001 m' },
                    { p: 'micro', s: 'μ', f: '10⁻⁶', ex: '20 μm biological cell = 2 × 10⁻⁵ m' },
                    { p: 'nano', s: 'n', f: '10⁻⁹', ex: '532 nm green laser = 5.32 × 10⁻⁷ m' },
                    { p: 'pico', s: 'p', f: '10⁻¹²', ex: '10 pF circuit capacitor = 10⁻¹¹ F' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.03]">
                      <td className="py-2 px-3.5 font-bold text-white font-heading">{row.p}</td>
                      <td className="py-2 px-3 font-mono text-cyan-300 font-bold">{row.s}</td>
                      <td className="py-2 px-3.5 font-mono text-violet-300">{row.f}</td>
                      <td className="py-2 px-4 text-white/70 text-[12px]">{row.ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Important Exam Trap: Powers of Prefixed Units */}
          <div className="p-4 sm:p-5 rounded-xl bg-rose-950/20 border-l-4 border-l-rose-500 border border-rose-500/25 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span className="text-[12px] font-bold uppercase tracking-wider text-rose-300 font-heading">
                Important Exam Trap: Powers of Prefixed Units
              </span>
            </div>
            <p className="text-[14px] text-white/90 leading-relaxed">
              When an exponent is attached to a prefixed unit symbol, the power applies to the <strong>entire unit, including the prefix</strong>:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center font-mono text-[13px]">
              <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5 text-cyan-300">
                <span className="text-white/40 block text-[11px] font-sans">Linear</span>
                1 cm = <strong>10⁻² m</strong>
              </div>
              <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5 text-rose-300">
                <span className="text-white/40 block text-[11px] font-sans">Area</span>
                (1 cm)² = (10⁻² m)² = <strong>10⁻⁴ m²</strong>
                <span className="text-white/40 block text-[10.5px] font-sans mt-0.5">(NOT 10⁻² m²!)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5 text-rose-300">
                <span className="text-white/40 block text-[11px] font-sans">Volume</span>
                (1 cm)³ = (10⁻² m)³ = <strong>10⁻⁶ m³</strong>
                <span className="text-white/40 block text-[10.5px] font-sans mt-0.5">(NOT 10⁻³ m³ or 10⁻² m³!)</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#090E20] border border-white/5 text-[13px] text-white/80">
              <strong className="text-emerald-300 font-heading">Numerical Example:</strong> Converting a volume of <span className="font-mono text-cyan-300">2500 cm³</span> to SI base units (<span className="font-mono text-white">m³</span>):
              <div className="py-1 font-mono text-emerald-300 text-center text-[14px]">
                V = 2500 cm³ = 2500 × (10⁻² m)³ = 2500 × 10⁻⁶ m³ = 2.5 × 10⁻³ m³
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Prefix Calculator */}
        <SiPrefixCalculator />

        {/* Optional Expandable: Complete Prefixes Table (quetta to quecto) */}
        <div className="rounded-xl border border-white/10 bg-[#0C1226] overflow-hidden">
          <div
            onClick={() => setShowFullPrefixesDrawer(!showFullPrefixesDrawer)}
            className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none text-[13px] font-bold text-cyan-300 font-heading"
          >
            <span>View Complete SI Prefixes Table (quetta 10³⁰ to quecto 10⁻³⁰)</span>
            {showFullPrefixesDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          {showFullPrefixesDrawer && (
            <div className="p-4 border-t border-white/10 bg-[#080D1D] space-y-3">
              <p className="text-[12.5px] text-white/70">
                In November 2022, the 27th CGPM introduced four new official prefixes (quetta, ronna, ronto, quecto) to accommodate modern cosmological masses and quantum measurements:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[12px] font-mono">
                {EXTENDED_SI_PREFIXES.map((ext, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-[#0E1528] border border-white/5">
                    <span className="text-cyan-300 font-bold block">{ext.prefix} ({ext.symbol})</span>
                    <span className="text-violet-300">{ext.factor}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — SI SYMBOLS YOU MUST GET RIGHT                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-05" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 05 • Nomenclature Rules
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Rules for Writing SI Units and Symbols
        </h2>

        {/* Narrative & Core Rules (200-300 words target) */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10182A] border border-white/10 space-y-4 text-[16px] leading-[1.8]">
          <p>
            In scientific publications and competitive exams like the IISER Aptitude Test, unit symbols are not arbitrary informal abbreviations; they are strict mathematical operators. The BIPM mandates six fundamental conventions:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13.5px]">
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">1. Never Pluralize Symbols:</strong>
              <p className="text-white/70">Write <span className="text-emerald-300 font-mono">50 kg</span>, NOT <span className="text-rose-300 line-through font-mono">50 kgs</span>. An appended 's' mathematically signifies seconds or milliseconds.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">2. Mandatory Spacing:</strong>
              <p className="text-white/70">Always place a space between number and unit: <span className="text-emerald-300 font-mono">15 m</span>, NOT <span className="text-rose-300 line-through font-mono">15m</span>. (Exception: plane angle degrees: <span className="font-mono">45°</span>).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">3. Scientist Unit Names:</strong>
              <p className="text-white/70">Symbols named after scientists are uppercase (<span className="text-cyan-300 font-mono">N, J, Pa, K, A</span>); full unit names are written in lowercase (<span className="font-mono">newton, joule, ampere</span>).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">4. Quantity vs Unit Fonts:</strong>
              <p className="text-white/70">Physical quantity symbols are italic (<span className="font-serif italic text-cyan-300">m, v, l</span>); unit symbols are printed in roman upright font (<span className="font-mono text-white">m, s, kg</span>).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">5. Single Solidus Rule:</strong>
              <p className="text-white/70">Never use multiple slashes without brackets: write <span className="text-emerald-300 font-mono">m/s²</span> or <span className="text-emerald-300 font-mono">m·s⁻²</span>, NOT <span className="text-rose-300 line-through font-mono">m/s/s</span>.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-1">
              <strong className="text-white">6. No Compound Prefixes:</strong>
              <p className="text-white/70">Prefixes cannot be stacked: write <span className="text-emerald-300 font-mono">1 nm</span>, NOT <span className="text-rose-300 line-through font-mono">1 mμm</span>.</p>
            </div>
          </div>
        </div>

        {/* Compact Correct vs Incorrect Comparison Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
            <span>← Scroll table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D]">
            <table className="w-full min-w-[540px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-2.5 px-4">Rule Context</th>
                <th className="py-2.5 px-4 text-emerald-400">Correct Scientific Form</th>
                <th className="py-2.5 px-4 text-rose-400">Incorrect Form (Common Trap)</th>
                <th className="py-2.5 px-4 text-white/60">BIPM Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/85">
              <tr>
                <td className="py-2.5 px-4 font-bold text-white">Pluralization</td>
                <td className="py-2.5 px-4 font-mono text-emerald-300">25 kg, 100 N</td>
                <td className="py-2.5 px-4 font-mono text-rose-300 line-through">25 kgs, 100 Ns</td>
                <td className="py-2.5 px-4 text-[12px] text-white/70">"s" represents second or impulse (N·s).</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-bold text-white">Spacing</td>
                <td className="py-2.5 px-4 font-mono text-emerald-300">50 m, 300 K</td>
                <td className="py-2.5 px-4 font-mono text-rose-300 line-through">50m, 300K</td>
                <td className="py-2.5 px-4 text-[12px] text-white/70">Space represents multiplication in Q = n × u.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-bold text-white">Full Names</td>
                <td className="py-2.5 px-4 font-mono text-emerald-300">10 newtons, 5 joules</td>
                <td className="py-2.5 px-4 font-mono text-rose-300 line-through">10 Newtons, 5 Joules</td>
                <td className="py-2.5 px-4 text-[12px] text-white/70">Capitalized words refer to the historical persons.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-bold text-white">Compound Division</td>
                <td className="py-2.5 px-4 font-mono text-emerald-300">J/(kg·K) or J·kg⁻¹·K⁻¹</td>
                <td className="py-2.5 px-4 font-mono text-rose-300 line-through">J/kg/K</td>
                <td className="py-2.5 px-4 text-[12px] text-white/70">Division is non-associative; causes syntax ambiguity.</td>
              </tr>
            </tbody>
          </table>
        </div>
        </div>

        {/* Optional Expandable: View All 10 BIPM Writing Rules Table */}
        <div className="rounded-xl border border-white/10 bg-[#0C1226] overflow-hidden">
          <div
            onClick={() => setShowFullRulesDrawer(!showFullRulesDrawer)}
            className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none text-[13px] font-bold text-cyan-300 font-heading"
          >
            <span>View Full 10 BIPM / NIST Official Writing Rules Table</span>
            {showFullRulesDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          {showFullRulesDrawer && (
            <div className="p-4 border-t border-white/10 bg-[#080D1D]">
              <SiWritingRulesTable />
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — ESSENTIAL CONVERSIONS FOR PHYSICS PROBLEMS            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-06" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-violet-400 font-heading">
            Section 06 • Applied Practical Conversions
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Common Non-SI Units Accepted in Physics
        </h2>

        {/* Narrative & Conversion Factors (200-250 words target) */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#10182A] border border-white/10 space-y-4 text-[16px] leading-[1.8]">
          <p>
            Although the SI is universally preferred, several non-SI units are so deeply embedded in everyday life, industry, and modern physics that the BIPM officially accepts their use alongside SI units.
          </p>

          {/* Compact Essential Conversions Table */}
          <div className="space-y-1.5">
            <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
              <span>← Scroll table horizontally →</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080D1D]">
              <table className="w-full min-w-[520px] text-left text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                    <th className="py-2.5 px-4">Physical Quantity</th>
                    <th className="py-2.5 px-4">Accepted Unit Name</th>
                    <th className="py-2.5 px-3 font-mono text-cyan-300">Symbol</th>
                    <th className="py-2.5 px-4 font-mono text-emerald-300">Exact SI Equivalent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/85">
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Time</td>
                    <td className="py-2.5 px-4">hour</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">h</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 h = 3 600 s</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Volume</td>
                    <td className="py-2.5 px-4">litre</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">L</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 L = 1 dm³ = 10⁻³ m³ = 1000 cm³</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Mass</td>
                    <td className="py-2.5 px-4">tonne (metric ton)</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">t</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 t = 1000 kg = 10³ kg</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Density</td>
                    <td className="py-2.5 px-4">gram per cm³</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">g/cm³</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 g/cm³ = 1000 kg/m³</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Energy</td>
                    <td className="py-2.5 px-4">electronvolt</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">eV</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 eV = 1.602 176 634 × 10⁻¹⁹ J (exact)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-white">Speed</td>
                    <td className="py-2.5 px-4">kilometre per hour</td>
                    <td className="py-2.5 px-3 font-mono text-cyan-300 font-bold">km/h</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-300">1 km/h = 5/18 m/s (1 m/s = 18/5 km/h)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Special Scientific Callout: Degree Celsius */}
          <div className="p-4 rounded-xl bg-[#0F162D] border border-cyan-500/30 space-y-2">
            <span className="text-[12px] font-bold text-cyan-300 uppercase tracking-wider block font-heading">
              Official Metrological Status of the Degree Celsius (°C)
            </span>
            <p className="text-[14px] text-white/90 leading-relaxed">
              The <strong>degree Celsius (°C)</strong> is an <em>official SI derived unit</em> with a special name and symbol, used to express Celsius temperature:
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300 text-[15px]"
              dangerouslySetInnerHTML={{ __html: renderMath('t\\text{ [}^\\circ\\text{C]} = T\\text{ [K]} - 273.15', true) }}
            />
            <p className="text-[13px] text-white/80">
              Crucially, <strong>1 degree Celsius equals 1 kelvin in scale interval</strong> (<span className="font-mono text-emerald-300">1 °C = 1 K</span>). Therefore, for temperature differences: <span className="font-mono text-emerald-300">ΔT (K) = Δt (°C)</span>. Never add 273.15 to a temperature change!
            </p>
          </div>
        </div>

        {/* Optional Expandable: Specialized Non-SI & Astronomical Units */}
        <div className="rounded-xl border border-white/10 bg-[#0C1226] overflow-hidden">
          <div
            onClick={() => setShowSpecializedNonSiDrawer(!showSpecializedNonSiDrawer)}
            className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none text-[13px] font-bold text-cyan-300 font-heading"
          >
            <span>View Specialized Non-SI & Astronomical Distance Units (Å, atm, bar, au, ly, pc)</span>
            {showSpecializedNonSiDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
          {showSpecializedNonSiDrawer && (
            <div className="p-4 border-t border-white/10 bg-[#080D1D] space-y-3">
              <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
                <span>← Scroll table horizontally →</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase font-heading text-[10.5px]">
                      <th className="py-2 px-3">Unit</th>
                      <th className="py-2 px-2 font-mono text-cyan-300">Symbol</th>
                      <th className="py-2 px-4 font-mono text-emerald-300">SI Value</th>
                      <th className="py-2 px-4">Primary Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/80 font-sans">
                    {NON_SI_ACCEPTED_UNITS.filter((u) => ['angstrom', 'standard atmosphere', 'bar', 'astronomical unit', 'light-year', 'parsec'].includes(u.name)).map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2 px-3 font-medium text-white">{item.name}</td>
                        <td className="py-2 px-2 font-mono text-cyan-300 font-bold">{item.symbol}</td>
                        <td className="py-2 px-4 font-mono text-emerald-300 text-[12px]">{item.siValue}</td>
                        <td className="py-2 px-4 text-white/60 text-[11.5px]">{item.exactness}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — APPLY WHAT YOU'VE LEARNED: SOLVED EXAMPLES             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-07" className="space-y-6 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-400 font-heading">
            Section 07 • Problem Solving Mastery
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          Worked Examples: Core Numerical & Conceptual Problems
        </h2>

        <p className="text-[16px] text-white/80 leading-relaxed">
          Master the four foundational IISER IAT problem archetypes: unit conversion multipliers, prefix power expansion, base unit deconstruction, and temperature difference traps. Explore the 6 additional problems when you are ready for advanced topics.
        </p>

        {/* 4 Initially Visible Solved Examples + Expandable 6 More */}
        <SiSolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MASTER SI UNITS BEFORE MOVING ON                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="sec-08" className="space-y-8 pt-4 border-t border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-widest text-emerald-400 font-heading">
            Section 08 • Final Revision Summary
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5FF] font-heading">
          SI Units — Final Revision Sheet
        </h2>

        {/* Single Unified Revision Sheet */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] via-[#10182E] to-[#0C1226] border border-violet-500/30 space-y-5 shadow-xl">
          <div className="flex items-center gap-2 text-violet-300 font-bold text-[14px] uppercase tracking-wider font-heading">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span>Essential Rules & Core Takeaways</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
            {/* 1. Seven Base Units */}
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[11.5px] uppercase font-heading">
                1. Seven SI Base Units
              </span>
              <p className="text-white/80 leading-relaxed text-[12.5px]">
                Length (<span className="text-cyan-300 font-mono">m</span>), Mass (<span className="text-cyan-300 font-mono">kg</span>), Time (<span className="text-cyan-300 font-mono">s</span>), Electric current (<span className="text-cyan-300 font-mono">A</span>), Thermodynamic temperature (<span className="text-cyan-300 font-mono">K</span>), Amount of substance (<span className="text-cyan-300 font-mono">mol</span>), Luminous intensity (<span className="text-cyan-300 font-mono">cd</span>).
              </p>
            </div>

            {/* 2. Essential Derived Units */}
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[11.5px] uppercase font-heading">
                2. Essential Derived Units
              </span>
              <p className="text-white/80 leading-relaxed font-mono text-[12px]">
                1 N = kg·m·s⁻² | 1 J = kg·m²·s⁻² | 1 W = kg·m²·s⁻³ | 1 Pa = kg·m⁻¹·s⁻²<br />
                <span className="text-violet-300 font-sans">Dimensionless derived: Radian (rad) & Steradian (sr) [M⁰ L⁰ T⁰].</span>
              </p>
            </div>

            {/* 3. Prefix Rules */}
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[11.5px] uppercase font-heading">
                3. Prefix Rules & Exponent Expansion
              </span>
              <p className="text-white/80 leading-relaxed text-[12.5px]">
                Exponents apply to the entire unit: <span className="font-mono text-emerald-300">(1 cm)² = 10⁻⁴ m²</span>, <span className="font-mono text-emerald-300">(1 cm)³ = 10⁻⁶ m³</span>. Compound prefixes are illegal (<span className="font-mono text-cyan-300">1 nm</span>, never <span className="line-through text-rose-300 font-mono">1 mμm</span>).
              </p>
            </div>

            {/* 4. Important Conversions */}
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[11.5px] uppercase font-heading">
                4. Important Conversions & Temperature
              </span>
              <p className="text-white/80 leading-relaxed text-[12px] font-mono">
                1 km/h = 5/18 m/s | 1 L = 10⁻³ m³ | 1 g/cm³ = 1000 kg/m³ | 1 eV = 1.602×10⁻¹⁹ J<br />
                <span className="text-emerald-300 font-sans">Absolute: T(K) = t(°C) + 273.15 | Difference: ΔT(K) = Δt(°C).</span>
              </p>
            </div>

            {/* 5. Common Mistakes */}
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-rose-500/20 md:col-span-2 space-y-1">
              <span className="text-rose-400 font-bold block text-[11.5px] uppercase font-heading">
                5. Common Mistakes to Avoid
              </span>
              <p className="text-white/80 leading-relaxed text-[12.5px]">
                • Never pluralize symbols (<span className="text-emerald-300 font-mono">50 kg</span>, NOT <span className="text-rose-300 line-through font-mono">50 kgs</span>) • Mandatory space before unit (<span className="text-emerald-300 font-mono">15 m</span>, NOT <span className="text-rose-300 line-through font-mono">15m</span>) • Full unit names are lowercase (<span className="font-mono text-emerald-300">newton, joule, ampere</span>) • Only symbols are capitalized (<span className="font-mono text-cyan-300">N, J, A, K</span>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* COLLAPSIBLE DEEP DIVE: ADVANCED METROLOGY & REFERENCE LIBRARY      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="pt-4 border-t border-white/10">
        <div className="rounded-2xl border border-white/10 bg-[#0A0F22] overflow-hidden">
          <div
            onClick={() => setShowAdvancedLibraryDrawer(!showAdvancedLibraryDrawer)}
            className="p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400 block font-heading">
                  Optional Deep-Dive Reference Library
                </span>
                <h4 className="text-[15px] font-bold text-white font-heading">
                  Historical Metrology Systems & 10 Concept Trap Decks
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 text-white/70 text-[12px] font-medium border border-white/5">
              <span>{showAdvancedLibraryDrawer ? 'Collapse Library' : 'Explore Library'}</span>
              {showAdvancedLibraryDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>

          {showAdvancedLibraryDrawer && (
            <div className="p-5 sm:p-7 border-t border-white/10 space-y-8 bg-[#070B18]">
              {/* Historical Systems Evolution */}
              <div className="space-y-3">
                <h5 className="text-[14px] font-bold text-cyan-300 font-heading">
                  Evolution of Historical Unit Systems (CGS, FPS, MKS vs SI)
                </h5>
                <div className="space-y-1.5">
                  <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
                    <span>← Scroll table horizontally →</span>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090E20]">
                    <table className="w-full min-w-[540px] text-left text-[12.5px] border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                        <th className="py-2.5 px-3.5">System</th>
                        <th className="py-2.5 px-3">Length</th>
                        <th className="py-2.5 px-3">Mass</th>
                        <th className="py-2.5 px-3">Time</th>
                        <th className="py-2.5 px-4">Historical Evolution & Scientific Features</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-white/80">
                      {HISTORICAL_SYSTEMS.map((sys, idx) => (
                        <tr key={idx} className={idx === 3 ? 'bg-cyan-500/10 font-medium' : ''}>
                          <td className="py-2.5 px-3.5 font-bold text-white">{sys.system.split(' ')[0]}</td>
                          <td className="py-2.5 px-3 font-mono text-cyan-300">{sys.length}</td>
                          <td className="py-2.5 px-3 font-mono text-cyan-300">{sys.mass}</td>
                          <td className="py-2.5 px-3 font-mono text-cyan-300">{sys.time}</td>
                          <td className="py-2.5 px-4 text-white/70 text-[12px] leading-relaxed">
                            {sys.origin} {sys.drawbacks}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                </div>
              </div>

              {/* 10 Common Misconception Cards Deck */}
              <div className="space-y-3">
                <h5 className="text-[14px] font-bold text-rose-300 font-heading">
                  10 Common Misconception & Exam Trap Cards
                </h5>
                <SiMisconceptionDeck />
              </div>
            </div>
          )}
        </div>

        {/* ── LESSON COMPLETION & NEXT TOPIC NAVIGATION ───────────────────────────── */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] via-[#0E1738] to-[#0A0E1F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <h4 className="text-[15px] font-bold text-white font-heading flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Module 01 Progress Tracking
            </h4>
            <p className="text-[12.5px] text-white/60">
              Completed SI Base Units &amp; Standards? Mark complete and proceed to Significant Figures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-white/10 text-white hover:bg-white/15 border border-white/20'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 02 • Significant Figures</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
