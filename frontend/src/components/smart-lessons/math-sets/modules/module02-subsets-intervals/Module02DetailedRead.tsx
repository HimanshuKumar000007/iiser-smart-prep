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
  Sliders
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { SubsetIntervalExplorer } from './SubsetIntervalExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module02DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_02_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm2-ex-1',
    number: 1,
    title: 'Counting Subsets and Identifying Proper Subsets',
    category: 'Power Sets',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Let $A = \\{1, 2, 3, 4\\}$. (i) Find the total number of subsets of $A$. (ii) Find the number of proper subsets. (iii) Find the number of non-empty proper subsets. (iv) List all subsets containing the element 1 but not 4.',
    givenData: ['Set $A = \\{1, 2, 3, 4\\}$ with cardinality $n = 4$.'],
    requiredResult: 'Compute subset counts and list specified constrained subsets.',
    formulaUsed: '|\\mathcal{P}(A)| = 2^n, \\quad \\text{Proper Subsets} = 2^n - 1',
    stepByStep: [
      {
        step: 'Calculate total number of subsets',
        explanation: 'Each of the 4 elements has two choices: either belong to the subset or not. Thus by the fundamental multiplication principle:',
        math: '|\\mathcal{P}(A)| = 2^4 = 16',
      },
      {
        step: 'Calculate proper subsets and non-empty proper subsets',
        explanation: 'A proper subset must not equal $A$ itself. Hence, subtract $1$ (for $A$): Proper subsets = $16 - 1 = 15$. Non-empty proper subsets also exclude $\\varnothing$: Non-empty proper subsets = $16 - 2 = 14$.',
      },
      {
        step: 'Determine subsets containing 1 and excluding 4',
        explanation: 'The element 1 is fixed (1 choice: in), 4 is fixed (1 choice: out). The remaining elements $\{2, 3\}$ have $2^2 = 4$ subset possibilities: $\\varnothing, \\{2\\}, \\{3\\}, \\{2, 3\\}$. Appending the mandatory element 1 yields:',
        math: '\\{1\\}, \\, \\{1, 2\\}, \\, \\{1, 3\\}, \\, \\{1, 2, 3\\}',
      },
    ],
    finalAnswer: '(i) 16 subsets, (ii) 15 proper subsets, (iii) 14 non-empty proper subsets, (iv) \\{1\\}, \\{1, 2\\}, \\{1, 3\\}, \\{1, 2, 3\\}.',
    verificationReasoning: 'Number of subsets with $k$ fixed inclusions and $m$ fixed exclusions from $n$ elements is always $2^{n - k - m} = 2^{4 - 1 - 1} = 2^2 = 4$.',
    commonTrapCallout: 'Remember that the empty set $\\varnothing$ is a proper subset of any non-empty set! It is only excluded when the problem specifies "non-empty proper subsets".',
  },
  {
    id: 'm2-ex-2',
    number: 2,
    title: 'Converting Combined Inequalities into Real Interval Notation',
    category: 'Real Intervals',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Express the solution set of the simultaneous inequality system $-3 < 2x + 1 \\le 7$ in interval notation on $\\mathbb{R}$, and state whether the interval is open, closed, or half-open.',
    givenData: ['Compound inequality: $-3 < 2x + 1 \\le 7$, $x \\in \\mathbb{R}$.'],
    requiredResult: 'Exact real interval representation and boundary classification.',
    stepByStep: [
      {
        step: 'Subtract 1 from all parts of the inequality',
        explanation: 'Applying algebraic order-preserving operations to compound inequalities:',
        math: '-3 - 1 < 2x \\le 7 - 1 \\implies -4 < 2x \\le 6',
      },
      {
        step: 'Divide throughout by positive 2',
        explanation: 'Since $2 > 0$, the inequality directions remain unchanged:',
        math: '\\frac{-4}{2} < x \\le \\frac{6}{2} \\implies -2 < x \\le 3',
      },
      {
        step: 'Translate into interval notation',
        explanation: 'Since $-2$ is strictly less than $x$ (strict inequality $<$), it has an open parenthesis $($ at $-2$. Since $x \\le 3$ (non-strict inequality $\\le$), $3$ is included with a closed bracket $]$.',
        math: 'x \\in (-2, 3]',
      },
    ],
    finalAnswer: '$x \\in (-2, 3]$, which is a left-open, right-closed (half-open) interval.',
    verificationReasoning: 'Testing boundary points: at $x = -2$, $2(-2)+1 = -3$, which violates $-3 < -3$ (correctly excluded). At $x = 3$, $2(3)+1 = 7 \\le 7$ (correctly included).',
    commonTrapCallout: 'Never use square brackets for strict inequalities ($<$ or $>$) or for $\\pm \\infty$. Infinity is a limiting concept, not an attainable real number endpoint.',
  },
  {
    id: 'm2-ex-3',
    number: 3,
    title: 'The Empty Set: Membership vs. Inclusion and Power Set',
    category: 'Empty Set Nuances',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Let $A = \\varnothing$ (the empty set). (i) What is $n(A)$? (ii) Find $\\mathcal{P}(A)$ and its cardinality. (iii) Find $\\mathcal{P}(\\mathcal{P}(A))$ and its cardinality.',
    givenData: ['$A = \\varnothing$'],
    requiredResult: 'Cardinality and explicit roster elements of nested power sets.',
    formulaUsed: '|\\mathcal{P}(S)| = 2^{|S|}',
    stepByStep: [
      {
        step: 'Determine the cardinality of the empty set A',
        explanation: 'The empty set has zero elements. Hence $n(A) = |\\varnothing| = 0$.',
        math: 'n(A) = 0',
      },
      {
        step: 'Determine the power set of A',
        explanation: 'By the power set formula, $|\\mathcal{P}(A)| = 2^0 = 1$. The only subset of $\\varnothing$ is $\\varnothing$ itself. Therefore:',
        math: '\\mathcal{P}(A) = \\{\\varnothing\\} \\implies |\\mathcal{P}(A)| = 1',
      },
      {
        step: 'Determine the power set of P(A)',
        explanation: 'Now let $B = \\mathcal{P}(A) = \\{\\varnothing\\}$. Since $|B| = 1$, $|\\mathcal{P}(B)| = 2^1 = 2$. Its subsets are the empty set $\\varnothing$ and the full set $B = \\{\\varnothing\\}$.',
        math: '\\mathcal{P}(\\mathcal{P}(A)) = \\{\\varnothing, \\, \\{\\varnothing\\}\\} \\implies |\\mathcal{P}(\\mathcal{P}(A))| = 2',
      },
    ],
    finalAnswer: '(i) $n(A) = 0$, (ii) $\\mathcal{P}(A) = \\{\\varnothing\\}$ with cardinality $1$, (iii) $\\mathcal{P}(\\mathcal{P}(A)) = \\{\\varnothing, \\{\\varnothing\\}\\}$ with cardinality $2$.',
    verificationReasoning: 'Iterating the power set formula: $0 \\to 2^0 = 1 \\to 2^1 = 2 \\to 2^2 = 4$.',
    commonTrapCallout: 'Notice that $\\varnothing \\ne \\{\\varnothing\\}$! $\\varnothing$ is an empty box with 0 items; $\\{\\varnothing\\}$ is a box containing an empty box, so it has 1 element.',
  },
];

export const Module02DetailedRead: React.FC<Module02DetailedReadProps> = ({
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
              Module 02 • Set Hierarchy &amp; Continuum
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
              Subsets, Power Sets, Special Sets &amp; Real Intervals
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From inclusion relations <span className="font-mono text-cyan-300">A ⊆ B</span> and the empty set <span className="font-mono text-cyan-300">∅</span> to the combinatorial derivation of <InlineMath math="|\mathcal{P}(A)| = 2^n" /> and continuous topological intervals on the real number line.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Subsets &amp; Equality Proof
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Power Set Cardinality 2ⁿ
            </span>
            <span className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Open vs Closed Intervals [a, b]
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — SUBSETS AND INCLUSION                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Set Inclusion &amp; Subsets
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Subset Relation: A ⊆ B
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Let <InlineMath math="A" /> and <InlineMath math="B" /> be two sets. We say that <InlineMath math="A" /> is a <strong>subset</strong> of <InlineMath math="B" /> if every single element of <InlineMath math="A" /> is also an element of <InlineMath math="B" />.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2 shadow-xl">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold block">
              Formal Logical Definition
            </span>
            <div className="text-lg sm:text-xl font-mono text-cyan-200 font-bold">
              <BlockMath math="A \subseteq B \iff (\forall x, \, x \in A \implies x \in B)" />
            </div>
            <p className="text-xs text-white/70">
              Read: "<InlineMath math="A" /> is a subset of <InlineMath math="B" /> if and only if for all <InlineMath math="x" />, <InlineMath math="x \in A" /> implies <InlineMath math="x \in B" />."
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-cyan-400 font-bold text-[14px] font-heading block">
                Proper Subset: <InlineMath math="A \subset B" />
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                If <InlineMath math="A \subseteq B" /> and <InlineMath math="A \ne B" /> (meaning <InlineMath math="B" /> contains at least one element that is not in <InlineMath math="A" />), then <InlineMath math="A" /> is called a <strong>proper subset</strong> of <InlineMath math="B" />, and <InlineMath math="B" /> is called a <strong>superset</strong> of <InlineMath math="A" /> (<InlineMath math="B \supset A" />).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-amber-400 font-bold text-[14px] font-heading block">
                Set Equality Proof Method
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                In higher mathematics, two sets <InlineMath math="A" /> and <InlineMath math="B" /> are mathematically identical if and only if they are mutual subsets:
              </p>
              <div className="text-center font-mono text-amber-300 text-xs py-1">
                <InlineMath math="A = B \iff (A \subseteq B \text{ and } B \subseteq A)" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 & 03 — EMPTY AND UNIVERSAL SET                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 &amp; 03 • The Null Set &amp; Universal Set
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Empty Set (∅) and Contextual Universe (U)
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#080D1D] border border-rose-500/30 space-y-2">
              <span className="text-rose-400 font-bold text-sm font-heading block">
                The Empty Set: <InlineMath math="\varnothing" /> or <InlineMath math="\{\}" />
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                A set containing no elements at all. By vacuous truth:
              </p>
              <div className="p-2.5 rounded-lg bg-[#050814] font-mono text-xs text-rose-300 space-y-1">
                <div>• \varnothing \subseteq A for every set A</div>
                <div>• n(\varnothing) = 0</div>
                <div>• \varnothing \ne {"{\\varnothing}"} (0 elements vs 1 element!)</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#080D1D] border border-violet-500/30 space-y-2">
              <span className="text-violet-400 font-bold text-sm font-heading block">
                The Universal Set: <InlineMath math="U" />
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                A master set that contains all objects under discussion for a specific mathematical problem.
              </p>
              <div className="p-2.5 rounded-lg bg-[#050814] font-mono text-xs text-violet-300 space-y-1">
                <div>• In arithmetic: U = ℤ or ℕ</div>
                <div>• In calculus: U = ℝ (the real continuum)</div>
                <div>• Every set A under discussion satisfies A \subseteq U</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 & 05 — POWER SET                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 &amp; 05 • Combinatorial Power Set
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Power Set P(A) and Its 2ⁿ Cardinality
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The <strong>power set</strong> of a set <InlineMath math="A" />, denoted <InlineMath math="\mathcal{P}(A)" />, is the collection of <em>all subsets</em> of <InlineMath math="A" />:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-base sm:text-lg font-bold">
            <BlockMath math="\mathcal{P}(A) = \{S \mid S \subseteq A\}" />
          </div>

          {/* Derivation Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#090E22] border border-white/10 space-y-3">
            <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Combinatorial Derivation: Why Exactly 2ⁿ Subsets?
            </span>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              Suppose finite set <InlineMath math="A = \{a_1, a_2, \dots, a_n\}" /> has <InlineMath math="n" /> distinct elements. To construct any subset <InlineMath math="S" /> of <InlineMath math="A" />, we inspect each element <InlineMath math="a_i" /> and make a binary choice:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-[#050814] border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold">Choice 1: Include aᵢ in S</span>
                <p className="text-white/60">Binary digit = 1</p>
              </div>
              <div className="p-3 rounded-lg bg-[#050814] border border-white/5 space-y-1">
                <span className="text-amber-400 font-bold">Choice 2: Exclude aᵢ from S</span>
                <p className="text-white/60">Binary digit = 0</p>
              </div>
            </div>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              Since each of the <InlineMath math="n" /> elements has 2 mutually exclusive independent choices:
            </p>
            <div className="py-1 text-center font-mono text-cyan-300 text-sm sm:text-base">
              <BlockMath math="\text{Total subsets} = \underbrace{2 \times 2 \times \cdots \times 2}_{n \text{ times}} = 2^n" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — REAL INTERVALS                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • Intervals on the Real Continuum ℝ
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Continuous Subsets of the Real Line
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Because the set of real numbers <InlineMath math="\mathbb{R}" /> is dense and continuous, we cannot list all real numbers between 2 and 5 in roster form. Instead, we use <strong>interval notation</strong>:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <span className="text-amber-400 font-bold font-mono">Closed: [a, b]</span>
              <p className="text-white/70">{"{x ∈ ℝ | a ≤ x ≤ b}"}</p>
              <span className="text-[11px] text-emerald-400 block font-mono">Both endpoints included (solid dots)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <span className="text-cyan-400 font-bold font-mono">Open: (a, b)</span>
              <p className="text-white/70">{"{x ∈ ℝ | a < x < b}"}</p>
              <span className="text-[11px] text-rose-400 block font-mono">Both endpoints excluded (hollow rings)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <span className="text-violet-400 font-bold font-mono">Half-Open: [a, b)</span>
              <p className="text-white/70">{"{x ∈ ℝ | a ≤ x < b}"}</p>
              <span className="text-[11px] text-white/50 block font-mono">a included, b excluded</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <span className="text-emerald-400 font-bold font-mono">Unbounded: [a, ∞)</span>
              <p className="text-white/70">{"{x ∈ ℝ | x ≥ a}"}</p>
              <span className="text-[11px] text-white/50 block font-mono">Always round parenthesis for ±∞</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <SubsetIntervalExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_02_EXAMPLES}
          title="Mastering Subsets, Power Sets & Intervals"
          subtitle="Study these 3 rigorous instructional solutions covering power set calculations, real interval transformations, and empty set subtleties."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod2-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Common Traps &amp; Module Synthesis
          </h2>
        </div>

        {/* Conceptual Traps */}
        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border-l-4 border-l-amber-500 border border-amber-500/25 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
              Exam Traps to Avoid
            </span>
          </div>
          <ul className="space-y-2 text-[13px] text-white/90 leading-relaxed list-disc pl-5">
            <li>
              <strong>Trap 1:</strong> Writing <InlineMath math="[a, \infty]" /> with a square bracket at infinity. Infinity is not a number that can be reached or contained; it MUST always have a round parenthesis <InlineMath math="[a, \infty)" />.
            </li>
            <li>
              <strong>Trap 2:</strong> Believing <InlineMath math="\varnothing = \{\varnothing\}" />. As established, <InlineMath math="n(\varnothing) = 0" /> while <InlineMath math="n(\{\varnothing\}) = 1" />.
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing proper subsets with subsets. Total subsets = <InlineMath math="2^n" />, but proper subsets = <InlineMath math="2^n - 1" /> (excluding the full set itself).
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
                {isCompleted ? 'Module 02 Completed' : "You've finished Module 02."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 03: Operations on Sets.'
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
              <span>Previous: Module 01</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 03 • Operations on Sets</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
