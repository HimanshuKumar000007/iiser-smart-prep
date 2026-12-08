import React from 'react';
import { Clock, PieChart, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { TotalProbPartitionLab } from './TotalProbPartitionLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <PieChart className="w-3.5 h-3.5" />
            Module 12 • Total Probability Theorem
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Total Probability — Combining Different Sources of the Same Outcome
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          When an event <InlineMath math="A" /> can arise through several mutually exclusive, exhaustive pathways (like two factory machines, urns, or population subgroups), we slice <InlineMath math="A" /> across that partition and sum the weighted conditional probabilities.
        </p>
      </div>

      {/* Section 01: Partitions & Full Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Partition Requirements &amp; Proof of Total Probability
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A family of events <InlineMath math={String.raw`B_1, B_2, \ldots, B_n`} /> forms a <strong className="text-white">partition</strong> of sample space <InlineMath math="S" /> if they are pairwise disjoint (<InlineMath math={String.raw`B_i \cap B_j = \varnothing`} /> for <InlineMath math={String.raw`i \neq j`} />) and collectively exhaustive (<InlineMath math={String.raw`\bigcup_{i=1}^n B_i = S`} />), forcing <InlineMath math={String.raw`\boxed{\sum_{i=1}^n P(B_i) = 1}`} />. Slicing any event <InlineMath math={String.raw`A = A \cap S`} /> across the partition produces pairwise disjoint pieces:
          </p>
          <BlockMath math={String.raw`A = (A \cap B_1) \cup (A \cap B_2) \cup \cdots \cup (A \cap B_n) \implies P(A) = \sum_{i=1}^{n} P(A \cap B_i).`} />
          <p>
            Rewriting every nonzero component (<InlineMath math="P(B_i) &gt; 0" />; zero-probability partition terms simply contribute <InlineMath math="0" />) via the Multiplication Theorem <InlineMath math={String.raw`P(A \cap B_i) = P(B_i)P(A \mid B_i)`} /> derives the <strong className="text-white">Total Probability Theorem</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{P(A) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}, \qquad\text{2-category case } (B, B^c):\qquad \boxed{P(A) = P(B)P(A \mid B) + P(B^c)P(A \mid B^c)}.`} />
          <p>
            Geometrically on a two-level probability tree, each <InlineMath math="B_i" /> branches first with prior weight <InlineMath math="P(B_i)" />, then splits into <InlineMath math="A" /> and <InlineMath math="A^c" /> with conditional likelihoods; <InlineMath math="P(A)" /> is the <strong className="text-white">weighted average</strong> of conditional probabilities <InlineMath math={String.raw`P(A \mid B_i)`} /> weighted by <InlineMath math="P(B_i)" /> (never a raw unweighted average unless all <InlineMath math="P(B_i) = 1/n" />!).
          </p>
        </div>
      </section>

      <TotalProbPartitionLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Averaging <InlineMath math={String.raw`P(A \mid B_1)`} /> and <InlineMath math={String.raw`P(A \mid B_2)`} /> equally (<InlineMath math={String.raw`\frac{1}{2}(0.02 + 0.05)`} />) instead of weighting by <InlineMath math="P(B_1), P(B_2)" />.</li>
          <li>Applying the theorem to categories <InlineMath math="B_i" /> that overlap or fail to sum to <InlineMath math="1" />.</li>
          <li>Evaluating <InlineMath math={String.raw`P(A \mid B_i)`} /> directly when <InlineMath math="P(B_i) = 0" /> — zero-probability categories contribute <InlineMath math="0" /> directly.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Total Probability computes the forward overall probability P(A) across a partition B₁…Bₙ. Module 13 reverses the question: once we observe A has actually occurred, which partition category Bₖ most likely caused it? That reverse step is Bayes' Theorem."
      />
    </div>
  );
};
