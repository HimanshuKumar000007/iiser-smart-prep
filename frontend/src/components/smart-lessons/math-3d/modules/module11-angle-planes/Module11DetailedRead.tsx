import React from 'react';
import { Clock, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AnglePlanes3DLab } from './AnglePlanes3DLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            Module 11 · Dihedral &amp; Line-Plane Angles
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Angle Between Two Planes
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Just as perpendicular rays capture a 2D line&apos;s tilt, the dihedral angle between two planes equals the acute angle between their outward normal vectors <InlineMath math={String.raw`\vec{n}_1`} /> and <InlineMath math={String.raw`\vec{n}_2`} />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Dihedral Angle via Normals &amp; Line–Plane Complementarity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Draw normals <InlineMath math={String.raw`\vec{n}_1 = (A_1, B_1, C_1)`} /> and{' '}
            <InlineMath math={String.raw`\vec{n}_2 = (A_2, B_2, C_2)`} /> inside a slice plane perpendicular to the intersection ridge <InlineMath math={String.raw`\Pi_1 \cap \Pi_2`} />. Rotating both plane tangents by{' '}
            <InlineMath math={String.raw`90^\circ`} /> yields their normals, so the acute dihedral angle <InlineMath math={String.raw`\theta`} /> matches the angle between{' '}
            <InlineMath math={String.raw`\vec{n}_1`} /> and <InlineMath math={String.raw`\vec{n}_2`} />:
          </p>
          <BlockMath math={String.raw`\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\|\vec{n}_2\|} = \frac{|A_1A_2 + B_1B_2 + C_1C_2|}{\sqrt{A_1^2+B_1^2+C_1^2}\sqrt{A_2^2+B_2^2+C_2^2}}`} />
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong className="text-white">Perpendicular Planes:</strong> <InlineMath math="A_1A_2 + B_1B_2 + C_1C_2 = 0" />.</li>
            <li><strong className="text-white">Parallel Planes:</strong> <InlineMath math={String.raw`\frac{A_1}{A_2} = \frac{B_1}{B_2} = \frac{C_1}{C_2}`} /> (<InlineMath math={String.raw`\vec{n}_1 \times \vec{n}_2 = \vec{0}`} />).</li>
            <li>
              <strong className="text-white">Contrast — Angle Between a Line and a Plane:</strong> A line&apos;s angle{' '}
              <InlineMath math={String.raw`\phi`} /> with the <em>plane surface</em> is the complement (<InlineMath math={String.raw`90^\circ - \alpha`} />) of its angle{' '}
              <InlineMath math={String.raw`\alpha`} /> with the <em>normal</em> <InlineMath math={String.raw`\vec{n}`} />, switching cosine cleanly to sine:
            </li>
          </ul>
          <BlockMath math={String.raw`\sin\phi = \cos(90^\circ - \phi) = \frac{|\vec{b} \cdot \vec{n}|}{\|\vec{b}\|\|\vec{n}\|}`} />
        </div>
      </section>

      <AnglePlanes3DLab />

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Same-type objects (line–line, plane–plane) use cosine of the dot product between directions or normals; mixed objects (line–plane) swap cosine for sine because direction b is compared against normal n."
      />
    </div>
  );
};
