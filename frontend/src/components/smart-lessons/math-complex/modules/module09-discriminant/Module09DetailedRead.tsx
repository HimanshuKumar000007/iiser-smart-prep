import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { DiscriminantParabolaExplorer } from './DiscriminantParabolaExplorer';

export function Module09DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm9-ex-1',
      number: 1,
      title: 'Classifying Nature of Roots Without Solving',
      difficulty: 'Easy',
      problem: 'Determine the nature of the roots of the quadratic equation $3x^2 - 5x + 7 = 0$ without finding the actual roots.',
      conceptUsed: 'Evaluate $D = b^2 - 4ac$. If $D > 0$, roots are real and distinct; if $D = 0$, roots are real and equal; if $D < 0$, roots are non-real complex conjugates.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify coefficients: $a = 3, b = -5, c = 7$:',
          math: 'a = 3, \\quad b = -5, \\quad c = 7'
        },
        {
          stepNumber: 2,
          explanation: 'Calculate the discriminant $D$:',
          math: 'D = b^2 - 4ac = (-5)^2 - 4(3)(7) = 25 - 84 = -59'
        },
        {
          stepNumber: 3,
          explanation: 'Interpret the sign of $D$:',
          math: 'D = -59 < 0 \\implies \\text{Two non-real complex conjugate roots}'
        }
      ],
      finalAnswer: 'D = -59 < 0 \\implies \\text{Two distinct non-real complex conjugate roots.}',
      verification: 'Using quadratic formula: $x = \\frac{5 \\pm i\\sqrt{59}}{6}$, which is a complex conjugate pair.',
      conceptualTakeaway: 'The sign of the discriminant completely predicts the algebraic and geometric character of the solutions.'
    },
    {
      id: 'm9-ex-2',
      number: 2,
      title: 'Finding Parameter for Equal Real Roots',
      difficulty: 'Medium',
      problem: 'Find the non-zero value of $k$ such that the equation $(k - 1)x^2 - 2(k - 1)x + 1 = 0$ has equal real roots.',
      conceptUsed: 'For equal real roots, the discriminant $D = b^2 - 4ac = 0$. Note that for the equation to remain quadratic, the leading coefficient $k - 1 \\ne 0 \\implies k \\ne 1$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify coefficients: $a = k - 1, b = -2(k - 1), c = 1$ with the condition $k \\ne 1$:',
          math: 'a = k - 1, \\quad b = -2(k - 1), \\quad c = 1, \\quad k \\ne 1'
        },
        {
          stepNumber: 2,
          explanation: 'Set the discriminant to zero:',
          math: 'D = [-2(k - 1)]^2 - 4(k - 1)(1) = 0 \\implies 4(k - 1)^2 - 4(k - 1) = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Factor out $4(k - 1)$:',
          math: '4(k - 1)[(k - 1) - 1] = 0 \\implies 4(k - 1)(k - 2) = 0'
        },
        {
          stepNumber: 4,
          explanation: 'Evaluate possible values: $k = 1$ or $k = 2$. Reject $k = 1$ because the leading coefficient would vanish:',
          math: 'k \\ne 1 \\implies k = 2'
        }
      ],
      finalAnswer: 'k = 2',
      verification: 'Substitute $k = 2$: $(2-1)x^2 - 2(2-1)x + 1 = x^2 - 2x + 1 = (x - 1)^2 = 0$. Root is $x = 1$ (repeated). Verified.',
      conceptualTakeaway: 'Always verify the quadratic existence condition ($a \\ne 0$) when solving parameter problems in IISER IAT!'
    },
    {
      id: 'm9-ex-3',
      number: 3,
      title: 'Parameter Interval for Real Roots',
      difficulty: 'Medium',
      problem: 'Find the set of real values of $m$ for which the equation $x^2 + mx + 9 = 0$ has real roots.',
      conceptUsed: 'Real roots exist if and only if $D \\ge 0$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the discriminant with $a = 1, b = m, c = 9$:',
          math: 'D = m^2 - 4(1)(9) = m^2 - 36'
        },
        {
          stepNumber: 2,
          explanation: 'Set $D \\ge 0$:',
          math: 'm^2 - 36 \\ge 0 \\implies (m - 6)(m + 6) \\ge 0'
        },
        {
          stepNumber: 3,
          explanation: 'Solve the inequality on the real line:',
          math: 'm \\le -6 \\quad \\text{or} \\quad m \\ge 6'
        }
      ],
      finalAnswer: 'm \\in (-\\infty, -6] \\cup [6, \\infty)',
      verification: 'For $m = 6$, $x^2 + 6x + 9 = (x+3)^2 = 0$ (real). For $m = 0 \\in (-6, 6)$, $x^2 + 9 = 0$ (roots $\\pm 3i$, not real). Verified.',
      conceptualTakeaway: 'Real roots include both distinct ($D > 0$) and repeated ($D = 0$) roots; therefore, the condition is non-strict ($D \\ge 0$).'
    },
    {
      id: 'm9-ex-4',
      number: 4,
      title: 'Vertex and Minimum Value of Quadratic Function',
      difficulty: 'Hard',
      problem: 'Find the vertex, axis of symmetry, and minimum value of the quadratic function $f(x) = 2x^2 - 8x + 11$.',
      conceptUsed: 'The vertex of $y = ax^2 + bx + c$ occurs at $x_v = -b/(2a), y_v = -D/(4a) = f(x_v)$. Since $a = 2 > 0$, the parabola opens upwards and $y_v$ is the absolute minimum.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find the x-coordinate of the vertex (axis of symmetry):',
          math: 'x_v = -\\frac{b}{2a} = -\\frac{-8}{2(2)} = \\frac{8}{4} = 2'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate the minimum function value at $x = 2$:',
          math: 'y_v = f(2) = 2(2)^2 - 8(2) + 11 = 8 - 16 + 11 = 3'
        },
        {
          stepNumber: 3,
          explanation: 'Confirm using $D = (-8)^2 - 4(2)(11) = 64 - 88 = -24$:',
          math: 'y_v = -\\frac{D}{4a} = -\\frac{-24}{4(2)} = \\frac{24}{8} = 3'
        }
      ],
      finalAnswer: '\\text{Vertex: } (2, 3), \\quad \\text{Axis of symmetry: } x = 2, \\quad \\text{Minimum value: } 3',
      verification: 'Completing the square: $2(x^2 - 4x) + 11 = 2(x - 2)^2 - 8 + 11 = 2(x - 2)^2 + 3$. Since $(x-2)^2 \\ge 0$, minimum is 3 when $x = 2$. Verified.',
      conceptualTakeaway: 'The vertex formula $( -b/2a, -D/4a )$ connects algebra, calculus, and geometry in a single stroke.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 09 • Quadratic Theory
          </span>
          <span className="text-xs font-mono text-white/40">24 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Discriminant and Nature of Roots — Algebraic &amp; Geometric Analysis
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the discriminant <InlineMath math="D = b^2 - 4ac" /> as a predictive tool for the algebraic character and geometric behavior of quadratic equations and parabolic curves.
        </p>
      </div>

      {/* Section 01: Discriminant Criteria */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Discriminant Classification Theorem</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          For a quadratic equation <InlineMath math="ax^2 + bx + c = 0" /> with real coefficients <InlineMath math="a, b, c \in \mathbb{R}" /> (<InlineMath math="a \ne 0" />), the quantity:
        </p>
        <BlockMath math="D = b^2 - 4ac" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-emerald-400 font-bold block text-sm">D &gt; 0</span>
            <p className="text-white/70 font-sans mt-1">Two distinct real roots. Parabola intersects the <InlineMath math="x" />-axis twice.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
            <span className="text-cyan-400 font-bold block text-sm">D = 0</span>
            <p className="text-white/70 font-sans mt-1">One repeated real root (multiplicity 2). Parabola is tangent to the <InlineMath math="x" />-axis.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <span className="text-rose-400 font-bold block text-sm">D &lt; 0</span>
            <p className="text-white/70 font-sans mt-1">Two non-real complex conjugate roots. Parabola does not intersect the <InlineMath math="x" />-axis.</p>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Interactive Laboratory: Discriminant &amp; Parabola Explorer</h3>
        </div>
        <DiscriminantParabolaExplorer />
      </section>

      {/* Section 03: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 04: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 09 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li><InlineMath math="D = b^2 - 4ac" /> determines root reality, multiplicity, and geometrical <InlineMath math="x" />-intercepts.</li>
          <li>The vertex is always at <InlineMath math="\left(-\frac{b}{2a}, -\frac{D}{4a}\right)" />.</li>
          <li>For real roots to exist, the condition is <InlineMath math="D \ge 0" />.</li>
        </ul>
      </section>
    </div>
  );
}
