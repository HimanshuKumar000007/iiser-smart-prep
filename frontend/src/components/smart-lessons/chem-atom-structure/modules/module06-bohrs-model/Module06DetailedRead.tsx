import React from 'react';
import { Clock, Atom, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { BohrModelLab } from './BohrModelLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Atom className="w-3.5 h-3.5" />
            Module 06 • Bohr’s Atomic Model
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            15 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Bohr’s Model — Quantized Orbits, Radii, Velocities and Binding Energies
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          In 1913 Niels Bohr fused Rutherford’s nuclear core with Planck’s quantization to explain both atomic stability and hydrogen’s discrete spectral lines—deriving atomic radii and binding energies strictly from fundamental constants.
        </p>
      </div>

      {/* Section 01: Bohr Postulates & Angular Momentum Quantization */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Postulates &amp; Step-by-Step Derivation of Radius and Velocity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Considering a single electron of mass <InlineMath math="m_e" /> orbiting a fixed nucleus of charge <InlineMath math="+Ze" /> (<InlineMath math={String.raw`\mathrm{H, He^+, Li^{2+}, Be^{3+}}`} /> only!), Bohr postulated: (1) electrons occupy certain discrete <strong className="text-white">stationary states</strong> without radiating continuously; (2) only circular orbits whose orbital angular momentum equals an integer multiple of <InlineMath math={String.raw`\hbar = h/2\pi`} /> are permitted; and (3) photons are emitted or absorbed only during jumps between stationary states:
          </p>
          <BlockMath math={String.raw`\boxed{m_e v r = \frac{n h}{2\pi} = n\hbar} \quad (n = 1, 2, 3, \dots), \qquad \frac{m_e v^2}{r} = \frac{1}{4\pi\varepsilon_0}\frac{Z e^2}{r^2} \implies m_e v^2 = \frac{Z e^2}{4\pi\varepsilon_0 r}.`} />
          <p>
            Substituting <InlineMath math={String.raw`v = n\hbar / (m_e r)`} /> into the centripetal force balance solves directly for <strong className="text-white">quantized radius <InlineMath math="r_n" /></strong> and <strong className="text-white">electron speed <InlineMath math="v_n" /></strong>:
          </p>
          <BlockMath math={String.raw`\boxed{r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2}\frac{n^2}{Z} = a_0 \frac{n^2}{Z} \approx 0.5292\,\frac{n^2}{Z}\,\text{\AA}}, \qquad \boxed{v_n = \frac{Z e^2}{4\pi\varepsilon_0 \hbar n} \approx 2.188 \times 10^6\,\frac{Z}{n}\,\mathrm{m\,s^{-1}}}.`} />
          <p className="text-xs text-slate-400">
            Note two crucial boundaries: first, <InlineMath math={String.raw`L = n\hbar`} /> is Bohr’s historical rule (modern quantum mechanics instead gives <InlineMath math={String.raw`L = \sqrt{l(l+1)}\hbar`} />); second, for large <InlineMath math="Z" /> (<InlineMath math={String.raw`Z\alpha`} /> approaching 1), relativistic speed corrections become essential.
          </p>
        </div>
      </section>

      {/* Section 02: Kinetic, Potential & Total Energies */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Kinetic, Potential, and Quantized Total Energy
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Taking electrostatic potential energy zero at infinite separation (<InlineMath math={String.raw`U(\infty) = 0`} />), substituting <InlineMath math="m_e v^2" /> gives positive kinetic energy <InlineMath math={String.raw`K = \frac{1}{2}m_e v^2 = \frac{Z e^2}{8\pi\varepsilon_0 r}`} /> and negative potential energy <InlineMath math={String.raw`U = -\frac{Z e^2}{4\pi\varepsilon_0 r}`} />. Summing <InlineMath math="E = K + U" /> and inserting <InlineMath math="r_n" /> produces the bound-state energy formula and virial identities:
          </p>
          <BlockMath math={String.raw`\boxed{E_n = -\frac{m_e Z^2 e^4}{2(4\pi\varepsilon_0)^2 \hbar^2 n^2} \approx -13.6\,\frac{Z^2}{n^2}\,\mathrm{eV} \approx -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\,\mathrm{J}},`} />
          <BlockMath math={String.raw`\boxed{U = -2K}, \qquad \boxed{E = -K}, \qquad \boxed{E = \frac{U}{2}}.`} />
          <p>
            For hydrogen (<InlineMath math="Z=1" />), the <strong className="text-white">ground state</strong> sits deepest at <InlineMath math={String.raw`E_1 = -13.6\,\mathrm{eV}`} />, followed by excited levels <InlineMath math={String.raw`E_2 = -3.40\,\mathrm{eV}`} />, <InlineMath math={String.raw`E_3 = -1.511\,\mathrm{eV}`} />, approaching the free ionization threshold <InlineMath math={String.raw`E_\infty = 0\,\mathrm{eV}`} />. Less negative energy means higher energy!
          </p>
        </div>
      </section>

      <BohrModelLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Applying <InlineMath math={String.raw`E_n = -13.6 Z^2/n^2\,\mathrm{eV}`} /> blindly to neutral multielectron atoms such as <InlineMath math={String.raw`\mathrm{He, Li, C}`} />—the formula holds strictly for <em>one-electron</em> species (<InlineMath math={String.raw`\mathrm{H, He^+, Li^{2+}, Be^{3+}}`} />).</li>
          <li>Forgetting the negative sign of bound-state energy: <InlineMath math={String.raw`E_2 = -3.4\,\mathrm{eV}`} /> is <em>higher</em> in energy than <InlineMath math={String.raw`E_1 = -13.6\,\mathrm{eV}`} />, while kinetic energy <InlineMath math="K = -E_n" /> actually <em>decreases</em> at larger <InlineMath math="n" />!</li>
          <li>Confusing the <InlineMath math="n^2/Z" /> radius scaling with <InlineMath math="Z^2/n^2" /> energy magnitude scaling.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Quantizing angular momentum mvr = nħ forces discrete radii r_n = a₀n²/Z, speeds v_n ∝ Z/n, and bound energies E_n = −13.6 Z²/n² eV for one-electron atoms."
      />
    </div>
  );
};
