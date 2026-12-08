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
  Repeat
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { CompositionInverseExplorer } from './CompositionInverseExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module09DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_09_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm9-ex-1',
    number: 1,
    title: 'Comparing Function Compositions (f ∘ g)(x) and (g ∘ f)(x)',
    category: 'Composition',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Let $f(x) = 2x + 1$ and $g(x) = x^2 - 2$ for all $x \\in \\mathbb{R}$. (i) Find $(f \\circ g)(x)$. (ii) Find $(g \\circ f)(x)$. (iii) Find $(f \\circ f)(2)$. (iv) Verify whether $f \\circ g = g \\circ f$.',
    givenData: ['$f(x) = 2x + 1$', '$g(x) = x^2 - 2$'],
    requiredResult: 'Formulas for $(f \\circ g)(x)$, $(g \\circ f)(x)$, value at $x = 2$, and commutativity check.',
    formulaUsed: '(f \\circ g)(x) = f(g(x))',
    stepByStep: [
      {
        step: 'Compute (f ∘ g)(x)',
        explanation: 'Substitute $g(x)$ into $f$ wherever $x$ appears:',
        math: '(f \\circ g)(x) = f(g(x)) = 2(g(x)) + 1 = 2(x^2 - 2) + 1 = 2x^2 - 4 + 1 = 2x^2 - 3',
      },
      {
        step: 'Compute (g ∘ f)(x)',
        explanation: 'Substitute $f(x)$ into $g$ wherever $x$ appears:',
        math: '(g \\circ f)(x) = g(f(x)) = (f(x))^2 - 2 = (2x + 1)^2 - 2 = 4x^2 + 4x + 1 - 2 = 4x^2 + 4x - 1',
      },
      {
        step: 'Compute (f ∘ f)(2)',
        explanation: 'First evaluate inner $f(2) = 2(2) + 1 = 5$. Then outer $f(5) = 2(5) + 1 = 11$.',
        math: '(f \\circ f)(2) = f(f(2)) = f(5) = 11',
      },
    ],
    finalAnswer: '(i) $(f \\circ g)(x) = 2x^2 - 3$, (ii) $(g \\circ f)(x) = 4x^2 + 4x - 1$, (iii) $(f \\circ f)(2) = 11$. Since $2x^2 - 3 \\ne 4x^2 + 4x - 1$, $f \\circ g \\ne g \\circ f$.',
    verificationReasoning: 'Function composition is associative but generally non-commutative ($f \\circ g \\ne g \\circ f$).',
    commonTrapCallout: 'Do not multiply the functions! $(f \\circ g)(x) \\ne f(x) \\cdot g(x)$. Composition means feeding the output of $g$ as the input into $f$.',
  },
  {
    id: 'm9-ex-2',
    number: 2,
    title: 'Algebraic Inverse Procedure for a Fractional Linear Function',
    category: 'Inverse Calculation',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Let $f: \\mathbb{R} - \\{5\\} \\to \\mathbb{R} - \\{2\\}$ be defined by $f(x) = \\frac{2x + 3}{x - 5}$. Find the inverse function $f^{-1}(x)$, specify its domain and range, and verify by composition that $f(f^{-1}(x)) = x$.',
    givenData: ['Bijection $f(x) = \\frac{2x + 3}{x - 5}$ on $\\mathbb{R} \\setminus \\{5\\} \\to \\mathbb{R} \\setminus \\{2\\}$'],
    requiredResult: 'Inverse function $f^{-1}(x)$ and composition verification.',
    stepByStep: [
      {
        step: 'Set y = f(x) and solve for x',
        explanation: 'Write $y = \\frac{2x + 3}{x - 5}$. Multiply both sides by $(x - 5)$:',
        math: 'y(x - 5) = 2x + 3 \\implies xy - 5y = 2x + 3',
      },
      {
        step: 'Collect all x terms on one side',
        explanation: 'Group terms with $x$ together and factor out $x$:',
        math: 'xy - 2x = 5y + 3 \\implies x(y - 2) = 5y + 3 \\implies x = \\frac{5y + 3}{y - 2}',
      },
      {
        step: 'Swap variables to formulate f⁻¹(x)',
        explanation: 'Replace $x$ with $f^{-1}(x)$ and $y$ with $x$:',
        math: 'f^{-1}(x) = \\frac{5x + 3}{x - 2}',
      },
      {
        step: 'Verify by composition: f(f⁻¹(x)) = x',
        explanation: 'Substitute $f^{-1}(x)$ into $f$:',
        math: 'f(f^{-1}(x)) = \\frac{2\\left(\\frac{5x+3}{x-2}\\right) + 3}{\\left(\\frac{5x+3}{x-2}\\right) - 5} = \\frac{10x + 6 + 3x - 6}{5x + 3 - 5x + 10} = \\frac{13x}{13} = x',
      },
    ],
    finalAnswer: '$f^{-1}(x) = \\frac{5x + 3}{x - 2}$, with Domain $\\mathbb{R} \\setminus \\{2\\}$ and Range $\\mathbb{R} \\setminus \\{5\\}$.',
    verificationReasoning: 'Notice that $\\text{Dom}(f^{-1}) = \\text{Range}(f) = \\mathbb{R} \\setminus \\{2\\}$ and $\\text{Range}(f^{-1}) = \\text{Dom}(f) = \\mathbb{R} \\setminus \\{5\\}$, adhering to inverse set duality.',
    commonTrapCallout: 'Remember that $f^{-1}(x) \\ne \\frac{1}{f(x)}$! The exponent $-1$ denotes functional inversion, NOT multiplicative reciprocal.',
  },
  {
    id: 'm9-ex-3',
    number: 3,
    title: 'Domain of a Composite Function with Real Radicals',
    category: 'Composition Domain',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Find the domain of $(f \\circ g)(x)$ where $f(x) = \\frac{1}{\\sqrt{x - 2}}$ and $g(x) = x^2 - 7$.',
    givenData: ['$f(x) = 1/\\sqrt{x - 2}$', '$g(x) = x^2 - 7$'],
    requiredResult: 'Exact domain $\\text{Dom}(f \\circ g)$ in interval notation.',
    formulaUsed: '\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) \\mid g(x) \\in \\text{Dom}(f)\\}',
    stepByStep: [
      {
        step: 'Determine the domain of the outer function f',
        explanation: 'For $f(x) = 1/\\sqrt{x - 2}$, the expression under the square root must be strictly positive (since it is in the denominator): $x - 2 > 0 \\implies x > 2$. Hence $\\text{Dom}(f) = (2, \\infty)$.',
        math: '\\text{Dom}(f) = (2, \\infty)',
      },
      {
        step: 'Determine the domain of the inner function g',
        explanation: 'Since $g(x) = x^2 - 7$ is a polynomial, its domain is all real numbers: $\\text{Dom}(g) = \\mathbb{R}$.',
      },
      {
        step: 'Set up the composition domain condition g(x) ∈ Dom(f)',
        explanation: 'We require $g(x) > 2$:',
        math: 'x^2 - 7 > 2 \\implies x^2 > 9 \\implies |x| > 3',
      },
      {
        step: 'Formulate the final interval',
        explanation: 'The inequality $|x| > 3$ splits into two unbounded rays: $x < -3$ or $x > 3$.',
        math: 'x \\in (-\\infty, -3) \\cup (3, \\infty)',
      },
    ],
    finalAnswer: '$\\text{Dom}(f \\circ g) = (-\\infty, -3) \\cup (3, \\infty)$.',
    verificationReasoning: 'Testing $x = 0$: $g(0) = -7$. Then $f(g(0)) = 1/\\sqrt{-7 - 2} = 1/\\sqrt{-9}$, which is undefined in $\\mathbb{R}$. Testing $x = 4$: $g(4) = 9 \\implies f(9) = 1/\\sqrt{7}$, which is well-defined.',
    commonTrapCallout: 'Never simply simplify $(f \\circ g)(x) = 1/\\sqrt{x^2 - 9}$ without checking domain restrictions on the inner function first!',
  },
];

export const Module09DetailedRead: React.FC<Module09DetailedReadProps> = ({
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
              Module 09 • Functional Operations
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 25 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Composition &amp; Inverse of Functions
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From pipeline evaluation <span className="font-mono text-cyan-300">(f \circ g)(x) = f(g(x))</span> and domain criteria to functional inversion <span className="font-mono text-cyan-300">f^{-1}(x)</span>, bijectivity prerequisites, and geometric reflection across <span className="font-mono text-cyan-300">y = x</span>.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Pipeline: (f ∘ g)(x)
            </span>
            <span className="flex items-center gap-1.5">
              <Repeat className="w-4 h-4 text-cyan-400" />
              Inverse f⁻¹(x) &amp; Bijectivity
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Reflection Across y = x
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01-04 — COMPOSITION & DOMAIN RESTRICTIONS                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod9-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01–04 • Function Composition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Combining Mappings: (f ∘ g)(x)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Let <InlineMath math="g: A \to B" /> and <InlineMath math="f: B \to C" /> be two functions. The <strong>composition</strong> of <InlineMath math="f" /> and <InlineMath math="g" />, written <InlineMath math="f \circ g" />, is the function from <InlineMath math="A" /> to <InlineMath math="C" /> defined by:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-sm sm:text-base font-bold">
            <BlockMath math="(f \circ g)(x) = f(g(x)) \quad \forall x \in A" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-amber-400 font-bold text-sm font-heading block">
                Order of Application Matters!
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                In <InlineMath math="f \circ g" />, the inner function <InlineMath math="g" /> is applied <strong>first</strong> to <InlineMath math="x" />, and the outer function <InlineMath math="f" /> is applied afterward. Therefore, in general:
              </p>
              <div className="text-center font-mono text-amber-300 text-xs py-1">
                <InlineMath math="f \circ g \neq g \circ f" /> {"(Non-Commutative)"}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold text-sm font-heading block">
                Composite Domain Requirement
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                An input <InlineMath math="x" /> can only enter <InlineMath math="f \circ g" /> if <InlineMath math="x \in \text{Dom}(g)" /> AND its intermediate output <InlineMath math="g(x)" /> is legally accepted by the outer function:
              </p>
              <div className="text-center font-mono text-cyan-300 text-xs py-1">
                <InlineMath math="\text{Dom}(f \circ g) = \{x \in \text{Dom}(g) \mid g(x) \in \text{Dom}(f)\}" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05-08 — INVERSE FUNCTIONS & SYMMETRY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod9-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05–08 • Functional Inversion &amp; Reflection
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Inverse Function f⁻¹(x) and Reflection Across y = x
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            If a function <InlineMath math="f: A \to B" /> is <strong>bijective</strong> (both one-one and onto), every element <InlineMath math="y \in B" /> has a unique preimage <InlineMath math="x \in A" />. We can therefore define the <strong>inverse function</strong> <InlineMath math="f^{-1}: B \to A" />:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Identity Composition Conditions
            </span>
            <div className="text-sm sm:text-base font-mono text-cyan-200 font-bold">
              <BlockMath math="f^{-1}(f(x)) = x \quad \forall x \in A, \quad \text{and} \quad f(f^{-1}(y)) = y \quad \forall y \in B" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2">
            <span className="text-amber-300 font-bold text-sm font-heading block">
              Geometric Symmetry: The y = x Mirror
            </span>
            <p className="text-[13px] text-white/80 leading-relaxed">
              If the ordered pair <InlineMath math="(a, b)" /> lies on the graph of <InlineMath math="y = f(x)" />, then by definition <InlineMath math="f(a) = b \iff f^{-1}(b) = a" />. Thus the point <InlineMath math="(b, a)" /> lies on the graph of <InlineMath math="y = f^{-1}(x)" />! Geometrically, swapping coordinates corresponds to an exact <strong>reflection across the diagonal line y = x</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod9-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <CompositionInverseExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 10 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod9-sec-10" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 10 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_09_EXAMPLES}
          title="Mastering Composition & Inverse Problems"
          subtitle="Study these 3 rigorous instructional solutions covering composition non-commutativity, fractional linear inverse calculations, and composite domain restrictions."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 11 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod9-sec-11" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 11 • Common Traps &amp; Module Synthesis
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
              <strong>Trap 1:</strong> Writing <InlineMath math="f^{-1}(x) = 1/f(x)" />. The reciprocal is <InlineMath math="(f(x))^{-1}" />, whereas <InlineMath math="f^{-1}(x)" /> is the inverse function.
            </li>
            <li>
              <strong>Trap 2:</strong> Evaluating <InlineMath math="(f \circ g)(x)" /> by applying <InlineMath math="f" /> first. Remember: the function adjacent to the input <InlineMath math="x" /> acts FIRST!
            </li>
            <li>
              <strong>Trap 3:</strong> Trying to invert a non-bijective function without domain restrictions. If <InlineMath math="f" /> is many-to-one, reversing arrows yields an illegal multi-valued relation!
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
                {isCompleted ? 'Module 09 Completed' : "You've finished Module 09."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 10: Algebraic Operations on Real-Valued Functions.'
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
              <span>Previous: Module 08</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 10 • Real Function Algebra</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
