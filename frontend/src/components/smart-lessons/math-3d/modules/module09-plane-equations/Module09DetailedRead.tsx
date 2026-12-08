import React from 'react';
import { Clock, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PlaneEquations3DLab } from './PlaneEquations3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 09 · Fundamental Plane Constructions
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Vector and Cartesian Equations of a Plane
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Whereas a line in 3D fixes one tangent direction, a flat plane is uniquely anchored by ONE orthogonal <strong className="text-white">normal vector</strong> <InlineMath math={String.raw`\vec{n}`} /> together with a fixed anchor point (or origin distance).
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Normal Form &amp; Point-Normal Form Derivations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">1. Normal Form:</strong> Drop the perpendicular <InlineMath math="ON" /> of length{' '}
            <InlineMath math={String.raw`d \ge 0`} /> from the origin onto the plane along unit normal{' '}
            <InlineMath math={String.raw`\hat{n} = (l, m, n)`} />, so <InlineMath math={String.raw`\overrightarrow{ON} = d\hat{n}`} />. Any point{' '}
            <InlineMath math="P(x, y, z)" /> lies in the plane iff <InlineMath math={String.raw`\overrightarrow{NP} \perp \hat{n}`} />, i.e.,{' '}
            <InlineMath math={String.raw`(\vec{r} - d\hat{n}) \cdot \hat{n} = 0`} />:
          </p>
          <BlockMath math={String.raw`\vec{r} \cdot \hat{n} = d \qquad \Longleftrightarrow \qquad lx + my + nz = d \qquad (d \ge 0,\; l^2+m^2+n^2=1)`} />
          <p>
            <strong className="text-white">2. Point-Normal Form:</strong> Requiring the plane to pass through{' '}
            <InlineMath math={String.raw`A(\vec{a}) = (x_1, y_1, z_1)`} /> perpendicular to <InlineMath math={String.raw`\vec{n} = (A, B, C)`} /> forces{' '}
            <InlineMath math={String.raw`\overrightarrow{AP} \cdot \vec{n} = 0`} />:
          </p>
          <BlockMath math={String.raw`(\vec{r} - \vec{a}) \cdot \vec{n} = 0 \qquad \Longleftrightarrow \qquad A(x - x_1) + B(y - y_1) + C(z - z_1) = 0`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Plane Through Three Non-Collinear Points
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Given non-collinear points <InlineMath math="R, S, T" /> with position vectors <InlineMath math={String.raw`\vec{a}, \vec{b}, \vec{c}`} />, the vector{' '}
            <InlineMath math={String.raw`(\vec{b}-\vec{a}) \times (\vec{c}-\vec{a})`} /> is perpendicular to both chords and therefore acts as the plane&apos;s normal! Setting its dot product with{' '}
            <InlineMath math={String.raw`\vec{r} - \vec{a}`} /> to zero forces zero volume (coplanarity):
          </p>
          <BlockMath math={String.raw`(\vec{r} - \vec{a}) \cdot \big[(\vec{b} - \vec{a}) \times (\vec{c} - \vec{a})\big] = 0 \iff \begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \end{vmatrix} = 0`} />
        </div>
      </section>

      <PlaneEquations3DLab />

      <SolvedExampleCard
        title="Equation of a Plane Through Three Non-Collinear Points"
        problem={String.raw`Find the vector and Cartesian equations of the plane passing through $A(2, 5, -3)$, $B(-2, -3, 5)$, and $C(5, 3, -3)$.`}
        steps={[
          {
            label: 'Form Two Spanning Chords and Take Cross Product',
            content: String.raw`$\overrightarrow{AB} = (-4, -8, 8)$ and $\overrightarrow{AC} = (3, -2, 0)$. Their cross product is $\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} = (16, 24, 32) = 8(2, 3, 4)$.`,
          },
          {
            label: 'Apply Point-Normal Form Using A(2, 5, -3)',
            content: String.raw`With simplified normal $(2, 3, 4)$: $2(x - 2) + 3(y - 5) + 4(z + 3) = 0 \implies 2x + 3y + 4z - 7 = 0$.`,
          },
        ]}
        answer={String.raw`Vector: $\vec{r} \cdot (2\hat{i} + 3\hat{j} + 4\hat{k}) = 7$; Cartesian: $2x + 3y + 4z = 7$.`}
      />

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every plane equation expresses orthogonality to a single normal vector: (r - a)·n = 0 converts directly to Ax + By + Cz + D = 0, and for three non-collinear points, n comes immediately from (b - a) × (c - a)."
      />
    </div>
  );
};
