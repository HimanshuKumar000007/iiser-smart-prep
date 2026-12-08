import React from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  AlertTriangle,
  Lightbulb,
  Table,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Layers,
  PieChart
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { SetOperationsLab } from './SetOperationsLab';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module03DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_03_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm3-ex-1',
    number: 1,
    title: 'Computing Union, Intersection, and Set Differences',
    category: 'Set Arithmetic',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Given the universal set $U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$ and subsets $A = \\{2, 3, 5, 7\\}$ (primes $\\le 10$) and $B = \\{1, 3, 5, 7, 9\\}$ (odds $\\le 10$). Find: (i) $A \\cup B$, (ii) $A \\cap B$, (iii) $A - B$, (iv) $B - A$, (v) $A^c$.',
    givenData: ['$U = \\{1..10\\}$', '$A = \\{2, 3, 5, 7\\}$', '$B = \\{1, 3, 5, 7, 9\\}$'],
    requiredResult: 'Evaluate the 5 operational result sets in roster form.',
    stepByStep: [
      {
        step: 'Compute Union A ∪ B',
        explanation: 'Combine all elements of $A$ and $B$, writing common elements only once:',
        math: 'A \\cup B = \\{1, 2, 3, 5, 7, 9\\}',
      },
      {
        step: 'Compute Intersection A ∩ B',
        explanation: 'Identify the common elements that appear in both sets:',
        math: 'A \\cap B = \\{3, 5, 7\\}',
      },
      {
        step: 'Compute Set Differences A - B and B - A',
        explanation: '$A - B$ removes $\{3, 5, 7\}$ from $A$, leaving only $\{2\}$. $B - A$ removes $\{3, 5, 7\}$ from $B$, leaving $\{1, 9\}$.',
        math: 'A - B = \\{2\\}, \\quad B - A = \\{1, 9\\}',
      },
      {
        step: 'Compute Complement Aᶜ',
        explanation: '$A^c = U - A$ contains all elements of $U$ that are not in $A$:',
        math: 'A^c = \\{1, 4, 6, 8, 9, 10\\}',
      },
    ],
    finalAnswer: '(i) {1, 2, 3, 5, 7, 9}, (ii) {3, 5, 7}, (iii) {2}, (iv) {1, 9}, (v) {1, 4, 6, 8, 9, 10}.',
    verificationReasoning: 'Notice that $(A - B) \\cup (A \\cap B) = \\{2\\} \\cup \\{3, 5, 7\\} = \\{2, 3, 5, 7\\} = A$, confirming disjoint decomposition.',
    commonTrapCallout: 'Notice $A - B \\ne B - A$! Set difference is non-commutative.',
  },
  {
    id: 'm3-ex-2',
    number: 2,
    title: 'Solving a Two-Set Inclusion-Exclusion Survey Problem',
    category: 'Word Problems',
    difficulty: 'Medium',
    isCore: true,
    problem: 'In a group of 120 IISER aspirants, 80 students study Physics, 65 students study Chemistry, and 15 students study neither of these subjects. Find: (i) the number of students studying both subjects, (ii) the number of students studying Physics only.',
    givenData: ['Total students $n(U) = 120$', '$n(P) = 80$', '$n(C) = 65$', '$n((P \\cup C)^c) = 15$'],
    requiredResult: 'Determine $n(P \\cap C)$ and $n(P - C)$.',
    formulaUsed: '|P \\cup C| = |P| + |C| - |P \\cap C|',
    stepByStep: [
      {
        step: 'Find the number of students studying at least one subject',
        explanation: 'Students who study at least one subject belong to $P \\cup C$. Subtracting those studying neither from $U$:',
        math: 'n(P \\cup C) = n(U) - n((P \\cup C)^c) = 120 - 15 = 105',
      },
      {
        step: 'Apply the inclusion-exclusion principle to find both subjects',
        explanation: 'Substitute into the cardinality formula:',
        math: '105 = 80 + 65 - n(P \\cap C) \\implies 105 = 145 - n(P \\cap C) \\implies n(P \\cap C) = 40',
      },
      {
        step: 'Find students studying Physics only',
        explanation: 'Physics only is $P - C$. Its cardinality is $n(P) - n(P \\cap C)$:',
        math: 'n(P - C) = 80 - 40 = 40',
      },
    ],
    finalAnswer: '(i) 40 students study both subjects; (ii) 40 students study Physics only.',
    verificationReasoning: 'Partition sum: $P \\text{ only } (40) + C \\text{ only } (65 - 40 = 25) + \\text{both } (40) + \\text{neither } (15) = 120 = n(U)$.',
    commonTrapCallout: 'Do not simply add $80 + 65 = 145$! Without subtracting the intersection, students studying both subjects are counted twice.',
  },
  {
    id: 'm3-ex-3',
    number: 3,
    title: 'Symmetric Difference and Disjoint Partition Identities',
    category: 'Set Identities',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Let $A$ and $B$ be two finite sets such that $|A| = 14$, $|B| = 19$, and $|A \\Delta B| = 21$. Find: (i) $|A \\cap B|$, (ii) $|A \\cup B|$.',
    givenData: ['$|A| = 14$', '$|B| = 19$', '$|A \\Delta B| = 21$'],
    requiredResult: 'Calculate $|A \\cap B|$ and $|A \\cup B|$.',
    formulaUsed: '|A \\Delta B| = |A| + |B| - 2|A \\cap B|',
    stepByStep: [
      {
        step: 'Derive the cardinality formula for symmetric difference',
        explanation: 'Since $A \\Delta B = (A - B) \\cup (B - A)$ and these components are mutually disjoint: $|A \\Delta B| = |A - B| + |B - A| = (|A| - |A \\cap B|) + (|B| - |A \\cap B|) = |A| + |B| - 2|A \\cap B|$.',
        math: '|A \\Delta B| = |A| + |B| - 2|A \\cap B|',
      },
      {
        step: 'Solve for the intersection cardinality',
        explanation: 'Substitute the given numerical values:',
        math: '21 = 14 + 19 - 2|A \\cap B| \\implies 21 = 33 - 2|A \\cap B| \\implies 2|A \\cap B| = 12 \\implies |A \\cap B| = 6',
      },
      {
        step: 'Find the union cardinality',
        explanation: 'Use the standard two-set union formula:',
        math: '|A \\cup B| = |A| + |B| - |A \\cap B| = 14 + 19 - 6 = 27',
      },
    ],
    finalAnswer: '(i) $|A \\cap B| = 6$, (ii) $|A \\cup B| = 27$.',
    verificationReasoning: 'Alternatively, $|A \\cup B| = |A \\Delta B| + |A \\cap B| = 21 + 6 = 27$. Both methods match perfectly.',
    commonTrapCallout: 'Remember that symmetric difference subtracts $2|A \\cap B|$ from $|A| + |B|$, whereas union subtracts $|A \\cap B|$ once.',
  },
];

export const Module03DetailedRead: React.FC<Module03DetailedReadProps> = ({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = false,
}) => {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* ── HERO HEADER ─────────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 03 • Set Operations &amp; Counting
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Operations on Sets: Union, Intersection, Difference &amp; Complement
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From Boolean unions <span className="font-mono text-cyan-300">A \cup B</span> and intersections <span className="font-mono text-cyan-300">A \cap B</span> to asymmetric difference, universal complementation, and the two-set inclusion-exclusion counting principle.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Union vs Intersection
            </span>
            <span className="flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-cyan-400" />
              Symmetric Difference A Δ B
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Inclusion-Exclusion Law
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 & 02 — UNION AND INTERSECTION                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 &amp; 02 • Combining and Comparing Sets
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Union (∪) and Intersection (∩)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Just as numbers can be combined through arithmetic operators (+, -, ×), sets can be combined to form new sets through fundamental set-theoretic operations:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold text-sm font-heading block">
                Union of Sets: <InlineMath math="A \cup B" />
              </span>
              <div className="font-mono text-cyan-200 text-xs py-1">
                <BlockMath math="x \in A \cup B \iff (x \in A \text{ or } x \in B)" />
              </div>
              <p className="text-[13px] text-white/80 leading-relaxed">
                Contains all elements that belong to <InlineMath math="A" />, or to <InlineMath math="B" />, or to both. The logical word <em>"or"</em> is inclusive.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#080D1D] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold text-sm font-heading block">
                Intersection of Sets: <InlineMath math="A \cap B" />
              </span>
              <div className="font-mono text-amber-200 text-xs py-1">
                <BlockMath math="x \in A \cap B \iff (x \in A \text{ and } x \in B)" />
              </div>
              <p className="text-[13px] text-white/80 leading-relaxed">
                Contains only the common elements belonging simultaneously to both sets. If <InlineMath math="A \cap B = \varnothing" />, the sets are called <strong>disjoint</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 & 04 — DIFFERENCE AND COMPLEMENT                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 &amp; 04 • Difference &amp; Complements
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Set Difference (A - B) and Universal Complement (Aᶜ)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-emerald-400 font-bold text-sm font-heading block">
                Relative Complement / Difference: <InlineMath math="A - B" />
              </span>
              <div className="font-mono text-emerald-200 text-xs py-1">
                <BlockMath math="A - B = \{x \in A \mid x \notin B\}" />
              </div>
              <p className="text-[13px] text-white/80 leading-relaxed">
                Consists of elements that belong to <InlineMath math="A" /> but not to <InlineMath math="B" />. Geometrically, it is set <InlineMath math="A" /> with the common overlap <InlineMath math="A \cap B" /> carved out.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-violet-400 font-bold text-sm font-heading block">
                Absolute Complement: <InlineMath math="A^c = U - A" />
              </span>
              <div className="font-mono text-violet-200 text-xs py-1">
                <BlockMath math="A^c = \{x \in U \mid x \notin A\}" />
              </div>
              <p className="text-[13px] text-white/80 leading-relaxed">
                Contains all elements in the Universal set <InlineMath math="U" /> that do not belong to <InlineMath math="A" />. Note fundamental identities: <InlineMath math="A \cup A^c = U" /> and <InlineMath math="A \cap A^c = \varnothing" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — SYMMETRIC DIFFERENCE & COUNTING                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Symmetric Difference &amp; Inclusion-Exclusion
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Symmetric Difference (A Δ B) and Double-Counting
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The <strong>symmetric difference</strong> of two sets <InlineMath math="A" /> and <InlineMath math="B" />, written <InlineMath math="A \Delta B" />, is the set of elements belonging to <em>exactly one</em> of the two sets:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-sm sm:text-base font-bold">
            <BlockMath math="A \Delta B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B)" />
          </div>

          {/* Derivation Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#090E22] border border-white/10 space-y-3">
            <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Derivation of the Inclusion-Exclusion Formula for Two Sets
            </span>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              When we add <InlineMath math="|A| + |B|" />, any element in the disjoint region <InlineMath math="A - B" /> is counted once, any element in <InlineMath math="B - A" /> is counted once, but elements in the common intersection <InlineMath math="A \cap B" /> are counted <strong>twice</strong> (once in <InlineMath math="|A|" /> and once in <InlineMath math="|B|" />).
            </p>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              To rectify this double-counting, we must subtract the intersection once:
            </p>
            <div className="py-1 text-center font-mono text-cyan-300 text-base sm:text-lg">
              <BlockMath math="|A \cup B| = |A| + |B| - |A \cap B|" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <SetOperationsLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_03_EXAMPLES}
          title="Mastering Set Operations & Counting Problems"
          subtitle="Study these 3 complete instructional solutions on roster computations, survey inclusion-exclusion, and symmetric difference identities."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod3-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Common Traps &amp; Module Synthesis
          </h2>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border-l-4 border-l-amber-500 border border-amber-500/25 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
              Exam Traps to Avoid
            </span>
          </div>
          <ul className="space-y-2 text-[13px] text-white/90 leading-relaxed list-disc pl-5">
            <li>
              <strong>Trap 1:</strong> Assuming <InlineMath math="|A \cup B| = |A| + |B|" /> always. This equality holds IF AND ONLY IF the sets are mutually disjoint (<InlineMath math="A \cap B = \varnothing" />).
            </li>
            <li>
              <strong>Trap 2:</strong> Assuming set difference is commutative. As shown in Example 1, <InlineMath math="A - B \ne B - A" /> in general.
            </li>
            <li>
              <strong>Trap 3:</strong> Forgetting the contextual universe when taking complements. <InlineMath math="A^c" /> has meaning only when <InlineMath math="U" /> has been specified!
            </li>
          </ul>
        </div>

        {/* Completion Action Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-white/50'
            }`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                {isCompleted ? 'Module 03 Completed' : "You've finished Module 03."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 04: Properties of Set Operations and Venn Diagrams.'
                  : 'Mark complete to update your overall chapter progress.'}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center sm:justify-end">
            <button
              onClick={onToggleComplete}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5">
          {hasPrevConcept && onPrevConcept ? (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous: Module 02</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 04 • Laws &amp; Venn Proofs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
