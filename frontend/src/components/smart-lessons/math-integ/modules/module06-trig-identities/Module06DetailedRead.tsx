import React from 'react';
import { Clock, Waves, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { TrigIdentityStudioLab } from './TrigIdentityStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Waves className="w-3.5 h-3.5" />
            Module 06 • Integration Using Trigonometric Identities
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Trigonometric Transformations — Simplifying Powers, Products and Rational Expressions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Powers and distinct-frequency products of trig functions cannot be integrated directly with an ordinary Power Rule; Pythagorean, double-angle power-reduction, and product-to-sum identities rewrite them into elementary terms.
        </p>
      </div>

      {/* Section 01: Power Reduction & Tangent/Cotangent Squares */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Power Reduction &amp; Pythagorean Identities
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\int \sin^2 x\,dx &= \int \frac{1 - \cos 2x}{2}\,dx = \boxed{\frac{x}{2} - \frac{\sin 2x}{4} + C}, \qquad \int \cos^2 x\,dx = \int \frac{1 + \cos 2x}{2}\,dx = \boxed{\frac{x}{2} + \frac{\sin 2x}{4} + C}, \\
\int \tan^2 x\,dx &= \int (\sec^2 x - 1)\,dx = \boxed{\tan x - x + C}, \qquad\qquad \int \cot^2 x\,dx = \int (\csc^2 x - 1)\,dx = \boxed{-\cot x - x + C}.
\end{aligned}`}
          />
          <p>
            For <InlineMath math={String.raw`\int \sin x\cos x\,dx`} />, rewriting as <InlineMath math={String.raw`\frac{1}{2}\sin 2x`} /> yields <InlineMath math={String.raw`-\frac{1}{4}\cos 2x + C`} />, while substituting <InlineMath math={String.raw`u = \sin x`} /> yields <InlineMath math={String.raw`\frac{1}{2}\sin^2 x + C_1`} /> — differing only by the additive constant <InlineMath math="1/4" />!
          </p>
        </div>
      </section>

      {/* Section 02: Product-to-Sum, Powers & Half-Angle Enrichment */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Product-to-Sum, Power Reduction Strategies &amp; t = tan(x/2)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <BlockMath
            math={String.raw`2\sin A\cos B = \sin(A+B)+\sin(A-B), \quad 2\cos A\cos B = \cos(A+B)+\cos(A-B), \quad 2\sin A\sin B = \cos(A-B)-\cos(A+B).`}
          />
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li><strong className="text-white">Odd <InlineMath math={String.raw`\sin^m x \cos^n x`} /> powers:</strong> If sine power is odd, peel off one <InlineMath math={String.raw`\sin x\,dx`} />, rewrite remaining even sine powers using <InlineMath math={String.raw`1-\cos^2 x`} />, and substitute <InlineMath math={String.raw`u=\cos x`} /> (if cosine is odd, reserve <InlineMath math={String.raw`\cos x\,dx`} /> and use <InlineMath math={String.raw`u=\sin x`} />; if both even, reduce via double angles).</li>
            <li><strong className="text-white"><InlineMath math={String.raw`\tan^m x \sec^n x`} /> patterns:</strong> When secant has an even positive power, peel <InlineMath math={String.raw`\sec^2 x\,dx`} /> with <InlineMath math={String.raw`u=\tan x`} />; when tangent power is odd with at least one secant, peel <InlineMath math={String.raw`\sec x\tan x\,dx`} /> with <InlineMath math={String.raw`u=\sec x`} />.</li>
            <li><strong className="text-white">Weierstrass <InlineMath math={String.raw`t = \tan(x/2)`} /> enrichment:</strong> Converts rational trig expressions via <InlineMath math={String.raw`\sin x = \frac{2t}{1+t^2}, \cos x = \frac{1-t^2}{1+t^2}, dx = \frac{2\,dt}{1+t^2}`} /> into rational polynomials in <InlineMath math="t" />.</li>
          </ul>
        </div>
      </section>

      <TrigIdentityStudioLab />

      <SolvedExampleCard
        title="Integrating Odd Trigonometric Power sin³(x)"
        principle={String.raw`Reserve one $\sin x$ factor for $-d(\cos x)$ and express the remaining even power via $\sin^2 x = 1 - \cos^2 x$.`}
        problem={String.raw`Evaluate $\int \sin^3 x\,dx$.`}
        steps={[
          { label: 'Split off one sin(x) factor', content: String.raw`$\int \sin^3 x\,dx = \int (1 - \cos^2 x)\sin x\,dx$.` },
          { label: 'Substitute u = cos x', content: String.raw`With $du = -\sin x\,dx$: $\int (1 - u^2)(-du) = \int (u^2 - 1)\,du = \frac{u^3}{3} - u + C$.` },
        ]}
        answer={String.raw`$-\cos x + \frac{\cos^3 x}{3} + C$.`}
        insight={String.raw`Differentiating gives $\sin x + \cos^2 x(-\sin x) = \sin x(1 - \cos^2 x) = \sin^3 x$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Never integrate <InlineMath math={String.raw`\sin^2 x`} /> as <InlineMath math={String.raw`\frac{1}{3}\sin^3 x`} /> (missing <InlineMath math={String.raw`\cos x\,dx`} />!).</li>
          <li>When product-to-sum leaves a zero-frequency difference (<InlineMath math="A=B" />), <InlineMath math={String.raw`\cos(0) = 1`} /> integrates to <InlineMath math="x" /> rather than dividing by zero!</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Power-reduction, Pythagorean, and product-to-sum identities lower high powers and mixed trig products into elementary terms that differentiate cleanly back to the integrand."
      />
    </div>
  );
};
