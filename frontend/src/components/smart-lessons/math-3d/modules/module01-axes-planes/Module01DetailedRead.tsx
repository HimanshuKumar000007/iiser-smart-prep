import React from 'react';
import { Clock, Box } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { CoordAxes3DLab } from './CoordAxes3DLab';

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
            <Box className="w-3.5 h-3.5" />
            Module 01 · Spatial Reference Frame
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            9 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Three-Dimensional Coordinate Axes and Planes
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Adding a third mutually perpendicular <InlineMath math="Z" />-axis transforms the flat plane into Euclidean 3-space <InlineMath math={String.raw`\mathbb{R}^3`} />, partitioning space into three orthogonal coordinate planes and eight octants.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Coordinate Planes and Ordered Triplets
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Choose three mutually perpendicular lines meeting at the origin <InlineMath math="O(0,0,0)" /> in a{' '}
            <strong className="text-white">right-handed system</strong> (curling right-hand fingers from <InlineMath math="+X" /> toward{' '}
            <InlineMath math="+Y" /> points the thumb along <InlineMath math="+Z" />). Pairs of axes span three orthogonal{' '}
            <strong className="text-white">coordinate planes</strong>:
          </p>
          <BlockMath math={String.raw`\text{XY-plane: } z = 0, \qquad \text{YZ-plane: } x = 0, \qquad \text{XZ-plane: } y = 0`} />
          <p>
            To locate any point <InlineMath math="P(x, y, z)" />, drop perpendiculars to the three coordinate planes (or construct a rectangular box from{' '}
            <InlineMath math="O" /> to <InlineMath math="P" />):
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><InlineMath math="x" /> is the signed perpendicular distance from the <InlineMath math="YZ" />-plane (<InlineMath math="x = 0" />).</li>
            <li><InlineMath math="y" /> is the signed perpendicular distance from the <InlineMath math="XZ" />-plane (<InlineMath math="y = 0" />).</li>
            <li><InlineMath math="z" /> is the signed perpendicular distance from the <InlineMath math="XY" />-plane (<InlineMath math="z = 0" />).</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · The Eight Octants &amp; Projections
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            The three coordinate planes split space into <InlineMath math={String.raw`2 \times 2 \times 2 = 8`} /> regions called{' '}
            <strong className="text-white">octants</strong> determined by the signs <InlineMath math={String.raw`(\text{sgn}(x), \text{sgn}(y), \text{sgn}(z))`} />: Octants I–IV sit above the <InlineMath math="XY" />-plane (<InlineMath math="z > 0" />, matching Quadrants I–IV of <InlineMath math="(x, y)" />), while Octants V–VIII mirror them below (<InlineMath math="z < 0" />). Dropping the <InlineMath math="z" />-coordinate of <InlineMath math="(x, y, z)" /> projects <InlineMath math="P" /> orthogonally onto <InlineMath math="(x, y, 0)" /> on the <InlineMath math="XY" />-plane; similarly, feet on the axes are <InlineMath math="(x,0,0), (0,y,0), (0,0,z)" />.
          </p>
        </div>
      </section>

      <CoordAxes3DLab />

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every point in 3D space is an ordered triplet (x, y, z) measuring signed distances from the YZ, XZ, and XY coordinate planes — with zeroing any coordinate giving the orthogonal projection onto its complementary plane."
      />
    </div>
  );
};
