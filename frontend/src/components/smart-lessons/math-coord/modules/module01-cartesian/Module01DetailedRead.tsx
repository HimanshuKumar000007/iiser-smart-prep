import React from 'react';
import { Clock, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { CartesianPlaneLab } from './CartesianPlaneLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Compass className="w-3.5 h-3.5" />
            Module 01 · Coordinate Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Cartesian Coordinate System
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          René Descartes united algebra and geometry by encoding every point in the Euclidean plane as a unique ordered pair of real numbers. Once points become algebra, distances become quadratics and geometric loci turn into equations.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Axes, Ordered Pairs, and Quadrants
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Fix two mutually perpendicular number lines intersecting at the <strong className="text-white">origin</strong>{' '}
            <InlineMath math="O(0,0)" />: the horizontal <InlineMath math="x" />-axis and vertical{' '}
            <InlineMath math="y" />-axis. For any point <InlineMath math="P" /> in the plane, drop perpendiculars to the axes:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              The signed horizontal distance from the <InlineMath math="y" />-axis is the{' '}
              <strong className="text-white">abscissa</strong> (<InlineMath math="x" />).
            </li>
            <li>
              The signed vertical distance from the <InlineMath math="x" />-axis is the{' '}
              <strong className="text-white">ordinate</strong> (<InlineMath math="y" />).
            </li>
          </ul>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs sm:text-sm">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-semibold text-cyan-300">Quadrant I</div>
              <div className="mt-1 text-slate-300"><InlineMath math={String.raw`x > 0,\; y > 0`} /></div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-semibold text-cyan-300">Quadrant II</div>
              <div className="mt-1 text-slate-300"><InlineMath math={String.raw`x < 0,\; y > 0`} /></div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-semibold text-cyan-300">Quadrant III</div>
              <div className="mt-1 text-slate-300"><InlineMath math={String.raw`x < 0,\; y < 0`} /></div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-semibold text-cyan-300">Quadrant IV</div>
              <div className="mt-1 text-slate-300"><InlineMath math={String.raw`x > 0,\; y < 0`} /></div>
            </div>
          </div>
          <p>
            Points satisfying <InlineMath math="y = 0" /> lie on the <InlineMath math="x" />-axis and points with{' '}
            <InlineMath math="x = 0" /> lie on the <InlineMath math="y" />-axis; axis points belong to{' '}
            <strong className="text-white">no quadrant</strong>.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Derivation of the Distance Formula &amp; Locus
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math="A(x_1, y_1)" /> and <InlineMath math="B(x_2, y_2)" />. Draw a horizontal line through{' '}
            <InlineMath math="A" /> and a vertical line through <InlineMath math="B" />; they meet at the right-angled vertex{' '}
            <InlineMath math="C(x_2, y_1)" />. The leg lengths of right triangle <InlineMath math={String.raw`\triangle ACB`} /> are{' '}
            <InlineMath math="AC = |x_2 - x_1|" /> and <InlineMath math="BC = |y_2 - y_1|" />. By Pythagoras&apos; theorem:
          </p>
          <BlockMath math={String.raw`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`} />
          <p>
            Because squaring removes signs, the order of <InlineMath math="A" /> and <InlineMath math="B" /> never matters. Geometrically, fixing{' '}
            <InlineMath math="A(h, k)" /> and demanding <InlineMath math="PA = r" /> defines a <strong className="text-white">locus</strong> — specifically the circle{' '}
            <InlineMath math="(x-h)^2 + (y-k)^2 = r^2" /> that we will study deeply in Module 08.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 · Section Formula via Similar Triangles
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="P(x, y)" /> divides segment <InlineMath math="AB" /> internally in the ratio{' '}
            <InlineMath math="AP : PB = m : n" /> (<InlineMath math="m, n > 0" />). Vertical projections onto the{' '}
            <InlineMath math="x" />-axis produce two similar right triangles whose horizontal legs satisfy:
          </p>
          <BlockMath math={String.raw`\frac{x - x_1}{x_2 - x} = \frac{m}{n} \implies n(x - x_1) = m(x_2 - x) \implies x = \frac{m x_2 + n x_1}{m + n}`} />
          <p>
            Applying the same proportionality to the vertical legs yields <InlineMath math="y" />, giving the internal section formula, while replacing{' '}
            <InlineMath math="n" /> by <InlineMath math="-n" /> (<InlineMath math={String.raw`m \neq n`} />) gives external division:
          </p>
          <BlockMath math={String.raw`P_{\text{int}} = \left(\frac{m x_2 + n x_1}{m + n},\; \frac{m y_2 + n y_1}{m + n}\right), \qquad P_{\text{ext}} = \left(\frac{m x_2 - n x_1}{m - n},\; \frac{m y_2 - n y_1}{m - n}\right)`} />
          <p>
            Setting <InlineMath math="m = n = 1" /> recovers the midpoint{' '}
            <InlineMath math={String.raw`M = \left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)`} />. Notice the cross-weighting: weight{' '}
            <InlineMath math="m" /> multiplies the <em>farther</em> endpoint <InlineMath math="B" />, so as{' '}
            <InlineMath math="m" /> grows relative to <InlineMath math="n" />, <InlineMath math="P" /> moves closer to <InlineMath math="B" />.
          </p>
        </div>
      </section>

      <CartesianPlaneLab />

      <SolvedExampleCard
        title="Collinear Trisection & Verification"
        problem={String.raw`Find the coordinates of the point $P$ that divides the segment joining $A(-2, 1)$ and $B(4, 10)$ internally in the ratio $1 : 2$, and verify that $AP + PB = AB$.`}
        steps={[
          {
            label: 'Apply the Section Formula',
            content: String.raw`With $m=1$, $n=2$, $A(-2, 1)$, and $B(4, 10)$: $x_P = \frac{1(4) + 2(-2)}{1+2} = 0$ and $y_P = \frac{1(10) + 2(1)}{1+2} = 4$. Thus $P = (0, 4)$.`,
          },
          {
            label: 'Verify Segment Lengths',
            content: String.raw`Compute $AP = \sqrt{(0 - (-2))^2 + (4 - 1)^2} = \sqrt{4 + 9} = \sqrt{13}$, and $PB = \sqrt{(4 - 0)^2 + (10 - 4)^2} = \sqrt{16 + 36} = 2\sqrt{13}$.`,
          },
          {
            label: 'Check Total Distance',
            content: String.raw`$AB = \sqrt{(4 - (-2))^2 + (10 - 1)^2} = \sqrt{36 + 81} = \sqrt{117} = 3\sqrt{13} = AP + PB$, confirming collinearity in the exact $1:2$ ratio.`,
          },
        ]}
        answer={String.raw`$P = (0, 4)$, with $AP = \sqrt{13}$, $PB = 2\sqrt{13}$, and $AB = 3\sqrt{13}$.`}
      />

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every Euclidean plane point maps bijectively to (x, y). Right triangles convert differences in x and y into Pythagorean distances, while similar triangles convert segment ratios into weighted averages — the algebraic bedrock for every line and conic theorem ahead."
      />
    </div>
  );
};
