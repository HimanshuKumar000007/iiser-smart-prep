import React from 'react';
import { Clock, ArrowLeftRight, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ReverseVariableLinearLab } from './ReverseVariableLinearLab';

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
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Module 07 • Linear Equations in x
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Reversing the Independent Variable — Linear Equations of the Form dx/dy + P(y)x = Q(y)
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Differential equations are symmetric in <InlineMath math="x" /> and <InlineMath math="y" />. Many equations that look stubbornly nonlinear when viewed for <InlineMath math="dy/dx" /> become effortless first-order linear equations the moment we treat <InlineMath math="y" /> as the independent variable and solve for <InlineMath math="x(y)" />.
        </p>
      </div>

      {/* Section 01: Variable-Role Reversal & Complete IF in y Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Standard Form in x &amp; Integrating Factor in y
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A first-order ODE is <strong className="text-white">linear in x</strong> when <InlineMath math="x" /> and <InlineMath math="dx/dy" /> appear only to the first degree:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dx}{dy} + P(y)x = Q(y)} \qquad \text{(after dividing } A(y)\frac{dx}{dy} + B(y)x = C(y) \text{ by } A(y) \neq 0\text{)}.`} />
          <p>
            Repeating the exact Product Rule logic from Module 06 — now differentiating <InlineMath math={String.raw`\mu(y)x(y)`} /> with respect to <InlineMath math="y" /> — gives <InlineMath math={String.raw`d\mu/dy = \mu P(y)`} />, so the integrating factor and general solution are:
          </p>
          <BlockMath math={String.raw`\boxed{\text{I.F. } = \mu(y) = e^{\int P(y)\,dy}}, \qquad \frac{d}{dy}\bigl[\mu(y)x\bigr] = \mu(y)Q(y) \implies \boxed{x\cdot(\text{I.F.}) = \int Q(y)\,(\text{I.F.})\,dy + C}.`} />
        </div>
      </section>

      {/* Section 02: Derivative Reversal Conditions & Full Comparison Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Spotting Linear-in-x via Derivative Reversal &amp; Comparison
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math={String.raw`\frac{dy}{dx} = \frac{1}{x + y}`} />, which is neither separable nor homogeneous nor linear in <InlineMath math="y" />. Wherever <InlineMath math={String.raw`x + y \neq 0`} /> and the curve forms a locally invertible differentiable branch, taking reciprocals (<InlineMath math={String.raw`dx/dy = 1/(dy/dx)`} />) flips the equation cleanly:
          </p>
          <BlockMath math={String.raw`\frac{dx}{dy} = x + y \implies \boxed{\frac{dx}{dy} - x = y}, \qquad \mu(y) = e^{-y} \implies x = -y - 1 + Ce^y.`} />
          <p>
            Caution: never invert <InlineMath math="dy/dx" /> blindly at points where <InlineMath math="dy/dx = 0" /> or is undefined, and remember when graphing that a solution <InlineMath math="x = g(y)" /> plots points as <InlineMath math={String.raw`\mathbf{(g(y), y)}`} /> (not <InlineMath math="(x, g(x))" />!).
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="p-3">Property</th>
                  <th className="p-3">Linear in y</th>
                  <th className="p-3">Linear in x</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[#CAD4E5]">
                <tr><td className="p-3 font-semibold text-white">Independent / Dependent</td><td className="p-3">x independent · y dependent</td><td className="p-3">y independent · x dependent</td></tr>
                <tr><td className="p-3 font-semibold text-white">Standard Form</td><td className="p-3"><InlineMath math="dy/dx + P(x)y = Q(x)" /></td><td className="p-3"><InlineMath math="dx/dy + P(y)x = Q(y)" /></td></tr>
                <tr><td className="p-3 font-semibold text-white">Integrating Factor</td><td className="p-3"><InlineMath math={String.raw`e^{\int P(x)\,dx}`} /></td><td className="p-3"><InlineMath math={String.raw`e^{\int P(y)\,dy}`} /></td></tr>
                <tr><td className="p-3 font-semibold text-white">Solution / Graph</td><td className="p-3"><InlineMath math="y = f(x)" /> · plot <InlineMath math="(x, f(x))" /></td><td className="p-3"><InlineMath math="x = g(y)" /> · plot <InlineMath math="(g(y), y)" /></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ReverseVariableLinearLab />

      <SolvedExampleCard
        title="Solving dx/dy + (1/y)x = y² via Integrating Factor in y"
        principle="Treat $y$ as the independent variable on a connected interval avoiding $y = 0$, compute $\mu(y) = e^{\int (1/y)\,dy}$, and collapse $\frac{d}{dy}(xy) = y^3$."
        problem="Solve $\frac{dx}{dy} + \frac{1}{y}x = y^2$ for $y \neq 0$, and verify by differentiating with respect to $y$."
        steps={[
          {
            label: 'Identify P(y), Q(y) and Integrating Factor in y',
            content: 'Here $P(y) = \\frac{1}{y}$ and $Q(y) = y^2$. For $y \\neq 0$, $\\mu(y) = e^{\\int (1/y)\\,dy} = e^{\\ln|y|} = |y|$, so $\\mu(y) = y$ works cleanly on either connected branch $(0, \\infty)$ or $(-\\infty, 0)$.',
          },
          {
            label: 'Multiply and collapse product derivative in y',
            content: 'Multiply by $y$: $y\\frac{dx}{dy} + x = y^3 \\implies \\frac{d}{dy}(xy) = y^3$.',
          },
          {
            label: 'Integrate with respect to y and solve for x',
            content: 'Integrate wrt $y$: $xy = \\frac{y^4}{4} + C \\implies x = \\frac{y^3}{4} + \\frac{C}{y}$.',
          },
        ]}
        answer="$\boxed{x = \frac{y^3}{4} + \frac{C}{y}} \quad (y \neq 0)$"
        insight="Verification wrt $y$: $\\frac{dx}{dy} + \\frac{x}{y} = (\\frac{3y^2}{4} - \\frac{C}{y^2}) + (\\frac{y^2}{4} + \\frac{C}{y^2}) = y^2$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Integrating with respect to <InlineMath math="x" /> instead of <InlineMath math="y" /> when computing <InlineMath math={String.raw`\int P(y)\,dy`} /> or <InlineMath math={String.raw`\int Q(y)\mu(y)\,dy`} />.</li>
          <li>Allowing <InlineMath math="P(y)" /> or <InlineMath math="Q(y)" /> to still contain <InlineMath math="x" /> inside the linear-in-<InlineMath math="x" /> standard form.</li>
          <li>Plotting <InlineMath math="x = g(y)" /> curves backwards as <InlineMath math="(x, g(x))" /> or ignoring <InlineMath math="y = 0" /> singularities in <InlineMath math="1/y" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="With Linear-in-x mastered alongside Separation, Homogeneous, and Linear-in-y, you hold every core analytical first-order method on the syllabus. Module 08 ties them together with a decision tree, overlapping methods, physical growth/cooling models, and solution verification."
      />
    </div>
  );
};
