import React from 'react';
import { Clock, BookOpen, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { DiffEqClassificationLab } from './DiffEqClassificationLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <BookOpen className="w-3.5 h-3.5" />
            Module 01 • Fundamentals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Understanding Differential Equations — Mathematical Relationships Involving Derivatives
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Natural laws rarely tell us the value of a changing quantity directly; instead, they constrain its instantaneous rate of change <InlineMath math="dy/dx" />. A differential equation captures that relationship between an unknown function, its variables, and its derivatives.
        </p>
      </div>

      {/* Section 01: Necessity, Algebraic vs DE, Definition & Variables */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Definition, Independent &amp; Dependent Variables
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Contrast the algebraic equation <InlineMath math="y = 3x + 2" /> (which prescribes one exact line) with the differential equation <InlineMath math="dy/dx = 3" /> (which specifies only the constant slope <InlineMath math="3" />, admitted by infinitely many parallel lines <InlineMath math="y = 3x + C" />). Modeling velocity from position, population growth, radioactive decay, Newton&apos;s law of cooling, or geometrical families with prescribed tangent slopes all produce equations linking unknown functions to their derivatives.
          </p>
          <p>
            An <strong className="text-white">ordinary differential equation (ODE)</strong> involves derivatives of one dependent variable with respect to a single independent variable, written generally as:
          </p>
          <BlockMath math={String.raw`\boxed{F\!\left(x,\, y,\, y',\, y'',\, \ldots,\, y^{(n)}\right) = 0} \qquad\text{and first-order standard form:}\qquad \boxed{\frac{dy}{dx} = f(x, y)}.`} />
          <p>
            Always check which symbol acts as the denominator variable: in <InlineMath math={String.raw`dy/dx = x + y`} />, <InlineMath math="x" /> is independent and <InlineMath math="y" /> is dependent; in <InlineMath math={String.raw`dx/dy + x = y`} />, <InlineMath math="y" /> is independent and <InlineMath math="x" /> is treated as the dependent function <InlineMath math="x(y)" /> (crucial for Modules 06 and 07).
          </p>
        </div>
      </section>

      {/* Section 02: Order vs Degree & Undefined Degree Cases */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Order, Polynomial Degree &amp; Undefined Cases
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">order</strong> of a differential equation is the order of the <strong className="text-white">highest derivative</strong> appearing in it — independent of exponents or term counts. Thus <InlineMath math="dy/dx + y = x" /> has order <InlineMath math="1" />, whereas <InlineMath math={String.raw`d^2y/dx^2 + 3\,dy/dx + y = 0`} /> has order <InlineMath math="2" />.
          </p>
          <p>
            The <strong className="text-white">degree</strong> is the exponent (positive integer power) of that <strong className="text-white">highest-order derivative</strong> <em>only after</em> the equation is expressed as a polynomial in all its derivatives (with coefficients allowed to depend on <InlineMath math="x" /> and <InlineMath math="y" />):
          </p>
          <BlockMath math={String.raw`\left(\frac{d^2y}{dx^2}\right)^3 + \left(\frac{dy}{dx}\right)^5 + y = 0 \implies \boxed{\text{Order} = 2}, \qquad \boxed{\text{Degree} = 3}.`} />
          <p>
            The exponent <InlineMath math="5" /> is ignored because it sits on the lower-order derivative <InlineMath math="dy/dx" />. Whenever derivatives appear inside transcendental or nonpolynomial expressions — such as <InlineMath math={String.raw`\sin(dy/dx) + y = 0`} /> or <InlineMath math={String.raw`e^{dy/dx} = x + y`} /> as written — the equation has <InlineMath math={String.raw`\text{Order} = 1`} /> but its <strong className="text-rose-300">degree is not defined</strong> in the polynomial-in-derivatives sense.
          </p>
        </div>
      </section>

      {/* Section 03: Radical Removal Constraints & Linear vs Nonlinear */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Radical Expressions, Domain Retention &amp; Linearity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Fractional powers or radicals enclosing derivatives must be algebraically cleared before reading off polynomial degree, while <strong className="text-white">preserving the original domain restrictions</strong>. Squaring <InlineMath math={String.raw`\sqrt{1 + (dy/dx)^2} = x`} /> produces:
          </p>
          <BlockMath math={String.raw`1 + \left(\frac{dy}{dx}\right)^2 = x^2 \qquad \text{with } \boxed{\text{Order}=1,\; \text{Degree}=2,\; x \ge 1}.`} />
          <p>
            Discarding <InlineMath math={String.raw`x \ge 1`} /> after squaring would admit spurious negative-<InlineMath math="x" /> branches that violate the nonnegative principal square root. Finally, remember that first order and first degree do <em>not</em> guarantee linearity: a first-order <strong className="text-white">linear ODE in y</strong> requires <InlineMath math="y" /> and <InlineMath math="dy/dx" /> to appear only to the first power with no cross-products:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dy}{dx} + P(x)y = Q(x)} \qquad \text{(Linear)} \qquad\text{vs.}\qquad \frac{dy}{dx} = y^2 + x \qquad \text{(Degree 1, Nonlinear)}.`} />
        </div>
      </section>

      <DiffEqClassificationLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Mistaking the highest power anywhere in the equation (like <InlineMath math="(y')^5" />) for the degree instead of the power on the highest derivative (<InlineMath math="y''" />).</li>
          <li>Assigning degree <InlineMath math="1" /> to <InlineMath math={String.raw`\sin(y') + y = 0`} /> or <InlineMath math={String.raw`e^{y'} = x + y`} /> merely because no integer exponent is printed — polynomial-in-derivatives degree is <em>not defined</em>.</li>
          <li>Assuming <InlineMath math={String.raw`\text{Order} = 1, \text{Degree} = 1`} /> implies linearity (<InlineMath math="y' = y^2 + x" /> is nonlinear!).</li>
          <li>Forgetting real-domain inequalities introduced before squaring radicals (such as <InlineMath math={String.raw`x \ge 1`} /> in <InlineMath math={String.raw`\sqrt{1+(y')^2}=x`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="You can now identify independent and dependent variables, extract order and polynomial degree safely, spot undefined degrees, preserve radical constraints, and separate linear from nonlinear equations. Next, Module 02 examines what it means for a curve family or initial-value curve to solve a differential equation."
      />
    </div>
  );
};
