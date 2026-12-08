import React from 'react';
import { Clock, Wrench } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PiecewiseBuilderLab } from './PiecewiseBuilderLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Wrench className="w-3.5 h-3.5" />
            Module 10 · Discontinuities &amp; Parameter Solving
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Piecewise Functions, Discontinuities &amp; Parameter-Based Continuity
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Synthesize everything in Chapter 10 by classifying breaks into removable vs. non-removable types and solving unknown constants so piecewise branches lock together seamlessly.
        </p>
      </div>

      {/* Section 1: Taxonomy of Discontinuities */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Classification of Discontinuities
        </div>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px] tracking-wider">
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Condition</th>
                <th className="py-3 px-4">Prototype Example</th>
                <th className="py-3 px-4">Repairable by Redefining f(a)?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr>
                <td className="py-3 px-4 font-semibold text-amber-300">Removable (Missing / Misplaced Point)</td>
                <td className="py-3 px-4">
                  <InlineMath math={String.raw`\lim_{x\to a} f(x) = L \in \mathbb{R}`} />, but <InlineMath math="f(a)" /> undefined or <InlineMath math={String.raw`f(a) \neq L`} />
                </td>
                <td className="py-3 px-4">
                  <InlineMath math={String.raw`\frac{x^2-1}{x-1}`} /> at <InlineMath math="1" />
                </td>
                <td className="py-3 px-4 text-emerald-300 font-semibold">Yes: assign <InlineMath math="f(a) = L" /></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-rose-300">Jump (First Kind)</td>
                <td className="py-3 px-4">
                  Both <InlineMath math={String.raw`\text{LHL}, \text{RHL}`} /> finite, but <InlineMath math={String.raw`\text{LHL} \neq \text{RHL}`} />
                </td>
                <td className="py-3 px-4">
                  <InlineMath math={String.raw`\lfloor x \rfloor`} /> at <InlineMath math={String.raw`\mathbb{Z}`} />; <InlineMath math={String.raw`\operatorname{sgn}(x)`} /> at <InlineMath math="0" />
                </td>
                <td className="py-3 px-4 text-rose-300">No (branches sit at distinct heights)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-rose-300">Infinite (Essential)</td>
                <td className="py-3 px-4">
                  At least one one-sided limit is <InlineMath math={String.raw`\pm\infty`} />
                </td>
                <td className="py-3 px-4">
                  <InlineMath math="1/(x-2)" /> at <InlineMath math="2" />
                </td>
                <td className="py-3 px-4 text-rose-300">No (unbounded vertical asymptote)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-rose-300">Oscillatory (Essential)</td>
                <td className="py-3 px-4">
                  One or both sides oscillate infinitely without settling
                </td>
                <td className="py-3 px-4">
                  <InlineMath math={String.raw`\sin(1/x)`} /> at <InlineMath math="0" />
                </td>
                <td className="py-3 px-4 text-rose-300">No (no limiting height exists)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Parameter Continuity Framework */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · How to Solve Parameter Continuity Problems
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A hallmark IISER IAT problem defines a function piecewise around one or two split points <InlineMath math="a" /> using unknown constants <InlineMath math="k, a, b" /> and asks for continuous joining. Follow this invariant 4-step workflow:
          </p>
          <BlockMath
            math={String.raw`\boxed{\text{LHL at } x=a^-} = \boxed{\text{RHL at } x=a^+} = \boxed{f(a)}`}
          />
          <ol className="list-decimal pl-6 space-y-1.5">
            <li><strong className="text-white">Check interior branches first:</strong> Verify each open piece is continuous on its sub-interval (polynomials, trig, exp).</li>
            <li><strong className="text-white">Identify every transition point:</strong> Write down LHL (<InlineMath math={String.raw`x \to a^-`} />), RHL (<InlineMath math={String.raw`x \to a^+`} />), and exact formula value <InlineMath math="f(a)" />.</li>
            <li><strong className="text-white">Equate all three at each boundary:</strong> This yields linear or algebraic equations in the unknown parameters.</li>
            <li><strong className="text-white">Watch for degenerate parameter elimination:</strong> If the joining boundary happens at <InlineMath math="x = 0" /> inside <InlineMath math="kx + b" />, then <InlineMath math={String.raw`k \cdot 0`} /> vanishes, leaving either infinitely many solutions (if <InlineMath math={String.raw`b = \text{RHL}`} />) or zero solutions!</li>
          </ol>
        </div>
      </section>

      <PiecewiseBuilderLab />

      <SolvedExampleCard
        title="Solving Continuity Parameter k for a Piecewise Function"
        problem={String.raw`Find all values of the constant $k$ for which $f(x) = \begin{cases} kx + 1, & x \le 2 \\ x^2 + 3, & x > 2 \end{cases}$ is continuous everywhere on $\mathbb{R}$.`}
        steps={[
          {
            label: 'Confirm continuity away from the split x = 2',
            content: String.raw`For $x < 2$, $f(x) = kx + 1$ is a linear polynomial (continuous everywhere). For $x > 2$, $f(x) = x^2 + 3$ is a quadratic polynomial (continuous everywhere). Thus continuity on $\mathbb{R}$ reduces strictly to continuity at $x = 2$.`,
          },
          {
            label: 'Compute LHL, exact value, and RHL at x = 2',
            content: String.raw`\begin{aligned} \text{LHL} &= \lim_{x \to 2^-} (kx + 1) = 2k + 1, \\ f(2) &= k(2) + 1 = 2k + 1, \\ \text{RHL} &= \lim_{x \to 2^+} (x^2 + 3) = 2^2 + 3 = 7. \end{aligned}`,
          },
          {
            label: 'Enforce LHL = RHL = f(2)',
            content: String.raw`Setting $2k + 1 = 7$ gives $2k = 6$, hence $k = 3$.`,
          },
        ]}
        answer={String.raw`$k = 3$ (the unique parameter aligning both branches smoothly at $(2, 7)$).`}
        insight={String.raw`Check: when $k = 3$, the left branch $3x + 1$ reaches $3(2)+1 = 7 = f(2)$ and meets the right branch $x^2 + 3$ at $7$.`}
      />

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Discontinuities divide into removable (repairable single-point defects where finite LHL = RHL exists) and non-removable (jump, infinite, oscillatory). Parameter continuity locks boundary limits to the assigned value — completing our rigorous foundation before Differentiation."
      />
    </div>
  );
};
