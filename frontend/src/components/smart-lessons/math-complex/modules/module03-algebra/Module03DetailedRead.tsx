import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { ComplexArithmeticStudio } from './ComplexArithmeticStudio';

export function Module03DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm3-ex-1',
      number: 1,
      title: 'Multiplication of Two Complex Numbers',
      difficulty: 'Easy',
      problem: 'Multiply and express in standard form: $(2 + 3i)(4 - i)$.',
      conceptUsed: 'Use the distributive property: $(a+ib)(c+id) = (ac - bd) + i(ad + bc)$, substituting $i^2 = -1$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Expand using the FOIL (First, Outer, Inner, Last) method:',
          math: '(2 + 3i)(4 - i) = 2(4) + 2(-i) + 3i(4) + 3i(-i)'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate each term, noting $3i(-i) = -3i^2$:',
          math: '= 8 - 2i + 12i - 3i^2'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $i^2 = -1$ and combine real and imaginary components:',
          math: '= 8 + 10i - 3(-1) = 8 + 10i + 3 = 11 + 10i'
        }
      ],
      finalAnswer: '(2 + 3i)(4 - i) = 11 + 10i',
      verification: 'Real part: $2(4) - 3(-1) = 8 + 3 = 11$. Imaginary part: $2(-1) + 3(4) = -2 + 12 = 10$. Matches formula.',
      conceptualTakeaway: 'The sign of the product of imaginary terms flips because $i \\times i = -1$.'
    },
    {
      id: 'm3-ex-2',
      number: 2,
      title: 'Division via Complex Conjugate Realization',
      difficulty: 'Medium',
      problem: 'Simplify and express in the form $a + ib$: $\\frac{3 + 4i}{1 - 2i}$.',
      conceptUsed: 'To divide by a complex number, multiply numerator and denominator by the complex conjugate of the denominator so the denominator becomes a real number ($c^2 + d^2$).',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify the conjugate of the denominator $1 - 2i$, which is $1 + 2i$. Multiply top and bottom:',
          math: '\\frac{3 + 4i}{1 - 2i} = \\frac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)}'
        },
        {
          stepNumber: 2,
          explanation: 'Expand the denominator: $(1 - 2i)(1 + 2i) = 1^2 - (2i)^2 = 1 - 4(-1) = 1 + 4 = 5$:',
          math: '\\text{Denominator} = 5'
        },
        {
          stepNumber: 3,
          explanation: 'Expand the numerator: $(3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i^2 = 3 + 10i - 8 = -5 + 10i$:',
          math: '\\text{Numerator} = -5 + 10i'
        },
        {
          stepNumber: 4,
          explanation: 'Divide both terms by the real denominator 5:',
          math: '\\frac{-5 + 10i}{5} = \\frac{-5}{5} + i\\frac{10}{5} = -1 + 2i'
        }
      ],
      finalAnswer: '\\frac{3 + 4i}{1 - 2i} = -1 + 2i',
      verification: 'Multiply back: $(-1 + 2i)(1 - 2i) = -1 + 2i + 2i - 4i^2 = -1 + 4i + 4 = 3 + 4i$. Perfect.',
      conceptualTakeaway: 'Division is executed by real-ifying the denominator through multiplication by its conjugate.'
    },
    {
      id: 'm3-ex-3',
      number: 3,
      title: 'Higher Power Expansion of Binomial Complex Term',
      difficulty: 'Medium',
      problem: 'Evaluate $(1 + i)^4$ and express in standard Cartesian form.',
      conceptUsed: 'Use the repeated squaring technique: $(1 + i)^4 = \\left((1 + i)^2\\right)^2$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the base square $(1 + i)^2$:',
          math: '(1 + i)^2 = 1^2 + 2(1)(i) + i^2 = 1 + 2i - 1 = 2i'
        },
        {
          stepNumber: 2,
          explanation: 'Square the resulting purely imaginary quantity:',
          math: '((1 + i)^2)^2 = (2i)^2 = 4i^2 = 4(-1) = -4'
        }
      ],
      finalAnswer: '(1 + i)^4 = -4 + 0i = -4',
      verification: '$(1+i)^2 = 2i$. Squaring $2i$ gives $4(-1) = -4$. Result is a purely real negative number.',
      conceptualTakeaway: '$(1+i)^2 = 2i$ and $(1-i)^2 = -2i$ are high-speed IISER IAT shortcuts.'
    },
    {
      id: 'm3-ex-4',
      number: 4,
      title: 'Solving Complex Equations for Unknown Complex z',
      difficulty: 'Hard',
      problem: 'Find the complex number $z = x + iy$ that satisfies: $(2 - 3i)z = 4 + i$.',
      conceptUsed: 'Isolate $z$ by dividing: $z = \\frac{4 + i}{2 - 3i}$, then rationalize using the conjugate $2 + 3i$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Express $z$ as a quotient of complex numbers:',
          math: 'z = \\frac{4 + i}{2 - 3i}'
        },
        {
          stepNumber: 2,
          explanation: 'Multiply top and bottom by the conjugate of $2 - 3i$, which is $2 + 3i$:',
          math: 'z = \\frac{(4 + i)(2 + 3i)}{(2 - 3i)(2 + 3i)}'
        },
        {
          stepNumber: 3,
          explanation: 'Expand the denominator: $2^2 + (-3)^2 = 4 + 9 = 13$:',
          math: '\\text{Denominator} = 13'
        },
        {
          stepNumber: 4,
          explanation: 'Expand the numerator: $(4 + i)(2 + 3i) = 8 + 12i + 2i + 3i^2 = 8 + 14i - 3 = 5 + 14i$:',
          math: 'z = \\frac{5 + 14i}{13} = \\frac{5}{13} + \\frac{14}{13}i'
        }
      ],
      finalAnswer: 'z = \\frac{5}{13} + \\frac{14}{13}i',
      verification: '$(2 - 3i)\\left(\\frac{5 + 14i}{13}\\right) = \\frac{10 + 28i - 15i - 42i^2}{13} = \\frac{10 + 13i + 42}{13} = \\frac{52 + 13i}{13} = 4 + i$. Verified.',
      conceptualTakeaway: 'Complex linear equations $Az = B$ are solved by $z = B/A = B\\bar{A}/|A|^2$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 03 • Complex Foundations
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Algebra of Complex Numbers — Operations &amp; Field Axioms
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the four fundamental operations on complex numbers: component-wise addition and subtraction, full algebraic expansion for multiplication, and conjugate realization for division.
        </p>
      </div>

      {/* Section 01: Addition and Subtraction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Addition and Subtraction of Complex Numbers</h3>
        </div>
        
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Addition and subtraction proceed component-wise, exactly like vector addition:
        </p>

        <BlockMath math="(a + ib) \pm (c + id) = (a \pm c) + i(b \pm d)" />

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The real parts combine together, and the imaginary parts combine together.
        </p>
      </section>

      {/* Section 02: Multiplication */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Multiplication of Complex Numbers</h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Multiplication follows ordinary binomial expansion with the key substitution <InlineMath math="i^2 = -1" />:
        </p>

        <BlockMath math="(a + ib)(c + id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc)" />
      </section>

      {/* Section 03: Division */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Division &amp; Conjugate Realization</h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          To divide by a nonzero complex number <InlineMath math="c + id \ne 0" />, multiply top and bottom by the complex conjugate <InlineMath math="c - id" />:
        </p>

        <BlockMath math="\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{(c + id)(c - id)} = \frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}" />

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Since <InlineMath math="c^2 + d^2 > 0" /> for all non-zero denominators, this guarantees standard form.
        </p>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Complex Arithmetic Studio</h3>
        </div>
        <ComplexArithmeticStudio />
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
          <span>Module 03 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>Multiplication: <InlineMath math="(a+ib)(c+id) = (ac-bd) + i(ad+bc)" />.</li>
          <li>Division: <InlineMath math="\frac{z_1}{z_2} = \frac{z_1 \bar{z_2}}{|z_2|^2}" /> for <InlineMath math="z_2 \ne 0" />.</li>
          <li>Shortcut identities: <InlineMath math="(1+i)^2 = 2i" />, <InlineMath math="(1-i)^2 = -2i" />, <InlineMath math="(1+i)^4 = -4" />.</li>
        </ul>
      </section>
    </div>
  );
}
