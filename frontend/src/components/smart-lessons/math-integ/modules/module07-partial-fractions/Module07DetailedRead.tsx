import React from 'react';
import { Clock, Split, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PartialFractionsStudioLab } from './PartialFractionsStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Split className="w-3.5 h-3.5" />
            Module 07 • Integration by Partial Fractions
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Partial Fraction Integration — Decomposing Rational Functions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Any proper rational polynomial fraction breaks apart uniquely into simpler linear and irreducible quadratic pieces whose integrals reduce immediately to logarithms, powers, and inverse tangents.
        </p>
      </div>

      {/* Section 01: Proper vs Improper & Decomposition Templates */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Polynomial Division &amp; Real Factorization Templates
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math="R(x) = P(x)/Q(x)" /> (<InlineMath math={String.raw`Q \neq 0`} />): if <InlineMath math={String.raw`\deg P \ge \deg Q`} /> (<strong className="text-amber-300">improper</strong>), perform polynomial long division first to write <InlineMath math={String.raw`\frac{P(x)}{Q(x)} = S(x) + \frac{r(x)}{Q(x)}`} /> with <InlineMath math={String.raw`\deg r &lt; \deg Q`} /> (<strong className="text-white">proper</strong>). Factor <InlineMath math="Q(x)" /> over <InlineMath math={String.raw`\mathbb{R}`} /> and assign:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\text{Distinct linear:} \quad & \frac{A}{x-a} + \frac{B}{x-b} \\
\text{Repeated linear } (x-a)^n: \quad & \frac{A_1}{x-a} + \frac{A_2}{(x-a)^2} + \cdots + \frac{A_n}{(x-a)^n} \\
\text{Irreducible quadratic } ax^2+bx+c: \quad & \frac{Ax+B}{ax^2+bx+c}
\end{aligned}`}
          />
          <p className="text-sm text-white/80">
            Similarly, a repeated irreducible quadratic <InlineMath math="Q(x)^n" /> carries <InlineMath math={String.raw`\sum_{k=1}^n \frac{A_k x + B_k}{Q(x)^k}`} />. Integrating each piece yields <InlineMath math={String.raw`A\ln|x-a|`} />, power terms <InlineMath math={String.raw`\frac{A(x-a)^{1-n}}{1-n}\;(n\ge 2)`} />, or <InlineMath math={String.raw`\ln`} /> plus <InlineMath math={String.raw`\arctan`} /> (Module 09).
          </p>
        </div>
      </section>

      <PartialFractionsStudioLab />

      <SolvedExampleCard
        title="Distinct Linear Partial Fraction Decomposition"
        principle={String.raw`Since $\deg(1) < \deg((x-1)(x+2))$, expand into $\frac{A}{x-1} + \frac{B}{x+2}$ on connected intervals excluding $\{-2, 1\}$.`}
        problem={String.raw`Evaluate $\int \frac{1}{(x-1)(x+2)}\,dx$.`}
        steps={[
          { label: 'Clear denominators & solve A, B', content: String.raw`$\frac{1}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2} \implies 1 = A(x+2) + B(x-1)$. Evaluating at $x = 1$ gives $3A = 1 \implies A = \frac{1}{3}$; at $x = -2$ gives $-3B = 1 \implies B = -\frac{1}{3}$.` },
          { label: 'Integrate each logarithmic term', content: String.raw`$\int\left(\frac{1/3}{x-1} - \frac{1/3}{x+2}\right)dx = \frac{1}{3}\ln|x-1| - \frac{1}{3}\ln|x+2| + C$.` },
        ]}
        answer={String.raw`$\frac{1}{3}\ln\left|\frac{x-1}{x+2}\right| + C$ ($x \notin \{-2, 1\}$).`}
        insight={String.raw`Differentiating $\frac{1}{3}[\ln|x-1| - \ln|x+2|]$ returns $\frac{1}{3}\frac{(x+2)-(x-1)}{(x-1)(x+2)} = \frac{1}{(x-1)(x+2)}$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Applying partial fractions directly to an improper fraction (<InlineMath math={String.raw`\deg P \ge \deg Q`} />) without polynomial division loses polynomial quotient terms!</li>
          <li>Omitting intermediate powers for <InlineMath math="(x-a)^n" /> or omitting the linear <InlineMath math="Ax+B" /> numerator over an irreducible quadratic causes inconsistent equations.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Partial fractions turn proper rational expressions (after polynomial division if deg P ≥ deg Q) into elementary logarithmic, power, and inverse-tangent components while retaining denominator exclusions."
      />
    </div>
  );
};
