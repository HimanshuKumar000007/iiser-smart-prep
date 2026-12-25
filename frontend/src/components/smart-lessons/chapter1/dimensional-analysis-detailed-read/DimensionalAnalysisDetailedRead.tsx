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
  AlertTriangle,
  Info,
  ExternalLink,
  Award,
  Zap
} from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import {
  UNIT_CONVERSIONS_DATA,
  SIX_LIMITATIONS,
  ANALYSIS_REVISION_SUMMARY
} from './dimensionalAnalysisDetailedReadData';
import { AnalysisSolvedExamplesAccordion } from './AnalysisSolvedExamplesAccordion';
import { ModuleCompletionButton } from '../../shared/ModuleCompletionButton';
import { COMPLETION_LABELS } from '../../shared/completionLabels';

interface DimensionalAnalysisDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function DimensionalAnalysisDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = false,
  hasPrevConcept = true,
}: DimensionalAnalysisDetailedReadProps) {
  const [showAdvancedDrawer, setShowAdvancedDrawer] = useState(false);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latex, isBlock);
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
              Module 05 • Culmination of Dimensional Analysis
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10 font-mono">
              Est. Study Time: 18 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Dimensional Analysis and Its Applications
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Dimensional analysis is one of the most powerful analytical tools in theoretical physics. Learn how to verify physical equations, deduce formulas between variables, perform rigorous unit conversions, and understand the six strict mathematical boundaries where dimensional reasoning ends.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10 font-mono">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              [LHS] = [RHS]
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              T = 2π √(l/g)
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — WHAT IS DIMENSIONAL ANALYSIS?                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Conceptual Foundation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Three Pillars of Dimensional Analysis
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          <strong className="text-white">Dimensional Analysis</strong> is the systematic mathematical practice of inspecting the dimensional consistency of relationships between physical quantities. Because physical laws reflect genuine relationships in nature, physical equations must preserve their validity regardless of the choice of base measurement units.
        </p>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/20 space-y-3 shadow-md hover:border-cyan-500/40 transition-all">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-300 flex items-center justify-center font-bold text-sm">
              01
            </div>
            <h4 className="text-[15px] font-bold text-white font-heading">
              Consistency Verification
            </h4>
            <p className="text-[13px] text-white/70 leading-relaxed">
              Checking whether a proposed physical equation is mathematically and dimensionally plausible before attempting empirical experiments or analytical proofs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-violet-500/20 space-y-3 shadow-md hover:border-violet-500/40 transition-all">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center font-bold text-sm">
              02
            </div>
            <h4 className="text-[15px] font-bold text-white font-heading">
              Deducing Scaling Laws
            </h4>
            <p className="text-[13px] text-white/70 leading-relaxed">
              Discovering how a target physical quantity scales with other interacting variables (e.g., period of a pendulum, frequency of a vibrating string, terminal speed).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-emerald-500/20 space-y-3 shadow-md hover:border-emerald-500/40 transition-all">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-300 flex items-center justify-center font-bold text-sm">
              03
            </div>
            <h4 className="text-[15px] font-bold text-white font-heading">
              Unit System Conversion
            </h4>
            <p className="text-[13px] text-white/70 leading-relaxed">
              Converting numerical values of physical quantities precisely between different unit systems (SI to CGS or arbitrary non-standard systems) via conversion ratios.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#070D1F] border border-cyan-500/20 flex items-start gap-3">
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-[13px] text-white/80 leading-relaxed">
            <span className="font-bold text-cyan-300 block font-heading">
              The Guiding Axiom
            </span>
            <p>
              Every meaningful physical law is homogeneous in dimensions. If an equation violates dimensional homogeneity, it is definitively false; however, dimensional homogeneity alone does not guarantee physical truth (e.g. correct dimensionless coefficients or missing additive terms).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — CHECKING EQUATION CORRECTNESS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Application 1
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Checking the Dimensional Correctness of Equations
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          According to the <strong className="text-white">Principle of Homogeneity</strong>, two physical quantities can be equated, added, or subtracted only if they possess identical dimensions. To check an equation, evaluate the dimensions of each independent additive term on both the Left-Hand Side (LHS) and Right-Hand Side (RHS).
        </p>

        {/* Step-by-Step Example Walkthrough: v^2 = u^2 + 2as */}
        <div className="p-6 rounded-2xl bg-[#0B1024] border border-cyan-500/20 space-y-4 shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-cyan-500/20">
              Worked Verification Walkthrough
            </span>
            <span className="text-[12px] text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Dimensionally Consistent
            </span>
          </div>

          <h4 className="text-[16px] font-bold text-white font-heading">
            Third Equation of Motion: <span className="font-mono text-cyan-300">v² = u² + 2as</span>
          </h4>

          <div className="space-y-3 pt-2 text-[13.5px]">
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">Step 1: Evaluate LHS</span>
              <div
                className="font-mono text-cyan-200"
                dangerouslySetInnerHTML={{ __html: renderMath('[v^2] = [L T^{-1}]^2 = [L^2 T^{-2}]', false) }}
              />
            </div>

            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">Step 2: Evaluate First RHS Term (u²)</span>
              <div
                className="font-mono text-cyan-200"
                dangerouslySetInnerHTML={{ __html: renderMath('[u^2] = [L T^{-1}]^2 = [L^2 T^{-2}]', false) }}
              />
            </div>

            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">Step 3: Evaluate Second RHS Term (2as)</span>
              <p className="text-white/70 text-[12.5px]">
                The factor 2 is a pure dimensionless number: <span className="font-mono text-white/90">[2] = 1</span>.
              </p>
              <div
                className="font-mono text-cyan-200"
                dangerouslySetInnerHTML={{ __html: renderMath('[2 a s] = 1 \\times [L T^{-2}] \\times [L] = [L^2 T^{-2}]', false) }}
              />
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[13px] space-y-1">
              <span className="font-bold block">Conclusion:</span>
              <p>
                Since <span className="font-mono">[v²] = [u²] = [2as] = [L² T⁻²]</span>, all additive terms share identical dimensions. The equation is dimensionally correct.
              </p>
            </div>
          </div>
        </div>

        {/* Counter-Example: What Dimensional Homogeneity CANNOT catch */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-[13px] text-white/80 leading-relaxed">
            <span className="font-bold text-amber-300 block font-heading">
              Critical IISER IAT Trap: Dimensional Consistency vs Physical Correctness
            </span>
            <p>
              Consider the erroneous formula <span className="font-mono text-amber-200">v² = u² + 7as</span>. This formula is <strong>dimensionally consistent</strong> because the dimensionless number 7 has no dimensions, exactly like 2. Yet physically, it is completely wrong! Dimensional analysis detects dimensional blunders, but cannot verify numeric coefficients.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — DERIVING PHYSICAL RELATIONSHIPS                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Application 2
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deriving Relationships Between Physical Quantities
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          If we know the physical parameters on which a quantity depends, we can express the quantity as a product of powers of those parameters and solve for the unknown exponents by equating the powers of <span className="font-mono text-cyan-300">M, L, T</span> on both sides.
        </p>

        {/* Classic Pendulum Walkthrough Card */}
        <div className="p-6 rounded-2xl bg-[#0B1024] border border-cyan-500/20 space-y-4 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-cyan-500/20">
              Classic Derivation
            </span>
            <h4 className="text-[16px] font-bold text-white font-heading">
              Time Period of a Simple Pendulum: <span className="font-mono text-cyan-300">T ∝ mᵃ lᵇ gᶜ</span>
            </h4>
          </div>

          <p className="text-[13px] text-white/75 leading-relaxed">
            Suppose the time period <span className="font-mono text-white/90">T</span> depends on: (1) mass of bob <span className="font-mono text-white/90">m</span>, (2) effective length <span className="font-mono text-white/90">l</span>, and (3) acceleration due to gravity <span className="font-mono text-white/90">g</span>.
          </p>

          <div className="space-y-3 text-[13.5px]">
            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">1. Formulate Hypothesis</span>
              <div
                className="font-mono text-cyan-200"
                dangerouslySetInnerHTML={{ __html: renderMath('T = k \\cdot m^a \\cdot l^b \\cdot g^c \\quad (k = \\text{dimensionless constant})', false) }}
              />
            </div>

            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">2. Substitute Dimensional Formulae</span>
              <div
                className="font-mono text-cyan-200"
                dangerouslySetInnerHTML={{ __html: renderMath('[M^0 L^0 T^1] = [M]^a \\cdot [L]^b \\cdot [L T^{-2}]^c = [M^a L^{b+c} T^{-2c}]', false) }}
              />
            </div>

            <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block text-[12px]">3. Equate Exponents of M, L, T</span>
              <ul className="list-disc list-inside space-y-1 text-white/80 font-mono text-[13px]">
                <li>For M: <span className="text-cyan-300">a = 0</span> (Time period does NOT depend on bob mass!)</li>
                <li>For T: <span className="text-cyan-300">-2c = 1 ⟹ c = -½</span></li>
                <li>For L: <span className="text-cyan-300">b + c = 0 ⟹ b - ½ = 0 ⟹ b = ½</span></li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold font-heading text-[13px]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Derived Scaling Law:</span>
              </div>
              <div
                className="text-white font-mono font-bold text-[15px]"
                dangerouslySetInnerHTML={{ __html: renderMath('T = k \\sqrt{\\frac{l}{g}} \\quad (\\text{Experimentally } k = 2\\pi)', false) }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — FINDING UNKNOWN EXPONENTS / POWERS                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Application 3
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deducing Exponents & Unknown Dimensions in Complex Relations
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          In advanced IISER IAT questions, you are often given a transcendental function (trigonometric, exponential, or logarithmic) or an equation involving unknown physical constants, and asked to find their powers or dimensions.
        </p>

        {/* 2 Important Exponent Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/20 space-y-3">
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-cyan-500/20">
              Rule 1: Transcendental Arguments
            </span>
            <h4 className="text-[15px] font-bold text-white font-heading">
              Arguments Must Be Dimensionless
            </h4>
            <p className="text-[13px] text-white/70 leading-relaxed">
              Functions like <span className="font-mono text-cyan-300">sin(θ)</span>, <span className="font-mono text-cyan-300">cos(ωt)</span>, <span className="font-mono text-cyan-300">e^(αt)</span>, and <span className="font-mono text-cyan-300">ln(kx)</span> only accept pure numbers as inputs.
            </p>
            <div
              className="p-2.5 rounded-xl bg-[#070A18] text-cyan-300 font-mono text-[12.5px] border border-white/5"
              dangerouslySetInnerHTML={{ __html: renderMath('y = A \\sin(k x - \\omega t) \\implies [k x] = 1 \\implies [k] = [L^{-1}], \\; [\\omega] = [T^{-1}]', false) }}
            />
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-violet-500/20 space-y-3">
            <span className="px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-violet-500/20">
              Rule 2: Exponent Dimensionlessness
            </span>
            <h4 className="text-[15px] font-bold text-white font-heading">
              Exponents Themselves Are Dimensionless
            </h4>
            <p className="text-[13px] text-white/70 leading-relaxed">
              Any power <span className="font-mono text-violet-300">x^y</span> or exponential term <span className="font-mono text-violet-300">e^(−α·t)</span> requires that the exponent <span className="font-mono text-violet-300">α·t</span> have dimension <span className="font-mono text-violet-300">[M⁰ L⁰ T⁰] = 1</span>.
            </p>
            <div
              className="p-2.5 rounded-xl bg-[#070A18] text-violet-300 font-mono text-[12.5px] border border-white/5"
              dangerouslySetInnerHTML={{ __html: renderMath('P = P_0 e^{-\\alpha h} \\implies [\\alpha h] = 1 \\implies [\\alpha] = [L^{-1}]', false) }}
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — SYSTEMATIC UNIT CONVERSIONS VIA DIMENSIONS             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Application 4
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Systematic Unit Conversion Formula
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          The numerical value <span className="font-mono text-white/90">n</span> of a physical quantity varies inversely with the size of the unit <span className="font-mono text-white/90">u</span>, such that the total magnitude remains invariant: <span className="font-mono text-cyan-300">Q = n₁ u₁ = n₂ u₂</span>.
        </p>

        {/* Master Conversion Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-heading block">
            General Unit Conversion Equation
          </span>
          <div
            className="text-white font-mono text-[15px] sm:text-[18px] font-bold overflow-x-auto py-2 text-center"
            dangerouslySetInnerHTML={{
              __html: renderMath('n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c', true)
            }}
          />
          <div className="p-3 rounded-xl bg-[#0B1228] border border-white/5 text-[12.5px] text-white/80 space-y-1.5">
            <div className="font-semibold text-cyan-300 font-heading text-[12px] uppercase tracking-wide">
              Ratio Direction &amp; Variable Definitions:
            </div>
            <div className="text-[12px] leading-relaxed">
              • <strong className="text-white">Ratio Direction:</strong> Old / original base unit sizes (<span className="font-mono text-cyan-300">M₁, L₁, T₁</span>) are divided by new / target base unit sizes (<span className="font-mono text-violet-300">M₂, L₂, T₂</span>).
            </div>
            <div className="text-[12px] leading-relaxed">
              • <span className="font-mono text-white">n₁</span>: Numerical value in the original / given system.
            </div>
            <div className="text-[12px] leading-relaxed">
              • <span className="font-mono text-white">n₂</span>: Numerical value in the target / desired system.
            </div>
            <div className="text-[12px] leading-relaxed">
              • <span className="font-mono text-white">a, b, c</span>: Dimensional exponents of mass, length, and time for the physical quantity: <span className="font-mono text-emerald-300">[Mᵃ Lᵇ Tᶜ]</span>.
            </div>
          </div>
        </div>

        {/* Systematic Conversion Cards from UNIT_CONVERSIONS_DATA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {UNIT_CONVERSIONS_DATA.map((conv) => (
            <div
              key={conv.id}
              className="p-5 rounded-2xl bg-[#0B1024] border border-white/10 hover:border-cyan-500/30 transition-all space-y-3"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                  {conv.quantity}
                </span>
                <div
                  className="text-white font-mono font-bold text-[14px]"
                  dangerouslySetInnerHTML={{ __html: renderMath(conv.dimensionLatex, false) }}
                />
              </div>

              <div className="p-2.5 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
                <span className="text-[10.5px] uppercase tracking-wider text-white/40 block">Conversion Factor</span>
                <span className="font-mono text-emerald-300 font-bold text-[13px] block">
                  {conv.conversionFactor}
                </span>
              </div>

              <div className="space-y-1 pt-1">
                <span className="text-[11px] font-semibold text-white/50 block">Step-by-Step Logic:</span>
                <ul className="space-y-1 text-[12px] text-white/70">
                  {conv.stepByStepDerivation.slice(0, 3).map((st, i) => (
                    <li key={i} className="leading-snug">• {st}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — THE 6 MANDATORY LIMITATIONS                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • Critical Boundaries
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The 6 Mandatory Limitations of Dimensional Analysis
        </h3>

        <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
          In competitive entrance exams like the IISER Aptitude Test and JEE, questions frequently test your knowledge of where dimensional analysis <strong className="text-rose-400">FAILS</strong>. You must memorize these six strict limitations.
        </p>

        {/* 6 Limitations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIX_LIMITATIONS.map((lim) => (
            <div
              key={lim.id}
              className="p-5 rounded-2xl bg-[#0B1024] border border-white/10 hover:border-rose-500/30 transition-all space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-rose-500/10 text-rose-400 font-bold text-[12px] flex items-center justify-center shrink-0 border border-rose-500/20 font-mono">
                  {String(lim.number).padStart(2, '0')}
                </span>
                <h4 className="text-[14.5px] font-bold text-white font-heading">
                  {lim.title}
                </h4>
              </div>

              <p className="text-[13px] text-white/75 leading-relaxed">
                {lim.summary}
              </p>

              <div className="p-3 rounded-xl bg-[#070A18] border border-white/5 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                  Concrete Example
                </span>
                <p className="text-[12.5px] text-white/90">
                  {lim.concreteExample}
                </p>
                {lim.exampleLatex && (
                  <div
                    className="font-mono text-cyan-300 text-[12.5px] pt-1"
                    dangerouslySetInnerHTML={{ __html: renderMath(lim.exampleLatex, false) }}
                  />
                )}
              </div>

              <div className="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[11.5px] text-amber-200/90 leading-tight">
                  <strong className="text-amber-300">Exam Insight:</strong> {lim.whyItMattersInIat}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — SOLVED APPLICATIONS & WORKED DERIVATIONS               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Step-by-Step Solved Applications
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Mastering Dimensional Derivations & Checks
          </h3>
          <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
            Study these step-by-step solved derivations. Notice how each solution defines physical assumptions, sets up simultaneous equations for powers of M, L, and T, resolves exponents, and explicitly contrasts what dimensional analysis proves versus what it cannot prove.
          </p>
        </div>

        {/* 4 Core + 3 Expandable Solved Examples Accordion */}
        <AnalysisSolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FINAL CHAPTER REVISION & SYNTHESIS                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="dim-ana-sec-08" className="space-y-8 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Final Revision & Synthesis
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Chapter 01 Synthesis: Units, Measurements & Dimensions
            </h3>
            <p className="text-[13.5px] sm:text-[14px] text-white/70 leading-relaxed">
              Congratulations on reaching the final concept of Chapter 01! Review these high-yield takeaways and rapid exam cheat-sheet before transitioning to practice questions.
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANALYSIS_REVISION_SUMMARY.keyTakeaways.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#070A16] border border-white/5 space-y-1.5">
                <h4 className="text-[13.5px] font-bold text-cyan-300 font-heading">
                  {item.title}
                </h4>
                <p className="text-[12.5px] text-white/70 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>

          {/* Rapid Exam Cheat Sheet */}
          <div className="space-y-3 pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Rapid Exam Cheat Sheet
            </span>
            <div className="space-y-1.5">
              <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
                <span>← Swipe table horizontally →</span>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070A16]">
                <table className="w-full min-w-[540px] text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/70">
                    <th className="p-3 font-semibold font-heading">Application</th>
                    <th className="p-3 font-semibold font-heading">Methodology</th>
                    <th className="p-3 font-semibold font-heading">Standard IAT Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {ANALYSIS_REVISION_SUMMARY.rapidCheatSheet.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-medium text-cyan-300">{row.application}</td>
                      <td className="p-3 font-mono text-[12px]">{row.methodology}</td>
                      <td className="p-3 text-white/70">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          </div>

          {/* Complete Module 05 Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-white font-heading">
                  {isCompleted
                    ? COMPLETION_LABELS.moduleCompleted
                    : hasNextConcept
                    ? 'Complete Module 05: Dimensional Analysis'
                    : 'Final module of Chapter 01'}
                </h4>
                <p className="text-[12.5px] text-emerald-200/80">
                  {isCompleted
                    ? hasNextConcept
                      ? 'Module 05 completed! Continue to Module 06 — Measurement Errors & Error Propagation.'
                      : 'You have completed this reading module in Units, Measurements & Error Analysis. Check your chapter summary below to take the chapter quiz.'
                    : hasNextConcept
                    ? 'Mark Module 05 complete, then advance to Measurement Errors & Error Propagation.'
                    : 'You have reached the concluding module of Chapter 01. Mark this module complete to finish reading.'}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <ModuleCompletionButton
                isCompleted={isCompleted}
                onToggle={onToggleComplete}
                variant="banner"
              />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
            {hasPrevConcept && onPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: Dimensional Formulae and Equations</span>
              </button>
            )}

            {hasNextConcept && onNextConcept ? (
              <button
                onClick={onNextConcept}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Measurement Errors &amp; Propagation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <a
                href="/chapter2.html"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-extrabold text-[13px] font-heading transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next Chapter: Ch 02 • Motion in a Straight Line</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
