import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Target, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { BinomialGeneralTermFinder } from './BinomialGeneralTermFinder';

interface Module09Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_09_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Finding the Term Independent of x in Fractional Expansion',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'NCERT / IISER IAT Classic',
    problem: 'Find the term independent of x in the expansion of: (3x² / 2 - 1 / 3x)⁹, x ≠ 0.',
    strategy: 'Write down the general term T_{r+1} using the formula T_{r+1} = ⁿC_r aⁿ⁻ʳ bʳ. Collect all powers of x into a single exponent, equate that exponent to 0, solve for r, and calculate the resulting numerical coefficient.',
    steps: [
      {
        title: 'Step 1: Write the general term T_{r+1}',
        description: 'Here n = 9, a = 3x²/2, and b = -1/(3x):',
        math: 'T_{r+1} = {}^{9}C_r \\left( \\frac{3x^2}{2} \\right)^{9-r} \\left( -\\frac{1}{3x} \\right)^r',
      },
      {
        title: 'Step 2: Separate numerical constants from powers of x',
        description: 'Factor out powers of x:',
        math: 'T_{r+1} = {}^{9}C_r \\left(\\frac{3}{2}\\right)^{9-r} \\left(-\\frac{1}{3}\\right)^r \\cdot (x^2)^{9-r} \\cdot (x^{-1})^r = {}^{9}C_r \\left(\\frac{3}{2}\\right)^{9-r} \\left(-\\frac{1}{3}\\right)^r x^{18 - 2r - r}',
      },
      {
        title: 'Step 3: Equate the exponent of x to zero',
        description: 'For the term to be independent of x (i.e. x⁰):',
        math: '18 - 3r = 0 \\implies 3r = 18 \\implies r = 6',
      },
      {
        title: 'Step 4: Calculate T₇ (since r = 6)',
        description: 'Substitute r = 6 into the coefficient:',
        math: 'T_7 = {}^{9}C_6 \\left(\\frac{3}{2}\\right)^{9-6} \\left(-\\frac{1}{3}\\right)^6 = {}^{9}C_3 \\left(\\frac{3}{2}\\right)^3 \\left(\\frac{1}{3^6}\\right) = 84 \\times \\frac{27}{8} \\times \\frac{1}{729} = \\frac{7}{18}',
      },
    ],
    finalAnswer: 'The term independent of x is T₇ = 7/18.',
    keyTakeaway: 'The general term T_{r+1} is the master key to all coefficient problems. Collect constants and group powers of x: x^{p(n-r) - qr}. Equating to 0 yields r.',
  },
  {
    id: 2,
    title: 'Middle Term Calculation for Even Index n = 10',
    difficulty: 'Standard',
    targetExam: 'NCERT / Foundation',
    problem: 'Find the middle term in the expansion of: (x / 3 + 9y)¹⁰.',
    strategy: 'Since n = 10 is an even integer, the expansion has n + 1 = 11 terms. There is exactly one middle term, located at position n/2 + 1 = 5 + 1 = 6th term (T₆, with r = 5).',
    steps: [
      {
        title: 'Identify the middle term position',
        description: 'For n = 10 (even), the middle term is:',
        math: '\\text{Position} = \\frac{n}{2} + 1 = \\frac{10}{2} + 1 = 6\\text{-th term } (T_6)',
      },
      {
        title: 'Apply the general term formula with r = 5',
        description: 'Recall that T₆ has index r = 6 - 1 = 5:',
        math: 'T_6 = {}^{10}C_5 \\left( \\frac{x}{3} \\right)^{10 - 5} (9y)^5 = {}^{10}C_5 \\left( \\frac{x^5}{3^5} \\right) (9^5 y^5)',
      },
      {
        title: 'Simplify the powers of 3',
        description: 'Notice that 9⁵ = (3²)⁵ = 3¹⁰. Thus 3¹⁰ / 3⁵ = 3⁵ = 243:',
        math: 'T_6 = {}^{10}C_5 \\cdot 3^5 \\cdot x^5 y^5 = 252 \\times 243 \\times x^5 y^5 = 61,236 \\, x^5 y^5',
      },
    ],
    finalAnswer: 'T₆ = 61,236 x⁵ y⁵',
    keyTakeaway: 'For even n, there is 1 middle term at T_{n/2 + 1} with r = n/2. Its binomial coefficient ⁿC_{n/2} is the maximum coefficient in the entire row.',
  },
  {
    id: 3,
    title: 'Middle Terms for Odd Index n = 9',
    difficulty: 'Standard',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find the middle terms in the expansion of: (3 - x³ / 6)⁹.',
    strategy: 'Since n = 9 is odd, there are n + 1 = 10 terms. There are two middle terms: the (9+1)/2 = 5th term (T₅, r = 4) and the (9+3)/2 = 6th term (T₆, r = 5).',
    steps: [
      {
        title: 'Identify the two middle term positions',
        description: 'For odd n = 9, the middle terms are:',
        math: 'T_{\\frac{9+1}{2}} = T_5 \\quad \\text{and} \\quad T_{\\frac{9+3}{2}} = T_6',
      },
      {
        title: 'Calculate T₅ (r = 4)',
        description: 'Substitute r = 4 into T_{r+1}:',
        math: 'T_5 = {}^{9}C_4 (3)^{9-4} \\left( -\\frac{x^3}{6} \\right)^4 = 126 \\times 3^5 \\times \\frac{x^{12}}{6^4} = 126 \\times 243 \\times \\frac{x^{12}}{1296} = \\frac{189}{8} x^{12}',
      },
      {
        title: 'Calculate T₆ (r = 5)',
        description: 'Substitute r = 5 into T_{r+1}:',
        math: 'T_6 = {}^{9}C_5 (3)^{9-5} \\left( -\\frac{x^3}{6} \\right)^5 = 126 \\times 3^4 \\times \\left(-\\frac{x^{15}}{6^5}\\right) = -\\frac{21}{16} x^{15}',
      },
    ],
    finalAnswer: 'The two middle terms are T₅ = (189/8) x¹² and T₆ = -(21/16) x¹⁵.',
    keyTakeaway: 'For odd n, there are always 2 middle terms at T_{(n+1)/2} and T_{(n+3)/2}. Their binomial coefficients ⁿC_{(n-1)/2} and ⁿC_{(n+1)/2} are equal by symmetry.',
  },
  {
    id: 4,
    title: 'Ratio of Terms from Beginning and End',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Classic',
    problem: 'In the expansion of (2^{1/3} + 3^{-1/3})ⁿ, the ratio of the 7th term from the beginning to the 7th term from the end is 1/6. Find n.',
    strategy: 'Recall that the k-th term from the end of (a + b)ⁿ is equal to the k-th term from the beginning of (b + a)ⁿ, which is T_{(n - k + 2)}. Set up the ratio T₇ / T_{n-5} = 1/6 and solve for n.',
    steps: [
      {
        title: 'Step 1: Write the 7th term from the beginning',
        description: 'Here r = 6:',
        math: 'T_7 = {}^{n}C_6 (2^{1/3})^{n-6} (3^{-1/3})^6 = {}^{n}C_6 \\cdot 2^{(n-6)/3} \\cdot 3^{-2}',
      },
      {
        title: 'Step 2: Write the 7th term from the end',
        description: 'The 7th term from the end corresponds to switching a and b in the 7th term from the beginning:',
        math: 'T\'_7 = {}^{n}C_6 (3^{-1/3})^{n-6} (2^{1/3})^6 = {}^{n}C_6 \\cdot 3^{-(n-6)/3} \\cdot 2^2',
      },
      {
        title: 'Step 3: Equate the ratio T₇ / T\'₇ to 1/6',
        description: 'The combination ⁿC₆ cancels out completely:',
        math: '\\frac{2^{(n-6)/3} \\cdot 3^{-2}}{3^{-(n-6)/3} \\cdot 2^2} = \\frac{1}{6} \\implies \\frac{(2 \\times 3)^{(n-6)/3}}{2^2 \\times 3^2} = \\frac{1}{6}',
      },
      {
        title: 'Step 4: Solve the exponential equation in base 6',
        description: 'Combine base 6 terms:',
        math: '\\frac{6^{(n-6)/3}}{6^2} = 6^{-1} \\implies 6^{(n-6)/3 - 2} = 6^{-1} \\implies \\frac{n-6}{3} - 2 = -1 \\implies \\frac{n-6}{3} = 1 \\implies n = 9',
      },
    ],
    finalAnswer: 'n = 9',
    keyTakeaway: 'The k-th term from the end of (a + b)ⁿ is identically the k-th term from the beginning of (b + a)ⁿ: ⁿC_{k-1} b^{n-k+1} a^{k-1}.',
  },
  {
    id: 5,
    title: 'Numerically Greatest Term (NGT)',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find the numerically greatest term in the expansion of (3 - 5x)¹⁵ when x = 1/5.',
    strategy: 'Use the consecutive term ratio condition: |T_{r+1} / T_r| ≥ 1. Substitute x = 1/5 and solve the inequality for r.',
    steps: [
      {
        title: 'Step 1: Write the consecutive term ratio',
        description: 'For (a + b)ⁿ, the ratio of successive terms is:',
        math: '\\left| \\frac{T_{r+1}}{T_r} \\right| = \\left| \\frac{{}^{n}C_r a^{n-r} b^r}{{}^{n}C_{r-1} a^{n-r+1} b^{r-1}} \\right| = \\frac{n - r + 1}{r} \\cdot \\left| \\frac{b}{a} \\right|',
      },
      {
        title: 'Step 2: Substitute n = 15, a = 3, b = -5x with x = 1/5',
        description: 'Here |b/a| = |-5(1/5) / 3| = |-1/3| = 1/3:',
        math: '\\frac{15 - r + 1}{r} \\cdot \\frac{1}{3} \\ge 1 \\implies \\frac{16 - r}{3r} \\ge 1',
      },
      {
        title: 'Step 3: Solve the linear inequality for r',
        description: 'Multiply by 3r (since r > 0):',
        math: '16 - r \\ge 3r \\implies 4r \\le 16 \\implies r \\le 4',
      },
      {
        title: 'Step 4: Conclude the NGT position',
        description: 'Because r = 4 is an integer boundary, |T₅ / T₄| = 1, meaning the 4th and 5th terms are equal and both are numerically greatest:',
        math: '|T_4| = |T_5|',
      },
    ],
    finalAnswer: 'Both the 4th and 5th terms (T₄ and T₅) are the numerically greatest terms.',
    keyTakeaway: 'When the ratio inequality yields an exact integer r = m, then both T_m and T_{m+1} are equal and numerically greatest. If r is non-integer, take r = ⌊m⌋ and T_{⌊m⌋+1} is the unique NGT.',
  },
];

export function Module09DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module09Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 09 • BINOMIAL ANALYTICS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 28 mins
          </span>
          <span className="text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            High-Yield IISER Core
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          General Term and Middle Terms in Binomial Expansion
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          The mathematical heart of binomial exam problems: master the <strong className="text-amber-300">T_{'{r+1}'} formula</strong>, locate the <strong className="text-cyan-300">term independent of x</strong>, determine <strong className="text-emerald-300">single vs double middle terms</strong>, and compute the numerically greatest term.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            The General Term Formula & The Critical Index Shift
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            In the expansion of <InlineMath math="(a + b)^n" />, every individual term can be represented by a single unified algebraic formula known as the <strong>General Term</strong>:
          </p>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> The General Term Axiom:
            </h4>
            <BlockMath math="T_{r+1} = {}^n C_r \, a^{n-r} \, b^r" />
            <div className="p-3 rounded-lg bg-black/40 border border-rose-500/30 text-rose-300 font-mono text-xs">
              ⚠️ <strong>THE NUMBER-ONE EXAM TRAP:</strong> To evaluate the <InlineMath math="k" />-th term, you must substitute <InlineMath math="r = k - 1" />!
              For example, the 4th term <InlineMath math="T_4" /> has <InlineMath math="r = 3" />.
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
            Middle Term Parity & Term Independent of x Formulations
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Middle Terms */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-amber-400 font-bold font-heading">Middle Term Parity Rules:</span>
              <p className="text-white/70 font-sans">
                <strong>When n is EVEN:</strong> Total terms is <InlineMath math="n+1" /> (odd). There is <strong>exactly 1 middle term</strong>:
              </p>
              <BlockMath math="T_{\frac{n}{2} + 1} \quad \text{with } r = \frac{n}{2}" />
              <p className="text-white/70 font-sans pt-1">
                <strong>When n is ODD:</strong> Total terms is <InlineMath math="n+1" /> (even). There are <strong>exactly 2 middle terms</strong>:
              </p>
              <BlockMath math="T_{\frac{n+1}{2}} \quad \text{and} \quad T_{\frac{n+3}{2}}" />
            </div>

            {/* Term Independent of x */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-cyan-400 font-bold font-heading">Term Independent of x:</span>
              <p className="text-white/70 font-sans">
                For the standard fractional binomial <InlineMath math="(a x^p + b x^{-q})^n" />:
              </p>
              <BlockMath math="T_{r+1} = {}^n C_r a^{n-r} b^r \cdot x^{p(n-r) - qr}" />
              <p className="text-white/70 font-sans">
                Set power of <InlineMath math="x" /> to 0:
              </p>
              <BlockMath math="p(n - r) - qr = 0 \implies r = \frac{pn}{p + q}" />
              <p className="text-white/50 text-[11px] font-sans">
                An independent term exists if and only if <InlineMath math="r" /> is an integer in <InlineMath math="0 \le r \le n" />.
              </p>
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
            Interactive Laboratory: Binomial General-Term Finder
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Solve for constant terms, determine single or double middle terms, and compute arbitrary coefficients:
        </p>
        <BinomialGeneralTermFinder />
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
          Master the five most crucial problem types involving general terms and middle terms:
        </p>
        <SolvedExamplesAccordion examples={MODULE_09_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Term Number vs Index r Shift</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When solving for the term independent of <InlineMath math="x" />, you find <InlineMath math="r" />. If <InlineMath math="r = 6" />, the term is the <strong>7th term (T₇)</strong>, NOT the 6th term! Confusing the index <InlineMath math="r" /> with the term position <InlineMath math="r + 1" /> is the single most frequent student error in binomial algebra.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Non-Integer r Illusion</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              If the equation <InlineMath math="p(n-r) - qr = 0" /> yields a fraction (such as <InlineMath math="r = 13/3" />), students often panic and re-calculate. Remember: an expansion is NOT guaranteed to have a constant term! If <InlineMath math="r" /> is not an integer in <InlineMath math="[0, n]" />, the term independent of <InlineMath math="x" /> simply does NOT exist (coefficient is 0).
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 09 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">General Term</span>
            <p className="text-white/60"><InlineMath math="T_{r+1} = {}^nC_r a^{n-r} b^r" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Middle Term</span>
            <p className="text-white/60"><InlineMath math="T_{n/2 + 1}" /> (even <InlineMath math="n" />); <InlineMath math="T_{(n+1)/2}, T_{(n+3)/2}" /> (odd <InlineMath math="n" />).</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Independent Term</span>
            <p className="text-white/60">Equate exponent of <InlineMath math="x" /> to 0: <InlineMath math="r = \frac{pn}{p+q}" />.</p>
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
