import React from 'react';
import { Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ExpLogStudioLab } from './ExpLogStudioLab';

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
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Module 08 • Exponential &amp; Logarithmic Derivatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Rates of Growth, Exponential Functions and Logarithmic Derivatives
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Building directly on the noncircular exponential and logarithmic limits from Chapter 10 — <InlineMath math={String.raw`\lim_{h\to 0}\frac{e^h - 1}{h} = 1`} /> and <InlineMath math={String.raw`\lim_{h\to 0}\frac{\ln(1+h)}{h} = 1`} /> — we derive the exact self-reproducing derivative of <InlineMath math="e^x" /> and the reciprocal slope of <InlineMath math={String.raw`\ln x`} />.
        </p>
      </div>

      {/* Section 01: Exponentials */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Natural &amp; General Exponential Derivatives
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
(e^x)' &= \lim_{h\to 0} \frac{e^{x+h} - e^x}{h} = e^x \lim_{h\to 0}\frac{e^h - 1}{h} = \boxed{e^x} \\[6pt]
(a^x)' &= (e^{x\ln a})' \;\text{or via }\; a^x\lim_{h\to 0}\frac{a^h - 1}{h} = \boxed{a^x \ln a} \qquad (a > 0)
\end{aligned}`}
          />
          <p>
            Since <InlineMath math="a^x > 0" /> always, the sign of <InlineMath math="(a^x)'" /> equals the sign of <InlineMath math={String.raw`\ln a`} />: <InlineMath math="a > 1" /> yields strictly increasing exponential growth, whereas <InlineMath math="0 < a < 1" /> yields strictly decreasing decay.
          </p>
        </div>
      </section>

      {/* Section 02: Logarithms & |x| */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Logarithmic Derivatives &amp; Absolute-Value Extension
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>For <InlineMath math="x > 0" />, rewrite the numerator difference of logs and substitute <InlineMath math={String.raw`u = h/x \to 0`} />:</p>
          <BlockMath
            math={String.raw`(\ln x)' = \lim_{h\to 0}\frac{\ln(x+h) - \ln x}{h} = \lim_{h\to 0}\frac{\ln\!\left(1 + \frac{h}{x}\right)}{x \cdot \frac{h}{x}} = \boxed{\frac{1}{x}}, \qquad x > 0.`}
          />
          <p>By the change-of-base identity <InlineMath math={String.raw`\log_a x = \frac{\ln x}{\ln a}`} /> (<InlineMath math={String.raw`a > 0, a \neq 1`} />) and symmetry for <InlineMath math={String.raw`\ln|x|`} /> on <InlineMath math={String.raw`x \neq 0`} />:</p>
          <BlockMath
            math={String.raw`\boxed{(\log_a x)' = \frac{1}{x \ln a}}\quad (x > 0), \qquad\qquad \boxed{(\ln|x|)' = \frac{1}{x}}\quad (x \neq 0).`}
          />
          <p className="text-sm text-white/80">
            Verify <InlineMath math="x < 0" /> directly: <InlineMath math={String.raw`\ln|x| = \ln(-x)`} />, whose quotient limit as <InlineMath math={String.raw`h \to 0`} /> gives <InlineMath math={String.raw`\frac{\ln(1 + (-h)/(-x))}{h} = \frac{1}{-x}(-1)\cdot(-1) = \frac{1}{x}`} /> (which is negative for <InlineMath math="x < 0" />, e.g. <InlineMath math={String.raw`-\frac{1}{2}`} /> at <InlineMath math="x=-2" />).
          </p>
        </div>
      </section>

      {/* Section 03: x^a vs a^x */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Contrast: Power xᵃ vs. Exponential aˣ
        </div>
        <div className="rounded-xl bg-[#0B1225] border border-white/10 p-4 text-sm text-[#CAD4E5]">
          Never confuse a <strong className="text-white">variable base</strong> with a <strong className="text-white">variable exponent</strong>: <InlineMath math="(x^a)' = a x^{a-1}" /> scales by multiplying by the constant exponent, whereas <InlineMath math={String.raw`(a^x)' = a^x \ln a`} /> retains the exponential itself scaled by <InlineMath math={String.raw`\ln a`} />!
        </div>
      </section>

      <ExpLogStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Writing <InlineMath math="(a^x)' = x a^{x-1}" /> incorrectly applies the power rule when the variable sits in the exponent.</li>
          <li>Forgetting <InlineMath math={String.raw`\ln x`} /> is only defined on <InlineMath math={String.raw`(0, \infty)`} />, whereas <InlineMath math={String.raw`\ln|x|`} /> extends <InlineMath math="1/x" /> to both <InlineMath math="x < 0" /> and <InlineMath math="x > 0" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="(eˣ)' = eˣ, (aˣ)' = aˣ ln a, (ln x)' = 1/x (x > 0), and (ln|x|)' = 1/x (x ≠ 0) all arise noncircularly from Chapter 10's fundamental exponential and logarithmic limits."
      />
    </div>
  );
};
