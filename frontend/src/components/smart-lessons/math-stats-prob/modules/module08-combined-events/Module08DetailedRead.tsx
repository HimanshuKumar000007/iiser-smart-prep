import React from 'react';
import { Clock, Combine, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { EventProbabilityStudioLab } from './EventProbabilityStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module08DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Combine className="w-3.5 h-3.5" />
            Module 08 • Combined Events
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Complement, Addition Theorem and Combined Event Probabilities
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Decomposing any pair of events into four disjoint atomic regions lets us derive the Addition Theorem, compute &ldquo;at least one&rdquo;, &ldquo;exactly one&rdquo;, and &ldquo;neither&rdquo;, and bound every intersection rigorously.
        </p>
      </div>

      {/* Section 01: Addition Theorem Proof & Derived Formulas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Set-Decomposition Proof of the Addition Theorem &amp; Derived Regions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Write <InlineMath math={String.raw`A = (A \setminus B) \cup (A \cap B)`} /> and <InlineMath math={String.raw`A \cup B = (A \setminus B) \cup B`} />. Since both unions are strictly disjoint, Axiom III gives <InlineMath math={String.raw`P(A \setminus B) = P(A) - P(A \cap B)`} /> and substituting into <InlineMath math={String.raw`P(A \cup B) = P(A \setminus B) + P(B)`} /> proves the <strong className="text-white">Addition Theorem</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{P(A \cup B) = P(A) + P(B) - P(A \cap B)} \qquad\text{and if } A \cap B = \varnothing:\qquad \boxed{P(A \cup B) = P(A) + P(B)}.`} />
          <p>
            From the four disjoint atomic cells covering <InlineMath math="S" /> (<InlineMath math={String.raw`A \cap B`} />, <InlineMath math={String.raw`A \cap B^c`} />, <InlineMath math={String.raw`A^c \cap B`} />, <InlineMath math={String.raw`A^c \cap B^c`} />), we obtain:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
P(A \cap B^c) &= \boxed{P(A) - P(A \cap B)}, \qquad P(A^c \cap B) = \boxed{P(B) - P(A \cap B)}, \\
P(\text{exactly one}) &= P(A \cap B^c) + P(A^c \cap B) = \boxed{P(A) + P(B) - 2P(A \cap B)}, \\
P(\text{neither}) &= P(A^c \cap B^c) = 1 - P(A \cup B) = \boxed{1 - P(A) - P(B) + P(A \cap B)}.
\end{aligned}`} />
        </div>
      </section>

      {/* Section 02: 3-Event Inclusion-Exclusion & Frechet Bounds */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Three-Event Inclusion-Exclusion &amp; Probability Bounds
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For three events <InlineMath math="A, B, C" />, adding individual probabilities counts pairwise intersections twice and the triple overlap thrice; subtracting pairwise overlaps deletes the triple overlap three times, so it must be restored once:
          </p>
          <BlockMath math={String.raw`\boxed{P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)}.`} />
          <p>
            Finally, monotonicity (<InlineMath math={String.raw`P(A \cap B) \le \min(P(A), P(B))`} />) combined with <InlineMath math={String.raw`P(A \cup B) \le 1`} /> pins down exact feasibility bounds (checking whether any given intersection is mathematically possible!):
          </p>
          <BlockMath math={String.raw`\boxed{\max\bigl(0,\, P(A) + P(B) - 1\bigr) \le P(A \cap B) \le \min\bigl(P(A),\, P(B)\bigr)}, \qquad \boxed{\max\bigl(P(A), P(B)\bigr) \le P(A \cup B) \le \min\bigl(1,\, P(A) + P(B)\bigr)}.`} />
        </div>
      </section>

      <EventProbabilityStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Subtracting <InlineMath math={String.raw`P(A \cap B)`} /> once instead of <InlineMath math={String.raw`2P(A \cap B)`} /> when computing &ldquo;probability of <em>exactly one</em> event&rdquo;.</li>
          <li>Assigning <InlineMath math={String.raw`P(A)=0.7, P(B)=0.6, P(A \cap B)=0.1`} /> without checking the lower bound <InlineMath math="0.7 + 0.6 - 1 = 0.3" /> (which would push <InlineMath math={String.raw`P(A \cup B) = 1.2 &gt; 1`} />!).</li>
          <li>Confusing &ldquo;at least one&rdquo; (<InlineMath math={String.raw`A \cup B`} />) with &ldquo;only A or only B&rdquo;, or forgetting to add back <InlineMath math={String.raw`P(A \cap B \cap C)`} /> in 3-set union.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Decomposing unions into disjoint regions handles arbitrary overlapping events inside a fixed sample space S. Next, Module 09 asks what happens when partial information arrives and shrinks S down to a conditioning event B."
      />
    </div>
  );
};
