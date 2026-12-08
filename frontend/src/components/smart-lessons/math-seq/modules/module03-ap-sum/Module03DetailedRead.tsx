import React from 'react';
import { Clock, Sigma } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { APSeriesPairingLab } from './APSeriesPairingLab';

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
            <Sigma className="w-3.5 h-3.5" />
            Module 03 · Arithmetic Series
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Sum of Finite Arithmetic Series
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Pairing the first term with the last, the second with the second-to-last, and so on collapses a linear progression&apos;s sum into <InlineMath math="n" /> copies of a single constant pair sum <InlineMath math="(a + L)" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Reverse-Pairing &amp; Sigma Derivations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Write <InlineMath math={String.raw`S_n = a + (a+d) + \cdots + (L-d) + L`} /> and rewrite the same sum backward:{' '}
            <InlineMath math={String.raw`S_n = L + (L-d) + \cdots + (a+d) + a`} />. Adding vertically column by column makes{' '}
            <InlineMath math="+d" /> and <InlineMath math="-d" /> cancel at every single step, leaving <InlineMath math="n" /> copies of <InlineMath math="(a + L)" /> regardless of whether <InlineMath math="n" /> is even or odd! Dividing by <InlineMath math="2" /> and substituting <InlineMath math="L = a + (n-1)d" /> yields both forms:
          </p>
          <BlockMath math={String.raw`2S_n = n(a + L) \implies \boxed{S_n = \frac{n}{2}(a + L)} = \boxed{\frac{n}{2}\big[2a + (n-1)d\big]}`} />
          <p>
            Alternatively via sigma linearity,{' '}
            <InlineMath math={String.raw`S_n = \sum_{k=1}^{n}[a + (k-1)d] = na + d\sum_{k=1}^{n}(k-1) = na + d\frac{n(n-1)}{2}`} />. Notice also the mean interpretation: the average of all <InlineMath math="n" /> terms is{' '}
            <InlineMath math={String.raw`\frac{S_n}{n} = \frac{a+L}{2}`} />, and any range sum satisfies <InlineMath math={String.raw`\sum_{k=p}^{q} a_k = S_q - S_{p-1}`} />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Recovering an AP from a Quadratic Partial-Sum Formula
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Whenever <InlineMath math="S_n = An^2 + Bn" /> (no constant term, so <InlineMath math="S_0 = 0" />), subtracting <InlineMath math="S_{n-1}" /> gives:
          </p>
          <BlockMath math={String.raw`a_n = S_n - S_{n-1} = A\big[n^2 - (n-1)^2\big] + B = \boxed{2An + (B - A)} \implies \boxed{a_1 = A + B,\; d = 2A}`} />
          <p>
            For <InlineMath math={String.raw`A \neq 0`} /> this produces a non-constant AP whose common difference is <em>twice</em> the quadratic coefficient (<InlineMath math="2A" />), whereas <InlineMath math="A = 0" /> reduces to a constant AP (<InlineMath math={String.raw`d = 0,\; S_n = na`} />). Also remember: <InlineMath math="S_n = 0" /> only means <InlineMath math="a + L = 0" /> (positive and negative terms balanced), not that all terms vanish!
          </p>
        </div>
      </section>

      <APSeriesPairingLab />

      <SolvedExampleCard
        title="Finding n and Sum of an Arithmetic Series & Recovering from Sₙ"
        problem={String.raw`If the sum of the first $n$ terms of a sequence is $S_n = 3n^2 + 2n$, recover the general term $a_n$, verify it is an AP, and compute $S_{10}$.`}
        steps={[
          {
            label: 'Recover aₙ via Sₙ - Sₙ₋₁',
            content: String.raw`With $A = 3,\; B = 2$: $a_n = S_n - S_{n-1} = (3n^2 + 2n) - [3(n-1)^2 + 2(n-1)] = 6n - 1$ (matches $2An + B - A = 6n - 1$).`,
          },
          {
            label: 'Verify AP & Evaluate S₁₀',
            content: String.raw`Consecutive difference $a_{n+1} - a_n = 6$ is constant with $a_1 = 5$. Directly or via AP formula, $S_{10} = \frac{10}{2}[2(5) + 9(6)] = 5(64) = 320$, matching $3(10)^2 + 2(10) = 320$.`,
          },
        ]}
        answer={String.raw`$a_n = 6n - 1$ (an AP with $a_1 = 5,\; d = 6$) and $S_{10} = 320$.`}
      />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Reversing an AP pairs equal sums (a + L) cleanly into Sₙ = (n/2)(a + L) — which makes Sₙ a quadratic An² + Bn in n, so taking first differences Sₙ - Sₙ₋₁ always recovers aₙ with d = 2A."
      />
    </div>
  );
};
