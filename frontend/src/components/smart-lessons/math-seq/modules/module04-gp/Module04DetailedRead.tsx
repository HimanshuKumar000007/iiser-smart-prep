import React from 'react';
import { Clock, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { GPExplorerLab } from './GPExplorerLab';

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
            <Zap className="w-3.5 h-3.5" />
            Module 04 · Constant Multipliers
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Geometric Progressions and General Terms
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Replace additive steps with a constant multiplier <InlineMath math="r" /> and sequences shift from straight lines to exponential growth, decay, or sign-flipping oscillation.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Definition, General Term &amp; All Seven Ratio Regimes
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Recursively, a <strong className="text-white">geometric progression (GP)</strong> satisfies{' '}
            <InlineMath math="a_{n+1} = r a_n" /> starting from <InlineMath math="a_1 = a" /> (when terms are non-zero,{' '}
            <InlineMath math={String.raw`r = \frac{a_{n+1}}{a_n}`} />). Reaching index <InlineMath math="n" /> requires{' '}
            <InlineMath math="n - 1" /> multiplications:
          </p>
          <BlockMath math={String.raw`\boxed{a_n = a r^{n-1}}, \qquad \boxed{\frac{a_n}{a_m} = r^{n-m}} \quad (a, r \neq 0)`} />
          <p>
            If <InlineMath math="r = 0" />, the recursive rule cleanly produces <InlineMath math={String.raw`a, 0, 0, \dots`} /> without invoking an ambiguous <InlineMath math="0^0" /> symbol. Crucially, the sign of{' '}
            <InlineMath math="a" /> also affects ordering (for <InlineMath math={String.raw`a &lt; 0,\; r &gt; 1`} />, terms become more negative and strictly decrease!):
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full text-left text-xs sm:text-sm text-[#CAD4E5]">
              <thead className="bg-white/[0.04] text-cyan-300 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="px-4 py-2.5">Regime of r</th>
                  <th className="px-4 py-2.5">Qualitative Behaviour (a ≠ 0)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr><td className="px-4 py-2 font-mono text-white">r &gt; 1</td><td className="px-4 py-2">Exponential growth in magnitude (increasing if a &gt; 0)</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">0 &lt; r &lt; 1</td><td className="px-4 py-2">Monotonic decay toward 0</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">r = 1</td><td className="px-4 py-2">Constant sequence (a, a, a, … — simultaneously an AP with d = 0!)</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">r = 0</td><td className="px-4 py-2">First term a, followed exclusively by zeros</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">r = -1</td><td className="px-4 py-2">Alternates between a and -a with constant magnitude</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">-1 &lt; r &lt; 0</td><td className="px-4 py-2">Alternates in sign while decaying toward 0</td></tr>
                <tr><td className="px-4 py-2 font-mono text-white">r &lt; -1</td><td className="px-4 py-2">Alternates in sign while growing unboundedly in magnitude</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Consecutive Terms, Positive Geometric Means &amp; Growth Laws
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Three consecutive non-zero GP terms can be written symmetrically as <InlineMath math={String.raw`\frac{a}{r},\; a,\; ar`} />, and any three GP terms <InlineMath math="x, y, z" /> satisfy <InlineMath math="y^2 = xz" />. Inserting <InlineMath math="m" /> <strong className="text-white">positive geometric means</strong> between positive numbers <InlineMath math="A" /> and <InlineMath math="B" /> spans <InlineMath math="m + 1" /> multiplicative jumps (<InlineMath math="B = Ar^{m+1}" />):
          </p>
          <BlockMath math={String.raw`\boxed{r = \left(\frac{B}{A}\right)^{1/(m+1)}}, \qquad G_k = A r^k \quad (1 \le k \le m), \qquad A_n = A_0(1+g)^n`} />
          <p>
            Notice how compound growth <InlineMath math="A_n = A_0(1+g)^n" /> indexes time from <InlineMath math="n = 0" />, whereas standard sequence indexing starts at <InlineMath math="n = 1" /> with exponent <InlineMath math="n - 1" />.
          </p>
        </div>
      </section>

      <GPExplorerLab />

      <SolvedExampleCard
        title="Recovering a GP — Respecting Multiple Roots on Even Gaps"
        problem={String.raw`In a GP with real terms, $a_2 = 6$ and $a_4 = 54$. Find all possible values of the common ratio $r$ and the corresponding progressions.`}
        steps={[
          {
            label: 'Equate Ratio via Index Difference',
            content: String.raw`$\frac{a_4}{a_2} = r^{4-2} \implies r^2 = \frac{54}{6} = 9$. Because $n - m = 2$ is even, both real roots apply: $r = +3$ or $r = -3$.`,
          },
          {
            label: 'Compute First Term for Each Branch',
            content: String.raw`If $r = 3$: $a = \frac{a_2}{r} = 2$, yielding $2, 6, 18, 54, \dots$. If $r = -3$: $a = \frac{6}{-3} = -2$, yielding $-2, 6, -18, 54, \dots$.`,
          },
        ]}
        answer={String.raw`$r = \pm 3$: either $2, 6, 18, 54, \dots$ or $-2, 6, -18, 54, \dots$.`}
        insight="Never discard negative roots automatically when n - m is even unless the problem specifies positive terms!"
      />

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every GP scales multiplicatively via aₙ = arⁿ⁻¹; negative ratios oscillate, |r| < 1 shrinks toward zero, and even index separations admit ± real ratio roots."
      />
    </div>
  );
};
