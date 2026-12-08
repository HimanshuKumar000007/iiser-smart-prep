import React from 'react';
import { Clock, Zap, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { IntegratingFactorStudioLab } from './IntegratingFactorStudioLab';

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
            <Zap className="w-3.5 h-3.5" />
            Module 06 • Linear Equations in y
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Linear Differential Equations in y — Integrating Factors and Complete Derivation
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          An equation like <InlineMath math="y' + P(x)y = Q(x)" /> is rarely separable directly, yet multiplying by a carefully derived <strong className="text-white">integrating factor</strong> collapses the entire left-hand side into a single Product Rule derivative.
        </p>
      </div>

      {/* Section 01: Normalization & Integrating Factor Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Standard Form Normalization &amp; Why Integrating Factors Work
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A first-order <strong className="text-white">linear ODE in y</strong> has standard form <InlineMath math={String.raw`\boxed{\frac{dy}{dx} + P(x)y = Q(x)}`} />. If given <InlineMath math="A(x)y' + B(x)y = C(x)" />, you <strong className="text-white">must divide by A(x) first</strong> (excluding points where <InlineMath math="A(x) = 0" />) so the coefficient of <InlineMath math="dy/dx" /> equals <InlineMath math="1" />, giving <InlineMath math="P(x) = B(x)/A(x)" /> and <InlineMath math="Q(x) = C(x)/A(x)" />.
          </p>
          <p>
            Because <InlineMath math="y' + Py" /> is not automatically a product derivative, multiply the normalized equation by a nonzero auxiliary factor <InlineMath math={String.raw`\mu(x)`} /> and match it to <InlineMath math={String.raw`(\mu y)' = \mu y' + \mu' y`} />:
          </p>
          <BlockMath math={String.raw`\mu(x)y' + \mu(x)P(x)y = \mu(x)Q(x) \quad\text{equals}\quad \frac{d}{dx}\bigl[\mu(x)y\bigr] \iff \boxed{\mu'(x) = \mu(x)P(x)}.`} />
          <p>
            Separating variables on this auxiliary ODE gives <InlineMath math={String.raw`d\mu/\mu = P(x)\,dx \implies \ln|\mu| = \int P(x)\,dx`} />. Choosing the simplest positive representative (scaling <InlineMath math={String.raw`\mu`} /> by any nonzero constant cancels across the equation, so no arbitrary constant is added inside <InlineMath math={String.raw`\mu`} />) gives the <strong className="text-white">integrating factor</strong> and complete solution:
          </p>
          <BlockMath math={String.raw`\boxed{\text{I.F. } = \mu(x) = e^{\int P(x)\,dx}}, \qquad \frac{d}{dx}\bigl[\mu(x)y\bigr] = \mu(x)Q(x) \implies \boxed{y \cdot (\text{I.F.}) = \int Q(x)\,(\text{I.F.})\,dx + C}.`} />
        </div>
      </section>

      {/* Section 02: IVP Integral Form & Key Special Cases */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Definite IVP Formulation &amp; Important Special Cases
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Defining <InlineMath math={String.raw`\mu(x) = \exp\!\left(\int_{x_0}^x P(t)\,dt\right)`} /> sets <InlineMath math={String.raw`\mu(x_0) = 1`} />, yielding the clean definite IVP formula whenever <InlineMath math="P, Q" /> are continuous on the interval containing <InlineMath math="x_0" /> (valid even when the antiderivative is non-elementary!):
          </p>
          <BlockMath math={String.raw`\boxed{y(x) = \frac{y_0 + \int_{x_0}^x \mu(t)Q(t)\,dt}{\mu(x)}}.`} />
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Homogeneous linear case (Q = 0):</strong> <InlineMath math="y' + P(x)y = 0" /> collapses directly to <InlineMath math={String.raw`\boxed{y = C e^{-\int P(x)\,dx}}`} /> (including <InlineMath math="y = 0" /> for <InlineMath math="C = 0" />).</li>
            <li><strong className="text-white">Direct integral case (P = 0):</strong> <InlineMath math={String.raw`\mu = e^0 = 1`} />, leaving <InlineMath math={String.raw`\boxed{y = \int Q(x)\,dx + C}`} />.</li>
            <li><strong className="text-white">Constant-coefficient case (y&apos; + ay = b):</strong> <InlineMath math={String.raw`\mu = e^{ax}`} /> gives <InlineMath math={String.raw`\boxed{y = \frac{b}{a} + Ce^{-ax}}`} /> for <InlineMath math={String.raw`a \neq 0`} /> (approaching equilibrium <InlineMath math="y = b/a" /> when <InlineMath math="a &gt; 0" />), or <InlineMath math="y = bx + C" /> when <InlineMath math="a = 0" />.</li>
          </ul>
        </div>
      </section>

      <IntegratingFactorStudioLab />

      <SolvedExampleCard
        title="Solving dy/dx + (2/x)y = x via Integrating Factor"
        principle="Confirm coefficient of $y'$ is $1$ on $x \neq 0$, compute $\mu(x) = e^{\int (2/x)\,dx}$, rewrite as $\frac{d}{dx}(\mu y) = \mu Q$, and divide by $\mu$."
        problem="Find the general solution of $\frac{dy}{dx} + \frac{2}{x}y = x$ on a connected interval avoiding $x = 0$, and verify."
        steps={[
          {
            label: 'Identify P(x), Q(x) and Integrating Factor',
            content: 'Here $P(x) = \\frac{2}{x}$ and $Q(x) = x$ on $x \\neq 0$. Compute $\\mu(x) = e^{\\int (2/x)\\,dx} = e^{2\\ln|x|} = |x|^2 = x^2$.',
          },
          {
            label: 'Multiply and collapse to product derivative',
            content: 'Multiply every term by $x^2$: $x^2\\frac{dy}{dx} + 2xy = x^3 \\implies \\frac{d}{dx}(x^2 y) = x^3$.',
          },
          {
            label: 'Integrate and solve for y',
            content: 'Integrate with respect to $x$: $x^2 y = \\frac{x^4}{4} + C \\implies y = \\frac{x^2}{4} + \\frac{C}{x^2}$.',
          },
        ]}
        answer="$\boxed{y = \frac{x^2}{4} + \frac{C}{x^2}} \quad (x \neq 0)$"
        insight="Verification: $y' + \\frac{2}{x}y = (\\frac{x}{2} - \\frac{2C}{x^3}) + \\frac{2}{x}(\\frac{x^2}{4} + \\frac{C}{x^2}) = \\frac{x}{2} + \\frac{x}{2} = x$. Always isolate connected intervals $(0, \\infty)$ or $(-\\infty, 0)$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Computing <InlineMath math={String.raw`e^{\int B(x)\,dx}`} /> directly without first dividing <InlineMath math="A(x)y' + B(x)y = C(x)" /> by <InlineMath math="A(x)" />.</li>
          <li>Forgetting to multiply <InlineMath math="Q(x)" /> by <InlineMath math={String.raw`\mu(x)`} />, adding <InlineMath math="+C" /> <em>after</em> dividing by <InlineMath math={String.raw`\mu`} /> instead of <em>inside</em> the division, or flipping the sign of <InlineMath math="P(x)" /> (for <InlineMath math="y' - 2y = Q" />, <InlineMath math={String.raw`\mu = e^{-2x}`} />, not <InlineMath math="e^{2x}" />!).</li>
          <li>Ignoring poles created when normalizing <InlineMath math="A(x) = 0" /> (e.g., <InlineMath math="x = 0" /> in <InlineMath math="xy' + 2y = x^2" />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The integrating-factor method solves every standard first-order linear ODE in y once A(x) is normalized and poles are respected. When an equation fails linearity in y—for example dy/dx = 1/(x+y)—Module 07 simply exchanges the roles of x and y."
      />
    </div>
  );
};
