import React from 'react';
import { Clock, Orbit, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ImplicitParametricLab } from './ImplicitParametricLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Orbit className="w-3.5 h-3.5" />
            Module 10 • Implicit &amp; Parametric Differentiation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Differentiating Curves Beyond Explicit Functions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Circles, ellipses, and trajectories fail the vertical line test globally — yet locally along smooth branches, implicit and parametric differentiation extract exact slopes without solving explicitly for <InlineMath math="y" />.
        </p>
      </div>

      {/* Section 01: Implicit Differentiation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Implicit Equations F(x, y) = 0 &amp; Smooth Branches
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Whenever an implicit relation <InlineMath math="F(x, y) = 0" /> defines <InlineMath math="y = y(x)" /> locally as a differentiable branch, differentiate both sides with respect to <InlineMath math="x" /> treating <InlineMath math="y" /> as a function of <InlineMath math="x" /> via the Chain Rule:
          </p>
          <BlockMath
            math={String.raw`\frac{d}{dx}(y^n) = n y^{n-1} y', \qquad \frac{d}{dx}(xy) = y + x y', \qquad \frac{d}{dx}(\sin y) = \cos y \cdot y'.`}
          />
          <p>
            For the circle <InlineMath math="x^2 + y^2 = r^2" />, differentiating gives <InlineMath math="2x + 2y y' = 0" />, so <InlineMath math={String.raw`\boxed{y' = -\frac{x}{y}}`} /> (<InlineMath math={String.raw`y \neq 0`} />). At the horizontal endpoints <InlineMath math={String.raw`(\pm r, 0)`} /> where <InlineMath math="y = 0" />, the curve has vertical tangents <InlineMath math={String.raw`x = \pm r`} />.
          </p>
          <p className="text-sm text-white/80">
            As a shortcut on regular points where partial derivative <InlineMath math={String.raw`F_y \neq 0`} />, <InlineMath math={String.raw`\boxed{\frac{dy}{dx} = -\frac{F_x}{F_y}}`} /> (keeping in mind both <InlineMath math="F_x" /> and <InlineMath math="F_y" /> treat the other variable temporarily constant).
          </p>
        </div>
      </section>

      {/* Section 02: Parametric Differentiation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Parametric Curves x = f(t), y = g(t) &amp; Tangent Direction
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            When <InlineMath math="x = f(t)" /> and <InlineMath math="y = g(t)" /> share a parameter <InlineMath math="t" />, applying the Chain Rule <InlineMath math={String.raw`\frac{dy}{dt} = \frac{dy}{dx}\frac{dx}{dt}`} /> wherever <InlineMath math={String.raw`\frac{dx}{dt} \neq 0`} /> yields:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dy}{dx} = \frac{dy/dt}{dx/dt}}, \qquad \frac{dx}{dt} \neq 0.`} />
          <p>
            Better yet, think in terms of the <strong className="text-white">parametric velocity / tangent vector</strong> <InlineMath math={String.raw`\vec{d} = \left(\frac{dx}{dt}, \frac{dy}{dt}\right)`} />: horizontal tangents occur where <InlineMath math="dy/dt = 0" /> and <InlineMath math={String.raw`dx/dt \neq 0`} />, vertical tangents occur where <InlineMath math="dx/dt = 0" /> and <InlineMath math={String.raw`dy/dt \neq 0`} />, and if both vanish simultaneously at a singular point further analysis is needed. For <InlineMath math={String.raw`x = a\cos t, y = a\sin t`} />, <InlineMath math={String.raw`\frac{dy}{dx} = \frac{a\cos t}{-a\sin t} = \boxed{-\cot t}`} /> (<InlineMath math={String.raw`\sin t \neq 0`} />), matching <InlineMath math="-x/y" /> identically!
          </p>
        </div>
      </section>

      <ImplicitParametricLab />

      <SolvedExampleCard
        title="Connecting Implicit and Parametric Differentiation on the Circle"
        problem={String.raw`Find $\frac{dy}{dx}$ at $P = (3, 4)$ on $x^2 + y^2 = 25$, and compare with $x = 5\cos t, y = 5\sin t$.`}
        steps={[
          { label: 'Implicit differentiation', content: String.raw`Differentiating $x^2 + y^2 = 25$ wrt $x$: $2x + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x}{y} = -\frac{3}{4}$.` },
          { label: 'Parametric verification', content: String.raw`At $(3, 4)$, $\cos t = \frac{3}{5}$ and $\sin t = \frac{4}{5}$, so $\frac{dy}{dx} = \frac{5\cos t}{-5\sin t} = -\cot t = -\frac{3/5}{4/5} = -\frac{3}{4}$.` },
        ]}
        answer={String.raw`$\left.\frac{dy}{dx}\right|_{(3,4)} = -\frac{3}{4}$ (matching tangent direction vector $(-4, 3)$).`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Forgetting <InlineMath math="y'" /> when differentiating implicit terms like <InlineMath math="y^2" /> or <InlineMath math="xy" />.</li>
          <li>Evaluating <InlineMath math={String.raw`-\frac{x}{y}`} /> or <InlineMath math={String.raw`-\frac{F_x}{F_y}`} /> at points that do not actually lie on the curve or where <InlineMath math="F_x = F_y = 0" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Implicit differentiation extracts y' along smooth branches of F(x, y) = 0, while parametric curves follow tangent direction (dx/dt, dy/dt) — separating horizontal, vertical, and singular points cleanly."
      />
    </div>
  );
};
