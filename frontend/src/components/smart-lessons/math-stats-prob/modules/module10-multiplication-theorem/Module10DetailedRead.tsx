import React from 'react';
import { Clock, GitBranch, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ProbabilityTreeStudioLab } from './ProbabilityTreeStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitBranch className="w-3.5 h-3.5" />
            Module 10 • Multiplication Theorem
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Multiplication Theorem — Calculating Joint Probabilities Through Sequential Events
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Multiplying both sides of the conditional probability definition by the conditioning probability produces the fundamental chain rule for sequential and simultaneous events.
        </p>
      </div>

      {/* Section 01: Multiplication Theorem Derivation & Chain Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Two-Event, Three-Event &amp; General Chain Rule Derivations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            From <InlineMath math={String.raw`P(B \mid A) = \frac{P(A \cap B)}{P(A)}`} /> whenever <InlineMath math="P(A) &gt; 0" />, clearing the denominator directly gives the <strong className="text-white">Multiplication Theorem</strong> (and symmetrically when <InlineMath math="P(B) &gt; 0" />):
          </p>
          <BlockMath math={String.raw`\boxed{P(A \cap B) = P(A)\,P(B \mid A)} = \boxed{P(B)\,P(A \mid B)}.`} />
          <p>
            Applying this step twice when <InlineMath math={String.raw`P(A \cap B) &gt; 0`} /> extends the chain to three events (and by induction to <InlineMath math="n" /> events):
          </p>
          <BlockMath math={String.raw`\boxed{P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)}, \qquad P\!\left(\bigcap_{k=1}^{n} A_k\right) = P(A_1)\prod_{k=2}^{n} P(A_k \mid A_1 \cap \cdots \cap A_{k-1}).`} />
        </div>
      </section>

      {/* Section 02: Probability Trees & Sampling Replacement */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Probability Trees, Replacement Modes &amp; Combinatorial Agreement
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A <strong className="text-white">probability tree</strong> organizes sequential stages geometrically: every edge carries the conditional probability given the preceding nodes, so outgoing branch probabilities from any reachable node always sum to <InlineMath math="1" />. Two golden rules govern every tree:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Multiply</strong> conditional probabilities along any single root-to-leaf path to compute that terminal joint probability.</li>
            <li><strong className="text-white">Add</strong> terminal joint probabilities across disjoint matching paths representing a compound event.</li>
          </ul>
          <p>
            When drawing <strong className="text-white">with replacement</strong>, the pool resets identically before every draw; when drawing <strong className="text-white">without replacement</strong>, both numerator and denominator decrement according to prior draws. For equally likely unordered draws, the Multiplication Theorem agrees identically with Basic Counting combinations (e.g., <InlineMath math={String.raw`\binom{r}{k}/\binom{n}{k}`} />).
          </p>
        </div>
      </section>

      <ProbabilityTreeStudioLab />

      <SolvedExampleCard
        title="Sequential Draws Without Replacement (3 Red, 2 Blue)"
        principle="Use $P(R_1 \cap R_2) = P(R_1)P(R_2 \mid R_1)$ sequentially, and cross-check against combinations $\binom{3}{2}/\binom{5}{2}$."
        problem="An urn contains $3$ red and $2$ blue objects. Two objects are drawn randomly one after another without replacement. Find $P(R_1 \cap R_2)$ and list all terminal path probabilities."
        steps={[
          {
            label: 'First draw P(R₁)',
            content: 'Out of $5$ objects, $3$ are red, so $P(R_1) = \\frac{3}{5}$.',
          },
          {
            label: 'Conditional second draw P(R₂ | R₁)',
            content: 'Once one red object is removed, $2$ red and $2$ blue ($4$ total) remain, so $P(R_2 \\mid R_1) = \\frac{2}{4} = \\frac{1}{2}$.',
          },
          {
            label: 'Multiply along path & cross-check combinations',
            content: '$P(RR) = \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$. Matching combinations: $\\frac{\\binom{3}{2}}{\\binom{5}{2}} = \\frac{3}{10}$. Remaining paths: $P(RB)=\\frac{3}{5}\\cdot\\frac{2}{4}=\\frac{3}{10}$, $P(BR)=\\frac{2}{5}\\cdot\\frac{3}{4}=\\frac{3}{10}$, $P(BB)=\\frac{2}{5}\\cdot\\frac{1}{4}=\\frac{1}{10}$ (sum $=1$).',
          },
        ]}
        answer="$\boxed{P(R_1 \cap R_2) = \frac{3}{10}}$ (with replacement it becomes $\frac{3}{5}\cdot\frac{3}{5} = \frac{9}{25}$)."
        insight="All four terminal paths $\\{RR, RB, BR, BB\\}$ sum cleanly to $\\frac{3+3+3+1}{10} = 1$, confirming no branch is missed."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Multiplying <InlineMath math="P(A)P(B)" /> directly during sampling without replacement instead of conditioning on the updated pool.</li>
          <li>Adding branch probabilities instead of multiplying along a path, or multiplying across disjoint paths.</li>
          <li>Forgetting to check impossible draws (e.g. drawing more objects without replacement than exist).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Sequential events multiply conditional probabilities along tree paths, updating pools when replacement is absent. Next, Module 11 examines the special benchmark where conditioning leaves probabilities completely unchanged: Independent Events."
      />
    </div>
  );
};
