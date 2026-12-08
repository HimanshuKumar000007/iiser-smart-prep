import React from 'react';
import { Clock, BookOpen, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { StandardIntegralsStudioLab } from './StandardIntegralsStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <BookOpen className="w-3.5 h-3.5" />
            Module 09 • Standard Types of Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Standard Integral Patterns — Quadratic Denominators, Radicals and Inverse Functions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Six canonical denominator formulas, completing the square on general quadratics, and splitting linear numerators handle nearly every quadratic or square-root quadratic integral in the IISER syllabus.
        </p>
      </div>

      {/* Section 01: Six Canonical Quadratic & Radical Denominators */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Six Canonical Quadratic &amp; Radical Denominator Integrals (<InlineMath math="a &gt; 0" />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\int \frac{dx}{x^2 + a^2} &= \boxed{\frac{1}{a}\arctan\frac{x}{a} + C}, &
\int \frac{dx}{\sqrt{a^2 - x^2}} &= \boxed{\arcsin\frac{x}{a} + C}\;(|x|<a), \\[6pt]
\int \frac{dx}{x^2 - a^2} &= \boxed{\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C}\;(x\neq\pm a), &
\int \frac{dx}{a^2 - x^2} &= \boxed{\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C}\;(x\neq\pm a), \\[6pt]
\int \frac{dx}{\sqrt{x^2 + a^2}} &= \boxed{\ln\left|x + \sqrt{x^2 + a^2}\right| + C}, &
\int \frac{dx}{\sqrt{x^2 - a^2}} &= \boxed{\ln\left|x + \sqrt{x^2 - a^2}\right| + C}\;(|x|>a).
\end{aligned}`}
          />
          <p>
            To verify the fifth formula without guessing: substituting <InlineMath math={String.raw`x = a\tan\theta`} /> turns it into <InlineMath math={String.raw`\int\sec\theta\,d\theta = \ln|\sec\theta+\tan\theta|+C`} />, which simplifies back to <InlineMath math={String.raw`\ln|x+\sqrt{x^2+a^2}| + C_1`} /> (absorbing <InlineMath math={String.raw`-\ln a`} /> into <InlineMath math="C" />)!
          </p>
        </div>
      </section>

      {/* Section 02: Completing Square, Linear Numerator Splits & Radical Numerators */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Completing the Square, px + q Splitting &amp; Radical Numerators
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`Ax^2 + Bx + C = \boxed{A\left[\left(x + \frac{B}{2A}\right)^2 + \frac{4AC - B^2}{4A^2}\right]}\qquad (A \neq 0).`}
          />
          <p>
            The discriminant <InlineMath math={String.raw`\Delta = B^2 - 4AC`} /> immediately dictates the standard form (<InlineMath math={String.raw`\Delta &lt; 0 \to \arctan`} />; <InlineMath math={String.raw`\Delta = 0 \to \text{power rule}`} />; <InlineMath math={String.raw`\Delta &gt; 0 \to \ln`} /> partial fractions). When a linear numerator <InlineMath math="px + q" /> appears above <InlineMath math="Ax^2+Bx+C" /> or <InlineMath math={String.raw`\sqrt{Ax^2+Bx+C}`} />, decompose <InlineMath math={String.raw`px+q = \lambda(2Ax+B) + \mu`} /> with <InlineMath math={String.raw`\lambda = \frac{p}{2A}`} /> and <InlineMath math={String.raw`\mu = q - \frac{pB}{2A}`} /> to separate the direct substitution component from the constant-numerator standard form.
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\int\sqrt{a^2-x^2}\,dx &= \boxed{\frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C}, \\
\int\sqrt{x^2+a^2}\,dx &= \boxed{\frac{x}{2}\sqrt{x^2+a^2} + \frac{a^2}{2}\ln\left|x+\sqrt{x^2+a^2}\right| + C}, \\
\int\sqrt{x^2-a^2}\,dx &= \boxed{\frac{x}{2}\sqrt{x^2-a^2} - \frac{a^2}{2}\ln\left|x+\sqrt{x^2-a^2}\right| + C}\;(|x|>a).
\end{aligned}`}
          />
        </div>
      </section>

      <StandardIntegralsStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Note the sign difference between <InlineMath math="x^2 - a^2" /> (<InlineMath math={String.raw`\frac{1}{2a}\ln|\frac{x-a}{x+a}|`} />) vs. <InlineMath math="a^2 - x^2" /> (<InlineMath math={String.raw`\frac{1}{2a}\ln|\frac{a+x}{a-x}|`} />), and the negative sign before <InlineMath math={String.raw`\frac{a^2}{2}\ln|\dots|`} /> in <InlineMath math={String.raw`\int\sqrt{x^2-a^2}\,dx`} />.</li>
          <li>Always factor out leading coefficient <InlineMath math="A" /> before completing the square.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Completing the square, splitting linear numerators into λ(2Ax+B) + μ, and matching discriminants channel rational and quadratic-radical integrals straight into nine exact standard formulas."
      />
    </div>
  );
};
