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
  Grid
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { CartesianProductVisualizer } from './CartesianProductVisualizer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module05DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_05_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm5-ex-1',
    number: 1,
    title: 'Solving for Unknowns from Ordered Pair Equality',
    category: 'Ordered Pairs',
    difficulty: 'Easy',
    isCore: true,
    problem: 'If $\\left(\\frac{x}{3} + 1, \\, y - \\frac{2}{3}\\right) = \\left(\\frac{5}{3}, \\, \\frac{1}{3}\\right)$, find the values of $x$ and $y$.',
    givenData: ['Equality of ordered pairs: $(x/3 + 1, y - 2/3) = (5/3, 1/3)$'],
    requiredResult: 'Values of $x$ and $y$.',
    formulaUsed: '(a, b) = (c, d) \\iff a = c \\text{ and } b = d',
    stepByStep: [
      {
        step: 'Equate the first coordinates',
        explanation: 'The first component of the left pair must equal the first component of the right pair:',
        math: '\\frac{x}{3} + 1 = \\frac{5}{3} \\implies \\frac{x}{3} = \\frac{5}{3} - 1 = \\frac{2}{3} \\implies x = 2',
      },
      {
        step: 'Equate the second coordinates',
        explanation: 'Similarly, equate the second components:',
        math: 'y - \\frac{2}{3} = \\frac{1}{3} \\implies y = \\frac{1}{3} + \\frac{2}{3} = \\frac{3}{3} = 1',
      },
    ],
    finalAnswer: '$x = 2$ and $y = 1$.',
    verificationReasoning: 'Substituting back: $(2/3 + 1, 1 - 2/3) = (5/3, 1/3)$, which verifies the given equality identically.',
    commonTrapCallout: 'Remember that an ordered pair is NOT a set. For sets, $\{a, b\} = \{c, d\}$ allows $a=d$ and $b=c$. But for ordered pairs $(a, b) = (c, d)$, position is strictly invariant: first matches first, second matches second.',
  },
  {
    id: 'm5-ex-2',
    number: 2,
    title: 'Reconstructing Sets from Partial Cartesian Product Pairs',
    category: 'Cartesian Products',
    difficulty: 'Medium',
    isCore: true,
    problem: 'The Cartesian product $A \\times A$ has $9$ elements among which are found $(-1, 0)$ and $(0, 1)$. Find the set $A$ and the remaining elements of $A \\times A$.',
    givenData: ['$|A \\times A| = 9$', 'Pairs $(-1, 0) \\in A \\times A$ and $(0, 1) \\in A \\times A$'],
    requiredResult: 'Reconstruct set $A$ and list all 9 elements of $A \\times A$.',
    formulaUsed: '|A \\times A| = |A|^2',
    stepByStep: [
      {
        step: 'Find the cardinality of set A',
        explanation: 'Since $|A \\times A| = |A| \\cdot |A| = |A|^2 = 9$, we have $|A| = 3$.',
        math: '|A| = 3',
      },
      {
        step: 'Identify elements of A from the given pairs',
        explanation: 'By definition of $A \\times A$, every first coordinate and every second coordinate must belong to $A$. From $(-1, 0) \\in A \\times A \\implies -1 \\in A, 0 \\in A$. From $(0, 1) \\in A \\times A \\implies 0 \\in A, 1 \\in A$. Since $|A| = 3$, these are all the elements of $A$:',
        math: 'A = \\{-1, 0, 1\\}',
      },
      {
        step: 'Formulate all 9 elements of A × A',
        explanation: 'Taking the full Cartesian product $A \\times A$:',
        math: 'A \\times A = \\{(-1,-1), (-1,0), (-1,1), (0,-1), (0,0), (0,1), (1,-1), (1,0), (1,1)\\}',
      },
    ],
    finalAnswer: '$A = \\{-1, 0, 1\\}$. The remaining 7 elements are $(-1, -1), (-1, 1), (0, -1), (0, 0), (1, -1), (1, 0), (1, 1)$.',
    verificationReasoning: 'Card check: $3 \\times 3 = 9$ elements. All generated coordinates belong strictly to $\\{-1, 0, 1\\}$.',
    commonTrapCallout: 'Do not forget pairs with identical coordinates like $(-1, -1)$ and $(0, 0)$. In Cartesian products, repeated coordinates are valid and distinct ordered pairs.',
  },
  {
    id: 'm5-ex-3',
    number: 3,
    title: 'Distributive Property of Cartesian Product over Intersection',
    category: 'Product Identities',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Let $A = \\{1, 2\\}$, $B = \\{1, 2, 3, 4\\}$, $C = \\{5, 6\\}$, and $D = \\{5, 6, 7, 8\\}$. Verify that $A \\times C \\subset B \\times D$.',
    givenData: ['$A = \\{1, 2\\} \\subset B = \\{1, 2, 3, 4\\}$', '$C = \\{5, 6\\} \\subset D = \\{5, 6, 7, 8\\}$'],
    requiredResult: 'Proof of subset inclusion for Cartesian products.',
    formulaUsed: 'A \\subseteq B \\text{ and } C \\subseteq D \\implies A \\times C \\subseteq B \\times D',
    stepByStep: [
      {
        step: 'State the general Cartesian subset theorem',
        explanation: 'Let $(x, y) \\in A \\times C$. By definition of Cartesian product, $x \\in A$ and $y \\in C$.',
      },
      {
        step: 'Use given subset relations',
        explanation: 'Since $A \\subset B$, $x \\in A \\implies x \\in B$. Since $C \\subset D$, $y \\in C \\implies y \\in D$.',
      },
      {
        step: 'Conclude membership in B × D',
        explanation: 'Since $x \\in B$ and $y \\in D$, the ordered pair $(x, y) \\in B \\times D$. Because this holds for all $(x, y) \\in A \\times C$, we have $A \\times C \\subseteq B \\times D$. Since $|A \\times C| = 2 \\times 2 = 4$ and $|B \\times D| = 4 \\times 4 = 16$, it is a strict proper subset ($4 < 16$).',
        math: 'A \\times C \\subset B \\times D',
      },
    ],
    finalAnswer: '$A \\times C = \\{(1,5), (1,6), (2,5), (2,6)\\}$ is strictly contained within the 16 pairs of $B \\times D$.',
    verificationReasoning: 'In general, $A_1 \\subseteq B_1 \\land A_2 \\subseteq B_2 \\implies A_1 \\times A_2 \\subseteq B_1 \\times B_2$.',
    commonTrapCallout: 'Remember that Cartesian products preserve subset order coordinate-wise.',
  },
];

export const Module05DetailedRead: React.FC<Module05DetailedReadProps> = ({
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
              Module 05 • Combinatorial Products
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 18 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Ordered Pairs &amp; Cartesian Products
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From coordinates <span className="font-mono text-cyan-300">(a, b)</span> and pair equality to the Cartesian product <span className="font-mono text-cyan-300">A \times B</span>, geometric grids, and the algebraic bridge to Relations and Functions.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Pair Equality: (a,b)=(c,d)
            </span>
            <span className="flex items-center gap-1.5">
              <Grid className="w-4 h-4 text-cyan-400" />
              A × B ≠ B × A (Non-Commutative)
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Cardinality |A × B| = |A||B|
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — ORDERED PAIRS                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Definition &amp; Equality
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Is an Ordered Pair?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In an ordinary set <InlineMath math="\{a, b\}" />, order does not matter: <InlineMath math="\{a, b\} = \{b, a\}" />. However, when specifying points on a graph (such as <InlineMath math="x = 2, y = 3" />), position is critical: <InlineMath math="(2, 3) \ne (3, 2)" />!
          </p>

          <p>
            An <strong>ordered pair</strong> <InlineMath math="(a, b)" /> consists of two elements listed in a specific sequence: <InlineMath math="a" /> is the first coordinate, and <InlineMath math="b" /> is the second coordinate.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2 shadow-xl">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Fundamental Axiom • Equality of Ordered Pairs
            </span>
            <div className="text-lg sm:text-xl font-mono text-cyan-200 font-bold">
              <BlockMath math="(a, b) = (c, d) \iff (a = c \text{ and } b = d)" />
            </div>
            <p className="text-xs text-white/70">
              Two ordered pairs are equal if and only if their respective first components are equal and their second components are equal.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 & 03 — CARTESIAN PRODUCT                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 &amp; 03 • The Cartesian Product
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          A × B and Non-Commutativity
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Given two non-empty sets <InlineMath math="A" /> and <InlineMath math="B" />, the <strong>Cartesian product</strong> <InlineMath math="A \times B" /> (named after René Descartes) is the set of all ordered pairs whose first element belongs to <InlineMath math="A" /> and second element belongs to <InlineMath math="B" />:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-sm sm:text-base font-bold">
            <BlockMath math="A \times B = \{(a, b) \mid a \in A, \, b \in B\}" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold text-sm font-heading block">
                Non-Commutative: A × B ≠ B × A
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                If <InlineMath math="A = \{1\}" /> and <InlineMath math="B = \{2\}" />, then <InlineMath math="A \times B = \{(1, 2)\}" />, but <InlineMath math="B \times A = \{(2, 1)\}" />. Since <InlineMath math="(1, 2) \ne (2, 1)" />, <InlineMath math="A \times B \ne B \times A" /> unless <InlineMath math="A = B" /> or one set is empty.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold text-sm font-heading block">
                Cardinality Law: |A × B| = |A| · |B|
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                By the fundamental counting principle, if <InlineMath math="|A| = m" /> and <InlineMath math="|B| = n" />, each of the <InlineMath math="m" /> elements in <InlineMath math="A" /> pairs with each of the <InlineMath math="n" /> elements in <InlineMath math="B" />:
              </p>
              <div className="text-center font-mono text-cyan-300 text-xs py-1">
                |A \times B| = |B \times A| = mn
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 & 06 — TRIPLES & R²                                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 &amp; 06 • Ordered Triples &amp; Coordinate Spaces
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cartesian Products of Multiple Sets: R² and R³
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The Cartesian product extends naturally to three or more sets:
          </p>
          <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 text-center font-mono text-cyan-200 text-xs sm:text-sm">
            <BlockMath math="A \times B \times C = \{(a, b, c) \mid a \in A, \, b \in B, \, c \in C\}" />
          </div>
          <p>
            When applied to the real number line <InlineMath math="\mathbb{R}" />:
          </p>
          <ul className="space-y-1 list-disc pl-5 text-[13.5px] font-mono text-white/80">
            <li><InlineMath math="\mathbb{R} \times \mathbb{R} = \mathbb{R}^2" /> represents the continuous 2D Cartesian plane (points (x, y)).</li>
            <li><InlineMath math="\mathbb{R} \times \mathbb{R} \times \mathbb{R} = \mathbb{R}^3" /> represents 3D Euclidean space (points (x, y, z)).</li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <CartesianProductVisualizer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_05_EXAMPLES}
          title="Mastering Cartesian Products & Ordered Pairs"
          subtitle="Study these 3 rigorous instructional solutions covering algebraic coordinate equalities, set reconstruction from pairs, and Cartesian subset inclusions."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod5-sec-09" className="space-y-6 scroll-mt-24">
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
              <strong>Trap 1:</strong> Equating <InlineMath math="A \times B" /> with <InlineMath math="B \times A" />. Although their cardinalities are equal (<InlineMath math="|A \times B| = |B \times A|" />), the sets themselves are distinct!
            </li>
            <li>
              <strong>Trap 2:</strong> Confusing ordered pairs <InlineMath math="(a, b)" /> with two-element sets <InlineMath math="\{a, b\}" />.
            </li>
            <li>
              <strong>Trap 3:</strong> If either <InlineMath math="A = \varnothing" /> or <InlineMath math="B = \varnothing" />, then <InlineMath math="A \times B = \varnothing" /> (cardinality 0).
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
                {isCompleted ? 'Module 05 Completed' : "You've finished Module 05."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 06: Relations and Their Types.'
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
              <span>Previous: Module 04</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 06 • Relations &amp; Types</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
