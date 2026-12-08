import React from 'react';
import { Clock, BarChart3, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { RiemannSumStudioLab } from './RiemannSumStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <BarChart3 className="w-3.5 h-3.5" />
            Module 11 • Definite Integrals &amp; Riemann Sums
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          From Finite Sums to Continuous Accumulation — The Meaning of Definite Integration
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Curved regions resist static polygon formulas — until we slice <InlineMath math="[a, b]" /> into <InlineMath math="n" /> narrow vertical strips of width <InlineMath math={String.raw`\Delta x`} /> and pass to the limit <InlineMath math={String.raw`n \to \infty`} />.
        </p>
      </div>

      {/* Section 01: Partitions, Riemann Sums & Definite Limit */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Uniform Partitions &amp; Left / Right / Midpoint Sums
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Subdividing <InlineMath math="[a, b]" /> into <InlineMath math="n" /> equal subintervals of width <InlineMath math={String.raw`\Delta x = \frac{b-a}{n}`} /> at grid nodes <InlineMath math={String.raw`x_k = a + k\Delta x`} /> defines:
          </p>
          <BlockMath
            math={String.raw`L_n = \sum_{k=0}^{n-1} f(x_k)\,\Delta x, \qquad R_n = \sum_{k=1}^{n} f(x_k)\,\Delta x, \qquad M_n = \sum_{k=1}^{n} f\!\left(a + \left(k-\tfrac{1}{2}\right)\Delta x\right)\Delta x.`}
          />
          <p>
            When <InlineMath math="f" /> is continuous (or bounded with isolated jumps), all Riemann sums with sample points <InlineMath math={String.raw`x_k^* \in [x_{k-1}, x_k]`} /> converge as <InlineMath math={String.raw`n \to \infty`} /> to the <strong className="text-white">definite integral</strong> (invariant under renaming dummy variable <InlineMath math={String.raw`x \leftrightarrow t`} />):
          </p>
          <BlockMath math={String.raw`\boxed{\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{k=1}^{n} f(a + k\Delta x)\,\Delta x} = \int_a^b f(t)\,dt.`} />
        </div>
      </section>

      {/* Section 02: Full Derivation of ∫_0^1 x^2 dx + Signed Accumulation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Complete Riemann-Sum Derivation of <InlineMath math={String.raw`\int_0^1 x^2\,dx`} /> &amp; Signed Area
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            On <InlineMath math="[0, 1]" />, <InlineMath math={String.raw`\Delta x = \frac{1}{n}`} /> and <InlineMath math={String.raw`x_k = \frac{k}{n}`} />. Using the sum-of-squares formula from Sequences &amp; Series:
          </p>
          <BlockMath
            math={String.raw`R_n = \sum_{k=1}^{n} \left(\frac{k}{n}\right)^2 \frac{1}{n} = \frac{1}{n^3}\sum_{k=1}^{n} k^2 = \frac{1}{n^3}\cdot \frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6n^2} \xrightarrow{n\to\infty} \frac{2}{6} = \boxed{\frac{1}{3}}.`}
          />
          <p>
            Notice how definite integration adds <strong className="text-white">signed contributions</strong>: heights <InlineMath math="f(x) &gt; 0" /> above the axis contribute positively while <InlineMath math="f(x) &lt; 0" /> below the axis contributes negatively — so <InlineMath math={String.raw`\int_a^b f(x)\,dx`} /> measures net signed accumulation rather than total nonnegative area (Modules 15–16).
          </p>
        </div>
      </section>

      <RiemannSumStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Left and right sums are NOT always lower and upper Darboux bounds unless <InlineMath math="f" /> is monotonic on <InlineMath math="[a, b]" />.</li>
          <li>Zero-crossing functions can cancel positive and negative rectangles to give <InlineMath math={String.raw`\int_a^b f(x)\,dx = 0`} /> despite positive area!</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Definite integrals emerge as the limit of signed Riemann rectangles as partition width Δx → 0, cleanly turning algebraic sums into exact accumulated quantities."
      />
    </div>
  );
};
