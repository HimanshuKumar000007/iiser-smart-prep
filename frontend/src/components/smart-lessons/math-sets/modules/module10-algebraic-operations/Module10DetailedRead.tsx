import React from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  AlertTriangle,
  Lightbulb,
  Table,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Layers,
  Calculator
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { FunctionAlgebraExplorer } from './FunctionAlgebraExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module10DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_10_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm10-ex-1',
    number: 1,
    title: 'Finding the Intersection Domain of Real Radical Functions',
    category: 'Domain Algebra',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Let $f(x) = \\sqrt{x - 2}$ and $g(x) = \\sqrt{9 - x^2}$. Find: (i) $(f + g)(x)$, (ii) $(f / g)(x)$, and write down their respective natural domains.',
    givenData: ['$f(x) = \\sqrt{x - 2}$', '$g(x) = \\sqrt{9 - x^2}$'],
    requiredResult: 'Formulas and domains of sum and quotient functions.',
    formulaUsed: '\\text{Dom}(f + g) = \\text{Dom}(f) \\cap \\text{Dom}(g), \\quad \\text{Dom}(f/g) = (\\text{Dom}(f) \\cap \\text{Dom}(g)) \\setminus \\{x \\mid g(x) = 0\\}',
    stepByStep: [
      {
        step: 'Determine the domain of f(x)',
        explanation: 'We require the radicand to be non-negative: $x - 2 \\ge 0 \\implies x \\ge 2$. Thus $\\text{Dom}(f) = [2, \\infty)$.',
        math: '\\text{Dom}(f) = [2, \\infty)',
      },
      {
        step: 'Determine the domain of g(x)',
        explanation: 'We require $9 - x^2 \\ge 0 \\implies x^2 \\le 9 \\implies -3 \\le x \\le 3$. Thus $\\text{Dom}(g) = [-3, 3]$.',
        math: '\\text{Dom}(g) = [-3, 3]',
      },
      {
        step: 'Compute the intersection domain for (f + g)',
        explanation: 'The common domain is the intersection of both individual domains: $[2, \\infty) \\cap [-3, 3] = [2, 3]$.',
        math: '(f + g)(x) = \\sqrt{x - 2} + \\sqrt{9 - x^2}, \\quad \\text{Dom}(f + g) = [2, 3]',
      },
      {
        step: 'Compute the quotient domain for (f / g)',
        explanation: 'For the quotient $(f / g)(x) = \\frac{\\sqrt{x - 2}}{\\sqrt{9 - x^2}}$, we must also exclude points where the denominator $g(x) = 0$. Since $9 - x^2 = 0$ at $x = 3$ (and $x = -3$, outside the intersection), we exclude $x = 3$:',
        math: '\\text{Dom}(f/g) = [2, 3)',
      },
    ],
    finalAnswer: '(i) $(f + g)(x) = \\sqrt{x-2} + \\sqrt{9-x^2}$ with domain $[2, 3]$. (ii) $(f/g)(x) = \\frac{\\sqrt{x-2}}{\\sqrt{9-x^2}}$ with domain $[2, 3)$.',
    verificationReasoning: 'At $x = 3$, $g(3) = 0$. Division by zero is undefined, converting the right closed boundary into an open boundary $[2, 3)$.',
    commonTrapCallout: 'Remember that algebraic simplification cannot resurrect points where the denominator was zero in the original formula.',
  },
  {
    id: 'm10-ex-2',
    number: 2,
    title: 'Algebraic Simplification and Removable Discontinuities',
    category: 'Rational Functions',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Let $f(x) = x^2 - 1$ and $g(x) = x - 1$. Define $h(x) = (f/g)(x)$. Is $h(x)$ identical to the polynomial function $p(x) = x + 1$ on $\\mathbb{R}$?',
    givenData: ['$f(x) = x^2 - 1$', '$g(x) = x - 1$', '$h(x) = f(x)/g(x)$', '$p(x) = x + 1$'],
    requiredResult: 'Evaluate function equality $h = p$.',
    stepByStep: [
      {
        step: 'Analyze the domain of h(x)',
        explanation: 'By definition of quotient: $h(x) = \\frac{x^2 - 1}{x - 1}$. The denominator cannot be zero: $x - 1 \\ne 0 \\implies x \\ne 1$. Therefore, the domain of $h$ is strictly $\\mathbb{R} \\setminus \\{1\\}$.',
        math: '\\text{Dom}(h) = \\mathbb{R} \\setminus \\{1\\}',
      },
      {
        step: 'Analyze the domain of p(x)',
        explanation: 'The polynomial function $p(x) = x + 1$ is defined for all real numbers without restriction:',
        math: '\\text{Dom}(p) = \\mathbb{R}',
      },
      {
        step: 'Apply the definition of set equality for functions',
        explanation: 'Two functions $f$ and $g$ are equal IF AND ONLY IF: (1) $\\text{Dom}(f) = \\text{Dom}(g)$, and (2) $f(x) = g(x)$ for all $x$ in that domain. Since $\\text{Dom}(h) \\ne \\text{Dom}(p)$, the functions are NOT identical.',
      },
    ],
    finalAnswer: 'No, $h(x) \\ne p(x)$. The function $h(x)$ has a removable hole (discontinuity) at $x = 1$, whereas $p(x)$ is continuous everywhere on $\\mathbb{R}$.',
    verificationReasoning: '$h(1)$ is undefined ($0/0$), whereas $p(1) = 2$. Two functions cannot be equal if they differ on any input value or domain.',
    commonTrapCallout: 'Do not blindly cancel $(x-1)$ without noting the domain restriction $x \\ne 1$! This is a classic IISER IAT trap.',
  },
  {
    id: 'm10-ex-3',
    number: 3,
    title: 'Distinguishing Product of Functions from Function Composition',
    category: 'Product vs Composition',
    difficulty: 'Medium',
    isCore: false,
    problem: 'Let $f(x) = x + 2$ and $g(x) = x^2$. Calculate: (i) $(f \\cdot g)(x)$, (ii) $(f \\circ g)(x)$, (iii) $(g \\circ f)(x)$, and compare their degrees and values at $x = 2$.',
    givenData: ['$f(x) = x + 2$', '$g(x) = x^2$'],
    requiredResult: 'Evaluate product vs compositions and compute values at $x = 2$.',
    stepByStep: [
      {
        step: 'Compute the product (f · g)(x)',
        explanation: 'Multiply the output values of $f$ and $g$:',
        math: '(f \\cdot g)(x) = f(x)g(x) = (x + 2)(x^2) = x^3 + 2x^2 \\quad (\\text{Cubic, degree 3})',
      },
      {
        step: 'Compute composition (f ∘ g)(x)',
        explanation: 'Substitute $g(x)$ into $f$:',
        math: '(f \\circ g)(x) = f(g(x)) = x^2 + 2 \\quad (\\text{Quadratic, degree 2})',
      },
      {
        step: 'Compute composition (g ∘ f)(x)',
        explanation: 'Substitute $f(x)$ into $g$:',
        math: '(g \\circ f)(x) = g(f(x)) = (x + 2)^2 = x^2 + 4x + 4 \\quad (\\text{Quadratic, degree 2})',
      },
      {
        step: 'Evaluate at x = 2',
        explanation: '$(f \\cdot g)(2) = 2^3 + 2(2^2) = 8 + 8 = 16$. $(f \\circ g)(2) = 2^2 + 2 = 6$. $(g \\circ f)(2) = (2 + 2)^2 = 16$.',
      },
    ],
    finalAnswer: '$(f \\cdot g)(x) = x^3 + 2x^2$, $(f \\circ g)(x) = x^2 + 2$, $(g \\circ f)(x) = (x+2)^2$. At $x = 2$, $(fg)(2) = 16$ while $(f \\circ g)(2) = 6$.',
    verificationReasoning: 'Product multiplies values; composition chains transformations. They are completely distinct mathematical concepts.',
    commonTrapCallout: 'Notice that while $(f \\cdot g)(2) = 16$ coincides with $(g \\circ f)(2) = 16$ at $x = 2$, their formulas $x^3+2x^2$ and $x^2+4x+4$ are entirely different functions!',
  },
];

export const Module10DetailedRead: React.FC<Module10DetailedReadProps> = ({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = false,
}) => {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* ── HERO HEADER ─────────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 10 • Real Function Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Algebraic Operations on Real-Valued Functions
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From pointwise sums <span className="font-mono text-cyan-300">(f + g)(x)</span>, differences, products, and quotients to common domain intersections <InlineMath math="\text{Dom}(f) \cap \text{Dom}(g)" /> and denominator zero-exclusion laws.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Real-Valued Functions
            </span>
            <span className="flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-cyan-400" />
              Pointwise Operations
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Domain Intersections
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01-05 — ALGEBRAIC OPERATIONS                                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod10-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01–05 • Pointwise Function Operations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Addition, Subtraction, Multiplication, and Division
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            A function <InlineMath math="f: A \to \mathbb{R}" /> is called a <strong>real-valued function</strong> if its codomain is a subset of the real numbers <InlineMath math="\mathbb{R}" />. If its domain <InlineMath math="A" /> is also a subset of <InlineMath math="\mathbb{R}" />, it is called a <strong>real function</strong>.
          </p>

          <p>
            Let <InlineMath math="f, g: A \subseteq \mathbb{R} \to \mathbb{R}" />. We define arithmetic operations pointwise for every valid real input <InlineMath math="x" />:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-1.5">
              <span className="text-cyan-400 font-bold block uppercase font-sans text-sm">Addition &amp; Subtraction</span>
              <p className="text-white py-0.5">(f + g)(x) = f(x) + g(x)</p>
              <p className="text-white py-0.5">(f - g)(x) = f(x) - g(x)</p>
              <p className="text-white/60 font-sans text-[11.5px]">Defined on the intersection of their domains.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-1.5">
              <span className="text-amber-400 font-bold block uppercase font-sans text-sm">Multiplication &amp; Division</span>
              <p className="text-white py-0.5">(fg)(x) = f(x)g(x)</p>
              <p className="text-white py-0.5">(f/g)(x) = f(x) / g(x), \quad g(x) \ne 0</p>
              <p className="text-white/60 font-sans text-[11.5px]">Division requires excluding all roots of g(x).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — DOMAIN LAWS                                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod10-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • The Law of Domain Intersections
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Does Every Operation Require Dom(f) ∩ Dom(g)?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            To compute <InlineMath math="f(x) + g(x)" />, both individual values <InlineMath math="f(x)" /> and <InlineMath math="g(x)" /> must exist as genuine real numbers. If an input <InlineMath math="x" /> lies outside the domain of either function, the combined operation is instantly meaningless and undefined:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-3 shadow-xl">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Universal Domain Intersection Theorems
            </span>
            <div className="text-sm sm:text-base font-mono text-cyan-200 font-bold space-y-1">
              <BlockMath math="\text{Dom}(f \pm g) = \text{Dom}(f) \cap \text{Dom}(g)" />
              <BlockMath math="\text{Dom}(f \cdot g) = \text{Dom}(f) \cap \text{Dom}(g)" />
              <BlockMath math="\text{Dom}(f / g) = (\text{Dom}(f) \cap \text{Dom}(g)) \setminus \{x \mid g(x) = 0\}" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod10-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <FunctionAlgebraExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod10-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_10_EXAMPLES}
          title="Mastering Real Function Algebra & Domain Calculations"
          subtitle="Study these 3 rigorous instructional solutions covering radical domain intersections, removable discontinuities in rational quotients, and the product vs composition distinction."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 10 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod10-sec-10" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 10 • Common Traps &amp; Module Synthesis
          </h2>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border-l-4 border-l-amber-500 border border-amber-500/25 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
              Exam Traps to Avoid
            </span>
          </div>
          <ul className="space-y-2 text-[13px] text-white/90 leading-relaxed list-disc pl-5">
            <li>
              <strong>Trap 1:</strong> Simplifying <InlineMath math="\frac{x^2 - 1}{x - 1} = x + 1" /> and then declaring its domain to be <InlineMath math="\mathbb{R}" />. It is NOT defined at <InlineMath math="x = 1" />!
            </li>
            <li>
              <strong>Trap 2:</strong> Assuming <InlineMath math="\text{Dom}(f + g) = \text{Dom}(f) \cup \text{Dom}(g)" />. It is an INTERSECTION <InlineMath math="\cap" />, because BOTH functions must be computed.
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing the product <InlineMath math="(fg)(x) = f(x)g(x)" /> with composition <InlineMath math="(f \circ g)(x) = f(g(x))" />.
            </li>
          </ul>
        </div>

        {/* Completion Action Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-white/50'
            }`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                {isCompleted ? 'Module 10 Completed' : "You've finished Module 10."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 11: Important Types of Real-Valued Functions.'
                  : 'Mark complete to update your overall chapter progress.'}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center sm:justify-end">
            <button
              onClick={onToggleComplete}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5">
          {hasPrevConcept && onPrevConcept ? (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous: Module 09</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 11 • Special Function Families</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
