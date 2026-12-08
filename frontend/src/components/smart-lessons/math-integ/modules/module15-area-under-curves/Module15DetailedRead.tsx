import React from 'react';
import { Clock, Maximize2, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AreaUnderCurvesStudioLab } from './AreaUnderCurvesStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module15DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Maximize2 className="w-3.5 h-3.5" />
            Module 15 • Part B: Area Under Simple Curves
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Geometrical Area Under Curves — From Signed Integrals to Physical Regions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Physical area is always nonnegative. Splitting integrals wherever a curve crosses an axis turns signed accumulation <InlineMath math={String.raw`\int f(x)\,dx`} /> into true geometrical area — recovering exact parabola, circle, and ellipse areas.
        </p>
      </div>

      {/* Section 01: Positive, Negative & Sign-Switching Regions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Signed Integral vs. Total Nonnegative Geometrical Area
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\text{Total Area } = \boxed{\int_a^b |f(x)|\,dx} = A_+ + A_-, \qquad \text{Signed Integral } = A_+ - A_-.`}
          />
          <p>
            On <InlineMath math="[-1, 1]" />, <InlineMath math={String.raw`\int_{-1}^1 x\,dx = 0`} /> because signed areas cancel, yet total geometrical area is <InlineMath math={String.raw`\int_{-1}^1 |x|\,dx = 1\text{ sq unit}`} />. For horizontal strips bounded by <InlineMath math="x = g(y)" /> and the <InlineMath math="y" />-axis across <InlineMath math="[c, d]" />, use <InlineMath math={String.raw`\boxed{A = \int_c^d |g(y)|\,dy}`} />. Under <InlineMath math="y = x^2" /> on <InlineMath math="[0, a]" />, <InlineMath math={String.raw`A = \int_0^a x^2\,dx = \boxed{\frac{a^3}{3}}`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Full Derivations of Circle & Ellipse Areas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Integrating Circle (<InlineMath math={String.raw`\pi r^2`} />) &amp; Ellipse (<InlineMath math={String.raw`\pi ab`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Using fourfold symmetry and the standard radical formula from Module 10 (<InlineMath math={String.raw`x = r\sin\theta`} />):
          </p>
          <BlockMath
            math={String.raw`A_{\mathrm{circle}} = 4\int_0^r \sqrt{r^2 - x^2}\,dx = 4\left[\frac{x}{2}\sqrt{r^2-x^2} + \frac{r^2}{2}\arcsin\frac{x}{r}\right]_0^r = 4\left(0 + \frac{r^2}{2}\cdot\frac{\pi}{2}\right) = \boxed{\pi r^2}.`}
          />
          <BlockMath
            math={String.raw`A_{\mathrm{ellipse}} = 4\int_0^a b\sqrt{1 - \frac{x^2}{a^2}}\,dx = \frac{4b}{a}\int_0^a \sqrt{a^2 - x^2}\,dx = \frac{4b}{a}\cdot\frac{\pi a^2}{4} = \boxed{\pi ab}.`}
          />
        </div>
      </section>

      <AreaUnderCurvesStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Taking <InlineMath math={String.raw`\left|\int_a^b f(x)\,dx\right|`} /> AFTER integrating does NOT undo below-axis cancellation; split at zeros first!</li>
          <li>Always verify circle/ellipse symmetry across all four quadrants before multiplying a quadrant area by <InlineMath math="4" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={14}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Geometrical area integrates |f(x)| by splitting at axis crossings (giving positive area in square units) — reproducing πr² for circles and πab for ellipses via standard radical substitution."
      />
    </div>
  );
};
