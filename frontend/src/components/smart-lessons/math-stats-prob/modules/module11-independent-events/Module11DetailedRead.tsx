import React from 'react';
import { Clock, Unlink, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { EventIndependenceSimLab } from './EventIndependenceSimLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Unlink className="w-3.5 h-3.5" />
            Module 11 • Independence &amp; Dependence
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Independence and Dependence — When One Event Does Not Change Another
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Two events are independent when observing one provides zero information about the probability of the other — a numerical relationship governed by probability factorization, never geometric disjointness.
        </p>
      </div>

      {/* Section 01: Definition, Conditional Equivalence & Mutually Exclusive Contrast */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Product Definition, Conditional Equivalence &amp; Mutual Exclusivity Trap
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Two events <InlineMath math="A" /> and <InlineMath math="B" /> are <strong className="text-white">independent</strong> if and only if their joint probability factors into the product of their individual probabilities (covering zero-probability events cleanly too!):
          </p>
          <BlockMath math={String.raw`\boxed{P(A \cap B) = P(A)\,P(B)} \qquad \xRightarrow{P(B)>0} \qquad \boxed{P(A \mid B) = \frac{P(A)P(B)}{P(B)} = P(A)}.`} />
          <p>
            Whenever <InlineMath math={String.raw`P(A \cap B) \neq P(A)P(B)`} />, the events are <strong className="text-white">dependent</strong>. Crucial IISER theorem: <strong className="text-rose-300">two positive-probability mutually exclusive events can NEVER be independent!</strong> Why? Because <InlineMath math={String.raw`A \cap B = \varnothing \implies P(A \cap B) = 0`} />, whereas <InlineMath math="P(A)P(B) &gt; 0" /> — learning <InlineMath math="B" /> happened immediately forces <InlineMath math={String.raw`P(A \mid B) = 0 \neq P(A)`} />! (An exception occurs only if <InlineMath math="P(A)=0" /> or <InlineMath math="P(B)=0" />.)
          </p>
          <p>
            Notice also what happens if event <InlineMath math="A" /> is independent of <em>itself</em>: <InlineMath math={String.raw`P(A) = P(A \cap A) = P(A)^2 \implies P(A)[1 - P(A)] = 0 \implies \boxed{P(A) = 0 \text{ or } P(A) = 1}`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Complement Independence, 3-Event Mutual Independence & At-Least-One */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Complements, Pairwise vs. Mutual Independence &amp; At-Least-One Rule
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If <InlineMath math="A" /> and <InlineMath math="B" /> are independent, then <InlineMath math="A" /> and <InlineMath math="B^c" /> are automatically independent (as are <InlineMath math="A^c, B" /> and <InlineMath math="A^c, B^c" />):
          </p>
          <BlockMath math={String.raw`P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)[1 - P(B)] = \boxed{P(A)P(B^c)}.`} />
          <p>
            For three events <InlineMath math="A, B, C" />, <strong className="text-white">mutual independence</strong> requires <em>all three</em> pairwise equalities PLUS the triple product <InlineMath math={String.raw`\boxed{P(A \cap B \cap C) = P(A)P(B)P(C)}`} />. Pairwise independence is strictly weaker: tossing two fair coins (<InlineMath math="A=" /> 1st is H, <InlineMath math="B=" /> 2nd is H, <InlineMath math="C=" /> both tosses match <InlineMath math={String.raw`\{HH, TT\}`} />) satisfies <InlineMath math={String.raw`P(A \cap B)=P(A \cap C)=P(B \cap C)=1/4 = (1/2)^2`} />, yet <InlineMath math={String.raw`P(A \cap B \cap C) = P(\{HH\}) = 1/4 \neq 1/8`} />!
          </p>
          <p>
            Finally, for mutually independent events <InlineMath math={String.raw`A_1, \dots, A_n`} />, computing &ldquo;at least one&rdquo; via the complement skips messy inclusion-exclusion sums cleanly:
          </p>
          <BlockMath math={String.raw`\boxed{P(\text{at least one of } A_1,\dots,A_n) = 1 - \prod_{i=1}^{n}\bigl[1 - P(A_i)\bigr]}.`} />
        </div>
      </section>

      <EventIndependenceSimLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Confusing disjoint sets (<InlineMath math={String.raw`A \cap B = \varnothing`} />) with independent events — mutually exclusive positive events are maximally <em>dependent</em>!</li>
          <li>Assuming pairwise independence of <InlineMath math="A, B, C" /> automatically proves mutual independence without checking <InlineMath math={String.raw`P(A \cap B \cap C) = P(A)P(B)P(C)`} />.</li>
          <li>Using <InlineMath math={String.raw`\prod P(A_i)`} /> without first checking independence in the experiment model.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Independence is a probability-measure factorization property distinct from set disjointness, and extends seamlessly to complements and n-trial complements. Next, Module 12 combines disjoint exhaustive partitions with conditional likelihoods in the Total Probability Theorem."
      />
    </div>
  );
};
