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
  ArrowUpRight
} from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from '../../MathView';
import { FunctionMappingExplorer } from './FunctionMappingExplorer';
import { SolvedExamplesAccordion, SolvedExampleData } from '../../SolvedExampleCard';

interface Module08DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

const MODULE_08_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'm8-ex-1',
    number: 1,
    title: 'Algebraic Proof of Bijectivity for a Rational Function',
    category: 'Bijectivity Proof',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Let $A = \\mathbb{R} - \\{3\\}$ and $B = \\mathbb{R} - \\{1\\}$. Consider the function $f: A \\to B$ defined by $f(x) = \\frac{x - 2}{x - 3}$. Prove that $f$ is one-one (injective) and onto (surjective), and therefore bijective.',
    givenData: ['Domain $A = \\mathbb{R} \\setminus \\{3\\}$', 'Codomain $B = \\mathbb{R} \\setminus \\{1\\}$', '$f(x) = \\frac{x - 2}{x - 3}$'],
    requiredResult: 'Rigorous two-part proof: (i) Injective, (ii) Surjective.',
    stepByStep: [
      {
        step: 'Part 1: Prove f is One-One (Injective)',
        explanation: 'Assume $f(x_1) = f(x_2)$ for $x_1, x_2 \\in A$. Cross-multiply and simplify:',
        math: '\\frac{x_1 - 2}{x_1 - 3} = \\frac{x_2 - 2}{x_2 - 3} \\implies (x_1 - 2)(x_2 - 3) = (x_2 - 2)(x_1 - 3)',
      },
      {
        step: 'Expand and cancel matching terms',
        explanation: 'Expanding both sides: $x_1 x_2 - 3x_1 - 2x_2 + 6 = x_1 x_2 - 3x_2 - 2x_1 + 6$. Subtract $x_1 x_2 + 6$ from both sides: $-3x_1 - 2x_2 = -3x_2 - 2x_1 \\implies -x_1 = -x_2 \\implies x_1 = x_2$.',
        math: 'x_1 = x_2 \\implies f \\text{ is Injective (One-One)}',
      },
      {
        step: 'Part 2: Prove f is Onto (Surjective)',
        explanation: 'Let $y \\in B$ (so $y \\in \\mathbb{R}$ and $y \\ne 1$). We must find an $x \\in A$ such that $f(x) = y$: $y = \\frac{x - 2}{x - 3} \\implies y(x - 3) = x - 2 \\implies xy - 3y = x - 2 \\implies x(y - 1) = 3y - 2 \\implies x = \\frac{3y - 2}{y - 1}$.',
        math: 'x = \\frac{3y - 2}{y - 1}',
      },
      {
        step: 'Verify that x belongs to the domain A',
        explanation: 'Since $y \\ne 1$, the denominator $y - 1 \\ne 0$, so $x$ is well-defined. Could $x = 3$? If $\\frac{3y - 2}{y - 1} = 3 \\implies 3y - 2 = 3y - 3 \\implies -2 = -3$, which is impossible! Thus $x \\ne 3$, so $x \\in A$. Hence for every $y \\in B$, a valid preimage exists.',
        math: 'f(x) = y \\implies f \\text{ is Surjective (Onto)}',
      },
    ],
    finalAnswer: 'Since $f$ is both one-one and onto, $f$ is a bijective mapping.',
    verificationReasoning: 'Every step confirms that removing $x = 3$ from the domain and $y = 1$ from the codomain perfectly matches the vertical and horizontal asymptotes of the hyperbola.',
    commonTrapCallout: 'Always verify that the calculated preimage $x = \\frac{3y - 2}{y - 1}$ genuinely belongs to the domain $A$! If $x$ could equal 3, the function would fail surjectivity.',
  },
  {
    id: 'm8-ex-2',
    number: 2,
    title: 'Domain Restriction to Restore Invertibility of Quadratic Functions',
    category: 'Injectivity Analysis',
    difficulty: 'Medium',
    isCore: true,
    problem: 'Consider the function $f(x) = x^2$. Show that: (i) $f: \\mathbb{R} \\to \\mathbb{R}$ is neither one-one nor onto. (ii) Restricting domain and codomain to $[0, \\infty)$ makes it bijective.',
    givenData: ['Rule $f(x) = x^2$'],
    requiredResult: 'Demonstrate failure of bijectivity on $\\mathbb{R}$ and success on $[0, \\infty)$.',
    stepByStep: [
      {
        step: 'Test f: ℝ → ℝ for one-one property',
        explanation: 'Take $x_1 = 2$ and $x_2 = -2$. Then $f(2) = 4$ and $f(-2) = 4$. Distinct inputs produce identical outputs, so $f$ is many-to-one (NOT one-one).',
      },
      {
        step: 'Test f: ℝ → ℝ for onto property',
        explanation: 'For any negative real number $y = -5 \\in \\mathbb{R}$ (codomain), there is no real $x$ such that $x^2 = -5$. Since $\\text{Range}(f) = [0, \\infty) \\ne \\mathbb{R}$ (Codomain), $f$ is into (NOT onto).',
      },
      {
        step: 'Evaluate restricted mapping f: [0, ∞) → [0, ∞)',
        explanation: 'For $x_1, x_2 \\ge 0$: $x_1^2 = x_2^2 \\implies x_1 = x_2$ (no negative branch exists, so it is 1-1). For any $y \\in [0, \\infty)$, choosing $x = \\sqrt{y} \\ge 0$ gives $f(x) = (\\sqrt{y})^2 = y$ (so it is onto). Thus it is bijective!',
      },
    ],
    finalAnswer: '$f: \\mathbb{R} \\to \\mathbb{R}$ is neither one-one nor onto. $f: [0, \\infty) \\to [0, \\infty)$ is bijective with inverse $f^{-1}(x) = \\sqrt{x}$.',
    verificationReasoning: 'A function cannot be evaluated without stating its domain and codomain! The rule $x^2$ is not inherently bijective or non-bijective; its domain determines its classification.',
    commonTrapCallout: 'Never claim "f(x) = x² is not invertible" without specifying the domain. Domain restriction is precisely how square roots, inverse trigonometric functions, and logarithms are defined!',
  },
  {
    id: 'm8-ex-3',
    number: 3,
    title: 'Combinatorial Counting of Injective, Surjective, and Bijective Functions',
    category: 'Function Combinatorics',
    difficulty: 'Hard',
    isCore: false,
    problem: 'Let $A = \\{1, 2, 3\\}$ and $B = \\{a, b, c, d\\}$. (i) Find the total number of functions from $A$ to $B$. (ii) Find the number of one-one (injective) functions from $A$ to $B$. (iii) How many onto (surjective) functions exist from $A$ to $B$?',
    givenData: ['$|A| = m = 3$', '$|B| = n = 4$'],
    requiredResult: 'Calculate total functions, injective functions, and surjective functions.',
    formulaUsed: '\\text{Total} = n^m, \\quad \\text{Injective} = \\frac{n!}{(n-m)!}',
    stepByStep: [
      {
        step: 'Compute total functions from A to B',
        explanation: 'Each of the $m = 3$ elements in $A$ has $n = 4$ independent choices in $B$:',
        math: '\\text{Total functions} = n^m = 4^3 = 64',
      },
      {
        step: 'Compute number of one-one (injective) functions',
        explanation: 'The first element has 4 choices, the second has 3 remaining choices, the third has 2 remaining choices. This is the permutation $P(4, 3)$:',
        math: '\\text{Injective functions} = P(4, 3) = \\frac{4!}{(4-3)!} = 4 \\times 3 \\times 2 = 24',
      },
      {
        step: 'Compute number of onto (surjective) functions',
        explanation: 'For a function to be onto, every element in $B$ (4 elements) must have at least one preimage in $A$. But $A$ has only 3 elements! By the Pigeonhole Principle, 3 inputs cannot cover 4 distinct targets. Hence:',
        math: '\\text{Surjective functions} = 0 \\quad (\\text{since } |A| < |B|)',
      },
    ],
    finalAnswer: '(i) 64 total functions, (ii) 24 injective functions, (iii) 0 surjective functions.',
    verificationReasoning: 'If $m < n$, no surjective function can exist. If $m > n$, no injective function can exist. If $m = n$, any injective function is automatically surjective.',
    commonTrapCallout: 'Remember: An injection requires $m \\le n$. A surjection requires $m \\ge n$. A bijection requires $m = n$.',
  },
];

export const Module08DetailedRead: React.FC<Module08DetailedReadProps> = ({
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
              Module 08 • Functional Mappings
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 26 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Functions: Domain, Codomain, Range &amp; Classifications
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From function validity rules and arrow diagrams to Injective (One-One), Surjective (Onto), Bijective mappings, and combinatorial counting formulas <span className="font-mono text-cyan-300">n^m, P(n, m)</span>.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Every Function is a Relation
            </span>
            <span className="flex items-center gap-1.5">
              <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              Injective • Surjective • Bijective
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Total Functions = nᵐ
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 & 02 — FUNCTION AS A RELATION                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 &amp; 02 • Defining Functions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Is a Function? A Special Deterministic Relation
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            A relation <InlineMath math="f" /> from set <InlineMath math="A" /> to set <InlineMath math="B" /> is called a <strong>function</strong> (or mapping), written <InlineMath math="f: A \to B" />, if it satisfies two mandatory conditions:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 space-y-2 shadow-xl">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              The Two Axioms of a Valid Mathematical Function
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left pt-1">
              <div className="p-3 rounded-lg bg-[#04060E] border border-white/10 space-y-1">
                <strong className="text-emerald-400 font-heading">Axiom 1: Total Domain Coverage</strong>
                <p className="text-white/80">Every element <InlineMath math="a \in A" /> MUST have an assigned image in <InlineMath math="B" />. No input can be left unmapped.</p>
              </div>
              <div className="p-3 rounded-lg bg-[#04060E] border border-white/10 space-y-1">
                <strong className="text-amber-400 font-heading">Axiom 2: Single-Valued Determinism</strong>
                <p className="text-white/80">Every element <InlineMath math="a \in A" /> has EXACTLY ONE image in <InlineMath math="B" />. An input can never fork into multiple outputs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03-06 — INJECTIVE, SURJECTIVE, BIJECTIVE                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03–06 • Classifications of Functions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          One-One (Injective), Onto (Surjective), and Bijective Mappings
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            {/* Injective */}
            <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold block uppercase font-sans text-sm">One-to-One (Injective)</span>
              <div className="text-white text-[11px] py-1">f(x₁) = f(x₂) ⟹ x₁ = x₂</div>
              <p className="text-white/70 font-sans">
                Distinct domain elements have distinct images. If not injective, the function is called <strong>many-to-one</strong>.
              </p>
            </div>

            {/* Surjective */}
            <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold block uppercase font-sans text-sm">Onto (Surjective)</span>
              <div className="text-white text-[11px] py-1">Range(f) = Codomain B</div>
              <p className="text-white/70 font-sans">
                Every element in the codomain has at least one preimage in the domain. If not onto, it is called <strong>into</strong>.
              </p>
            </div>

            {/* Bijective */}
            <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/30 space-y-2">
              <span className="text-emerald-400 font-bold block uppercase font-sans text-sm">Bijective (1-to-1 &amp; Onto)</span>
              <div className="text-white text-[11px] py-1">Injective ∧ Surjective</div>
              <p className="text-white/70 font-sans">
                A perfect one-to-one correspondence between sets A and B. This is the <em>exact condition</em> required for an inverse function <InlineMath math="f^{-1}" /> to exist!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COUNTING FUNCTIONS                                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Combinatorics of Mappings
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Counting Functions, Injections, and Bijections
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Let <InlineMath math="|A| = m" /> and <InlineMath math="|B| = n" /> be two finite sets:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#060814] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block uppercase font-sans">Total Functions</span>
              <div className="text-lg text-white font-bold">nᵐ</div>
              <p className="text-white/50 font-sans">Each of m inputs has n choices.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#060814] border border-white/5 space-y-1">
              <span className="text-amber-400 font-bold block uppercase font-sans">Injective Functions</span>
              <div className="text-lg text-white font-bold">P(n, m) = n! / (n-m)!</div>
              <p className="text-white/50 font-sans">Valid only when m ≤ n (0 if m &gt; n).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#060814] border border-white/5 space-y-1">
              <span className="text-emerald-400 font-bold block uppercase font-sans">Bijective Functions</span>
              <div className="text-lg text-white font-bold">n! (when m = n)</div>
              <p className="text-white/50 font-sans">Permutations of n elements (0 if m ≠ n).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — INTERACTIVE LABORATORY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-08" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Interactive Mathematics Laboratory
          </h2>
        </div>

        <FunctionMappingExplorer />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 09 — FULLY SOLVED EXAMPLES                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-09" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 09 • Fully Solved Instructional Examples
          </h2>
        </div>

        <SolvedExamplesAccordion
          examples={MODULE_08_EXAMPLES}
          title="Mastering Function Proofs & Classifications"
          subtitle="Study these 3 rigorous instructional solutions covering rational function bijectivity proofs, domain restriction to restore bijectivity, and counting permutations."
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 10 — COMMON IAT TRAPS & SYNTHESIS                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="mod8-sec-10" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 10 • Common Traps &amp; Module Synthesis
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
              <strong>Trap 1:</strong> Assuming one-one automatically implies onto. As shown in the lab, a function can be strictly injective while missing elements in the codomain (injective into).
            </li>
            <li>
              <strong>Trap 2:</strong> Confusing Codomain with Range. Codomain is the specified target set <InlineMath math="B" />; Range is the subset of elements in <InlineMath math="B" /> actually hit by arrows (<InlineMath math="\text{Range} \subseteq \text{Codomain}" />).
            </li>
            <li>
              <strong>Trap 3:</strong> Claiming an inverse exists for a function that is only one-one. To have a two-sided inverse <InlineMath math="f^{-1}: B \to A" />, the function MUST ALSO be onto!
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
                {isCompleted ? 'Module 08 Completed' : "You've finished Module 08."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module progress saved. Proceed to Module 09: Composition and Inverse of Functions.'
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
              <span>Previous: Module 07</span>
            </button>
          ) : (
            <div />
          )}

          {hasNextConcept && onNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module 09 • Composition &amp; Inverse</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
