import React from 'react';
import { Clock, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { QuantumNumberNavigatorLab } from './QuantumNumberNavigatorLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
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
            Module 10 • Quantum Numbers
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Quantum Numbers — Addressing Every Orbital and Electronic State
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Solving Schrödinger’s boundary conditions in three dimensions generates three natural spatial integers (<InlineMath math="n, l, m_l" />) defining each atomic orbital, joined by an intrinsic fourth quantum number—electron spin (<InlineMath math="m_s" />).
        </p>
      </div>

      {/* Section 01: The Four Quantum Numbers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Complete Hierarchy &amp; Allowed Ranges of <InlineMath math="(n, l, m_l, m_s)" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong className="text-white">Principal Quantum Number (<InlineMath math={String.raw`\boxed{n = 1, 2, 3, \dots}`} />)</strong>: labels the main energy shell (<InlineMath math="K=1, L=2, M=3, N=4" />), governs overall radial extent, and fixes hydrogen-like energies alone.
            </li>
            <li>
              <strong className="text-white">Azimuthal / Orbital Angular Momentum Quantum Number (<InlineMath math={String.raw`\boxed{l = 0, 1, 2, \dots, n - 1}`} />)</strong>: selects subshell shape (<InlineMath math={String.raw`l=0 \to s,\; 1 \to p,\; 2 \to d,\; 3 \to f,\; 4 \to g`} />) and fixes true quantum orbital angular momentum magnitude <InlineMath math={String.raw`\boxed{L = \sqrt{l(l+1)}\,\hbar}`} /> (contrast this cleanly with Bohr’s <InlineMath math={String.raw`n\hbar`} />: a <InlineMath math="1s" /> ground-state electron actually has <InlineMath math="L = 0" />!).
            </li>
            <li>
              <strong className="text-white">Magnetic Quantum Number (<InlineMath math={String.raw`\boxed{m_l = -l, \dots, 0, \dots, +l}`} />)</strong>: sets angular momentum z-projection <InlineMath math={String.raw`\boxed{L_z = m_l\hbar}`} />. Note carefully that real textbook orbitals like <InlineMath math="p_x" /> and <InlineMath math="p_y" /> are linear combinations of <InlineMath math={String.raw`m_l = \pm 1`} /> states rather than individual <InlineMath math="m_l" /> eigenstates (unlike <InlineMath math="p_z" /> and <InlineMath math="d_{z^2}" />, which truly correspond to <InlineMath math="m_l = 0" />).
            </li>
            <li>
              <strong className="text-white">Spin Quantum Number (<InlineMath math={String.raw`\boxed{m_s = +\frac{1}{2} \text{ or } -\frac{1}{2}}`} />)</strong>: intrinsic two-valued spin projection of a spin-<InlineMath math="1/2" /> electron (not classical spinning motion of a solid ball!).
            </li>
          </ul>
        </div>
      </section>

      {/* Section 02: Orbital Counts & Validity Rules */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Subshell &amp; Shell Capacities and State Validity Checks
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Counting integer steps from <InlineMath math="-l" /> through <InlineMath math="+l" /> yields <InlineMath math={String.raw`\boxed{2l+1}`} /> spatial orbitals per subshell (<InlineMath math="s:1, p:3, d:5, f:7" />). Since each spatial orbital holds at most two opposite-spin electrons (<InlineMath math={String.raw`\pm 1/2`} />), maximum subshell capacity is <InlineMath math={String.raw`\boxed{2(2l+1)}`} /> (<InlineMath math="2, 6, 10, 14" />). Within shell <InlineMath math="n" />, there are <InlineMath math="n" /> allowed subshells (<InlineMath math={String.raw`l=0,\dots,n-1`} />), whose orbital sum is the sum of the first <InlineMath math="n" /> odd positive integers:
          </p>
          <BlockMath math={String.raw`\text{Total orbitals in shell } n = \sum_{l=0}^{n-1}(2l+1) = \boxed{n^2}, \qquad \boxed{\text{Max electrons in shell } n = 2n^2}.`} />
          <p>
            Quick validity check: <InlineMath math={String.raw`(n=3, l=2, m_l=-1, m_s=+\frac{1}{2})`} /> describes a valid <InlineMath math="3d" /> electron; by contrast, <InlineMath math="(n=2, l=2)" /> is forbidden (<InlineMath math="l &lt; n" />, so no <InlineMath math="2d" /> subshell exists), and <InlineMath math="(l=1, m_l=2)" /> or <InlineMath math="m_s = 0" /> are mathematically illegal for an electron!
          </p>
        </div>
      </section>

      <QuantumNumberNavigatorLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Allowing <InlineMath math="l = n" /> (creating nonexistent subshells such as <InlineMath math="1p" />, <InlineMath math="2d" />, or <InlineMath math="3f" />).</li>
          <li>Confusing orbital count in shell <InlineMath math="n" /> (<InlineMath math="n^2" />) with maximum electron count (<InlineMath math="2n^2" />).</li>
          <li>Claiming shell maximum capacity <InlineMath math="2n^2" /> dictates the chemical filling order—subshell filling follows multielectron energies, not <InlineMath math="n" /> alone.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Four quantum numbers (n, l, m_l, m_s) uniquely index every electronic state, fixing orbital angular momentum √(l(l+1))ħ, orbital count n², and maximum shell capacity 2n²."
      />
    </div>
  );
};
