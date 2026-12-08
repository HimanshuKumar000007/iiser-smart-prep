import React from 'react';
import { Clock, Sliders, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { IntegralSymmetryLab } from './IntegralSymmetryLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module13DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sliders className="w-3.5 h-3.5" />
            Module 13 • Properties of Definite Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Definite Integral Properties — Orientation, Symmetry and Transformations
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Definite integral symmetries — midpoint reflection <InlineMath math="a+b-x" />, even doubling, odd cancellation, and periodic translation — solve challenging IISER IAT integrals in seconds without finding explicit antiderivatives.
        </p>
      </div>

      {/* Section 01: Orientation, Linearity, Bounds */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Orientation, Additivity &amp; Bounds (<InlineMath math="a &lt; b" />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\int_a^a f(x)\,dx &= 0, & \int_a^b f(x)\,dx &= -\int_b^a f(x)\,dx, \\
\int_a^b f(x)\,dx &= \int_a^c f(x)\,dx + \int_c^b f(x)\,dx, & m(b-a) &\le \int_a^b f(x)\,dx \le M(b-a)\;(m\le f\le M),
\end{aligned}`}
          />
          <p>
            Together with triangle inequality <InlineMath math={String.raw`\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx`} /> (<InlineMath math="a&lt;b" />) and average value <InlineMath math={String.raw`f_{\mathrm{avg}} = \frac{1}{b-a}\int_a^b f(x)\,dx`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Reflection, Even/Odd & Periodic Symmetries */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • King&apos;s Reflection, Even/Odd Symmetry &amp; Periodic Invariance
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>Substituting <InlineMath math="t = a + b - x" /> (<InlineMath math="dt = -dx" />) reflects across midpoint <InlineMath math="(a+b)/2" />:</p>
          <BlockMath
            math={String.raw`\boxed{\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx} = \frac{1}{2}\int_a^b\bigl[f(x)+f(a+b-x)\bigr]\,dx, \qquad \boxed{\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx}.`}
          />
          <p>
            Specializing to <InlineMath math={String.raw`[0, \pi/2]`} /> gives <InlineMath math={String.raw`\int_0^{\pi/2} F(\sin x)\,dx = \int_0^{\pi/2} F(\cos x)\,dx`} />, so adding the two forms of <InlineMath math={String.raw`I = \int_0^{\pi/2}\frac{f(\sin x)}{f(\sin x)+f(\cos x)}\,dx`} /> makes the numerator cancel the denominator cleanly: <InlineMath math={String.raw`2I = \frac{\pi}{2} \implies \boxed{I = \frac{\pi}{4}}`} />! Also for integrable functions on <InlineMath math="[-a, a]" /> or period <InlineMath math="T &gt; 0" />:
          </p>
          <BlockMath
            math={String.raw`\text{Even } (f(-x)=f(x)): \;\int_{-a}^a f = 2\int_0^a f, \qquad \text{Odd } (f(-x)=-f(x)): \;\int_{-a}^a f = 0, \qquad \int_0^{nT} f = n\int_0^T f.`}
          />
        </div>
      </section>

      <IntegralSymmetryLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li><strong>Singular Odd Trap:</strong> Never claim <InlineMath math={String.raw`\int_{-1}^1 \frac{1}{x}\,dx = 0`} />! Because <InlineMath math="1/x" /> has an infinite pole at <InlineMath math="x = 0" />, the ordinary definite integral does NOT converge.</li>
          <li>Odd cancellation applies only on symmetric intervals <InlineMath math="[-a, a]" /> where the integral genuinely exists.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={12}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Orientation, reflection (a + b − x), even/odd symmetry, and periodicity collapse intricate definite integrals without computing elementary antiderivatives — provided no hidden pole lies inside the interval."
      />
    </div>
  );
};
