import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, GitPullRequest, Layers, Star } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { PermCombDecisionLab } from './PermCombDecisionLab';

interface Module06Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_06_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Non-Negative and Positive Integer Solutions (Stars & Bars)',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Classic',
    problem: 'Find: (i) the number of non-negative integer solutions to x₁ + x₂ + x₃ + x₄ = 10, and (ii) the number of strictly positive integer solutions (xᵢ ≥ 1) to the same equation.',
    strategy: 'Use the Stars and Bars theorem. For non-negative integers (xᵢ ≥ 0), place n = 10 stars and r - 1 = 3 bars: ⁿ⁺ʳ⁻¹Cᵣ₋₁. For positive integers (xᵢ ≥ 1), place 3 bars into the 10 - 1 = 9 gaps between stars: ⁿ⁻¹Cᵣ₋₁.',
    steps: [
      {
        title: 'Part (i): Non-negative integer solutions (xᵢ ≥ 0)',
        description: 'Here n = 10 (identical objects) and r = 4 (distinct variables). Total positions for stars and bars is 10 + 4 - 1 = 13:',
        math: 'N_1 = {}^{10 + 4 - 1}C_{4 - 1} = {}^{13}C_3 = \\frac{13 \\times 12 \\times 11}{6} = 13 \\times 2 \\times 11 = 286',
      },
      {
        title: 'Part (ii): Strictly positive integer solutions (xᵢ ≥ 1)',
        description: 'Substitute yᵢ = xᵢ - 1 ≥ 0, which gives y₁ + y₂ + y₃ + y₄ = 10 - 4 = 6. Alternatively, directly use the gaps formula ⁿ⁻¹Cᵣ₋₁:',
        math: 'N_2 = {}^{10 - 1}C_{4 - 1} = {}^{9}C_3 = \\frac{9 \\times 8 \\times 7}{6} = 3 \\times 4 \\times 7 = 84',
      },
    ],
    finalAnswer: '(i) 286 non-negative solutions; (ii) 84 positive solutions.',
    keyTakeaway: 'Stars and Bars is the standard tool for linear equations with identical units. Remember: ⁿ⁺ʳ⁻¹Cᵣ₋₁ for xᵢ ≥ 0, and ⁿ⁻¹Cᵣ₋₁ for xᵢ ≥ 1.',
  },
  {
    id: 2,
    title: 'Derangements of Letters and Envelopes (D₄)',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / Olympiad',
    problem: 'Four letters are written to four different people, and four envelopes are addressed to them. If the letters are inserted into the envelopes at random, in how many ways can ALL 4 letters go into the WRONG envelopes?',
    strategy: 'A permutation where no element appears in its original position is called a derangement. Calculate D₄ using the derangement inclusion-exclusion formula: D_n = n! ∑ (-1)^k / k!.',
    steps: [
      {
        title: 'Apply the derangements formula for n = 4',
        description: 'Write out the alternating series for n = 4:',
        math: 'D_4 = 4! \\left( 1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!} \\right)',
      },
      {
        title: 'Evaluate the terms inside the parentheses',
        description: 'Notice that 1 - 1 = 0, leaving:',
        math: 'D_4 = 24 \\left( \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24} \\right) = 24 \\left( \\frac{12 - 4 + 1}{24} \\right) = 12 - 4 + 1 = 9',
      },
      {
        title: 'Probability of complete derangement',
        description: 'Since total permutations of 4 letters is 4! = 24, the probability that all letters go to wrong envelopes is:',
        math: 'P(\\text{all wrong}) = \\frac{D_4}{4!} = \\frac{9}{24} = \\frac{3}{8} = 0.375',
      },
    ],
    finalAnswer: 'Exactly 9 derangements (Probability = 3/8 = 0.375).',
    keyTakeaway: 'Memorize the first few derangement numbers: D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44. They appear routinely in probability and combinatorics.',
  },
  {
    id: 3,
    title: 'Group Partitioning: Equal Groups vs Distinct Recipients',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'In how many ways can 12 distinct books be divided: (i) equally into 3 unlabeled piles of 4 books each? (ii) equally among 3 distinct students (Alice, Bob, and Charlie)?',
    strategy: 'For unlabeled piles of equal sizes, divide by the factorial of the number of identical groups to avoid counting the same partition multiple times. For distinct students, each unlabeled partition can be assigned in 3! ways.',
    steps: [
      {
        title: 'Part (i): Unlabeled piles (Equal sizes of 4, 4, 4)',
        description: 'Number of ways to split 12 items into 3 groups of size 4 is 12! / (4!)³. Because the 3 groups have identical sizes and no labels, their order does not distinguish the piles. Divide by 3!:',
        math: 'W_{\\text{piles}} = \\frac{12!}{(4!)^3 \\times 3!} = \\frac{479001600}{(24)^3 \\times 6} = \\frac{479001600}{13824 \\times 6} = 5775',
      },
      {
        title: 'Part (ii): Distribution to 3 distinct students',
        description: 'Once the 3 piles are formed, they can be distributed to Alice, Bob, and Charlie in 3! ways. The factor 3! cancels out:',
        math: 'W_{\\text{students}} = W_{\\text{piles}} \\times 3! = \\frac{12!}{(4!)^3 \\times 3!} \\times 3! = \\frac{12!}{(4!)^3} = 34,650',
      },
    ],
    finalAnswer: '(i) 5,775 ways to form 3 unlabeled piles; (ii) 34,650 ways to distribute to 3 distinct students.',
    keyTakeaway: 'Equal-sized unlabeled groups require dividing by (number of groups)!. Distributing to named individuals restores the factorial multiplier.',
  },
  {
    id: 4,
    title: 'The Master Selection-Arrangement Two-Stage Technique',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Challenging',
    problem: 'From 6 men and 5 women, a committee of 4 persons is to be formed. In how many ways can this committee be seated in a row of 4 chairs if the committee must consist of 2 men and 2 women, and the two women must not sit next to each other?',
    strategy: 'Execute the Master Principle: STAGE 1 (Selection): Choose which 2 men and 2 women form the committee. STAGE 2 (Arrangement): Arrange the chosen 4 people in a row under the restricted seating constraint (Gap Method).',
    steps: [
      {
        title: 'Stage 1: Selection of Committee Members (Combinations)',
        description: 'Select 2 men from 6 and 2 women from 5:',
        math: 'W_{\\text{selection}} = {}^{6}C_2 \\times {}^{5}C_2 = 15 \\times 10 = 150',
      },
      {
        title: 'Stage 2: Linear Seating with Women Separated (Permutations)',
        description: 'Arrange the 2 men first in a row: 2! = 2 ways. The 2 men create 2 + 1 = 3 gaps: _ M1 _ M2 _. The 2 women must occupy 2 of these 3 gaps in ³P₂ ways:',
        math: 'W_{\\text{seating}} = 2! \\times {}^{3}P_2 = 2 \\times 6 = 12',
      },
      {
        title: 'Stage 3: Multiply Selection by Arrangement',
        description: 'By the Fundamental Principle of Multiplication:',
        math: 'N_{\\text{total}} = W_{\\text{selection}} \\times W_{\\text{seating}} = 150 \\times 12 = 1800',
      },
    ],
    finalAnswer: '1800 total ways.',
    keyTakeaway: 'Whenever a problem combines selection with restricted arrangements, cleanly separate the problem into: (1) Selections via ⁿCᵣ, followed by (2) Arrangements via permutations.',
  },
];

export function Module06DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module06Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 06 • ADVANCED COUNTING
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 28 mins
          </span>
          <span className="text-xs text-violet-400 font-mono bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
            Unified Master Framework
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Connections Between Permutations and Combinations
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          The central crossroads of combinatorics: master the <strong className="text-amber-300">Decision Framework</strong>, solve partitions with <strong className="text-cyan-300">Stars and Bars</strong>, and evaluate mismatch permutations with <strong className="text-emerald-300">Derangements</strong>.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            The Master Selection-Arrangement Principle
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Permutations and combinations are not isolated formulas—they are two consecutive stages of the same universal counting pipeline:
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-center space-y-2">
            <span className="text-amber-300 font-bold text-sm sm:text-base">
              Ordered Arrangement = (Unordered Selection) × (Permutation of Selection)
            </span>
            <BlockMath math="{}^n P_r = {}^n C_r \times r!" />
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
            Group Partitioning & Stars-and-Bars Derivations
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Group Division */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-amber-400 font-bold font-heading">Equal vs Unequal Group Partitioning:</span>
              <p className="text-white/70 font-sans">
                Dividing <InlineMath math="m + n + p" /> distinct items into groups of distinct sizes <InlineMath math="m, n, p" />:
              </p>
              <BlockMath math="\frac{(m + n + p)!}{m! \, n! \, p!}" />
              <p className="text-white/70 font-sans">
                If <InlineMath math="k" /> groups have <strong>identical sizes</strong> and are unlabeled, divide by <InlineMath math="k!" />:
              </p>
              <BlockMath math="\frac{(m \times k)!}{(m!)^k \times k!}" />
            </div>

            {/* Stars & Bars */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs">
              <span className="text-cyan-400 font-bold font-heading">Stars and Bars Theorem:</span>
              <p className="text-white/70 font-sans">
                The number of non-negative integer solutions to <InlineMath math="x_1 + x_2 + \dots + x_r = n" /> is:
              </p>
              <BlockMath math="{}^{n + r - 1}C_{r - 1}" />
              <p className="text-white/70 font-sans">
                The number of strictly positive integer solutions (<InlineMath math="x_i \ge 1" />) is:
              </p>
              <BlockMath math="{}^{n - 1}C_{r - 1}" />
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
            Interactive Laboratory: Master Decision Wizard & Stars & Bars
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Walk through the 3 decision questions to determine the correct formula for any problem, simulate Stars-and-Bars distributions, and compute derangements:
        </p>
        <PermCombDecisionLab />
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
          Work through these hallmark IISER IAT problems covering Stars & Bars, Derangements, and two-stage selection-arrangements:
        </p>
        <SolvedExamplesAccordion examples={MODULE_06_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Stars & Bars Distinction: Identical vs Distinct</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Stars and Bars applies ONLY when the items being distributed are <strong>IDENTICAL</strong> (like coins, candies, identical prizes). If the items are distinct (like books, medals, roles), you must use multinomial coefficients or Stirling numbers of the second kind, NOT Stars & Bars!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Unlabeled Equal Groups Divisor</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When dividing 6 items into 3 groups of 2, students compute <InlineMath math="\frac{6!}{(2!)^3}" /> and forget to divide by <InlineMath math="3!" />. Without the <InlineMath math="3!" /> divisor, the groups are treated as labeled (Group 1, Group 2, Group 3), which overcounts by a factor of 6!
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 06 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Two-Stage Rule</span>
            <p className="text-white/60">First SELECT with <InlineMath math="{}^nC_r" />, then ARRANGE with permutations.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Stars & Bars</span>
            <p className="text-white/60"><InlineMath math="{}^{n+r-1}C_{r-1}" /> for non-negative integer partitions.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Derangements</span>
            <p className="text-white/60"><InlineMath math="D_n \approx n!/e" />. <InlineMath math="D_4 = 9, D_5 = 44" />.</p>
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
