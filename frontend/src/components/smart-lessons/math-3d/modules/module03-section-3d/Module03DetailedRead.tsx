import React from 'react';
import { Clock, GitMerge } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SectionFormula3DLab } from './SectionFormula3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitMerge className="w-3.5 h-3.5" />
            Module 03 · Spatial Proportionality
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Section Formula in Three Dimensions
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Parallel projections preserve segment ratios across every coordinate axis simultaneously, lifting internal division, external division, midpoints, and triangle centroids straight into 3D space.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation via Perpendicular Projections onto Coordinate Planes
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Let <InlineMath math="P(x, y, z)" /> divide the segment joining <InlineMath math="A(x_1, y_1, z_1)" /> and{' '}
            <InlineMath math="B(x_2, y_2, z_2)" /> internally in the ratio <InlineMath math="m : n" />. Drop perpendiculars{' '}
            <InlineMath math="AL, PN, BM" /> to the <InlineMath math="XY" />-plane (<InlineMath math="z = 0" />). Because those three verticals are coplanar and parallel, similar triangles equate the vertical ratio to <InlineMath math="m : n" />:
          </p>
          <BlockMath math={String.raw`\frac{z - z_1}{z_2 - z} = \frac{m}{n} \implies z = \frac{m z_2 + n z_1}{m + n}`} />
          <p>
            Repeating on the <InlineMath math="YZ" />- and <InlineMath math="XZ" />-planes yields identical expressions for{' '}
            <InlineMath math="x" /> and <InlineMath math="y" />, and substituting <InlineMath math={String.raw`n \to -n`} /> (<InlineMath math={String.raw`m \neq n`} />) covers external division:
          </p>
          <BlockMath math={String.raw`P = \left(\frac{m x_2 \pm n x_1}{m \pm n},\; \frac{m y_2 \pm n y_1}{m \pm n},\; \frac{m z_2 \pm n z_1}{m \pm n}\right)`} />
          <p>
            Two immediate corollaries follow: the <strong className="text-white">midpoint</strong> is{' '}
            <InlineMath math={String.raw`\left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}, \frac{z_1+z_2}{2}\right)`} />, and the <strong className="text-white">centroid</strong> of <InlineMath math={String.raw`\triangle ABC`} /> sits at{' '}
            <InlineMath math={String.raw`\left(\frac{x_1+x_2+x_3}{3}, \frac{y_1+y_2+y_3}{3}, \frac{z_1+z_2+z_3}{3}\right)`} />.
          </p>
        </div>
      </section>

      <SectionFormula3DLab />

      <SolvedExampleCard
        title="Ratio in Which a Coordinate Plane Divides a Segment"
        problem={String.raw`Find the ratio in which the $YZ$-plane divides the segment joining $A(-2, 4, 7)$ and $B(3, -5, 8)$, and find the point of intersection.`}
        steps={[
          {
            label: 'Parameterize with Ratio k : 1',
            content: String.raw`Assume the division ratio is $k : 1$. Then the dividing point has coordinates $\left(\frac{3k - 2}{k+1},\; \frac{-5k + 4}{k+1},\; \frac{8k + 7}{k+1}\right)$.`,
          },
          {
            label: 'Enforce YZ-Plane Condition (x = 0)',
            content: String.raw`Setting $x = 0$ gives $\frac{3k - 2}{k+1} = 0 \implies k = \frac{2}{3} > 0$ (internal $2 : 3$ division). Substituting $k = \frac{2}{3}$ gives $y = \frac{-10/3 + 4}{5/3} = \frac{2}{5}$ and $z = \frac{16/3 + 7}{5/3} = \frac{37}{5}$.`,
          },
        ]}
        answer={String.raw`Internal ratio $2 : 3$, intersecting the $YZ$-plane at $\left(0,\; \frac{2}{5},\; \frac{37}{5}\right)$.`}
        insight="A positive k indicates internal division; a negative k reveals external division!"
      />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every coordinate of a dividing point separates independently across x, y, and z — making coordinate-plane intersection ratios a single-variable k : 1 linear solve."
      />
    </div>
  );
};
