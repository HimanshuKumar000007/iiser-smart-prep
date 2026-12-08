import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AreaBetweenCurvesLab } from './AreaBetweenCurvesLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module16DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 16 • Area Enclosed Between Two Curves
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Area Between Curves — Intersection Points, Boundary Selection and Enclosed Regions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Integrating the separation between two boundaries — whether vertical strips <strong>(upper − lower) dx</strong> or horizontal strips <strong>(right − left) dy</strong> — measures exact area regardless of where the curves sit relative to the axes.
        </p>
      </div>

      {/* Section 01: Vertical vs Horizontal Strips + Order Switching */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Upper − Lower (dx), Right − Left (dy) &amp; Order Switching
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\text{Vertical Strips:} \quad \boxed{A = \int_a^b |f(x) - g(x)|\,dx}, \qquad\qquad \text{Horizontal Strips:} \quad \boxed{A = \int_c^d |f(y) - g(y)|\,dy}.`}
          />
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li><strong className="text-white">Intersection Points:</strong> Solve <InlineMath math="f(x) = g(x)" /> first. If curves switch upper/lower order inside <InlineMath math="[a, b]" /> (such as <InlineMath math="y = x" /> and <InlineMath math="y = x^3" /> across <InlineMath math="[-1, 1]" />, switching at <InlineMath math="0" />), split the integral at every crossing!</li>
            <li><strong className="text-white">Touching vs. Crossing:</strong> Tangential contact (e.g. <InlineMath math="y = x^2" /> meeting <InlineMath math="y = 0" /> at <InlineMath math="0" />) produces a repeated root where the curves do NOT switch order and do not enclose a closed two-point region by themselves.</li>
            <li><strong className="text-white">Choosing dx vs dy:</strong> Choose <InlineMath math="dy" /> when boundaries express <InlineMath math="x" /> cleanly in <InlineMath math="y" /> (for example <InlineMath math="x = y^2" /> and <InlineMath math="x = 4" /> gives <InlineMath math={String.raw`\int_{-2}^2 (4 - y^2)\,dy = \frac{32}{3}`} /> in one integral without splitting!).</li>
          </ul>
        </div>
      </section>

      <AreaBetweenCurvesLab />

      <SolvedExampleCard
        title="Enclosed Area Between Line y = x and Parabola y = x²"
        principle={String.raw`Solve $f(x) = g(x)$ to find intersection limits, identify which curve lies higher on the interior, and integrate $(\text{upper} - \text{lower})\,dx$.`}
        problem={String.raw`Find the area of the closed region bounded by $y = x$ and $y = x^2$.`}
        steps={[
          { label: 'Find intersection coordinates', content: String.raw`Setting $x = x^2 \implies x(x-1) = 0$ yields intersections $(0, 0)$ and $(1, 1)$.` },
          { label: 'Check vertical order on (0, 1) & integrate', content: String.raw`For $x \in (0, 1)$, $x > x^2$ (e.g., at $x = \frac{1}{2}$, $\frac{1}{2} > \frac{1}{4}$). Thus $A = \int_0^1 (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3}$.` },
        ]}
        answer={String.raw`$A = \frac{1}{6}$ square units.`}
        insight={String.raw`Check: $\frac{1}{6} > 0$, strip height $(x - x^2) > 0$ on $(0, 1)$, matching the general formula $\frac{m^3}{6}$ at $m = 1$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Integrating <InlineMath math="(f(x) - g(x))" /> across a crossing without splitting cancels positive and negative lobes (giving <InlineMath math="0" /> for <InlineMath math="x - x^3" /> on <InlineMath math="[-1, 1]" /> instead of <InlineMath math={String.raw`\frac{1}{2}`} />!).</li>
          <li>When solving circle/ellipse boundaries <InlineMath math={String.raw`y = \pm\sqrt{r^2 - x^2}`} />, carefully select the positive vs. negative semicircle branch matching the bounded region.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={15}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chapter 12 Complete: Differentiation → Antiderivatives → Standard Integrals → Substitution → Trig Identities → Partial Fractions → Integration by Parts → Standard Radicals → Riemann Sums → Fundamental Theorem of Calculus → Integral Properties → Definite Evaluation → Area Under Curves → Area Between Curves."
      />
    </div>
  );
};
