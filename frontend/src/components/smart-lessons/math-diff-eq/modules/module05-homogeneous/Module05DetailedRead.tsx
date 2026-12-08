import React from 'react';
import { Clock, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { HomogeneousRatioLab } from './HomogeneousRatioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Compass className="w-3.5 h-3.5" />
            Module 05 • Homogeneous Equations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          First-Order Homogeneous Equations — Simplifying Through Ratio Substitution
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          When the slope <InlineMath math="dy/dx" /> depends strictly on the dimensionless ratio <InlineMath math="y/x" />, all points along a ray from the origin share identical tangent directions, and substituting <InlineMath math="y = vx" /> turns the equation separable.
        </p>
      </div>

      {/* Section 01: Homogeneous Functions & Standard Ratio Form */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Homogeneous Functions &amp; Degree-Zero Slope Invariance
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A function <InlineMath math="F(x, y)" /> is <strong className="text-white">homogeneous of degree n</strong> if <InlineMath math={String.raw`\boxed{F(tx, ty) = t^n F(x, y)}`} /> for admissible positive scaling factors <InlineMath math="t &gt; 0" /> (careful: this <InlineMath math="n" /> is completely distinct from the polynomial degree of an ODE!). Whenever <InlineMath math="n = 0" />, scaling leaves slopes unchanged along every ray through the origin: for instance, <InlineMath math="F(x,y) = (x+y)/(x-y)" /> obeys <InlineMath math="F(tx,ty) = (tx+ty)/(tx-ty) = F(x,y)" />.
          </p>
          <p>
            A first-order ODE is <strong className="text-white">homogeneous (ratio-based)</strong> if it can be expressed as <InlineMath math={String.raw`\boxed{\frac{dy}{dx} = F\!\left(\frac{y}{x}\right)}`} /> on a domain with <InlineMath math={String.raw`x \neq 0`} /> — equivalently <InlineMath math={String.raw`M(x, y)\,dx + N(x, y)\,dy = 0`} /> where <InlineMath math="M" /> and <InlineMath math="N" /> share the same degree of homogeneity so their quotient <InlineMath math="-M/N" /> has degree zero.
          </p>
          <p>
            Be careful not to confuse two meanings of &ldquo;homogeneous&rdquo;: <InlineMath math="dy/dx = x + y" /> has <InlineMath math="F(tx,ty) = t^1(x+y)" /> (degree <InlineMath math={String.raw`1 \neq 0`} />), so it is <em>not</em> a homogeneous ratio ODE! Conversely, <InlineMath math="y' + P(x)y = 0" /> is called a <em>homogeneous linear ODE</em> (meaning zero forcing term <InlineMath math="Q = 0" />).
          </p>
        </div>
      </section>

      {/* Section 02: Complete y = vx Derivation & Constant-Ratio Solutions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Substitution y = vx, Reduction &amp; Alternative x = vy
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Introduce the ratio function <InlineMath math="v(x) = y/x" />, so <InlineMath math={String.raw`\boxed{y = vx}`} /> on an interval not containing <InlineMath math="x = 0" />. Because <InlineMath math="v" /> varies with <InlineMath math="x" />, differentiating requires the <strong className="text-white">Product Rule</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dy}{dx} = v + x\frac{dv}{dx}} = F(v) \implies x\frac{dv}{dx} = F(v) - v.`} />
          <p>
            Before dividing by <InlineMath math="F(v) - v" />, check its roots <InlineMath math={String.raw`\boxed{F(v) = v}`} />: each real root <InlineMath math="v = k" /> yields a <strong className="text-white">straight-line solution y = kx</strong> that division would lose! (And in the special equation <InlineMath math="y' = y/x" />, <InlineMath math={String.raw`F(v) - v \equiv 0`} />, so <InlineMath math={String.raw`v' = 0 \implies y = Cx`} /> directly!) Wherever <InlineMath math={String.raw`F(v) - v \neq 0`} />, variables separate:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{dv}{F(v) - v} = \frac{dx}{x}} \implies \int \frac{dv}{F(v) - v} = \ln|x| + C, \qquad \text{then substitute back } v = \frac{y}{x}.`} />
          <p>
            When an equation organizes more cleanly around <InlineMath math="dx/dy = G(x/y)" />, substitute <InlineMath math="x = vy" /> instead (<InlineMath math={String.raw`y \neq 0`} />), differentiating with respect to <InlineMath math="y" /> to get <InlineMath math="v + y(dv/dy) = G(v)" /> and separating into <InlineMath math={String.raw`\boxed{\frac{dv}{G(v) - v} = \frac{dy}{y}}`} />.
          </p>
        </div>
      </section>

      <HomogeneousRatioLab />

      <SolvedExampleCard
        title="Solving dy/dx = (x + y)/x (Homogeneous & Linear Overlap)"
        principle="Rewrite $(x+y)/x = 1 + y/x$ on $x \neq 0$, substitute $y = vx$ with $y' = v + x v'$, separate $v$ and $x$, and back-substitute."
        problem="Solve the homogeneous differential equation $\frac{dy}{dx} = \frac{x + y}{x}$ for $x \neq 0$ and verify the solution."
        steps={[
          {
            label: 'Recognize ratio form F(y/x)',
            content: 'Dividing numerator and denominator by $x \\neq 0$ gives $\\frac{dy}{dx} = 1 + \\frac{y}{x}$, which is homogeneous of degree $0$.',
          },
          {
            label: 'Apply y = vx and product rule',
            content: 'With $y = vx$, $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$. Substituting gives $v + x\\frac{dv}{dx} = 1 + v \\implies x\\frac{dv}{dx} = 1$. Notice $F(v) - v = 1 \\neq 0$, so no straight-line ratio solutions are missed.',
          },
          {
            label: 'Separate, integrate, and back-substitute',
            content: '$dv = \\frac{dx}{x} \\implies v = \\ln|x| + C \\implies \\frac{y}{x} = \\ln|x| + C \\implies y = x(\\ln|x| + C)$.',
          },
        ]}
        answer="$\boxed{y = x(\ln|x| + C)} \quad (x \neq 0)$"
        insight="Verification & Overlap: $y' = (\\ln|x| + C) + x(1/x) = 1 + \\frac{y}{x}$. Notice this same equation can also be rewritten as linear ODE $y' - \\frac{1}{x}y = 1$ (Module 06)."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Writing <InlineMath math="y' = v'" /> instead of <InlineMath math="v + x(dv/dx)" /> by forgetting the Product Rule on <InlineMath math="vx" />.</li>
          <li>Dividing by <InlineMath math="F(v) - v" /> without solving <InlineMath math="F(v) = v" /> first (which misses <InlineMath math="y = 0" /> in <InlineMath math="y' = y/x + (y/x)^2" />, or breaks completely on <InlineMath math="y' = y/x" />).</li>
          <li>Leaving the answer in terms of <InlineMath math="v" />, dropping absolute values in <InlineMath math={String.raw`\ln|x|`} />, or misclassifying <InlineMath math="y' = x + y" /> as homogeneous ratio type.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Ratio-invariant equations reduce smoothly to separable equations via y = vx (or x = vy). Next, Module 06 handles non-separable linear equations dy/dx + P(x)y = Q(x) by multiplying with an exact integrating factor."
      />
    </div>
  );
};
