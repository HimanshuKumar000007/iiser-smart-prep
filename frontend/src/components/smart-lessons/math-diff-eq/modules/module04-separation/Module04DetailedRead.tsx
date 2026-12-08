import React from 'react';
import { Clock, Split, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SeparationStudioLab } from './SeparationStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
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
            Module 04 • Separation of Variables
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Separation of Variables — Transforming ODEs into Direct Integrals
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Whenever the right-hand side of a first-order equation factors into a pure function of <InlineMath math="x" /> times a pure function of <InlineMath math="y" />, isolating each variable on its own side turns the differential equation into Chapter 12 antiderivatives.
        </p>
      </div>

      {/* Section 01: Definition, Chain-Rule Derivation & Single Constant */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Factorable Form &amp; Rigorous Chain-Rule Justification
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A first-order equation is <strong className="text-white">separable</strong> if it can be written as a product <InlineMath math={String.raw`\boxed{\frac{dy}{dx} = f(x)g(y)}`} /> (or equivalently <InlineMath math={String.raw`M(x)\,dx + N(y)\,dy = 0`} />). Why is treating <InlineMath math="dy/dx" /> as a separable fraction valid? Wherever <InlineMath math={String.raw`g(y) \neq 0`} />, divide by <InlineMath math="g(y)" /> and let <InlineMath math="H(y)" /> be an antiderivative of <InlineMath math="1/g(y)" /> (so <InlineMath math="H'(y) = 1/g(y)" />). By the Chain Rule:
          </p>
          <BlockMath math={String.raw`\frac{d}{dx}\bigl[H(y(x))\bigr] = H'(y)\frac{dy}{dx} = \frac{1}{g(y)}\frac{dy}{dx} = f(x) \implies \boxed{\int \frac{dy}{g(y)} = \int f(x)\,dx + C}.`} />
          <p>
            Notice that adding <InlineMath math="C_1" /> on the left and <InlineMath math="C_2" /> on the right leaves <InlineMath math="H(y) = F(x) + (C_2 - C_1)" />, so only <strong className="text-white">one</strong> combined arbitrary constant <InlineMath math="C" /> is ever needed. Similarly, <InlineMath math={String.raw`M(x)\,dx + N(y)\,dy = 0`} /> integrates to <InlineMath math={String.raw`\int M(x)\,dx + \int N(y)\,dy = C`} />. Do <em>not</em> attempt to separate non-factorable sums like <InlineMath math="y' = x + y" />!
          </p>
        </div>
      </section>

      {/* Section 02: Constant Solutions Lost During Division & Exponential Structure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Recovering Lost Constant Solutions &amp; Exponential Structure
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Dividing by <InlineMath math="g(y)" /> silently discards every root <InlineMath math="y = c" /> where <InlineMath math="g(c) = 0" />, even though the constant function <InlineMath math={String.raw`y(x) \equiv c`} /> satisfies <InlineMath math="dy/dx = 0 = f(x)g(c)" />. <strong className="text-white">Always solve g(y) = 0 before dividing!</strong>
          </p>
          <BlockMath math={String.raw`\frac{dy}{dx} = ky \;\;(y \neq 0) \implies \frac{dy}{y} = k\,dx \implies \ln|y| = kx + C_1 \implies |y| = e^{C_1}e^{kx}.`} />
          <p>
            Because <InlineMath math="e^{C_1} &gt; 0" />, absorbing <InlineMath math={String.raw`\pm e^{C_1}`} /> yields <InlineMath math="y = A e^{kx}" /> (<InlineMath math={String.raw`A \neq 0`} />). Explicitly checking <InlineMath math="g(0) = 0" /> restores the missing zero solution (<InlineMath math="A = 0" />), giving the complete family <InlineMath math={String.raw`\boxed{y = Ae^{kx},\; A \in \mathbb{R}}`} />. Likewise, for <InlineMath math="y' = y(y - 1)" />, checking <InlineMath math="g(y)=0" /> secures both equilibria <InlineMath math="y = 0" /> and <InlineMath math="y = 1" /> alongside <InlineMath math={String.raw`\ln|(y-1)/y| = x + C`} />.
          </p>
        </div>
      </section>

      <SeparationStudioLab />

      <SolvedExampleCard
        title="Solving dy/dx = x(1 + y²) via Separation"
        principle="Check zero-factor equilibria first ($1 + y^2 > 0$ has no real roots), separate variables, integrate, and verify using $\sec^2\theta = 1 + \tan^2\theta$."
        problem="Find the general solution of $\frac{dy}{dx} = x(1 + y^2)$ on a connected real interval and verify your solution by differentiation."
        steps={[
          {
            label: 'Check constant solutions & separate variables',
            content: 'Since $g(y) = 1 + y^2 \\ge 1 > 0$, there are no constant solutions and dividing by $1 + y^2$ loses nothing: $\\frac{dy}{1 + y^2} = x\\,dx$.',
          },
          {
            label: 'Integrate both sides',
            content: '$\\int \\frac{dy}{1 + y^2} = \\int x\\,dx + C \\implies \\arctan y = \\frac{x^2}{2} + C$.',
          },
          {
            label: 'Solve explicitly on valid principal interval',
            content: 'Restricting $\\frac{x^2}{2} + C \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ gives $y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)$.',
          },
        ]}
        answer="$\boxed{y = \tan\!\left(\frac{x^2}{2} + C\right)}$ (on a connected interval avoiding tangent poles $\frac{x^2}{2}+C = \frac{\pi}{2} + k\pi$)."
        insight="Verification: Differentiating gives $y' = x\\sec^2(\\frac{x^2}{2}+C) = x\\bigl[1 + \\tan^2(\\frac{x^2}{2}+C)\\bigr] = x(1 + y^2)$ cleanly."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Dividing by <InlineMath math="y" /> or <InlineMath math="y - 1" /> and forgetting to list <InlineMath math="y = 0" /> or <InlineMath math="y = 1" /> (for instance, <InlineMath math="y' = y^2" /> yields <InlineMath math="y = -1/(x+C)" /> <em>plus</em> the separate constant solution <InlineMath math="y = 0" />).</li>
          <li>Trying to separate additive expressions such as <InlineMath math="dy/dx = x + y" /> or dropping absolute value bars inside <InlineMath math={String.raw`\ln|y|`} /> before branch/sign analysis.</li>
          <li>Connecting branches across finite-time blow-up poles (such as <InlineMath math="x = -C" /> in <InlineMath math="-1/(x+C)" /> or tangent asymptotes in <InlineMath math={String.raw`\tan(x^2/2+C)`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Separation solves any factorable dy/dx = f(x)g(y) cleanly once zero-factor equilibria and poles are tracked. When x and y are coupled through ratios like (x+y)/(x−y) rather than a clean product, Module 05 shows how v = y/x reduces them back to separable equations."
      />
    </div>
  );
};
