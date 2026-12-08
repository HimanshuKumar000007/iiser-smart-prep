import React from 'react';
import { Clock, Calculator } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AlgebraicLimitSolverLab } from './AlgebraicLimitSolverLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Calculator className="w-3.5 h-3.5" />
            Module 04 · Algebraic Limit Techniques
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Algebraic Limit Techniques — Substitution, Factorization and Rationalization
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Always test direct substitution first: polynomials and non-zero denominator rationals evaluate immediately, while <InlineMath math="0/0" /> expressions expose hidden zero factors that cancel algebraically inside the punctured neighbourhood.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Substitution, Factorization, Difference-of-Powers &amp; Rationalization
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            By Module 03&apos;s sum and product laws, every polynomial satisfies <InlineMath math={String.raw`\lim_{x\to a} P(x) = P(a)`} />, and every rational function satisfies{' '}
            <InlineMath math={String.raw`\lim_{x\to a} \frac{P(x)}{Q(x)} = \frac{P(a)}{Q(a)}`} /> whenever <InlineMath math={String.raw`Q(a) \neq 0`} />. When <InlineMath math="0/0" /> occurs (<InlineMath math="P(a) = Q(a) = 0" />), cancel the shared <InlineMath math="(x - a)" /> factor in the punctured neighbourhood <InlineMath math={String.raw`x \neq a`} />:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\frac{x^n - a^n}{x - a} &= x^{n-1} + x^{n-2}a + \cdots + a^{n-1} \implies \boxed{\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}} \;\;(n \in \mathbb{N}), \\
\frac{\sqrt{x} - \sqrt{a}}{x - a} &= \frac{(\sqrt{x}-\sqrt{a})(\sqrt{x}+\sqrt{a})}{(x-a)(\sqrt{x}+\sqrt{a})} = \frac{1}{\sqrt{x}+\sqrt{a}} \implies \boxed{\lim_{x \to a}\frac{\sqrt{x}-\sqrt{a}}{x - a} = \frac{1}{2\sqrt{a}}} \;\;(a > 0)
\end{aligned}`} />
          <p>
            (Notice <InlineMath math="n a^{n-1}" /> is proved purely algebraically here without invoking derivatives, and <InlineMath math="a = 0" /> in the square-root limit yields <InlineMath math={String.raw`\lim_{x\to 0^+} 1/\sqrt{x} = +\infty`} />!)
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Rational Limits at <InlineMath math={String.raw`\pm\infty`} /> &amp; Radical Sign Discipline (<InlineMath math={String.raw`\sqrt{x^2} = |x|`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Dividing numerator degree <InlineMath math="m" /> and denominator degree <InlineMath math="n" /> by <InlineMath math="x^n" /> establishes three regimes as <InlineMath math={String.raw`x \to \pm\infty`} />:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong className="text-white"><InlineMath math="m &lt; n" />:</strong> limit is <InlineMath math="0" />.</li>
            <li><strong className="text-white"><InlineMath math="m = n" />:</strong> limit equals the ratio of leading coefficients <InlineMath math="a_m / b_n" />.</li>
            <li><strong className="text-white"><InlineMath math="m &gt; n" />:</strong> diverges to <InlineMath math={String.raw`+\infty`} /> or <InlineMath math={String.raw`-\infty`} /> according to the sign of <InlineMath math="(a_m/b_n) x^{m-n}" />.</li>
          </ul>
          <p>
            With even roots as <InlineMath math={String.raw`x \to -\infty`} />, remember <InlineMath math={String.raw`\sqrt{x^2} = |x| = -x`} /> (not <InlineMath math="+x" />!), so <InlineMath math={String.raw`\lim_{x\to -\infty} \frac{\sqrt{x^2+1}}{x} = \lim_{x\to -\infty} \frac{-x\sqrt{1 + 1/x^2}}{x} = -1`} />!
          </p>
        </div>
      </section>

      <AlgebraicLimitSolverLab />

      <SolvedExampleCard
        title="Simplifying a Radical 0/0 Limit by Conjugate Rationalization"
        problem={String.raw`Evaluate $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ and explain the graph at $x = 4$.`}
        steps={[
          {
            label: 'Check Substitution Form & Domain',
            content: String.raw`Domain is $[0, \infty) \setminus \{4\}$. Substituting $x = 4$ gives $\frac{2 - 2}{4 - 4} = \frac{0}{0}$ (indeterminate).`,
          },
          {
            label: 'Rationalize the Numerator',
            content: String.raw`Multiply numerator and denominator by $(\sqrt{x} + 2)$: for $x \neq 4$, $\frac{(\sqrt{x}-2)(\sqrt{x}+2)}{(x-4)(\sqrt{x}+2)} = \frac{x - 4}{(x-4)(\sqrt{x}+2)} = \frac{1}{\sqrt{x}+2}$.`,
          },
        ]}
        answer={String.raw`$\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4} = \frac{1}{\sqrt{4} + 2} = \frac{1}{4}$ (graph has a removable hole at $(4, 1/4)$).`}
      />

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Direct substitution solves determinate limits instantly; 0/0 holes cancel via factoring or conjugates without restoring excluded domain points, while ±∞ rational limits follow leading degree ratios (keeping √x² = |x|)."
      />
    </div>
  );
};
