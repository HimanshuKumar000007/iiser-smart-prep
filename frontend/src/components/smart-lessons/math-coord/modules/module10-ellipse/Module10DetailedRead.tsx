import React from 'react';
import { Clock, Orbit } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { EllipseGeometryStudio } from './EllipseGeometryStudio';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Orbit className="w-3.5 h-3.5" />
            Module 10 · Eccentricity 0 &lt; e &lt; 1
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Ellipse — Standard Equation, Foci, Eccentricity and Latus Rectum
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Pin a loop of string between two fixed pins <InlineMath math="F_1" /> and <InlineMath math="F_2" /> and pull it taut: every point on the traced closed curve keeps the sum of its focal distances constant, <InlineMath math="PF_1 + PF_2 = 2a" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation from <InlineMath math="PF_1 + PF_2 = 2a" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Place the foci symmetrically at <InlineMath math="F_1(-c, 0)" /> and <InlineMath math="F_2(c, 0)" /> with{' '}
            <InlineMath math={String.raw`0 \le c < a`} />. Let <InlineMath math="P(x, y)" /> satisfy{' '}
            <InlineMath math={String.raw`\sqrt{(x+c)^2 + y^2} + \sqrt{(x-c)^2 + y^2} = 2a`} />. Isolating one radical, squaring twice, and defining{' '}
            <InlineMath math="b^2 = a^2 - c^2 > 0" /> yields:
          </p>
          <BlockMath math={String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \qquad (a \ge b > 0,\quad c = \sqrt{a^2 - b^2},\quad e = \frac{c}{a} \in [0, 1))`} />
          <p>
            Notice that <InlineMath math="a" /> is ALWAYS the larger semi-axis: when <InlineMath math="x^2" /> carries the larger denominator{' '}
            <InlineMath math="a^2" />, the major axis lies horizontally along <InlineMath math="y = 0" />; when{' '}
            <InlineMath math="y^2" /> carries <InlineMath math="a^2" />, the ellipse stands vertically (<InlineMath math={String.raw`\frac{x^2}{b^2} + \frac{y^2}{a^2} = 1`} />).
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Directrices, Latus Rectum, Area, and Circle Limit
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            For <InlineMath math="0 < e < 1" />, the pair of symmetric directrices lie at <InlineMath math={String.raw`x = \pm \frac{a}{e}`} /> (or{' '}
            <InlineMath math={String.raw`y = \pm \frac{a}{e}`} /> for vertical). Setting <InlineMath math="x = c" /> gives{' '}
            <InlineMath math={String.raw`y^2 = b^2(1 - e^2) = \frac{b^4}{a^2}`} />, so the <strong className="text-white">latus rectum</strong> has length{' '}
            <InlineMath math={String.raw`\frac{2b^2}{a}`} />, while scaling a circle of radius <InlineMath math="a" /> by{' '}
            <InlineMath math="b/a" /> gives exact enclosed area <InlineMath math={String.raw`\pi a b`} />. When{' '}
            <InlineMath math={String.raw`b \to a`} />, <InlineMath math={String.raw`c \to 0,\; e \to 0`} /> and the ellipse collapses smoothly into a circle.
          </p>
        </div>
      </section>

      <EllipseGeometryStudio />

      <SolvedExampleCard
        title="Complete Analysis of an Ellipse in General Scaling"
        problem={String.raw`Find the orientation, vertices, foci, eccentricity, directrices, and latus rectum length of $9x^2 + 25y^2 = 225$.`}
        steps={[
          {
            label: 'Normalize Right-Hand Side to 1',
            content: String.raw`Divide by $225$: $\frac{x^2}{25} + \frac{y^2}{9} = 1$. Since $25 > 9$ sits under $x^2$, the major axis is horizontal with $a = 5$ and $b = 3$.`,
          },
          {
            label: 'Compute c, Eccentricity, and Key Features',
            content: String.raw`$c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} = 4$, so $e = \frac{c}{a} = \frac{4}{5}$. Directrices lie at $x = \pm \frac{a}{e} = \pm \frac{25}{4}$, and latus rectum length is $\frac{2b^2}{a} = \frac{18}{5}$.`,
          },
        ]}
        answer={String.raw`Horizontal ellipse; Vertices $(\pm 5, 0)$; Foci $(\pm 4, 0)$; $e = \frac{4}{5}$; Directrices $x = \pm \frac{25}{4}$; Latus rectum $\frac{18}{5}$.`}
      />

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="In any ellipse, a² = b² + c² puts the major semi-axis a as the hypotenuse (a ≥ b, c), giving 0 ≤ e < 1, PF₁ + PF₂ = 2a, and smooth convergence to a circle at a = b."
      />
    </div>
  );
};
