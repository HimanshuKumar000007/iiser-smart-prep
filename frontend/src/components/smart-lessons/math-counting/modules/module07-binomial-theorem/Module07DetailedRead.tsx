import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Layers, Sigma } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { BinomialExpansionBuilder } from './BinomialExpansionBuilder';

interface Module07Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_07_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Full Expansion of Fractional Binomial Expression',
    difficulty: 'Standard',
    targetExam: 'NCERT / Foundation',
    problem: 'Expand completely: (2x - 3/x)⁴, x ≠ 0.',
    strategy: 'Use the Binomial Theorem for n = 4 with a = 2x and b = -3/x. Write out all 5 terms systematically with alternating signs.',
    steps: [
      {
        title: 'Step 1: Write the Binomial Theorem expansion for n = 4',
        description: 'Expand with alternating signs:',
        math: '(2x - \\frac{3}{x})^4 = \\sum_{r=0}^4 (-1)^r {}^{4}C_r (2x)^{4-r} (\\frac{3}{x})^r',
      },
      {
        title: 'Step 2: Evaluate each term explicitly',
        description: 'Term 1 (r = 0): ⁴C₀ (2x)⁴ = 1 · 16x⁴ = 16x⁴. Term 2 (r = 1): -⁴C₁ (2x)³ (3/x) = -4 · 8x³ · (3/x) = -96x². Term 3 (r = 2): +⁴C₂ (2x)² (3/x)² = +6 · 4x² · (9/x²) = +216. Term 4 (r = 3): -⁴C₃ (2x)¹ (3/x)³ = -4 · 2x · (27/x³) = -216/x². Term 5 (r = 4): +⁴C₄ (3/x)⁴ = +1 · (81/x⁴) = 81/x⁴.',
      },
      {
        title: 'Step 3: Combine all terms',
        description: 'Write in descending powers of x:',
        math: '(2x - \\frac{3}{x})^4 = 16x^4 - 96x^2 + 216 - \\frac{216}{x^2} + \\frac{81}{x^4}',
      },
    ],
    finalAnswer: '16x⁴ - 96x² + 216 - 216/x² + 81/x⁴',
    keyTakeaway: 'Notice that the expansion of (ax - b/x)ⁿ produces powers of x that decrease by 2 in each successive term (x⁴, x², x⁰, x⁻², x⁻⁴).',
  },
  {
    id: 2,
    title: 'Surd Evaluation via Symmetric Binomial Pairing',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Classic',
    problem: 'Find the exact value of: (√2 + 1)⁵ - (√2 - 1)⁵.',
    strategy: 'Use the conjugate identity: (a + b)ⁿ - (a - b)ⁿ = 2 [ⁿC₁ aⁿ⁻¹ b + ⁿC₃ aⁿ⁻³ b³ + ⁿC₅ aⁿ⁻⁵ b⁵ + ...]. The even-powered terms cancel completely.',
    steps: [
      {
        title: 'Apply the symmetric difference identity',
        description: 'When subtracting (a - b)⁵ from (a + b)⁵, all terms with even powers of b cancel, leaving twice the sum of terms with odd powers of b:',
        math: '(a + b)^5 - (a - b)^5 = 2 \\left[ {}^{5}C_1 a^4 b + {}^{5}C_3 a^2 b^3 + {}^{5}C_5 b^5 \\right]',
      },
      {
        title: 'Substitute a = √2 and b = 1',
        description: 'Notice that a² = 2 and a⁴ = 4:',
        math: '= 2 \\left[ 5 \\cdot (\\sqrt{2})^4 \\cdot 1 + 10 \\cdot (\\sqrt{2})^2 \\cdot 1^3 + 1 \\cdot 1^5 \\right]',
      },
      {
        title: 'Evaluate the arithmetic',
        description: 'Simplify inside the bracket:',
        math: '= 2 \\left[ 5 \\cdot 4 + 10 \\cdot 2 + 1 \\right] = 2 \\left[ 20 + 20 + 1 \\right] = 2 \\times 41 = 82',
      },
    ],
    finalAnswer: '82',
    keyTakeaway: 'Never expand both brackets separately and add/subtract line by line. Always use the pairing formulas (a+b)ⁿ + (a-b)ⁿ = 2(even terms) and (a+b)ⁿ - (a-b)ⁿ = 2(odd terms).',
  },
  {
    id: 3,
    title: 'Coefficient Extraction in Trinomial Products',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find the coefficient of x⁶ in the expansion of: (1 + x + x²)(1 - x)⁸.',
    strategy: 'Distribute (1 + x + x²) across (1 - x)⁸: (1 - x)⁸ + x(1 - x)⁸ + x²(1 - x)⁸. For each component, find the required power of x in (1 - x)⁸.',
    steps: [
      {
        title: 'Step 1: Distribute the trinomial',
        description: 'Split the expression into three simpler parts:',
        math: 'E = (1 - x)^8 + x(1 - x)^8 + x^2(1 - x)^8',
      },
      {
        title: 'Step 2: General term of (1 - x)⁸',
        description: 'The general term is T_{r+1} = (-1)^r ⁸C_r x^r. The coefficient of x^k in (1 - x)⁸ is (-1)^k ⁸C_k.',
      },
      {
        title: 'Step 3: Extract x⁶ from each part',
        description: 'From 1 · (1 - x)⁸: Need x⁶ coefficient = (-1)⁶ ⁸C₆ = +⁸C₂ = 28. From x · (1 - x)⁸: Need x⁵ coefficient = (-1)⁵ ⁸C₅ = -⁸C₃ = -56. From x² · (1 - x)⁸: Need x⁴ coefficient = (-1)⁴ ⁸C₄ = +⁸C₄ = 70.',
      },
      {
        title: 'Step 4: Sum the coefficients',
        description: 'Add the three contributions:',
        math: '\\text{Coefficient of } x^6 = 28 - 56 + 70 = 42',
      },
    ],
    finalAnswer: 'The coefficient of x⁶ is 42.',
    keyTakeaway: 'To find a coefficient in P(x) · (1 ± x)ⁿ, expand the small polynomial P(x) and extract the corresponding shifted coefficients from the binomial.',
  },
  {
    id: 4,
    title: 'Combinatorial Proof of the Binomial Coefficient Sum',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT Conceptual',
    problem: 'Prove algebraically and combinatorially that: C₀ + C₁ + C₂ + ... + C_n = 2ⁿ, and C₀ - C₁ + C₂ - ... + (-1)ⁿ C_n = 0.',
    strategy: 'Substitute x = 1 and x = -1 into the standard binomial expansion of (1 + x)ⁿ.',
    steps: [
      {
        title: 'Step 1: Write the expansion of (1 + x)ⁿ',
        description: 'By the Binomial Theorem:',
        math: '(1 + x)^n = {}^{n}C_0 + {}^{n}C_1 x + {}^{n}C_2 x^2 + \\dots + {}^{n}C_n x^n',
      },
      {
        title: 'Step 2: Substitute x = 1',
        description: 'Setting x = 1 on both sides:',
        math: '(1 + 1)^n = {}^{n}C_0 + {}^{n}C_1 + {}^{n}C_2 + \\dots + {}^{n}C_n \\implies 2^n = \\sum_{r=0}^n {}^{n}C_r',
      },
      {
        title: 'Step 3: Substitute x = -1',
        description: 'Setting x = -1 on both sides:',
        math: '(1 - 1)^n = {}^{n}C_0 - {}^{n}C_1 + {}^{n}C_2 - \\dots + (-1)^n {}^{n}C_n \\implies 0 = \\sum_{r=0}^n (-1)^r {}^{n}C_r',
      },
      {
        title: 'Combinatorial meaning',
        description: 'Choosing any subset of an n-element set corresponds to choosing 0, 1, ..., n elements. Total subsets of an n-element set is |P(S)| = 2ⁿ.',
      },
    ],
    finalAnswer: 'Both fundamental identities rigorously proven.',
    keyTakeaway: 'Substituting x = 1 or x = -1 into binomial expansions is the standard technique for evaluating series involving binomial coefficients.',
  },
];

export function Module07DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module07Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 07 • BINOMIAL FOUNDATIONS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 24 mins
          </span>
          <span className="text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            Algebraic Expansion
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Binomial Theorem for Positive Integral Indices
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          The mathematical masterpiece connecting algebra with combinatorics: understand why coefficients are combinations via the <strong className="text-amber-300">bracket-selection proof</strong>, expand <strong className="text-cyan-300">(a ± b)ⁿ</strong>, and exploit conjugate symmetries.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Why Combinations Appear in Algebraic Expansions
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Consider expanding <InlineMath math="(a + b)^n = (a + b)(a + b)\dots(a + b)" /> (<InlineMath math="n" /> factors).
          </p>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> The Combinatorial Bracket-Selection Proof:
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              When multiplying out the <InlineMath math="n" /> brackets, every term is formed by choosing either <InlineMath math="a" /> or <InlineMath math="b" /> from each bracket.
              To form the term <InlineMath math="a^{n-r} b^r" />, we must choose <InlineMath math="b" /> from exactly <InlineMath math="r" /> brackets, and automatically choose <InlineMath math="a" /> from the remaining <InlineMath math="n - r" /> brackets.
            </p>
            <p className="text-xs text-white/80 font-mono pt-1">
              Number of ways to choose <InlineMath math="r" /> brackets out of <InlineMath math="n" /> is <InlineMath math="{}^nC_r" />.
            </p>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-amber-200 text-xs text-center">
              Therefore, the coefficient of <InlineMath math="a^{n-r} b^r" /> is precisely <InlineMath math="{}^nC_r" />!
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
            Formal Theorem Statement & Essential Forms
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
            <span className="text-amber-400 font-bold font-heading">Theorem 7.1 (Binomial Theorem for n ∈ ℕ):</span>
            <BlockMath math="(a + b)^n = \sum_{r=0}^n {}^n C_r \, a^{n-r} \, b^r = {}^n C_0 a^n + {}^n C_1 a^{n-1}b + \dots + {}^n C_n b^n" />
            
            <div className="pt-2 border-t border-white/5 space-y-2">
              <span className="text-cyan-400 font-bold">Conjugate Symmetric Sum and Difference Identities:</span>
              <BlockMath math="(a + b)^n + (a - b)^n = 2 \left[ {}^n C_0 a^n + {}^n C_2 a^{n-2} b^2 + {}^n C_4 a^{n-4} b^4 + \dots \right]" />
              <BlockMath math="(a + b)^n - (a - b)^n = 2 \left[ {}^n C_1 a^{n-1}b + {}^n C_3 a^{n-3} b^3 + {}^n C_5 a^{n-5} b^5 + \dots \right]" />
            </div>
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
            Interactive Laboratory: Binomial Expansion Builder
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Adjust the binomial power <InlineMath math="n" />, customize coefficients, toggle alternating signs, and inspect the term-by-term table:
        </p>
        <BinomialExpansionBuilder />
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
          Study fractional binomial expansions, conjugate surd pairing, and polynomial coefficient extractions:
        </p>
        <SolvedExamplesAccordion examples={MODULE_07_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Total Terms Count Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              The expansion of <InlineMath math="(a + b)^n" /> has <InlineMath math="n + 1" /> terms, NOT <InlineMath math="n" /> terms! Because the index <InlineMath math="r" /> runs from <InlineMath math="0" /> up to <InlineMath math="n" />, there are always <InlineMath math="n + 1" /> terms.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Alternating Sign Index Shift</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              In <InlineMath math="(a - b)^n" />, terms with ODD <InlineMath math="r" /> are negative (since <InlineMath math="(-b)^r = -b^r" /> for odd <InlineMath math="r" />). Remember that <InlineMath math="T_2" /> has <InlineMath math="r = 1" /> (negative), <InlineMath math="T_3" /> has <InlineMath math="r = 2" /> (positive), and so on.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 07 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Total Terms</span>
            <p className="text-white/60">Exactly <InlineMath math="n + 1" /> terms in <InlineMath math="(a + b)^n" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Sum of Exponents</span>
            <p className="text-white/60">Every term satisfies <InlineMath math="(n - r) + r = n" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Conjugate Pairing</span>
            <p className="text-white/60"><InlineMath math="(a+b)^n \pm (a-b)^n" /> cancels half of the terms instantly.</p>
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
