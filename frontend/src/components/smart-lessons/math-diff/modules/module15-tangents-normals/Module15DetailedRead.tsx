import React from 'react';
import { Clock, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { TangentNormalStudioLab } from './TangentNormalStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module15DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Compass className="w-3.5 h-3.5" />
            Module 15 • Tangents &amp; Normals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Tangent and Normal Geometry — Applying Derivatives to Curves
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          From point-slope explicit tangents to perpendicular normals, parallel-slope conditions, curve intersection angles, and singularity-safe direction vectors, derivatives convert local curve geometry into exact linear equations.
        </p>
      </div>

      {/* Section 01: Explicit Tangent & Normal Equations + Axis-Parallel Cases */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Equations, Perpendicularity &amp; Horizontal / Vertical Tangents
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A tangent line at <InlineMath math="P(a, f(a))" /> captures the limiting direction of secant chords (remember a tangent <em>may cross</em> the curve at <InlineMath math="P" />, as <InlineMath math="y = 0" /> crosses <InlineMath math="y = x^3" /> at the origin). When <InlineMath math="m_T = f'(a)" /> is finite and nonzero, the normal slope satisfies <InlineMath math="m_T m_N = -1" />:
          </p>
          <BlockMath
            math={String.raw`\text{Tangent:} \quad \boxed{y - f(a) = f'(a)(x - a)}, \qquad\qquad \text{Normal:} \quad \boxed{y - f(a) = -\frac{1}{f'(a)}(x - a)}\quad (f'(a) \neq 0).`}
          />
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li><strong className="text-white">Horizontal Tangent (<InlineMath math="f'(a)=0" />):</strong> Tangent is <InlineMath math={String.raw`\boxed{y = f(a)}`} />, and normal is vertical <InlineMath math={String.raw`\boxed{x = a}`} /> (never write <InlineMath math="-1/0" />!).</li>
            <li><strong className="text-white">Vertical Tangent:</strong> When a unique vertical tangent direction exists (e.g. <InlineMath math="x^{1/3}" /> at <InlineMath math="0" />, or circle at <InlineMath math={String.raw`(\pm r, 0)`} />), tangent is <InlineMath math={String.raw`\boxed{x = a}`} /> and normal is <InlineMath math={String.raw`\boxed{y = f(a)}`} />.</li>
            <li><strong className="text-white">Parallel / Perpendicular Conditions &amp; Curve Angles:</strong> Parallel to <InlineMath math="y = mx + c" /> requires <InlineMath math="f'(a) = m" />; perpendicular requires <InlineMath math="f'(a) = -1/m" /> (<InlineMath math={String.raw`m\neq 0`} />); inclination satisfies <InlineMath math={String.raw`\tan\theta = f'(a)`} />; and at a common intersection of two curves with finite tangent slopes <InlineMath math="m_1, m_2" />, the acute angle satisfies <InlineMath math={String.raw`\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|`} /> (orthogonal if <InlineMath math="1 + m_1 m_2 = 0" />).</li>
          </ul>
        </div>
      </section>

      {/* Section 02: Implicit & Parametric Direction Vectors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Vector Form for Implicit &amp; Parametric Tangents / Normals
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\text{Implicit regular point } ((F_x, F_y) \neq (0,0)): \quad \boxed{F_x(P)(x - x_0) + F_y(P)(y - y_0) = 0}`}
          />
          <BlockMath
            math={String.raw`\text{Parametric tangent vector:} \quad \vec{d} = (x'(t_0),\, y'(t_0)), \qquad \text{Perpendicular normal vector:} \quad (-y'(t_0),\, x'(t_0)).`}
          />
          <p>
            Vector equations handle horizontal and vertical tangents seamlessly without dividing by zero (and flag singular points cleanly if both components vanish).
          </p>
        </div>
      </section>

      <TangentNormalStudioLab />

      <SolvedExampleCard
        title="Circle Tangent & Normal Equations at P = (3, 4)"
        principle={String.raw`For $x^2 + y^2 = 25$, apply implicit slope $y' = -x/y$ and perpendicular normal $m_N = -1/m_T$.`}
        problem={String.raw`Find the tangent and normal equations to the circle $x^2 + y^2 = 25$ at $P = (3, 4)$.`}
        steps={[
          { label: 'Evaluate tangent & normal slopes at (3, 4)', content: String.raw`Implicit slope $m_T = -\frac{3}{4}$, so normal slope $m_N = \frac{4}{3}$.` },
          { label: 'Construct both lines through P(3, 4)', content: String.raw`Tangent: $y - 4 = -\frac{3}{4}(x - 3) \implies 3x + 4y = 25$. Normal: $y - 4 = \frac{4}{3}(x - 3) \implies 4x - 3y = 0$.` },
        ]}
        answer={String.raw`Tangent: $3x + 4y = 25$; Normal: $4x - 3y = 0$ (passing through circle centre $(0, 0)$).`}
        insight={String.raw`Verify perpendicularity: $(-\frac{3}{4})(\frac{4}{3}) = -1$, and $(0, 0)$ satisfies $4(0) - 3(0) = 0$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Normals are perpendicular to the tangent at <InlineMath math="P" />, NOT necessarily aimed through the origin (only circles centred at <InlineMath math="(0,0)" /> have normals passing through the origin!).</li>
          <li>Don&apos;t reject a tangent just because it crosses the curve later — inflection tangents always cross the curve at <InlineMath math="P" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={14}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Tangents use f'(a) and normals use -1/f'(a), while horizontal/vertical cases and parametric direction vectors (x'(t), y'(t)) preserve perpendicularity without division by zero."
      />
    </div>
  );
};
