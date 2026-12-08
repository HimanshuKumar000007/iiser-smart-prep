import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { SolutionFamiliesStudioLab } from './SolutionFamiliesStudioLab';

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
            <Layers className="w-3.5 h-3.5" />
            Module 02 • Solution Families
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Solution Families — General, Particular, Explicit, Implicit &amp; Constant Solutions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Solving a differential equation does not merely produce a single number; it yields functions defined on connected intervals whose derivatives identically satisfy the equation everywhere on that interval.
        </p>
      </div>

      {/* Section 01: Definition, General Solution & Particular Solution */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • What Constitutes a Solution &amp; General vs. Particular Solutions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A differentiable function <InlineMath math={String.raw`y = \phi(x)`} /> is a <strong className="text-white">solution</strong> of an ODE on a connected open interval <InlineMath math="I" /> if substituting <InlineMath math={String.raw`\phi(x)`} /> and its derivatives reduces the differential equation to an identity across all <InlineMath math={String.raw`x \in I`} />. For <InlineMath math="dy/dx = 2x" />, direct integration yields a one-parameter family:
          </p>
          <BlockMath math={String.raw`\frac{dy}{dx} = 2x \implies \boxed{y = x^2 + C}, \qquad \text{verified by } \frac{d}{dx}(x^2 + C) = 2x.`} />
          <p>
            Under standard regularity conditions, a <strong className="text-white">general solution</strong> of a first-order ODE contains <InlineMath math="1" /> essential arbitrary constant (and an <InlineMath math="n" />th-order ODE commonly carries <InlineMath math="n" /> independent constants — caution: singular or exceptional solutions can lie outside one single formula). Selecting specific values for those constants gives a <strong className="text-white">particular solution</strong>. Geometrically, an <strong className="text-white">initial condition</strong> <InlineMath math="y(x_0) = y_0" /> picks the curve passing through <InlineMath math="(x_0, y_0)" />:
          </p>
          <BlockMath math={String.raw`y = x^2 + C \;\;\text{with}\;\; y(1) = 3 \implies 3 = 1^2 + C \implies C = 2 \implies \boxed{y = x^2 + 2}.`} />
        </div>
      </section>

      {/* Section 02: Explicit, Implicit, Constant Solutions & Connected Domains */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Explicit vs. Implicit, Equilibrium Constants &amp; Solution Intervals
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Solutions appear either in <strong className="text-white">explicit form</strong> <InlineMath math={String.raw`\boxed{y = f(x)}`} /> or in <strong className="text-white">implicit relation form</strong> <InlineMath math={String.raw`\boxed{F(x, y) = C}`} />, which may implicitly encode multiple branches on separate sub-domains. Solving <InlineMath math="y" /> explicitly is neither always necessary nor algebraically possible.
          </p>
          <p>
            A <strong className="text-white">constant (equilibrium) solution</strong> <InlineMath math="y = c" /> has <InlineMath math="dy/dx = 0" />, so it solves <InlineMath math="y' = f(x, y)" /> whenever <InlineMath math="f(x, c) = 0" /> identically on <InlineMath math="I" />. These horizontal curves are frequently lost when dividing by expressions involving <InlineMath math="y" /> during separation. Finally, solutions live on <strong className="text-white">connected intervals</strong>: if an ODE contains <InlineMath math="1/x" />, no single valid interval crosses <InlineMath math="x = 0" />, because a pole breaks differentiability.
          </p>
        </div>
      </section>

      {/* Section 03: Slope Fields */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Visualizing Local Tangent Directions via Slope Fields
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Even before integrating <InlineMath math="dy/dx = f(x, y)" />, the right-hand side evaluates the exact slope <InlineMath math="m = f(x, y)" /> at every valid grid point <InlineMath math="(x, y)" />. Drawing tiny line segments with direction <InlineMath math="(1, f(x, y))" /> builds a <strong className="text-white">slope field</strong> (direction field). Every true solution curve <InlineMath math="y(x)" /> must be tangent to the field segment at every point it traverses — letting us distinguish qualitative curve families directly from the geometry.
          </p>
        </div>
      </section>

      <SolutionFamiliesStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Counting <InlineMath math="y = C_1 e^{x + C_2}" /> as two constants when <InlineMath math="e^{C_2}" /> merges into <InlineMath math="C = C_1 e^{C_2}" /> (only <em>one</em> independent essential constant).</li>
          <li>Confusing a slope field grid with an actual solution curve, or ignoring domain singularities (e.g., evaluating <InlineMath math="C" /> across <InlineMath math="x = 0" /> for <InlineMath math="1/x" />).</li>
          <li>Assuming an initial condition automatically guarantees uniqueness when continuity/Lipschitz hypotheses fail.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="A general solution represents a parameterized curve family aligned everywhere with the equation's slope field, while an initial condition selects a particular branch on a connected domain. Next, Module 03 reverses this perspective: given a curve family, how do we eliminate its constants to form the ODE?"
      />
    </div>
  );
};
