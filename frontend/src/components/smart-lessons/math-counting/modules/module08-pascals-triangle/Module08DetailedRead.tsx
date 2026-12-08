import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Triangle, Sigma } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { PascalsTriangleExplorer } from './PascalsTriangleExplorer';

interface Module08Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_08_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Evaluating Sums with Linear Multipliers: ∑ k · ⁿC_k',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Evaluate the sum: S = 1 · ⁿC₁ + 2 · ⁿC₂ + 3 · ⁿC₃ + ... + n · ⁿC_n.',
    strategy: 'Method 1 (Algebraic): Use the identity k · ⁿC_k = n · ⁿ⁻¹C_{k-1}. Method 2 (Calculus): Differentiate the expansion of (1 + x)ⁿ with respect to x and substitute x = 1.',
    steps: [
      {
        title: 'Method 1: Using the coefficient identity',
        description: 'Notice that k · ⁿC_k = k · [n! / (k! (n-k)!)] = n · [(n-1)! / ((k-1)! ((n-1)-(k-1))!)] = n · ⁿ⁻¹C_{k-1}:',
        math: 'k \\cdot {}^n C_k = n \\cdot {}^{n-1} C_{k-1}',
      },
      {
        title: 'Factor out n from the summation',
        description: 'Substitute the identity into the sum S:',
        math: 'S = \\sum_{k=1}^n k \\cdot {}^n C_k = \\sum_{k=1}^n n \\cdot {}^{n-1} C_{k-1} = n \\sum_{k=1}^n {}^{n-1} C_{k-1}',
      },
      {
        title: 'Evaluate the sum of row n - 1',
        description: 'The sum {}^{n-1}C_0 + {}^{n-1}C_1 + ... + {}^{n-1}C_{n-1} is simply 2^{n-1}:',
        math: 'S = n \\cdot 2^{n-1}',
      },
    ],
    finalAnswer: 'S = n · 2ⁿ⁻¹',
    keyTakeaway: 'The identity k · ⁿC_k = n · ⁿ⁻¹C_{k-1} converts linear multipliers into a constant factor n multiplied by a lower-order binomial sum.',
  },
  {
    id: 2,
    title: 'The Hockey Stick Identity Summation',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Classic',
    problem: 'Evaluate the sum: S = ²C₂ + ³C₂ + ⁴C₂ + ⁵C₂ + ... + ¹⁰C₂.',
    strategy: 'Use the Hockey Stick identity: ∑_{i=r}^n ⁱC_r = ⁿ⁺¹C_{r+1}. Here r = 2 and n = 10, so the sum equals ¹¹C₃.',
    steps: [
      {
        title: 'Recall the Hockey Stick Identity',
        description: 'For any fixed r and n ≥ r:',
        math: '\\sum_{i=r}^n {}^i C_r = {}^{r}C_r + {}^{r+1}C_r + {}^{r+2}C_r + \\dots + {}^{n}C_r = {}^{n+1}C_{r+1}',
      },
      {
        title: 'Identify parameters',
        description: 'Here r = 2 and the upper limit is n = 10:',
        math: 'S = \\sum_{i=2}^{10} {}^i C_2 = {}^{10 + 1}C_{2 + 1} = {}^{11}C_3',
      },
      {
        title: 'Calculate ¹¹C₃',
        description: 'Evaluate the binomial coefficient:',
        math: '{}^{11}C_3 = \\frac{11 \\times 10 \\times 9}{3 \\times 2 \\times 1} = 11 \\times 5 \\times 3 = 165',
      },
    ],
    finalAnswer: 'S = ¹¹C₃ = 165',
    keyTakeaway: 'When summing binomial coefficients where the upper index increases while the lower index remains constant, immediately apply the Hockey Stick identity: increase BOTH indices by 1.',
  },
  {
    id: 3,
    title: 'Sum of Coefficients with Variable Substitutions',
    difficulty: 'Standard',
    targetExam: 'NCERT / Foundation',
    problem: 'Find the sum of all numerical coefficients in the expansion of: (2x - 3y + 1)¹⁰.',
    strategy: 'The sum of all coefficients of any polynomial expansion P(x, y) is obtained by substituting all variables equal to 1: P(1, 1).',
    steps: [
      {
        title: 'Concept of Sum of Coefficients',
        description: 'When (2x - 3y + 1)¹⁰ is expanded, every term is of the form c_{ijk} x^i y^j. Setting x = 1 and y = 1 removes the variables and leaves purely the sum of the coefficients c_{ijk}:',
        math: '\\text{Sum of coefficients} = P(1, 1)',
      },
      {
        title: 'Substitute x = 1 and y = 1',
        description: 'Plug in the values:',
        math: 'S = (2(1) - 3(1) + 1)^{10} = (2 - 3 + 1)^{10} = (0)^{10} = 0',
      },
    ],
    finalAnswer: 'The sum of coefficients is 0.',
    keyTakeaway: 'Sum of coefficients in any multinomial expansion (a₁x₁ + a₂x₂ + ... + a_k x_k)ⁿ is ALWAYS evaluated in 1 second by setting every variable equal to 1.',
  },
  {
    id: 4,
    title: 'Evaluating Integral Divisor Sums: ∑ ⁿC_k / (k + 1)',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Evaluate the sum: S = ⁿC₀ / 1 + ⁿC₁ / 2 + ⁿC₂ / 3 + ... + ⁿC_n / (n + 1).',
    strategy: 'Use the integral of (1 + x)ⁿ from 0 to 1, or the identity ⁿC_k / (k + 1) = ⁿ⁺¹C_{k+1} / (n + 1).',
    steps: [
      {
        title: 'Method: Using the Integration Identity',
        description: 'Recall the binomial expansion: (1 + x)ⁿ = ∑ ⁿC_k x^k. Integrate both sides with respect to x from 0 to 1:',
        math: '\\int_0^1 (1 + x)^n \\, dx = \\sum_{k=0}^n {}^n C_k \\int_0^1 x^k \\, dx = \\sum_{k=0}^n \\frac{{}^n C_k}{k + 1}',
      },
      {
        title: 'Compute the definite integral',
        description: 'Evaluate the left-hand integral:',
        math: '\\int_0^1 (1 + x)^n \\, dx = \\left[ \\frac{(1 + x)^{n+1}}{n + 1} \\right]_0^1 = \\frac{2^{n+1} - 1^{n+1}}{n + 1} = \\frac{2^{n+1} - 1}{n + 1}',
      },
    ],
    finalAnswer: 'S = (2ⁿ⁺¹ - 1) / (n + 1)',
    keyTakeaway: 'Binomial sums with multipliers in the denominator (like 1/(k+1)) correspond to the definite integral of (1+x)ⁿ.',
  },
];

export function Module08DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module08Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 08 • BINOMIAL PROPERTIES
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 26 mins
          </span>
          <span className="text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            Geometric Harmonies
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Pascal&apos;s Triangle and Binomial Coefficient Properties
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          The geometric cathedral of combinatorics: derive <strong className="text-amber-300">Pascal&apos;s identity</strong>, prove row sums equal <strong className="text-cyan-300">2ⁿ</strong>, master the <strong className="text-emerald-300">Hockey Stick identity</strong>, and differentiate binomial series.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Pascal&apos;s Addition Rule: Geometric & Combinatorial Proof
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Pascal&apos;s triangle is built entirely upon a single local recurrence relation: every interior entry is the sum of the two entries directly above it.
          </p>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> The Combinatorial &quot;Distinguished Element&quot; Proof:
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Suppose we have a group of <InlineMath math="n" /> people and wish to choose a committee of <InlineMath math="r" /> people. The total number of ways is <InlineMath math="{}^nC_r" />.
            </p>
            <p className="text-xs text-white/70 leading-relaxed">
              Focus on one specific person, say <strong>Person X</strong>. Any valid committee falls into one of two mutually exclusive categories:
            </p>
            <div className="space-y-1 font-mono text-xs text-white/80 pl-3">
              <p>• <strong>Case 1 (Person X is included):</strong> We must choose the remaining <InlineMath math="r - 1" /> members from the other <InlineMath math="n - 1" /> people in <InlineMath math="{}^{n-1}C_{r-1}" /> ways.</p>
              <p>• <strong>Case 2 (Person X is excluded):</strong> We must choose all <InlineMath math="r" /> members from the other <InlineMath math="n - 1" /> people in <InlineMath math="{}^{n-1}C_r" /> ways.</p>
            </div>
            <p className="text-xs text-amber-300 font-mono font-bold pt-1">
              By the Rule of Sum: <InlineMath math="{}^nC_r = {}^{n-1}C_r + {}^{n-1}C_{r-1}" />.
            </p>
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
            Fundamental Binomial Identities Suite
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-amber-400 font-bold font-heading">1. Total Row Sum:</span>
              <BlockMath math="\sum_{r=0}^n {}^n C_r = {}^n C_0 + {}^n C_1 + \dots + {}^n C_n = 2^n" />
              <span className="text-cyan-400 font-bold font-heading">2. Alternating Row Sum:</span>
              <BlockMath math="\sum_{r=0}^n (-1)^r {}^n C_r = {}^n C_0 - {}^n C_1 + \dots + (-1)^n {}^n C_n = 0" />
            </div>

            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-emerald-400 font-bold font-heading">3. Hockey Stick Identity:</span>
              <BlockMath math="\sum_{i=r}^n {}^i C_r = {}^{r}C_r + {}^{r+1}C_r + \dots + {}^{n}C_r = {}^{n+1}C_{r+1}" />
              <span className="text-violet-400 font-bold font-heading">4. Linear Derivative Multiplier:</span>
              <BlockMath math="\sum_{r=1}^n r \cdot {}^n C_r = n \cdot 2^{n-1}" />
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
            Interactive Laboratory: Pascal&apos;s Triangle Explorer
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Click cells to verify Pascal&apos;s rule addition, inspect row sums <InlineMath math="2^n" />, test the Hockey Stick diagonal identity, and view the Sierpinski fractal pattern:
        </p>
        <PascalsTriangleExplorer />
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
          Master linear coefficient sums, hockey stick evaluations, and integral identity proofs:
        </p>
        <SolvedExamplesAccordion examples={MODULE_08_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Hockey Stick Starting Condition</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              The Hockey Stick identity <InlineMath math="\sum_{i=r}^n {}^iC_r = {}^{n+1}C_{r+1}" /> MUST start at the boundary index <InlineMath math="i = r" /> (where <InlineMath math="{}^rC_r = 1" />). If a summation begins at <InlineMath math="i = r + 1" /> or <InlineMath math="i = 0" />, you must add or subtract the missing terms first!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Sum of Odd vs Even Subsets</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Remember that <InlineMath math="C_0 + C_2 + C_4 + \dots = 2^{n-1}" /> and <InlineMath math="C_1 + C_3 + C_5 + \dots = 2^{n-1}" />. The exponent is <InlineMath math="n - 1" />, NOT <InlineMath math="n" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 08 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Pascal&apos;s Rule</span>
            <p className="text-white/60"><InlineMath math="{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Row Sums</span>
            <p className="text-white/60">Total sum <InlineMath math="= 2^n" />; alternating sum <InlineMath math="= 0" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Hockey Stick</span>
            <p className="text-white/60"><InlineMath math="\sum_{i=r}^n {}^iC_r = {}^{n+1}C_{r+1}" />.</p>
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
