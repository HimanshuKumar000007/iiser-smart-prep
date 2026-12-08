import React from 'react';
import { Clock, Ruler } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { DistanceSpace3DLab } from './DistanceSpace3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02DetailedRead: React.FC<ModuleProps> = ({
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
            Module 02 · Metric Space in 3D
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Distance Between Points in Space
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Applying Pythagoras&apos; theorem twice — once across the horizontal face of a rectangular box and once vertically up its edge — generalizes Euclidean distance cleanly into three dimensions.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation via Double Pythagoras
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math="P(x_1, y_1, z_1)" /> and <InlineMath math="Q(x_2, y_2, z_2)" /> as opposite corners of an axis-aligned cuboid. Drop vertically from{' '}
            <InlineMath math="Q" /> to the horizontal level <InlineMath math="z = z_1" /> at <InlineMath math="R(x_2, y_2, z_1)" />. On that horizontal floor,{' '}
            <InlineMath math="PR^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2" />. Since the vertical pillar <InlineMath math="RQ" /> is perpendicular to every line in the horizontal floor,{' '}
            <InlineMath math={String.raw`\triangle PRQ`} /> has a right angle at <InlineMath math="R" />:
          </p>
          <BlockMath math={String.raw`PQ = \sqrt{PR^2 + RQ^2} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`} />
          <p>
            In particular, the distance of <InlineMath math="P(x, y, z)" /> from the origin is <InlineMath math={String.raw`OP = \sqrt{x^2 + y^2 + z^2}`} />, and points staying at fixed radius <InlineMath math="r" /> from <InlineMath math="(h, k, l)" /> trace the sphere{' '}
            <InlineMath math="(x-h)^2 + (y-k)^2 + (z-l)^2 = r^2" />. Moreover, three points <InlineMath math="A, B, C" /> are collinear whenever two pairwise distances sum cleanly to the third (<InlineMath math="AB + BC = AC" />).
          </p>
        </div>
      </section>

      <DistanceSpace3DLab />

      <SolvedExampleCard
        title="Testing Collinearity in Three Dimensions"
        problem={String.raw`Verify whether the three points $A(1, -2, -8)$, $B(5, 0, -2)$, and $C(11, 3, 7)$ are collinear.`}
        steps={[
          {
            label: 'Compute Pairwise Distances',
            content: String.raw`$AB = \sqrt{(5-1)^2 + (0+2)^2 + (-2+8)^2} = \sqrt{16 + 4 + 36} = \sqrt{56} = 2\sqrt{14}$. Similarly, $BC = \sqrt{6^2 + 3^2 + 9^2} = \sqrt{126} = 3\sqrt{14}$, and $AC = \sqrt{10^2 + 5^2 + 15^2} = \sqrt{350} = 5\sqrt{14}$.`,
          },
          {
            label: 'Check Triangle Equality',
            content: String.raw`$AB + BC = 2\sqrt{14} + 3\sqrt{14} = 5\sqrt{14} = AC$.`,
          },
        ]}
        answer={String.raw`Yes — $A, B, C$ are collinear, with $B$ dividing $AC$ internally in the ratio $2 : 3$.`}
      />

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Double application of Pythagoras turns axis differences (Δx, Δy, Δz) into the 3D Euclidean metric, immediately enabling collinearity tests, right-triangle checks, and spherical locus equations."
      />
    </div>
  );
};
