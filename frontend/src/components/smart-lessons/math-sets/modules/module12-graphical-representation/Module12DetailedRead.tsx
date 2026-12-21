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
  TrendingUp,
  Award
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { FunctionGraphingStudio } from './FunctionGraphingStudio';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module12DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_12_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm12-ex-1',
    number: 1,
    title: 'Multi-Stage Sketching and Range of Nested Modulus Transformations',
    category: 'Graph Transformations',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Starting from the basic curve $y = |x|$, sketch the graph of $f(x) = ||x - 2| - 3|$ by applying a succession of elementary transformations. Determine its $x$-intercepts, $y$-intercept, and theoretical range.',
    givenData: ['Target function: $f(x) = ||x - 2| - 3|$', 'Base function: $y_0 = |x|$'],
    requiredResult: 'Ordered transformation pipeline, intercepts, and range.',
    formulaUsed: 'y_1 = |x - 2| \\to y_2 = |x - 2| - 3 \\to y_3 = ||x - 2| - 3|',
    stepByStep: [
      {
        step: 'Step 1: Horizontal Shift by 2 Units to the Right',
        explanation: 'Replace $x$ with $x - 2$ in the base function $y = |x|$. The vertex of the V-shape moves from $(0, 0)$ to $(2, 0)$.',
        math: 'y_1 = |x - 2| \\quad (\\text{vertex at } (2, 0))',
      },
      {
        step: 'Step 2: Vertical Shift Downwards by 3 Units',
        explanation: 'Subtract 3 from the function: $y_2 = |x - 2| - 3$. The entire V-curve shifts down by 3 units. The vertex moves to $(2, -3)$, dipping below the $x$-axis.',
        math: 'y_2 = |x - 2| - 3 \\quad (\\text{vertex at } (2, -3))',
      },
      {
        step: 'Step 3: Upward Modulus Fold on the Entire Curve',
        explanation: 'Taking the absolute value $y_3 = |y_2|$ reflects the portion that lies below the $x$-axis (where $y_2 < 0$) upward across the $x$-axis. The vertex at $(2, -3)$ flips to a local peak at $(2, 3)$, while the roots on the $x$-axis become sharp W-shaped cusps.',
        math: 'f(x) = ||x - 2| - 3|',
      },
      {
        step: 'Step 4: Calculate the x-intercepts and y-intercept',
        explanation: 'Set $f(x) = 0 \\implies ||x - 2| - 3| = 0 \\implies |x - 2| = 3 \\implies x - 2 = \\pm 3 \\implies x = 5$ or $x = -1$. For the $y$-intercept, set $x = 0$: $f(0) = ||0 - 2| - 3| = |2 - 3| = 1$.',
        math: 'x\\text{-intercepts: } \\{-1, 5\\}, \\quad y\\text{-intercept: } (0, 1)',
      },
      {
        step: 'Step 5: Determine the Range',
        explanation: 'Since the outer operator is an absolute value, $f(x) \\ge 0$ for all real $x$. The minimum value 0 is attained at $x = -1$ and $x = 5$. As $x \\to \\pm \\infty$, $f(x) \\to \\infty$. Therefore, the range is $[0, \\infty)$.',
        math: '\\text{Range}(f) = [0, \\infty)',
      },
    ],
    finalAnswer: '$x\\text{-intercepts: } \\{-1, 5\\}, \\; y\\text{-intercept: } (0, 1), \\; \\text{Range} = [0, \\infty)$',
  },
  {
    id: 'm12-ex-2',
    number: 2,
    title: 'Determining the Number of Real Roots Graphically',
    category: 'Curve Intersections',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Find the exact number of real solutions to the equation $x^2 - 4 = |x - 2|$ by treating it as an intersection of two graphical curves.',
    givenData: ['Equation: $x^2 - 4 = |x - 2|$', 'Decompose into: $y_1 = x^2 - 4$ and $y_2 = |x - 2|$'],
    requiredResult: 'Number of distinct intersection points in $\\mathbb{R}^2$.',
    formulaUsed: '\\text{Number of roots of } f(x) = g(x) \\equiv \\text{Number of intersection points of curves } y = f(x) \\text{ and } y = g(x)',
    stepByStep: [
      {
        step: 'Establish the Non-Negativity Domain Bound',
        explanation: 'Because $y_2 = |x - 2| \\ge 0$, any real intersection must satisfy $y_1 \\ge 0 \\implies x^2 - 4 \\ge 0 \\implies x \\in (-\\infty, -2] \\cup [2, \\infty)$.',
        math: 'x \\le -2 \\quad \\text{or} \\quad x \\ge 2',
      },
      {
        step: 'Analyze the Right Branch: x in [2, infty)',
        explanation: 'For $x \\ge 2$, $|x - 2| = x - 2$. The equation is $x^2 - 4 = x - 2 \\implies x^2 - x - 2 = 0 \\implies (x - 2)(x + 1) = 0$. Since $x \\ge 2$, the only valid solution in this branch is $x = 2$.',
        math: 'x = 2 \\; (\\text{Intersection point: } (2, 0))',
      },
      {
        step: 'Analyze the Left Branch: x in (-infty, -2]',
        explanation: 'For $x \\le -2$, $|x - 2| = -(x - 2) = 2 - x$. The equation is $x^2 - 4 = 2 - x \\implies x^2 + x - 6 = 0 \\implies (x + 3)(x - 2) = 0$. Since we are searching in $x \\le -2$, the candidate $x = -3$ satisfies the condition (while $x = 2$ was already counted).',
        math: 'x = -3 \\; (\\text{Intersection point: } (-3, 5))',
      },
      {
        step: 'Synthesize the Geometric Count',
        explanation: 'The upward-opening parabola $y = x^2 - 4$ intersects the V-shaped curve $y = |x - 2|$ at exactly two distinct real points: $(2, 0)$ and $(-3, 5)$.',
        math: '\\text{Total Real Solutions} = 2 \\quad (x \\in \\{-3, 2\\})',
      },
    ],
    finalAnswer: '$\\text{Total Real Solutions} = 2 \\quad (x \\in \\{-3, 2\\})$',
  },
  {
    id: 'm12-ex-3',
    number: 3,
    title: 'Testing Injectivity & Invertibility on a Piecewise Curve',
    category: 'Horizontal Line Test',
    difficulty: 'Hard',
    isCore: true,
    problem: 'A function $f: \\mathbb{R} \\to \\mathbb{R}$ is defined piecewise as:\n$$f(x) = \\begin{cases} 2x + 1, & x < 1 \\\\ x^2 + 2, & x \\ge 1 \\end{cases}$$\nBy analyzing its graphical properties, determine: (i) whether $f$ is injective (one-to-one), (ii) whether $f$ is surjective (onto $\\mathbb{R}$), and (iii) whether $f$ has an inverse.',
    givenData: [
      'Branch 1: $y = 2x + 1$ for $x < 1$',
      'Branch 2: $y = x^2 + 2$ for $x \\ge 1$',
      'Codomain: $\\mathbb{R}$'
    ],
    requiredResult: 'Classification of injectivity, surjectivity, and bijectivity.',
    formulaUsed: '\\text{Horizontal Line Test: } \\forall y_0, \\text{ number of intersections } \\le 1 \\implies \\text{Injective}; \\ge 1 \\implies \\text{Surjective}',
    stepByStep: [
      {
        step: 'Analyze the Range of Branch 1 (x < 1)',
        explanation: 'As $x$ increases from $-\\infty$ towards $1$, $y = 2x + 1$ is strictly increasing from $-\\infty$ towards $2(1) + 1 = 3$. Because $x < 1$ is strict, the upper endpoint is open: $y \\in (-\\infty, 3)$.',
        math: 'R_1 = (-\\infty, 3)',
      },
      {
        step: 'Analyze the Range of Branch 2 (x >= 1)',
        explanation: 'For $x \\ge 1$, $y = x^2 + 2$ starts at $x = 1$ with $y = 1^2 + 2 = 3$, and increases monotonically to $\\infty$ as $x \\to \\infty$. Thus $y \\in [3, \\infty)$.',
        math: 'R_2 = [3, \\infty)',
      },
      {
        step: 'Check Injectivity using Horizontal Lines',
        explanation: 'Both individual branches are strictly increasing ($f\'(x) = 2 > 0$ on $(-\\infty, 1)$ and $f\'(x) = 2x > 0$ on $[1, \\infty)$). Furthermore, the ranges $R_1 = (-\\infty, 3)$ and $R_2 = [3, \\infty)$ are completely disjoint: $R_1 \\cap R_2 = \\emptyset$. Thus, no horizontal line $y = y_0$ can intersect both branches simultaneously. Every horizontal line intersects the graph at at most one point.',
        math: '\\text{Horizontal Line Test satisfied with } \\le 1 \\text{ hit everywhere} \\implies f \\text{ is Injective}',
      },
      {
        step: 'Check Surjectivity onto R',
        explanation: 'The total range of $f$ is the union $R_1 \\cup R_2 = (-\\infty, 3) \\cup [3, \\infty) = (-\\infty, \\infty) = \\mathbb{R}$. Since the range equals the stated codomain $\\mathbb{R}$, every horizontal line intersects the curve at at least one point.',
        math: '\\text{Range}(f) = \\text{Codomain}(\\mathbb{R}) \\implies f \\text{ is Surjective}',
      },
      {
        step: 'Conclude Bijectivity and Invertibility',
        explanation: 'Since $f$ is both injective and surjective, it is bijective. Therefore, $f^{-1}: \\mathbb{R} \\to \\mathbb{R}$ exists and is unique across all real numbers.',
        math: 'f \\text{ is Bijective } \\implies f^{-1} \\text{ exists}',
      },
    ],
    finalAnswer: '$f$ is Bijective $\\implies f^{-1}$ exists on $\\mathbb{R}$.',
  },
];

export const Module12DetailedRead: React.FC<Module12DetailedReadProps> = ({
  isCompleted,
  onToggleComplete,
  onPrevConcept,
  hasPrevConcept = true,
}) => {
  return (
    <div className="space-y-10 text-gray-200">
      {/* SECTION 1: Concept Overview */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <BookOpen className="w-4 h-4" />
          <span>Section 12.1 • Cartesian Geometric Representation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Graphical Representation of Real-Valued Functions
        </h2>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          The Cartesian graph of a function <InlineMath math="f: A \to B" /> is the geometric locus of all ordered pairs <InlineMath math="(x, f(x))" /> in the real Euclidean plane <InlineMath math="\mathbb{R}^2" />. A single graph encapsulates an infinite tabular dataset, transforming abstract algebraic expressions into visual geometric entities.
        </p>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          In competitive examinations like the IISER Aptitude Test (IAT), graphical intuition is a superpower: it allows you to instantly determine domain, range, number of solutions, parity symmetries, continuity, and invertibility without tedious algebraic expansions.
        </p>
      </section>

      {/* SECTION 2: Reading Domain and Range */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 12.2 • Orthogonal Projections</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Reading Domain & Range from Orthogonal Shadows
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0b0f19] border border-cyan-800/40 rounded-xl p-5 space-y-2">
            <h4 className="text-base font-bold text-cyan-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              Domain: Projection onto x-axis
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              If light shines vertically from above and below onto the curve <InlineMath math="y = f(x)" />, the shadow cast on the horizontal <InlineMath math="x" />-axis represents the complete natural <span className="text-white font-semibold">Domain</span>.
            </p>
            <div className="p-2.5 bg-gray-900 rounded font-mono text-xs text-gray-400">
              <InlineMath math="\text{Dom}(f) = \{x \in \mathbb{R} \mid \exists y \in \mathbb{R} \text{ such that } (x, y) \in \text{Graph}(f)\}" />
            </div>
          </div>

          <div className="bg-[#0b0f19] border border-amber-800/40 rounded-xl p-5 space-y-2">
            <h4 className="text-base font-bold text-amber-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              Range: Projection onto y-axis
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              If light shines horizontally from the left and right onto the curve, the shadow cast on the vertical <InlineMath math="y" />-axis represents the <span className="text-white font-semibold">Range</span> (the set of all outputs actually attained).
            </p>
            <div className="p-2.5 bg-gray-900 rounded font-mono text-xs text-gray-400">
              <InlineMath math="\text{Range}(f) = \{y \in \mathbb{R} \mid \exists x \in \text{Dom}(f) \text{ such that } y = f(x)\}" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Vertical and Horizontal Line Tests */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Compass className="w-4 h-4" />
          <span>Section 12.3 • Geometric Line Tests</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Vertical Line Test vs. Horizontal Line Test
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-rose-400">Vertical Line Test</h4>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Tests Functionality
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              A curve in <InlineMath math="\mathbb{R}^2" /> is the graph of a <span className="text-white font-semibold">valid single-valued function</span> if and only if <span className="text-rose-300 font-semibold">every vertical line</span> <InlineMath math="x = c" /> intersects the curve at <span className="text-white font-bold">at most one point</span>.
            </p>
            <p className="text-xs text-gray-400">
              If a vertical line intersects more than once, a single input <InlineMath math="c" /> corresponds to multiple outputs, which violates the fundamental definition of a function! (e.g. a complete circle <InlineMath math="x^2 + y^2 = 1" /> fails this test).
            </p>
          </div>

          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-amber-400">Horizontal Line Test</h4>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Tests Injectivity
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              A function <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> is <span className="text-white font-semibold">One-to-One (Injective)</span> if and only if <span className="text-amber-300 font-semibold">every horizontal line</span> <InlineMath math="y = d" /> intersects its graph at <span className="text-white font-bold">at most one point</span>.
            </p>
            <p className="text-xs text-gray-400">
              If a horizontal line hits the graph in two or more distinct locations, distinct inputs produce the same output (Many-to-One), making the function non-invertible over that domain!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Graphical Symmetries */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 12.4 • Geometric Symmetries & Parity</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Even and Odd Functions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0b0f19] border border-blue-900/40 rounded-xl p-5 space-y-2">
            <h4 className="text-base font-bold text-blue-300">Even Symmetry: Reflection across y-axis</h4>
            <div className="p-2.5 bg-gray-900 rounded font-mono text-center text-xs text-blue-300">
              <InlineMath math="f(-x) = f(x) \quad \forall x \in \text{Dom}(f)" />
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              The curve possesses mirror-reflection symmetry across the vertical <InlineMath math="y" />-axis. Folding the graph along the <InlineMath math="y" />-axis causes the left and right halves to coincide exactly.
            </p>
            <p className="text-xs text-gray-400">
              Examples: <InlineMath math="x^2, x^4, |x|, \cos(x)" />.
            </p>
          </div>

          <div className="bg-[#0b0f19] border border-purple-900/40 rounded-xl p-5 space-y-2">
            <h4 className="text-base font-bold text-purple-300">Odd Symmetry: 180° Rotation about Origin</h4>
            <div className="p-2.5 bg-gray-900 rounded font-mono text-center text-xs text-purple-300">
              <InlineMath math="f(-x) = -f(x) \quad \forall x \in \text{Dom}(f)" />
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              The curve possesses point symmetry with respect to the origin <InlineMath math="(0, 0)" />. Rotating the entire coordinate plane by <InlineMath math="180^\circ" /> leaves the curve completely unchanged.
            </p>
            <p className="text-xs text-gray-400">
              Examples: <InlineMath math="x, x^3, \frac{1}{x}, \sin(x), \text{sgn}(x)" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: The Master Transformation Catalog */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <TrendingUp className="w-4 h-4" />
          <span>Section 12.5 • The Master Transformation Catalog</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Systematic Rules for Modifying Curves
        </h3>

        <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-cyan-400 font-mono">
                <th className="pb-3 pr-4">Transformation</th>
                <th className="pb-3 pr-4">Algebraic Formula</th>
                <th className="pb-3 pr-4">Geometric Effect on Graph</th>
                <th className="pb-3">Point Mapping Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-300 font-sans">
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Vertical Shift</td>
                <td className="py-2.5 pr-4 font-mono text-cyan-300"><InlineMath math="y = f(x) + k" /></td>
                <td className="py-2.5 pr-4">Shifts curve UP by <InlineMath math="k" /> (if <InlineMath math="k>0" />) or DOWN (if <InlineMath math="k<0" />)</td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(x, y) \to (x, y + k)" /></td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Horizontal Shift</td>
                <td className="py-2.5 pr-4 font-mono text-cyan-300"><InlineMath math="y = f(x - h)" /></td>
                <td className="py-2.5 pr-4">Shifts curve RIGHT by <InlineMath math="h" /> (if <InlineMath math="h>0" />) or LEFT (if <InlineMath math="h<0" />)</td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(x, y) \to (x + h, y)" /></td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Vertical Dilation</td>
                <td className="py-2.5 pr-4 font-mono text-cyan-300"><InlineMath math="y = a \cdot f(x)" /></td>
                <td className="py-2.5 pr-4">Vertical stretch by factor <InlineMath math="|a|" />; if <InlineMath math="a < 0" />, reflects across x-axis</td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(x, y) \to (x, a \cdot y)" /></td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Horizontal Dilation</td>
                <td className="py-2.5 pr-4 font-mono text-cyan-300"><InlineMath math="y = f(b \cdot x)" /></td>
                <td className="py-2.5 pr-4">Horizontal compression by factor <InlineMath math="|b|" />; if <InlineMath math="b < 0" />, reflects across y-axis</td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(x, y) \to (x / b, y)" /></td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Total Modulus</td>
                <td className="py-2.5 pr-4 font-mono text-amber-300"><InlineMath math="y = |f(x)|" /></td>
                <td className="py-2.5 pr-4">Reflects any negative portion below x-axis upwards into <InlineMath math="y \ge 0" /></td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(x, y) \to (x, |y|)" /></td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-white">Argument Modulus</td>
                <td className="py-2.5 pr-4 font-mono text-amber-300"><InlineMath math="y = f(|x|)" /></td>
                <td className="py-2.5 pr-4">Erases <InlineMath math="x < 0" />; mirrors the right-hand portion (<InlineMath math="x \ge 0" />) across y-axis</td>
                <td className="py-2.5 font-mono text-gray-400"><InlineMath math="(-x, y) \to (x, y) \text{ for } x \ge 0" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 6: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Section 12.6 • Interactive Laboratory</span>
        </div>
        <FunctionGraphingStudio />
      </section>

      {/* SECTION 7: Solved Instructional Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 12.7 • Solved Master Problems (IISER IAT Caliber)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Step-by-Step Problem Walkthroughs
        </h3>
        <p className="text-xs sm:text-sm text-gray-400">
          Study these 3 master exam problems covering nested absolute value graphs, geometric root counts, and piecewise invertibility.
        </p>

        <SolvedExamplesAccordion examples={MODULE_12_EXAMPLES} />
      </section>

      {/* SECTION 8: Common Traps & Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 12.8 • Common Traps & Exam Pitfalls</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Critical Misconceptions to Avoid in Graphical Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Horizontal Shift Sign Trap
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Thinking <InlineMath math="f(x + 2)" /> moves the graph right by 2.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> The transformation <InlineMath math="y = f(x - h)" /> moves RIGHT when <InlineMath math="h > 0" />. Therefore, <InlineMath math="f(x + 2) = f(x - (-2))" /> shifts the graph <span className="text-white font-bold">LEFT</span> by 2 units!
            </p>
          </div>

          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Confusing |f(x)| with f(|x|)
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Treating <InlineMath math="|f(x)|" /> and <InlineMath math="f(|x|)" /> as identical operations.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> <InlineMath math="|f(x)|" /> folds all negative <InlineMath math="y" />-values upward into the upper half-plane. Meanwhile, <InlineMath math="f(|x|)" /> creates an even function symmetric across the <InlineMath math="y" />-axis by replicating the right half onto the left!
            </p>
          </div>

          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Over-counting at Discontinuities
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Counting jump discontinuities twice during horizontal or vertical line tests.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> Pay strict attention to open circles (excluded) versus filled dots (included). An open circle contributes zero intersection points!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: Grand Chapter Synthesis */}
      <section className="bg-gradient-to-br from-[#0c1424] via-[#070b14] to-[#120f08] border border-amber-500/40 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Grand Chapter Synthesis • Mathematics Chapter 01
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Sets, Relations, Functions & Curves Complete!
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl leading-relaxed">
              You have completed the entire 12-module rigorous foundation of modern mathematics:
            </p>
          </div>

          <button
            onClick={onToggleComplete}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 self-start sm:self-auto shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/20 font-bold'
            }`}
          >
            {isCompleted ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Module 12 Completed</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 text-black" />
                <span>Mark Module 12 Complete</span>
              </>
            )}
          </button>
        </div>

        {/* 12-Module Architectural Summary Map */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs pt-2">
          {[
            { id: 1, title: 'Sets & Notation', desc: 'Roster & Builder forms' },
            { id: 2, title: 'Subsets & Intervals', desc: 'Power sets & real intervals' },
            { id: 3, title: 'Set Operations', desc: 'Union, intersection, diff' },
            { id: 4, title: 'Laws & Venn Diagrams', desc: 'De Morgan & 3-set PIE' },
            { id: 5, title: 'Cartesian Products', desc: 'Ordered pairs & A × B' },
            { id: 6, title: 'Relations & Types', desc: 'Reflexive, symmetric, transitive' },
            { id: 7, title: 'Equivalence Classes', desc: 'Modulo n & partitions' },
            { id: 8, title: 'Functions & Types', desc: 'Injective, surjective, bijective' },
            { id: 9, title: 'Composition & Inverse', desc: 'f ∘ g and reflection across y = x' },
            { id: 10, title: 'Algebra of Functions', desc: 'Domain intersections & division' },
            { id: 11, title: 'Special Functions', desc: 'Modulus, floor, fractional part' },
            { id: 12, title: 'Cartesian Graphs', desc: 'Symmetries & transformations' },
          ].map((m) => (
            <div key={m.id} className="p-2.5 rounded-lg bg-gray-900/80 border border-gray-800">
              <span className="text-[10px] text-amber-400 font-mono font-bold block">
                MOD {m.id < 10 ? `0${m.id}` : m.id}
              </span>
              <span className="text-white font-semibold block">{m.title}</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">{m.desc}</span>
            </div>
          ))}
        </div>

        {/* Module Navigation Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: Module 11 (Special Real Functions)</span>
            </button>
          )}

          <div className="text-xs text-amber-400 font-semibold font-mono">
            {isCompleted ? 'Module 12 completed — chapter status below' : 'Complete this module to finish reading'}
          </div>
        </div>
      </section>
    </div>
  );
};
