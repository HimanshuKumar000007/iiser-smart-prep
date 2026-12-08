import React from 'react';
import { Clock, Dices, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { RandomExperimentSimulatorLab } from './RandomExperimentSimulatorLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Dices className="w-3.5 h-3.5" />
            Module 05 • Probability Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Foundations of Probability — Random Experiments, Outcomes and Sample Spaces
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Probability begins by turning physical uncertainty into precise set theory: every possible result of a repeatable random process is listed inside a universal set called the <strong className="text-white">sample space</strong>.
        </p>
      </div>

      {/* Section 01: Deterministic vs Random & Sample Spaces */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Random Experiments, Trials, Outcomes &amp; Sample Spaces
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Unlike a deterministic model whose output is uniquely fixed beforehand, a <strong className="text-white">random experiment</strong> (like tossing a coin, rolling a die, drawing a card, or picking a ball from an urn) has more than one possible outcome, and the individual realized outcome of a single <strong className="text-white">trial</strong> cannot be predicted with certainty. Collecting every possible outcome relevant to our model defines the <strong className="text-white">sample space</strong> <InlineMath math="S" />:
          </p>
          <BlockMath math={String.raw`\boxed{S = \{\text{all possible outcomes}\}}, \qquad S_{\text{1 coin}} = \{H, T\}, \qquad S_{\text{2 coins}} = \{HH, HT, TH, TT\}.`} />
          <p>
            Notice that <InlineMath math="HT" /> and <InlineMath math="TH" /> are distinct ordered elementary outcomes! Similarly, rolling two distinguishable six-sided dice creates a <InlineMath math={String.raw`6 \times 6`} /> Cartesian product grid <InlineMath math={String.raw`S = \{(i, j) : i, j \in \{1, 2, 3, 4, 5, 6\}\}`} /> of cardinality <InlineMath math={String.raw`\boxed{|S| = 36}`} />. Extending Basic Counting Techniques directly gives <InlineMath math={String.raw`\boxed{|S| = 2^n}`} /> for <InlineMath math="n" /> successive coin tosses and <InlineMath math={String.raw`\boxed{|S| = 6^n}`} /> for <InlineMath math="n" /> die rolls.
          </p>
        </div>
      </section>

      {/* Section 02: Equally Likely vs Non-Equally Likely Sample Spaces */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Equally Likely Outcomes vs. Non-Uniform Sample Spaces
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Counting <InlineMath math="|S|" /> never automatically proves all outcomes share equal probability! A biased coin still uses <InlineMath math={String.raw`S = \{H, T\}`} />, yet <InlineMath math={String.raw`P(H) \neq P(T)`} />. Moreover, even for two <em>fair</em> independent coin tosses, summarizing the experiment solely by &ldquo;number of heads&rdquo; yields <InlineMath math={String.raw`S' = \{0, 1, 2\}`} />, whose probabilities are:
          </p>
          <BlockMath math={String.raw`P(\text{0 heads}) = \frac{1}{4}, \qquad P(\text{1 head}) = P(\{HT, TH\}) = \frac{2}{4} = \frac{1}{2}, \qquad P(\text{2 heads}) = \frac{1}{4},`} />
          <p>
            demonstrating why collapsing ordered elementary outcomes breaks equal likelihood! Finally, keep <strong className="text-white">observed relative frequencies</strong> from finite experiments distinct from exact <strong className="text-white">theoretical probabilities</strong>.
          </p>
        </div>
      </section>

      <RandomExperimentSimulatorLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Treating two coin tosses or two dice as having equally likely outcomes <InlineMath math={String.raw`\{0, 1, 2\}`} /> (<InlineMath math="1/3" /> each) instead of ordered equally likely outcomes <InlineMath math={String.raw`\{HH, HT, TH, TT\}`} />.</li>
          <li>Confusing a coin&apos;s sample space (<InlineMath math={String.raw`\{H, T\}`} />) with equal probability assumptions (<InlineMath math="P(H)=P(T)" /> holds only when fair).</li>
          <li>Assuming empirical frequency from 20 trials must match theoretical probability exactly or converge monotonically after every single toss.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="A carefully constructed sample space S turns random outcomes into well-defined set elements. Next, Module 06 defines events as subsets A ⊆ S and translates English probability words ('AND', 'OR', 'NOT', 'neither') into exact set algebra."
      />
    </div>
  );
};
