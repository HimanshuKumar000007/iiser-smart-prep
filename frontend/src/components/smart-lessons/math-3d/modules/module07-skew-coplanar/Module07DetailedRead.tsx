import React from 'react';
import { Clock, GitCompare } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { LineRelations3DLab } from './LineRelations3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitCompare className="w-3.5 h-3.5" />
            Module 07 · Topology of Two Lines in Space
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Parallel, Intersecting, Coplanar and Skew Lines
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          In two dimensions, two lines must either intersect or stay parallel. In three dimensions, two lines can miss each other <em>without</em> being parallel — like an airplane flight path crossing above a straight highway!
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation of the Coplanarity Determinant
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider lines <InlineMath math={String.raw`L_1: \vec{r} = \vec{a}_1 + \lambda\vec{b}_1`} /> and{' '}
            <InlineMath math={String.raw`L_2: \vec{r} = \vec{a}_2 + \mu\vec{b}_2`} />. If <InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2 = \vec{0}`} />, their direction vectors are parallel, so they automatically lie inside a single plane (either{' '}
            <strong className="text-white">parallel</strong> or <strong className="text-white">coincident</strong>).
          </p>
          <p>
            If <InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2 \neq \vec{0}`} />, then <InlineMath math="L_1" /> and <InlineMath math="L_2" /> are{' '}
            <strong className="text-white">coplanar (and hence intersecting)</strong> if and only if the connecting vector{' '}
            <InlineMath math={String.raw`\vec{a}_2 - \vec{a}_1`} /> lies in the plane spanned by <InlineMath math={String.raw`\vec{b}_1`} /> and{' '}
            <InlineMath math={String.raw`\vec{b}_2`} /> — i.e., perpendicular to <InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2`} />, giving zero scalar triple product (zero parallelepiped volume):
          </p>
          <BlockMath math={String.raw`(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = 0 \qquad \Longleftrightarrow \qquad \begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0`} />
          <p>
            Whenever this determinant is <strong className="text-white">non-zero</strong>, no single plane can contain both lines — they are{' '}
            <strong className="text-white">skew lines</strong>.
          </p>
        </div>
      </section>

      <LineRelations3DLab />

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Non-parallel lines in 3D intersect if and only if the scalar triple product [(a₂ - a₁) b₁ b₂] equals zero; otherwise they occupy parallel planes at a positive skew separation."
      />
    </div>
  );
};
