import React from 'react';
import { Clock, Scale } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { LimitLawExplorerLab } from './LimitLawExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Scale className="w-3.5 h-3.5" />
            Module 03 · Limit Algebra &amp; Squeeze Theorem
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Limit Laws — Mathematical Operations and Conditions of Validity
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Provided individual limits are <em>finite</em> real numbers (and denominators do not approach zero), limits distribute smoothly across sums, products, powers, roots, and absolute values. Outside those hypotheses lie indeterminate forms.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Algebraic Operations on Finite Limits (<InlineMath math={String.raw`L, M \in \mathbb{R}`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Assume <InlineMath math={String.raw`\lim_{x\to a} f(x) = L`} /> and <InlineMath math={String.raw`\lim_{x\to a} g(x) = M`} /> both exist as finite real numbers:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\lim_{x\to a} c = c, \qquad \lim_{x\to a} x = a, \qquad \lim_{x\to a}[cf(x)] &= cL, \\
\lim_{x\to a}[f(x) \pm g(x)] = L \pm M, \qquad \lim_{x\to a}[f(x)g(x)] &= LM, \\
\lim_{x\to a}\frac{f(x)}{g(x)} = \frac{L}{M} \;\;(M \neq 0), \qquad \lim_{x\to a}[f(x)]^n &= L^n, \\
\lim_{x\to a}\sqrt[n]{f(x)} = \sqrt[n]{L} \;\;(L > 0 \text{ for even } n), \qquad \lim_{x\to a}|f(x)| &= |L|
\end{aligned}`} />
          <p>
            Notice that <InlineMath math={String.raw`\big||f(x)| - |L|\big| \le |f(x) - L|`} /> proves the absolute-value rule immediately. For <strong className="text-white">compositions</strong>, if <InlineMath math={String.raw`\lim_{x\to a} g(x) = b`} /> AND the outer function <InlineMath math="f" /> is <em>continuous at</em> <InlineMath math="b" />, then <InlineMath math={String.raw`\lim_{x\to a} f(g(x)) = f(b)`} /> (continuity at <InlineMath math="b" /> is vital!).
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Squeeze (Sandwich) Theorem &amp; Indeterminate Forms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Squeeze Theorem:</strong> If <InlineMath math={String.raw`g(x) \le f(x) \le h(x)`} /> holds near <InlineMath math="a" /> (<InlineMath math={String.raw`x \neq a`} />) and both outer bounds satisfy{' '}
            <InlineMath math={String.raw`\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L`} />, then <InlineMath math="f(x)" /> is trapped inside <InlineMath math={String.raw`(L-\varepsilon, L+\varepsilon)`} /> and forced to share the limit:
          </p>
          <BlockMath math={String.raw`g(x) \le f(x) \le h(x) \;\text{ and }\; \lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L \implies \boxed{\lim_{x\to a} f(x) = L}`} />
          <p>
            <strong className="text-white">Indeterminate Forms:</strong> Expressions yielding{' '}
            <InlineMath math={String.raw`\frac{0}{0},\; \frac{\infty}{\infty},\; \infty - \infty,\; 0\cdot\infty,\; 1^\infty,\; 0^0,\; \infty^0`} /> are NOT numbers — they signal a race whose outcome depends on relative growth rates (compare <InlineMath math={String.raw`x/x \to 1`} />, <InlineMath math={String.raw`x^2/x \to 0`} />, and <InlineMath math={String.raw`x/x^2 = 1/x`} /> diverging as <InlineMath math={String.raw`x\to 0`} />, all starting as <InlineMath math="0/0" />!).
          </p>
        </div>
      </section>

      <LimitLawExplorerLab />

      <SolvedExampleCard
        title="Applying Limit Laws Safely & Testing Hypotheses"
        problem={String.raw`Given $\lim_{x \to 2} f(x) = 3$ and $\lim_{x \to 2} g(x) = -2$, evaluate $\lim_{x \to 2} \frac{2f(x)^2 - 3|g(x)|}{f(x) + g(x)}$.`}
        steps={[
          {
            label: 'Check Non-Zero Denominator Condition',
            content: String.raw`By the sum law, $\lim_{x \to 2}[f(x) + g(x)] = 3 + (-2) = 1 \neq 0$, so the quotient law applies validly.`,
          },
          {
            label: 'Distribute Finite Limit Operations',
            content: String.raw`Numerator limit $= 2(3)^2 - 3|-2| = 18 - 6 = 12$. Dividing by $1$ gives $\frac{12}{1} = 12$.`,
          },
        ]}
        answer={String.raw`$12$.`}
      />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Finite limit laws let us break complicated expressions into elementary pieces provided denominator limits don't vanish — and whenever a hypothesis fails, indeterminate simplification or the Squeeze Theorem takes over."
      />
    </div>
  );
};
