import React from 'react';
import { Clock, Gauge, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { RelatedRatesStudioLab } from './RelatedRatesStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module13DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Gauge className="w-3.5 h-3.5" />
            Module 13 • Rate of Change &amp; Related Rates
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Rates of Change — Understanding How Related Quantities Vary
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Derivatives extend far beyond slopes on graph paper: every time one geometric or physical quantity evolves with respect to another variable or time <InlineMath math="t" />, the Chain Rule and Product Rule convert geometric constraints into exact instantaneous rates.
        </p>
      </div>

      {/* Section 01: Rates, Units & Time Chain Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Instantaneous Rate, Derivative Units &amp; Time Chain Rule
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Over an interval <InlineMath math="[x_1, x_2]" />, the average rate is <InlineMath math={String.raw`\frac{f(x_2)-f(x_1)}{x_2-x_1}`} />, while the instantaneous rate is <InlineMath math={String.raw`\boxed{\frac{dy}{dx} = f'(x)}`} /> with units equal to <InlineMath math={String.raw`(\text{units of } y)/(\text{units of } x)`} /> (for example, differentiating area in <InlineMath math={String.raw`\mathrm{m}^2`} /> with respect to radius in <InlineMath math={String.raw`\mathrm{m}`} /> carries units of <InlineMath math={String.raw`\mathrm{m}`} /> — literally the boundary circumference!). When <InlineMath math="y=f(x)" /> and <InlineMath math="x=g(t)" />:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}}, \qquad \text{or for } F(x,y)=0: \quad \frac{d}{dt}F(x(t), y(t)) = 0.`} />
        </div>
      </section>

      {/* Section 02: Geometric Rate Laws */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Circle, Sphere, Cylinder, Cone &amp; Moving Ladder Models
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\text{Circle Area } (A=\pi r^2): \quad & \frac{dA}{dr} = 2\pi r \implies \boxed{\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}} \\
\text{Sphere Volume } (V=\tfrac{4}{3}\pi r^3): \quad & \frac{dV}{dr} = 4\pi r^2 \implies \boxed{\frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}} \\
\text{Sphere Surface } (S=4\pi r^2): \quad & \boxed{\frac{dS}{dt} = 8\pi r\,\frac{dr}{dt}} \\
\text{Cylinder } (V=\pi r^2 h): \quad & \boxed{\frac{dV}{dt} = 2\pi rh\,\frac{dr}{dt} + \pi r^2\,\frac{dh}{dt}} \\
\text{Cone } (V=\tfrac{1}{3}\pi r^2 h): \quad & \boxed{\frac{dV}{dt} = \frac{\pi}{3}\!\left(2rh\,\frac{dr}{dt} + r^2\,\frac{dh}{dt}\right)}
\end{aligned}`}
          />
          <p>
            Notice how expanding circle area and sphere volume grow proportionally to circumference (<InlineMath math={String.raw`2\pi r`} />) and surface area (<InlineMath math={String.raw`4\pi r^2`} />): a constant radial growth rate <InlineMath math="dr/dt" /> does <em>not</em> produce a constant area or volume growth rate! For a cylinder or cone where both <InlineMath math="r(t)" /> and <InlineMath math="h(t)" /> vary, never freeze either radius or height before differentiating unless explicitly given as constant (or related by a constraint such as similar-triangle <InlineMath math={String.raw`r/h = \text{const}`} />).
          </p>
        </div>
      </section>

      {/* Section 03: General 8-Step Related-Rates Workflow */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Invariant Related-Rates Procedure
        </div>
        <ol className="list-decimal pl-6 text-sm text-[#CAD4E5] space-y-1">
          <li>Identify all time-varying quantities vs. true constants (e.g. ladder length <InlineMath math="L" />).</li>
          <li>Write the geometric equation binding the variables before plugging in instantaneous numbers.</li>
          <li>Differentiate implicitly with respect to <InlineMath math="t" /> using Chain and Product rules.</li>
          <li>Substitute the snapshot values only <em>after</em> differentiation, solve, and verify sign and units.</li>
        </ol>
      </section>

      <RelatedRatesStudioLab />

      <SolvedExampleCard
        title="Related Rates of a Sliding Ladder Against a Vertical Wall"
        principle={String.raw`Differentiate the Pythagorean invariant $x(t)^2 + y(t)^2 = L^2$ with respect to $t$ before substituting the instantaneous coordinates.`}
        problem={String.raw`A $5\text{ m}$ ladder leans against a vertical wall. The base slides outward at $\frac{dx}{dt} = 2\text{ m/s}$. How fast is the top of the ladder moving when the base is $x = 3\text{ m}$ from the wall?`}
        steps={[
          { label: 'Find instantaneous wall height y', content: String.raw`From $x^2 + y^2 = 5^2$, when $x = 3$, $y = \sqrt{25 - 9} = 4\text{ m}$.` },
          { label: 'Differentiate the constraint wrt time t', content: String.raw`Since length $L=5$ is constant, $\frac{d}{dt}(x^2 + y^2) = 0 \implies 2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \implies \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$.` },
          { label: 'Substitute snapshot values & interpret sign', content: String.raw`$\frac{dy}{dt} = -\frac{3}{4}(2) = -1.5\text{ m/s}$.` },
        ]}
        answer={String.raw`$\frac{dy}{dt} = -1.5\text{ m/s}$ (the top slides downward at $1.5\text{ m/s}$).`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Plugging <InlineMath math="x = 3" /> in before differentiating freezes a changing variable as a constant and yields <InlineMath math="0" />!</li>
          <li>Always report negative rates when quantities shrink (<InlineMath math="dy/dt &lt; 0" /> as the ladder top descends).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={12}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Related rates apply implicit Chain Rule differentiation to geometric invariants before substituting snapshot numbers, linking dimensions, directions of change, and exact physical units."
      />
    </div>
  );
};
