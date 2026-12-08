import React from 'react';
import { Clock, Cone } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ConicSection3DLab } from './ConicSection3DLab';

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
            <Cone className="w-3.5 h-3.5" />
            Module 07 · Three-Dimensional Origin of Curves
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Introduction to Conic Sections and Degenerate Cases
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Circles, ellipses, parabolas, and hyperbolas are not four unrelated formulas — they are all planar cross-sections of a single three-dimensional double right-circular cone.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Geometry of a Double Right-Circular Cone
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Fix a vertical <strong className="text-white">axis</strong> <InlineMath math="l" /> and rotate a generator line intersecting it at the{' '}
            <strong className="text-white">vertex (apex)</strong> <InlineMath math="V" /> at a constant <strong className="text-white">semi-vertical angle</strong>{' '}
            <InlineMath math={String.raw`\alpha \in (0^\circ, 90^\circ)`} />. The swept surface forms two symmetric{' '}
            <strong className="text-white">nappes</strong> above and below <InlineMath math="V" />:
          </p>
          <BlockMath math={String.raw`x^2 + y^2 = z^2 \tan^2\alpha`} />
          <p>
            Now slice the double cone with a plane making angle <InlineMath math={String.raw`\beta \in [0^\circ, 90^\circ]`} /> with the vertical axis <InlineMath math="l" />. Whether the intersection is curved or degenerate depends on two questions: does the plane miss the apex, and how does <InlineMath math={String.raw`\beta`} /> compare with <InlineMath math={String.raw`\alpha`} />?
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Regular Sections vs. Degenerate Apex Sections
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14.5px] text-[#CAD4E5]">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.05] p-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Plane Misses the Apex (Regular Conics)
            </div>
            <ul className="space-y-1.5 list-disc pl-5">
              <li><strong className="text-white">Circle:</strong> <InlineMath math={String.raw`\beta = 90^\circ`} /> (horizontal cut across one nappe).</li>
              <li><strong className="text-white">Ellipse:</strong> <InlineMath math={String.raw`\alpha < \beta < 90^\circ`} /> (tilted closed loop in one nappe).</li>
              <li><strong className="text-white">Parabola:</strong> <InlineMath math={String.raw`\beta = \alpha`} /> (parallel to one generator; unbounded).</li>
              <li><strong className="text-white">Hyperbola:</strong> <InlineMath math={String.raw`0 \le \beta < \alpha`} /> (cuts both nappes into 2 branches).</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
              Plane Passes Through the Apex (Degenerate Conics)
            </div>
            <ul className="space-y-1.5 list-disc pl-5">
              <li><strong className="text-white">Single Point:</strong> <InlineMath math={String.raw`\alpha < \beta \le 90^\circ`} /> (ellipse shrinks to vertex <InlineMath math="V" />).</li>
              <li><strong className="text-white">Single Straight Line:</strong> <InlineMath math={String.raw`\beta = \alpha`} /> (plane is tangent along one generator).</li>
              <li><strong className="text-white">Pair of Intersecting Lines:</strong> <InlineMath math={String.raw`0 \le \beta < \alpha`} /> (asymptotes of the hyperbola!).</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 · Focus-Directrix Eccentricity Definition
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            Via Dandelin spheres tangent inside the cone, every non-degenerate conic has an equivalent 2D metric definition as the locus of a point <InlineMath math="P" /> whose distance to a fixed{' '}
            <strong className="text-white">focus</strong> <InlineMath math="F" /> stays in constant ratio <InlineMath math="e" /> (<strong className="text-white">eccentricity</strong>) to its perpendicular distance to a fixed <strong className="text-white">directrix</strong> line <InlineMath math="D" />:
          </p>
          <BlockMath math={String.raw`\frac{PF}{PD} = e = \frac{\cos\beta}{\cos\alpha}`} />
          <p>
            From <InlineMath math={String.raw`e = \frac{\cos\beta}{\cos\alpha}`} />, the angle thresholds appear instantly: <InlineMath math={String.raw`\beta = 90^\circ \implies e = 0`} /> (circle);{' '}
            <InlineMath math={String.raw`\alpha < \beta < 90^\circ \implies 0 < e < 1`} /> (ellipse); <InlineMath math={String.raw`\beta = \alpha \implies e = 1`} /> (parabola); and{' '}
            <InlineMath math={String.raw`0 \le \beta < \alpha \implies e > 1`} /> (hyperbola).
          </p>
        </div>
      </section>

      <ConicSection3DLab />

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Comparing cutting-plane inclination β with cone angle α unifies every conic section and degenerate case geometrically, while e = cos β / cos α bridges 3D slicing to the 2D focus-directrix ratio PF / PD = e."
      />
    </div>
  );
};
