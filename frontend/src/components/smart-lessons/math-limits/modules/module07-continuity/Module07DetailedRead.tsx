import React from 'react';
import { Clock, CheckSquare } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ContinuityCheckerLab } from './ContinuityCheckerLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <CheckSquare className="w-3.5 h-3.5" />
            Module 07 · Continuity Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Understanding Continuity — When a Function&apos;s Value Agrees with Its Limiting Behaviour
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Continuity locks the limit and the function value together: there is no missing point, no displaced dot, and no split between left and right approaches.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · The Three Conditions for Continuity at a Point
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A real-valued function <InlineMath math="f" /> is <strong className="text-white">continuous at an interior point</strong>{' '}
            <InlineMath math="a" /> of its domain when:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x \to a} f(x) = f(a)} \qquad \Longleftrightarrow \qquad \boxed{\text{LHL} = \text{RHL} = f(a) \in \mathbb{R}}`} />
          <ol className="list-decimal pl-6 space-y-1.5">
            <li><InlineMath math="f(a)" /> must be defined.</li>
            <li><InlineMath math={String.raw`\lim_{x \to a} f(x)`} /> must exist as a finite real number (<InlineMath math={String.raw`\text{LHL} = \text{RHL}`} />).</li>
            <li>The limit must equal the assigned function value <InlineMath math="f(a)" />.</li>
          </ol>
          <p>
            For instance, <InlineMath math={String.raw`f(x) = \frac{x^2-1}{x-1}`} /> fails condition 1 at <InlineMath math="x=1" /> (while defining <InlineMath math="g(1)=2" /> yields a continuous extension at <InlineMath math="x=1" />), whereas setting <InlineMath math="g(1) = 5" /> fails condition 3 despite having limit <InlineMath math="2" />!
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Interval Endpoints, Closed Intervals &amp; Sharp Corners
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            A function is continuous on an <strong className="text-white">open interval</strong> <InlineMath math="(a, b)" /> if it is continuous at every point inside <InlineMath math="(a, b)" />. It is continuous on a <strong className="text-white">closed interval</strong> <InlineMath math="[a, b]" /> when it is continuous on <InlineMath math="(a, b)" /> AND satisfies one-sided endpoint continuity without requiring domain values outside <InlineMath math="[a, b]" />:
          </p>
          <BlockMath math={String.raw`\lim_{x \to a^+} f(x) = f(a) \;\text{(right continuous at } a\text{)}, \qquad \lim_{x \to b^-} f(x) = f(b) \;\text{(left continuous at } b\text{)}`} />
          <p>
            Finally, note for the upcoming calculus chapter: <InlineMath math="f(x) = |x|" /> is completely continuous at <InlineMath math="x = 0" /> even though it forms a sharp corner! Continuity does not require smoothness.
          </p>
        </div>
      </section>

      <ContinuityCheckerLab />

      <SolvedExampleCard
        title="Checking Continuity & Extending a Removable Hole"
        problem={String.raw`Examine the continuity at $x = 1$ of $f(x) = \begin{cases} \frac{x^2 - 1}{x - 1}, & x \neq 1 \\ 5, & x = 1 \end{cases}$, and state how $f(1)$ should be redefined for continuity.`}
        steps={[
          {
            label: 'Test All Three Conditions at x = 1',
            content: String.raw`(1) $f(1) = 5$ is defined. (2) For $x \neq 1$, $\frac{x^2-1}{x-1} = x+1$, so $\text{LHL} = \text{RHL} = 2$. (3) Compare: $\lim_{x\to 1} f(x) = 2 \neq 5 = f(1)$.`,
          },
          {
            label: 'Remove Discontinuity',
            content: String.raw`Redefining $f(1) = 2$ sets $f(1) = \lim_{x\to 1} f(x)$, eliminating the removable discontinuity.`,
          },
        ]}
        answer={String.raw`$f$ is discontinuous at $x = 1$ (removable discontinuity); redefining $f(1) = 2$ makes it continuous there.`}
      />

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Continuity at an interior point demands all three checks: f(a) defined, LHL = RHL finite, and Limit = f(a) — whereas closed-interval endpoints test accessible one-sided limits."
      />
    </div>
  );
};
