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
  Share2
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { RelationPropertyAnalyzer } from './RelationPropertyAnalyzer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module06DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_06_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm6-ex-1',
    number: 1,
    title: 'Determining Domain, Codomain, and Range of a Formulated Relation',
    category: 'Relation Anatomy',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Let $A = \\{1, 2, 3, 4, 5, 6\\}$. Define a relation $R$ on $A$ by $R = \\{(x, y) \\in A \\times A \\mid y = x + 1\\}$. (i) Write $R$ in roster form. (ii) Depict $R$ using an arrow diagram. (iii) Write down the domain, codomain, and range of $R$.',
    givenData: ['Set $A = \\{1, 2, 3, 4, 5, 6\\}$', 'Relation rule: $y = x + 1$ with $x, y \\in A$'],
    requiredResult: 'Roster form, arrow mapping, and domain/codomain/range classification.',
    stepByStep: [
      {
        step: 'Compute valid ordered pairs',
        explanation: 'For each $x \\in A$, calculate $y = x + 1$ and ensure $y \\in A$: For $x=1, y=2$. For $x=2, y=3$. For $x=3, y=4$. For $x=4, y=5$. For $x=5, y=6$. For $x=6, y=7 \\notin A$ (excluded!).',
        math: 'R = \\{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\\}',
      },
      {
        step: 'Extract Domain and Range',
        explanation: 'The domain consists of all first coordinates that participate in $R$: $\\text{Dom}(R) = \\{1, 2, 3, 4, 5\\}$. The range consists of all second coordinates that appear in $R$: $\\text{Range}(R) = \\{2, 3, 4, 5, 6\\}$. The codomain is the entire target set $A = \\{1, 2, 3, 4, 5, 6\\}$.',
        math: '\\text{Dom}(R) = \\{1, 2, 3, 4, 5\\}, \\quad \\text{Range}(R) = \\{2, 3, 4, 5, 6\\}, \\quad \\text{Codomain} = A',
      },
    ],
    finalAnswer: '$R = \\{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\\}$. Domain = $\\{1, 2, 3, 4, 5\\}$, Codomain = $\\{1, 2, 3, 4, 5, 6\\}$, Range = $\\{2, 3, 4, 5, 6\\}$.',
    verificationReasoning: 'Notice that $6 \\in A$ is not in the domain because $6+1=7 \\notin A$, and $1 \\in A$ is not in the range because no $x \\in A$ satisfies $x+1=1$. Hence $\\text{Range} \\subset \\text{Codomain}$.',
    commonTrapCallout: 'Never include pairs where the computed coordinate falls outside the specified set! $y$ MUST belong to set $A$.',
  },
  {
    id: 'm6-ex-2',
    number: 2,
    title: 'Testing Reflexivity, Symmetry, and Transitivity on Real Numbers',
    category: 'Relation Properties',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Check whether the relation $R$ defined on the set $\\mathbb{R}$ of real numbers as $R = \\{(a, b) \\mid a \\le b^2\\}$ is reflexive, symmetric, or transitive.',
    givenData: ['Set $\\mathbb{R}$, Relation $R = \\{(a, b) \\mid a \\le b^2\\}$'],
    requiredResult: 'Test each of the three foundational properties with counterexamples.',
    stepByStep: [
      {
        step: 'Check Reflexivity: Is a ≤ a² for all a ∈ ℝ?',
        explanation: 'Consider $a = 1/2$. Then $a^2 = (1/2)^2 = 1/4$. Since $1/2 > 1/4$, the statement $1/2 \\le (1/2)^2$ is FALSE. Thus $(1/2, 1/2) \\notin R$.',
        math: 'a = \\frac{1}{2} \\implies \\frac{1}{2} \\not\\le \\frac{1}{4} \\implies (1/2, 1/2) \\notin R \\implies \\text{NOT Reflexive}',
      },
      {
        step: 'Check Symmetry: Does a ≤ b² imply b ≤ a²?',
        explanation: 'Take $a = 1, b = 2$. We have $1 \\le 2^2 = 4$, so $(1, 2) \\in R$. However, $2 \\not\\le 1^2 = 1$, so $(2, 1) \\notin R$.',
        math: '(1, 2) \\in R \\text{ but } (2, 1) \\notin R \\implies \\text{NOT Symmetric}',
      },
      {
        step: 'Check Transitivity: Does a ≤ b² and b ≤ c² imply a ≤ c²?',
        explanation: 'Choose $a = 2, b = -2, c = 1$. Then $a \\le b^2$ ($2 \\le 4$) holds, and $b \\le c^2$ ($-2 \\le 1$) holds. But $a \\le c^2$ requires $2 \\le 1$, which is FALSE! Hence $(2, 1) \\notin R$.',
        math: '(2, -2) \\in R \\text{ and } (-2, 1) \\in R \\text{ but } (2, 1) \\notin R \\implies \\text{NOT Transitive}',
      },
    ],
    finalAnswer: 'The relation $R$ is NEITHER reflexive, NOR symmetric, NOR transitive.',
    verificationReasoning: 'A single counterexample disproves any universal property. Fractions in $(0, 1)$ break $a \\le a^2$, negative values break transitivity.',
    commonTrapCallout: 'Testing only positive integers like 1, 2, 3 will lead to false conclusions because $n \\le n^2$ holds for integers. Always test fractional and negative numbers on $\\mathbb{R}$!',
  },
  {
    id: 'm6-ex-3',
    number: 3,
    title: 'Counting Relations with Specific Cardinality Constraints',
    category: 'Combinatorics of Relations',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Let $A = \\{1, 2, 3\\}$. (i) Find the total number of relations on $A$. (ii) How many of these relations are reflexive? (iii) How many are symmetric?',
    givenData: ['Set $A$ with cardinality $n = 3$.'],
    requiredResult: 'Compute total relations, reflexive relations, and symmetric relations.',
    formulaUsed: '\\text{Total} = 2^{n^2}, \\quad \\text{Reflexive} = 2^{n(n-1)}, \\quad \\text{Symmetric} = 2^{n(n+1)/2}',
    stepByStep: [
      {
        step: 'Compute total relations on A',
        explanation: 'A relation on $A$ is any subset of $A \\times A$. Since $|A \\times A| = n^2 = 3^2 = 9$:',
        math: '\\text{Total relations} = 2^{n^2} = 2^9 = 512',
      },
      {
        step: 'Compute number of reflexive relations',
        explanation: 'In a reflexive relation, the $n = 3$ diagonal pairs $(1,1), (2,2), (3,3)$ MUST be included (1 choice). The remaining $n^2 - n = 9 - 3 = 6$ off-diagonal pairs can be either included or excluded independently (2 choices each):',
        math: '\\text{Reflexive relations} = 2^{n^2 - n} = 2^{n(n-1)} = 2^6 = 64',
      },
      {
        step: 'Compute number of symmetric relations',
        explanation: 'The $n = 3$ diagonal pairs have 2 choices each. The off-diagonal pairs come in $\\frac{n(n-1)}{2} = \\frac{6}{2} = 3$ symmetric pairs: $\{(1,2), (2,1)\}$, $\{(1,3), (3,1)\}$, $\{(2,3), (3,2)\}$. Each symmetric pair must be included together or excluded together (2 choices). Total independent choices = $3 + 3 = 6 = \\frac{n(n+1)}{2}$:',
        math: '\\text{Symmetric relations} = 2^{n(n+1)/2} = 2^{3(4)/2} = 2^6 = 64',
      },
    ],
    finalAnswer: '(i) 512 total relations, (ii) 64 reflexive relations, (iii) 64 symmetric relations.',
    verificationReasoning: 'Combinatorial matrix decomposition: 9 total cells = 3 diagonal + 3 upper off-diagonal + 3 lower off-diagonal.',
    commonTrapCallout: 'Remember that symmetric relations link the choices of $(a, b)$ and $(b, a)$ together; they cannot be chosen independently.',
  },
];

export const Module06DetailedRead: React.FC<Module06DetailedReadProps> = ({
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
              Module 06 • Binary Relations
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
              Relations: Representation, Domain, Range &amp; Properties
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From sub-collections of Cartesian products <span className="font-mono text-cyan-300">R ⊆ A × B</span> and total relation counts <InlineMath math="2^{mn}" /> to reflexive, symmetric, transitive, and antisymmetric diagnostics.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Domain vs Range vs Codomain
            </span>
            <span className="flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-cyan-400" />
              Total Relations = 2^(mn)
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Reflexive • Symmetric • Transitive
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 & 02 — DEFINITIONS & ANATOMY                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 &amp; 02 • Defining Relations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Is a Relation? Domain, Codomain, and Range
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            A <strong>relation</strong> <InlineMath math="R" /> from a set <InlineMath math="A" /> to a set <InlineMath math="B" /> is formally defined as any subset of the Cartesian product <InlineMath math="A \times B" />:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-sm sm:text-base font-bold">
            <BlockMath math="R \subseteq A \times B" />
          </div>

          <p>
            If <InlineMath math="(a, b) \in R" />, we say that "<InlineMath math="a" /> is related to <InlineMath math="b" /> under <InlineMath math="R" />", frequently written as <InlineMath math="a R b" />.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1.5">
              <span className="text-cyan-400 font-bold block uppercase font-sans">Domain of R</span>
              <p className="text-white/80">The set of all first components appearing in the ordered pairs of R:</p>
              <div className="text-cyan-300">{"{x ∈ A | (x, y) ∈ R}"}</div>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1.5">
              <span className="text-amber-400 font-bold block uppercase font-sans">Codomain of R</span>
              <p className="text-white/80">The entire designated target set B into which the relation maps:</p>
              <div className="text-amber-300">Codomain = B</div>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1.5">
              <span className="text-emerald-400 font-bold block uppercase font-sans">Range of R</span>
              <p className="text-white/80">The set of all second components appearing in the ordered pairs of R:</p>
              <div className="text-emerald-300">{"{y ∈ B | (x, y) ∈ R} ⊆ B"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 & 04 — TOTAL NUMBER OF RELATIONS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 &amp; 04 • Counting Relations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Total Number of Possible Relations: 2^(mn)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            If finite set <InlineMath math="|A| = m" /> and finite set <InlineMath math="|B| = n" />, then the Cartesian product has <InlineMath math="|A \times B| = mn" /> elements.
          </p>
          <p>
            Since any relation <InlineMath math="R" /> is simply a subset of <InlineMath math="A \times B" />, the total number of distinct relations from <InlineMath math="A" /> to <InlineMath math="B" /> equals the cardinality of the power set <InlineMath math="\mathcal{P}(A \times B)" />:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Fundamental Counting Formula
            </span>
            <div className="text-lg sm:text-xl font-mono text-cyan-200 font-bold">
              <BlockMath math="\text{Number of relations from } A \text{ to } B = 2^{|A \times B|} = 2^{mn}" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05-08 — CLASSIFICATION OF BINARY RELATIONS                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05–08 • Properties of Relations on a Set
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Reflexivity, Symmetry, Transitivity, and Antisymmetry
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            For a binary relation <InlineMath math="R" /> defined on a set <InlineMath math="A" /> (meaning <InlineMath math="R \subseteq A \times A" />), we classify properties as follows:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-1.5">
              <span className="text-cyan-400 font-bold block uppercase font-sans text-sm">1. Reflexive</span>
              <div className="text-white py-1">∀ a ∈ A, (a, a) ∈ R</div>
              <p className="text-white/60 font-sans">
                Every element must be related to itself. On a digraph, every node possesses a self-loop.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-1.5">
              <span className="text-amber-400 font-bold block uppercase font-sans text-sm">2. Symmetric</span>
              <div className="text-white py-1">(a, b) ∈ R ⟹ (b, a) ∈ R</div>
              <p className="text-white/60 font-sans">
                Whenever an arrow goes from a to b, an opposite return arrow must exist from b to a.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-violet-500/30 space-y-1.5">
              <span className="text-violet-400 font-bold block uppercase font-sans text-sm">3. Transitive</span>
              <div className="text-white py-1">(a, b) ∈ R ∧ (b, c) ∈ R ⟹ (a, c) ∈ R</div>
              <p className="text-white/60 font-sans">
                If you can travel from a to b and from b to c, a direct "shortcut" edge from a to c must exist.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/30 space-y-1.5">
              <span className="text-emerald-400 font-bold block uppercase font-sans text-sm">4. Antisymmetric</span>
              <div className="text-white py-1">(a, b) ∈ R ∧ (b, a) ∈ R ⟹ a = b</div>
              <p className="text-white/60 font-sans">
                Two distinct elements can never point to each other in both directions. E.g., ≤ on numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <RelationPropertyAnalyzer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 10 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-10" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 10 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_06_EXAMPLES}
          title="Mastering Relation Proofs & Combinatorics"
          subtitle="Study these 3 rigorous instructional solutions covering domain/range extraction, algebraic counterexamples on ℝ, and combinatorial subset counting for relations."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 11 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod6-sec-11" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 11 • Common Traps &amp; Module Synthesis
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
              <strong>Trap 1:</strong> Thinking "antisymmetric" means "not symmetric". A relation can be BOTH symmetric and antisymmetric (e.g. the identity relation <InlineMath math="\Delta = \{(1,1), (2,2)\}" />)!
            </li>
            <li>
              <strong>Trap 2:</strong> Checking transitivity for only one pair. Transitivity must be verified for EVERY pair of pairs <InlineMath math="(a, b)" /> and <InlineMath math="(b, c)" />.
            </li>
            <li>
              <strong>Trap 3:</strong> If no pair <InlineMath math="(b, c)" /> exists to match <InlineMath math="(a, b)" />, transitivity is VACUOUSLY TRUE, not false!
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
                {isCompleted ? 'Module 06 Completed' : "You've finished Module 06."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 07: Equivalence Relations and Classes.'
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
              <span>Previous: Module 05</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 07 • Equivalence Relations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
