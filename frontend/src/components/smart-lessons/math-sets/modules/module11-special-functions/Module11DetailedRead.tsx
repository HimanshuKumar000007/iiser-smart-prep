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
  Activity
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { RealFunctionFamilyExplorer } from './RealFunctionFamilyExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module11DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_11_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm11-ex-1',
    number: 1,
    title: 'Solving Non-linear Equations Involving the Modulus Function',
    category: 'Modulus Equations',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Solve the equation for all real numbers $x$: $|x^2 - 3x + 2| = x - 1$.',
    givenData: ['Equation: $|x^2 - 3x + 2| = x - 1$', 'Factorization: $x^2 - 3x + 2 = (x - 1)(x - 2)$'],
    requiredResult: 'All genuine real solutions satisfying the equation.',
    formulaUsed: '|A| = B \\iff B \\ge 0 \\quad \\text{and} \\quad (A = B \\;\\text{or}\\; A = -B)',
    stepByStep: [
      {
        step: 'Establish the Non-Negativity Domain Constraint',
        explanation: 'Since the left-hand side $|x^2 - 3x + 2| \\ge 0$ for all real $x$, the right-hand side must also be non-negative: $x - 1 \\ge 0 \\implies x \\ge 1$. Any candidate solution strictly less than 1 must be discarded.',
        math: 'x \\ge 1',
      },
      {
        step: 'Split into Piecewise Intervals based on the Roots of the Quadratic',
        explanation: 'The quadratic factors as $(x - 1)(x - 2)$. Thus, on the interval $[1, 2]$, the quadratic is $\\le 0$, while on $[2, \\infty)$, it is $\\ge 0$.',
        math: 'x^2 - 3x + 2 = (x - 1)(x - 2)',
      },
      {
        step: 'Case 1: x in [2, infty) where the quadratic is non-negative',
        explanation: 'Here $|x^2 - 3x + 2| = x^2 - 3x + 2$. The equation becomes $x^2 - 3x + 2 = x - 1 \\implies x^2 - 4x + 3 = 0 \\implies (x - 1)(x - 3) = 0$. Since we assumed $x \\ge 2$, $x = 3$ is valid, and $x = 1$ is tested on the boundary.',
        math: 'x = 3 \\; (\\text{valid, as } 3 \\in [2, \\infty)), \\quad x = 1 \\; (\\text{boundary check: } |0| = 0 \\implies \\text{valid})',
      },
      {
        step: 'Case 2: x in [1, 2] where the quadratic is non-positive',
        explanation: 'Here $|x^2 - 3x + 2| = -(x^2 - 3x + 2)$. The equation becomes $-(x^2 - 3x + 2) = x - 1 \\implies -x^2 + 3x - 2 = x - 1 \\implies x^2 - 2x + 1 = 0 \\implies (x - 1)^2 = 0 \\implies x = 1$.',
        math: 'x = 1 \\; (\\text{valid, since } 1 \\in [1, 2])',
      },
      {
        step: 'Synthesize the Complete Solution Set',
        explanation: 'Combining both intervals, the distinct real roots are exactly $x = 1$ and $x = 3$. Both satisfy the original equation: at $x=1$, $|0| = 0$; at $x=3$, $|9 - 9 + 2| = 2 = 3 - 1$.',
        math: 'x \\in \\{1, 3\\}',
      },
    ],
    finalAnswer: '$x \\in \\{1, 3\\}$',
  },
  {
    id: 'm11-ex-2',
    number: 2,
    title: 'Natural Domain of a Radical Step-Function Expression',
    category: 'Floor Function Inequalities',
    difficulty: 'Hard',
    isCore: true,
    problem: 'Find the natural real domain of the function $f(x) = \\frac{1}{\\sqrt{[x]^2 - [x] - 6}}$, where $[\\cdot]$ denotes the greatest integer function.',
    givenData: ['$f(x) = \\frac{1}{\\sqrt{[x]^2 - [x] - 6}}$', '$[x] = \\lfloor x \\rfloor$'],
    requiredResult: 'The maximal subset of $\\mathbb{R}$ for which $f(x)$ is defined and real.',
    formulaUsed: '\\frac{1}{\\sqrt{u}} \\in \\mathbb{R} \\iff u > 0; \\quad [x] < a \\implies x < a \\; (a \\in \\mathbb{Z}); \\quad [x] > b \\implies x \\ge b + 1 \\; (b \\in \\mathbb{Z})',
    stepByStep: [
      {
        step: 'Formulate the Positivity Inequality',
        explanation: 'The radicand is in the denominator, so it must be strictly positive: $[x]^2 - [x] - 6 > 0$.',
        math: '[x]^2 - [x] - 6 > 0',
      },
      {
        step: 'Factor the Quadratic in Terms of the Integer [x]',
        explanation: 'Treat $[x]$ as an integer variable $t \\in \\mathbb{Z}$. Factoring yields $(t - 3)(t + 2) > 0$.',
        math: '([x] - 3)([x] + 2) > 0 \\implies [x] < -2 \\quad \\text{or} \\quad [x] > 3',
      },
      {
        step: 'Translate [x] < -2 into Real x Intervals',
        explanation: 'Since $[x]$ is an integer, $[x] < -2$ means $[x] \\le -3$. By the fundamental definition of the greatest integer function, $[x] \\le -3$ if and only if $x < -2$. (If $x = -2.001$, $[x] = -3$; but at $x = -2$, $[x] = -2$ which violates the strict inequality).',
        math: '[x] \\le -3 \\iff x < -2 \\iff x \\in (-\\infty, -2)',
      },
      {
        step: 'Translate [x] > 3 into Real x Intervals',
        explanation: 'Since $[x]$ is an integer, $[x] > 3$ means $[x] \\ge 4$. By definition, $[x] \\ge 4$ if and only if $x \\ge 4$.',
        math: '[x] \\ge 4 \\iff x \\ge 4 \\iff x \\in [4, \\infty)',
      },
      {
        step: 'Combine the Disjoint Intervals',
        explanation: 'The complete domain of $f(x)$ is the union of these two intervals.',
        math: '\\text{Dom}(f) = (-\\infty, -2) \\cup [4, \\infty)',
      },
    ],
    finalAnswer: '$\\text{Dom}(f) = (-\\infty, -2) \\cup [4, \\infty)$',
  },
  {
    id: 'm11-ex-3',
    number: 3,
    title: 'Solving an Equation Intertwining [x] and {x}',
    category: 'Fractional Part Analysis',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Solve the equation $2[x] = x + \\{x\\}$ for all real numbers $x$, where $[x]$ is the floor function and $\\{x\\}$ is the fractional part function.',
    givenData: ['$2[x] = x + \\{x\\}$', 'Identity: $x = [x] + \\{x\\}$', 'Range constraint: $0 \\le \\{x\\} < 1$'],
    requiredResult: 'All values of $x \\in \\mathbb{R}$ satisfying the relationship.',
    formulaUsed: 'x = [x] + \\{x\\} \\implies 0 \\le \\{x\\} < 1',
    stepByStep: [
      {
        step: 'Eliminate x Using the Fundamental Decomposition x = [x] + {x}',
        explanation: 'Substitute $x = [x] + \\{x\\}$ into the right-hand side of the given equation: $2[x] = ([x] + \\{x\\}) + \\{x\\}$.',
        math: '2[x] = [x] + 2\\{x\\} \\implies [x] = 2\\{x\\}',
      },
      {
        step: 'Express the Fractional Part in Terms of the Integer [x]',
        explanation: 'Rearranging yields $\\{x\\} = \\frac{[x]}{2}$.',
        math: '\\{x\\} = \\frac{[x]}{2}',
      },
      {
        step: 'Apply the Fractional Part Range Bounds 0 <= {x} < 1',
        explanation: 'Substitute the expression for $\\{x\\}$ into the bounding inequality $0 \\le \\{x\\} < 1$: $0 \\le \\frac{[x]}{2} < 1 \\implies 0 \\le [x] < 2$.',
        math: '0 \\le [x] < 2',
      },
      {
        step: 'Determine the Permissible Integer Values of [x]',
        explanation: 'Since $[x]$ must be an integer, the only integers in the interval $[0, 2)$ are $[x] = 0$ and $[x] = 1$.',
        math: '[x] \\in \\{0, 1\\}',
      },
      {
        step: 'Reconstruct x for Each Case',
        explanation: 'For $[x] = 0$: $\\{x\\} = \\frac{0}{2} = 0 \\implies x = 0 + 0 = 0$. For $[x] = 1$: $\\{x\\} = \\frac{1}{2} = 0.5 \\implies x = 1 + 0.5 = 1.5$.',
        math: 'x = 0 \\quad \\text{or} \\quad x = \\frac{3}{2}',
      },
    ],
    finalAnswer: '$x = 0 \\quad \\text{or} \\quad x = \\frac{3}{2}$',
  },
];

export const Module11DetailedRead: React.FC<Module11DetailedReadProps> = ({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}) => {
  return (
    <div className="space-y-10 text-gray-200">
      {/* SECTION 1: Concept Overview */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <BookOpen className="w-4 h-4" />
          <span>Section 11.1 • Structural Zoology of Real Functions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Special Real-Valued Functions & Their Canonical Properties
        </h2>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          In real analysis, elementary functions serve as the atomic building blocks of mathematical models. Unlike arbitrary abstract mappings between sets, functions defined on subsets of <InlineMath math="\mathbb{R}" /> possess rich geometric, topological, and algebraic attributes: continuity, differentiability, piecewise branching, symmetries, and periodicity.
        </p>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          Mastering these canonical families—particularly piecewise non-linear functions such as the <span className="text-cyan-300 font-semibold">Modulus</span>, the <span className="text-purple-300 font-semibold">Signum</span>, the <span className="text-amber-300 font-semibold">Greatest Integer (Floor)</span>, and the <span className="text-emerald-300 font-semibold">Fractional Part</span>—is essential for the IISER Aptitude Test (IAT), where questions routinely probe subtle edge cases at jump discontinuities and sharp corners.
        </p>
      </section>

      {/* SECTION 2: Identity and Constant Functions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 11.2 • Identity & Constant Functions</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          The Baseline Linear Mappings
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-4">
            <h4 className="text-base font-bold text-cyan-300 mb-2">The Identity Function</h4>
            <p className="text-xs sm:text-sm text-gray-300 mb-2">
              Defined as <InlineMath math="I_{\mathbb{R}}(x) = x" /> for all <InlineMath math="x \in \mathbb{R}" />.
            </p>
            <ul className="text-xs text-gray-400 space-y-1 list-disc pl-4 font-mono">
              <li>Domain: <InlineMath math="\mathbb{R}" /></li>
              <li>Range: <InlineMath math="\mathbb{R}" /></li>
              <li>Parity: Odd, since <InlineMath math="I(-x) = -x = -I(x)" /></li>
              <li>Graph: A straight line through origin inclined at 45° (<InlineMath math="m = 1" />)</li>
            </ul>
          </div>

          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-4">
            <h4 className="text-base font-bold text-cyan-300 mb-2">The Constant Function</h4>
            <p className="text-xs sm:text-sm text-gray-300 mb-2">
              Defined as <InlineMath math="f(x) = c" /> for all <InlineMath math="x \in \mathbb{R}" /> (where <InlineMath math="c \in \mathbb{R}" /> is fixed).
            </p>
            <ul className="text-xs text-gray-400 space-y-1 list-disc pl-4 font-mono">
              <li>Domain: <InlineMath math="\mathbb{R}" /></li>
              <li>Range: Single-element set <InlineMath math="\{c\}" /></li>
              <li>Parity: Even (if <InlineMath math="c \neq 0" />), both Even & Odd (if <InlineMath math="c = 0" />)</li>
              <li>Graph: A horizontal line parallel to the x-axis at height <InlineMath math="y = c" /></li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Modulus Function */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Activity className="w-4 h-4" />
          <span>Section 11.3 • The Modulus (Absolute Value) Function</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Piecewise Distance Metric on the Real Line
        </h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          The modulus function <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> assigns to every real number its absolute distance from the origin zero:
        </p>

        <div className="bg-[#070b13] border border-cyan-500/30 rounded-xl p-4 text-center">
          <BlockMath math="f(x) = |x| = \begin{cases} x, & \text{if } x \ge 0 \\ -x, & \text{if } x < 0 \end{cases}" />
        </div>

        <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 space-y-3">
          <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wide">
            Fundamental Algebraic & Analytic Properties
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300">
            <div className="space-y-2">
              <p>• <span className="text-white font-semibold">Range:</span> Non-negative real numbers <InlineMath math="[0, \infty)" />.</p>
              <p>• <span className="text-white font-semibold">Parity:</span> Strictly Even: <InlineMath math="|-x| = |x|" />, meaning the graph is symmetric across the y-axis.</p>
              <p>• <span className="text-white font-semibold">Radical Identity:</span> <InlineMath math="\sqrt{x^2} = |x|" />. (A critical trap: <InlineMath math="\sqrt{x^2} \neq x" /> for negative <InlineMath math="x" />!).</p>
            </div>
            <div className="space-y-2">
              <p>• <span className="text-white font-semibold">Triangle Inequality:</span> <InlineMath math="|a + b| \le |a| + |b|" />, with equality iff <InlineMath math="ab \ge 0" />.</p>
              <p>• <span className="text-white font-semibold">Submultiplicative:</span> <InlineMath math="|a \cdot b| = |a| \cdot |b|" /> and <InlineMath math="|a / b| = |a| / |b|" /> for <InlineMath math="b \neq 0" />.</p>
              <p>• <span className="text-white font-semibold">Analytic Cusp:</span> Continuous everywhere on <InlineMath math="\mathbb{R}" />, but non-differentiable at the origin <InlineMath math="x = 0" /> due to distinct left and right derivatives (<InlineMath math="f'_-(0) = -1 \neq f'_+(0) = +1" />).</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Signum Function */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 11.4 • The Signum Function</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Extracting Direction & Algebraic Sign
        </h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          The signum function <InlineMath math="\text{sgn}: \mathbb{R} \to \{-1, 0, 1\}" /> isolates the positive, negative, or zero orientation of a real value:
        </p>

        <div className="bg-[#070b13] border border-purple-500/30 rounded-xl p-4 text-center">
          <BlockMath math="\text{sgn}(x) = \begin{cases} \frac{|x|}{x} = +1, & \text{if } x > 0 \\ 0, & \text{if } x = 0 \\ \frac{|x|}{x} = -1, & \text{if } x < 0 \end{cases}" />
        </div>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          Notice that <InlineMath math="\text{sgn}(x)" /> is an <span className="text-purple-300 font-semibold">Odd Function</span> because <InlineMath math="\text{sgn}(-x) = -\text{sgn}(x)" /> for all <InlineMath math="x \in \mathbb{R}" />. Furthermore, its derivative is zero almost everywhere (<InlineMath math="\frac{d}{dx}\text{sgn}(x) = 0" /> for all <InlineMath math="x \neq 0" />), with an isolated jump discontinuity of magnitude <InlineMath math="1 - (-1) = 2" /> at the origin.
        </p>
      </section>

      {/* SECTION 5: The Greatest Integer Function */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 11.5 • The Greatest Integer Function (Floor / Step)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          The Floor Function <InlineMath math="[x] = \lfloor x \rfloor" />
        </h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          For any real number <InlineMath math="x \in \mathbb{R}" />, <InlineMath math="[x]" /> denotes the <span className="text-amber-300 font-semibold">greatest integer less than or equal to <InlineMath math="x" /></span>. Formally:
        </p>

        <div className="bg-[#070b13] border border-amber-500/30 rounded-xl p-4 text-center">
          <BlockMath math="[x] = k \iff k \le x < k + 1, \quad \text{where } k \in \mathbb{Z}" />
        </div>

        <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 space-y-4">
          <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wide">
            Essential Operational Identities for IISER IAT
          </h4>
          <div className="space-y-3 text-xs sm:text-sm text-gray-300">
            <div className="p-3 bg-gray-900/60 rounded-lg border border-gray-800">
              <span className="font-semibold text-white block mb-1">1. Fundamental Integer Bounding:</span>
              <p>For all real <InlineMath math="x" />: <InlineMath math="x - 1 < [x] \le x" />.</p>
            </div>
            <div className="p-3 bg-gray-900/60 rounded-lg border border-gray-800">
              <span className="font-semibold text-white block mb-1">2. Integer Extraction Rule:</span>
              <p>If <InlineMath math="k \in \mathbb{Z}" />, then <InlineMath math="[x + k] = [x] + k" />. (Only integers can be pulled out of the bracket!).</p>
            </div>
            <div className="p-3 bg-gray-900/60 rounded-lg border border-gray-800">
              <span className="font-semibold text-white block mb-1">3. Reflection Formula:</span>
              <BlockMath math="[-x] = \begin{cases} -[x], & \text{if } x \in \mathbb{Z} \\ -[x] - 1, & \text{if } x \notin \mathbb{Z} \end{cases}" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: The Fractional Part Function */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Layers className="w-4 h-4" />
          <span>Section 11.6 • The Fractional Part Function</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Periodic Residue: <InlineMath math="\{x\} = x - [x]" />
        </h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          Every real number <InlineMath math="x" /> decomposes uniquely into an integer part and a fractional part: <InlineMath math="x = [x] + \{x\}" />. Rearranging yields:
        </p>

        <div className="bg-[#070b13] border border-emerald-500/30 rounded-xl p-4 text-center">
          <BlockMath math="\{x\} = x - [x], \quad \text{with strict bounds } 0 \le \{x\} < 1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300">
          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-semibold text-emerald-400">Strict Periodicity</h4>
            <p>
              Since <InlineMath math="[x + 1] = [x] + 1" />, we have:
            </p>
            <BlockMath math="\{x + 1\} = (x + 1) - [x + 1] = x + 1 - ([x] + 1) = x - [x] = \{x\}" />
            <p>
              Thus, <InlineMath math="\{x\}" /> is strictly periodic with fundamental period <InlineMath math="T = 1" />.
            </p>
          </div>

          <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-semibold text-emerald-400">Reflection Formula for Fractional Parts</h4>
            <BlockMath math="\{-x\} = \begin{cases} 0, & \text{if } x \in \mathbb{Z} \\ 1 - \{x\}, & \text{if } x \notin \mathbb{Z} \end{cases}" />
            <p className="text-xs text-gray-400">
              Example: For <InlineMath math="x = 2.3" />, <InlineMath math="\{2.3\} = 0.3" />, while <InlineMath math="\{-2.3\} = -2.3 - [-2.3] = -2.3 - (-3) = 0.7 = 1 - 0.3" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Section 11.7 • Interactive Laboratory</span>
        </div>
        <RealFunctionFamilyExplorer />
      </section>

      {/* SECTION 8: Solved Instructional Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 11.8 • Solved Master Problems (IISER IAT Caliber)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Step-by-Step Problem Walkthroughs
        </h3>
        <p className="text-xs sm:text-sm text-gray-400">
          Work through these 3 representative problems showcasing domain derivations, non-linear modulus branches, and floor-fractional decompositions.
        </p>

        <SolvedExamplesAccordion examples={MODULE_11_EXAMPLES} />
      </section>

      {/* SECTION 9: Traps & Misconceptions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 11.9 • Common Traps & Exam Pitfalls</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Critical Misconceptions to Avoid in IISER IAT
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Negative Floor Rounding
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Calculating <InlineMath math="[-2.4] = -2" /> by truncating the decimal part.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> The floor function rounds towards <InlineMath math="-\infty" />. Since <InlineMath math="-3 < -2.4 < -2" />, the greatest integer <InlineMath math="\le -2.4" /> is strictly <InlineMath math="-3" />!
            </p>
          </div>

          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Negative Fractional Parts
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Claiming <InlineMath math="\{-1.7\} = -0.7" />.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> By mathematical definition, the range of <InlineMath math="\{x\}" /> is strictly non-negative: <InlineMath math="[0, 1)" />. Thus <InlineMath math="\{-1.7\} = -1.7 - [-1.7] = -1.7 - (-2) = +0.3" />!
            </p>
          </div>

          <div className="bg-[#120e0a] border border-amber-900/40 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Square Root of Squared Variables
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              <span className="text-rose-400 font-semibold">Error:</span> Writing <InlineMath math="\sqrt{x^2} = x" /> unconditionally.<br />
              <span className="text-emerald-400 font-semibold">Correction:</span> The principal square root is always non-negative. Therefore, <InlineMath math="\sqrt{x^2} = |x|" />. If <InlineMath math="x < 0" />, <InlineMath math="\sqrt{x^2} = -x" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Module Synthesis & Navigation */}
      <section className="bg-gradient-to-br from-[#0c1424] to-[#070b14] border border-cyan-800/40 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-800">
          <div>
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              Module 11 Synthesis
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Important Types of Real-Valued Functions
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              You have thoroughly examined the definitions, domains, ranges, symmetries, and algebraic properties of Modulus, Signum, Floor, Fractional Part, and Rational functions.
            </p>
          </div>

          <button
            onClick={onToggleComplete}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 self-start sm:self-auto ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-lg shadow-cyan-500/20'
            }`}
          >
            {isCompleted ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Module 11 Completed</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 text-black" />
                <span>Mark Module 11 Complete</span>
              </>
            )}
          </button>
        </div>

        {/* Module Navigation Footer */}
        <div className="flex items-center justify-between pt-2">
          {hasPrevConcept ? (
            <button
              onClick={onPrevConcept}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous: Module 10 (Function Algebra)</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-cyan-400 hover:text-cyan-300 transition"
            >
              <span>Next: Module 12 (Graphical Representation)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
