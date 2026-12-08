import React from 'react';
import { Clock, Ruler } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PerpendicularDistanceStudio } from './PerpendicularDistanceStudio';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Ruler className="w-3.5 h-3.5" />
            Module 06 · Metric Projections
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Distance of a Point from a Line
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          The shortest path from a point to a line drops orthogonally along the line&apos;s normal vector — yielding the perpendicular distance formula, the exact foot of projection, and half-plane separation tests in one stroke.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Normal-Projection Derivation of Point-to-Line Distance
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider a line <InlineMath math="L: Ax + By + C = 0" /> with normal vector{' '}
            <InlineMath math={String.raw`\vec{n} = (A, B)`} /> and an arbitrary point <InlineMath math="P(x_0, y_0)" />. Let{' '}
            <InlineMath math="H(x_H, y_H)" /> be the foot of the perpendicular from <InlineMath math="P" /> onto{' '}
            <InlineMath math="L" />. Since <InlineMath math={String.raw`\overrightarrow{HP}`} /> is parallel to{' '}
            <InlineMath math={String.raw`\vec{n}`} />, write <InlineMath math={String.raw`P - H = t\vec{n}`} />, or:
          </p>
          <BlockMath math={String.raw`x_H = x_0 - t A, \qquad y_H = y_0 - t B`} />
          <p>
            Because <InlineMath math="H" /> lies on <InlineMath math="L" />, substitute{' '}
            <InlineMath math="(x_H, y_H)" /> into <InlineMath math="Ax + By + C = 0" />:
          </p>
          <BlockMath math={String.raw`A(x_0 - tA) + B(y_0 - tB) + C = 0 \implies t = \frac{Ax_0 + By_0 + C}{A^2 + B^2}`} />
          <p>
            Taking the Euclidean length <InlineMath math={String.raw`d = \|\overrightarrow{HP}\| = |t|\|\vec{n}\| = |t|\sqrt{A^2 + B^2}`} /> yields both the{' '}
            <strong className="text-white">Perpendicular Distance</strong> and the exact <strong className="text-white">Foot Coordinates</strong>:
          </p>
          <BlockMath math={String.raw`d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}, \qquad \frac{x_H - x_0}{A} = \frac{y_H - y_0}{B} = -\frac{Ax_0 + By_0 + C}{A^2 + B^2}`} />
          <p>
            (Moreover, the mirror reflection <InlineMath math="P'" /> across <InlineMath math="L" /> simply doubles the step to{' '}
            <InlineMath math={String.raw`-\frac{2(Ax_0 + By_0 + C)}{A^2 + B^2}`} />.)
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Signed Distance &amp; Distance Between Parallel Lines
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Two points <InlineMath math="P, Q" /> lie on the same side of <InlineMath math="L" /> iff{' '}
            <InlineMath math="Ax_P + By_P + C" /> and <InlineMath math="Ax_Q + By_Q + C" /> share the same sign.
            For two parallel lines written with <strong className="text-white">identical <InlineMath math="A, B" /> coefficients</strong>,{' '}
            <InlineMath math="Ax + By + C_1 = 0" /> and <InlineMath math="Ax + By + C_2 = 0" />, picking any point on the first satisfies{' '}
            <InlineMath math="Ax_0 + By_0 = -C_1" />, immediately yielding their separation:
          </p>
          <BlockMath math={String.raw`d_{\parallel} = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}`} />
        </div>
      </section>

      <PerpendicularDistanceStudio />

      <SolvedExampleCard
        title="Distance and Foot of Perpendicular"
        problem={String.raw`Find the perpendicular distance from $P(2, 3)$ to the line $3x - 4y + 11 = 0$, and determine the coordinates of the foot of the perpendicular $H$.`}
        steps={[
          {
            label: 'Evaluate Distance Formula',
            content: String.raw`With $A=3, B=-4, C=11$, the numerator is $|3(2) - 4(3) + 11| = |6 - 12 + 11| = 5$, and $\sqrt{A^2 + B^2} = \sqrt{9 + 16} = 5$. So $d = \frac{5}{5} = 1$.`,
          },
          {
            label: 'Compute Foot H(x_H, y_H)',
            content: String.raw`Using $t = \frac{3(2) - 4(3) + 11}{3^2 + (-4)^2} = \frac{5}{25} = \frac{1}{5}$, subtract $t\vec{n}$ from $P$: $x_H = 2 - 3(\frac{1}{5}) = \frac{7}{5}$ and $y_H = 3 - (-4)(\frac{1}{5}) = \frac{19}{5}$.`,
          },
        ]}
        answer={String.raw`Distance $d = 1$, and the foot of the perpendicular is $H\left(\frac{7}{5},\; \frac{19}{5}\right)$.`}
      />

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Moving along the normal vector (A, B) gives both the shortest distance |Ax₀ + By₀ + C|/√(A²+B²) and the exact projection foot H in one step — directly empowering tangent conditions on circles and conics."
      />
    </div>
  );
};
