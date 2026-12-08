import React from 'react';
import { Clock, Move } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { OriginShiftingStudio } from './OriginShiftingStudio';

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
            <Move className="w-3.5 h-3.5" />
            Module 02 · Frame Transformations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Shifting of Origin
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Changing the coordinate origin moves the observer&apos;s ruler without touching the curve itself. Translating axes to a conic&apos;s center or vertex strips away messy linear terms and reveals its pure standard equation.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation of Coordinate Translation Equations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose the origin is shifted from <InlineMath math="O(0,0)" /> to <InlineMath math="O'(h, k)" /> while keeping the new axes{' '}
            <InlineMath math="OX'" /> and <InlineMath math="OY'" /> parallel and identically oriented to the original axes{' '}
            <InlineMath math="Ox" /> and <InlineMath math="Oy" />. Let a fixed point <InlineMath math="P" /> have coordinates{' '}
            <InlineMath math="(x, y)" /> in the original frame and <InlineMath math="(X, Y)" /> in the shifted frame.
          </p>
          <p>
            Horizontally, the signed distance of <InlineMath math="P" /> from the original <InlineMath math="y" />-axis splits into the shift{' '}
            <InlineMath math="h" /> of the new <InlineMath math="Y" />-axis plus <InlineMath math="P" />&apos;s coordinate <InlineMath math="X" /> relative to{' '}
            <InlineMath math="O'" /> (and similarly vertically for <InlineMath math="y" />):
          </p>
          <BlockMath math={String.raw`\begin{cases} x = X + h \\ y = Y + k \end{cases} \qquad \Longleftrightarrow \qquad \begin{cases} X = x - h \\ Y = y - k \end{cases}`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Transforming Curve Equations &amp; Geometric Invariants
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If a curve satisfies <InlineMath math="F(x, y) = 0" /> in the original frame, substituting{' '}
            <InlineMath math="x = X + h" /> and <InlineMath math="y = Y + k" /> directly produces its equation in the new frame:
          </p>
          <BlockMath math={String.raw`F(X + h,\; Y + k) = 0`} />
          <p>
            Crucially, shifting the origin is a pure <strong className="text-white">rigid translation of the reference frame</strong>:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong className="text-white">Distances and areas stay invariant:</strong>{' '}
              <InlineMath math="(X_2 - X_1) = (x_2 - h) - (x_1 - h) = x_2 - x_1" />.
            </li>
            <li>
              <strong className="text-white">Slopes and angles stay invariant:</strong>{' '}
              <InlineMath math={String.raw`\frac{Y_2 - Y_1}{X_2 - X_1} = \frac{y_2 - y_1}{x_2 - x_1}`} />.
            </li>
            <li>
              <strong className="text-white">Conic eccentricity and shape stay invariant:</strong> only linear terms and constants change so that centers or vertices align with <InlineMath math="(0,0)" />.
            </li>
          </ul>
        </div>
      </section>

      <OriginShiftingStudio />

      <SolvedExampleCard
        title="Eliminating First-Degree Terms by Shifting the Origin"
        problem={String.raw`Find the shifted origin $O'(h, k)$ that removes both linear terms $x$ and $y$ from $x^2 + y^2 - 6x + 4y - 3 = 0$, and write the transformed equation.`}
        steps={[
          {
            label: 'Substitute x = X + h, y = Y + k',
            content: String.raw`$(X + h)^2 + (Y + k)^2 - 6(X + h) + 4(Y + k) - 3 = 0$. Expanding and grouping by $X$ and $Y$ gives $X^2 + Y^2 + (2h - 6)X + (2k + 4)Y + (h^2 + k^2 - 6h + 4k - 3) = 0$.`,
          },
          {
            label: 'Zero Out Linear Coefficients',
            content: String.raw`Set $2h - 6 = 0 \implies h = 3$ and $2k + 4 = 0 \implies k = -2$. Thus the optimal new origin is $O'(3, -2)$.`,
          },
          {
            label: 'Evaluate Constant Term',
            content: String.raw`With $(h,k)=(3,-2)$, the constant becomes $3^2 + (-2)^2 - 6(3) + 4(-2) - 3 = 9 + 4 - 18 - 8 - 3 = -16$.`,
          },
        ]}
        answer={String.raw`Shift the origin to $O'(3, -2)$; the equation simplifies to $X^2 + Y^2 = 16$ (a circle of radius $4$).`}
        insight={String.raw`Completing the square yields $(x-3)^2 + (y+2)^2 = 16$, immediately matching $O'(3,-2)$.`}
      />

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Translating axes via x = X + h, y = Y + k preserves every length, slope, and shape while repositioning the origin to a curve's center or vertex so quadratic equations reduce to canonical forms."
      />
    </div>
  );
};
