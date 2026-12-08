import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Layers, TrendingUp } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { FactorialGrowthExplorer } from './FactorialGrowthExplorer';

interface Module02Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_02_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Solving Factorial Fractions with Recurrence Cancellation',
    difficulty: 'Standard',
    targetExam: 'NCERT / Foundation',
    problem: 'Solve for x if: 1 / 6! + 1 / 7! = x / 8!',
    strategy: 'Express all factorials in terms of the smallest factorial (6!) using the recurrence relation n! = n(n-1)!. Multiply the entire equation by 8! to isolate x.',
    steps: [
      {
        title: 'Expand larger factorials in terms of 6!',
        description: 'Notice that 7! = 7 · 6! and 8! = 8 · 7 · 6! = 56 · 6!:',
        math: '\\frac{1}{6!} + \\frac{1}{7 \\times 6!} = \\frac{x}{56 \\times 6!}',
      },
      {
        title: 'Cancel the common 1/6! factor',
        description: 'Multiplying through by 6! yields:',
        math: '1 + \\frac{1}{7} = \\frac{x}{56}',
      },
      {
        title: 'Simplify the left-hand side and solve for x',
        description: 'Combine the fractions on the left:',
        math: '\\frac{8}{7} = \\frac{x}{56} \\implies x = \\frac{8 \\times 56}{7} = 8 \\times 8 = 64',
      },
    ],
    finalAnswer: 'x = 64',
    keyTakeaway: 'Never compute large factorials explicitly when simplifying algebraic equations. Factor out the smallest factorial term immediately.',
  },
  {
    id: 2,
    title: 'Number of Trailing Zeros in 100! via Legendre Formula',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Classic',
    problem: 'Find the number of consecutive zeros at the end of the expansion of 100! (100 factorial).',
    strategy: 'Each trailing zero is produced by a factor of 10 = 2 × 5. In any factorial n!, factors of 2 are always strictly more numerous than factors of 5. Therefore, the number of trailing zeros equals the highest power of 5 dividing 100!, given by Legendre\'s formula: E_5(100!).',
    steps: [
      {
        title: 'Set up Legendre\'s Formula for p = 5 and n = 100',
        description: 'Sum the integer quotients of 100 divided by increasing powers of 5:',
        math: 'E_5(100!) = \\left\\lfloor \\frac{100}{5} \\right\\rfloor + \\left\\lfloor \\frac{100}{25} \\right\\rfloor + \\left\\lfloor \\frac{100}{125} \\right\\rfloor + \\dots',
      },
      {
        title: 'Evaluate each term',
        description: 'Compute floor divisions for each power:',
        math: '\\left\\lfloor \\frac{100}{5} \\right\\rfloor = 20, \\quad \\left\\lfloor \\frac{100}{25} \\right\\rfloor = 4, \\quad \\left\\lfloor \\frac{100}{125} \\right\\rfloor = 0',
      },
      {
        title: 'Sum the terms',
        description: 'Combine the counts:',
        math: 'E_5(100!) = 20 + 4 + 0 = 24',
      },
    ],
    finalAnswer: '100! has exactly 24 trailing zeros.',
    keyTakeaway: 'The number of trailing zeros in n! is always given by ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ... The summation terminates as soon as 5^k > n.',
  },
  {
    id: 3,
    title: 'Exponent of Prime 3 in 50! (Legendre Formula)',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find the largest integer k such that 3^k divides 50! completely. In other words, calculate E_3(50!).',
    strategy: 'Use Legendre\'s formula with n = 50 and prime p = 3. Continue dividing by powers of 3 (3, 9, 27, 81, ...) until the power exceeds 50.',
    steps: [
      {
        title: 'Express Legendre\'s sum for p = 3',
        description: 'Powers of 3 to test: 3^1 = 3, 3^2 = 9, 3^3 = 27, 3^4 = 81 > 50:',
        math: 'E_3(50!) = \\left\\lfloor \\frac{50}{3} \\right\\rfloor + \\left\\lfloor \\frac{50}{9} \\right\\rfloor + \\left\\lfloor \\frac{50}{27} \\right\\rfloor',
      },
      {
        title: 'Calculate integer quotients',
        description: 'Perform integer divisions:',
        math: '\\lfloor 50 / 3 \\rfloor = 16, \\quad \\lfloor 50 / 9 \\rfloor = 5, \\quad \\lfloor 50 / 27 \\rfloor = 1',
      },
      {
        title: 'Sum the quotients',
        description: 'Total exponent:',
        math: 'k = 16 + 5 + 1 = 22',
      },
    ],
    finalAnswer: 'k = 22 (meaning 3^22 divides 50!, but 3^23 does not).',
    keyTakeaway: 'Legendre\'s formula works for ANY prime p. For composite bases like 6 or 12, break them into prime factors (e.g., 6 = 2 × 3) and find min(E_2, E_3) = E_3.',
  },
  {
    id: 4,
    title: 'Solving Quadratic Factorial Equations',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT Problem Solving',
    problem: 'Find all positive integers n such that: (n + 2)! = 42 · n!',
    strategy: 'Use the recurrence property (n+2)! = (n+2)(n+1) · n!. Divide both sides by n! to obtain an algebraic quadratic equation in n.',
    steps: [
      {
        title: 'Expand the left-hand factorial',
        description: 'Decompose (n+2)! down to n!:',
        math: '(n + 2)(n + 1) \\cdot n! = 42 \\cdot n!',
      },
      {
        title: 'Divide by n! (valid since n! ≠ 0)',
        description: 'This leaves a quadratic equation:',
        math: '(n + 2)(n + 1) = 42',
      },
      {
        title: 'Expand and solve the quadratic',
        description: 'Rearrange into standard form:',
        math: 'n^2 + 3n + 2 = 42 \\implies n^2 + 3n - 40 = 0 \\implies (n + 8)(n - 5) = 0',
      },
      {
        title: 'Reject non-positive roots',
        description: 'Since n must be a positive integer in standard factorial arithmetic, n = -8 is rejected:',
        math: 'n = 5',
      },
    ],
    finalAnswer: 'n = 5 (Verification: 7! = 5040, 42 × 5! = 42 × 120 = 5040 ✓)',
    keyTakeaway: 'The ratio (n+k)! / n! always simplifies to the product of k consecutive integers: (n+k)(n+k-1)...(n+1).',
  },
];

export function Module02DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module02Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 02 • FOUNDATIONS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 22 mins
          </span>
          <span className="text-xs text-cyan-400 font-mono bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            Algebra & Number Theory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Factorials and Counting Foundations
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Uncover the recursive elegance of the factorial function, understand why <strong className="text-amber-300">0! = 1</strong> with mathematical rigor, and calculate prime powers and trailing zeros using <strong className="text-cyan-300">Legendre&apos;s Theorem</strong>.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            The Factorial Operator: Definition & The Zero Mystery
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            For any positive integer <InlineMath math="n" />, the factorial <InlineMath math="n!" /> (read as <em>&quot;n factorial&quot;</em>) is defined as the product of all positive integers less than or equal to <InlineMath math="n" />:
          </p>
          <BlockMath math="n! = n \times (n-1) \times (n-2) \times \dots \times 3 \times 2 \times 1" />

          {/* Derivation of 0! = 1 */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-3">
            <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Rigorous Derivation: Why Does 0! = 1?
            </h4>
            <p className="text-white/80 text-xs sm:text-[13px]">
              Many students erroneously assume <InlineMath math="0! = 0" /> because multiplication by zero produces zero. However, <InlineMath math="0! = 1" /> is required by both recursive algebra and combinatorics:
            </p>
            <div className="space-y-2 font-mono text-xs text-white/90 bg-black/40 p-3 rounded-lg border border-white/5">
              <p>1. Recurrence relation: <InlineMath math="n! = n \times (n-1)! \implies (n-1)! = \frac{n!}{n}" /></p>
              <p>2. Setting <InlineMath math="n = 1" />: <InlineMath math="(1 - 1)! = \frac{1!}{1} \implies 0! = \frac{1}{1} = 1" /></p>
              <p>3. Combinatorial meaning: The number of ways to arrange an empty set of 0 objects is exactly 1 (the null arrangement).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Mathematical Derivations & Rigorous Formulations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            2
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Legendre&apos;s Formula (de Polignac&apos;s Theorem)
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            When preparing for the IISER Aptitude Test, questions frequently ask for the largest power of a prime <InlineMath math="p" /> that divides <InlineMath math="n!" />. Writing out the full multiplication is impossible (e.g. <InlineMath math="50!" /> has 65 digits).
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs sm:text-sm">
            <span className="text-cyan-400 font-bold">Theorem 2.1 (Legendre&apos;s Formula):</span>
            <p className="text-white/70 font-sans">
              Let <InlineMath math="p" /> be a prime number and <InlineMath math="n" /> a positive integer. The exponent of <InlineMath math="p" /> in the prime factorization of <InlineMath math="n!" />, denoted <InlineMath math="E_p(n!)" />, is:
            </p>
            <BlockMath math="E_p(n!) = \sum_{k=1}^\infty \left\lfloor \frac{n}{p^k} \right\rfloor = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \dots" />
            <p className="text-white/60 font-sans text-xs">
              <strong>Proof Intuition:</strong> Multiples of <InlineMath math="p" /> contribute 1 factor; multiples of <InlineMath math="p^2" /> contribute an additional factor; multiples of <InlineMath math="p^3" /> contribute a third factor, and so forth.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Laboratory Component */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            3
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Interactive Laboratory: Factorial & Legendre Studio
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Compute arbitrary-precision factorials, observe the explosive super-exponential growth, and calculate prime powers and trailing zeros with Legendre&apos;s formula:
        </p>
        <FactorialGrowthExplorer />
      </section>

      {/* Section 4: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            4
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Fully Solved IISER IAT Exemplar Problems
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Work through these standard IISER IAT problems focusing on algebraic cancellations, Legendre evaluations, and trailing zeros:
        </p>
        <SolvedExamplesAccordion examples={MODULE_02_EXAMPLES} />
      </section>

      {/* Section 5: Common Traps & High-Yield Exam Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-300 flex items-center justify-center font-mono text-xs font-bold">
            5
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Common Traps & High-Yield Pitfalls
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">The Non-Linearity Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Factorial does <strong>not</strong> distribute over addition, subtraction, or multiplication! Specifically, <InlineMath math="(a + b)! \neq a! + b!" />, <InlineMath math="(a - b)! \neq a! - b!" />, and <InlineMath math="(ab)! \neq a! \times b!" />. For instance, <InlineMath math="(2+3)! = 120" />, but <InlineMath math="2! + 3! = 2 + 6 = 8" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Legendre with Composite Bases</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Legendre&apos;s formula only applies directly to <em>prime numbers</em>. To find the exponent of a composite number like 12 in <InlineMath math="n!" />, first express <InlineMath math="12 = 2^2 \times 3" />. Then calculate <InlineMath math="E_2(n!)" /> and <InlineMath math="E_3(n!)" />, and take <InlineMath math="\min(\lfloor E_2 / 2 \rfloor, E_3)" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 02 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Recurrence Base</span>
            <p className="text-white/60"><InlineMath math="n! = n(n-1)!" /> and <InlineMath math="0! = 1" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Legendre Formula</span>
            <p className="text-white/60"><InlineMath math="E_p(n!) = \sum \lfloor n/p^k \rfloor" /> for any prime <InlineMath math="p" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Trailing Zeros</span>
            <p className="text-white/60">Count of zeros at the end of <InlineMath math="n!" /> is strictly governed by <InlineMath math="E_5(n!)" />.</p>
          </div>
        </div>
      </section>

      {/* Bottom Action & Progress Navigation */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onPrev}
          className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading flex items-center gap-2 border bg-[#090D22] text-white/80 hover:text-white border-white/10 hover:bg-white/5 cursor-pointer transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Previous Concept
        </button>

        <button
          onClick={onToggleComplete}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              : 'bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/20'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Module Completed ✓' : 'Mark Module Complete'}</span>
        </button>

        <button
          onClick={onNext}
          className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading flex items-center gap-2 border bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border-amber-500/30 cursor-pointer transition-all"
        >
          <span>Next Concept</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
