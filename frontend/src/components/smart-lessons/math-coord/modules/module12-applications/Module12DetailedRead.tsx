import React from 'react';
import { Clock, Globe2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { UnifiedConicGraphingStudio } from './UnifiedConicGraphingStudio';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Globe2 className="w-3.5 h-3.5" />
            Module 12 · Chapter Synthesis &amp; Applications
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Comparative Summary, Degenerate Cases and Real-World Conic Applications
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          From linear feasibility boundaries to planetary orbits, optical mirrors, and hyperbolic navigation, coordinate geometry translates spatial laws into clean invariants. Here is the unified roadmap of the entire chapter.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Master Conic Comparison &amp; Second-Degree Classification
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In axis-aligned coordinates (no <InlineMath math="xy" /> cross term), any non-degenerate second-degree curve{' '}
            <InlineMath math="Ax^2 + Cy^2 + Dx + Ey + F = 0" /> is immediately diagnosed by the signs and equality of{' '}
            <InlineMath math="A" /> and <InlineMath math="C" />:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full text-left text-xs sm:text-sm text-[#CAD4E5]">
              <thead className="bg-white/[0.04] text-cyan-300 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Curve</th>
                  <th className="px-4 py-3">Coefficient Signature</th>
                  <th className="px-4 py-3">Eccentricity</th>
                  <th className="px-4 py-3">Defining Metric Law</th>
                  <th className="px-4 py-3">Latus Rectum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-white">Circle</td>
                  <td className="px-4 py-2.5"><InlineMath math={String.raw`A = C \neq 0`} /></td>
                  <td className="px-4 py-2.5"><InlineMath math="e = 0" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="CP = r" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="2r" /> (diameter)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-white">Parabola</td>
                  <td className="px-4 py-2.5">Exactly one of <InlineMath math="A, C" /> is <InlineMath math="0" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="e = 1" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="PF = PD" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="4a" /></td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-white">Ellipse</td>
                  <td className="px-4 py-2.5"><InlineMath math={String.raw`A \neq C`} />, same sign (<InlineMath math="AC > 0" />)</td>
                  <td className="px-4 py-2.5"><InlineMath math="0 < e < 1" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="PF_1 + PF_2 = 2a" /></td>
                  <td className="px-4 py-2.5"><InlineMath math={String.raw`\frac{2b^2}{a}`} /></td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-white">Hyperbola</td>
                  <td className="px-4 py-2.5">Opposite signs (<InlineMath math="AC < 0" />)</td>
                  <td className="px-4 py-2.5"><InlineMath math="e > 1" /></td>
                  <td className="px-4 py-2.5"><InlineMath math="|PF_1 - PF_2| = 2a" /></td>
                  <td className="px-4 py-2.5"><InlineMath math={String.raw`\frac{2b^2}{a}`} /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            When completing the square leaves a zero or wrong-signed constant on the right-hand side, the curve becomes a{' '}
            <strong className="text-white">degenerate conic</strong>: a single point (<InlineMath math="x^2 + y^2 = 0" />), an empty set (<InlineMath math="x^2 + y^2 = -1" />), a pair of intersecting lines (<InlineMath math="a^2 x^2 - b^2 y^2 = 0" />), or parallel/coincident lines (<InlineMath math="x^2 = k" />).
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Reflective &amp; Physical Applications Across Science
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[14.5px] text-[#CAD4E5]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Parabolic Reflectors (<InlineMath math="e = 1" />)
            </div>
            <p className="leading-relaxed">
              Incoming rays parallel to the axis reflect straight to the single focus — powering satellite dishes, optical telescopes, and car headlights in reverse.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Elliptical Orbits &amp; Acoustics (<InlineMath math="0 < e < 1" />)
            </div>
            <p className="leading-relaxed">
              Bound gravitational orbits follow ellipses with the Sun at one focus (Kepler&apos;s First Law), while whispering galleries bounce sound waves from <InlineMath math="F_1" /> cleanly into <InlineMath math="F_2" />.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Hyperbolic Time-Difference Positioning (<InlineMath math="e > 1" />)
            </div>
            <p className="leading-relaxed">
              Radio pulses from two beacons arrive with fixed time difference <InlineMath math={String.raw`\Delta t`} />, pinning a ship onto a hyperbola branch (<InlineMath math={String.raw`|PF_1 - PF_2| = c\Delta t`} />), while unbound comet flybys follow hyperbolic trajectories.
            </p>
          </div>
        </div>
      </section>

      <UnifiedConicGraphingStudio />

      <div className="rounded-2xl border border-cyan-500/20 bg-white/[0.025] p-5 text-[14.5px] text-[#CAD4E5] leading-relaxed">
        <BlockMath math={String.raw`\text{Point } (x,y) \;\longrightarrow\; \text{Lines } (Ax+By+C=0) \;\longrightarrow\; \text{Translation } (X=x-h) \;\longrightarrow\; \text{Conics } (PF = e\,PD)`} />
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="You have completed all 12 Coordinate Geometry modules: Cartesian foundations, origin translation invariance, all straight-line forms and perpendicular projections, 3D double-cone slicing, circles, parabolas, ellipses, hyperbolas, degenerate equations, and unified curve graphing."
      />
    </div>
  );
};
