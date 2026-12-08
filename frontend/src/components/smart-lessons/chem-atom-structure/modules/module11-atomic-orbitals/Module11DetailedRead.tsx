import React from 'react';
import { Clock, Box, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { Orbital3DStudioLab } from './Orbital3DStudioLab';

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
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Box className="w-3.5 h-3.5" />
            Module 11 • Shapes, Nodes &amp; Energies of Orbitals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            15 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Atomic Orbitals in Three Dimensions — Shapes, Nodes and Energy Ordering
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Factoring a hydrogenic wave function as <InlineMath math={String.raw`\psi = R_{nl}(r) Y_l^m(\theta,\phi)`} /> cleanly separates radial shell structure from 3D angular directionality—yielding nodal surfaces and multi-electron shielding trends that shape the entire periodic table.
        </p>
      </div>

      {/* Section 01: Shapes of s, p, d, f Orbitals & Node Formulas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Orbital Shapes (<InlineMath math="s, p, d, f" />) and Radial vs. Angular Nodes
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Every <strong className="text-white"><InlineMath math="s" /> orbital</strong> is spherically symmetric; <strong className="text-white"><InlineMath math="p" /> orbitals</strong> (<InlineMath math="p_x, p_y, p_z" />) form two opposite-phase lobes separated by one coordinate nodal plane (<InlineMath math="p_z" /> has <InlineMath math="xy" />-plane <InlineMath math="z=0" />); the five real <strong className="text-white"><InlineMath math="d" /> orbitals</strong> include four four-lobed cloverleaves (<InlineMath math="d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}" />) plus <InlineMath math="d_{z^2}" />, whose two <InlineMath math="z" />-lobes are belted by an opposite-phase equatorial torus and <strong className="text-white">two conical angular nodes</strong> (<InlineMath math={String.raw`3\cos^2\theta - 1 = 0`} />, not flat planes!); and seven <strong className="text-white"><InlineMath math="f" /> orbitals</strong> have three angular nodal surfaces.
          </p>
          <p>
            A <strong className="text-white">node</strong> is any finite non-origin surface where <InlineMath math={String.raw`\psi = 0 \implies |\psi|^2 = 0`} />. Radial zeros give spherical shells; angular zeros give planes or cones:
          </p>
          <BlockMath math={String.raw`\boxed{\text{Radial nodes} = n - l - 1}, \qquad \boxed{\text{Angular nodes} = l}, \qquad \boxed{\text{Total nodes} = (n - l - 1) + l = n - 1}.`} />

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-center text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10">
                <tr>
                  <th className="p-2.5">Orbital</th>
                  <th className="p-2.5">Radial (<InlineMath math="n-l-1" />)</th>
                  <th className="p-2.5">Angular (<InlineMath math="l" />)</th>
                  <th className="p-2.5">Total (<InlineMath math="n-1" />)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-2 font-bold">1s</td><td>0</td><td>0</td><td>0</td></tr>
                <tr><td className="p-2 font-bold">2s / 2p</td><td>1 / 0</td><td>0 / 1</td><td>1</td></tr>
                <tr><td className="p-2 font-bold">3s / 3p / 3d</td><td>2 / 1 / 0</td><td>0 / 1 / 2</td><td>2</td></tr>
                <tr><td className="p-2 font-bold">4s / 4p / 4d / 4f</td><td>3 / 2 / 1 / 0</td><td>0 / 1 / 2 / 3</td><td>3</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Orbital3DStudioLab />

      {/* Section 02: Hydrogenic Degeneracy vs Shielding & (n+l) Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Hydrogenic Degeneracy vs. Shielding, Penetration &amp; <InlineMath math="(n+l)" /> Ordering
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In a pure one-electron atom (hydrogenic Coulomb limit), orbital energy depends solely on <InlineMath math="n" />, making subshells of equal <InlineMath math="n" /> strictly <strong className="text-white">degenerate</strong> (<InlineMath math="2s = 2p" />, <InlineMath math="3s = 3p = 3d" />). In multielectron atoms, inner electrons screen nuclear charge (<InlineMath math={String.raw`Z_{\mathrm{eff}} \approx Z - S`} /> qualitatively). Because <InlineMath math="s" /> orbitals penetrate closest to the nucleus (<InlineMath math="s &gt; p &gt; d &gt; f" /> penetration within shell <InlineMath math="n" />), degeneracy splits as <InlineMath math="ns &lt; np &lt; nd &lt; nf" />.
          </p>
          <p>
            To approximate neutral-atom ground-state filling order across shells, the empirical <strong className="text-white">(n + l) guideline</strong> predicts lower <InlineMath math="(n+l)" /> fills first (and at equal <InlineMath math="n+l" />, lower <InlineMath math="n" /> fills first, e.g. <InlineMath math={String.raw`4s\;(4+0=4)`} /> before <InlineMath math={String.raw`3d\;(3+2=5)`} />). Remember it is a practical filling heuristic—once electrons populate <InlineMath math="d" /> shells, actual subshell energies shift smoothly with <InlineMath math="Z" /> and ionic charge!
          </p>
        </div>
      </section>

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Claiming <InlineMath math="2s" /> has zero nodes because <InlineMath math="l=0" />—<InlineMath math="2s" /> has <InlineMath math="2 - 0 - 1 = 1" /> spherical radial node at <InlineMath math="r = 2a_0" />!</li>
          <li>Representing the angular nodes of <InlineMath math="d_{z^2}" /> as two perpendicular planes instead of two cones (<InlineMath math={String.raw`3\cos^2\theta = 1`} />).</li>
          <li>Treating <InlineMath math={String.raw`Z_{\mathrm{eff}} \approx Z - S`} /> or the <InlineMath math="(n+l)" /> filling rule as exact universal quantum laws rather than helpful approximations.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Radial (n−l−1) and angular (l) nodes sculpt 3D orbital lobes, while penetration (s > p > d > f) breaks hydrogenic degeneracy in multielectron atoms."
      />
    </div>
  );
};
