import React from 'react';
import { Clock, Infinity as InfinityIcon, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { InfiniteGPConvergenceLab } from './InfiniteGPConvergenceLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <InfinityIcon className="w-3.5 h-3.5" />
            Module 06 · Infinite Geometric Series
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Infinity and Convergence — Understanding the Sum of an Infinite Geometric Series
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          You can never actually add infinitely many numbers one by one — instead, the sum of an infinite series is rigorously defined as the <em>limiting value</em> of its partial sums <InlineMath math={String.raw`S_1, S_2, S_3, \dots`} /> as <InlineMath math={String.raw`n \to \infty`} />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Convergence iff <InlineMath math="|r| &lt; 1" />, Derivation of <InlineMath math={String.raw`S_\infty = \frac{a}{1-r}`} />, and Remainder <InlineMath math="R_n" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Start from the exact finite formula for <InlineMath math={String.raw`r \neq 1`} />: <InlineMath math={String.raw`S_n = \frac{a(1 - r^n)}{1 - r}`} />. Taking{' '}
            <InlineMath math={String.raw`n \to \infty`} />, for any non-zero first term <InlineMath math={String.raw`a \neq 0`} />,{' '}
            <InlineMath math={String.raw`r^n \to 0`} /> if and only if <InlineMath math="-1 &lt; r &lt; 1" /> (<InlineMath math="|r| &lt; 1" />):
          </p>
          <BlockMath math={String.raw`S_\infty = \lim_{n\to\infty} S_n = \lim_{n\to\infty}\frac{a(1 - r^n)}{1 - r} = \boxed{\frac{a}{1 - r}} \qquad (|r| < 1)`} />
          <p>
            When <InlineMath math="0 &lt; r &lt; 1" /> (like <InlineMath math={String.raw`\frac12 + \frac14 + \frac18 + \cdots = 1`} />), partial sums climb steadily toward <InlineMath math={String.raw`S_\infty`} />. When{' '}
            <InlineMath math="-1 &lt; r &lt; 0" /> (like <InlineMath math={String.raw`1 - \frac12 + \frac14 - \frac18 + \cdots = \frac23`} />), terms alternate in sign and partial sums zig-zag above and below <InlineMath math={String.raw`S_\infty`} /> with shrinking amplitude!
          </p>
          <p>
            Subtracting the finite sum from the limit isolates the exact <strong className="text-white">truncation remainder</strong> after{' '}
            <InlineMath math="n" /> terms:
          </p>
          <BlockMath math={String.raw`\boxed{R_n = S_\infty - S_n = \frac{a r^n}{1 - r}}, \qquad |R_n| = \frac{|a||r|^n}{1 - r} \quad (|r| < 1)`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Divergence, Necessary Condition <InlineMath math={String.raw`a_n \to 0`} />, and Recurring Decimals
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math={String.raw`a \neq 0`} />, if <InlineMath math="r = 1" /> then <InlineMath math={String.raw`S_n = na \to \pm\infty`} />; if{' '}
            <InlineMath math="r = -1" /> then <InlineMath math="S_n" /> oscillates endlessly between <InlineMath math="a" /> and{' '}
            <InlineMath math="0" />; if <InlineMath math="|r| &gt; 1" /> then <InlineMath math={String.raw`|a_n| \to \infty`} />. Notice also that if any series converges (<InlineMath math={String.raw`S_n \to S`} />), then <InlineMath math={String.raw`a_n = S_n - S_{n-1} \to S - S = 0`} /> is a{' '}
            <strong className="text-white">necessary</strong> condition — though <em>not sufficient</em> in general (as Module 01&apos;s harmonic series <InlineMath math={String.raw`\sum 1/n`} /> famously illustrates).
          </p>
          <p>
            Finally, any purely recurring <InlineMath math="k" />-digit decimal <InlineMath math={String.raw`0.\overline{B}`} /> is an infinite GP with first term{' '}
            <InlineMath math="B / 10^k" /> and common ratio <InlineMath math="10^{-k} &lt; 1" />:
          </p>
          <BlockMath math={String.raw`0.\overline{B} = \frac{B}{10^k} + \frac{B}{10^{2k}} + \cdots = \frac{B/10^k}{1 - 10^{-k}} = \boxed{\frac{B}{10^k - 1}}`} />
        </div>
      </section>

      <InfiniteGPConvergenceLab />

      <SolvedExampleCard
        title="Converting a Recurring Decimal via Infinite GP Formula"
        problem={String.raw`Express the repeating decimal $0.\overline{27} = 0.272727\dots$ as a reduced rational fraction using an infinite geometric series, and check $S_3$ and remainder $R_3$.`}
        steps={[
          {
            label: 'Expand as a Convergent Infinite GP',
            content: String.raw`Write $0.272727\dots = \frac{27}{100} + \frac{27}{100^2} + \frac{27}{100^3} + \cdots$, where $a = \frac{27}{100}$ and $r = \frac{1}{100}$ ($|r| = 0.01 < 1$).`,
          },
          {
            label: 'Evaluate S∞ & Truncation Remainder R₃',
            content: String.raw`$S_\infty = \frac{27/100}{1 - 1/100} = \frac{27}{99} = \frac{3}{11}$. After $3$ blocks ($0.272727$), remainder is $R_3 = \frac{a r^3}{1-r} = \frac{3}{11} \times 10^{-6} \approx 2.727 \times 10^{-7}$.`,
          },
        ]}
        answer={String.raw`$0.\overline{27} = \frac{27}{99} = \frac{3}{11}$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>Convergence requires <InlineMath math="|r| &lt; 1" /> (i.e. <InlineMath math="-1 &lt; r &lt; 1" />), NEVER merely <InlineMath math="r &lt; 1" /> (e.g. <InlineMath math="r = -2" /> diverges!).</li>
          <li>Never plug <InlineMath math="r = 2" /> or <InlineMath math="r = -1" /> into <InlineMath math={String.raw`\frac{a}{1-r}`} /> — bounded oscillation (<InlineMath math={String.raw`S_n \in \{a, 0\}`} />) is still divergence!</li>
          <li>The truncation remainder <InlineMath math={String.raw`R_n = \frac{ar^n}{1-r}`} /> differs from the next term <InlineMath math="a_{n+1} = ar^n" /> by the factor <InlineMath math="1/(1-r)" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="An infinite geometric series converges to a/(1 - r) if and only if |r| < 1 (or a = 0), with truncation error Rₙ = arⁿ/(1 - r) decaying exponentially — whereas |r| ≥ 1 diverges without any finite sum."
      />
    </div>
  );
};
