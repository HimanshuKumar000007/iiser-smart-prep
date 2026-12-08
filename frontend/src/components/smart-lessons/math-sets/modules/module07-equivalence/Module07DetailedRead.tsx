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
  Split
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { EquivalenceClassExplorer } from './EquivalenceClassExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module07DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_07_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm7-ex-1',
    number: 1,
    title: 'Proving Congruence Modulo n is an Equivalence Relation',
    category: 'Equivalence Proofs',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Let $n$ be a fixed positive integer. Prove that the relation $R$ on the set of integers $\\mathbb{Z}$ defined by $a R b \\iff n \\mid (a - b)$ (that is, $a \\equiv b \\pmod n$) is an equivalence relation.',
    givenData: ['Set $\\mathbb{Z}$, fixed positive integer $n$', '$a R b \\iff a - b = kn$ for some integer $k \\in \\mathbb{Z}$'],
    requiredResult: 'Rigorous 3-step proof verifying Reflexivity, Symmetry, and Transitivity.',
    stepByStep: [
      {
        step: 'Step 1: Verify Reflexivity',
        explanation: 'For any integer $a \\in \\mathbb{Z}$, consider $a - a = 0$. Since $0 = 0 \\cdot n$, $n$ divides $0$. Therefore $a R a$ holds for every integer $a$.',
        math: '\\forall a \\in \\mathbb{Z}, \\, a - a = 0 = 0 \\cdot n \\implies a R a \\quad \\text{(Reflexive)}',
      },
      {
        step: 'Step 2: Verify Symmetry',
        explanation: 'Assume $a R b$. Then $n \\mid (a - b)$, which means $a - b = kn$ for some $k \\in \\mathbb{Z}$. Multiplying both sides by $-1$: $b - a = -(a - b) = -kn = (-k)n$. Since $k \\in \\mathbb{Z} \\implies -k \\in \\mathbb{Z}$, $n$ divides $(b - a)$, so $b R a$ holds.',
        math: 'a R b \\implies a - b = kn \\implies b - a = (-k)n \\implies b R a \\quad \\text{(Symmetric)}',
      },
      {
        step: 'Step 3: Verify Transitivity',
        explanation: 'Assume $a R b$ and $b R c$. Then $a - b = k_1 n$ and $b - c = k_2 n$ for integers $k_1, k_2 \\in \\mathbb{Z}$. Adding these two equations gives: $(a - b) + (b - c) = k_1 n + k_2 n \\implies a - c = (k_1 + k_2)n$. Since the sum of integers is an integer, $n$ divides $(a - c)$, so $a R c$ holds.',
        math: 'a - c = (a - b) + (b - c) = (k_1 + k_2)n \\implies a R c \\quad \\text{(Transitive)}',
      },
    ],
    finalAnswer: 'Since $R$ is simultaneously reflexive, symmetric, and transitive, it is an equivalence relation on $\\mathbb{Z}$.',
    verificationReasoning: 'This is the foundational relation of modular arithmetic underlying modern algebra, number theory, and RSA cryptography.',
    commonTrapCallout: 'Remember to state clearly that $-k$ and $k_1 + k_2$ are integers. Closure of integers under negation and addition is essential to the proof.',
  },
  {
    id: 'm7-ex-2',
    number: 2,
    title: 'Determining Equivalence Classes for a Coordinate Relation',
    category: 'Equivalence Classes',
    difficulty: 'Hard',
    isCore: true,
    problem: 'Let $\\mathbb{N}$ be the set of natural numbers. Define a relation $R$ on $\\mathbb{N} \\times \\mathbb{N}$ by $(a, b) R (c, d) \\iff a + d = b + c$. (i) Prove $R$ is an equivalence relation. (ii) Determine the equivalence class $[(2, 5)]$.',
    givenData: ['Base set $\\mathbb{N} \\times \\mathbb{N}$', 'Condition: $(a, b) R (c, d) \\iff a + d = b + c$'],
    requiredResult: 'Proof of equivalence and formulation of class $[(2, 5)]$.',
    stepByStep: [
      {
        step: 'Interpret the relation rule algebraically',
        explanation: 'Notice that $a + d = b + c \\iff a - b = c - d$. The relation equates pairs that have the exact same difference between their first and second coordinates!',
      },
      {
        step: 'Prove reflexivity, symmetry, and transitivity',
        explanation: 'Reflexive: $a + b = b + a \\implies (a, b) R (a, b)$. Symmetric: $a + d = b + c \\implies c + b = d + a \\implies (c, d) R (a, b)$. Transitive: If $a + d = b + c$ and $c + f = d + e$, adding gives $a + d + c + f = b + c + d + e \\implies a + f = b + e \\implies (a, b) R (e, f)$.',
      },
      {
        step: 'Calculate the equivalence class [(2, 5)]',
        explanation: 'By definition: $[(2, 5)] = \\{(x, y) \\in \\mathbb{N} \\times \\mathbb{N} \\mid (x, y) R (2, 5)\\}$. This requires $x + 5 = y + 2 \\implies y = x + 3$. For $x \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$:',
        math: '[(2, 5)] = \\{(1, 4), \\, (2, 5), \\, (3, 6), \\, (4, 7), \\, (5, 8), \\dots\\}',
      },
    ],
    finalAnswer: '(i) $R$ is an equivalence relation on $\\mathbb{N} \\times \\mathbb{N}$. (ii) $[(2, 5)] = \\{(x, x+3) \\mid x \\in \\mathbb{N}\\} = \\{(1, 4), (2, 5), (3, 6), \\dots\\}$.',
    verificationReasoning: 'Geometrically, on the coordinate plane, the equivalence class $[(2, 5)]$ is the discrete set of lattice points lying on the line $y = x + 3$ with slope 1.',
    commonTrapCallout: 'Remember that natural numbers $\\mathbb{N}$ start at 1, so the smallest pair in $[(2, 5)]$ is $(1, 4)$, not $(0, 3)$.',
  },
  {
    id: 'm7-ex-3',
    number: 3,
    title: 'Dissecting a Relation That Fails One Condition',
    category: 'Counterexamples',
    difficulty: 'Medium',
    isCore: false,
    problem: 'Let $L$ be the set of all straight lines in a plane. Define relation $R$ on $L$ by $L_1 R L_2 \\iff L_1 \\perp L_2$ (lines are perpendicular). Determine which conditions fail for $R$ to be an equivalence relation.',
    givenData: ['Set $L$ of lines in 2D plane', 'Relation: $L_1 \\perp L_2$'],
    requiredResult: 'Evaluate Reflexivity, Symmetry, Transitivity.',
    stepByStep: [
      {
        step: 'Check Reflexivity',
        explanation: 'A line $L_1$ can never be perpendicular to itself ($L_1 \\not\\perp L_1$). Thus $(L_1, L_1) \\notin R$. Hence $R$ is NOT reflexive.',
      },
      {
        step: 'Check Symmetry',
        explanation: 'If $L_1 \\perp L_2$, then $L_2 \\perp L_1$. Symmetry holds!',
      },
      {
        step: 'Check Transitivity',
        explanation: 'If line $L_1 \\perp L_2$ and $L_2 \\perp L_3$ in a 2D plane, then $L_1$ and $L_3$ are parallel ($L_1 \\parallel L_3$), which means $L_1$ is NOT perpendicular to $L_3$ ($L_1 \\not\\perp L_3$). Thus transitivity fails!',
      },
    ],
    finalAnswer: '$R$ fails BOTH reflexivity and transitivity (it is symmetric only). Therefore, it is NOT an equivalence relation.',
    verificationReasoning: 'Contrast this with parallelism: $L_1 \\parallel L_2$ is reflexive (every line is parallel to itself), symmetric, and transitive, so parallelism IS an equivalence relation.',
    commonTrapCallout: 'Never assume that symmetry implies transitivity. Perpendicularity is symmetric but violently non-transitive.',
  },
];

export const Module07DetailedRead: React.FC<Module07DetailedReadProps> = ({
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
              Module 07 • Equivalence Theory
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Equivalence Relations &amp; Equivalence Classes
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From the tri-fold criterion (Reflexive + Symmetric + Transitive) and modular congruence <span className="font-mono text-cyan-300">a \equiv b \pmod n</span> to equivalence classes <span className="font-mono text-cyan-300">[a]</span> and the Fundamental Partition Theorem.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Equivalence Axioms
            </span>
            <span className="flex items-center gap-1.5">
              <Split className="w-4 h-4 text-cyan-400" />
              Equivalence Classes [a]
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Partition of a Set
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 & 02 — FORMAL DEFINITION                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod7-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 &amp; 02 • Conceptual &amp; Formal Definitions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Tri-Fold Definition of an Equivalence Relation
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In mathematics, "equivalence" generalizes the familiar notion of equality. A relation <InlineMath math="R" /> on a set <InlineMath math="A" /> is called an <strong>equivalence relation</strong> if and only if it satisfies all three foundational properties:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-1.5 text-center">
              <span className="text-cyan-400 font-bold block uppercase font-sans text-sm">1. Reflexive</span>
              <p className="text-white py-1">∀ a ∈ A, (a, a) ∈ R</p>
              <p className="text-white/60 font-sans">Every element is equivalent to itself.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-1.5 text-center">
              <span className="text-amber-400 font-bold block uppercase font-sans text-sm">2. Symmetric</span>
              <p className="text-white py-1">(a, b) ∈ R ⟹ (b, a) ∈ R</p>
              <p className="text-white/60 font-sans">Equivalence is two-way / mutual.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/30 space-y-1.5 text-center">
              <span className="text-emerald-400 font-bold block uppercase font-sans text-sm">3. Transitive</span>
              <p className="text-white py-1">(a, b) ∈ R ∧ (b, c) ∈ R ⟹ (a, c) ∈ R</p>
              <p className="text-white/60 font-sans">Equivalence carries across intermediate steps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 & 04 — EQUIVALENCE CLASSES & PARTITIONS                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod7-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 &amp; 04 • Equivalence Classes &amp; The Partition Theorem
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Equivalence Classes [a] and the Partition of Set A
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Let <InlineMath math="R" /> be an equivalence relation on <InlineMath math="A" />. For any element <InlineMath math="a \in A" />, the <strong>equivalence class</strong> of <InlineMath math="a" />, denoted <InlineMath math="[a]" />, is the set of all elements in <InlineMath math="A" /> that are related to <InlineMath math="a" />:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-sm sm:text-base font-bold">
            <BlockMath math="[a] = \{x \in A \mid (x, a) \in R\}" />
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#090E22] border border-white/10 space-y-3">
            <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Fundamental Theorem of Equivalence Relations
            </span>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              Every equivalence relation on a set <InlineMath math="A" /> decomposes <InlineMath math="A" /> into a collection of subsets (its equivalence classes) that form a <strong>partition</strong> of <InlineMath math="A" />:
            </p>
            <ul className="space-y-1.5 list-disc pl-5 text-[13px] text-white/80">
              <li><strong>Non-Empty:</strong> For every <InlineMath math="a \in A" />, <InlineMath math="a \in [a]" /> (by reflexivity), so no class is ever empty (<InlineMath math="[a] \ne \varnothing" />).</li>
              <li><strong>Pairwise Disjoint:</strong> Two equivalence classes are either completely identical or completely disjoint: <InlineMath math="[a] = [b]" /> or <InlineMath math="[a] \cap [b] = \varnothing" />.</li>
              <li><strong>Exhaustive:</strong> The union of all equivalence classes reconstructs the entire set <InlineMath math="A" />: <InlineMath math="\bigcup_{a \in A} [a] = A" />.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod7-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <EquivalenceClassExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod7-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_07_EXAMPLES}
          title="Mastering Equivalence Relations & Partition Proofs"
          subtitle="Study these 3 rigorous instructional solutions covering congruence modulo proofs, coordinate lattice classes, and geometric counterexamples."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod7-sec-09" className="space-y-6 scroll-mt-24">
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
              <strong>Trap 1:</strong> Believing satisfying 2 of the 3 conditions makes it an equivalence relation. All THREE conditions must hold simultaneously without exception!
            </li>
            <li>
              <strong>Trap 2:</strong> Assuming an element can belong to two different equivalence classes. As proven by the Partition Theorem, if <InlineMath math="x \in [a]" /> and <InlineMath math="x \in [b]" />, then <InlineMath math="[a] = [b]" />!
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing the representative with the class. In modulo 3, <InlineMath math="[1] = [4] = [7] = [-2]" />. They are all names for the exact same subset.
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
                {isCompleted ? 'Module 07 Completed' : "You've finished Module 07."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 08: Functions and Their Types.'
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
              <span>Previous: Module 06</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 08 • Functions &amp; Types</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
