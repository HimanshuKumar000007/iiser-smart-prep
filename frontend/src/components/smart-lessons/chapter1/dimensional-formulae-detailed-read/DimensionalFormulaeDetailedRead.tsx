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
  Info
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  ESSENTIAL_MECHANICS_FORMULAS,
  PHYSICAL_CONSTANTS_TABLE,
  FORMULAE_REVISION_SUMMARY,
  FORMULAE_ADVANCED_TOPICS
} from './dimensionalFormulaeDetailedReadData';
import { FormulaeSolvedExamplesAccordion } from './FormulaeSolvedExamplesAccordion';

interface DimensionalFormulaeDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  onPrevConcept?: () => void;
  hasNextConcept: boolean;
  hasPrevConcept?: boolean;
}

export function DimensionalFormulaeDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept = true,
}: DimensionalFormulaeDetailedReadProps) {
  const [showAdvancedDrawer, setShowAdvancedDrawer] = useState(false);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto space-y-12 sm:space-y-16 animate-in fade-in duration-300 box-border">
      {/* ── LESSON HERO HEADER (Master Chapter 2 Style) ────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E170A] via-[#161208] to-[#0A0D1A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 04 • Dimensional Formulae &amp; Equations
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
              Dimensional Formulae and Dimensional Equations
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master the formal mathematical representation of physical quantities. Learn how to derive dimensional formulas from first principles, determine the dimensions of universal constants, and apply the Principle of Dimensional Homogeneity.
            </p>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — WHAT IS A DIMENSIONAL FORMULA?                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Definition & Structure
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Expressing Physical Quantities Through Dimensions
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            An expression showing which fundamental base dimensions enter into a physical quantity, and with what powers (or exponents), is called the <strong>dimensional formula</strong> of that quantity.
          </p>

          <p>
            In general mechanics and thermodynamics, a physical quantity <span className="font-mono text-cyan-300">Q</span> is written inside square brackets as:
          </p>
        </div>

        {/* Master Representation Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-3 shadow-xl">
          <div
            className="text-[22px] sm:text-[26px] font-mono font-bold text-cyan-200"
            dangerouslySetInnerHTML={{ __html: renderMath('[Q] = [M^a L^b T^c I^d \\Theta^e N^f J^g]', true) }}
          />
          <p className="text-[13px] text-white/70 max-w-2xl mx-auto">
            The powers <span className="font-mono text-cyan-300 font-bold">a, b, c, d, e, f, g</span> are called the <strong>dimensions</strong> of the quantity in Mass, Length, Time, Current, Temperature, Amount, and Luminous intensity respectively.
          </p>
        </div>

        {/* Exponent Meaning Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
          <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
            <span className="text-cyan-400 font-mono font-bold text-[14px]">Positive Exponent (a &gt; 0)</span>
            <p className="text-white/70 text-[12px] leading-relaxed">
              The base dimension enters in the numerator. Under a change of base unit by factor <span className="font-mono text-white">λ</span>, the unit scales as <span className="font-mono text-white">λᵃ</span>, describing how the derived unit is synthesized.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
            <span className="text-rose-400 font-mono font-bold text-[14px]">Negative Exponent (c &lt; 0)</span>
            <p className="text-white/70 text-[12px] leading-relaxed">
              The base dimension enters in the denominator (e.g., <span className="font-mono text-white">[T⁻¹]</span> in velocity or frequency), specifying inverse scaling of the unit.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
            <span className="text-emerald-400 font-mono font-bold text-[14px]">Zero Exponent (a = 0)</span>
            <p className="text-white/70 text-[12px] leading-relaxed">
              The quantity's unit is invariant under rescaling of that base standard. In Speed <span className="font-mono text-white">[M⁰ L T⁻¹]</span>, switching from kg to grams does not affect speed's numerical value.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — HOW TO DERIVE A DIMENSIONAL FORMULA                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Derivation Methodology
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          From Physical Law to Dimensional Expression
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Never attempt to memorize dozens of dimensional formulas blindly. Instead, master the universal 5-step derivation protocol:
        </p>

        {/* 5-Step Derivation Protocol */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-[13px]">
          <div className="p-3.5 rounded-xl bg-[#090D1E] border border-cyan-500/20 space-y-1">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center">1</span>
            <span className="font-bold text-white block text-[13px] font-heading">Identify Law</span>
            <p className="text-white/60 text-[11.5px]">Recall any standard equation defining the quantity (e.g. F = ma).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D1E] border border-cyan-500/20 space-y-1">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center">2</span>
            <span className="font-bold text-white block text-[13px] font-heading">Isolate Term</span>
            <p className="text-white/60 text-[11.5px]">Rearrange algebraically to place the desired quantity alone on LHS.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D1E] border border-cyan-500/20 space-y-1">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center">3</span>
            <span className="font-bold text-white block text-[13px] font-heading">Insert Dimensions</span>
            <p className="text-white/60 text-[11.5px]">Replace each constituent physical variable with its base dimensions.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D1E] border border-cyan-500/20 space-y-1">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center">4</span>
            <span className="font-bold text-white block text-[13px] font-heading">Simplify Powers</span>
            <p className="text-white/60 text-[11.5px]">Apply algebraic exponent laws (Mᵃ · Mᵇ = Mᵃ⁺ᵇ; Mᵃ / Mᵇ = Mᵃ⁻ᵇ).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D1E] border border-cyan-500/20 space-y-1">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[12px] flex items-center justify-center">5</span>
            <span className="font-bold text-white block text-[13px] font-heading">Enclose Brackets</span>
            <p className="text-white/60 text-[11.5px]">Write the finalized expression in square brackets: [Mᵃ Lᵇ Tᶜ].</p>
          </div>
        </div>

        {/* Worked Model Derivation Card: Force */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold uppercase tracking-wider text-[12px] font-heading">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Worked Model Derivation · Force (F)</span>
          </div>
          <div className="space-y-2 text-[13.5px] text-white/85">
            <p>1. <strong>Physical Law:</strong> From Newton's second law, Force = Mass × Acceleration: <span className="font-mono text-cyan-300">F = m · a</span>.</p>
            <p>2. <strong>Deconstruct Terms:</strong> Mass is fundamentally <span className="font-mono text-cyan-300">[M]</span>. Acceleration is velocity / time = <span className="font-mono text-cyan-300">[L T⁻¹] / [T] = [L T⁻²]</span>.</p>
            <p>3. <strong>Multiply Dimensions:</strong> <span className="font-mono text-cyan-300">[F] = [M] × [L T⁻²]</span>.</p>
            <p>4. <strong>Final Formula:</strong> <span className="font-mono font-bold text-emerald-300">[F] = [M L T⁻²]</span>.</p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — ESSENTIAL DIMENSIONAL FORMULAS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Mechanics Reference Library
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Essential Dimensional Formulas for Classical Mechanics
        </h3>

        <p className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          Review these 14 foundational mechanical quantities. Every single formula is verified against standard NCERT and BIPM metrology conventions:
        </p>

        {/* Master Mechanics Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[560px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Physical Quantity</th>
                <th className="py-3 px-4">Defining Formula</th>
                <th className="py-3 px-4 font-mono text-emerald-300">Dimensional Formula</th>
                <th className="py-3 px-3 font-mono text-cyan-300">SI Unit</th>
                <th className="py-3 px-4 text-white/50">High-Yield Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {ESSENTIAL_MECHANICS_FORMULAS.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white font-heading">{item.quantity}</td>
                  <td className="py-2.5 px-4 font-mono text-white/70">{item.definingFormula}</td>
                  <td className="py-2.5 px-4 font-mono font-bold text-emerald-300">{item.dimensionalFormula}</td>
                  <td className="py-2.5 px-3 font-mono text-cyan-400">{item.siUnit}</td>
                  <td className="py-2.5 px-4 text-white/60 text-[12px]">{item.highYieldNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — DIMENSIONS OF PHYSICAL CONSTANTS                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Physical Constants
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Finding the Dimensions of Fundamental Constants
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            A common student blunder is assuming that because a quantity is called a "constant", it must be dimensionless. In physics, constants fall into three distinct classes:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="font-bold text-cyan-300 block font-heading">1. Numerical Constants</span>
              <p className="text-white/70 text-[12px]">Pure numbers (π, ½, 2π, √2, e). Completely dimensionless: <span className="font-mono text-white">[M⁰ L⁰ T⁰] = 1</span>.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="font-bold text-emerald-300 block font-heading">2. Universal Constants</span>
              <p className="text-white/70 text-[12px]">Possess physical dimensions (G, h, c, k_B). Carry specific units and invariant dimensional expressions.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="font-bold text-violet-300 block font-heading">3. Material Constants</span>
              <p className="text-white/70 text-[12px]">Depend on medium (spring constant k, viscosity η, modulus Y). Carry dimensions specific to their mechanical role.</p>
            </div>
          </div>
        </div>

        {/* Master Physical Constants Table */}
        <div className="space-y-1.5">
          <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
            <span>← Swipe table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[560px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-4">Physical Constant</th>
                <th className="py-3 px-3 font-mono text-cyan-300">Symbol</th>
                <th className="py-3 px-4 font-mono text-emerald-300">Dimensional Formula</th>
                <th className="py-3 px-3 font-mono text-cyan-300">SI Unit</th>
                <th className="py-3 px-4 text-white/50">Classification & Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {PHYSICAL_CONSTANTS_TABLE.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">{c.name}</td>
                  <td className="py-3 px-3 font-mono font-bold text-cyan-400">{c.symbol}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-300">{c.dimensionalFormula}</td>
                  <td className="py-3 px-3 font-mono text-cyan-400 text-[12px]">{c.siUnit}</td>
                  <td className="py-3 px-4 text-white/60 text-[12px]">{c.significance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — WHAT IS A DIMENSIONAL EQUATION?                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Terminology & Rigor
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Describing Physical Equations Through Dimensions
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In NCERT physics, precise terminology is essential. Distinguish clearly between three related concepts:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1.5">
              <span className="text-white/50 text-[11px] uppercase font-bold block font-heading">1. Physical Equation</span>
              <span className="font-mono text-cyan-300 text-[15px] block font-bold">F = m · a</span>
              <p className="text-white/70 text-[12px] leading-relaxed">Relates physical quantities directly with numerical magnitude and vector direction.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#090D1E] border border-white/5 space-y-1.5">
              <span className="text-white/50 text-[11px] uppercase font-bold block font-heading">2. Dimensional Formula</span>
              <span className="font-mono text-emerald-300 text-[15px] block font-bold">[F] = [M L T⁻²]</span>
              <p className="text-white/70 text-[12px] leading-relaxed">Expression defining the base dimensional powers of an isolated quantity.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#090D1E] border border-cyan-500/20 bg-cyan-950/20 space-y-1.5">
              <span className="text-cyan-300 text-[11px] uppercase font-bold block font-heading">3. Dimensional Equation</span>
              <span className="font-mono text-violet-300 text-[15px] block font-bold">[M L T⁻²] = [M][L T⁻²]</span>
              <p className="text-white/70 text-[12px] leading-relaxed">Equation equating a physical quantity's dimension to its constituent dimensional product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — PRINCIPLE OF DIMENSIONAL HOMOGENEITY                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • The Golden Principle
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Both Sides of a Physical Equation Must Match
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The <strong>Principle of Dimensional Homogeneity</strong> is the cornerstone of theoretical physics. It states:
          </p>

          <blockquote className="text-[16px] text-cyan-200 font-medium italic border-l-4 border-cyan-400 pl-4 py-1.5 bg-[#0A1024] rounded-r-xl">
            "In any physically meaningful equation, only quantities of the same nature (identical dimensions) can be added or subtracted, and the dimensions of every term on the left-hand side must equal the dimensions of every term on the right-hand side."
          </blockquote>

          <div
            className="text-center py-2 text-cyan-300 font-mono text-[16px]"
            dangerouslySetInnerHTML={{ __html: renderMath('\\text{If } A = B \\pm C \\pm D, \\quad \\text{then } [A] = [B] = [C] = [D]', true) }}
          />

          <p>
            You can never add 5 kilograms to 3 seconds, or subtract 10 metres from 4 newtons. Physical addition requires identical dimensions.
          </p>
        </div>

        {/* Case Comparison: Valid Homogeneity vs Inconsistent Homogeneity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13.5px]">
          {/* Homogeneous Case */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#090E20] border border-emerald-500/30 space-y-2">
            <span className="text-[11.5px] font-bold text-emerald-400 uppercase tracking-wider block font-heading">
              Case A · Valid Homogeneity: s = ut + ½at²
            </span>
            <div className="space-y-1.5 text-white/80 font-mono text-[12.5px]">
              <div>[s] = [L]</div>
              <div>[ut] = [L T⁻¹] × [T] = [L]</div>
              <div>[½at²] = [1] × [L T⁻²] × [T²] = [L]</div>
            </div>
            <p className="text-emerald-300 text-[12px] pt-1">
              ✓ All terms have dimension [L]. Compatible for physical addition!
            </p>
          </div>

          {/* Inconsistent Case */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#090E20] border border-rose-500/30 space-y-2">
            <span className="text-[11.5px] font-bold text-rose-400 uppercase tracking-wider block font-heading">
              Case B · Illegal Inconsistency: s = ut + at
            </span>
            <div className="space-y-1.5 text-white/80 font-mono text-[12.5px]">
              <div>[s] = [L]</div>
              <div>[ut] = [L T⁻¹] × [T] = [L]</div>
              <div>[at] = [L T⁻²] × [T] = [L T⁻¹] (Speed!)</div>
            </div>
            <p className="text-rose-300 text-[12px] pt-1">
              ✗ [L] + [L T⁻¹] is physically impossible. You cannot add length to speed!
            </p>
          </div>
        </div>

        {/* Crucial Insight: Necessary vs Sufficient */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
          <h4 className="text-[13px] font-bold text-amber-300 uppercase tracking-wider font-heading flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-400" />
            CRITICAL EXAM AXIOM · NECESSARY VS SUFFICIENT CONDITION
          </h4>
          <p className="text-[13.5px] text-white/85 leading-relaxed">
            <strong>Dimensional homogeneity is a NECESSARY condition for a physical law to be valid, but it is NOT a SUFFICIENT condition.</strong>
            <br />
            An equation like <span className="font-mono text-cyan-300">s = 2ut + 5at²</span> is completely dimensionally homogeneous (every term is [L]), yet physically completely false due to incorrect dimensionless coefficients.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — SOLVED DERIVATIONS                                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Fully Solved Derivations
          </h2>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Step-by-Step Dimensional Derivation & Homogeneity Checks
          </h3>
          <p className="text-[14px] text-white/60">
            Four core derivations visible below, plus two expandable advanced derivations.
          </p>
        </div>

        <FormulaeSolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FINAL REVISION SUMMARY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="form-sec-08" className="space-y-8 pt-6 border-t border-white/10 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-emerald-400 font-heading">
            Section 08 • Final Revision Summary
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dimensional Formulae — Everything You Must Remember
        </h3>

        {/* Master Synthesis Sheet */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0C1226] via-[#10182E] to-[#0C1226] border border-cyan-500/30 space-y-5 shadow-xl">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-[14px] uppercase tracking-wider font-heading">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>High-Yield Revision Sheet</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
            {FORMULAE_REVISION_SUMMARY.keyTakeaways.map((takeaway, idx) => (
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

          {/* Comparison Table */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-white/50 block font-heading">
              Key Terminology Comparison
            </span>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080D1D]">
              <table className="w-full min-w-[500px] text-left text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10.5px] uppercase font-heading bg-white/[0.02]">
                    <th className="py-2.5 px-3.5">Term</th>
                    <th className="py-2.5 px-3.5 font-mono text-cyan-300">Concrete Example</th>
                    <th className="py-2.5 px-3.5 text-white/60">Precise Scientific Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {FORMULAE_REVISION_SUMMARY.comparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="py-2 px-3.5 font-bold text-white font-heading">{row.term}</td>
                      <td className="py-2 px-3.5 font-mono font-bold text-emerald-400">{row.example}</td>
                      <td className="py-2 px-3.5 text-white/70 text-[12px]">{row.meaning}</td>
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
                  Advanced Topics: van der Waals Gas Constants &amp; Circuit Time Constants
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
              {FORMULAE_ADVANCED_TOPICS.map((top, idx) => (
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
              Module 04 Progress Tracking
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
                <span>Prev: Dimensions</span>
              </button>
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 05 • Dimensional Analysis &amp; Applications</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
