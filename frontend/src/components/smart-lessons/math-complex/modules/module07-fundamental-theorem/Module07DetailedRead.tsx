import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { PolynomialRootsExplorer } from './PolynomialRootsExplorer';

export function Module07DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm7-ex-1',
      number: 1,
      title: 'Finding All Complex Roots of a Cubic Equation',
      difficulty: 'Easy',
      problem: 'Find all roots of the polynomial equation $z^3 - 8 = 0$ over the complex numbers.',
      conceptUsed: 'By the Fundamental Theorem of Algebra, a degree 3 polynomial has exactly 3 complex roots. Factor using $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Apply the difference of cubes formula $z^3 - 2^3 = 0$:',
          math: '(z - 2)(z^2 + 2z + 4) = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Set the first factor to zero to find the real root:',
          math: 'z - 2 = 0 \\implies z_1 = 2'
        },
        {
          stepNumber: 3,
          explanation: 'Solve the remaining quadratic factor $z^2 + 2z + 4 = 0$ using the quadratic formula:',
          math: 'z = \\frac{-2 \\pm \\sqrt{2^2 - 4(1)(4)}}{2} = \\frac{-2 \\pm \\sqrt{4 - 16}}{2} = \\frac{-2 \\pm \\sqrt{-12}}{2} = \\frac{-2 \\pm 2i\\sqrt{3}}{2} = -1 \\pm i\\sqrt{3}'
        }
      ],
      finalAnswer: 'z = 2, \\quad z = -1 + i\\sqrt{3}, \\quad z = -1 - i\\sqrt{3}',
      verification: 'Degree is 3; exactly 3 roots found. The two non-real roots $-1 \\pm i\\sqrt{3}$ are complex conjugates. Verified.',
      conceptualTakeaway: 'Every cubic polynomial with real coefficients has either 3 real roots or 1 real root and 2 complex conjugate roots.'
    },
    {
      id: 'm7-ex-2',
      number: 2,
      title: 'Constructing Real Polynomial from Specified Complex Roots',
      difficulty: 'Medium',
      problem: 'Construct a polynomial of lowest degree with real coefficients having $2$ and $1 + 3i$ as roots.',
      conceptUsed: 'By the Complex Conjugate Root Theorem, if a polynomial has real coefficients and $1 + 3i$ is a root, then its conjugate $1 - 3i$ must also be a root.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify the complete set of required roots including the conjugate:',
          math: 'z_1 = 2, \\quad z_2 = 1 + 3i, \\quad z_3 = 1 - 3i'
        },
        {
          stepNumber: 2,
          explanation: 'Multiply the factors corresponding to the complex conjugate pair:',
          math: '(z - (1 + 3i))(z - (1 - 3i)) = ((z - 1) - 3i)((z - 1) + 3i) = (z - 1)^2 - (3i)^2 = (z^2 - 2z + 1) + 9 = z^2 - 2z + 10'
        },
        {
          stepNumber: 3,
          explanation: 'Multiply by the remaining linear factor $(z - 2)$:',
          math: 'P(z) = (z - 2)(z^2 - 2z + 10) = z(z^2 - 2z + 10) - 2(z^2 - 2z + 10) = z^3 - 2z^2 + 10z - 2z^2 + 4z - 20 = z^3 - 4z^2 + 14z - 20'
        }
      ],
      finalAnswer: 'P(z) = z^3 - 4z^2 + 14z - 20',
      verification: 'All coefficients are real numbers (1, -4, 14, -20). The degree is 3, which is the minimal possible degree.',
      conceptualTakeaway: 'Pairs of complex conjugate roots $(a \\pm ib)$ always combine into an irreducible real quadratic factor: $z^2 - 2az + (a^2 + b^2)$.'
    },
    {
      id: 'm7-ex-3',
      number: 3,
      title: 'Root Multiplicity & Repeated Roots',
      difficulty: 'Medium',
      problem: 'Find all roots of the equation $(z - 3)^2(z^2 + 9) = 0$ and state their respective multiplicities.',
      conceptUsed: 'The total number of roots counted with multiplicity must equal the polynomial degree $n = 4$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Set each factor to zero:',
          math: '(z - 3)^2 = 0 \\implies z = 3 \\; \\text{with multiplicity 2} \\\\ z^2 + 9 = 0 \\implies z^2 = -9 \\implies z = \\pm 3i'
        },
        {
          stepNumber: 2,
          explanation: 'Summarize all roots and sum the multiplicities:',
          math: 'z_1 = 3 \\; (m=2), \\quad z_2 = 3i \\; (m=1), \\quad z_3 = -3i \\; (m=1) \\implies 2 + 1 + 1 = 4'
        }
      ],
      finalAnswer: 'z = 3 \\; (m=2), \\; z = 3i \\; (m=1), \\; z = -3i \\; (m=1) \\; \\text{(Total: 4 roots)}',
      verification: 'Degree is $2 + 2 = 4$. Total roots counted with multiplicity equals 4. Satisfies FTA.',
      conceptualTakeaway: 'A root $\\alpha$ has multiplicity $m$ if $(z - \\alpha)^m$ divides $P(z)$ but $(z - \\alpha)^{m+1}$ does not.'
    },
    {
      id: 'm7-ex-4',
      number: 4,
      title: 'Factoring x⁴ + 1 Over R and C',
      difficulty: 'Hard',
      problem: 'Factor $x^4 + 1$ into: (a) linear factors over $\\mathbb{C}$, and (b) irreducible quadratic factors over $\\mathbb{R}$.',
      conceptUsed: 'Solve $x^4 = -1 = e^{i\\pi}$, find the 4 complex roots, pair the complex conjugates, and multiply each pair to obtain real quadratic factors.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'The roots of $x^4 = -1$ are given by $e^{i(\\pi + 2k\\pi)/4}$ for $k = 0, 1, 2, 3$:',
          math: 'x_1 = e^{i\\pi/4} = \\frac{1}{\\sqrt{2}} + \\frac{i}{\\sqrt{2}}, \\quad x_2 = e^{i3\\pi/4} = -\\frac{1}{\\sqrt{2}} + \\frac{i}{\\sqrt{2}} \\\\ x_3 = e^{-i3\\pi/4} = -\\frac{1}{\\sqrt{2}} - \\frac{i}{\\sqrt{2}}, \\quad x_4 = e^{-i\\pi/4} = \\frac{1}{\\sqrt{2}} - \\frac{i}{\\sqrt{2}}'
        },
        {
          stepNumber: 2,
          explanation: 'Pair the conjugates $(x_1, x_4)$ and $(x_2, x_3)$:',
          math: '(x - x_1)(x - x_4) = x^2 - 2\\left(\\frac{1}{\\sqrt{2}}\\right)x + 1 = x^2 - \\sqrt{2}x + 1 \\\\ (x - x_2)(x - x_3) = x^2 - 2\\left(-\\frac{1}{\\sqrt{2}}\\right)x + 1 = x^2 + \\sqrt{2}x + 1'
        },
        {
          stepNumber: 3,
          explanation: 'Combine the factors:',
          math: 'x^4 + 1 = (x^2 - \\sqrt{2}x + 1)(x^2 + \\sqrt{2}x + 1)'
        }
      ],
      finalAnswer: 'x^4 + 1 = (x^2 - \\sqrt{2}x + 1)(x^2 + \\sqrt{2}x + 1) \\quad \\text{over } \\mathbb{R}',
      verification: '$(x^2 + 1 - \\sqrt{2}x)(x^2 + 1 + \\sqrt{2}x) = (x^2 + 1)^2 - 2x^2 = x^4 + 2x^2 + 1 - 2x^2 = x^4 + 1$. Verified.',
      conceptualTakeaway: 'Every polynomial with real coefficients can be factored over $\\mathbb{R}$ into linear factors and irreducible quadratic factors.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 07 • Quadratic Theory
          </span>
          <span className="text-xs font-mono text-white/40">22 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Polynomial Roots — The Fundamental Theorem of Algebra
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Understand Carl Friedrich Gauss&apos;s crowning result: why complex numbers provide total algebraic closure, guaranteeing that every degree <InlineMath math="n" /> polynomial has exactly <InlineMath math="n" /> complex roots.
        </p>
      </div>

      {/* Section 01: The Statement of FTA */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Fundamental Theorem of Algebra (FTA)</h3>
        </div>
        
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs sm:text-sm space-y-2">
          <strong className="text-amber-300 font-heading text-sm block">Theorem Statement:</strong>
          <p className="leading-relaxed font-sans">
            Every non-constant single-variable polynomial with complex coefficients has at least one complex root in <InlineMath math="\mathbb{C}" />.
          </p>
          <div className="pt-2 border-t border-amber-500/20 font-mono text-[11px] text-amber-200/80">
            <strong>Immediate Corollary:</strong> A polynomial <InlineMath math="P(z) = a_n z^n + \dots + a_0" /> (<InlineMath math="a_n \ne 0" />) of degree <InlineMath math="n \ge 1" /> has exactly <InlineMath math="n" /> roots in <InlineMath math="\mathbb{C}" />, counted with multiplicity.
          </div>
        </div>
      </section>

      {/* Section 02: Complex Conjugate Root Theorem */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Complex Conjugate Root Theorem</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          For any polynomial <InlineMath math="P(z)" /> whose coefficients <InlineMath math="a_0, a_1, \dots, a_n" /> are strictly <strong className="text-white">real numbers</strong>:
        </p>
        <BlockMath math="P(z_0) = 0 \iff P(\overline{z_0}) = 0" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If <InlineMath math="a + ib" /> (<InlineMath math="b \ne 0" />) is a root, then its conjugate <InlineMath math="a - ib" /> is automatically a root with the exact same multiplicity.
        </p>
      </section>

      {/* Section 03: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Interactive Laboratory: Polynomial Roots &amp; Multiplicity</h3>
        </div>
        <PolynomialRootsExplorer />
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
          <span>Module 07 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>A polynomial of degree <InlineMath math="n" /> has exactly <InlineMath math="n" /> complex roots counted with multiplicity.</li>
          <li>For real polynomials, complex roots always occur in conjugate pairs: <InlineMath math="a \pm ib" />.</li>
          <li>Odd degree real polynomials must possess at least one real root.</li>
        </ul>
      </section>
    </div>
  );
}
