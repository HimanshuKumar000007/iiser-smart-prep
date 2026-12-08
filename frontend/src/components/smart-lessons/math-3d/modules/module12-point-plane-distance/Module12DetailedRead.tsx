import React from 'react';
import { Clock, LocateFixed } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PointPlaneDistanceLab } from './PointPlaneDistanceLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <LocateFixed className="w-3.5 h-3.5" />
            Module 12 · Normal Projections &amp; Chapter Synthesis
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Distance of a Point from a Plane
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Stepping along a plane&apos;s normal vector <InlineMath math="(A, B, C)" /> yields the perpendicular distance, the exact orthogonal projection foot, mirror reflection coordinates, and parallel-plane separation in one unified projection law.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Distance, Perpendicular Foot, Mirror Image &amp; Parallel Planes
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            From point <InlineMath math="P(x_0, y_0, z_0)" />, step along the normal{' '}
            <InlineMath math={String.raw`\vec{n} = (A, B, C)`} /> onto plane <InlineMath math="Ax + By + Cz + D = 0" /> via{' '}
            <InlineMath math={String.raw`H = P - t\vec{n}`} />. Enforcing <InlineMath math="AH_x + BH_y + CH_z + D = 0" /> solves{' '}
            <InlineMath math={String.raw`t = \frac{Ax_0 + By_0 + Cz_0 + D}{A^2 + B^2 + C^2}`} />, giving the 3D distance formula:
          </p>
          <BlockMath math={String.raw`d = |t|\|\vec{n}\| = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}} \qquad \left(\text{or } d = \frac{|\vec{a}\cdot\vec{n} - d_0|}{\|\vec{n}\|}\right)`} />
          <p>
            Equivalently, the <strong className="text-white">foot of the perpendicular</strong> <InlineMath math="H" /> uses multiplier{' '}
            <InlineMath math="-1" />, while the <strong className="text-white">mirror image</strong> <InlineMath math="P'" /> doubles the normal displacement with multiplier{' '}
            <InlineMath math="-2" />:
          </p>
          <BlockMath math={String.raw`\frac{x - x_0}{A} = \frac{y - y_0}{B} = \frac{z - z_0}{C} = \begin{cases} -\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2} & \text{(Foot } H\text{)} \\[6pt] -\dfrac{2(Ax_0+By_0+Cz_0+D)}{A^2+B^2+C^2} & \text{(Image } P'\text{)} \end{cases}`} />
          <p>
            Finally, for two <strong className="text-white">parallel planes</strong> normalized to identical{' '}
            <InlineMath math="A, B, C" /> coefficients (<InlineMath math="Ax+By+Cz+D_1=0" /> and <InlineMath math="Ax+By+Cz+D_2=0" />), picking any point on the first gives{' '}
            <InlineMath math="Ax_0+By_0+Cz_0 = -D_1" />, yielding separation{' '}
            <InlineMath math={String.raw`d_{\parallel} = \frac{|D_1 - D_2|}{\sqrt{A^2+B^2+C^2}}`} />.
          </p>
        </div>
      </section>

      <PointPlaneDistanceLab />

      <SolvedExampleCard
        title="Distance, Foot, and Mirror Image in One Step"
        problem={String.raw`Find the perpendicular distance, foot of the perpendicular $H$, and mirror image $P'$ of the point $P(1, 3, 4)$ across the plane $2x - y + z + 3 = 0$.`}
        steps={[
          {
            label: 'Evaluate Multiplier Denominator and Numerator',
            content: String.raw`Numerator $N = 2(1) - (3) + (4) + 3 = 6$, and $A^2 + B^2 + C^2 = 2^2 + (-1)^2 + 1^2 = 6$, so $t = \frac{6}{6} = 1$.`,
          },
          {
            label: 'Read Distance, Foot (t = 1), and Image (2t = 2)',
            content: String.raw`Distance $d = \frac{|6|}{\sqrt{6}} = \sqrt{6}$. Foot $H = (1, 3, 4) - 1(2, -1, 1) = (-1, 4, 3)$. Mirror image $P' = (1, 3, 4) - 2(2, -1, 1) = (-3, 5, 2)$.`,
          },
        ]}
        answer={String.raw`$d = \sqrt{6}$, Foot $H = (-1, 4, 3)$, Image $P' = (-3, 5, 2)$.`}
      />

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chapter 08 complete: moving along normal (A, B, C) links point-plane distance, foot projection (-1 multiplier), mirror reflection (-2 multiplier), and parallel-plane separation — closing the full 3D loop from axes and vectors to lines, skew distances, and planes."
      />
    </div>
  );
};
