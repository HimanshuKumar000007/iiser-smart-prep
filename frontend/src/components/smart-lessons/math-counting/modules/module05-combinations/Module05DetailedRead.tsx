import React from 'react';
import { Clock, BookOpen, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Network, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';
import { CombinationSelectionExplorer } from './CombinationSelectionExplorer';

interface Module05Props {
  onNext?: () => void;
  onPrev?: () => void;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

const MODULE_05_EXAMPLES: SolvedExampleData[] = [
  {
    id: 1,
    title: 'Committee Selection with Gender Constraints',
    difficulty: 'Standard',
    targetExam: 'NCERT / IISER IAT',
    problem: 'A committee of 5 persons is to be formed from 6 men and 4 women. In how many ways can this be done if the committee must contain at least 2 women?',
    strategy: 'Partition the "at least 2 women" condition into disjoint cases: (2 women, 3 men), (3 women, 2 men), and (4 women, 1 man). Use combinations nCr for each case and sum the results.',
    steps: [
      {
        title: 'Case 1: Exactly 2 women and 3 men',
        description: 'Select 2 women from 4 and 3 men from 6:',
        math: 'W_1 = {}^{4}C_2 \\times {}^{6}C_3 = \\frac{4 \\times 3}{2} \\times \\frac{6 \\times 5 \\times 4}{6} = 6 \\times 20 = 120',
      },
      {
        title: 'Case 2: Exactly 3 women and 2 men',
        description: 'Select 3 women from 4 and 2 men from 6:',
        math: 'W_2 = {}^{4}C_3 \\times {}^{6}C_2 = 4 \\times \\frac{6 \\times 5}{2} = 4 \\times 15 = 60',
      },
      {
        title: 'Case 3: Exactly 4 women and 1 man',
        description: 'Select all 4 women from 4 and 1 man from 6:',
        math: 'W_3 = {}^{4}C_4 \\times {}^{6}C_1 = 1 \\times 6 = 6',
      },
      {
        title: 'Total ways by the Rule of Sum',
        description: 'Summing the three mutually exclusive cases:',
        math: 'N = W_1 + W_2 + W_3 = 120 + 60 + 6 = 186',
      },
    ],
    finalAnswer: '186 distinct committees can be formed.',
    keyTakeaway: 'Avoid overcounting: Never pick the required 2 women first as ⁴C₂ and then pick the remaining 3 from the combined remaining pool of 8. That creates duplicate committees! Always partition into exact disjoint cases.',
  },
  {
    id: 2,
    title: 'Solving Equality of Binomial Coefficients: ⁿC₁₂ = ⁿC₈',
    difficulty: 'Standard',
    targetExam: 'IISER IAT Classic',
    problem: 'If {}^{n}C_{12} = {}^{n}C_8, find the value of n and evaluate {}^{22}C_n.',
    strategy: 'Recall the fundamental symmetry property: {}^{n}C_x = {}^{n}C_y implies either x = y or x + y = n. Since 12 ≠ 8, we must have n = 12 + 8.',
    steps: [
      {
        title: 'Apply the symmetry theorem',
        description: 'Because {}^{n}C_r = {}^{n}C_{n-r}, if {}^{n}C_x = {}^{n}C_y with x ≠ y:',
        math: 'x + y = n \\implies 12 + 8 = n \\implies n = 20',
      },
      {
        title: 'Evaluate {}^{22}C_n with n = 20',
        description: 'Substitute n = 20 into {}^{22}C_{20}:',
        math: '{}^{22}C_{20} = {}^{22}C_{22 - 20} = {}^{22}C_2',
      },
      {
        title: 'Calculate {}^{22}C_2',
        description: 'Using the combination formula:',
        math: '{}^{22}C_2 = \\frac{22 \\times 21}{2 \\times 1} = 11 \\times 21 = 231',
      },
    ],
    finalAnswer: 'n = 20, and ²²C_n = 231.',
    keyTakeaway: 'The property ⁿC_x = ⁿC_y ⟹ n = x + y is one of the most frequently tested shortcut properties in the IISER Aptitude Test.',
  },
  {
    id: 3,
    title: 'Geometric Diagonals and Triangles with Collinear Points',
    difficulty: 'IISER IAT High-Yield',
    targetExam: 'IISER IAT / JEE Main',
    problem: 'Given 10 points in a plane, of which exactly 4 are collinear (lie on the same straight line): (i) How many straight lines can be drawn connecting pairs of points? (ii) How many triangles can be formed with these points as vertices?',
    strategy: 'Normally n points determine ⁿC₂ lines and ⁿC₃ triangles. When p points are collinear, all ᵖC₂ lines collapse into 1 single line, and ᵖC₃ triangles can never be formed.',
    steps: [
      {
        title: 'Part (i): Number of Straight Lines',
        description: 'Total pairs of points is ¹⁰C₂. The 4 collinear points contribute only 1 line instead of ⁴C₂ lines:',
        math: 'N_{\\text{lines}} = {}^{10}C_2 - {}^{4}C_2 + 1 = \\frac{10 \\times 9}{2} - \\frac{4 \\times 3}{2} + 1 = 45 - 6 + 1 = 40',
      },
      {
        title: 'Part (ii): Number of Triangles',
        description: 'Any 3 non-collinear points form a triangle. Three collinear points form a degenerate segment with 0 area (not a triangle):',
        math: 'N_{\\text{triangles}} = {}^{10}C_3 - {}^{4}C_3 = \\frac{10 \\times 9 \\times 8}{6} - 4 = 120 - 4 = 116',
      },
    ],
    finalAnswer: '(i) 40 straight lines; (ii) 116 triangles.',
    keyTakeaway: 'For collinear points: Lines = ⁿC₂ - ᵖC₂ + 1 (add 1 because the line itself still exists!); Triangles = ⁿC₃ - ᵖC₃ (subtract without adding anything, since 3 collinear points produce no triangle).',
  },
  {
    id: 4,
    title: 'Handshake Problem & Polygon Diagonals Derivation',
    difficulty: 'Standard',
    targetExam: 'IISER IAT / Olympiad',
    problem: 'At a conference, every delegate shakes hands with every other delegate once. (i) If there are 66 total handshakes, how many delegates attended? (ii) Prove that the number of diagonals in an n-sided convex polygon is n(n - 3) / 2.',
    strategy: 'Each handshake or connecting line segment involves choosing 2 distinct persons or vertices from the total pool: nC2.',
    steps: [
      {
        title: 'Part (i): Handshake Equation',
        description: 'Let n be the number of delegates. Each pair of delegates produces 1 handshake:',
        math: '{}^{n}C_2 = 66 \\implies \\frac{n(n-1)}{2} = 66 \\implies n(n-1) = 132',
      },
      {
        title: 'Solve for n',
        description: 'Notice that 132 = 12 × 11:',
        math: 'n^2 - n - 132 = 0 \\implies (n - 12)(n + 11) = 0 \\implies n = 12',
      },
      {
        title: 'Part (ii): Polygon Diagonals Derivation',
        description: 'An n-sided polygon has n vertices. The total number of line segments joining any two vertices is {}^{n}C_2. Among these, exactly n segments form the boundary sides of the polygon. The remaining segments are diagonals:',
        math: 'D(n) = {}^{n}C_2 - n = \\frac{n(n-1)}{2} - n = \\frac{n^2 - n - 2n}{2} = \\frac{n(n-3)}{2}',
      },
    ],
    finalAnswer: '(i) 12 delegates attended the conference; (ii) Diagonal formula D(n) = n(n-3)/2 rigorously proven.',
    keyTakeaway: 'Whenever an interaction occurs between pairs of distinct entities, the total interactions is given by ⁿC₂ = n(n-1)/2.',
  },
];

export function Module05DetailedRead({ onNext, onPrev, isCompleted, onToggleComplete }: Module05Props) {
  return (
    <article className="space-y-8 text-white">
      {/* Module Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-[#0A0E24] to-[#060918] border border-amber-500/20 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            MODULE 05 • SELECTIONS
          </span>
          <span className="flex items-center gap-1 text-xs text-white/50 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> 24 mins
          </span>
          <span className="text-xs text-cyan-400 font-mono bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            Unordered Combinatorics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Combinations — Derivation and Applications
        </h2>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl leading-relaxed">
          Unordered selections, the mathematical relationship between <strong className="text-amber-300">permutations and combinations</strong>, fundamental symmetry identities, and applications to <strong className="text-cyan-300">geometric polygons and diagonals</strong>.
        </p>
      </div>

      {/* Section 1: Conceptual Foundations & Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">
            1
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            What is a Combination? Unordered Subsets
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            A <strong>combination</strong> is a selection of <InlineMath math="r" /> objects taken from a set of <InlineMath math="n" /> distinct objects where the <strong>ORDER OF SELECTION DOES NOT MATTER</strong>.
          </p>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
            <Network className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-amber-300 text-xs sm:text-sm">Sets vs Sequences:</span>
              <p className="text-xs text-white/70">
                Selecting Alice and Bob for a debate team is identical to selecting Bob and Alice: <InlineMath math="\{A, B\} = \{B, A\}" />. This single selection corresponds to 2 distinct permutations: (Alice, Bob) and (Bob, Alice).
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
            Rigorous Derivation of the ⁿCᵣ Formula
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          <p>
            We connect combinations directly to permutations using the Master Selection-Arrangement Principle:
          </p>

          <div className="p-4 rounded-xl bg-[#060918] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
            <div className="space-y-1 text-white/80 font-sans">
              <p>1. Let <InlineMath math="{}^nC_r" /> be the number of ways to choose <InlineMath math="r" /> objects from <InlineMath math="n" /> distinct objects.</p>
              <p>2. Once chosen, these <InlineMath math="r" /> objects can be arranged linearly in <InlineMath math="r!" /> ways.</p>
              <p>3. By the Product Rule, the total number of ordered arrangements is:</p>
            </div>
            <BlockMath math="{}^n P_r = {}^n C_r \times r!" />
            <p className="text-white/70 font-sans text-xs">
              Solving for <InlineMath math="{}^nC_r" />:
            </p>
            <BlockMath math="{}^n C_r = \frac{{}^n P_r}{r!} = \frac{n!}{r! \, (n - r)!}" />
          </div>

          {/* Key Properties Table */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-xs font-mono uppercase text-amber-300 font-bold block">
              Cardinal Properties of Combinations
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-2.5 rounded bg-black/30 border border-white/5">
                <span className="text-cyan-300 font-bold">1. Complementary Symmetry:</span>
                <p className="text-white/70 pt-0.5"><InlineMath math="{}^nC_r = {}^nC_{n-r}" /></p>
              </div>
              <div className="p-2.5 rounded bg-black/30 border border-white/5">
                <span className="text-cyan-300 font-bold">2. Ratio Identity:</span>
                <p className="text-white/70 pt-0.5"><InlineMath math="\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}" /></p>
              </div>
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
            Interactive Laboratory: Combinations & Geometry Explorer
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Manipulate polygon vertices to visualize sides vs diagonals, and compare unordered subsets against ordered permutations:
        </p>
        <CombinationSelectionExplorer />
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
          Study committee selections, geometric polygon diagonals, and symmetry equations:
        </p>
        <SolvedExamplesAccordion examples={MODULE_05_EXAMPLES} />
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
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">The Overcounting Selection Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              When a problem requires &quot;at least 1&quot; or &quot;at least 2&quot; items of a kind, NEVER choose the required items first and then choose the rest from the remaining pool. Doing so labels the items by the stage they were chosen in, producing massive artificial overcounts! Always split into mutually exclusive exact cases.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <h4 className="text-xs sm:text-sm font-bold text-rose-300">Collinear Points Line Trap</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Remember that <InlineMath math="p" /> collinear points form <strong>ONE</strong> single straight line. Students often compute <InlineMath math="{}^nC_2 - {}^pC_2" /> and forget to add <InlineMath math="+ 1" /> back for the single line connecting all of them!
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Module Synthesis & Memory Anchors */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
        <h4 className="text-sm sm:text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" /> Module 05 Key Takeaways
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-amber-300 block">ⁿCᵣ Formula</span>
            <p className="text-white/60"><InlineMath math="{}^nC_r = \frac{n!}{r!(n-r)!}" /> for unordered selections.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300 block">Polygon Diagonals</span>
            <p className="text-white/60"><InlineMath math="D(n) = \frac{n(n-3)}{2} = {}^nC_2 - n" />.</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-emerald-300 block">Symmetry</span>
            <p className="text-white/60"><InlineMath math="{}^nC_r = {}^nC_{n-r}" /> and <InlineMath math="{}^nC_x = {}^nC_y \implies x + y = n" />.</p>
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
