import React from 'react';
import { Clock, CheckSquare, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { DefiniteEvaluationStudioLab } from './DefiniteEvaluationStudioLab';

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
            <CheckSquare className="w-3.5 h-3.5" />
            Module 14 • Evaluation of Definite Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Definite Integration Techniques — Substitution Bounds, Parts &amp; Interval Splitting
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Applying substitution, integration by parts, or partial fractions on a definite interval <InlineMath math="[a, b]" /> demands transforming limits consistently, splitting at piecewise corners or absolute-value zeros, and never blindly crossing singularities.
        </p>
      </div>

      {/* Section 01: Definite Substitution, IBP & Piecewise Splitting */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Substitution Bounds, Definite Parts &amp; Decision Pipeline
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\int_a^b f(g(x))\,g'(x)\,dx = \boxed{\int_{g(a)}^{g(b)} f(u)\,du}, \qquad\qquad \int_a^b u\,dv = \boxed{\bigl[u(x)v(x)\bigr]_a^b - \int_a^b v\,du}.`}
          />
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li><strong className="text-white">Consistent Bounds:</strong> When substituting <InlineMath math="u = g(x)" />, either update limits directly to <InlineMath math="[g(a), g(b)]" /> (even if decreasing!) OR return to <InlineMath math="x" /> before plugging in <InlineMath math="[a, b]" /> — never mix <InlineMath math="x" />-limits with a <InlineMath math="u" />-antiderivative!</li>
            <li><strong className="text-white">Piecewise &amp; Absolute-Value Splitting:</strong> Partition <InlineMath math="[a, b]" /> at every formula jump or zero where <InlineMath math="g(x)" /> changes sign inside <InlineMath math="|g(x)|" />.</li>
            <li><strong className="text-white">Singularity Check:</strong> Partial fractions and antiderivatives must never apply endpoint difference <InlineMath math="F(b) - F(a)" /> across an unbounded denominator zero inside <InlineMath math="[a, b]" />!</li>
            <li><strong className="text-white">Method Pipeline:</strong> Domain Check → Direct Standard Form → Algebraic Prep → Substitution → Trig Identities → Partial Fractions → Integration by Parts → Standard Radical Form → Definite Symmetry.</li>
          </ul>
        </div>
      </section>

      <DefiniteEvaluationStudioLab />

      <SolvedExampleCard
        title="Definite Integration via Transformed Substitution Limits"
        principle={String.raw`Reuse the Module 05 substitution $u = 1 + x^2$, transforming bounds cleanly via $g(0)=1$ and $g(1)=2$.`}
        problem={String.raw`Evaluate $\int_0^1 \frac{2x}{1 + x^2}\,dx$.`}
        steps={[
          { label: 'Transform integrand and endpoints consistently', content: String.raw`Let $u = 1 + x^2 \implies du = 2x\,dx$. At $x = 0$, $u = 1$; at $x = 1$, $u = 2$.` },
          { label: 'Evaluate in u directly without restoring x', content: String.raw`$\int_1^2 \frac{1}{u}\,du = \bigl[\ln u\bigr]_1^2 = \ln 2 - \ln 1 = \ln 2$.` },
        ]}
        answer={String.raw`$\ln 2$ (positive, consistent with positive integrand over $[0, 1]$).`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Mixing <InlineMath math="x" />-bounds with a <InlineMath math="u" />-antiderivative (e.g. evaluating <InlineMath math={String.raw`[\ln u]_0^1`} /> gives undefined <InlineMath math={String.raw`\ln 0`} />!).</li>
          <li>Applying FTC <InlineMath math="F(1) - F(-1)" /> blindly to <InlineMath math={String.raw`\int_{-1}^1 \frac{1}{x^2}\,dx`} /> gives <InlineMath math="-2" /> for a strictly positive unbounded integrand — completely invalid because <InlineMath math="x=0" /> is a pole!</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={13}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Definite evaluation executes FTC Part II cleanly after checking continuity on [a, b], transforming limits on substitutions, splitting at piecewise/modulus transitions, and avoiding singularities."
      />
    </div>
  );
};
