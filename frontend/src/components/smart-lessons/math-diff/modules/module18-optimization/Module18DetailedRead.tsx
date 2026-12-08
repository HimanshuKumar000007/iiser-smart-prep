import React from 'react';
import { Clock, Award, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { OptimizationStudioLab } from './OptimizationStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module18DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Award className="w-3.5 h-3.5" />
            Module 18 • Absolute Extrema &amp; Optimization Applications
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Mathematical Optimization — Finding the Best Possible Value
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Real problems seek global bests — maximum enclosed area, maximum container volume, minimum packaging surface area, or shortest distance — over valid constrained domains where endpoints and global behaviour must both be verified.
        </p>
      </div>

      {/* Section 01: Absolute Extrema, EVT & Closed-Interval Method */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Absolute Extrema, Extreme Value Theorem &amp; Closed-Interval Method
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A function achieves an <strong className="text-white">absolute maximum</strong> at <InlineMath math={String.raw`c \in D`} /> if <InlineMath math={String.raw`f(c) \ge f(x)`} /> for <em>every</em> <InlineMath math={String.raw`x \in D`} /> (and absolute minimum if <InlineMath math={String.raw`f(c) \le f(x)`} />). By the <strong className="text-white">Extreme Value Theorem (EVT)</strong>, every continuous real function on a nonempty closed bounded interval <InlineMath math="[a, b]" /> attains both an absolute maximum and an absolute minimum. To locate them:
          </p>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Find all critical numbers <InlineMath math={String.raw`c \in (a, b)`} />.</li>
            <li>Evaluate <InlineMath math="f(c)" /> at every interior critical number AND evaluate <InlineMath math="f(a), f(b)" /> at both endpoints.</li>
            <li>Compare all candidates: largest is absolute max, smallest is absolute min.</li>
          </ol>
          <p className="text-sm text-white/80">
            When an interval is open (e.g. <InlineMath math="f(x) = x" /> on <InlineMath math="(0, 1)" />), limiting bounds <InlineMath math="0" /> (infimum) and <InlineMath math="1" /> (supremum) may fail to be attained inside the domain — never falsely report unattained limiting values as attained maxima or minima!
          </p>
        </div>
      </section>

      {/* Section 02: Core Geometry Optimization Derivations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Canonical Optimization Derivations &amp; Global Verification
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CAD4E5]">
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-2">
            <div className="font-bold text-white">1. Fixed-Perimeter Rectangle (<InlineMath math="2(x+y)=P" />)</div>
            <BlockMath math={String.raw`A(x) = x\!\left(\frac{P}{2}-x\right),\; A'(x)=\frac{P}{2}-2x=0 \implies x=y=\frac{P}{4},\quad \boxed{A_{\max}=\frac{P^2}{16}}`} />
            <p className="text-xs text-white/70">Since <InlineMath math="A''(x) = -2 &lt; 0" /> and <InlineMath math={String.raw`A \to 0`} /> at <InlineMath math="x=0, P/2" />, the square gives the global maximum (matching AM-GM from Chapter 9!). Conversely, for fixed area <InlineMath math="xy = A_0" />, <InlineMath math="P(x) = 2(x + A_0/x)" /> attains global <InlineMath math={String.raw`\boxed{P_{\min} = 4\sqrt{A_0}}`} /> at <InlineMath math={String.raw`x = y = \sqrt{A_0}`} />.</p>
          </div>

          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-2">
            <div className="font-bold text-white">2. Open-Top Folding Box (Sheet <InlineMath math={String.raw`L\times L`} />, Cut <InlineMath math="x" />)</div>
            <BlockMath math={String.raw`V(x) = x(L-2x)^2,\; 0<x<\frac{L}{2},\quad V'(x)=(L-2x)(L-6x)=0 \implies x=\frac{L}{6},\; \boxed{V_{\max}=\frac{2L^3}{27}}`} />
            <p className="text-xs text-white/70"><InlineMath math="V'(x)" /> flips <InlineMath math={String.raw`+ \to -`} /> at <InlineMath math="x = L/6" /> while <InlineMath math={String.raw`V \to 0`} /> at boundaries <InlineMath math="0" /> and <InlineMath math="L/2" />.</p>
          </div>

          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-2">
            <div className="font-bold text-white">3. Closed Cylinder Surface Area (Fixed Volume <InlineMath math="V_0" />)</div>
            <BlockMath math={String.raw`S(r) = 2\pi r^2 + \frac{2V_0}{r},\; S'(r) = 4\pi r - \frac{2V_0}{r^2} = 0 \implies r^3 = \frac{V_0}{2\pi} \implies \boxed{h = 2r}`} />
            <p className="text-xs text-white/70"><InlineMath math={String.raw`S''(r) = 4\pi + \frac{4V_0}{r^3} &gt; 0`} /> for all <InlineMath math="r &gt; 0" />, guaranteeing a global minimum when height equals diameter (note: an open-top cylinder yields <InlineMath math="h = r" /> instead!).</p>
          </div>

          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-2">
            <div className="font-bold text-white">4. Squared Distance Trick (<InlineMath math={String.raw`D \ge 0`} />)</div>
            <BlockMath math={String.raw`\min D(x) = \sqrt{(x-a)^2 + [f(x)-b]^2} \;\Longleftrightarrow\; \min D^2(x) = (x-a)^2 + [f(x)-b]^2`} />
            <p className="text-xs text-white/70">Since <InlineMath math={String.raw`u \mapsto \sqrt{u}`} /> is strictly increasing on <InlineMath math={String.raw`[0, \infty)`} />, minimizing <InlineMath math="D^2" /> avoids messy square-root chain derivatives without changing the optimal <InlineMath math="x" />.</p>
          </div>
        </div>
      </section>

      <OptimizationStudioLab />

      <SolvedExampleCard
        title="Global Cylinder Optimization with Full Classification Verification"
        principle={String.raw`Express surface area $S(r)$ as a single-variable function over $r > 0$, solve $S'(r) = 0$, and verify global minimality via $S''(r) > 0$.`}
        problem={String.raw`Find the dimensions ($r, h$) and minimum total surface area of a closed cylindrical can enclosing fixed volume $V_0 = 16\pi\text{ cm}^3$.`}
        steps={[
          { label: 'Eliminate h using the constraint', content: String.raw`$V_0 = \pi r^2 h = 16\pi \implies h = \frac{16}{r^2}$ for feasible domain $r > 0$.` },
          { label: 'Write objective and find stationary radius', content: String.raw`$S(r) = 2\pi r^2 + 2\pi r\!\left(\frac{16}{r^2}\right) = 2\pi r^2 + \frac{32\pi}{r}$. Setting $S'(r) = 4\pi r - \frac{32\pi}{r^2} = 0$ gives $r^3 = 8 \implies r = 2\text{ cm}$.` },
          { label: 'Verify global minimum & compute h, S_min', content: String.raw`For every $r > 0$, $S''(r) = 4\pi + \frac{64\pi}{r^3} > 0$, confirming a unique global minimum over $(0, \infty)$. Then $h = \frac{16}{2^2} = 4\text{ cm}$ and $S_{\min} = 2\pi(4) + 2\pi(2)(4) = 24\pi\text{ cm}^2$.` },
        ]}
        answer={String.raw`Radius $r = 2\text{ cm}$, Height $h = 4\text{ cm}$ ($h = 2r$), Minimum Surface Area $S_{\min} = 24\pi\text{ cm}^2$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Stopping right after <InlineMath math="f'(x)=0" /> without checking domain bounds, endpoints, or whether the candidate is actually a maximum or minimum!</li>
          <li>Applying a memorized formula (like closed-cylinder <InlineMath math="h=2r" />) when the problem specifies an <em>open-top</em> cylinder (<InlineMath math="h=r" />) or different constraint.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={17}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chapter 11 Complete: Limits → Derivative → Tangent Slope → Differentiability → Differentiation Rules → Standard Derivatives → Chain Rule → Implicit & Parametric → Logarithmic Differentiation → Second Derivatives → Related Rates → Monotonicity → Tangents & Normals → Critical Points → Extrema → Mathematical Optimization."
      />
    </div>
  );
};
