import { useState } from 'react';
import {
  Sparkles,
  Layers,
  ArrowRight,
  ArrowLeft,
  Scale,
  Atom,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Check,
  CheckCircle2,
  Info,
  Maximize2
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  SEVEN_BASE_DIMENSIONS,
  DERIVED_DIMENSIONS_TABLE,
  DIMENSIONLESS_QUANTITIES_TABLE,
  IDENTICAL_DIMENSIONS_PAIRS,
  DIMENSIONS_REVISION_SUMMARY,
  DIMENSIONS_ADVANCED_TOPICS
} from './dimensionsDetailedReadData';
import { DimensionsSolvedExamplesAccordion } from './DimensionsSolvedExamplesAccordion';

interface DimensionsDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  onPrevConcept?: () => void;
  hasNextConcept: boolean;
  hasPrevConcept?: boolean;
}

export function DimensionsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept = true,
}: DimensionsDetailedReadProps) {
  const [showAdvancedDrawer, setShowAdvancedDrawer] = useState(false);
  const [activeBaseDimensionId, setActiveBaseDimensionId] = useState<string>('length');

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const activeBaseDim = SEVEN_BASE_DIMENSIONS.find(d => d.id === activeBaseDimensionId) || SEVEN_BASE_DIMENSIONS[0];

  return (
    <div className="w-full mx-auto space-y-12 sm:space-y-16 animate-in fade-in duration-300 box-border">
      {/* ── LESSON HERO HEADER (Master Chapter 2 Style) ────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E170A] via-[#161208] to-[#0A0D1A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 03 • Fundamental Dimensions
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 15 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Dimensions of Physical Quantities
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Understand the qualitative nature of physical reality. Master fundamental dimensions, derived dimensional synthesis, exponent arithmetic, and why identical dimensions do not guarantee identical physics.
            </p>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — WHAT ARE PHYSICAL DIMENSIONS?                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Conceptual Foundation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Understanding the Language Behind Physical Quantities
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            When we measure any physical quantity, we describe two separate aspects: <em>how much</em> of it is present (its numerical value combined with an arbitrary unit), and <em>what kind of physical entity</em> it fundamentally is.
          </p>

          <p>
            The <strong>dimensions of a physical quantity</strong> are the powers (or exponents) to which the fundamental base quantities must be raised to represent that physical quantity. While units depend on historical convention or system choice (such as metres, feet, inches, or miles), the <strong>dimension</strong> represents an intrinsic, invariant property of nature.
          </p>
        </div>

        {/* Clear Comparison Card: Quantity vs Unit vs Dimension */}
        <div className="rounded-2xl border border-cyan-500/30 bg-[#0E1528] p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-cyan-300 font-heading">
              CRITICAL DISTINCTION · QUANTITY VS UNIT VS DIMENSION
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1.5">
              <span className="text-white/50 text-[11px] uppercase font-bold block font-heading">Physical Quantity</span>
              <span className="font-bold text-white text-[15px] block font-heading">Speed / Velocity</span>
              <p className="text-white/70 text-[12px] leading-relaxed">The physical phenomenon being quantified (rate of change of position).</p>
            </div>
            <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1.5">
              <span className="text-white/50 text-[11px] uppercase font-bold block font-heading">Chosen Unit Standards</span>
              <span className="font-mono text-cyan-300 text-[15px] block font-bold">m/s, km/h, cm/s, mph</span>
              <p className="text-white/70 text-[12px] leading-relaxed">Arbitrary reference scales chosen by humans. 1 m/s = 3.6 km/h.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#090D1E] border border-cyan-500/30 space-y-1.5 bg-cyan-950/20">
              <span className="text-cyan-300 text-[11px] uppercase font-bold block font-heading">Invariant Dimension</span>
              <span className="font-mono text-emerald-300 text-[16px] block font-bold">[M⁰ L T⁻¹]</span>
              <p className="text-white/70 text-[12px] leading-relaxed">Universal physical nature. Always (Length)¹ / (Time)¹, regardless of unit scale.</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-2 text-[13.5px] text-white/80">
            <p className="leading-relaxed">
              Consider speed: whether a vehicle travels at <span className="font-mono text-cyan-300">20 m/s</span> or <span className="font-mono text-cyan-300">72 km/h</span>, the numerical value changes because the chosen unit standard changed. However, the dimensional nature remains strictly <span className="font-mono text-emerald-300">[LT⁻¹]</span>.
            </p>
            <div
              className="text-center py-2 text-cyan-300 font-mono text-[16px]"
              dangerouslySetInnerHTML={{ __html: renderMath('[\\text{Speed}] = \\frac{[\\text{Distance}]}{[\\text{Time}]} = \\frac{[L]}{[T]} = [L T^{-1}] = [M^0 L^1 T^{-1}]', true) }}
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL BASE DIMENSIONS                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Core Pillars
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Seven Building Blocks of Dimensional Representation
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          In the International System of Units (SI), seven mutually independent fundamental base quantities are designated as base dimensions. Every other physical quantity in mechanics, electromagnetism, thermodynamics, and optics is derived from these seven building blocks.
        </p>

        {/* 7 Base Dimensions Master Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[560px] text-left text-[13.5px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Base Quantity</th>
                <th className="py-3 px-4">SI Base Unit</th>
                <th className="py-3 px-3 font-mono text-cyan-300">Unit Symbol</th>
                <th className="py-3 px-4 text-emerald-300 font-mono">Dimension Symbol</th>
                <th className="py-3 px-4 text-white/50">Scientific Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/85">
              {SEVEN_BASE_DIMENSIONS.map((dim) => (
                <tr
                  key={dim.id}
                  onClick={() => setActiveBaseDimensionId(dim.id)}
                  className={`hover:bg-white/[0.04] cursor-pointer transition-colors ${
                    activeBaseDimensionId === dim.id ? 'bg-cyan-500/10' : ''
                  }`}
                >
                  <td className="py-3 px-4 font-bold text-white font-heading">{dim.quantity}</td>
                  <td className="py-3 px-4 font-sans">{dim.siUnit}</td>
                  <td className="py-3 px-3 font-mono font-bold text-cyan-400">{dim.unitSymbol}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-400 text-[15px]">[{dim.dimensionSymbol}]</td>
                  <td className="py-3 px-4 text-white/60 text-[12.5px]">{dim.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>

        {/* Selected Dimension Detail Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/20 space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[12px] font-bold text-cyan-300 uppercase tracking-wider font-heading">
              Selected Dimension Inspection: [{activeBaseDim.dimensionSymbol}] · {activeBaseDim.quantity}
            </span>
            <span className="text-[11px] text-white/40 font-mono">
              SI Unit: {activeBaseDim.siUnit} ({activeBaseDim.unitSymbol})
            </span>
          </div>
          <p className="text-[13px] text-white/80 leading-relaxed">
            {activeBaseDim.explanation}
          </p>
          <div className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-500/20 text-[12px] text-rose-200/90 flex items-start gap-2">
            <Info className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span><strong>Exam Caution:</strong> {activeBaseDim.commonTrapNote}</span>
          </div>
        </div>

        {/* Why Mechanics Primarily Uses M, L, T */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-violet-950/30 via-[#0E1528] to-[#0A0F20] border border-violet-500/30 space-y-2">
          <h4 className="text-[13.5px] font-bold text-violet-300 uppercase tracking-wider font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            The Classical Mechanics Triad: [M], [L], [T]
          </h4>
          <p className="text-[13.5px] text-white/85 leading-relaxed">
            In introductory mechanics, all motion, forces, energy, and momentum can be completely resolved using only <strong>Mass [M]</strong>, <strong>Length [L]</strong>, and <strong>Time [T]</strong>. The remaining four dimensions ([I], [Θ], [N], [J]) enter only when we expand into thermodynamics, electromagnetism, chemistry, and optics.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — DERIVED DIMENSIONS                                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Mechanics Derivations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Building Complex Quantities from Fundamental Ones
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Derived dimensions are constructed by multiplying or dividing base dimensions according to the defining physical law. Observe how the fundamental triad <span className="font-mono text-cyan-300">[M, L, T]</span> builds the entire framework of mechanics:
        </p>

        {/* Master Derived Dimensions Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[560px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Derived Quantity</th>
                <th className="py-3 px-4">Defining Formula</th>
                <th className="py-3 px-4 font-mono text-violet-300">Dimensional Synthesis</th>
                <th className="py-3 px-4 font-mono text-emerald-300">Dimensional Formula</th>
                <th className="py-3 px-3 font-mono text-cyan-300">SI Unit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {DERIVED_DIMENSIONS_TABLE.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">{item.quantity}</td>
                  <td className="py-3 px-4 font-mono text-white/70">{item.definingFormula}</td>
                  <td className="py-3 px-4 font-mono text-violet-300">{item.derivationSteps}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-300">{item.dimensionalFormula}</td>
                  <td className="py-3 px-3 font-mono text-cyan-400">{item.siUnit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — HOW DIMENSIONS BEHAVE IN MATHEMATICS                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Mathematical Rules
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Multiplying, Dividing, and Raising Dimensions to Powers
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Dimensions obey standard algebraic exponent arithmetic during multiplication and division. However, they do not obey ordinary arithmetic addition or subtraction.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13.5px]">
          {/* Multiplication Rule */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-[11.5px] font-heading">
              <span>Rule 1 · Multiplication Adds Powers</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              When physical quantities multiply, their corresponding dimensional exponents add:
            </p>
            <div
              className="p-3 rounded-xl bg-[#060A16] border border-cyan-500/20 text-center font-mono text-cyan-200"
              dangerouslySetInnerHTML={{ __html: renderMath('[\\text{Velocity}] \\times [\\text{Time}] = [L T^{-1}] \\times [T^1] = [L^1 T^{-1 + 1}] = [L]', true) }}
            />
          </div>

          {/* Division Rule */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-[11.5px] font-heading">
              <span>Rule 2 · Division Subtracts Powers</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              When physical quantities divide, their corresponding dimensional exponents subtract:
            </p>
            <div
              className="p-3 rounded-xl bg-[#060A16] border border-cyan-500/20 text-center font-mono text-cyan-200"
              dangerouslySetInnerHTML={{ __html: renderMath('\\frac{[\\text{Velocity}]}{[\\text{Time}]} = \\frac{[L T^{-1}]}{[T^1]} = [L^1 T^{-1 - 1}] = [L T^{-2}]', true) }}
            />
          </div>

          {/* Powers Rule */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-violet-400 font-bold uppercase tracking-wider text-[11.5px] font-heading">
              <span>Rule 3 · Exponents Multiply Powers</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Raising a quantity to power <span className="font-mono">n</span> multiplies all internal dimensional exponents by <span className="font-mono">n</span>:
            </p>
            <div
              className="p-3 rounded-xl bg-[#060A16] border border-violet-500/20 text-center font-mono text-violet-200"
              dangerouslySetInnerHTML={{ __html: renderMath('[\\text{Velocity}]^2 = [L T^{-1}]^2 = [L^{1 \\times 2} T^{-1 \\times 2}] = [L^2 T^{-2}]', true) }}
            />
          </div>

          {/* Square Roots Rule */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-violet-400 font-bold uppercase tracking-wider text-[11.5px] font-heading">
              <span>Rule 4 · Roots Halve Powers</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Taking a square root multiplies all constituent dimensional exponents by <span className="font-mono">1/2</span>:
            </p>
            <div
              className="p-3 rounded-xl bg-[#060A16] border border-violet-500/20 text-center font-mono text-violet-200"
              dangerouslySetInnerHTML={{ __html: renderMath('\\sqrt{[\\text{Area}]} = \\sqrt{[L^2]} = [L^2]^{1/2} = [L^{2 \\times 1/2}] = [L]', true) }}
            />
          </div>
        </div>

        {/* Warning Callout: Addition & Subtraction */}
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
          <h4 className="text-[13px] font-bold text-rose-300 uppercase tracking-wider font-heading flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-400" />
            Never Add or Subtract Dimensions Directly
          </h4>
          <p className="text-[13.5px] text-white/85 leading-relaxed">
            While <span className="font-mono">[L] × [L] = [L²]</span>, <span className="font-mono text-rose-300">[L] + [L] is NOT [2L]</span>! Dimensions represent physical quality, not quantity. Adding 5 metres to 3 metres gives 8 metres; the dimension remains simply <strong>[L]</strong>:
          </p>
          <div
            className="text-center py-1 text-emerald-300 font-mono text-[14.5px]"
            dangerouslySetInnerHTML={{ __html: renderMath('[L] \\pm [L] = [L] \\quad (\\text{never } 2[L] \\text{ or } 0)', true) }}
          />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — DIMENSIONLESS PHYSICAL QUANTITIES                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Ratio Quantities
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          When Do Dimensions Cancel? (Dimension One)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            When a physical quantity is formed as the ratio of two physical quantities possessing identical dimensions, all base exponents reduce to zero: <span className="font-mono text-cyan-300">[M⁰ L⁰ T⁰] = 1</span>. Such a quantity is called <strong>dimensionless</strong> (or of dimension one).
          </p>
        </div>

        {/* Master Dimensionless Quantities Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[540px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Physical Quantity</th>
                <th className="py-3 px-4">Defining Physical Ratio</th>
                <th className="py-3 px-4 font-mono text-violet-300">Dimensional Cancellation</th>
                <th className="py-3 px-3 text-cyan-300">Unit Status</th>
                <th className="py-3 px-4 text-white/50">Scientific Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {DIMENSIONLESS_QUANTITIES_TABLE.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">{item.quantity}</td>
                  <td className="py-3 px-4 font-mono text-white/70">{item.definingRatio}</td>
                  <td className="py-3 px-4 font-mono text-violet-300 text-[12px]">{item.dimensionalExpression}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono ${
                      item.hasUnit ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-white/5 text-white/50'
                    }`}>
                      {item.siUnit}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-white/60 text-[12px]">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>

        {/* Vital Trap: Having a Unit vs Having Dimensions */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-violet-950/30 border border-cyan-500/30 space-y-2">
          <h4 className="text-[13.5px] font-bold text-cyan-300 uppercase tracking-wider font-heading flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            High-Frequency IAT Trap: Dimensionless Does NOT Mean Unitless!
          </h4>
          <p className="text-[13.5px] text-white/85 leading-relaxed">
            While every unitless quantity is definitely dimensionless, <strong>not every dimensionless quantity is unitless</strong>! Plane angle (radian) and Solid angle (steradian) are official SI units, yet both are completely dimensionless <span className="font-mono text-cyan-300">[M⁰ L⁰ T⁰]</span>.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — QUANTITIES WITH THE SAME DIMENSIONS                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • Physical Subtleties
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Same Dimensions Do Not Mean Same Physics
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            A common misconception among beginner physics students is assuming that if two physical quantities have identical dimensional formulas, they must be the same physical quantity. This is completely false.
          </p>
          <p>
            Dimensional formulas reveal only how a quantity scales with base quantities. They <strong>cannot reveal</strong>:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-white/80">
            <li>Whether the quantity is a <strong>scalar</strong> (e.g. Work) or a <strong>vector</strong> (e.g. Torque).</li>
            <li>Its spatial direction, rotational sense, or tensor rank.</li>
            <li>Its complete physical meaning or governing thermodynamic role.</li>
          </ul>
        </div>

        {/* Comparative Cards of Identical Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IDENTICAL_DIMENSIONS_PAIRS.map((pair) => (
            <div
              key={pair.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#090D20] border border-white/5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-emerald-300 font-bold text-[15px]">
                    {pair.dimensionalFormula}
                  </span>
                  <span className="text-[11px] text-white/40 uppercase font-heading">
                    Shared Dimension
                  </span>
                </div>

                <div className="text-[14px] font-bold text-white font-heading">
                  {pair.quantities.join(' vs ')}
                </div>

                <p className="text-[12.5px] text-white/75 leading-relaxed">
                  {pair.physicalDistinction}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5 text-[12px]">
                <div className="text-cyan-300 font-medium">
                  <strong>Nature:</strong> {pair.scalarVectorNature}
                </div>
                <div className="text-rose-300/90 bg-rose-950/20 p-2 rounded-lg border border-rose-500/20 leading-snug">
                  <strong>Trap:</strong> {pair.examTrapNote}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — FULLY SOLVED TEACHING EXAMPLES                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Fully Solved Teaching Examples
          </h2>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Step-by-Step Dimensional Derivations
          </h3>
          <p className="text-[14px] text-white/60">
            Four foundational examples visible below, plus two expandable advanced derivations. Study the precise step-by-step logic.
          </p>
        </div>

        <DimensionsSolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FINAL REVISION SUMMARY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-sec-08" className="space-y-8 pt-6 border-t border-white/10 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-emerald-400 font-heading">
            Section 08 • Final Revision Summary
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dimensions — Everything You Must Remember
        </h3>

        {/* Master Synthesis Sheet */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] via-[#10182E] to-[#0C1226] border border-cyan-500/30 space-y-5 shadow-xl">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-[14px] uppercase tracking-wider font-heading">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>High-Yield Revision Sheet</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
            {DIMENSIONS_REVISION_SUMMARY.keyTakeaways.map((takeaway, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
                <span className="text-cyan-400 font-bold block text-[11.5px] uppercase font-heading">
                  {idx + 1}. {takeaway.title}
                </span>
                <p className="text-white/80 leading-relaxed text-[12.5px]">
                  {takeaway.content}
                </p>
              </div>
            ))}
          </div>

          {/* Rapid Reference Table */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-white/50 block font-heading">
              Rapid Recall: 10 Essential Dimensions
            </span>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080D1D]">
              <table className="w-full min-w-[480px] text-left text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10.5px] uppercase font-heading bg-white/[0.02]">
                    <th className="py-2.5 px-3.5">Physical Quantity</th>
                    <th className="py-2.5 px-3.5 font-mono text-emerald-300">Dimensional Formula</th>
                    <th className="py-2.5 px-3.5 font-mono text-cyan-300">SI Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {DIMENSIONS_REVISION_SUMMARY.rapidTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="py-2 px-3.5 font-medium text-white">{row.quantity}</td>
                      <td className="py-2 px-3.5 font-mono font-bold text-emerald-400">{row.dimensions}</td>
                      <td className="py-2 px-3.5 font-mono text-cyan-300">{row.siUnit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── OPTIONAL ADVANCED REFERENCE DRAWER ────────────────────────────── */}
        <div className="rounded-2xl border border-white/10 bg-[#0A0F22] overflow-hidden">
          <div
            onClick={() => setShowAdvancedDrawer(!showAdvancedDrawer)}
            className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400 block font-heading">
                  Optional Deep-Dive Reference Library
                </span>
                <h4 className="text-[14.5px] font-bold text-white font-heading">
                  Advanced Topics: Angles in Transcendental Functions & Electrodynamic Dimensions
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 text-white/70 text-[12px] font-medium border border-white/5">
              <span>{showAdvancedDrawer ? 'Collapse Library' : 'Explore Library'}</span>
              {showAdvancedDrawer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>

          {showAdvancedDrawer && (
            <div className="p-5 sm:p-6 border-t border-white/10 space-y-5 bg-[#070B18]">
              {DIMENSIONS_ADVANCED_TOPICS.map((top, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#090E22] border border-white/5 space-y-2 text-[13px]">
                  <h5 className="text-[13.5px] font-bold text-cyan-300 font-heading">
                    {top.title}
                  </h5>
                  <p className="leading-relaxed whitespace-pre-line text-white/70">
                    {top.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── LESSON COMPLETION & NEXT TOPIC NAVIGATION (IN LAST) ─────────────────────────────────── */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] via-[#0E1738] to-[#0A0E1F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <h4 className="text-[15px] font-bold text-white font-heading flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Module 03 Progress Tracking
            </h4>
            <p className="text-[12.5px] text-white/60">
              Completed all 8 sections? Mark this lesson complete to update your roadmap.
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

            {hasPrevConcept && onPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: Significant Figures</span>
              </button>
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 04 • Dimensional Formulae &amp; Equations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
