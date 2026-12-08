import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { LogDiffStudioLab } from './LogDiffStudioLab';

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
            <Layers className="w-3.5 h-3.5" />
            Module 11 • Logarithmic Differentiation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Logarithmic Derivatives and Variable-Power Functions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Taking the natural logarithm converts multiplication into addition, division into subtraction, and exponents into scalar products — making it indispensable for multi-factor products and variable-base variable-exponent functions <InlineMath math="u(x)^{v(x)}" />.
        </p>
      </div>

      {/* Section 01: Core Principle & Algebraic Products/Quotients */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Logarithmic Derivative Principle &amp; Powered Factors
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any nonzero differentiable function <InlineMath math="f(x)" />, applying the Chain Rule to <InlineMath math={String.raw`\ln|f(x)|`} /> gives its relative rate of change:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{d}{dx}\ln|f(x)| = \frac{f'(x)}{f(x)}} \qquad (f(x) \neq 0).`} />
          <p>
            Applying this to <InlineMath math="y = uv" />, <InlineMath math="y = u/v" />, or any positive powered combination <InlineMath math={String.raw`y = \frac{u^a v^b}{w^c}`} /> yields:
          </p>
          <BlockMath
            math={String.raw`\frac{y'}{y} = a\frac{u'}{u} + b\frac{v'}{v} - c\frac{w'}{w} \implies \boxed{y' = y\left(a\frac{u'}{u} + b\frac{v'}{v} - c\frac{w'}{w}\right)}.`}
          />
        </div>
      </section>

      {/* Section 02: Variable-Base Variable-Exponent u(x)^v(x) & General Power Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Variable Powers u(x)^v(x), xˣ &amp; Proof of Real Power Rule xʳ
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            When both base and exponent vary (<InlineMath math="y = u(x)^{v(x)}" /> with <InlineMath math="u(x) > 0" />), neither the Power Rule nor the Exponential Rule applies alone. Take <InlineMath math={String.raw`\ln y = v\ln u`} /> and differentiate:
          </p>
          <BlockMath
            math={String.raw`\frac{y'}{y} = v'\ln u + v\frac{u'}{u} \implies \boxed{\left(u(x)^{v(x)}\right)' = u(x)^{v(x)}\left(v'(x)\ln u(x) + v(x)\frac{u'(x)}{u(x)}\right)}.`}
          />
          <p>Two landmark corollaries follow immediately for <InlineMath math="x > 0" />:</p>
          <BlockMath
            math={String.raw`\boxed{\frac{d}{dx}x^x = x^x(1 + \ln x)}, \qquad\qquad \ln y = r\ln x \implies \frac{y'}{y} = \frac{r}{x} \implies \boxed{\frac{d}{dx}x^r = r x^{r-1}}\;(r\in\mathbb{R}, x>0).`}
          />
        </div>
      </section>

      <LogDiffStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Never write <InlineMath math={String.raw`(x^x)' = x \cdot x^{x-1} = x^x`} /> or <InlineMath math={String.raw`x^x \ln x`} />; both terms from the Product Rule on <InlineMath math={String.raw`x\ln x`} /> are required!</li>
          <li>Do not take logarithms at points where a factor equals zero; <InlineMath math="y = 0" /> excludes logarithmic differentiation there even if the ordinary derivative still exists.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Logarithmic differentiation converts powers/products into sums, cleanly yields (u^v)' = u^v[v' ln u + v(u'/u)], gives (xˣ)' = xˣ(1 + ln x), and proves (xʳ)' = r xʳ⁻¹ for all real r on x > 0."
      />
    </div>
  );
};
