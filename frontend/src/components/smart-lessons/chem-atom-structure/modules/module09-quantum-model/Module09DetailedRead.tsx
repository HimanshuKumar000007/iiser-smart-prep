import React from 'react';
import { Clock, Sparkles, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { QuantumProbabilityLab } from './QuantumProbabilityLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            Module 09 • Quantum Mechanical Model
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Quantum Mechanical Description — Wave Functions, Probability Density and Atomic Orbitals
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Replacing sharp Newtonian orbits with wave mechanics, Erwin Schrödinger replaced trajectories with a spatial amplitude function <InlineMath math={String.raw`\psi`} /> whose squared magnitude maps electron finding probability throughout three-dimensional space.
        </p>
      </div>

      {/* Section 01: Conceptual Schrodinger Equation, Psi vs |Psi|^2 & Born Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Schrödinger’s Wave Equation, Born Rule and Atomic Orbitals
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For a bound stationary electron state in Coulomb potential <InlineMath math="V" />, Schrödinger’s time-independent wave equation selects quantized eigenvalues <InlineMath math="E" /> and physical boundary-respecting <strong className="text-white">wave functions <InlineMath math={String.raw`\psi`} /></strong>:
          </p>
          <BlockMath math={String.raw`\boxed{\hat{H}\psi = E\psi}, \qquad -\frac{\hbar^2}{2m}\nabla^2\psi + V\psi = E\psi.`} />
          <p>
            Here <InlineMath math={String.raw`\psi(x,y,z)`} /> itself has no direct classical probability meaning—it can be positive, negative, or complex-valued. Max Born showed that <strong className="text-white">probability density</strong> <InlineMath math={String.raw`\boxed{\rho = |\psi|^2}`} /> (always nonnegative) gives the probability per unit volume, so finding the electron within any 3D region requires integrating over volume <InlineMath math={String.raw`d\tau`} />, normalized to unity over all space:
          </p>
          <BlockMath math={String.raw`\boxed{P(\text{region}) = \int_{\text{region}} |\psi|^2\,d\tau}, \qquad \boxed{\int_{\text{all space}} |\psi|^2\,d\tau = 1}.`} />
          <p>
            A single-electron spatial wave function <InlineMath math={String.raw`\psi_{n,l,m_l}`} /> defines an <strong className="text-white">atomic orbital</strong>—never a rigid track or hard container! Its different lobe colours depict <strong className="text-white">wave-function phase sign (<InlineMath math="+" /> vs <InlineMath math="-" />)</strong>, never electric charge, spin, or positive/negative probability!
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10 font-mono">
                <tr>
                  <th className="p-3">Feature</th>
                  <th className="p-3">Bohr Orbit (Historical)</th>
                  <th className="p-3">Quantum Orbital (Modern)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-3 font-semibold text-white">Physical Meaning</td><td className="p-3">Fixed circular path around nucleus</td><td className="p-3">3D spatial wave function <InlineMath math={String.raw`\psi`} /> describing a quantum state</td></tr>
                <tr><td className="p-3 font-semibold text-white">Electron Location</td><td className="p-3">Sharp position &amp; speed on trajectory</td><td className="p-3">Probabilistic distribution (<InlineMath math={String.raw`|\psi|^2`} />) obeying Heisenberg uncertainty</td></tr>
                <tr><td className="p-3 font-semibold text-white">Shape / Geometry</td><td className="p-3">Planar circular / elliptical</td><td className="p-3">3D spherical (<InlineMath math="s" />), dumbbell (<InlineMath math="p" />), cloverleaf/torus (<InlineMath math="d, f" />)</td></tr>
                <tr><td className="p-3 font-semibold text-white">Parameters</td><td className="p-3">Single integer <InlineMath math="n" /> (<InlineMath math={String.raw`L = n\hbar`} />)</td><td className="p-3">Quantum numbers <InlineMath math="n, l, m_l" /> (plus spin <InlineMath math="m_s" />)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 02: Point Density |Psi|^2 vs Radial Probability Distribution */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Point Probability Density vs. Radial Shell Probability <InlineMath math="P(r)" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider the ground-state hydrogen wave function <InlineMath math={String.raw`\psi_{1s}(r) = \frac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}`} />, whose <strong className="text-white">point probability density</strong> is <InlineMath math={String.raw`\boxed{|\psi_{1s}(r)|^2 = \frac{1}{\pi a_0^3}e^{-2r/a_0}}`} />. Notice a classic IISER paradox: <InlineMath math={String.raw`|\psi_{1s}|^2`} /> is strictly <em>maximum at the nucleus</em> (<InlineMath math="r=0" />), yet the probability of finding the electron inside a thin spherical shell of radius <InlineMath math="r" /> and thickness <InlineMath math="dr" /> scales by the shell volume <InlineMath math={String.raw`4\pi r^2 dr`} />:
          </p>
          <BlockMath math={String.raw`\boxed{P_{1s}(r) = 4\pi r^2 |\psi_{1s}(r)|^2 = \frac{4}{a_0^3}r^2 e^{-2r/a_0}}, \qquad \text{General separated orbital: } \boxed{P_{nl}(r) = r^2 |R_{nl}(r)|^2}.`} />
          <p>
            Because <InlineMath math={String.raw`r^2 \to 0`} /> at the origin while <InlineMath math={String.raw`e^{-2r/a_0} \to 0`} /> far away, <InlineMath math="P_{1s}(r)" /> starts at <strong className="text-white">zero at <InlineMath math="r=0" /></strong> and reaches its single peak exactly at <InlineMath math={String.raw`\boxed{r = a_0}`} /> (Bohr’s most probable radius, emerging probabilistically without circular orbits!). Notice also why we never multiply <InlineMath math="r^2|R_{nl}|^2" /> by <InlineMath math={String.raw`4\pi`} /> again: normalized angular spherical harmonics <InlineMath math="Y_l^m" /> already integrate to <InlineMath math="1" /> over all solid angles!
          </p>
        </div>
      </section>

      <QuantumProbabilityLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Confusing point density <InlineMath math={String.raw`|\psi_{1s}|^2`} /> (maximal at <InlineMath math="r=0" />) with radial shell probability <InlineMath math={String.raw`4\pi r^2|\psi_{1s}|^2`} /> (<InlineMath math="0" /> at <InlineMath math="r=0" />, maximal at <InlineMath math="r=a_0" />).</li>
          <li>Interpreting orbital phase colors (<InlineMath math="+" /> vs <InlineMath math="-" />) as opposite electric charges or up/down electron spin.</li>
          <li>Thinking sampled dots in a probability cloud represent simultaneous electrons or points along one electron’s trajectory.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Schrödinger's equation defines spatial orbitals ψ whose squared density |ψ|² replaces classical orbits, peaking at r = a₀ radially for 1s hydrogen via spherical-shell weighting 4πr²."
      />
    </div>
  );
};
