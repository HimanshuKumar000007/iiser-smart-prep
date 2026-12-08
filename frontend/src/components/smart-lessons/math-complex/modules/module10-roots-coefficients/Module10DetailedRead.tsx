import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { RootsCoefficientsStudio } from './RootsCoefficientsStudio';

export function Module10DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm10-ex-1',
      number: 1,
      title: 'Evaluating Sum and Product of Roots Directly',
      difficulty: 'Easy',
      problem: 'Find the sum and product of the roots of the quadratic equation $2x^2 - 7x + 3 = 0$ without solving for the roots.',
      conceptUsed: 'By Vieta\'s relations, for $ax^2 + bx + c = 0$, the sum of roots is $S = -b/a$ and the product of roots is $P = c/a$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify coefficients: $a = 2, b = -7, c = 3$:',
          math: 'a = 2, \\quad b = -7, \\quad c = 3'
        },
        {
          stepNumber: 2,
          explanation: 'Compute the sum of roots $\\alpha + \\beta$:',
          math: 'S = \\alpha + \\beta = -\\frac{b}{a} = -\\frac{-7}{2} = \\frac{7}{2}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the product of roots $\\alpha\\beta$:',
          math: 'P = \\alpha\\beta = \\frac{c}{a} = \\frac{3}{2}'
        }
      ],
      finalAnswer: 'S = \\frac{7}{2}, \\quad P = \\frac{3}{2}',
      verification: 'Solving: $2x^2 - 7x + 3 = (2x - 1)(x - 3) = 0 \\implies x = 1/2, 3$. Sum: $1/2 + 3 = 7/2$. Product: $(1/2)(3) = 3/2$. Matches.',
      conceptualTakeaway: 'Vieta\'s formulas give exact relationships between coefficients and roots without having to extract roots.'
    },
    {
      id: 'm10-ex-2',
      number: 2,
      title: 'Evaluating Symmetric Expressions of Roots',
      difficulty: 'Medium',
      problem: 'If $\\alpha$ and $\\beta$ are the roots of a quadratic equation such that $\\alpha + \\beta = 5$ and $\\alpha\\beta = 6$, evaluate: (a) $\\alpha^2 + \\beta^2$, and (b) $\\alpha^3 + \\beta^3$.',
      conceptUsed: 'Use symmetric algebraic identities: $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$ and $\\alpha^3 + \\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta)$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Evaluate the sum of squares $\\alpha^2 + \\beta^2$:',
          math: '\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 5^2 - 2(6) = 25 - 12 = 13'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate the sum of cubes $\\alpha^3 + \\beta^3$:',
          math: '\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta) = 5^3 - 3(6)(5) = 125 - 90 = 35'
        }
      ],
      finalAnswer: '\\alpha^2 + \\beta^2 = 13, \\quad \\alpha^3 + \\beta^3 = 35',
      verification: 'Roots with sum 5 and product 6 are 2 and 3. $2^2 + 3^2 = 4 + 9 = 13$. $2^3 + 3^3 = 8 + 27 = 35$. Verified.',
      conceptualTakeaway: 'Any symmetric polynomial in $\\alpha$ and $\\beta$ can be expressed entirely in terms of the elementary symmetric polynomials $S$ and $P$.'
    },
    {
      id: 'm10-ex-3',
      number: 3,
      title: 'Constructing Equation with Reciprocal Roots',
      difficulty: 'Medium',
      problem: 'If $\\alpha$ and $\\beta$ are the non-zero roots of $ax^2 + bx + c = 0$, construct the quadratic equation whose roots are $1/\\alpha$ and $1/\\beta$.',
      conceptUsed: 'Compute the new sum $S\' = 1/\\alpha + 1/\\beta = \\frac{\\alpha+\\beta}{\\alpha\\beta} = \\frac{-b/a}{c/a} = -\\frac{b}{c}$, and the new product $P\' = \\frac{1}{\\alpha\\beta} = \\frac{a}{c}$. The new equation is $x^2 - S\'x + P\' = 0$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find the new sum of roots:',
          math: 'S\' = \\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{-b/a}{c/a} = -\\frac{b}{c}'
        },
        {
          stepNumber: 2,
          explanation: 'Find the new product of roots:',
          math: 'P\' = \\frac{1}{\\alpha} \\cdot \\frac{1}{\\beta} = \\frac{1}{\\alpha\\beta} = \\frac{1}{c/a} = \\frac{a}{c}'
        },
        {
          stepNumber: 3,
          explanation: 'Form the quadratic equation $x^2 - S\'x + P\' = 0$:',
          math: 'x^2 - \\left(-\\frac{b}{c}\\right)x + \\frac{a}{c} = 0 \\implies x^2 + \\frac{b}{c}x + \\frac{a}{c} = 0'
        },
        {
          stepNumber: 4,
          explanation: 'Multiply through by $c \\ne 0$:',
          math: 'cx^2 + bx + a = 0'
        }
      ],
      finalAnswer: 'cx^2 + bx + a = 0',
      verification: 'Reversing roots $x \\to 1/x$ transforms $a(1/x)^2 + b(1/x) + c = 0 \\implies a + bx + cx^2 = 0$. Exactly matches.',
      conceptualTakeaway: 'The equation with reciprocal roots is obtained by simply swapping the first and last coefficients $a$ and $c$.'
    },
    {
      id: 'm10-ex-4',
      number: 4,
      title: 'Constructing Equation with Squared Roots',
      difficulty: 'Hard',
      problem: 'If $\\alpha, \\beta$ are roots of $x^2 - 3x + 1 = 0$, construct the quadratic equation whose roots are $\\alpha^2$ and $\\beta^2$.',
      conceptUsed: 'From the given equation, $\\alpha+\\beta = 3$ and $\\alpha\\beta = 1$. The new sum is $\\alpha^2+\\beta^2$ and the new product is $(\\alpha\\beta)^2$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Evaluate the new sum $S\' = \\alpha^2 + \\beta^2$:',
          math: 'S\' = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 3^2 - 2(1) = 9 - 2 = 7'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate the new product $P\' = (\\alpha\\beta)^2$:',
          math: 'P\' = 1^2 = 1'
        },
        {
          stepNumber: 3,
          explanation: 'Form the equation $x^2 - S\'x + P\' = 0$:',
          math: 'x^2 - 7x + 1 = 0'
        }
      ],
      finalAnswer: 'x^2 - 7x + 1 = 0',
      verification: 'Using substitution: if $y = x^2$, then $x = \\sqrt{y}$. $x^2 + 1 = 3x \\implies (x^2+1)^2 = 9x^2 \\implies (y+1)^2 = 9y \\implies y^2 + 2y + 1 = 9y \\implies y^2 - 7y + 1 = 0$. Matches.',
      conceptualTakeaway: 'Polynomial transformation substitution $y = f(x)$ is an alternative verification tool.'
    },
    {
      id: 'm10-ex-5',
      number: 5,
      title: 'Condition on Ratio of Roots',
      difficulty: 'Hard',
      problem: 'Find the value of $m$ such that one root of $x^2 - 6x + m = 0$ is double the other.',
      conceptUsed: 'Let roots be $\\alpha$ and $2\\alpha$. Apply Vieta\'s relations: $\\alpha + 2\\alpha = 6$ and $\\alpha(2\\alpha) = m$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Use the sum of roots to determine $\\alpha$:',
          math: '\\alpha + 2\\alpha = 6 \\implies 3\\alpha = 6 \\implies \\alpha = 2'
        },
        {
          stepNumber: 2,
          explanation: 'Determine both roots:',
          math: '\\alpha = 2, \\quad \\beta = 2\\alpha = 4'
        },
        {
          stepNumber: 3,
          explanation: 'Apply the product of roots to find $m$:',
          math: 'm = \\alpha \\cdot \\beta = 2 \\times 4 = 8'
        }
      ],
      finalAnswer: 'm = 8',
      verification: 'For $m = 8$: $x^2 - 6x + 8 = (x - 2)(x - 4) = 0$. Roots are 2 and 4. One is double the other. Verified.',
      conceptualTakeaway: 'Express dependent roots in terms of a single parameter before applying Vieta\'s formulas.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 10 • Quadratic Theory
          </span>
          <span className="text-xs font-mono text-white/40">26 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Vieta&apos;s Relations — Roots, Coefficients &amp; Symmetric Functions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master Francois Viète&apos;s fundamental relations linking the roots of a quadratic equation to its coefficients, evaluate symmetric polynomials of roots, and construct transformed equations.
        </p>
      </div>

      {/* Section 01: Vieta's Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Derivation of Vieta&apos;s Formulas</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Let <InlineMath math="\alpha" /> and <InlineMath math="\beta" /> be the roots of <InlineMath math="ax^2 + bx + c = 0" />. By the Factor Theorem:
        </p>
        <BlockMath math="a(x - \alpha)(x - \beta) = a[x^2 - (\alpha + \beta)x + \alpha\beta] = ax^2 - a(\alpha + \beta)x + a\alpha\beta" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Comparing coefficients with <InlineMath math="ax^2 + bx + c = 0" /> yields:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
            <span className="text-xs text-amber-200/60 uppercase block mb-1">Sum of Roots</span>
            <span className="text-base sm:text-lg font-bold text-amber-300">
              <InlineMath math="\alpha + \beta = -\frac{b}{a}" />
            </span>
          </div>
          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-center font-mono">
            <span className="text-xs text-cyan-200/60 uppercase block mb-1">Product of Roots</span>
            <span className="text-base sm:text-lg font-bold text-cyan-300">
              <InlineMath math="\alpha\beta = \frac{c}{a}" />
            </span>
          </div>
        </div>
      </section>

      {/* Section 02: Constructing Quadratic Equations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Constructing a Quadratic From Sum &amp; Product</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Given any sum of roots <InlineMath math="S" /> and product of roots <InlineMath math="P" />, the unique monic quadratic equation is:
        </p>
        <BlockMath math="x^2 - Sx + P = 0 \iff x^2 - (\alpha + \beta)x + \alpha\beta = 0" />
      </section>

      {/* Section 03: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Interactive Laboratory: Roots &amp; Coefficients Studio</h3>
        </div>
        <RootsCoefficientsStudio />
      </section>

      {/* Section 04: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 05: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 10 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>Sum <InlineMath math="\alpha+\beta = -b/a" />, Product <InlineMath math="\alpha\beta = c/a" />.</li>
          <li>Constructing equation: <InlineMath math="x^2 - Sx + P = 0" />.</li>
          <li>Symmetric identities: <InlineMath math="\alpha^2+\beta^2 = S^2 - 2P" /> and <InlineMath math="\alpha^3+\beta^3 = S^3 - 3SP" />.</li>
        </ul>
      </section>
    </div>
  );
}
