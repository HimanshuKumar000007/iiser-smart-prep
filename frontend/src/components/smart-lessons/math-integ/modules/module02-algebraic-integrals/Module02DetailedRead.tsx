import React from 'react';
import { Clock, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AlgebraicIntegStudioLab } from './AlgebraicIntegStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Calculator className="w-3.5 h-3.5" />
            Module 02 • Standard Algebraic Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Algebraic Integration — Power Rule, Linearity and Rational Powers
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Inverting the Differentiation Power Rule adds one to the exponent and divides by the new exponent — except at <InlineMath math="n = -1" />, where the reciprocal <InlineMath math="1/x" /> steps out of powers into <InlineMath math={String.raw`\ln|x|`} />.
        </p>
      </div>

      {/* Section 01: Power Rule, Exceptional n=-1 & Linearity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Power Rule, n = −1 Exception &amp; Linearity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\int k\,dx = \boxed{kx + C}, \qquad \int x\,dx = \boxed{\frac{x^2}{2} + C}, \qquad \int x^n\,dx = \boxed{\frac{x^{n+1}}{n+1} + C} \quad (n \neq -1)`}
          />
          <p>
            When <InlineMath math="n = -1" />, dividing by <InlineMath math="n + 1 = 0" /> fails. Instead, recalling <InlineMath math={String.raw`(\ln|x|)' = \frac{1}{x}`} /> on any interval avoiding zero gives:
          </p>
          <BlockMath math={String.raw`\boxed{\int \frac{1}{x}\,dx = \ln|x| + C} \qquad (x \neq 0,\text{ on connected intervals}).`} />
          <p>
            By linearity of differentiation, finite linear combinations integrate term by term into a single combined arbitrary constant:
          </p>
          <BlockMath math={String.raw`\boxed{\int \bigl[a f(x) + b g(x)\bigr]\,dx = a\int f(x)\,dx + b\int g(x)\,dx}, \qquad \int P(x)\,dx = \sum_{k=0}^n \frac{a_k}{k+1}x^{k+1} + C.`} />
        </div>
      </section>

      {/* Section 02: Radicals, Negative Powers & Algebraic Prep */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Rewriting Radicals &amp; Pre-Integration Algebraic Expansion
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Convert roots and reciprocals into fractional/negative exponents (<InlineMath math={String.raw`\sqrt{x} = x^{1/2}`} />, <InlineMath math={String.raw`1/\sqrt{x} = x^{-1/2}`} />, <InlineMath math="1/x^2 = x^{-2}" />), expand products, or split single-term denominators before integrating — keeping any original domain exclusions (<InlineMath math="x &gt; 0" /> or <InlineMath math={String.raw`x \neq 0`} />)! For instance, <InlineMath math={String.raw`\int\sqrt{x}\,dx = \frac{2}{3}x^{3/2} + C`} /> and <InlineMath math={String.raw`\int x^{-2}\,dx = -\frac{1}{x} + C`} />.
          </p>
        </div>
      </section>

      <AlgebraicIntegStudioLab />

      <SolvedExampleCard
        title="Simplifying Before Applying Term-by-Term Power Integration"
        principle={String.raw`Expand products or split single-term denominators first while retaining $x \neq 0$ domain exclusions; integration NEVER distributes over products or quotients.`}
        problem={String.raw`Evaluate $\int \frac{x^2 + 3\sqrt{x} - 5}{x}\,dx$ for $x > 0$.`}
        steps={[
          { label: 'Split numerator terms cleanly over x', content: String.raw`$\frac{x^2}{x} + \frac{3x^{1/2}}{x} - \frac{5}{x} = x + 3x^{-1/2} - \frac{5}{x}$ ($x > 0$).` },
          { label: 'Integrate each power term and -1 term separately', content: String.raw`$\int x\,dx + 3\int x^{-1/2}\,dx - 5\int\frac{1}{x}\,dx = \frac{x^2}{2} + 3\cdot\frac{x^{1/2}}{1/2} - 5\ln x + C$.` },
        ]}
        answer={String.raw`$\frac{x^2}{2} + 6\sqrt{x} - 5\ln x + C$ ($x > 0$).`}
        insight={String.raw`Differentiating gives $x + 3x^{-1/2} - 5/x = \frac{x^2 + 3\sqrt{x} - 5}{x}$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Integration does NOT distribute over products or quotients: <InlineMath math={String.raw`\int fg \neq (\int f)(\int g)`} />.</li>
          <li>Always check for <InlineMath math="n = -1" /> (<InlineMath math={String.raw`\ln|x|`} />) before applying the Power Rule.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Term-by-term linearity and the Power Rule xⁿ⁺¹/(n+1) integrate algebraic sums cleanly once radicals/quotients are rewritten — with n = -1 yielding ln|x| + C."
      />
    </div>
  );
};
