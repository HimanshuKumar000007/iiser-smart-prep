import React from 'react';
import { Clock, Boxes, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SpecialSeriesProofLab } from './SpecialSeriesProofLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module08DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Boxes className="w-3.5 h-3.5" />
            Module 08 · Special Series &amp; Chapter Synthesis
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Summation of Natural Numbers, Squares and Cubes
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Beyond arithmetic and geometric progressions, telescoping algebraic identities and nested geometric decompositions unlock exact closed-form formulas for <InlineMath math={String.raw`\sum k`} />, <InlineMath math={String.raw`\sum k^2`} />, <InlineMath math={String.raw`\sum k^3`} />, and any polynomial summand.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Natural Numbers &amp; Full Telescoping Derivation of Squares (<InlineMath math={String.raw`\sum k^2`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">1. First <InlineMath math="n" /> Natural Numbers:</strong> Arranging <InlineMath math={String.raw`1 + 2 + \cdots + n`} /> as a staircase and flipping a second copy alongside builds an exact <InlineMath math={String.raw`n \times (n+1)`} /> rectangle, so:
          </p>
          <BlockMath math={String.raw`\boxed{\sum_{k=1}^{n} k = \frac{n(n+1)}{2}}`} />
          <p>
            <strong className="text-white">2. Sum of Squares (<InlineMath math={String.raw`S_2 = 1^2 + 2^2 + \cdots + n^2`} />):</strong> Start from the cubic difference identity <InlineMath math="(k+1)^3 - k^3 = 3k^2 + 3k + 1" /> and sum from <InlineMath math="k = 1" /> to <InlineMath math="n" />. Every interior cube cancels on the left, leaving <InlineMath math="(n+1)^3 - 1" />:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
(n+1)^3 - 1 &= 3\sum_{k=1}^{n} k^2 + 3\sum_{k=1}^{n} k + n = 3S_2 + \frac{3n(n+1)}{2} + n \\
3S_2 &= (n+1)^3 - (n+1) - \frac{3n(n+1)}{2} = \frac{(n+1)\big[2(n+1)^2 - 2 - 3n\big]}{2} \\
3S_2 &= \frac{(n+1)(2n^2 + n)}{2} = \frac{n(n+1)(2n+1)}{2} \implies \boxed{\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}}
\end{aligned}`} />
          <p>
            Checking via mathematical induction: base <InlineMath math="n=1" /> gives <InlineMath math="1(2)(3)/6 = 1" />; assuming <InlineMath math="n=m" /> and adding <InlineMath math="(m+1)^2" /> factors out <InlineMath math="(m+1)/6" /> cleanly to yield <InlineMath math="(m+1)(m+2)(2m+3)/6" />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Triangular-Square Proof of Cubes (<InlineMath math={String.raw`\sum k^3`} />), Odd/Even Sums &amp; Linearity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Define the <InlineMath math="k" />-th triangular number <InlineMath math={String.raw`T_k = \frac{k(k+1)}{2}`} /> (with <InlineMath math="T_0 = 0" />). Notice immediately that{' '}
            <InlineMath math="T_k - T_{k-1} = k" /> and <InlineMath math="T_k + T_{k-1} = k^2" />. Multiplying them gives a difference of squares equal to <InlineMath math="k^3" /> — which geometrically is the L-shaped area added between nested squares of side <InlineMath math="T_{k-1}" /> and <InlineMath math="T_k" />:
          </p>
          <BlockMath math={String.raw`T_k^2 - T_{k-1}^2 = (T_k - T_{k-1})(T_k + T_{k-1}) = k \cdot k^2 = k^3 \implies \boxed{\sum_{k=1}^{n} k^3 = T_n^2 - T_0^2 = \left[\frac{n(n+1)}{2}\right]^2 = \left(\sum_{k=1}^n k\right)^2}`} />
          <p>
            Combining AP sums and summation linearity produces four indispensable workhorse identities (while range sums satisfy{' '}
            <InlineMath math={String.raw`\sum_{k=p}^q f(k) = \sum_{k=1}^q f(k) - \sum_{k=1}^{p-1} f(k)`} />):
          </p>
          <BlockMath math={String.raw`\sum_{k=1}^{n}(2k-1) = n^2, \qquad \sum_{k=1}^{n} 2k = n(n+1), \qquad \sum_{k=1}^{n}(Ak^2+Bk+C) = A\frac{n(n+1)(2n+1)}{6} + B\frac{n(n+1)}{2} + Cn`} />
          <p>
            As a direct application, <InlineMath math={String.raw`\sum_{k=1}^n k(k+1) = \sum k^2 + \sum k = \frac{n(n+1)(n+2)}{3}`} /> and <InlineMath math={String.raw`\sum_{k=1}^n k(k-1) = \frac{n(n+1)(n-1)}{3}`} />.
          </p>
        </div>
      </section>

      <SpecialSeriesProofLab />

      <SolvedExampleCard
        title="Evaluating a Polynomial Sum via Linearity"
        problem={String.raw`Evaluate $\sum_{k=1}^{5} (2k^2 + 3k + 1)$ using special-series linearity, and verify against direct addition.`}
        steps={[
          {
            label: 'Split Using Summation Linearity',
            content: String.raw`$\sum_{k=1}^{5}(2k^2+3k+1) = 2\sum_{k=1}^{5}k^2 + 3\sum_{k=1}^{5}k + \sum_{k=1}^{5}1$.`,
          },
          {
            label: 'Substitute Closed-Form Sums at n = 5',
            content: String.raw`$\sum k^2 = \frac{5(6)(11)}{6} = 55$, $\sum k = \frac{5(6)}{2} = 15$, and $\sum 1 = 5$. Thus $2(55) + 3(15) + 5 = 110 + 45 + 5 = 160$.`,
          },
        ]}
        answer={String.raw`$160$ (direct terms $6 + 15 + 28 + 45 + 66 = 160$).`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li><InlineMath math={String.raw`\sum k^2`} /> is NOT <InlineMath math={String.raw`(\sum k)^2`} /> — squaring the triangular sum yields the sum of <em>cubes</em>, and only for consecutive integers starting at <InlineMath math="1" />.</li>
          <li>The sum of the first <InlineMath math="n" /> odd natural numbers is <InlineMath math="n^2" />, whereas the sum of the first <InlineMath math="n" /> even natural numbers is <InlineMath math="n(n+1)" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chapter 09 complete: Sequences → Partial Sums (aₙ = Sₙ - Sₙ₋₁) → APs & Gauss Pairing → GPs & Cancellation → Infinite Convergence (|r| < 1) → AM ≥ GM Semicircle Proofs → Special Series Telescoping Identities."
      />
    </div>
  );
};
