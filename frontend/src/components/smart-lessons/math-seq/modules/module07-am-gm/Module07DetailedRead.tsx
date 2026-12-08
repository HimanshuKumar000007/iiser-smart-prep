import React from 'react';
import { Clock, Scale, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AMGMStudioLab } from './AMGMStudioLab';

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
            <Scale className="w-3.5 h-3.5" />
            Module 07 · Means &amp; Inequality Proofs
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Arithmetic Mean, Geometric Mean and AM–GM Relation
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          The Arithmetic Mean captures additive balance (<InlineMath math="a, A, b" /> in AP), while the Geometric Mean captures multiplicative balance (<InlineMath math="a, G, b" /> in GP) — and one of mathematics&apos; most versatile inequalities guarantees <InlineMath math={String.raw`A \ge G`} /> for all nonnegative numbers.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Definitions plus Algebraic &amp; Semicircle Proofs of AM ≥ GM
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For numbers <InlineMath math="a, b" />, their <strong className="text-white">Arithmetic Mean</strong> is{' '}
            <InlineMath math={String.raw`A = \frac{a+b}{2}`} /> (extending to <InlineMath math={String.raw`A = \frac1n \sum_{k=1}^n a_k`} />). For nonnegative numbers <InlineMath math={String.raw`a, b \ge 0`} />, the{' '}
            <strong className="text-white">Geometric Mean</strong> is <InlineMath math={String.raw`G = \sqrt{ab}`} /> (extending for positive values to{' '}
            <InlineMath math={String.raw`G = (a_1a_2\cdots a_n)^{1/n}`} />).
          </p>
          <p>
            <strong className="text-white">Proof 1 (Perfect Square):</strong> Because <InlineMath math={String.raw`a, b \ge 0`} />, real square roots exist, and every real square is nonnegative:
          </p>
          <BlockMath math={String.raw`(\sqrt{a} - \sqrt{b})^2 \ge 0 \implies a + b - 2\sqrt{ab} \ge 0 \implies \boxed{\frac{a + b}{2} \ge \sqrt{ab}}, \qquad A = G \iff a = b`} />
          <p>
            <strong className="text-white">Proof 2 (Difference of Squares):</strong>{' '}
            <InlineMath math={String.raw`A^2 - G^2 = \left(\frac{a+b}{2}\right)^2 - ab = \frac{(a-b)^2}{4} \ge 0`} /> (since <InlineMath math={String.raw`A, G \ge 0 \implies A \ge G`} />).
          </p>
          <p>
            <strong className="text-white">Proof 3 (Semicircle Altitude Construction):</strong> Draw a diameter <InlineMath math="AB" /> split at <InlineMath math="C" /> into lengths <InlineMath math="AC = a" /> and <InlineMath math="CB = b" />, so the radius is <InlineMath math={String.raw`R = \frac{a+b}{2} = A`} />. Erect a perpendicular from <InlineMath math="C" /> to meet the semicircle at <InlineMath math="P" />. By Thales&apos; theorem, <InlineMath math={String.raw`\angle APB = 90^\circ`} />, so right-triangle similarity (<InlineMath math={String.raw`\triangle ACP \sim \triangle PCB`} />) gives <InlineMath math={String.raw`CP^2 = AC \cdot CB = ab \implies CP = \sqrt{ab} = G`} />. Since a vertical segment inside a circle cannot exceed its radius, <InlineMath math={String.raw`G \le A`} /> with equality iff <InlineMath math="C" /> sits at the circle&apos;s center (<InlineMath math="a = b" />)!
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Optimization Corollaries &amp; General <InlineMath math="n" />-Variable Extension
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            More generally (enrichment, proved via Cauchy forward–backward induction rather than the 2-variable square), any nonnegative <InlineMath math={String.raw`a_1, \dots, a_n`} /> satisfy{' '}
            <InlineMath math={String.raw`\frac{a_1+\cdots+a_n}{n} \ge (a_1\cdots a_n)^{1/n}`} /> with equality iff <InlineMath math={String.raw`a_1 = \cdots = a_n`} />. For optimization with positive variables:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
x + y = s \implies &\; xy \le \frac{s^2}{4} \quad (\text{max at } x = y = s/2), \\
xy = p \implies &\; x + y \ge 2\sqrt{p} \quad (\text{min at } x = y = \sqrt{p}), \\
x > 0 \implies &\; \boxed{x + \frac{1}{x} \ge 2} \quad (\text{equality at } x = 1).
\end{aligned}`} />
        </div>
      </section>

      <AMGMStudioLab />

      <SolvedExampleCard
        title="Finding Minimum Sum & Reciprocal Optimization via AM–GM"
        problem={String.raw`Find the minimum value of $f(x) = 4x + \frac{9}{x}$ for $x > 0$, and determine the exact value of $x$ where this minimum occurs.`}
        steps={[
          {
            label: 'Identify Positive Terms Whose Product Cancels x',
            content: String.raw`Because $x > 0$, both $4x > 0$ and $\frac{9}{x} > 0$, so AM $\ge$ GM applies legally.`,
          },
          {
            label: 'Apply AM ≥ GM and Equality Condition',
            content: String.raw`$\frac{4x + 9/x}{2} \ge \sqrt{4x \cdot \frac{9}{x}} = \sqrt{36} = 6 \implies 4x + \frac{9}{x} \ge 12$. Equality holds iff $4x = \frac{9}{x} \implies x^2 = \frac{9}{4} \implies x = \frac{3}{2}$ (taking positive root since $x > 0$).`,
          },
        ]}
        answer={String.raw`Minimum value is $12$, attained at $x = \frac{3}{2}$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>Never apply <InlineMath math={String.raw`x + \frac{1}{x} \ge 2`} /> to negative <InlineMath math="x" /> (e.g. for <InlineMath math="x = -1" />, <InlineMath math="-1 + (-1) = -2 &lt; 2" />!).</li>
          <li>Always verify equality (<InlineMath math="a = b" />) is actually reachable under any problem constraints before claiming an extremum.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="AM ≥ GM holds for all nonnegative real numbers — proved both algebraically via (√a - √b)² ≥ 0 and geometrically inside a semicircle — yielding instant calculus-free bounds whenever a sum or product is constrained."
      />
    </div>
  );
};
