import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { QuadraticEquationSolver } from './QuadraticEquationSolver';

export function Module08DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm8-ex-1',
      number: 1,
      title: 'Factorization Method for Real Roots',
      difficulty: 'Easy',
      problem: 'Solve the quadratic equation $x^2 - 5x + 6 = 0$ by factorization.',
      conceptUsed: 'Find two numbers whose product is $c = 6$ and whose sum is $b = -5$. The numbers are $-2$ and $-3$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Split the middle term $-5x = -2x - 3x$:',
          math: 'x^2 - 2x - 3x + 6 = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Factor by grouping common binomial terms:',
          math: 'x(x - 2) - 3(x - 2) = 0 \\implies (x - 2)(x - 3) = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Set each linear factor to zero by the Zero Product Property:',
          math: 'x - 2 = 0 \\implies x = 2 \\quad \\text{or} \\quad x - 3 = 0 \\implies x = 3'
        }
      ],
      finalAnswer: 'x = 2, \\quad x = 3',
      verification: '$2^2 - 5(2) + 6 = 4 - 10 + 6 = 0$. $3^2 - 5(3) + 6 = 9 - 15 + 6 = 0$. Both verify.',
      conceptualTakeaway: 'Factorization is the fastest method when the discriminant is a perfect square.'
    },
    {
      id: 'm8-ex-2',
      number: 2,
      title: 'Completing the Square Method',
      difficulty: 'Medium',
      problem: 'Solve $x^2 + 6x + 25 = 0$ over the complex numbers by completing the square.',
      conceptUsed: 'Isolate variable terms on the left, add $(b/2)^2$ to both sides to complete the perfect square trinomial, and take square roots.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Subtract the constant term 25 from both sides:',
          math: 'x^2 + 6x = -25'
        },
        {
          stepNumber: 2,
          explanation: 'Add $(6/2)^2 = 3^2 = 9$ to both sides:',
          math: 'x^2 + 6x + 9 = -25 + 9 \\implies (x + 3)^2 = -16'
        },
        {
          stepNumber: 3,
          explanation: 'Take the square root of both sides, noting $\\sqrt{-16} = \\pm 4i$:',
          math: 'x + 3 = \\pm \\sqrt{-16} = \\pm 4i'
        },
        {
          stepNumber: 4,
          explanation: 'Subtract 3 to isolate $x$:',
          math: 'x = -3 \\pm 4i'
        }
      ],
      finalAnswer: 'x = -3 + 4i, \\quad x = -3 - 4i',
      verification: '$(-3+4i)^2 + 6(-3+4i) + 25 = (9 - 24i - 16) + (-18 + 24i) + 25 = -7 - 18 + 25 = 0$. Verified.',
      conceptualTakeaway: 'Completing the square directly reveals the complex conjugate nature of the roots without memorizing formulas.'
    },
    {
      id: 'm8-ex-3',
      number: 3,
      title: 'Solving via Quadratic Formula with Non-Real Roots',
      difficulty: 'Medium',
      problem: 'Solve $2x^2 - 3x + 5 = 0$ over the complex numbers.',
      conceptUsed: 'Use the quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ with $a = 2, b = -3, c = 5$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the discriminant $D = b^2 - 4ac$:',
          math: 'D = (-3)^2 - 4(2)(5) = 9 - 40 = -31'
        },
        {
          stepNumber: 2,
          explanation: 'Express the square root of the negative discriminant in terms of $i$:',
          math: '\\sqrt{D} = \\sqrt{-31} = i\\sqrt{31}'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute into the quadratic formula:',
          math: 'x = \\frac{-(-3) \\pm i\\sqrt{31}}{2(2)} = \\frac{3 \\pm i\\sqrt{31}}{4} = \\frac{3}{4} \\pm \\frac{\\sqrt{31}}{4}i'
        }
      ],
      finalAnswer: 'x = \\frac{3}{4} \\pm \\frac{\\sqrt{31}}{4}i',
      verification: 'Sum of roots: $3/4 + 3/4 = 6/4 = 3/2 = -b/a$. Product: $(3/4)^2 + (\\sqrt{31}/4)^2 = 9/16 + 31/16 = 40/16 = 5/2 = c/a$. Matches Vieta.',
      conceptualTakeaway: 'When $D < 0$, $\\sqrt{D} = i\\sqrt{|D|}$, yielding a complex conjugate pair.'
    },
    {
      id: 'm8-ex-4',
      number: 4,
      title: 'Canonical IISER IAT Benchmark Problem',
      difficulty: 'Hard',
      problem: 'Solve the equation $x^2 + 4x + 13 = 0$ and verify both solutions.',
      conceptUsed: 'Quadratic formula with $a = 1, b = 4, c = 13$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Calculate the discriminant:',
          math: 'D = 4^2 - 4(1)(13) = 16 - 52 = -36'
        },
        {
          stepNumber: 2,
          explanation: 'Take the square root of $D$:',
          math: '\\sqrt{-36} = 6i'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the roots:',
          math: 'x = \\frac{-4 \\pm 6i}{2} = -2 \\pm 3i'
        }
      ],
      finalAnswer: 'x = -2 + 3i, \\quad x = -2 - 3i',
      verification: '$(-2+3i)^2 + 4(-2+3i) + 13 = (4 - 12i - 9) - 8 + 12i + 13 = -5 - 8 + 13 = 0$. Verified.',
      conceptualTakeaway: 'Always factor out common terms from the numerator and denominator cleanly.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 08 • Quadratic Theory
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Quadratic Equations — Methods of Solution Over R and C
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the four classical methods for solving quadratic equations <InlineMath math="ax^2 + bx + c = 0" />, examine the rigorous derivation of the quadratic formula, and solve equations with negative discriminants over <InlineMath math="\mathbb{C}" />.
        </p>
      </div>

      {/* Section 01: Standard Form */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Standard Form of a Quadratic Equation</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          A quadratic equation in single variable <InlineMath math="x" /> is any second-degree polynomial equation written in standard form:
        </p>
        <BlockMath math="ax^2 + bx + c = 0, \quad a \ne 0, \quad a, b, c \in \mathbb{R}" />
      </section>

      {/* Section 02: Quadratic Formula Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Step-by-Step Derivation of the Quadratic Formula</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs font-mono text-white/80">
          <div>1. Divide both sides by <InlineMath math="a \ne 0" />: <InlineMath math="x^2 + \frac{b}{a}x = -\frac{c}{a}" /></div>
          <div>2. Complete the square by adding <InlineMath math="\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}" /> to both sides:</div>
          <div className="pl-4"><InlineMath math="\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}" /></div>
          <div>3. Take square roots of both sides:</div>
          <div className="pl-4"><InlineMath math="x + \frac{b}{2a} = \frac{\pm\sqrt{b^2 - 4ac}}{2a}" /></div>
          <div className="pt-2 text-amber-300 font-bold text-sm sm:text-base">
            4. <InlineMath math="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
          </div>
        </div>
      </section>

      {/* Section 03: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Interactive Laboratory: Quadratic Equation Solver</h3>
        </div>
        <QuadraticEquationSolver />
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
          <span>Module 08 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>Quadratic formula: <InlineMath math="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />. Always check <InlineMath math="a \ne 0" />.</li>
          <li>When <InlineMath math="D < 0" />, roots are non-real complex numbers <InlineMath math="x = \frac{-b \pm i\sqrt{|D|}}{2a}" />.</li>
        </ul>
      </section>
    </div>
  );
}
