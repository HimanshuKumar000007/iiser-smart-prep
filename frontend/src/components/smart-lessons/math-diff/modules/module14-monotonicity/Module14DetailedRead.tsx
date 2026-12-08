import React from 'react';
import { Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { MonotonicityExplorerLab } from './MonotonicityExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module14DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Module 14 • Monotonicity (Increasing &amp; Decreasing)
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Monotonicity — Understanding Function Behaviour Through Derivative Signs
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          The sign of <InlineMath math="f'(x)" /> governs whether a curve climbs or falls across an interval — provided we partition cleanly at zeros, undefined derivative points, and domain exclusions.
        </p>
      </div>

      {/* Section 01: Strict vs Weak Monotonicity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Strict vs. Weak Monotonicity &amp; Derivative Sign Tests
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            On an interval <InlineMath math="I" />, <InlineMath math="f" /> is <strong className="text-white">strictly increasing</strong> if <InlineMath math={String.raw`x_1 < x_2 \implies f(x_1) < f(x_2)`} /> (<strong className="text-white">strictly decreasing</strong> if <InlineMath math="f(x_1) > f(x_2)" />). Replacing strict inequalities with <InlineMath math={String.raw`\le`} /> or <InlineMath math={String.raw`\ge`} /> allows flat constant plateaus (<strong className="text-white">nondecreasing / nonincreasing</strong>).
          </p>
          <p>
            Suppose <InlineMath math="f" /> is continuous on <InlineMath math="[a, b]" /> and differentiable on <InlineMath math="(a, b)" />. By Lagrange&apos;s Mean Value Theorem, for any <InlineMath math="x_1 < x_2" /> in that interval there exists <InlineMath math={String.raw`c \in (x_1, x_2)`} /> with <InlineMath math="f(x_2) - f(x_1) = f'(c)(x_2 - x_1)" />. Thus:
          </p>
          <BlockMath
            math={String.raw`\boxed{f'(x) > 0 \text{ on } (a,b) \implies f \text{ strictly increasing}}, \qquad \boxed{f'(x) < 0 \text{ on } (a,b) \implies f \text{ strictly decreasing}},`}
          />
          <p>
            and similarly <InlineMath math={String.raw`f'(x) \ge 0`} /> gives nondecreasing, <InlineMath math={String.raw`f'(x) \le 0`} /> gives nonincreasing, and <InlineMath math={String.raw`f'(x) \equiv 0`} /> throughout a connected interval proves <InlineMath math="f" /> is constant there.
          </p>
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-4 text-sm text-amber-100">
            <strong className="text-amber-300">Converse Warning — Isolated Derivative Zeros:</strong> A strictly increasing differentiable function does <em>not</em> need <InlineMath math="f'(x) > 0" /> everywhere! For <InlineMath math="f(x) = x^3" />, <InlineMath math="f'(x) = 3x^2" /> vanishes at <InlineMath math="x = 0" />, yet <InlineMath math="x^3" /> is strictly increasing across all of <InlineMath math={String.raw`\mathbb{R}`} />.
          </div>
        </div>
      </section>

      {/* Section 02: Interval Procedure + Common Cubic x^3 - 3x + Disconnected Domains */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Sign Charts on f(x) = x³ − 3x &amp; Disconnected Domains
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            To find monotonicity intervals: (1) find the domain, (2) compute <InlineMath math="f'(x)" />, (3) locate zeros <InlineMath math="f'(x)=0" />, undefined points, and domain exclusions, (4) test each resulting sub-interval. Using our running cubic <InlineMath math="f(x) = x^3 - 3x" /> (<InlineMath math="f'(x) = 3(x-1)(x+1)" />), the sign chart splits at <InlineMath math="-1" /> and <InlineMath math="1" />:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px]">
                  <th className="py-2.5 px-4">Interval</th>
                  <th className="py-2.5 px-4">Sign of f&apos;(x) = 3(x−1)(x+1)</th>
                  <th className="py-2.5 px-4">Behaviour of f(x) = x³ − 3x</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`(-\infty, -1)`} /></td><td className="py-2.5 px-4 text-emerald-300 font-bold">Positive (+)</td><td className="py-2.5 px-4">Strictly Increasing</td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math="(-1, 1)" /></td><td className="py-2.5 px-4 text-rose-300 font-bold">Negative (−)</td><td className="py-2.5 px-4">Strictly Decreasing</td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`(1, \infty)`} /></td><td className="py-2.5 px-4 text-emerald-300 font-bold">Positive (+)</td><td className="py-2.5 px-4">Strictly Increasing</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong className="text-white">Disconnected Domain Subtlety:</strong> For <InlineMath math="f(x) = 1/x" />, <InlineMath math="f'(x) = -1/x^2 &lt; 0" /> on both <InlineMath math={String.raw`(-\infty, 0)`} /> and <InlineMath math={String.raw`(0, \infty)`} />, so <InlineMath math="1/x" /> is strictly decreasing separately on each component — NOT globally across <InlineMath math={String.raw`\mathbb{R}\setminus\{0\}`} /> (since <InlineMath math="-1 &lt; 1" /> yet <InlineMath math="f(-1)=-1 &lt; 1 = f(1)" />!).
          </p>
        </div>
      </section>

      <MonotonicityExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li><InlineMath math="f'(x) &gt; 0" /> has nothing to do with <InlineMath math="f(x) &gt; 0" />: a negative function climbing toward zero is still strictly increasing.</li>
          <li>Never merge intervals separated by a vertical asymptote or excluded domain point (<InlineMath math={String.raw`(-\infty, 0)`} /> vs <InlineMath math={String.raw`(0, \infty)`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={13}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Derivative sign charts partition the true domain at zeros, nondifferentiable points, and exclusions — revealing where f rises (f' > 0), falls (f' < 0), or passes an isolated flat tangent (x³)."
      />
    </div>
  );
};
