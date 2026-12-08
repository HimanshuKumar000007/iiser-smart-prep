import React from 'react';
import { Clock, Waves, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MatterWaveUncertaintyLab } from './MatterWaveUncertaintyLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module08DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Waves className="w-3.5 h-3.5" />
            Module 08 • Matter Waves &amp; Uncertainty
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Towards Quantum Mechanics — Matter Waves and Fundamental Uncertainty
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Two conceptual revolutions in the 1920s dismantled classical electron trajectories: Louis de Broglie showed matter exhibits wave interference, and Werner Heisenberg proved exact position and momentum cannot simultaneously exist with zero spread.
        </p>
      </div>

      {/* Section 01: De Broglie Matter Waves & Davisson-Germer */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • De Broglie Wavelength, Accelerated Particles &amp; Electron Diffraction
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Reasoning from symmetry—if radiation has photon momentum <InlineMath math={String.raw`p = h/\lambda`} />, then material particles should likewise carry a characteristic wavelength—Louis de Broglie (1924) postulated <InlineMath math={String.raw`\boxed{\lambda = h/p}`} />. Substituting nonrelativistic momentum <InlineMath math={String.raw`p = mv = \sqrt{2mK}`} />, or kinetic energy <InlineMath math="K = |q|V" /> gained from rest across potential difference <InlineMath math="V" /> (valid while <InlineMath math={String.raw`v \ll c`} />):
          </p>
          <BlockMath math={String.raw`\boxed{\lambda = \frac{h}{mv} = \frac{h}{\sqrt{2mK}} = \frac{h}{\sqrt{2m|q|V}}}, \qquad \text{Nonrelativistic electron: } \boxed{\lambda(\text{\AA}) \approx \frac{12.27}{\sqrt{V(\mathrm{volts})}}}.`} />
          <p>
            Unlike everyday macroscopic objects (whose tiny <InlineMath math={String.raw`h/mv \sim 10^{-34}\,\mathrm{m}`} /> escapes detection), slow electrons carry wavelengths on the scale of interatomic crystal spacings (<InlineMath math={String.raw`\sim 1\text{–}2\,\text{\AA}`} />)! Davisson and Germer verified this directly in 1927 by scattering electrons off crystalline nickel and observing constructive Bragg diffraction maxima (<InlineMath math={String.raw`2d\sin\theta = n\lambda`} />, where <InlineMath math={String.raw`\theta`} /> is the Bragg grazing angle relative to lattice planes).
          </p>
          <p>
            Furthermore, requiring an electron’s de Broglie wave to close constructively around a circular orbit (<InlineMath math={String.raw`\boxed{2\pi r = n\lambda}`} />) immediately yields <InlineMath math={String.raw`2\pi r = nh/(m_e v) \implies \boxed{m_e v r = n\hbar}`} />—giving a historical standing-wave picture of Bohr quantization, though full 3D atomic orbitals require Schrödinger’s equation.
          </p>
        </div>
      </section>

      <SolvedExampleCard
        title="De Broglie Wavelength of an Electron Accelerated Through 150 V"
        principle="Use the nonrelativistic electrostatic kinetic energy relation K = eV and electron approximation λ(Å) ≈ 12.27 / √V (checking v ≪ c)."
        problem="An electron is accelerated from rest across a potential difference $V = 150\,\mathrm{V}$. Estimate its de Broglie wavelength in angstroms."
        steps={[
          {
            label: 'Check nonrelativistic speed & apply electron approximation',
            content: String.raw`At $150\,\mathrm{eV}$ ($K \ll m_e c^2 = 511\,\mathrm{keV}$), the nonrelativistic model holds cleanly: $\lambda \approx \frac{12.27}{\sqrt{150}}\,\text{\AA} = \frac{12.27}{12.247}\,\text{\AA}$.`,
          },
          {
            label: 'Evaluate final wavelength',
            content: String.raw`$\lambda \approx 1.00\,\text{\AA} = 1.00 \times 10^{-10}\,\mathrm{m}$.`,
          },
        ]}
        answer={String.raw`$\boxed{\lambda \approx 1.00\,\text{\AA}}$ (comparable to atomic lattice spacings in crystals!).`}
        insight="Notice why Davisson and Germer used ~54–150 V electron beams: only electrons in this energy band match Ångström-scale crystal plane spacings to yield sharp diffraction peaks."
      />

      {/* Section 02: Heisenberg Uncertainty Principle */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Heisenberg’s Uncertainty Principle &amp; Collapse of Classical Trajectories
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A localized wave packet built by superposing many wavelengths intrinsically trades spatial confinement <InlineMath math={String.raw`\Delta x`} /> against wavenumber/momentum spread <InlineMath math={String.raw`\Delta p_x`} />. Werner Heisenberg (1927) expressed this fundamental quantum-mechanical lower bound (introduced as a core quantum state theorem, not derived from classical optics or mere instrument disturbance):
          </p>
          <BlockMath math={String.raw`\boxed{\Delta x\,\Delta p_x \ge \frac{\hbar}{2} = \frac{h}{4\pi}} \implies \boxed{\Delta x\,\Delta v_x \ge \frac{h}{4\pi m}} \quad (\text{constant nonrelativistic } m).`} />
          <p>
            Strictly interpret the inequality: equality (<InlineMath math={String.raw`\Delta x \Delta p_x = \hbar/2`} />) holds only for ideal minimum-uncertainty Gaussian states. For an electron confined inside an atomic width <InlineMath math={String.raw`\Delta x \sim 10^{-10}\,\mathrm{m}`} />, momentum spread satisfies <InlineMath math={String.raw`\Delta p_{\min} \approx 5.27 \times 10^{-25}\,\mathrm{kg\,m\,s^{-1}}`} />, making <InlineMath math={String.raw`\Delta v_{\min} \approx 5.8 \times 10^5\,\mathrm{m\,s^{-1}}`} />—rendering any exact Bohr planetary trajectory (<InlineMath math="r" /> and <InlineMath math="v" /> sharp at once) physically meaningless!
          </p>
        </div>
      </section>

      <MatterWaveUncertaintyLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Treating matter waves as electromagnetic waves (neutrons carry a de Broglie wavelength despite zero charge and non-EM nature).</li>
          <li>Explaining Heisenberg’s uncertainty solely as clumsy measurement or microscope disturbance—<InlineMath math={String.raw`\Delta x\Delta p_x \ge \hbar/2`} /> is an intrinsic statistical property of quantum states.</li>
          <li>Replacing the inequality <InlineMath math={String.raw`\ge`} /> with universal equality (only Gaussian minimum-uncertainty packets hit <InlineMath math={String.raw`\hbar/2`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Wave-particle duality (λ = h/p) and Heisenberg's fundamental bound (Δx Δp ≥ ħ/2) rule out classical electron orbits, paving the way for Schrödinger wave functions ψ and spatial probability."
      />
    </div>
  );
};
