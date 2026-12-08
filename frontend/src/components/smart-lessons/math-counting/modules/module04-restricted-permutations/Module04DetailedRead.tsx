import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Layers, Repeat, Circle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { RestrictedArrangementLab } from './RestrictedArrangementLab';

interface Module04Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_04_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Word Permutations with Identical Letters (MATHEMATICS)',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'Find the number of distinct permutations of the letters of the word \'MATHEMATICS\'. In how many of these do the vowels always occur together?',
    strategy: 'Count the total frequency of each letter. For the vowels together, apply the "Block / Tie Method": bundle all 4 vowels into a single super-letter, calculate the multinomial arrangements of the remaining consonants plus the bundle, and multiply by the internal permutations of the bundle.',
    steps: [
      {
        title: 'Total distinct anagrams without restrictions',
        description: 'The word MATHEMATICS contains 11 letters: M: 2, A: 2, T: 2, H: 1, E: 1, I: 1, C: 1, S: 1. By the multinomial formula:',
        math: 'N_{\\text{total}} = \\frac{11!}{2! \\times 2! \\times 2!} = \\frac{39916800}{8} = 4,989,600',
      },
      {
        title: 'Bundle the vowels into one super-letter (Block Method)',
        description: 'The vowels are {A, E, A, I} (4 vowels, with A repeated twice). Treat this group as a single super-letter [V].',
      },
      {
        title: 'Arrange the remaining consonants and the vowel block',
        description: 'Consonants are M, T, H, M, T, C, S (7 consonants: M: 2, T: 2, H: 1, C: 1, S: 1) plus 1 super-letter [V] = 8 items to arrange:',
        math: '\\text{Arrangements of items} = \\frac{8!}{2! \\times 2!} = \\frac{40320}{4} = 10,080',
      },
      {
        title: 'Internal permutations of the vowel block [A, E, A, I]',
        description: 'Since A appears twice among the 4 vowels:',
        math: '\\text{Internal arrangements} = \\frac{4!}{2!} = \\frac{24}{2} = 12',
      },
      {
        title: 'Combine using the Product Rule',
        description: 'Total arrangements with vowels together:',
        math: 'N_{\\text{vowels together}} = 10,080 \\times 12 = 120,960',
      },
    ],
    finalAnswer: 'Total arrangements: 4,989,600; With vowels together: 120,960.',
    keyTakeaway: 'When items in a block contain repeated letters, remember to divide the internal permutations of the block by the factorials of their frequencies.',
  },
  {
    id: 2,
    title: 'Separated Items via the Gap Method (ARRANGE)',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Find the number of arrangements of the letters of the word \'ARRANGE\' such that the two R\'s NEVER come together.',
    strategy: 'Use the Gap Method (or Complementary Counting): Arrange all letters other than the restricted R\'s first. Then place the two R\'s into the gaps between the arranged letters.',
    steps: [
      {
        title: 'Identify letters and frequencies',
        description: 'ARRANGE has 7 letters: A: 2, R: 2, N: 1, G: 1, E: 1. Letters excluding R\'s: A, A, N, G, E (5 letters, with A: 2).',
      },
      {
        title: 'Arrange the non-restricted letters (A, A, N, G, E)',
        description: 'Number of ways to arrange these 5 letters:',
        math: 'W_{\\text{base}} = \\frac{5!}{2!} = \\frac{120}{2} = 60',
      },
      {
        title: 'Count available gaps',
        description: '5 letters in a row create exactly 5 + 1 = 6 gaps (including ends): _ L1 _ L2 _ L3 _ L4 _ L5 _.',
      },
      {
        title: 'Place the two identical R\'s into the 6 gaps',
        description: 'Since the two R\'s are identical, choosing 2 gaps out of 6 automatically assigns them (order does not matter):',
        math: '\\text{Ways to place R\'s} = {}^{6}C_2 = \\frac{6 \\times 5}{2} = 15',
      },
      {
        title: 'Multiply using the Product Rule',
        description: 'Total arrangements where R\'s are never together:',
        math: 'N = 60 \\times 15 = 900',
      },
    ],
    finalAnswer: '900 arrangements have the two R\'s separated.',
    keyTakeaway: 'The Gap Method guarantees that no two restricted items are adjacent. k items in a row create k + 1 candidate gap slots.',
  },
  {
    id: 3,
    title: 'Circular Table Seating with Alternate Genders',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Combinatorics',
    problem: 'In how many ways can 5 men and 5 women be seated around a circular table such that no two women sit together?',
    strategy: 'Seat the 5 men around the circular table first. This creates 5 distinct circular gaps between the men. Then seat the 5 women into these 5 gaps.',
    steps: [
      {
        title: 'Step 1: Seat the 5 men in a circle',
        description: 'Arranging 5 distinct people around a circular table uses the circular formula (n - 1)!:',
        math: '\\text{Ways for men} = (5 - 1)! = 4! = 24',
      },
      {
        title: 'Step 2: Identify the gaps for the women',
        description: 'Because 5 men are already seated, their positions are fixed relative to one another. There are exactly 5 gaps between the men. Crucially, once the men are seated, these 5 gaps are NOW DISTINGUISHABLE (e.g. between Man 1 and Man 2, between Man 2 and Man 3, etc.).',
      },
      {
        title: 'Step 3: Arrange the 5 women in the 5 linear gaps',
        description: 'Since the positions are now uniquely identifiable, arrange the 5 women using ordinary linear permutation 5!:',
        math: '\\text{Ways for women} = 5! = 120',
      },
      {
        title: 'Step 4: Combine via the Product Rule',
        description: 'Total seating arrangements:',
        math: 'N = 4! \\times 5! = 24 \\times 120 = 2880',
      },
    ],
    finalAnswer: '2880 ways.',
    keyTakeaway: 'A vital IISER IAT concept: Circular symmetry is broken as soon as the first group is seated. The second group is arranged in the resulting gaps using LINEAR permutations (r!), NOT circular permutations ((r-1)!).',
  },
  {
    id: 4,
    title: 'Necklace and Garland Bead Symmetries',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'Find the number of ways in which 8 beads of different colors can be strung together on a ring to form a necklace.',
    strategy: 'A necklace is a circular arrangement that can be flipped over in 3-dimensional space. Flipping turns a clockwise arrangement into an anticlockwise arrangement, meaning clockwise and anticlockwise orderings are physically indistinguishable. Divide by 2: (n - 1)! / 2.',
    steps: [
      {
        title: 'Circular arrangements of 8 beads',
        description: 'If clockwise and anticlockwise were distinguishable, the count would be (8 - 1)! = 7! = 5040.',
      },
      {
        title: 'Account for flip symmetry (reversibility)',
        description: 'Because the necklace can be turned over, each cyclic order is identical to its mirror reflection:',
        math: 'N = \\frac{(8 - 1)!}{2} = \\frac{7!}{2} = \\frac{5040}{2} = 2520',
      },
    ],
    finalAnswer: '2520 distinct necklaces can be formed.',
    keyTakeaway: 'Use (n-1)! for circular tables where clockwise and counterclockwise differ. Use (n-1)!/2 for necklaces, garlands, and keychains where flipping the ring makes clockwise and counterclockwise identical.',
  },
];

export function Module04DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module04Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 04 • ARRANGEMENTS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 26 mins
          </span>
          <span className="text-xs text-rose-400 font-mono bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
            Constraints & Symmetry
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Special Permutations and Restricted Arrangements
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Master the <strong className="text-amber-300">multinomial formula</strong> for identical items, the <strong className="text-cyan-300">Block Method</strong> for items that must stay together, the <strong className="text-emerald-300">Gap Method</strong> for items that must be separated, and <strong className="text-amber-300">circular symmetries</strong>.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            The Three Paradigms of Restricted Arrangements
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <h4 className="text-xs sm:text-sm font-bold text-amber-300 font-heading flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" /> 1. Block (Tie) Method
            </h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Used when specified items must <strong>always occur together</strong>. Tie them into a single super-object, arrange all objects, then multiply by the internal arrangements of the block: <InlineMath math="(N - k + 1)! \times k!" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <h4 className="text-xs sm:text-sm font-bold text-cyan-300 font-heading flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> 2. Gap (Insertion) Method
            </h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Used when specified items must <strong>never occur together</strong> (no two adjacent). Arrange unrestricted items first, create <InlineMath math="m + 1" /> gaps, and place the restricted items into these gaps: <InlineMath math="m! \times {}^{m+1}P_k" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <h4 className="text-xs sm:text-sm font-bold text-emerald-300 font-heading flex items-center gap-1.5">
              <Circle className="w-4 h-4 text-emerald-400" /> 3. Circular Symmetry
            </h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              In a circle, there is no absolute &quot;beginning&quot; or &quot;end&quot;. Rotating every person by 1 position preserves their relative neighbors. Thus, we fix 1 person as a reference anchor, leaving <InlineMath math="(n-1)!" /> ways.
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
            Derivation of the Multinomial Permutations Formula
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Suppose we have <InlineMath math="n" /> total objects, of which <InlineMath math="p_1" /> are of one kind, <InlineMath math="p_2" /> of a second kind, ..., and <InlineMath math="p_k" /> of a <InlineMath math="k" />-th kind, such that <InlineMath math="\sum p_i = n" />:
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-2 font-mono text-xs sm:text-sm">
            <span className="text-amber-400 font-bold">Derivation Step:</span>
            <p className="text-white/70 font-sans">
              Let the required number of distinct arrangements be <InlineMath math="N" />. If all the <InlineMath math="p_1" /> identical objects were made distinct, they could be arranged among themselves in <InlineMath math="p_1!" /> ways. Doing this for each group:
            </p>
            <BlockMath math="N \times (p_1! \times p_2! \times \dots \times p_k!) = n!" />
            <p className="text-white/70 font-sans">
              Solving for <InlineMath math="N" />:
            </p>
            <BlockMath math="N = \frac{n!}{p_1! \, p_2! \, \dots \, p_k!}" />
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
            Interactive Laboratory: Restricted Arrangements Studio
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Explore multinomial anagrams with duplicate letters, compare together blocks vs separated gaps, and analyze circular seating geometries:
        </p>
        <RestrictedArrangementLab />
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
          Master the Block Method, Gap Method, and circular table techniques:
        </p>
        <SolvedExamplesAccordion examples={MODULE_04_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">The Circular Gap Error</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When seating boys and girls alternately around a circular table, students often mistakenly compute <InlineMath math="(m-1)! \times (n-1)!" />. This is FALSE! Once the boys sit down in <InlineMath math="(m-1)!" /> ways, the reference points are fixed, so the girls sit in the gaps in <InlineMath math="n!" /> (linear) ways! Total is <InlineMath math="(m-1)! \times n!" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Complementary Counting Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              &quot;No two items together&quot; is NOT simply (Total - All Together) when there are 3 or more restricted items! (Total - All Together) still includes arrangements where 2 items are together while the 3rd is separate. For &quot;no two together&quot;, you MUST use the Gap Method!
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 04 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Multinomial</span>
            <p className="text-white/60"><InlineMath math="\frac{n!}{p_1! \dots p_k!}" /> for repeated identical objects.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Gap Method</span>
            <p className="text-white/60">Place unconstrained items first, then insert restricted items into gaps.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Circular / Necklace</span>
            <p className="text-white/60"><InlineMath math="(n-1)!" /> for tables, <InlineMath math="\frac{(n-1)!}{2}" /> for necklaces with flip symmetry.</p>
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
