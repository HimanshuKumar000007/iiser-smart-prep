import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { ModulusConjugateExplorer } from './ModulusConjugateExplorer';

export function Module04DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm4-ex-1',
      number: 1,
      title: 'Finding Modulus and Conjugate',
      difficulty: 'Easy',
      problem: 'Find the modulus $|z|$ and complex conjugate $\\bar{z}$ for: $z = 3 - 4i$.',
      conceptUsed: 'For $z = a + ib$, $|z| = \\sqrt{a^2 + b^2}$ and $\\bar{z} = a - ib$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify the real and imaginary components: $a = 3, b = -4$:',
          math: 'a = 3, \\quad b = -4'
        },
        {
          stepNumber: 2,
          explanation: 'Calculate the modulus using the Euclidean distance from origin:',
          math: '|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5'
        },
        {
          stepNumber: 3,
          explanation: 'Reflect across the real axis by negating the imaginary part:',
          math: '\\bar{z} = 3 - (-4i) = 3 + 4i'
        }
      ],
      finalAnswer: '|z| = 5, \\quad \\bar{z} = 3 + 4i',
      verification: '$z \\bar{z} = (3 - 4i)(3 + 4i) = 3^2 - (4i)^2 = 9 + 16 = 25 = |z|^2$. Matches.',
      conceptualTakeaway: 'The conjugate reflects $z$ across the real axis, while the modulus gives its radial distance from the origin.'
    },
    {
      id: 'm4-ex-2',
      number: 2,
      title: 'Verifying the Fundamental Identity z z̄ = |z|²',
      difficulty: 'Easy',
      problem: 'Verify that $z \\bar{z} = |z|^2$ for the complex number $z = -2 + 5i$.',
      conceptUsed: 'Algebraically expand $z \\bar{z} = (a + ib)(a - ib) = a^2 - i^2 b^2 = a^2 + b^2 = |z|^2$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Write the complex conjugate of $z = -2 + 5i$:',
          math: '\\bar{z} = -2 - 5i'
        },
        {
          stepNumber: 2,
          explanation: 'Expand the product $z \\bar{z}$:',
          math: 'z \\bar{z} = (-2 + 5i)(-2 - 5i) = (-2)^2 - (5i)^2 = 4 - 25(-1) = 4 + 25 = 29'
        },
        {
          stepNumber: 3,
          explanation: 'Compute $|z|^2$ independently:',
          math: '|z|^2 = (\\sqrt{(-2)^2 + 5^2})^2 = 4 + 25 = 29'
        }
      ],
      finalAnswer: 'z \\bar{z} = |z|^2 = 29',
      verification: 'Both LHS and RHS evaluate identically to 29.',
      conceptualTakeaway: 'The product of any complex number with its conjugate is always a non-negative real number.'
    },
    {
      id: 'm4-ex-3',
      number: 3,
      title: 'Evaluating Complex Reciprocal Using Conjugate',
      difficulty: 'Medium',
      problem: 'Find the multiplicative inverse (reciprocal) $z^{-1}$ of $z = 2 + 3i$.',
      conceptUsed: 'The reciprocal formula is $z^{-1} = \\frac{1}{z} = \\frac{\\bar{z}}{|z|^2}$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find the conjugate $\\bar{z}$ and squared modulus $|z|^2$:',
          math: '\\bar{z} = 2 - 3i \\\\ |z|^2 = 2^2 + 3^2 = 4 + 9 = 13'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the reciprocal formula:',
          math: 'z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{2 - 3i}{13} = \\frac{2}{13} - \\frac{3}{13}i'
        }
      ],
      finalAnswer: 'z^{-1} = \\frac{2}{13} - \\frac{3}{13}i',
      verification: '$(2 + 3i)\\left(\\frac{2 - 3i}{13}\\right) = \\frac{4 - 9i^2}{13} = \\frac{13}{13} = 1$. Multiplicative identity achieved.',
      conceptualTakeaway: 'Never leave $i$ in a denominator; multiply by $\\bar{z}/\\bar{z}$ to obtain $\\bar{z}/|z|^2$.'
    },
    {
      id: 'm4-ex-4',
      number: 4,
      title: 'Modulus of Product and Quotient Expressions',
      difficulty: 'Hard',
      problem: 'Find the modulus of $z = \\frac{(1 + i)(2 - i)}{3 + 4i}$ without expanding into Cartesian form first.',
      conceptUsed: 'Use the multiplicative properties of modulus: $|z_1 z_2| = |z_1||z_2|$ and $\\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Evaluate the modulus of each factor in the numerator and denominator:',
          math: '\\begin{aligned} |1 + i| &= \\sqrt{1^2 + 1^2} = \\sqrt{2} \\\\ |2 - i| &= \\sqrt{2^2 + (-1)^2} = \\sqrt{4 + 1} = \\sqrt{5} \\\\ |3 + 4i| &= \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5 \\end{aligned}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the modulus product and quotient laws:',
          math: '|z| = \\frac{|1 + i| \\cdot |2 - i|}{|3 + 4i|} = \\frac{\\sqrt{2} \\cdot \\sqrt{5}}{5} = \\frac{\\sqrt{10}}{5}'
        }
      ],
      finalAnswer: '|z| = \\frac{\\sqrt{10}}{5}',
      verification: 'Expanding $z$: $(1+i)(2-i) = 3 + i$. Then $\\frac{3+i}{3+4i} = \\frac{(3+i)(3-4i)}{25} = \\frac{13 - 9i}{25}$. Modulus: $\\sqrt{13^2 + 9^2}/25 = \\sqrt{250}/25 = 5\\sqrt{10}/25 = \\sqrt{10}/5$. Verified.',
      conceptualTakeaway: 'Applying modulus rules directly is drastically faster than algebraic expansion in IISER IAT.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 04 • Complex Foundations
          </span>
          <span className="text-xs font-mono text-white/40">24 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Magnitude and Reflection — Modulus, Conjugate and Important Properties
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Unpack the central geometric and algebraic invariants of complex numbers: modulus <InlineMath math="|z|" />, conjugate <InlineMath math="\bar{z}" />, the identity <InlineMath math="z\bar{z} = |z|^2" />, and the foundational Triangle Inequality.
        </p>
      </div>

      {/* Section 01: Modulus */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Modulus of a Complex Number</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The <strong className="text-white">modulus</strong> (or absolute value) of <InlineMath math="z = a + ib" /> represents the radial distance from the origin <InlineMath math="(0, 0)" /> to <InlineMath math="(a, b)" /> on the Argand plane:
        </p>
        <BlockMath math="|z| = \sqrt{a^2 + b^2} \ge 0" />
      </section>

      {/* Section 02: Complex Conjugate */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Complex Conjugate and Reflection</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The <strong className="text-white">complex conjugate</strong> of <InlineMath math="z = a + ib" />, denoted by <InlineMath math="\bar{z}" />, is obtained by reflecting <InlineMath math="z" /> across the real axis:
        </p>
        <BlockMath math="\bar{z} = a - ib" />
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
          <span className="text-xs text-amber-200/60 uppercase block mb-1">Fundamental Invariant</span>
          <span className="text-base sm:text-lg font-bold text-amber-300">
            <InlineMath math="z \cdot \bar{z} = |z|^2 = a^2 + b^2" />
          </span>
        </div>
      </section>

      {/* Section 03: Triangle Inequality */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>The Triangle Inequality</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In any triangle formed by the origin and two complex vectors <InlineMath math="z_1" /> and <InlineMath math="z_2" />, the length of any side cannot exceed the sum of the lengths of the other two sides:
        </p>
        <BlockMath math="|z_1 + z_2| \le |z_1| + |z_2|" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Equality holds if and only if <InlineMath math="z_1" /> and <InlineMath math="z_2" /> lie on the same ray from the origin (i.e. <InlineMath math="\arg(z_1) = \arg(z_2)" />).
        </p>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Modulus &amp; Conjugate Explorer</h3>
        </div>
        <ModulusConjugateExplorer />
      </section>

      {/* Section 05: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 06: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 04 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li><InlineMath math="|z| = \sqrt{a^2+b^2}" /> and <InlineMath math="\bar{z} = a - ib" />.</li>
          <li><InlineMath math="z\bar{z} = |z|^2" /> and <InlineMath math="z^{-1} = \frac{\bar{z}}{|z|^2}" />.</li>
          <li><InlineMath math="|z_1 z_2| = |z_1||z_2|" /> and <InlineMath math="|z_1/z_2| = |z_1|/|z_2|" />.</li>
          <li>Triangle Inequality: <InlineMath math="||z_1| - |z_2|| \le |z_1 + z_2| \le |z_1| + |z_2|" />.</li>
        </ul>
      </section>
    </div>
  );
}
