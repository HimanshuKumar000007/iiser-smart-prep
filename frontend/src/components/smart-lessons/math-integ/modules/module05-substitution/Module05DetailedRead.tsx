import React from 'react';
import { Clock, GitMerge, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SubstitutionStudioLab } from './SubstitutionStudioLab';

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
            <GitMerge className="w-3.5 h-3.5" />
            Module 05 • Integration by Substitution
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Integration by Substitution — Reversing the Chain Rule
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Whenever an integrand pairs a composite outer function <InlineMath math="f(g(x))" /> with the inner derivative <InlineMath math="g'(x)" />, replacing <InlineMath math="u = g(x)" /> and <InlineMath math={String.raw`du = g'(x)\,dx`} /> collapses a tangled integral into a direct standard pattern.
        </p>
      </div>

      {/* Section 01: Chain Rule Reversal & Standard Patterns */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Substitution Theorem &amp; Core Structural Patterns
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If <InlineMath math="F' = f" />, the Chain Rule gives <InlineMath math={String.raw`\frac{d}{dx}[F(g(x))] = F'(g(x))g'(x) = f(g(x))g'(x)`} />. Setting <InlineMath math="u = g(x)" />, <InlineMath math={String.raw`du = g'(x)\,dx`} />:
          </p>
          <BlockMath math={String.raw`\boxed{\int f(g(x))\,g'(x)\,dx = \int f(u)\,du = F(g(x)) + C}.`} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
              <div><InlineMath math={String.raw`\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C\;(n\neq -1)`} /></div>
              <div><InlineMath math={String.raw`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C\;(f\neq 0)`} /></div>
            </div>
            <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
              <div><InlineMath math={String.raw`\int e^{f(x)}f'(x)\,dx = e^{f(x)} + C`} /></div>
              <div><InlineMath math={String.raw`\int \cos(f(x))f'(x)\,dx = \sin(f(x)) + C`} /> , <InlineMath math={String.raw`\int \sin(f(x))f'(x)\,dx = -\cos(f(x)) + C`} /></div>
            </div>
          </div>
          <p className="text-sm text-white/85">
            Missing <strong className="text-white">nonzero constant factors</strong> (like needing <InlineMath math={String.raw`2x\,dx`} /> when only <InlineMath math={String.raw`x\,dx`} /> is present) can always be supplied by multiplying inside by <InlineMath math="2" /> and outside by <InlineMath math={String.raw`\frac{1}{2}`} /> — never pull variable factors involving <InlineMath math="x" /> across the integral sign!
          </p>
        </div>
      </section>

      <SubstitutionStudioLab />

      <SolvedExampleCard
        title="Logarithmic Substitution Pattern"
        principle={String.raw`Identify an inner expression $u = g(x)$ whose differential $du = g'(x)\,dx$ matches the remaining integrand factor up to a constant.`}
        problem={String.raw`Evaluate $\int \frac{2x}{1 + x^2}\,dx$.`}
        steps={[
          { label: 'Select inner function & differential', content: String.raw`Let $u = 1 + x^2 > 0$. Then $\frac{du}{dx} = 2x \implies du = 2x\,dx$.` },
          { label: 'Rewrite entirely in u & integrate', content: String.raw`$\int \frac{2x}{1+x^2}\,dx = \int \frac{1}{u}\,du = \ln|u| + C$.` },
          { label: 'Restore original variable x', content: String.raw`Since $1 + x^2 > 0$ for all $x\in\mathbb{R}$, $\ln|1+x^2| + C = \ln(1 + x^2) + C$.` },
        ]}
        answer={String.raw`$\ln(1 + x^2) + C$.`}
        insight={String.raw`Differentiating $\ln(1 + x^2) + C$ gives $\frac{2x}{1 + x^2}$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Leaving mixed <InlineMath math="x" /> and <InlineMath math="u" /> variables inside the integral, or forgetting to replace <InlineMath math="dx" /> with <InlineMath math="du / g'(x)" />.</li>
          <li>Not every innocent-looking composite function has an elementary antiderivative (<InlineMath math={String.raw`\int e^{-x^2}\,dx`} /> fails because no <InlineMath math="x" /> factor exists to form <InlineMath math="du" />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Substitution u = g(x) reverses the Chain Rule whenever du = g'(x)dx absorbs the accompanying factor — convert the entire integral to u, integrate, and restore x."
      />
    </div>
  );
};
