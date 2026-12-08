import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AtomicTransitionLab } from './AtomicTransitionLab';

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
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 07 • Transitions &amp; Bohr Limitations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Atomic Transitions — Excitation, Ionization and Limitations of Bohr’s Model
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Bohr’s quantized energy formula turns straight into Rydberg’s spectral equation—connecting excitation, emission, ionization thresholds, and revealing the precise experimental boundaries where Bohr’s semi-classical picture finally breaks down.
        </p>
      </div>

      {/* Section 01: Transitions, Rydberg Derivation & Excitation/Ionization */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Electronic Transitions &amp; Bohr Derivation of the Rydberg Formula
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Because <InlineMath math={String.raw`E_n = -13.6\,Z^2/n^2\,\mathrm{eV}`} />, energy levels are <strong className="text-white">never evenly spaced</strong>: the <InlineMath math={String.raw`n=1 \to 2`} /> gap (<InlineMath math={String.raw`10.2\,\mathrm{eV}`} /> in H) is over half the entire binding energy, whereas higher levels crowd rapidly toward zero! Defining signed atomic energy change <InlineMath math={String.raw`\Delta E_{\text{atom}} = E_f - E_i`} />, absorption requires <InlineMath math={String.raw`\Delta E_{\text{atom}} &gt; 0`} /> (<InlineMath math={String.raw`E_{\text{absorbed}} = E_f - E_i`} />), whereas downward emission gives <InlineMath math={String.raw`\Delta E_{\text{atom}} &lt; 0`} /> and radiates a positive-energy photon <InlineMath math={String.raw`E_{\text{photon}} = |\Delta E_{\text{atom}}| = E_i - E_f &gt; 0`} />.
          </p>
          <p>
            For any downward hydrogen-like jump <InlineMath math="n_i &gt; n_f" />, dividing <InlineMath math={String.raw`E_{\text{photon}} = hc/\lambda`} /> yields Bohr’s theoretical derivation of Rydberg’s formula:
          </p>
          <BlockMath math={String.raw`\Delta E = 13.6\,Z^2\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)\,\mathrm{eV} \implies \boxed{\frac{1}{\lambda} = R_H Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)}, \quad R_H = \frac{m_e e^4}{8\varepsilon_0^2 h^3 c} \approx 1.097 \times 10^7\,\mathrm{m^{-1}}.`} />
          <p>
            (Using the electron-nucleus reduced mass <InlineMath math={String.raw`\mu = m_e M/(m_e + M)`} /> adjusts <InlineMath math={String.raw`R_\infty`} /> slightly to species-specific values such as <InlineMath math="R_H" />.) Removing the electron completely to the zero-energy continuum (<InlineMath math={String.raw`n_f \to \infty`} />) defines the <strong className="text-white">ionization energy</strong> from level <InlineMath math="n" />: <InlineMath math={String.raw`\boxed{\mathrm{IE}_n = 13.6\,\frac{Z^2}{n^2}\,\mathrm{eV}}`} /> (<InlineMath math={String.raw`13.6\,\mathrm{eV}`} /> from <InlineMath math="n=1" />, <InlineMath math={String.raw`3.40\,\mathrm{eV}`} /> from <InlineMath math="n=2" /> in H), while <strong className="text-white">excitation/ionization potential</strong> is the accelerating voltage <InlineMath math="V = E/e" /> needed to supply that energy.
          </p>
        </div>
      </section>

      <AtomicTransitionLab />

      <SolvedExampleCard
        title="Hydrogen Balmer-Alpha Emission Wavelength (n = 3 → n = 2)"
        principle="Compute photon energy directly from Bohr energy differences E_photon = E_i − E_f > 0, then convert eV to nm via λ(nm) ≈ 1240 / E(eV)."
        problem="Calculate the photon energy and wavelength emitted when an electron in a hydrogen atom drops from $n_i = 3$ to $n_f = 2$."
        steps={[
          {
            label: 'Evaluate transition photon energy ΔE',
            content: String.raw`$E_{\text{photon}} = E_3 - E_2 = 13.6\left(\frac{1}{2^2} - \frac{1}{3^2}\right) = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = 13.6 \times \frac{5}{36} \approx 1.889\,\mathrm{eV}$.`,
          },
          {
            label: 'Convert photon energy to emitted wavelength',
            content: String.raw`$\lambda \approx \frac{1240}{1.889} \approx 656.5\,\mathrm{nm}$ (characteristic red Balmer-$\alpha$ line; slight deviation from 656.28 nm reflects classroom rounding of $13.6$ and $1240$ and air vs vacuum conventions).`,
          },
        ]}
        answer={String.raw`$E_{\text{photon}} \approx 1.889\,\mathrm{eV},\quad \boxed{\lambda \approx 656.5\,\mathrm{nm}}$ (visible red, Balmer series).`}
        insight="Always check both sign and magnitude: the atom loses 1.889 eV (ΔE_atom = −1.889 eV), while the emitted photon carries positive energy +1.889 eV."
      />

      {/* Section 02: Combinatorics & Bohr Limitations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Downward Transition Counting &amp; Fundamental Limitations of Bohr’s Theory
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In a large gas ensemble occupying levels up to principal shell <InlineMath math="n" />, counting every distinct downward pair <InlineMath math="(n_i &gt; n_f)" /> gives <InlineMath math={String.raw`\boxed{N_{\max} = \binom{n}{2} = \frac{n(n-1)}{2}}`} /> (<InlineMath math="3" /> lines for <InlineMath math="n=3" />, <InlineMath math="6" /> for <InlineMath math="n=4" />). Crucially, a <em>single</em> isolated atom cascading downward emits at most <InlineMath math="(n-1)" /> photons—and actual spectral intensities depend further on quantum selection rules and level populations.
          </p>
          <p>
            Despite Bohr’s triumph on hydrogen, his theory failed on six major fronts: (1) it could not predict <strong className="text-white">multielectron atomic spectra</strong> (even He); (2) it missed subtle <strong className="text-white">fine structure</strong> doublets under high-resolution spectroscopes; (3) it gave no account of <strong className="text-white">relative line intensities</strong>; (4) it failed on magnetic (<strong className="text-white">Zeeman effect</strong>) and electric (<strong className="text-white">Stark effect</strong>) sub-splittings; (5) it ignored the <strong className="text-white">wave nature of electrons</strong>; and (6) sharp circular orbits (<InlineMath math="r_n, v_n" /> both fixed simultaneously) flatly violated <strong className="text-white">Heisenberg’s uncertainty principle</strong>.
          </p>
        </div>
      </section>

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating <InlineMath math="N = n(n-1)/2" /> (possible ensemble line pairs) with the number of photons one single atom emits in one cascade (at most <InlineMath math="n-1" />).</li>
          <li>Drawing Bohr energy levels equally spaced or reporting negative emitted photon energy.</li>
          <li>Applying ground-state ionization energy (<InlineMath math={String.raw`13.6\,\mathrm{eV}`} />) when an electron begins in an excited state (<InlineMath math={String.raw`n=2 \implies 3.40\,\mathrm{eV}`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Bohr's model derived the Rydberg spectrum cleanly for one-electron atoms, yet multielectron failures, fine splitting, and fixed classical orbits demanded wave-particle quantum mechanics."
      />
    </div>
  );
};
