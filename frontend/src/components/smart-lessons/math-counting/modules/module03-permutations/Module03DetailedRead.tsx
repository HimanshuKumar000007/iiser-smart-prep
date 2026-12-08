import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Shuffle, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { PermutationArrangementVisualizer } from './PermutationArrangementVisualizer';

interface Module03Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_03_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Numbers Greater than 5000 Formed from Distinct Digits',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'How many 4-digit numbers greater than 5000 can be formed using the digits 3, 4, 5, 6, 7 if no digit is repeated in any number?',
    strategy: 'A 4-digit number is strictly greater than 5000 if and only if its thousands digit is 5, 6, or 7. Fill the thousands place first, then fill the remaining 3 places from the remaining digits using permutations.',
    steps: [
      {
        title: 'Step 1: Fill the most constrained place (thousands place)',
        description: 'For the number to be > 5000, the thousands digit must come from {5, 6, 7}. Number of choices:',
        math: '\\text{Choices for 1st digit} = 3',
      },
      {
        title: 'Step 2: Fill the remaining 3 places',
        description: 'Out of 5 original digits, 1 has been used. We must arrange 3 digits from the remaining 4 distinct digits:',
        math: '{}^{4}P_3 = \\frac{4!}{(4-3)!} = \\frac{24}{1} = 24',
      },
      {
        title: 'Step 3: Apply the Fundamental Principle of Multiplication',
        description: 'Multiply the choices for the first place by the arrangements of the next 3 places:',
        math: 'N = 3 \\times {}^{4}P_3 = 3 \\times 24 = 72',
      },
    ],
    finalAnswer: '72 numbers greater than 5000 can be formed.',
    keyTakeaway: 'In permutation problems with magnitude constraints (e.g. > 5000, < 300), the leading place is the restricted slot that must be analyzed first.',
  },
  {
    id: 2,
    title: 'Word Permutation with Position Constraints',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Conceptual',
    problem: 'In how many ways can the letters of the word \'TRIANGLE\' be arranged such that the vowels occupy only odd positions?',
    strategy: 'Count the total positions, identify which positions are odd, count the number of vowels, and assign vowels to odd positions using nPr before arranging the consonants.',
    steps: [
      {
        title: 'Identify positions and letters',
        description: 'The word TRIANGLE has 8 distinct letters: 3 vowels (A, I, E) and 5 consonants (T, R, N, G, L). The positions are 1, 2, 3, 4, 5, 6, 7, 8.',
      },
      {
        title: 'Locate available odd positions',
        description: 'The odd positions are 1st, 3rd, 5th, and 7th (exactly 4 odd positions). We must arrange 3 vowels into 4 available odd slots:',
        math: '\\text{Vowel arrangements} = {}^{4}P_3 = \\frac{4!}{(4-3)!} = 24',
      },
      {
        title: 'Arrange the consonants in the remaining positions',
        description: 'After placing the 3 vowels, exactly 5 positions remain (1 unused odd position + 4 even positions). The 5 consonants can be arranged in these 5 positions in 5! ways:',
        math: '\\text{Consonant arrangements} = 5! = 120',
      },
      {
        title: 'Multiply via the Product Rule',
        description: 'Total arrangements:',
        math: 'N = {}^{4}P_3 \\times 5! = 24 \\times 120 = 2880',
      },
    ],
    finalAnswer: '2880 distinct arrangements.',
    keyTakeaway: 'Always place the constrained group into its available positions first using nPr, then permute the unconstrained items in all remaining slots.',
  },
  {
    id: 3,
    title: 'Solving for Unknowns in Permutation Equations',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find n if: {}^{n-1}P_3 : {}^n P_4 = 1 : 9',
    strategy: 'Express both permutations in terms of factorials using the definition nPr = n! / (n-r)!, form a fraction, cancel common factorial terms, and solve for n.',
    steps: [
      {
        title: 'Write both permutations in factorial form',
        description: 'Expand {}^{n-1}P_3 and {}^nP_4:',
        math: '{}^{n-1}P_3 = \\frac{(n-1)!}{((n-1)-3)!} = \\frac{(n-1)!}{(n-4)!}, \\quad {}^n P_4 = \\frac{n!}{(n-4)!}',
      },
      {
        title: 'Set up the ratio equation',
        description: 'Divide {}^{n-1}P_3 by {}^nP_4:',
        math: '\\frac{\\frac{(n-1)!}{(n-4)!}}{\\frac{n!}{(n-4)!}} = \\frac{1}{9} \\implies \\frac{(n-1)!}{n!} = \\frac{1}{9}',
      },
      {
        title: 'Use the recurrence n! = n(n-1)!',
        description: 'Cancel (n-1)! from numerator and denominator:',
        math: '\\frac{(n-1)!}{n(n-1)!} = \\frac{1}{9} \\implies \\frac{1}{n} = \\frac{1}{9} \\implies n = 9',
      },
    ],
    finalAnswer: 'n = 9',
    keyTakeaway: 'Ratios of permutations almost always lead to clean algebraic cancellations because (n-r)! terms or n! / (n-1)! cancel directly.',
  },
  {
    id: 4,
    title: 'Rank of a Word with Distinct Letters in Dictionary Order',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'If the letters of the word \'PRIME\' are arranged in all possible ways and listed in alphabetical order as in a dictionary, find the rank of the word \'PRIME\'.',
    strategy: 'Alphabetize the letters: E, I, M, P, R. Systematically count how many words start with each letter that comes before P, then words starting with P followed by letters before R, etc.',
    steps: [
      {
        title: 'Alphabetical order of letters',
        description: 'The letters of PRIME in alphabetical order are: E, I, M, P, R (5 distinct letters).',
      },
      {
        title: 'Words starting with letters before P',
        description: 'Words starting with E: 1 × 4! = 24. Words starting with I: 1 × 4! = 24. Words starting with M: 1 × 4! = 24. Words starting with letters before P:',
        math: '3 \\times 4! = 3 \\times 24 = 72',
      },
      {
        title: 'Words starting with P',
        description: 'The next letter in PRIME is R. Letters coming before R in alphabetical order are E, I, M (3 letters). Words starting with PE: 1 × 3! = 6. Words starting with PI: 1 × 3! = 6. Words starting with PM: 1 × 3! = 6. Words starting with P followed by a letter before R:',
        math: '3 \\times 3! = 3 \\times 6 = 18',
      },
      {
        title: 'Words starting with PR',
        description: 'The third letter in PRIME is I. The only available letter before I is E. Words starting with PRE: 1 × 2! = 2.',
      },
      {
        title: 'Words starting with PRI',
        description: 'Next available letters in alphabetical order are M, then E. Thus, the very next word formed is PRIM + E = PRIME! Rank:',
        math: '\\text{Rank} = 72 + 18 + 2 + 1 = 93',
      },
    ],
    finalAnswer: 'The rank of PRIME is 93.',
    keyTakeaway: 'Dictionary rank problems are solved by fixed-prefix counting: count permutations with preceding letters at each slot from left to right.',
  },
];

export function Module03DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module03Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 03 • ARRANGEMENTS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 25 mins
          </span>
          <span className="text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            Ordered Combinatorics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Permutations — Derivation and Applications
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Discover the mathematical definition of a <strong className="text-amber-300">permutation</strong>, derive the slot-filling formula <strong className="text-cyan-300">&apos;nPr&apos;</strong> from first principles, and master linear orderings with and without repetition.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            What is a Permutation? The Order Invariance Axiom
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            A <strong>permutation</strong> is an arrangement of a collection of objects into a specific linear sequence. In permutations, <strong>ORDER MATTERS</strong>.
          </p>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
            <Shuffle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-amber-300 text-xs sm:text-sm">The Fundamental Axiom of Order:</span>
              <p className="text-xs text-white/70">
                Consider the objects A and B. As a set (combination), <InlineMath math="\{A, B\} = \{B, A\}" />. But as an ordered sequence (permutation), <InlineMath math="(A, B) \neq (B, A)" />. Switching the order generates an entirely distinct outcome.
              </p>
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
            Rigorous Derivation of the ⁿPᵣ Formula via Slot Method
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Suppose we have <InlineMath math="n" /> distinct objects and wish to arrange <InlineMath math="r" /> of them into <InlineMath math="r" /> ordered positions:
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
            <div className="space-y-1 text-white/80 font-sans">
              <p>• 1st slot can be filled in <InlineMath math="n" /> ways.</p>
              <p>• 2nd slot can be filled in <InlineMath math="n - 1" /> ways.</p>
              <p>• 3rd slot can be filled in <InlineMath math="n - 2" /> ways.</p>
              <p>• <InlineMath math="r" />-th slot can be filled in <InlineMath math="n - (r - 1) = n - r + 1" /> ways.</p>
            </div>
            <div className="pt-2 border-t border-white/5 space-y-2">
              <span className="text-amber-400 font-bold">By the Fundamental Principle of Multiplication:</span>
              <BlockMath math="{}^n P_r = n(n-1)(n-2)\dots(n-r+1)" />
              <p className="text-white/70 font-sans text-xs">
                Multiplying and dividing by <InlineMath math="(n-r)!" />:
              </p>
              <BlockMath math="{}^n P_r = \frac{n(n-1)\dots(n-r+1) \times (n-r)!}{(n-r)!} = \frac{n!}{(n-r)!}" />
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
            Interactive Laboratory: Permutations Slot Visualizer
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Adjust <InlineMath math="n" /> and <InlineMath math="r" />, toggle repetition, and observe how available slot choices multiply to form total permutations:
        </p>
        <PermutationArrangementVisualizer />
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
          Master dictionary ranking, restricted slot filling, and permutation ratio algebra:
        </p>
        <SolvedExamplesAccordion examples={MODULE_03_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Confusing ⁿPᵣ with ⁿCᵣ</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              If the problem asks to form a <em>committee</em>, <em>group</em>, or <em>hand of cards</em>, order does NOT matter (<InlineMath math="{}^nC_r" />). If it asks to form a <em>word</em>, <em>number</em>, <em>queue</em>, or assign <em>distinct roles (President, Secretary)</em>, order DOES matter (<InlineMath math="{}^nP_r" />).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Forgetting n^r with Repetition</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When digits, letters, or items can be reused indefinitely, each of the <InlineMath math="r" /> slots retains the full pool of <InlineMath math="n" /> choices. The count is <InlineMath math="n^r" />, NOT <InlineMath math="r^n" />. Base = available choices; Exponent = number of slots.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 03 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">ⁿPᵣ Formula</span>
            <p className="text-white/60"><InlineMath math="{}^nP_r = \frac{n!}{(n-r)!}" /> for ordered distinct arrangements.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Boundary Values</span>
            <p className="text-white/60"><InlineMath math="{}^nP_0 = 1" />, <InlineMath math="{}^nP_1 = n" />, and <InlineMath math="{}^nP_n = n!" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Dictionary Rank</span>
            <p className="text-white/60">Sum permutations of all words starting with strictly preceding alphabetical letters.</p>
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
