import React from 'react';
import { Clock, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { GPCancellationLab } from './GPCancellationLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 05 · Finite Geometric Series
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Sum of Finite Geometric Series
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Shifting a geometric sum by one power of <InlineMath math="r" /> makes every middle term align identically — turning an arbitrarily long finite sum into a clean two-term subtraction.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Telescoping Derivation &amp; Special Ratio Cases
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Write <InlineMath math={String.raw`S_n = a + ar + ar^2 + \cdots + ar^{n-1}`} /> and multiply the entire sum by <InlineMath math="r" />:{' '}
            <InlineMath math={String.raw`rS_n = ar + ar^2 + \cdots + ar^{n-1} + ar^n`} />. Subtracting the second line from the first cancels every intermediate term, leaving <InlineMath math="(1 - r)S_n = a(1 - r^n)" />:
          </p>
          <BlockMath math={String.raw`\boxed{S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1} = \frac{a - rL}{1 - r}} \quad (r \neq 1,\; L = ar^{n-1})`} />
          <p>
            Observe the boundary and power-sum regimes carefully (finite geometric sums exist for <em>every</em> real <InlineMath math="r" />!):
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong className="text-white"><InlineMath math="r = 1" />:</strong> Fraction gives <InlineMath math="0/0" />, so sum constant terms directly: <InlineMath math={String.raw`\boxed{S_n = na}`} />.</li>
            <li><strong className="text-white"><InlineMath math="r = 0" />:</strong> Sequence <InlineMath math={String.raw`a, 0, 0, \dots`} /> gives <InlineMath math={String.raw`\boxed{S_n = a}`} /> for every <InlineMath math={String.raw`n \ge 1`} />.</li>
            <li><strong className="text-white"><InlineMath math="r = -1" />:</strong> Alternating <InlineMath math={String.raw`a - a + a - \cdots`} /> gives <InlineMath math="S_n = a" /> for odd <InlineMath math="n" /> and <InlineMath math="S_n = 0" /> for even <InlineMath math="n" />.</li>
            <li><strong className="text-white">Power Sums &amp; Sub-Ranges:</strong> Notice index shift: <InlineMath math={String.raw`\sum_{k=0}^{n-1} r^k = \frac{1-r^n}{1-r}`} /> whereas <InlineMath math={String.raw`\sum_{k=1}^{n} r^k = \frac{r(1-r^n)}{1-r}`} />, and <InlineMath math={String.raw`\sum_{k=p}^{q} ar^{k-1} = S_q - S_{p-1} = ar^{p-1}\frac{1-r^{q-p+1}}{1-r}`} />.</li>
          </ul>
        </div>
      </section>

      <GPCancellationLab />

      <SolvedExampleCard
        title="Evaluating Finite Geometric Sums with Negative Ratio"
        problem={String.raw`Find the sum of the first $6$ terms of the geometric progression $3, -6, 12, -24, \dots$.`}
        steps={[
          {
            label: 'Identify Parameters & Sign',
            content: String.raw`Here $a = 3$, $r = \frac{-6}{3} = -2 \neq 1$, and $n = 6$. Remember that $(-2)^6 = +64$.`,
          },
          {
            label: 'Apply Finite Sum Formula',
            content: String.raw`$S_6 = \frac{3\big(1 - (-2)^6\big)}{1 - (-2)} = \frac{3(1 - 64)}{3} = 1 - 64 = -63$.`,
          },
        ]}
        answer={String.raw`$S_6 = -63$.`}
        insight="Check: the denominator 1 - (-2) = +3 cancels a = 3 cleanly, while r^6 keeps the exponent 6 (one higher than the last term's exponent 5!)."
      />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Shifted subtraction collapses any finite GP sum into a(1 - rⁿ)/(1 - r) for r ≠ 1 — note the numerator carries exponent n (number of terms), not n-1, while r = 1 immediately reduces to na."
      />
    </div>
  );
};
