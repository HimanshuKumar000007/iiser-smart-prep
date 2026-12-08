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
  Hash
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { SetRepresentationExplorer } from './SetRepresentationExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module01DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_01_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm1-ex-1',
    number: 1,
    title: 'Converting Roster Form to Set-Builder Form',
    category: 'Set Formulation',
    difficulty: 'Easy',
    isCore: true,
    problem: 'Write the set $A = \\{2, 4, 8, 16, 32, 64\\}$ in set-builder form.',
    givenData: ['Set in roster form: $A = \\{2, 4, 8, 16, 32, 64\\}$'],
    requiredResult: 'Accurate predicate specification in set-builder notation.',
    formulaUsed: 'a_n = 2^n, \\quad 1 \\le n \\le 6, \\quad n \\in \\mathbb{N}',
    stepByStep: [
      {
        step: 'Identify the mathematical pattern of elements',
        explanation: 'Inspect the terms: $2 = 2^1$, $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$, $64 = 2^6$. Each element is a positive integer power of $2$.',
      },
      {
        step: 'Define the variable and its domain restrictions',
        explanation: 'Let the elements be represented as $x = 2^n$. The exponent $n$ starts at $1$ and terminates at $6$, and $n$ belongs to the set of natural numbers $\\mathbb{N}$.',
        math: 'x = 2^n \\quad \\text{where } n \\in \\mathbb{N} \\text{ and } 1 \\le n \\le 6',
      },
      {
        step: 'Construct the set-builder statement',
        explanation: 'Enclose the variable definition followed by a vertical bar $\\mid$ or colon $:$ stating the domain and boundary conditions.',
        math: 'A = \\{x \\mid x = 2^n, \\, n \\in \\mathbb{N}, \\, 1 \\le n \\le 6\\}',
      },
    ],
    finalAnswer: '$A = \\{x \\mid x = 2^n, \\, n \\in \\mathbb{N}, \\, 1 \\le n \\le 6\\}$ (or equivalently $\\{2^n \\mid n \\in \\mathbb{N}, \\, 1 \\le n \\le 6\\}$).',
    verificationReasoning: 'Evaluating $n = 1, 2, 3, 4, 5, 6$ reproduces precisely the 6 elements of the original roster form with no omissions or extraneous terms.',
    commonTrapCallout: 'Do not write $\\{x \\mid x \\text{ is an even number} \\le 64\\}$, because that incorrectly includes 6, 10, 12, 14, etc., which are not powers of 2.',
  },
  {
    id: 'm1-ex-2',
    number: 2,
    title: 'Element Membership vs. Subset Inclusion',
    category: 'Set Notation',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Let $S = \\{1, 2, \\{3, 4\\}, 5\\}$. Determine the truth value of the following four statements: (i) $\\{3, 4\\} \\in S$, (ii) $\\{3, 4\\} \\subseteq S$, (iii) $\\{\\{3, 4\\}\\} \\subseteq S$, (iv) $3 \\in S$.',
    givenData: ['Set $S = \\{1, 2, \\{3, 4\\}, 5\\}$ having cardinality $n(S) = 4$.'],
    requiredResult: 'Rigorous truth classification for each proposition.',
    stepByStep: [
      {
        step: 'List the distinct elements of set S',
        explanation: 'The elements belonging to $S$ are four entities: element 1 is $1$, element 2 is $2$, element 3 is the set $\\{3, 4\\}$, and element 4 is $5$.',
        math: 'S = \\{1, \\, 2, \\, \\{3, 4\\}, \\, 5\\} \\implies |S| = 4',
      },
      {
        step: 'Evaluate statement (i): $\\{3, 4\\} \\in S$',
        explanation: 'The object $\\{3, 4\\}$ is explicitly listed as a member element of $S$. Therefore, this statement is TRUE.',
      },
      {
        step: 'Evaluate statement (ii): $\\{3, 4\\} \\subseteq S$',
        explanation: 'For a set $A$ to be a subset of $S$, every element of $A$ must belong to $S$. Here the elements of $\\{3, 4\\}$ are $3$ and $4$. But neither $3 \\in S$ nor $4 \\in S$! Only the package $\\{3, 4\\}$ is in $S$. Therefore, statement (ii) is FALSE.',
      },
      {
        step: 'Evaluate statement (iii): $\\{\\{3, 4\\}\\} \\subseteq S$',
        explanation: 'The set $\\{\\{3, 4\\}\\}$ contains one element, namely $\\{3, 4\\}$. Since $\\{3, 4\\} \\in S$, every element of $\\{\\{3, 4\\}\\}$ belongs to $S$. Hence statement (iii) is TRUE.',
      },
      {
        step: 'Evaluate statement (iv): $3 \\in S$',
        explanation: '$3$ is an element of $\\{3, 4\\}$, but $3$ is not directly listed among the four members of $S$. Hence statement (iv) is FALSE.',
      },
    ],
    finalAnswer: '(i) True, (ii) False, (iii) True, (iv) False.',
    verificationReasoning: '$A \\subseteq B$ requires $\\forall x \\in A, x \\in B$. For $\\{3, 4\\}$, $3 \\notin S \\implies \\{3, 4\\} \\not\\subseteq S$. Wrapping in braces gives $\\{\\{3, 4\\}\\}$, whose single element is $\\{3, 4\\} \\in S$.',
    commonTrapCallout: 'Confusing $\\in$ (element of) and $\\subseteq$ (subset of) when sets contain other sets as elements is one of the most frequent traps in IISER IAT.',
  },
  {
    id: 'm1-ex-3',
    number: 3,
    title: 'Cardinality of Formatted Sets and Duplicate Elements',
    category: 'Cardinality',
    difficulty: 'Medium',
    isCore: false,
    problem: 'Find the cardinality of the set $B = \\{x \\in \\mathbb{Z} \\mid x^2 < 20 \\text{ and } x \\text{ is odd}\\}$. If $C$ is written by repeating each element of $B$ twice in roster form, does $n(C) = 2 \\cdot n(B)$?',
    givenData: ['Defining condition: $x \\in \\mathbb{Z}$, $x^2 < 20$, $x$ is odd.'],
    requiredResult: 'Compute $n(B)$ and determine the equality $n(C) = 2 \\cdot n(B)$.',
    stepByStep: [
      {
        step: 'Solve the inequality for integers',
        explanation: 'We require $x^2 < 20$ for integers $x \\in \\mathbb{Z}$. Since $\\sqrt{20} \\approx 4.47$, the allowable integers are $\\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$.',
        math: 'x \\in \\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}',
      },
      {
        step: 'Filter by the odd condition',
        explanation: 'The odd integers from this list are $-3, -1, 1, 3$. Thus in roster form:',
        math: 'B = \\{-3, -1, 1, 3\\} \\implies n(B) = 4',
      },
      {
        step: 'Evaluate the effect of repeating elements for set C',
        explanation: 'If we write $C = \\{-3, -3, -1, -1, 1, 1, 3, 3\\}$, by the foundational axiom of set distinctness, duplicate listings are redundant and represent the exact same set $C = \\{-3, -1, 1, 3\\} = B$.',
        math: 'n(C) = n(B) = 4 \\ne 2 \\cdot n(B) = 8',
      },
    ],
    finalAnswer: '$n(B) = 4$, and $n(C) = 4$. Therefore, $n(C) \\ne 2 \\cdot n(B)$; duplicate element repetitions have zero effect on set cardinality.',
    verificationReasoning: 'A set is uniquely characterized solely by whether an element is in it or not. Multiplicity is the concept of a multiset, not a standard mathematical set.',
    commonTrapCallout: 'Students counting list length instead of unique distinct elements will incorrectly report $n(C) = 8$.',
  },
];

export const Module01DetailedRead: React.FC<Module01DetailedReadProps> = ({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = false,
}) => {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 01 • Foundational Sets
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Introduction to Sets &amp; Their Representations
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From Georg Cantor's well-defined collections and membership symbols <span className="font-mono text-cyan-300">\in, \notin</span> to Roster form, Set-Builder predicates, and finite/infinite cardinality metrics.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Well-Defined Collections
            </span>
            <span className="flex items-center gap-1.5">
              <Hash className="w-4 h-4 text-cyan-400" />
              Roster &amp; Set-Builder Forms
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Distinctness &amp; Cardinality |A|
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — WHAT IS A SET?                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Conceptual Foundations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Concept of a Well-Defined Collection
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In everyday language, we often group items into "teams," "crowds," or "collections." In mathematics, however, the concept of a <strong>set</strong> has a strict, foundational meaning introduced by mathematician <em>Georg Cantor</em> in the late 19th century:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-2 shadow-xl">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold block">
              Formal Definition • Mathematical Set
            </span>
            <p className="text-base sm:text-lg text-white font-heading font-semibold max-w-2xl mx-auto">
              "A set is a well-defined collection of distinct objects."
            </p>
          </div>

          <p>
            What does <strong>"well-defined"</strong> mean? It means that given any object in the mathematical universe, there is a clear, objective criterion that allows us to determine without ambiguity whether that object belongs to the collection or not.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/30 space-y-2">
              <span className="text-emerald-400 font-bold text-[13.5px] font-heading flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Well-Defined (Valid Sets)
              </span>
              <ul className="space-y-1.5 text-[13px] text-white/80 list-disc pl-5">
                <li>The collection of all vowels in the English alphabet: <span className="font-mono text-cyan-300">{"{a, e, i, o, u}"}</span>.</li>
                <li>The natural numbers strictly less than 10: <span className="font-mono text-cyan-300">{"{1, 2, 3, 4, 5, 6, 7, 8, 9}"}</span>.</li>
                <li>The solutions to the polynomial <span className="font-mono text-cyan-300">x² - 5x + 6 = 0</span>: <span className="font-mono text-cyan-300">{"{2, 3}"}</span>.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-rose-500/30 space-y-2">
              <span className="text-rose-400 font-bold text-[13.5px] font-heading flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" /> Not Well-Defined (Invalid Sets)
              </span>
              <ul className="space-y-1.5 text-[13px] text-white/80 list-disc pl-5">
                <li>"The collection of the five best cricketers in India" (subjective opinion).</li>
                <li>"The collection of difficult questions in Physics" (difficulty is relative).</li>
                <li>"The collection of handsome students in a classroom" (not an objective mathematical rule).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — SET NOTATION AND MEMBERSHIP                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Mathematical Language &amp; Membership
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Elements, Braces, and Membership Operators
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            By universal mathematical convention:
          </p>
          <ul className="space-y-2 list-disc pl-5 text-[14.5px]">
            <li><strong>Sets</strong> are denoted by capital letters: <InlineMath math="A, B, C, X, Y, S" />.</li>
            <li><strong>Elements (objects)</strong> of a set are denoted by small letters or numbers: <InlineMath math="a, b, c, x, 1, 2" />.</li>
            <li>Elements are enclosed inside curly braces <InlineMath math="\{ \dots \}" /> and separated by commas.</li>
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-cyan-400 font-bold text-[14px] font-heading block">
                Belongs To: <InlineMath math="x \in A" />
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                The symbol <InlineMath math="\in" /> (Greek letter epsilon) indicates that the object <InlineMath math="x" /> is an element of set <InlineMath math="A" />. E.g., for <InlineMath math="V = \{a, e, i, o, u\}" />, we write <InlineMath math="e \in V" />.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-rose-400 font-bold text-[14px] font-heading block">
                Does Not Belong To: <InlineMath math="y \notin A" />
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                The symbol <InlineMath math="\notin" /> indicates non-membership. For the vowel set <InlineMath math="V" />, <InlineMath math="b \notin V" /> and <InlineMath math="7 \notin V" />.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2">
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading block">
              Foundational Axioms of Sets: Order Invariance &amp; Distinctness
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 space-y-1">
                <strong className="text-amber-200">1. Order is Irrelevant:</strong>
                <p className="text-white/70">
                  <InlineMath math="\{1, 2, 3\} = \{3, 1, 2\} = \{2, 3, 1\}" />. The physical sequence of listing elements does not alter set identity.
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 space-y-1">
                <strong className="text-amber-200">2. Elements are Distinct:</strong>
                <p className="text-white/70">
                  <InlineMath math="\{1, 1, 2, 2, 3\} = \{1, 2, 3\}" />. Repeating an element inside braces is completely redundant and ignored.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 & 04 — ROSTER VS SET-BUILDER                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 &amp; 04 • Representation Forms
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Roster Form vs. Set-Builder Form
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            There are two primary methods used in higher mathematics and IISER IAT to specify a set:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Roster Card */}
            <div className="p-5 rounded-2xl bg-[#080D1D] border border-white/10 space-y-3">
              <span className="text-amber-400 font-bold text-sm font-heading block">
                1. Roster Form (Tabular Form)
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                All elements of the set are explicitly written out inside curly braces, separated by commas.
              </p>
              <div className="p-3 rounded-lg bg-[#050814] border border-white/5 font-mono text-xs text-amber-300 space-y-1">
                <div>A = {'{1, 3, 5, 7, 9}'} (Odd positive integers &lt; 10)</div>
                <div>B = {'{2, 3, 5, 7, 11, ...}'} (Infinite primes with ellipses)</div>
              </div>
              <p className="text-xs text-white/60">
                <strong>Limitation:</strong> Inconvenient or impossible when sets contain uncountable elements, such as all real numbers between 0 and 1.
              </p>
            </div>

            {/* Set-Builder Card */}
            <div className="p-5 rounded-2xl bg-[#080D1D] border border-white/10 space-y-3">
              <span className="text-cyan-400 font-bold text-sm font-heading block">
                2. Set-Builder Form (Predicate Form)
              </span>
              <p className="text-[13px] text-white/80 leading-relaxed">
                Instead of listing elements, we state a characteristic property <InlineMath math="P(x)" /> that is satisfied by all members of the set and by no other element.
              </p>
              <div className="p-3 rounded-lg bg-[#050814] border border-white/5 font-mono text-xs text-cyan-300 space-y-1">
                <div>A = {'{x ∈ ℕ | x is odd and x < 10}'}</div>
                <div>C = {'{x ∈ ℝ | x² - 4 = 0}'}</div>
              </div>
              <p className="text-xs text-white/60">
                The vertical bar <InlineMath math="\mid" /> or colon <InlineMath math=":" /> is read as <em>"such that"</em>.
              </p>
            </div>
          </div>

          {/* Standard Number Sets Table */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-mono uppercase text-white/60 font-bold block">
              Standard Universal Mathematical Number Sets
            </span>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070A16]">
              <table className="w-full text-left text-xs sm:text-[13px]">
                <thead className="bg-white/5 text-white/70 border-b border-white/10">
                  <tr>
                    <th className="p-3 font-semibold">Symbol</th>
                    <th className="p-3 font-semibold">Set Description</th>
                    <th className="p-3 font-semibold">Roster Representation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80 font-mono">
                  <tr>
                    <td className="p-3 text-cyan-300 font-bold">ℕ</td>
                    <td className="p-3 font-sans">Natural Numbers (Counting Numbers)</td>
                    <td className="p-3">{"{1, 2, 3, 4, ...}"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-cyan-300 font-bold">ℤ</td>
                    <td className="p-3 font-sans">Integers (Negative, zero, and positive)</td>
                    <td className="p-3">{"{..., -2, -1, 0, 1, 2, ...}"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-cyan-300 font-bold">ℚ</td>
                    <td className="p-3 font-sans">Rational Numbers</td>
                    <td className="p-3">{"{p/q | p, q ∈ ℤ, q ≠ 0}"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-cyan-300 font-bold">ℝ</td>
                    <td className="p-3 font-sans">Real Numbers (Rationals + Irrationals)</td>
                    <td className="p-3">Points on the continuous real line</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-cyan-300 font-bold">ℂ</td>
                    <td className="p-3 font-sans">Complex Numbers</td>
                    <td className="p-3">{"{a + ib | a, b ∈ ℝ, i = √(-1)}"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 & 06 — CARDINALITY                                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 &amp; 06 • Set Cardinality
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cardinal Number of a Set: n(A) or |A|
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            For any finite set <InlineMath math="A" />, the total count of distinct elements present in <InlineMath math="A" /> is defined as the <strong>cardinal number</strong> or <strong>cardinality</strong> of <InlineMath math="A" />, denoted by:
          </p>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-mono text-cyan-200 text-lg sm:text-xl font-bold">
            n(A) = |A|
          </div>

          <p>
            If a set has no elements whatsoever, its cardinality is 0 (<InlineMath math="n(\varnothing) = 0" />). If the counting process cannot terminate because the elements are inexhaustible (like <InlineMath math="\mathbb{N}, \mathbb{Z}, \mathbb{R}" />), the set is classified as <strong>infinite</strong>.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <SetRepresentationExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_01_EXAMPLES}
          title="Mastering Set Representation & Cardinality"
          subtitle="Study these 3 verified IISER IAT instructional solutions on pattern extraction, membership vs subset distinction, and duplicate element invariance."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod1-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Common Traps &amp; Module Synthesis
          </h2>
        </div>

        {/* Conceptual Traps Banner */}
        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border-l-4 border-l-amber-500 border border-amber-500/25 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
              IISER IAT Traps to Avoid
            </span>
          </div>
          <ul className="space-y-2 text-[13px] text-white/90 leading-relaxed list-disc pl-5">
            <li>
              <strong>Trap 1:</strong> Confusing <InlineMath math="a \in A" /> with <InlineMath math="\{a\} \subseteq A" />. An element belongs to a set; a set containing that element is a subset of the set.
            </li>
            <li>
              <strong>Trap 2:</strong> Writing <InlineMath math="\{1, 2\} \in A" /> when 1 and 2 are elements. The curly braces make it a set, so it is a subset, unless the set <InlineMath math="A" /> specifically contains the set <InlineMath math="\{1, 2\}" /> as a single packaged element.
            </li>
            <li>
              <strong>Trap 3:</strong> Counting repeated elements in roster form. <InlineMath math="A = \{x, x, y\} \implies n(A) = 2" />, not 3.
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
                {isCompleted ? 'Module 01 Completed' : "You've finished Module 01."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 02: Subsets, Types of Sets and Intervals.'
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
              <span>Previous Module</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 02 • Subsets &amp; Intervals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
