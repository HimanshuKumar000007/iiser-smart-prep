import React from 'react';
import { Clock, ShieldCheck, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AxiomaticDistExplorerLab } from './AxiomaticDistExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            Module 07 • Axiomatic Probability
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Mathematical Definition of Probability — Axioms, Classical Formula and Outcome Weights
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Rather than relying solely on equally-likely symmetry, modern probability defines <InlineMath math="P" /> as a set function on events obeying three simple Kolmogorov axioms from which every theorem follows.
        </p>
      </div>

      {/* Section 01: Three Axioms & Proofs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Kolmogorov&apos;s Three Axioms &amp; Fundamental Deductions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A probability measure assigns to each event <InlineMath math="A" /> a real number <InlineMath math="P(A)" /> satisfying:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\text{Axiom I (Nonnegativity):} &\quad \boxed{P(A) \ge 0} \\
\text{Axiom II (Normalization):} &\quad \boxed{P(S) = 1} \\
\text{Axiom III (Countable/Finite Disjoint Additivity):} &\quad A_i \cap A_j = \varnothing \implies \boxed{P\!\left(\bigcup_i A_i\right) = \sum_i P(A_i)}.
\end{aligned}`} />
          <p>
            Every foundational identity follows strictly from these three rules:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Impossible event:</strong> Since <InlineMath math={String.raw`S = S \cup \varnothing`} /> is disjoint, Axiom III gives <InlineMath math={String.raw`P(S) = P(S) + P(\varnothing) \implies \boxed{P(\varnothing) = 0}`} /> (caution: <InlineMath math="P(E) = 0" /> does not universally force <InlineMath math={String.raw`E = \varnothing`} /> in infinite spaces).</li>
            <li><strong className="text-white">Complement rule &amp; unit bounds:</strong> Since <InlineMath math={String.raw`S = A \cup A^c`} /> is disjoint, <InlineMath math={String.raw`1 = P(A) + P(A^c) \implies \boxed{P(A^c) = 1 - P(A)}`} />, which together with <InlineMath math={String.raw`P(A) \ge 0`} /> and <InlineMath math={String.raw`P(A^c) \ge 0`} /> forces <InlineMath math={String.raw`\boxed{0 \le P(A) \le 1}`} />.</li>
            <li><strong className="text-white">Monotonicity:</strong> If <InlineMath math={String.raw`A \subseteq B`} />, write <InlineMath math={String.raw`B = A \cup (B \setminus A)`} /> (disjoint), so <InlineMath math={String.raw`P(B) = P(A) + P(B \setminus A) \ge P(A) \implies \boxed{P(A) \le P(B)}`} />.</li>
          </ul>
        </div>
      </section>

      {/* Section 02: Weighted Finite Spaces & Classical Probability */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Weighted Outcome Probabilities &amp; Classical Special Case
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            On any finite sample space <InlineMath math={String.raw`S = \{\omega_1, \dots, \omega_n\}`} /> with elementary outcome weights <InlineMath math={String.raw`p_i = P(\{\omega_i\}) \ge 0`} /> summing to <InlineMath math={String.raw`\sum p_i = 1`} />, Axiom III yields <InlineMath math={String.raw`\boxed{P(A) = \sum_{\omega_i \in A} p_i}`} />. Only in the special symmetric case where every outcome shares identical probability <InlineMath math="p_i = 1/n" /> does this collapse to the <strong className="text-white">classical formula</strong> <InlineMath math={String.raw`\boxed{P(A) = \frac{n(A)}{n(S)}}`} />.
          </p>
        </div>
      </section>

      <AxiomaticDistExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Dividing <InlineMath math="n(A)/n(S)" /> blindly when elementary outcomes have unequal weights (such as a biased die or collapsed sum space).</li>
          <li>Accepting outcome weights whose sum is <InlineMath math={String.raw`\neq 1`} /> or containing negative entries.</li>
          <li>Adding <InlineMath math="P(A) + P(B)" /> directly without verifying <InlineMath math={String.raw`A \cap B = \varnothing`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Axioms I–III immediately give us P(∅) = 0, P(Aᶜ) = 1 − P(A), 0 ≤ P(A) ≤ 1, monotonicity, and weighted vs. classical probabilities. Next, Module 08 relaxes the disjoint requirement to handle general overlapping unions A ∪ B and A ∪ B ∪ C."
      />
    </div>
  );
};
