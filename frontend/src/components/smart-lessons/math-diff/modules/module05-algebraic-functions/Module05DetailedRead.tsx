import React from 'react';
import { Clock, Sigma } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { PolyPowerExplorerLab } from './PolyPowerExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sigma className="w-3.5 h-3.5" />
            Module 05 • Polynomial, Power &amp; Radical Derivatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Power Rule, Polynomial Functions and Radical Differentiation
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          From binomial expansions of <InlineMath math="x^n" /> to reciprocal negative powers and square-root rationalization, algebraic differentiation obeys one clean exponent law paired with careful domain accounting.
        </p>
      </div>

      {/* Section 01: Positive & Negative Integer Power Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Binomial Theorem Proof for Positive &amp; Negative Integers
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any positive integer <InlineMath math={String.raw`n \ge 1`} />, expand <InlineMath math="(x+h)^n" /> using the Binomial Theorem:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\frac{d}{dx}x^n &= \lim_{h\to 0}\frac{(x+h)^n - x^n}{h} = \lim_{h\to 0}\frac{\left[x^n + nx^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n\right] - x^n}{h} \\
&= \lim_{h\to 0}\left[nx^{n-1} + \binom{n}{2}x^{n-2}h + \cdots + h^{n-1}\right] = \boxed{nx^{n-1}}.
\end{aligned}`}
          />
          <p>
            For negative integers <InlineMath math={String.raw`x^{-n} = \frac{1}{x^n}`} /> (<InlineMath math={String.raw`x \neq 0`} />), apply the reciprocal rule:
          </p>
          <BlockMath
            math={String.raw`\frac{d}{dx}x^{-n} = -\frac{(x^n)'}{(x^n)^2} = -\frac{nx^{n-1}}{x^{2n}} = \boxed{-nx^{-n-1}}, \qquad x \neq 0.`}
          />
        </div>
      </section>

      {/* Section 02: Square-Root & General Real Powers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Square-Root Rationalization &amp; General Real Powers
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math={String.raw`f(x) = \sqrt{x}`} /> on <InlineMath math="x > 0" />, rationalize the conjugate numerator:
          </p>
          <BlockMath
            math={String.raw`\frac{d}{dx}\sqrt{x} = \lim_{h\to 0}\frac{\sqrt{x+h}-\sqrt{x}}{h} \cdot \frac{\sqrt{x+h}+\sqrt{x}}{\sqrt{x+h}+\sqrt{x}} = \lim_{h\to 0}\frac{1}{\sqrt{x+h}+\sqrt{x}} = \boxed{\frac{1}{2\sqrt{x}}}, \qquad x > 0.`}
          />
          <p>
            At the endpoint <InlineMath math="x = 0" />, <InlineMath math={String.raw`\sqrt{h}/h = 1/\sqrt{h} \to +\infty`} />, so the right-hand tangent is vertical and the finite derivative fails at zero. In Module 11 we prove the universal rule <InlineMath math={String.raw`\boxed{\frac{d}{dx}x^r = r x^{r-1}}`} /> for every real exponent <InlineMath math={String.raw`r \in \mathbb{R}`} /> and <InlineMath math="x > 0" /> (with negative inputs handled case-by-case for odd roots like <InlineMath math="x^{1/3}" />).
          </p>
        </div>
      </section>

      {/* Section 03: Polynomials & Rational Functions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Polynomial Degree Drop &amp; Rational Domains
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Applying linearity to any degree-<InlineMath math="n" /> polynomial <InlineMath math={String.raw`P(x) = a_n x^n + \cdots + a_1 x + a_0`} /> (<InlineMath math={String.raw`n \ge 1, a_n \neq 0`} />) gives:
          </p>
          <BlockMath math={String.raw`\boxed{P'(x) = n a_n x^{n-1} + (n-1)a_{n-1}x^{n-2} + \cdots + a_1}`} />
          <p>
            Each differentiation lowers a nonconstant polynomial&apos;s degree by <InlineMath math="1" />. Rational functions <InlineMath math="P(x)/Q(x)" /> combine the power and quotient rules and retain <InlineMath math={String.raw`Q(x) \neq 0`} /> across every step — cancelled removable holes remain outside the original function&apos;s domain!
          </p>
        </div>
      </section>

      <PolyPowerExplorerLab />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Binomial expansion proves (xⁿ)' = nxⁿ⁻¹ for positive integers, reciprocal rules extend it to negative integers, rationalization establishes (√x)' = 1/(2√x) on (0, ∞), and linearity differentiates polynomials term by term."
      />
    </div>
  );
};
