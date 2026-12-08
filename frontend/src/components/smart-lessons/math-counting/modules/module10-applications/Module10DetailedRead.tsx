import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Award, ShieldCheck, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { BinomialApplicationStudio } from './BinomialApplicationStudio';

interface Module10Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_10_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Finding the Remainder of 7¹⁰³ Divided by 25',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Classic',
    problem: 'Find the remainder when 7¹⁰³ is divided by 25.',
    strategy: 'Express the power of 7 in terms of a base close to a multiple of 25. Notice that 7² = 49 = 50 - 1. Then 7¹⁰³ = 7 · (7²)⁵¹ = 7 · (50 - 1)⁵¹. Expand (50 - 1)⁵¹ using the Binomial Theorem.',
    steps: [
      {
        title: 'Step 1: Express 7¹⁰³ in terms of 7²',
        description: 'Separate one factor of 7:',
        math: '7^{103} = 7 \\times 7^{102} = 7 \\times (7^2)^{51} = 7 \\times (49)^{51}',
      },
      {
        title: 'Step 2: Rewrite 49 as (50 - 1)',
        description: 'Because 50 is an exact multiple of 25:',
        math: '7^{103} = 7 \\times (50 - 1)^{51}',
      },
      {
        title: 'Step 3: Expand (50 - 1)⁵¹ using the Binomial Theorem',
        description: 'Every term except the last contains a power of 50 ≥ 1, so every term except the last is an integer multiple of 50 (and therefore divisible by 25):',
        math: '(50 - 1)^{51} = {}^{51}C_0 50^{51} - {}^{51}C_1 50^{50} + \\dots + {}^{51}C_{50} 50^1 (-1)^{50} + (-1)^{51} = 25k - 1',
      },
      {
        title: 'Step 4: Multiply by the outside factor 7 and adjust for positive remainder',
        description: 'Expand with 7:',
        math: '7^{103} = 7 \\times (25k - 1) = 175k - 7',
      },
      {
        title: 'Step 5: Convert negative remainder (-7) to a standard positive remainder modulo 25',
        description: 'Add and subtract 25:',
        math: '175k - 7 = 175k - 25 + (25 - 7) = 25(7k - 1) + 18',
      },
    ],
    finalAnswer: 'The remainder is 18.',
    keyTakeaway: 'When the binomial remainder calculation yields a negative number -r, the true positive remainder modulo M is M - r (here 25 - 7 = 18).',
  },
  {
    id: 2,
    title: 'Divisibility Proof via Binomial Expansion',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'Prove that for all positive integers n, 6ⁿ - 5n - 1 is always divisible by 25.',
    strategy: 'Write 6ⁿ as (1 + 5)ⁿ and expand using the Binomial Theorem. The first two terms will cancel with -5n - 1, leaving terms with 5² = 25 as a common factor.',
    steps: [
      {
        title: 'Step 1: Expand 6ⁿ = (1 + 5)ⁿ',
        description: 'By the Binomial Theorem:',
        math: '6^n = (1 + 5)^n = {}^{n}C_0 + {}^{n}C_1 (5) + {}^{n}C_2 (5^2) + {}^{n}C_3 (5^3) + \\dots + {}^{n}C_n (5^n)',
      },
      {
        title: 'Step 2: Substitute nC₀ = 1 and nC₁ = n',
        description: 'The first two terms evaluate directly to:',
        math: '6^n = 1 + 5n + {}^{n}C_2 (25) + {}^{n}C_3 (125) + \\dots',
      },
      {
        title: 'Step 3: Subtract 5n + 1 from both sides',
        description: 'Rearranging the equation:',
        math: '6^n - 5n - 1 = 25 \\left[ {}^{n}C_2 + {}^{n}C_3 (5) + \\dots + {}^{n}C_n (5^{n-2}) \\right]',
      },
      {
        title: 'Conclusion',
        description: 'Since the expression in brackets is an integer k for all n ≥ 2 (and equals 0 for n = 1):',
        math: '6^n - 5n - 1 = 25k \\implies \\text{divisible by 25}',
      },
    ],
    finalAnswer: '6ⁿ - 5n - 1 is divisible by 25 for all n ∈ ℕ (Q.E.D.).',
    keyTakeaway: 'To prove (1 + a)ⁿ - an - 1 is divisible by a², expand (1 + a)ⁿ; the constant and linear terms 1 + an cancel identically.',
  },
  {
    id: 3,
    title: 'Small-x Approximation to 4 Decimal Places',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Practical Math',
    problem: 'Evaluate (0.99)⁵ to 4 decimal places using the Binomial Theorem.',
    strategy: 'Express 0.99 as 1 - 0.01. Use the expansion (1 - x)⁵ = 1 - 5x + 10x² - 10x³ + ... where x = 0.01 = 10⁻².',
    steps: [
      {
        title: 'Express 0.99 in binomial form',
        description: 'Write as (1 - x)ⁿ:',
        math: '(0.99)^5 = (1 - 0.01)^5 = (1 - 10^{-2})^5',
      },
      {
        title: 'Expand up to the x³ term',
        description: 'Notice that x² = 10⁻⁴ and x³ = 10⁻⁶:',
        math: '(1 - 0.01)^5 = 1 - 5(0.01) + 10(0.01)^2 - 10(0.01)^3 + \\dots',
      },
      {
        title: 'Calculate numerical values of each term',
        description: 'Term 1: 1.00000. Term 2: -0.05000. Term 3: +0.00100. Term 4: -0.00001 (negligible for 4 decimal places):',
        math: '= 1 - 0.05 + 0.0010 - 0.00001 = 0.9510',
      },
    ],
    finalAnswer: '(0.99)⁵ ≈ 0.9510',
    keyTakeaway: 'For |x| < 0.1, the first 3 terms of the binomial expansion capture over 99.99% of the exact numerical value.',
  },
  {
    id: 4,
    title: 'Binomial Expansion for Negative / Fractional Index',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / Olympiad',
    problem: 'Find the coefficient of x⁴ in the expansion of (1 - 2x)⁻² for |x| < 1/2.',
    strategy: 'Use the generalized binomial expansion for negative integer index: (1 - x)⁻² = 1 + 2x + 3x² + 4x³ + ... + (r + 1)xʳ. Replace x with 2x.',
    steps: [
      {
        title: 'Standard expansion of (1 - u)⁻²',
        description: 'For any |u| < 1, the expansion is:',
        math: '(1 - u)^{-2} = 1 + 2u + 3u^2 + 4u^3 + \\dots + (r + 1)u^r + \\dots',
      },
      {
        title: 'Substitute u = 2x',
        description: 'Here u = 2x, so the general term is:',
        math: 'T_{r+1} = (r + 1)(2x)^r = (r + 1) \\cdot 2^r \\cdot x^r',
      },
      {
        title: 'Extract the coefficient of x⁴',
        description: 'Set r = 4:',
        math: '\\text{Coefficient} = (4 + 1) \\cdot 2^4 = 5 \\times 16 = 80',
      },
    ],
    finalAnswer: 'The coefficient of x⁴ is 80.',
    keyTakeaway: 'For any index n (including negative or rational numbers), (1 - x)⁻¹ = 1 + x + x² + ... and (1 - x)⁻² = 1 + 2x + 3x² + ... provided |x| < 1.',
  },
];

export function Module10DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module10Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 10 • SYNTHESIS & APPLICATIONS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 28 mins
          </span>
          <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Grand Chapter Synthesis
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Applications of the Binomial Theorem
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Culmination of Basic Counting Techniques: calculate <strong className="text-amber-300">huge remainder modular arithmetic</strong>, execute <strong className="text-cyan-300">small-x physics approximations</strong>, explore <strong className="text-emerald-300">fractional/negative expansions</strong>, and review the entire chapter synthesis.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Binomial Remainder Arithmetic: The Modulo Vanishing Principle
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            How do we evaluate remainder expressions like <InlineMath math="7^{103} \pmod{25}" /> without calculating astronomical numbers? We express the base in terms of a multiple of the divisor <InlineMath math="M" />:
          </p>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> The Modulo Vanishing Principle:
            </h4>
            <BlockMath math="(M \cdot k \pm r)^n = (M \cdot k)^n + {}^nC_1 (M \cdot k)^{n-1} (\pm r) + \dots + (\pm r)^n" />
            <p className="text-xs text-white/70">
              Notice that <strong>every single term except the very last</strong> has a factor of <InlineMath math="M \cdot k" />. Therefore, every term except the last is an exact multiple of <InlineMath math="M" />:
            </p>
            <BlockMath math="(M \cdot k \pm r)^n \equiv (\pm r)^n \pmod{M}" />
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
            Generalized Binomial Series for Any Rational Index
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            When <InlineMath math="n \notin \mathbb{N}" /> (i.e. <InlineMath math="n" /> is negative or a rational fraction), the expansion does not terminate; it becomes an infinite convergent series provided <InlineMath math="|x| < 1" />:
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
            <span className="text-cyan-400 font-bold font-heading">Infinite Binomial Expansions (|x| &lt; 1):</span>
            <BlockMath math="(1 - x)^{-1} = 1 + x + x^2 + x^3 + x^4 + \dots" />
            <BlockMath math="(1 + x)^{-1} = 1 - x + x^2 - x^3 + x^4 - \dots" />
            <BlockMath math="(1 - x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \dots + (r + 1)x^r + \dots" />
            <BlockMath math="(1 + x)^{1/2} = 1 + \frac{1}{2}x - \frac{1}{8}x^2 + \frac{1}{16}x^3 - \dots" />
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
            Interactive Laboratory: Binomial Application Studio
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Compute large modular remainders, simulate small-x physics approximations, and explore the Grand Chapter architectural roadmap:
        </p>
        <BinomialApplicationStudio />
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
          Study remainder calculations, divisibility proofs, decimal approximations, and negative index series:
        </p>
        <SolvedExamplesAccordion examples={MODULE_10_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">The Negative Remainder Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When using <InlineMath math="(M - 1)^n" /> with odd <InlineMath math="n" />, the expansion yields <InlineMath math="Mk - 1" />. The remainder is NOT <InlineMath math="-1" />! A mathematical remainder must be non-negative: <InlineMath math="0 \le R < M" />. Always rewrite <InlineMath math="Mk - 1 = M(k-1) + (M - 1)" />, so the remainder is <InlineMath math="M - 1" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Convergence Condition for Rational Exponents</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              The binomial theorem for rational or negative index <InlineMath math="(1 + x)^n" /> is valid IF AND ONLY IF <InlineMath math="|x| < 1" />! If <InlineMath math="|x| \ge 1" />, the infinite series diverges and cannot be evaluated. Always factor out the larger term first to ensure the variable part is strictly less than 1.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Grand Chapter Synthesis */}
      <section className="p-5 sm:p-7 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/30 space-y-4 shadow-xl">
        <h4 className="text-base sm:text-lg font-bold text-white font-heading flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Grand Chapter Synthesis & Mastery Summary
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Counting Foundations</span>
            <p className="text-white/60">Rule of Product (AND), Rule of Sum (OR), and Factorial algebra.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Permutations</span>
            <p className="text-white/60"><InlineMath math="{}^nP_r = \frac{n!}{(n-r)!}" />, multinomial identical items, circular seating.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Combinations</span>
            <p className="text-white/60"><InlineMath math="{}^nC_r = \frac{n!}{r!(n-r)!}" />, polygon diagonals <InlineMath math="\frac{n(n-3)}{2}" />, triangles.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-violet-300 block">Partitions & Mismatch</span>
            <p className="text-white/60">Stars and Bars <InlineMath math="{}^{n+r-1}C_{r-1}" /> and Derangements <InlineMath math="D_n" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Pascal&apos;s Identities</span>
            <p className="text-white/60"><InlineMath math="{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r" />, row sums <InlineMath math="2^n" />, Hockey Stick.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Binomial Analytics</span>
            <p className="text-white/60">General term <InlineMath math="T_{r+1}" />, constant term, middle terms, remainder arithmetic.</p>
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

        <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
          Chapter Completed 10/10 🎉
        </div>
      </div>
    </article>
  );
}
