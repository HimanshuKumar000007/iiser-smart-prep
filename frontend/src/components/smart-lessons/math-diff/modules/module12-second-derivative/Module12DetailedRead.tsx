import React from 'react';
import { Clock, Activity, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SecondOrderStudioLab } from './SecondOrderStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Activity className="w-3.5 h-3.5" />
            Module 12 • Second-Order Derivatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Second Derivatives — Understanding How Slopes Change
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          If <InlineMath math="f'(x)" /> tells us how fast height changes, <InlineMath math="f''(x)" /> tells us how fast the tangent slope itself bends — connecting physics acceleration directly to geometric concavity.
        </p>
      </div>

      {/* Section 01: Definition, Acceleration & Standard Results */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Definition, Acceleration &amp; Standard Second Derivatives
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\boxed{f''(x) = \frac{d}{dx}\bigl(f'(x)\bigr) = \frac{d^2y}{dx^2}}, \qquad v = \frac{ds}{dt} \implies \boxed{a = \frac{dv}{dt} = \frac{d^2s}{dt^2}}.`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
              <div><InlineMath math={String.raw`(x^n)'' = n(n-1)x^{n-2}\;(n \ge 2),\quad (ax+b)'' = 0`} /></div>
              <div><InlineMath math={String.raw`(\sin x)'' = -\sin x,\qquad (\cos x)'' = -\cos x`} /></div>
            </div>
            <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
              <div><InlineMath math={String.raw`(e^x)'' = e^x,\qquad (e^{kx})'' = k^2 e^{kx}`} /></div>
              <div><InlineMath math={String.raw`(\ln x)'' = -\frac{1}{x^2}\;(x > 0)`} /></div>
            </div>
          </div>
          <BlockMath
            math={String.raw`\text{Product:} \quad \boxed{(uv)'' = u''v + 2u'v' + uv''}, \qquad\qquad \text{Composite:} \quad \boxed{[f(g(x))]'' = f''(g(x))[g'(x)]^2 + f'(g(x))g''(x)}.`}
          />
        </div>
      </section>

      {/* Section 02: Implicit & Parametric Second Derivatives */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Second-Order Implicit &amp; Parametric Differentiation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Reusing our circle <InlineMath math="x^2 + y^2 = r^2" />: from <InlineMath math="x + yy' = 0" />, differentiate wrt <InlineMath math="x" /> once more using the Product Rule:
          </p>
          <BlockMath
            math={String.raw`1 + (y')^2 + yy'' = 0 \implies y'' = -\frac{1 + (-x/y)^2}{y} = -\frac{y^2 + x^2}{y^3} = \boxed{-\frac{r^2}{y^3}} \quad (y \neq 0).`}
          />
          <p>
            For a parametric curve <InlineMath math="x = x(t), y = y(t)" />, remember you must differentiate <InlineMath math="dy/dx" /> with respect to <InlineMath math="t" /> and then divide by <InlineMath math="dx/dt" /> (<InlineMath math={String.raw`x'(t) \neq 0`} />):
          </p>
          <BlockMath
            math={String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}(dy/dx)}{dx/dt} = \frac{\dfrac{d}{dt}\left(\frac{y'}{x'}\right)}{x'} = \boxed{\frac{x'y'' - y'x''}{(x')^3}} \qquad (x' = dx/dt,\; y' = dy/dt).`}
          />
        </div>
      </section>

      <SecondOrderStudioLab />

      <SolvedExampleCard
        title="Parametric Second Derivative without Ratio Confusion"
        principle={String.raw`Compute $\frac{d^2y}{dx^2} = \frac{d}{dt}\!\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$, NOT $\frac{y''(t)}{x''(t)}$.`}
        problem={String.raw`For the curve $x = t^2,\; y = t^3$, compute $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$ at $t = 2$.`}
        steps={[
          { label: 'Find first parametric derivative', content: String.raw`$\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 3t^2$. For $t \neq 0$, $\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3}{2}t$. At $t = 2$, $\frac{dy}{dx} = 3$.` },
          { label: 'Differentiate wrt t, then scale by 1/(dx/dt)', content: String.raw`$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{3}{2}t\right)}{2t} = \frac{3/2}{2t} = \frac{3}{4t}$. At $t = 2$, $\frac{d^2y}{dx^2} = \frac{3}{8}$.` },
        ]}
        answer={String.raw`At $t = 2$: $\frac{dy}{dx} = 3$ and $\frac{d^2y}{dx^2} = \frac{3}{8}$.`}
        insight={String.raw`Notice that taking $\frac{y''(t)}{x''(t)} = \frac{6t}{2} = 6$ at $t=2$ gives the completely wrong value $6 \neq \frac{3}{8}$!`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li><InlineMath math={String.raw`f''(x) \neq [f'(x)]^2`} /> — the superscript denotes second derivative, never squaring!</li>
          <li>Never compute parametric <InlineMath math="d^2y/dx^2" /> by dividing <InlineMath math="d^2y/dt^2" /> by <InlineMath math="d^2x/dt^2" />.</li>
          <li>A function can possess <InlineMath math="f'(a)" /> without possessing <InlineMath math="f''(a)" /> (for instance <InlineMath math="x|x|" /> at <InlineMath math="0" />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Second-order derivatives track how slopes evolve, underpinning acceleration, implicit curvature y'' = -r²/y³ on circles, and parametric d²y/dx² — opening the door directly to Applications of Derivatives."
      />
    </div>
  );
};
