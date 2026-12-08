import React from 'react';
import { Clock, MoveUpRight } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { LineEquations3DLab } from './LineEquations3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <MoveUpRight className="w-3.5 h-3.5" />
            Module 05 · Straight Lines in 3-Space
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Vector and Cartesian Equations of a Line
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Unlike 2D geometry, a single linear equation <InlineMath math="Ax+By+Cz+D=0" /> defines a <em>plane</em> in 3-space, not a line. A 3D line requires either a base point plus a direction vector, or two distinct points.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Line Through Point <InlineMath math="A" /> Parallel to Vector <InlineMath math={String.raw`\vec{b}`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Let <InlineMath math={String.raw`\vec{a} = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}`} /> be the position vector of fixed point{' '}
            <InlineMath math="A" />, and let <InlineMath math={String.raw`\vec{b} = a\hat{i} + b\hat{j} + c\hat{k}`} /> give the line&apos;s direction. For any point{' '}
            <InlineMath math="P(x,y,z)" /> with position vector <InlineMath math={String.raw`\vec{r}`} />, the vector{' '}
            <InlineMath math={String.raw`\overrightarrow{AP} = \vec{r} - \vec{a}`} /> is collinear with <InlineMath math={String.raw`\vec{b}`} />, so{' '}
            <InlineMath math={String.raw`\vec{r} - \vec{a} = \lambda\vec{b}`} /> (<InlineMath math={String.raw`\lambda \in \mathbb{R}`} />):
          </p>
          <BlockMath math={String.raw`\vec{r} = \vec{a} + \lambda\vec{b} \qquad \Longleftrightarrow \qquad \frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = \lambda`} />
          <p>
            Equating components gives the parametric coordinates <InlineMath math={String.raw`(x_1 + \lambda a,\; y_1 + \lambda b,\; z_1 + \lambda c)`} /> of a general point on the line. When passing through two distinct points{' '}
            <InlineMath math={String.raw`\vec{a}_1`} /> and <InlineMath math={String.raw`\vec{a}_2`} />, substitute{' '}
            <InlineMath math={String.raw`\vec{b} = \vec{a}_2 - \vec{a}_1`} />:
          </p>
          <BlockMath math={String.raw`\vec{r} = \vec{a}_1 + \lambda(\vec{a}_2 - \vec{a}_1), \qquad \frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}`} />
          <p>
            <strong className="text-white">Zero-Denominator Rule:</strong> Symmetric notation allows zeros in the denominators! For instance,{' '}
            <InlineMath math={String.raw`\frac{x-1}{2} = \frac{y+3}{5} = \frac{z-4}{0}`} /> does not mean division by zero; it simply encodes{' '}
            <InlineMath math={String.raw`z - 4 = 0\cdot\lambda \implies z = 4`} /> (a line parallel to the <InlineMath math="XY" />-plane).
          </p>
        </div>
      </section>

      <LineEquations3DLab />

      <SolvedExampleCard
        title="Normalizing Symmetric Equations to Read Point and Direction"
        problem={String.raw`Convert the Cartesian line $\frac{2x - 4}{3} = \frac{1 - y}{2} = z$ into standard symmetric and vector forms, and state its direction ratios.`}
        steps={[
          {
            label: 'Make x, y, z Coefficients Strictly +1',
            content: String.raw`Factor coefficients out of each numerator: $\frac{2(x - 2)}{3} = \frac{x - 2}{3/2}$, $\frac{-(y - 1)}{2} = \frac{y - 1}{-2}$, and $\frac{z - 0}{1}$.`,
          },
          {
            label: 'Read Point and Scale Direction Ratios',
            content: String.raw`Standard form: $\frac{x - 2}{3/2} = \frac{y - 1}{-2} = \frac{z - 0}{1}$. Base point is $(2, 1, 0)$ and clearing fractions by multiplying DRs by $2$ gives direction vector $\vec{b} = 3\hat{i} - 4\hat{j} + 2\hat{k}$.`,
          },
        ]}
        answer={String.raw`Vector form: $\vec{r} = (2\hat{i} + \hat{j}) + \lambda(3\hat{i} - 4\hat{j} + 2\hat{k})$, DRs $(3, -4, 2)$.`}
        insight="Never read denominators as direction ratios until x, y, and z all have coefficient +1!"
      />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every 3D line is generated by sliding along direction b from base point a: r = a + λb. Always normalize variable coefficients to +1 before reading direction ratios from Cartesian symmetric form."
      />
    </div>
  );
};
