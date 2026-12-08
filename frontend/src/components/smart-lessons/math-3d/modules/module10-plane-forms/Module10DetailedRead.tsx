import React from 'react';
import { Clock, SlidersHorizontal } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PlaneForms3DLab } from './PlaneForms3DLab';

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
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Module 10 · Plane Reductions &amp; Families
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Various Forms and Properties of Plane Equations
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Every first-degree equation <InlineMath math="Ax+By+Cz+D=0" /> represents a plane — letting you jump seamlessly between intercept form, normal form, axis-parallel slices, and pencils of intersecting planes.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Intercept Form, General Reduction &amp; Plane Pencil <InlineMath math={String.raw`P_1 + \lambda P_2 = 0`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Intercept Form:</strong> Applying Module 09&apos;s three-point determinant to axis intercepts{' '}
            <InlineMath math="(a,0,0), (0,b,0), (0,0,c)" /> (<InlineMath math={String.raw`a,b,c \neq 0`} />) simplifies directly to:
          </p>
          <BlockMath math={String.raw`\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1`} />
          <p>
            <strong className="text-white">Reading General Equation <InlineMath math="Ax + By + Cz + D = 0" />:</strong> Notice the coefficient of any missing coordinate is zero — meaning the normal vector has a zero component along that axis, so the plane is{' '}
            <strong className="text-white">parallel to that missing coordinate axis</strong> (for example, <InlineMath math="Ax + By + D = 0" /> is perpendicular to the <InlineMath math="XY" />-plane and parallel to the <InlineMath math="Z" />-axis). To reduce to <strong className="text-white">Normal Form</strong>, write{' '}
            <InlineMath math="Ax + By + Cz = -D" /> and divide by <InlineMath math={String.raw`\pm\sqrt{A^2+B^2+C^2}`} /> chosen to keep RHS <InlineMath math={String.raw`p \ge 0`} />.
          </p>
          <p>
            <strong className="text-white">Plane Through Intersection of Two Planes:</strong> Any linear combination of{' '}
            <InlineMath math="P_1: A_1x+B_1y+C_1z+D_1=0" /> and <InlineMath math="P_2: A_2x+B_2y+C_2z+D_2=0" /> vanishes wherever BOTH{' '}
            <InlineMath math="P_1=0" /> and <InlineMath math="P_2=0" /> hold simultaneously:
          </p>
          <BlockMath math={String.raw`(A_1x+B_1y+C_1z+D_1) + \lambda(A_2x+B_2y+C_2z+D_2) = 0 \qquad (\lambda \in \mathbb{R})`} />
        </div>
      </section>

      <PlaneForms3DLab />

      <SolvedExampleCard
        title="Intercept and Normal Form Reduction"
        problem={String.raw`Reduce the plane $2x - 3y + 6z = 14$ to intercept form and normal form, and state its perpendicular distance from the origin.`}
        steps={[
          {
            label: 'Intercept Form',
            content: String.raw`Divide both sides by $14$: $\frac{x}{7} + \frac{y}{-14/3} + \frac{z}{7/3} = 1$, giving intercepts $(7, -\frac{14}{3}, \frac{7}{3})$.`,
          },
          {
            label: 'Normal Form (p ≥ 0)',
            content: String.raw`Here $\|\vec{n}\| = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = 7$. Since $14 > 0$, divide by $+7$: $\frac{2}{7}x - \frac{3}{7}y + \frac{6}{7}z = 2$.`,
          },
        ]}
        answer={String.raw`Intercept: $\frac{x}{7} + \frac{y}{-14/3} + \frac{z}{7/3} = 1$; Normal: $\frac{2}{7}x - \frac{3}{7}y + \frac{6}{7}z = 2$ with $p = 2$.`}
      />

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Missing variables in Ax + By + Cz + D = 0 denote parallelism to that axis, dividing by |n| with positive RHS yields Normal Form, and P₁ + λP₂ = 0 spans the entire sheaf of planes sharing a common intersection line."
      />
    </div>
  );
};
