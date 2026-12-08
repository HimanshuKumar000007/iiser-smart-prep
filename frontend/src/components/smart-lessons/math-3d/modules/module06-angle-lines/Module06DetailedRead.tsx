import React from 'react';
import { Clock, Triangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AngleLines3DLab } from './AngleLines3DLab';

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
            <Triangle className="w-3.5 h-3.5" />
            Module 06 · Angular Geometry of Lines
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Angle Between Two Lines
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Even when two lines in 3D space do not intersect, the angle between them is uniquely defined as the acute angle between parallel rays drawn from a common point along their direction vectors.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation via Dot Product &amp; Orthogonality / Parallelism
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For lines <InlineMath math={String.raw`\vec{r} = \vec{a}_1 + \lambda\vec{b}_1`} /> and{' '}
            <InlineMath math={String.raw`\vec{r} = \vec{a}_2 + \mu\vec{b}_2`} />, take the acute angle{' '}
            <InlineMath math={String.raw`\theta \in [0, \pi/2]`} /> using the absolute dot product:
          </p>
          <BlockMath math={String.raw`\cos\theta = \frac{|\vec{b}_1 \cdot \vec{b}_2|}{\|\vec{b}_1\|\|\vec{b}_2\|} = \frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`} />
          <p>
            When written in unit direction cosines <InlineMath math="(l_1, m_1, n_1)" /> and <InlineMath math="(l_2, m_2, n_2)" />, the denominators equal{' '}
            <InlineMath math="1" /> cleanly, leaving <InlineMath math={String.raw`\cos\theta = |l_1l_2 + m_1m_2 + n_1n_2|`} />. Specializing:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong className="text-white">Perpendicular (<InlineMath math={String.raw`90^\circ`} />):</strong> <InlineMath math="a_1a_2 + b_1b_2 + c_1c_2 = 0" />.</li>
            <li><strong className="text-white">Parallel (<InlineMath math={String.raw`0^\circ`} />):</strong> <InlineMath math={String.raw`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`} /> (equivalently <InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2 = \vec{0}`} />).</li>
          </ul>
        </div>
      </section>

      <AngleLines3DLab />

      <SolvedExampleCard
        title="Finding an Unknown Parameter for Orthogonal 3D Lines"
        problem={String.raw`Find the value of $k$ so that the lines $\frac{x-1}{-3} = \frac{y-2}{2k} = \frac{z-3}{2}$ and $\frac{x-1}{3k} = \frac{y-5}{1} = \frac{z-6}{-5}$ are perpendicular.`}
        steps={[
          {
            label: 'Extract Normalized Direction Ratios',
            content: String.raw`Both equations already have $+1$ coefficients on $x, y, z$, so $\vec{b}_1 = (-3, 2k, 2)$ and $\vec{b}_2 = (3k, 1, -5)$.`,
          },
          {
            label: 'Impose b₁ · b₂ = 0',
            content: String.raw`$(-3)(3k) + (2k)(1) + (2)(-5) = 0 \implies -9k + 2k - 10 = 0 \implies -7k = 10 \implies k = -\frac{10}{7}$.`,
          },
        ]}
        answer={String.raw`$k = -\frac{10}{7}$.`}
      />

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Acute line angles depend exclusively on direction vectors (via dot products), independent of whether the two 3D lines physically meet or bypass each other as skew lines."
      />
    </div>
  );
};
