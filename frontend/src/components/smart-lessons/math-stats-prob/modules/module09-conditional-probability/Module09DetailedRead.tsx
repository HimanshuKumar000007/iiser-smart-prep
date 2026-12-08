import React from 'react';
import { Clock, Filter, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ConditionalProbExplorerLab } from './ConditionalProbExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Filter className="w-3.5 h-3.5" />
            Module 09 • Conditional Probability
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Conditional Probability — How Additional Information Changes the Sample Space
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Learning that event <InlineMath math="B" /> has definitely occurred eliminates all outcomes outside <InlineMath math="B" />, shrinking the relevant universe from <InlineMath math="S" /> to <InlineMath math="B" /> and renormalizing probabilities accordingly.
        </p>
      </div>

      {/* Section 01: Definition, Restricted Sample Space & Reversal */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Definition, Restricted Equally-Likely Formula &amp; Conditioning Reversal
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any conditioning event <InlineMath math="B" /> with <InlineMath math="P(B) &gt; 0" />, the <strong className="text-white">conditional probability of A given B</strong> divides the joint probability of both happening by the restricted space probability <InlineMath math="P(B)" />:
          </p>
          <BlockMath math={String.raw`\boxed{P(A \mid B) = \frac{P(A \cap B)}{P(B)}} \qquad (P(B) > 0), \qquad\text{or equally likely:}\qquad \boxed{P(A \mid B) = \frac{n(A \cap B)}{n(B)}} \quad (n(B) > 0).`} />
          <p>
            Whenever <InlineMath math="P(B) = 0" />, elementary conditional probability <InlineMath math={String.raw`P(A \mid B)`} /> is <strong className="text-rose-300">undefined</strong> (never return <InlineMath math="0" /> by convention!). Crucially, <InlineMath math={String.raw`P(A \mid B)`} /> and <InlineMath math={String.raw`P(B \mid A)`} /> are generally <em>unequal</em> because their denominators differ (<InlineMath math="P(B)" /> vs. <InlineMath math="P(A)" />).
          </p>
        </div>
      </section>

      {/* Section 02: Properties of Conditional Measure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Conditional Probability Obeys All Three Probability Axioms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For fixed <InlineMath math="B" /> with <InlineMath math="P(B) &gt; 0" />, the map <InlineMath math={String.raw`A \mapsto P(A \mid B)`} /> is itself a full probability measure on <InlineMath math="B" />, yielding:
          </p>
          <BlockMath math={String.raw`\boxed{0 \le P(A \mid B) \le 1}, \qquad \boxed{P(S \mid B) = P(B \mid B) = 1}, \qquad \boxed{P(\varnothing \mid B) = 0},`} />
          <BlockMath math={String.raw`\text{Complement: } \boxed{P(A^c \mid B) = 1 - P(A \mid B)}, \qquad \text{Addition: } \boxed{P(A \cup C \mid B) = P(A \mid B) + P(C \mid B) - P(A \cap C \mid B)}.`} />
        </div>
      </section>

      <ConditionalProbExplorerLab />

      <SolvedExampleCard
        title="Die Roll Restricted by an Even-Outcome Condition"
        principle="Identify $A \cap B$ inside the restricted sample space $B$ and divide $P(A \cap B)$ by $P(B)$ (not $P(S)=1$)."
        problem="A fair six-sided die is rolled. Let $A = \{4, 5, 6\}$ (number $\ge 4$) and $B = \{2, 4, 6\}$ (even number). Find $P(A \mid B)$ and compare it with $P(A)$."
        steps={[
          {
            label: 'Unconditional probabilities',
            content: 'With $S = \\{1,2,3,4,5,6\\}$ equally likely, $P(A) = 3/6 = 1/2$ and $P(B) = 3/6 = 1/2 > 0$.',
          },
          {
            label: 'Find intersection A ∩ B',
            content: '$A \\cap B = \\{4, 6\\}$, so $n(A \\cap B) = 2$ and $P(A \\cap B) = 2/6 = 1/3$.',
          },
          {
            label: 'Divide by conditioning probability P(B)',
            content: '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{2/6}{3/6} = \\frac{2}{3} \\approx 66.7\\%$.',
          },
        ]}
        answer="$\boxed{P(A \mid B) = \frac{2}{3}}$ (higher than unconditional $P(A) = \frac{1}{2}$)."
        insight="Once we know the roll is even, only $\\{2, 4, 6\\}$ remain possible, and 2 out of those 3 satisfy $\\ge 4$. Note that $P(B \\mid A) = 2/3$ happens to match here only because $P(A) = P(B)$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating <InlineMath math={String.raw`P(A \mid B)`} /> with <InlineMath math={String.raw`P(B \mid A)`} /> (&ldquo;prosecutor&apos;s fallacy&rdquo; — e.g. probability of positive test given disease vs. disease given positive test).</li>
          <li>Keeping <InlineMath math="n(S)" /> in the denominator instead of dividing by <InlineMath math="n(B)" /> (giving <InlineMath math={String.raw`P(A \cap B)`} /> instead of <InlineMath math={String.raw`P(A \mid B)`} />).</li>
          <li>Treating <InlineMath math={String.raw`P(A^c \mid B)`} /> as <InlineMath math={String.raw`1 - P(A \mid B^c)`} /> instead of <InlineMath math={String.raw`1 - P(A \mid B)`} /> (the conditioning event <InlineMath math="B" /> stays fixed!).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Conditioning renormalizes probability onto the observed event B. Rearranging P(B | A) = P(A ∩ B)/P(A) turns this exact formula inside out in Module 10 to compute multi-stage sequential joint probabilities via the Multiplication Theorem."
      />
    </div>
  );
};
