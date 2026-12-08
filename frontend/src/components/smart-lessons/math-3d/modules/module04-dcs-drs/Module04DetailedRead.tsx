import React from 'react';
import { Clock, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { DirectionCosinesLab } from './DirectionCosinesLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Compass className="w-3.5 h-3.5" />
            Module 04 · 3D Orientation Metrics
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Direction Cosines and Direction Ratios of a Line
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          In 2D, one slope measures a line&apos;s tilt. In 3D space, orientation requires three direction angles with the positive coordinate axes — compressed cleanly into normalized direction cosines <InlineMath math="(l, m, n)" /> or unnormalized direction ratios <InlineMath math="(a, b, c)" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Direction Angles &amp; Proof of <InlineMath math="l^2 + m^2 + n^2 = 1" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If a directed line makes angles <InlineMath math={String.raw`\alpha, \beta, \gamma \in [0, \pi]`} /> with the positive{' '}
            <InlineMath math="X, Y, Z" />-axes respectively, its <strong className="text-white">direction cosines</strong> are{' '}
            <InlineMath math={String.raw`l = \cos\alpha,\; m = \cos\beta,\; n = \cos\gamma`} /> (reversing the line flips signs to{' '}
            <InlineMath math="(-l, -m, -n)" />). Let <InlineMath math="P(x, y, z)" /> sit at distance <InlineMath math="r = OP > 0" /> along the ray from the origin. Dropping perpendiculars to the axes forms three right triangles giving{' '}
            <InlineMath math={String.raw`x = r\cos\alpha = lr,\; y = mr,\; z = nr`} />. Substituting into <InlineMath math="r^2 = x^2 + y^2 + z^2" />:
          </p>
          <BlockMath math={String.raw`r^2 = (l^2 + m^2 + n^2)r^2 \implies l^2 + m^2 + n^2 = 1 \qquad (\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2)`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Direction Ratios &amp; Two-Point Formula
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Any triplet <InlineMath math={String.raw`(a, b, c) \neq (0,0,0)`} /> proportional to <InlineMath math="(l, m, n)" /> is a set of{' '}
            <strong className="text-white">direction ratios (DRs)</strong> — for a segment joining{' '}
            <InlineMath math="A(x_1,y_1,z_1)" /> and <InlineMath math="B(x_2,y_2,z_2)" />, the differences{' '}
            <InlineMath math={String.raw`(x_2-x_1,\; y_2-y_1,\; z_2-z_1)`} /> give immediate DRs. Normalizing turns DRs into unique direction cosines (up to <InlineMath math={String.raw`\pm`} /> sign):
          </p>
          <BlockMath math={String.raw`l = \pm \frac{a}{\sqrt{a^2+b^2+c^2}}, \qquad m = \pm \frac{b}{\sqrt{a^2+b^2+c^2}}, \qquad n = \pm \frac{c}{\sqrt{a^2+b^2+c^2}}`} />
        </div>
      </section>

      <DirectionCosinesLab />

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Direction cosines (l, m, n) are literally the components of a unit vector along the line (satisfying l² + m² + n² = 1), whereas direction ratios (a, b, c) are any non-zero scalar multiples of that vector."
      />
    </div>
  );
};
