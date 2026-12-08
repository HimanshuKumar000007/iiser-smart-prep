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
  Network
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { VennProofExplorer } from './VennProofExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module04DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_04_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm4-ex-1',
    number: 1,
    title: 'Formal Membership Proof of De Morgan\'s First Law',
    category: 'Set Proofs',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Prove algebraically using element membership that $(A \\cup B)^c = A^c \\cap B^c$ for any arbitrary subsets $A$ and $B$ of a universal set $U$.',
    givenData: ['Arbitrary sets $A, B \\subseteq U$.'],
    requiredResult: 'Double inclusion proof: $(A \\cup B)^c \\subseteq A^c \\cap B^c$ and $A^c \\cap B^c \\subseteq (A \\cup B)^c$.',
    stepByStep: [
      {
        step: 'Part 1: Prove (A ∪ B)ᶜ ⊆ Aᶜ ∩ Bᶜ',
        explanation: 'Let $x \\in (A \\cup B)^c$. By definition of complement: $x \\notin (A \\cup B)$. This means $x$ does not belong to $A$ OR $B$, which logically demands that $x \\notin A$ AND $x \\notin B$. Therefore $x \\in A^c$ and $x \\in B^c$, which means $x \\in A^c \\cap B^c$. Thus:',
        math: '(A \\cup B)^c \\subseteq A^c \\cap B^c',
      },
      {
        step: 'Part 2: Prove Aᶜ ∩ Bᶜ ⊆ (A ∪ B)ᶜ',
        explanation: 'Conversely, let $y \\in A^c \\cap B^c$. Then $y \\in A^c$ and $y \\in B^c$, which implies $y \\notin A$ and $y \\notin B$. Consequently, $y$ cannot belong to $A \\cup B$. By definition of complement, $y \\in (A \\cup B)^c$. Thus:',
        math: 'A^c \\cap B^c \\subseteq (A \\cup B)^c',
      },
      {
        step: 'Conclude set equality by mutual inclusion',
        explanation: 'Since each set is a subset of the other, they must be equal.',
        math: '(A \\cup B)^c = A^c \\cap B^c',
      },
    ],
    finalAnswer: 'The law $(A \\cup B)^c = A^c \\cap B^c$ is rigorously established by mutual logical equivalence.',
    verificationReasoning: 'Every step is an if-and-only-if ($\iff$) reversible logical implication from the truth table of negation of a disjunction: $\\neg(P \\lor Q) \\iff \\neg P \\land \\neg Q$.',
    commonTrapCallout: 'Do not distribute the complement symbol blindly as $(A \\cup B)^c = A^c \\cup B^c$. The union operator $\\cup$ MUST flip to an intersection operator $\\cap$!',
  },
  {
    id: 'm4-ex-2',
    number: 2,
    title: 'Simplifying Algebraic Set Expressions',
    category: 'Set Algebra',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Using the laws of set algebra, simplify the expression: $E = (A \\cap B) \\cup (A \\cap B^c)$.',
    givenData: ['Expression $E = (A \\cap B) \\cup (A \\cap B^c)$'],
    requiredResult: 'Reduced minimal set representation.',
    formulaUsed: 'A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C) \\quad \\text{(Distributive Law)}',
    stepByStep: [
      {
        step: 'Apply the distributive law in reverse (factoring out A ∩)',
        explanation: 'Recognize that $A \\cap$ is common to both terms. Factoring $A \\cap$ out over the union:',
        math: '(A \\cap B) \\cup (A \\cap B^c) = A \\cap (B \\cup B^c)',
      },
      {
        step: 'Apply the complement law to B ∪ Bᶜ',
        explanation: 'A set united with its complement constitutes the entire universal set $U$:',
        math: 'B \\cup B^c = U \\implies E = A \\cap U',
      },
      {
        step: 'Apply the identity law with the universal set',
        explanation: 'The intersection of any set $A$ with $U$ is simply $A$:',
        math: 'A \\cap U = A',
      },
    ],
    finalAnswer: '$(A \\cap B) \\cup (A \\cap B^c) = A$.',
    verificationReasoning: 'Venn partition verification: $A \\cap B$ is the overlap; $A \\cap B^c$ is $A - B$ (A only). Their disjoint union reconstructs the entirety of set $A$.',
    commonTrapCallout: 'Remember that $B \\cap B^c = \\varnothing$, but $B \\cup B^c = U$. Do not mix up the complement laws.',
  },
  {
    id: 'm4-ex-3',
    number: 3,
    title: 'Solving a Three-Subject IISER IAT Inclusion-Exclusion Survey',
    category: '3-Set Surveys',
    difficulty: 'Hard',
    isCore: false,
    problem: 'In an academic survey of 100 students at IISER Pune, 45 like Mathematics, 40 like Physics, 38 like Chemistry, 18 like Math and Physics, 15 like Physics and Chemistry, 16 like Math and Chemistry, and 8 like all three subjects. Find: (i) how many students like at least one of the three subjects, (ii) how many like none of the subjects, (iii) how many like exactly one subject.',
    givenData: [
      '$|U| = 100$', '$|M| = 45$, $|P| = 40$, $|C| = 38$',
      '$|M \\cap P| = 18$, $|P \\cap C| = 15$, $|M \\cap C| = 16$', '$|M \\cap P \\cap C| = 8$',
    ],
    requiredResult: 'Evaluate $|M \\cup P \\cup C|$, $|(M \\cup P \\cup C)^c|$, and students liking exactly one subject.',
    formulaUsed: '|M \\cup P \\cup C| = \\sum |M| - \\sum |M \\cap P| + |M \\cap P \\cap C|',
    stepByStep: [
      {
        step: 'Calculate the total union using the 3-set inclusion-exclusion formula',
        explanation: 'Substitute the values into the formula:',
        math: '|M \\cup P \\cup C| = (45 + 40 + 38) - (18 + 15 + 16) + 8 = 123 - 49 + 8 = 82',
      },
      {
        step: 'Calculate students liking none of the three subjects',
        explanation: 'Subtract the union from the total surveyed universal set $U$:',
        math: 'n(\\text{None}) = |U| - |M \\cup P \\cup C| = 100 - 82 = 18',
      },
      {
        step: 'Calculate students liking exactly one subject',
        explanation: 'Determine the pure regions for each subject: Math only = $45 - (18 - 8) - (16 - 8) - 8 = 45 - 10 - 8 - 8 = 19$. Physics only = $40 - (18 - 8) - (15 - 8) - 8 = 40 - 10 - 7 - 8 = 15$. Chemistry only = $38 - (16 - 8) - (15 - 8) - 8 = 38 - 8 - 7 - 8 = 15$. Total exactly one = $19 + 15 + 15 = 49$.',
        math: 'n(\\text{Exactly One}) = 19 + 15 + 15 = 49',
      },
    ],
    finalAnswer: '(i) 82 students like at least one subject; (ii) 18 students like none; (iii) 49 students like exactly one subject.',
    verificationReasoning: 'Total check: Exactly 1 (49) + Exactly 2 ((10+8+7) = 25) + Exactly 3 (8) + None (18) = 100 = |U|.',
    commonTrapCallout: 'In computing "Math only", remember that pairwise intersections (like $M \\cap P = 18$) include the central 3-way intersection (8). So students liking Math and Physics ONLY is $18 - 8 = 10$.',
  },
];

export const Module04DetailedRead: React.FC<Module04DetailedReadProps> = ({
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
              Module 04 • Set Algebra &amp; Venn Reasoning
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 25 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Properties of Set Operations &amp; Venn Diagrams
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From Boolean identities, distributive laws, and rigorous element-membership proofs of De Morgan's laws to the 7-region partitioning of three-set Venn diagrams and inclusion-exclusion calculations.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Distributive &amp; De Morgan Laws
            </span>
            <span className="flex items-center gap-1.5">
              <Network className="w-4 h-4 text-cyan-400" />
              7-Region 3-Set Venn Diagram
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              3-Set Inclusion-Exclusion
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 & 02 — LAWS OF SET ALGEBRA                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 &amp; 02 • Algebraic Laws of Sets
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Commutative, Associative, and Distributive Laws
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The operations of union (<InlineMath math="\cup" />) and intersection (<InlineMath math="\cap" />) satisfy an elegant algebraic system completely parallel to propositional logic:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-cyan-400 font-bold block uppercase font-sans">Commutative Laws</span>
              <p className="text-white/80">A ∪ B = B ∪ A</p>
              <p className="text-white/80">A ∩ B = B ∩ A</p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-violet-400 font-bold block uppercase font-sans">Associative Laws</span>
              <p className="text-white/80">(A ∪ B) ∪ C = A ∪ (B ∪ C)</p>
              <p className="text-white/80">(A ∩ B) ∩ C = A ∩ (B ∩ C)</p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold block uppercase font-sans">Distributive Laws</span>
              <p className="text-white/80">A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)</p>
              <p className="text-white/80">A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 & 04 — DE MORGAN'S LAWS                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 &amp; 04 • De Morgan's Laws
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Negation and Dualities: De Morgan's Identities
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Named after Augustus De Morgan, these identities govern how complements distribute over unions and intersections:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2">
              <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">First De Morgan Law</span>
              <div className="text-lg sm:text-xl font-mono text-white font-bold">
                <BlockMath math="(A \cup B)^c = A^c \cap B^c" />
              </div>
              <p className="text-xs text-white/70">
                The complement of a union is the intersection of the individual complements.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0E1528] border border-amber-500/30 text-center space-y-2">
              <span className="text-xs font-mono uppercase text-amber-300 font-bold block">Second De Morgan Law</span>
              <div className="text-lg sm:text-xl font-mono text-white font-bold">
                <BlockMath math="(A \cap B)^c = A^c \cup B^c" />
              </div>
              <p className="text-xs text-white/70">
                The complement of an intersection is the union of the individual complements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 & 06 — THREE-SET INCLUSION-EXCLUSION                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 &amp; 06 • Three-Set Venn Architecture
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The 7 Interior Regions and Inclusion-Exclusion Formula
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Three overlapping sets <InlineMath math="A, B, C" /> partition the universal set into exactly <strong>8 mutually disjoint regions</strong>:
          </p>
          <ul className="space-y-1 list-disc pl-5 text-[13.5px] font-mono text-white/80">
            <li>3 regions of elements belonging to exactly one set: <InlineMath math="A \text{ only}, B \text{ only}, C \text{ only}" />.</li>
            <li>3 regions of elements belonging to exactly two sets: <InlineMath math="(A \cap B) - C, (B \cap C) - A, (C \cap A) - B" />.</li>
            <li>1 central region belonging to all three sets: <InlineMath math="A \cap B \cap C" />.</li>
            <li>1 external region belonging to none: <InlineMath math="(A \cup B \cup C)^c" />.</li>
          </ul>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#090E22] border border-cyan-500/30 text-center space-y-2">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Master Formula • Three-Set Inclusion-Exclusion
            </span>
            <div className="text-sm sm:text-base md:text-lg font-mono text-cyan-200 font-bold overflow-x-auto py-1">
              <BlockMath math="|A \cup B \cup C| = (|A| + |B| + |C|) - (|A \cap B| + |B \cap C| + |C \cap A|) + |A \cap B \cap C|" />
            </div>
            <p className="text-xs text-white/70 max-w-xl mx-auto">
              Single sets add elements &rarr; pairwise intersections subtract the double-counts &rarr; but the central triple intersection was added 3 times and subtracted 3 times, leaving 0! Thus we must add <InlineMath math="|A \cap B \cap C|" /> back at the end.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <VennProofExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_04_EXAMPLES}
          title="Mastering De Morgan Proofs & 3-Set Surveys"
          subtitle="Study these 3 rigorous instructional solutions covering element membership proofs, Boolean expression minimization, and multi-variable survey inclusion-exclusion."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod4-sec-09" className="space-y-6 scroll-mt-24">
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
              <strong>Trap 1:</strong> Forgetting to add <InlineMath math="|A \cap B \cap C|" /> at the end of the 3-set inclusion-exclusion formula. The sign pattern strictly alternates: <InlineMath math="+ - +" />.
            </li>
            <li>
              <strong>Trap 2:</strong> Confusing "students who like A and B" (<InlineMath math="|A \cap B|" />) with "students who like A and B ONLY" (<InlineMath math="|A \cap B| - |A \cap B \cap C|" />).
            </li>
            <li>
              <strong>Trap 3:</strong> Applying De Morgan's law without flipping the symbol: <InlineMath math="(A \cup B)^c \ne A^c \cup B^c" />!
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
                {isCompleted ? 'Module 04 Completed' : "You've finished Module 04."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 05: Ordered Pairs and Cartesian Products.'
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
              <span>Previous: Module 03</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 05 • Cartesian Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
