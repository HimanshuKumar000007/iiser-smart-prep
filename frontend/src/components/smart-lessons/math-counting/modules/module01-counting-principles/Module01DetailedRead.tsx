import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, HelpCircle, Layers, Lightbulb } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { CountingTreeExplorer } from './CountingTreeExplorer';

interface Module01Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_01_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Multi-Digit Number Formation with Zero Constraint',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'How many 3-digit even numbers can be formed from the digits 0, 1, 2, 3, 4, 5, 6 if: (i) digits can be repeated? (ii) digits cannot be repeated?',
    strategy: 'Divide into two stages or sub-cases based on the constraint on the units place (even: 0, 2, 4, 6) and the hundreds place (cannot be 0). When repetition is not allowed, split into cases where the units digit is 0 vs non-zero even.',
    steps: [
      {
        title: 'Case (i): Digits can be repeated',
        description: 'Hundreds place: Can take any digit from {1, 2, 3, 4, 5, 6} (6 choices, since leading digit cannot be 0). Tens place: Can take any digit from {0, 1, 2, 3, 4, 5, 6} (7 choices). Units place: Must be an even digit from {0, 2, 4, 6} (4 choices). By the Fundamental Principle of Multiplication:',
        math: 'N_1 = 6 \\times 7 \\times 4 = 168',
      },
      {
        title: 'Case (ii): Digits cannot be repeated — Units digit is 0',
        description: 'If units digit = 0 (1 choice): Hundreds place can be any of the remaining 6 non-zero digits {1, 2, 3, 4, 5, 6} (6 choices). Tens place can be any of the remaining 5 digits (5 choices).',
        math: 'N_{2a} = 6 \\times 5 \\times 1 = 30',
      },
      {
        title: 'Case (ii): Digits cannot be repeated — Units digit is non-zero (2, 4, or 6)',
        description: 'Units place: 3 choices (2, 4, or 6). Hundreds place: Cannot be 0, and cannot be the digit chosen for the units place (5 choices left). Tens place: Can be 0 or any remaining digit from the 7 digits minus the 2 already used (5 choices left).',
        math: 'N_{2b} = 5 \\times 5 \\times 3 = 75',
      },
      {
        title: 'Combining disjoint cases with the Sum Rule',
        description: 'Since a number ending in 0 and a number ending in 2, 4, 6 are mutually exclusive, apply the Rule of Sum:',
        math: 'N_2 = N_{2a} + N_{2b} = 30 + 75 = 105',
      },
    ],
    finalAnswer: '(i) With repetition: 168 numbers; (ii) Without repetition: 105 numbers.',
    keyTakeaway: 'Whenever zero is among the allowed digits and there is a parity or divisibility constraint on the units digit, always split non-repetition into two disjoint sub-cases: units digit = 0 and units digit ≠ 0.',
  },
  {
    id: 2,
    title: 'Route Network Path Counting (Sum vs Product Rule)',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Conceptual',
    problem: 'There are 4 roads from city A to city B, 3 roads from city B to city C, and 2 direct flights from city A to city C without stopping at B. In how many distinct ways can a person travel: (i) from city A to city C via city B? (ii) from city A to city C by any available route? (iii) round trip from A to C and back to A without using any road or flight more than once?',
    strategy: 'Identify sequential tasks (Product Rule: A to B AND B to C) versus alternative routes (Sum Rule: via B OR direct flight). For round-trip, subtract used options on the return journey.',
    steps: [
      {
        title: 'Part (i): Traveling from A to C via B',
        description: 'Traveling from A to B has 4 choices. Traveling from B to C has 3 choices. By the Multiplication Rule:',
        math: '\\text{Ways via B} = 4 \\times 3 = 12',
      },
      {
        title: 'Part (ii): Traveling from A to C by any route',
        description: 'A traveler can go via B (12 ways) OR take a direct flight (2 ways). Because these two options are mutually exclusive (disjoint), apply the Addition Rule:',
        math: '\\text{Total Ways} = 12 + 2 = 14',
      },
      {
        title: 'Part (iii): Round trip without repeating any route',
        description: 'Case A: Go via B, return via B using different roads: (4 × 3) × (3 × 2) = 12 × 6 = 72 ways. Case B: Go via B, return via flight: (4 × 3) × 2 = 24 ways. Case C: Go via flight, return via B: 2 × (4 × 3) = 24 ways. Case D: Go via flight, return via flight: 2 × 1 = 2 ways. Summing all disjoint cases:',
        math: '\\text{Total Round Trips} = 72 + 24 + 24 + 2 = 122',
      },
    ],
    finalAnswer: '(i) 12 ways; (ii) 14 ways; (iii) 122 round-trip routes.',
    keyTakeaway: 'The words "AND" and "THEN" dictate the Multiplication Rule (sequential steps); the word "OR" dictates the Addition Rule (mutually exclusive alternatives).',
  },
  {
    id: 3,
    title: 'Signal Generation Using Colored Flags',
    difficulty: 'Advanced',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Given 5 flags of different colors, how many different signals can be generated if a signal requires the use of at least 2 flags, arranged vertically one below the other on a flagpole?',
    strategy: 'A valid signal can consist of 2 flags, 3 flags, 4 flags, or 5 flags. Calculate the arrangements for each flag count using the Product Rule, and then sum the outcomes using the Sum Rule.',
    steps: [
      {
        title: 'Signals consisting of exactly 2 flags',
        description: 'First position has 5 choices, second has 4 choices:',
        math: 'S_2 = 5 \\times 4 = 20',
      },
      {
        title: 'Signals consisting of exactly 3 flags',
        description: 'Three vertical slots:',
        math: 'S_3 = 5 \\times 4 \\times 3 = 60',
      },
      {
        title: 'Signals consisting of exactly 4 flags',
        description: 'Four vertical slots:',
        math: 'S_4 = 5 \\times 4 \\times 3 \\times 2 = 120',
      },
      {
        title: 'Signals consisting of exactly 5 flags',
        description: 'All 5 flags used:',
        math: 'S_5 = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120',
      },
      {
        title: 'Total signals using the Sum Rule',
        description: 'Since a signal cannot simultaneously have 2 flags and 3 flags (mutually exclusive length sets):',
        math: 'S_{\\text{total}} = S_2 + S_3 + S_4 + S_5 = 20 + 60 + 120 + 120 = 320',
      },
    ],
    finalAnswer: '320 distinct signals can be generated.',
    keyTakeaway: '"At least k" conditions require partitioning the problem into discrete disjoint cases (k, k+1, ...) and summing their respective permutations.',
  },
  {
    id: 4,
    title: 'Counting Divisors via the Product Rule',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT Number Theory & Combinatorics',
    problem: 'Find: (i) the total number of positive divisors of 1800, (ii) the number of even divisors of 1800, and (iii) the number of divisors of 1800 that are perfect squares.',
    strategy: 'Express 1800 in its unique prime factorization p_1^{a_1} p_2^{a_2} p_3^{a_3}. Any positive divisor has the form p_1^{x_1} p_2^{x_2} p_3^{x_3}$ where $0 \\le x_i \\le a_i$. Count the choices for each exponent independently and multiply.',
    steps: [
      {
        title: 'Prime Factorization of 1800',
        description: 'Decompose 1800 into prime powers:',
        math: '1800 = 18 \\times 100 = 2 \\times 3^2 \\times 2^2 \\times 5^2 = 2^3 \\times 3^2 \\times 5^2',
      },
      {
        title: 'Part (i): Total Number of Divisors',
        description: 'A divisor is of the form 2^a · 3^b · 5^c where a ∈ {0,1,2,3} (4 choices), b ∈ {0,1,2} (3 choices), c ∈ {0,1,2} (3 choices). By the Product Rule:',
        math: 'd(1800) = (3 + 1)(2 + 1)(2 + 1) = 4 \\times 3 \\times 3 = 36',
      },
      {
        title: 'Part (ii): Number of Even Divisors',
        description: 'For the divisor to be even, it must contain at least one factor of 2, so a ∈ {1, 2, 3} (3 choices, excluding 2^0 = 1). The exponents b and c are unrestricted:',
        math: 'd_{\\text{even}}(1800) = 3 \\times 3 \\times 3 = 27',
      },
      {
        title: 'Part (iii): Number of Divisors that are Perfect Squares',
        description: 'For a divisor to be a perfect square, all prime exponents must be even integers: a ∈ {0, 2} (2 choices), b ∈ {0, 2} (2 choices), c ∈ {0, 2} (2 choices):',
        math: 'd_{\\text{square}}(1800) = 2 \\times 2 \\times 2 = 8',
      },
    ],
    finalAnswer: '(i) 36 total divisors; (ii) 27 even divisors; (iii) 8 perfect square divisors.',
    keyTakeaway: 'Prime factorization translates divisibility questions into independent choice slots for prime exponents, making the Product Rule the standard tool for counting divisors.',
  },
];

export function Module01DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module01Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 01 • FOUNDATIONS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 20 mins
          </span>
          <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Foundational Rigor
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Fundamental Principles of Counting
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Master the bedrock axioms of combinatorial mathematics: the <strong className="text-amber-300">Rule of Product</strong> for multi-stage sequential events and the <strong className="text-cyan-300">Rule of Sum</strong> for mutually exclusive alternatives.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Conceptual Foundations: How Combinatorics Thinks
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            Every counting problem in physics, computer science, and pure mathematics boils down to enumerating the elements of a finite set without explicitly writing out every individual member. Rather than listing hundreds or millions of possibilities, we exploit the <strong>structural symmetry</strong> of the decision-making process.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <h4 className="text-amber-300 font-bold font-heading text-sm flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> The Multiplication Principle (AND)
              </h4>
              <p className="text-xs text-white/70">
                If an operation can be performed in <InlineMath math="m" /> ways, and <em>following which</em> a second operation can be performed in <InlineMath math="n" /> ways, then both operations in a specified order can be performed in <InlineMath math="m \times n" /> ways.
              </p>
              <div className="text-[11px] font-mono text-amber-200/80 bg-black/30 p-2 rounded border border-amber-500/20">
                Keywords: &quot;then&quot;, &quot;and&quot;, &quot;followed by&quot;, &quot;simultaneously&quot;.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-2">
              <h4 className="text-cyan-300 font-bold font-heading text-sm flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-400" /> The Addition Principle (OR)
              </h4>
              <p className="text-xs text-white/70">
                If an event can occur in <InlineMath math="m" /> ways, and another event can occur in <InlineMath math="n" /> ways, and both events are <em>mutually exclusive</em> (cannot occur simultaneously), then either of the events can occur in <InlineMath math="m + n" /> ways.
              </p>
              <div className="text-[11px] font-mono text-cyan-200/80 bg-black/30 p-2 rounded border border-cyan-500/20">
                Keywords: &quot;either... or&quot;, &quot;disjoint cases&quot;, &quot;mutually exclusive&quot;.
              </div>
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
            Set-Theoretic Rigor & Generalized Formulations
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            In modern mathematics, the Fundamental Principles of Counting are formalized through the cardinalities of Cartesian products and disjoint unions of sets:
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
            <div className="space-y-1">
              <span className="text-amber-400 font-bold">Theorem 1.1 (Cartesian Product Cardinality — Product Rule):</span>
              <p className="text-white/70 font-sans">
                Let <InlineMath math="A_1, A_2, \dots, A_k" /> be finite sets with cardinalities <InlineMath math="|A_i| = n_i" />. The number of ordered <InlineMath math="k" />-tuples in the Cartesian product is:
              </p>
              <BlockMath math="|A_1 \times A_2 \times \dots \times A_k| = \prod_{i=1}^k |A_i| = n_1 \times n_2 \times \dots \times n_k" />
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <span className="text-cyan-400 font-bold">Theorem 1.2 (Disjoint Union Cardinality — Sum Rule):</span>
              <p className="text-white/70 font-sans">
                Let <InlineMath math="A_1, A_2, \dots, A_m" /> be pairwise disjoint finite sets (<InlineMath math="A_i \cap A_j = \emptyset" /> for all <InlineMath math="i \neq j" />). Then:
              </p>
              <BlockMath math="\left| \bigcup_{i=1}^m A_i \right| = \sum_{i=1}^m |A_i| = n_1 + n_2 + \dots + n_m" />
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
            Interactive Laboratory: Decision Tree Explorer
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Manipulate decision stages, toggle between sequential operations (Product) and disjoint sets (Sum), and trace how individual paths branch through combinatorial space:
        </p>
        <CountingTreeExplorer />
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
          Study these rigorous step-by-step solutions illustrating zero-constraint partitioning, round-trip pathing, and prime-divisor enumerations:
        </p>
        <SolvedExamplesAccordion examples={MODULE_01_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">The Leading Zero Fallacy</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When counting <InlineMath math="k" />-digit numbers from a set containing <InlineMath math="0" />, students often write <InlineMath math="n^k" /> or <InlineMath math="{}^nP_k" />. Remember that the highest place value <strong>cannot</strong> be zero (otherwise it reduces to a <InlineMath math="(k-1)" />-digit number). Always fill the leading digit first with <InlineMath math="n-1" /> choices!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Mixing Multiplication with Addition</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              A classic error occurs when independent stages are added instead of multiplied (e.g. choosing 1 of 4 shirts and 1 of 3 pants as <InlineMath math="4 + 3 = 7" /> instead of <InlineMath math="4 \times 3 = 12" />). If completing the task requires <em>both</em> actions, always multiply.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 01 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">Product Rule</span>
            <p className="text-white/60">Sequential stages <InlineMath math="n_1 \times n_2 \times \dots \times n_k" /> for composite events.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Sum Rule</span>
            <p className="text-white/60">Mutually exclusive alternatives <InlineMath math="n_1 + n_2 + \dots + n_m" /> for disjoint cases.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Constrained Slots</span>
            <p className="text-white/60">Always fill the most restrictive position first (units parity, leading non-zero).</p>
          </div>
        </div>
      </section>

      {/* Bottom Action & Progress Navigation */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onPrev}
          disabled={!onPrev}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading flex items-center gap-2 border transition-all ${
            onPrev
              ? 'bg-[#090D22] text-white/80 hover:text-white border-white/10 hover:bg-white/5 cursor-pointer'
              : 'opacity-30 cursor-not-allowed border-transparent text-white/30'
          }`}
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
          disabled={!onNext}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading flex items-center gap-2 border transition-all ${
            onNext
              ? 'bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border-amber-500/30 cursor-pointer'
              : 'opacity-30 cursor-not-allowed border-transparent text-white/30'
          }`}
        >
          <span>Next Concept</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
