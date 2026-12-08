import React, { useState } from 'react';
import {
  Presentation,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
  BookOpen,
  Sigma,
  AlertTriangle,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import katex from 'katex';

interface SlideItem {
  id: number;
  category: string;
  title: string;
  subtitle: string;
  latex?: string;
  bullets: string[];
  examTip: string;
}

const SLIDES_DATA: SlideItem[] = [
  {
    id: 1,
    category: 'Concept 01',
    title: 'Physical Quantities & Principle of Measurement',
    subtitle: 'Numerical Value (n) is Inversely Proportional to Unit Size (u)',
    latex: 'Q = n_1 u_1 = n_2 u_2 \\implies n \\propto \\frac{1}{u}',
    bullets: [
      'A physical quantity Q is represented as the product of its numerical value (n) and unit (u).',
      'The magnitude of a physical quantity remains invariant regardless of the system of units chosen.',
      'Larger unit -> smaller numerical value (e.g. 1 m = 100 cm; unit increased 100x -> number dropped 100x).'
    ],
    examTip: 'Remember: In unit conversion questions, always verify n₁u₁ = n₂u₂.'
  },
  {
    id: 2,
    category: 'Concept 02',
    title: 'SI System: 7 Base Units & 2 Supplementary Units',
    subtitle: 'Radian & Steradian: Dimensionless yet Possessing Units',
    latex: '[\\text{Plane Angle}] = [\\text{Solid Angle}] = [M^0 L^0 T^0]',
    bullets: [
      '7 Base Units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).',
      'Supplementary Units: Plane Angle (radian, rad) and Solid Angle (steradian, sr).',
      'CRITICAL TRAP: All dimensional physical quantities have units, but NOT all quantities with units have dimensions (e.g. angle).'
    ],
    examTip: 'Can a quantity have units without dimensions? YES (rad, sr). Can a quantity have dimensions without units? NO.'
  },
  {
    id: 3,
    category: 'Concept 03',
    title: 'Dimensional Analysis & The Homogeneity Principle',
    subtitle: 'Only Quantities with Identical Dimensions Can Be Added or Subtracted',
    latex: '[\\text{LHS}] = [\\text{RHS}], \\quad [A] = [B] = [C] \\; \\text{in} \\; A = B + C',
    bullets: [
      'Homogeneity: If X = A + B, then [X] = [A] = [B]. Terms added or subtracted must be dimensionally identical.',
      'Arguments of transcendental functions (sin, cos, log, exp) MUST be dimensionless.',
      'Limitation: Dimensional analysis cannot determine numerical constants (like 2π, 1/2) or derive formulas involving addition.'
    ],
    examTip: 'In y = A sin(ωt - kx), both (ωt) and (kx) are dimensionless -> [ω] = [T⁻¹] and [k] = [L⁻¹].'
  },
  {
    id: 4,
    category: 'Concept 04',
    title: 'Significant Figures & Precise Rounding Rules',
    subtitle: 'Addition vs Multiplication: Two Entirely Different Rules',
    latex: 'N = m \\times 10^k \\quad (1 \\le m < 10)',
    bullets: [
      'Leading zeros are NEVER significant (0.0052 has 2 sig figs).',
      'Zeros between non-zero digits are always significant (5002 has 4 sig figs).',
      'Addition/Subtraction: Answer rounded to the LEAST NUMBER OF DECIMAL PLACES.',
      'Multiplication/Division: Answer rounded to the LEAST NUMBER OF SIGNIFICANT FIGURES.'
    ],
    examTip: 'Never count significant figures when adding; count decimal places instead!'
  },
  {
    id: 5,
    category: 'Concept 05',
    title: 'Error Propagation & Uncertainty Combination',
    subtitle: 'The Universal Rule: Uncertainties Always Add in Worst-Case Analysis',
    latex: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}',
    bullets: [
      'Sum and Difference: ΔZ = ΔA + ΔB (Errors never subtract even when subtracting numbers!).',
      'Product and Quotient: Fractional errors add: ΔZ/Z = ΔA/A + ΔB/B.',
      'Power Rule: The exponent multiplies the relative error, regardless of sign: %Δ(Aᵖ) = p · %ΔA.'
    ],
    examTip: 'In Z = A - B, absolute errors ADD: ΔZ = ΔA + ΔB. Subtracting errors is an automatic zero.'
  },
  {
    id: 6,
    category: 'Concept 06',
    title: 'Vernier Calipers & Micrometer Screw Gauge',
    subtitle: 'Least Count and Zero Error Corrections',
    latex: '\\text{True Reading} = \\text{Observed} - (\\pm \\text{Zero Error})',
    bullets: [
      'Vernier Caliper LC = 1 MSD - 1 VSD (usually 0.1 mm or 0.01 cm).',
      'Screw Gauge LC = Pitch / Total Circular Divisions (usually 0.01 mm).',
      'Positive Zero Error: Zero mark is to the right / ahead -> SUBTRACT it from reading.',
      'Negative Zero Error: Zero mark is to the left / behind -> ADD it to reading.'
    ],
    examTip: 'True = Observed - (Zero error with sign). Example: 3.42 - (-0.04) = 3.46 mm.'
  }
];

export function SlidesTab() {
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const slide = SLIDES_DATA[currentSlideIdx];

  const renderKatex = (latex: string) => {
    try {
      return { __html: katex.renderToString(latex, { throwOnError: false, displayMode: true }) };
    } catch {
      return { __html: latex };
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ── Slide Header & Counter ───────────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0C1022] border border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Presentation className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-bold text-white font-heading">
            Executive Study Slides
          </span>
          <span className="text-xs text-white/40">
            (Slide {currentSlideIdx + 1} of {SLIDES_DATA.length})
          </span>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentSlideIdx((prev) => Math.max(0, prev - 1))}
            disabled={currentSlideIdx === 0}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentSlideIdx((prev) => Math.min(SLIDES_DATA.length - 1, prev + 1))}
            disabled={currentSlideIdx === SLIDES_DATA.length - 1}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Active 16:9 Slide Presentation Card ───────────────────────────── */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#121633] via-[#0D1026] to-[#080B1C] border border-cyan-500/30 shadow-[0_10px_40px_rgba(0,0,0,0.6)] space-y-6 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-heading">
              {slide.category}
            </span>
            <span className="text-[11px] font-mono text-white/40">
              IAT High Yield 2027
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight font-heading leading-tight">
            {slide.title}
          </h2>

          <p className="text-[13px] sm:text-[14px] text-cyan-200/80 font-medium">
            {slide.subtitle}
          </p>

          {slide.latex && (
            <div
              className="p-4 rounded-2xl bg-black/40 border border-cyan-500/20 text-cyan-300 overflow-x-auto shadow-inner"
              dangerouslySetInnerHTML={renderKatex(slide.latex)}
            />
          )}

          <div className="space-y-2 pt-2">
            {slide.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-2.5 text-[13px] text-white/80 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Footer with Exam Tip */}
        <div className="relative z-10 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5 text-[12px] text-amber-300 mt-4">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
          <span><strong>Exam Tip:</strong> {slide.examTip}</span>
        </div>
      </div>

      {/* ── Slide Progress Indicator Dots ─────────────────────────────────── */}
      <div className="flex items-center justify-center gap-2 pt-2">
        {SLIDES_DATA.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlideIdx(i)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentSlideIdx === i
                ? 'w-8 bg-cyan-400 shadow-sm shadow-cyan-400/50'
                : 'w-2 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
