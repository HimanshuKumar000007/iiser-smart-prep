import React from 'react';
import { Clock, Sun, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PhotonPhotoelectricLab } from './PhotonPhotoelectricLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sun className="w-3.5 h-3.5" />
            Module 04 • Planck &amp; Photoelectric Effect
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Birth of Quantum Theory — Energy Quantization and Photons
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          In 1900 Max Planck resolved the blackbody thermal radiation paradox by introducing discrete energy exchange, and in 1905 Einstein generalized radiation itself into packets called photons to decode the photoelectric effect.
        </p>
      </div>

      {/* Section 01: Blackbody Crisis & Planck/Photon Quanta */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Blackbody Radiation, Planck’s Hypothesis &amp; Photon Energy
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            An ideal <strong className="text-white">blackbody</strong> absorbs all incident radiation and emits a universal temperature-dependent thermal spectrum whose peak shifts toward shorter wavelengths as <InlineMath math="T" /> increases. Classical equipartition predicted intensity diverging endlessly at short UV wavelengths (the “ultraviolet catastrophe”). Planck eliminated this divergence by restricting idealized wall oscillators to discrete energy exchange multiples <InlineMath math={String.raw`E_n = n h\nu`} /> (<InlineMath math={String.raw`n = 1,2,\dots`} />). Einstein then proposed that light propagates in discrete energy quanta—<strong className="text-white">photons</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{E = h\nu = \frac{hc}{\lambda} = hc\tilde{\nu}}, \qquad h = 6.62607015 \times 10^{-34}\,\mathrm{J\,s}, \qquad \boxed{E_{\mathrm{mol}} = N_A h\nu = \frac{N_A hc}{\lambda}}.`} />
          <p>
            At atomic scales, energy is conveniently expressed in <strong className="text-white">electronvolts</strong> (<InlineMath math={String.raw`1\,\mathrm{eV} = 1.602176634 \times 10^{-19}\,\mathrm{J}`} />). Computing <InlineMath math={String.raw`hc/(1\,\mathrm{eV})`} /> yields the essential classroom shortcut <InlineMath math={String.raw`\boxed{E(\mathrm{eV}) \approx 1240/\lambda(\mathrm{nm})}`} /> (and carefully distinguish <InlineMath math="E" /> per single photon from <InlineMath math={String.raw`E_{\mathrm{mol}}`} /> per mole of photons!).
          </p>
        </div>
      </section>

      {/* Section 02: Photoelectric Effect & Einstein's Equation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Photoelectric Effect, Work Function &amp; Stopping Potential
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Illuminating a clean metal cathode in vacuum ejects photoelectrons promptly <em>only if</em> incident frequency exceeds a metal-specific <strong className="text-white">threshold frequency <InlineMath math={String.raw`\nu_0`} /></strong> (below <InlineMath math={String.raw`\nu_0`} />, even extreme intensity emits zero electrons in the single-photon regime). Above threshold, raising intensity increases emission rate (photocurrent), whereas raising <InlineMath math={String.raw`\nu`} /> raises maximum electron kinetic energy <InlineMath math={String.raw`K_{\max}`} />.
          </p>
          <p>
            By conservation of energy, each absorbed photon supplies work function <InlineMath math={String.raw`\phi = h\nu_0 = hc/\lambda_0`} /> (minimum binding energy to free an electron from the metal surface) plus residual kinetic energy balanced by stopping potential <InlineMath math="V_s" />:
          </p>
          <BlockMath math={String.raw`\boxed{h\nu = \phi + K_{\max}} \implies \boxed{K_{\max} = h(\nu - \nu_0)} = eV_s, \qquad \boxed{V_s = \frac{h}{e}\nu - \frac{\phi}{e}} \quad (\nu \ge \nu_0).`} />
          <p>
            Hence a plot of <InlineMath math={String.raw`K_{\max}`} /> versus <InlineMath math={String.raw`\nu`} /> is strictly linear above <InlineMath math={String.raw`\nu_0`} /> with universal metal-independent slope <InlineMath math="h" /> (and <InlineMath math="V_s" /> vs <InlineMath math={String.raw`\nu`} /> has universal slope <InlineMath math="h/e" />), while intercept shifts with <InlineMath math={String.raw`\phi`} />.
          </p>
        </div>
      </section>

      <PhotonPhotoelectricLab />

      <SolvedExampleCard
        title="Photoelectric Emission at 400 nm on a φ = 2.00 eV Metal Surface"
        principle="Convert wavelength to single-photon energy in eV first, check that E > φ (above threshold), and apply Einstein's K_max = hν − φ and eV_s = K_max."
        problem="Monochromatic light of wavelength $\lambda = 400\,\mathrm{nm}$ strikes a clean metal surface whose work function is $\phi = 2.00\,\mathrm{eV}$. Find the incident photon energy, the maximum kinetic energy $K_{\max}$ of photoelectrons, and the required stopping potential $V_s$."
        steps={[
          {
            label: 'Compute incident photon energy in eV',
            content: String.raw`Using the classroom constant $hc \approx 1240\,\mathrm{eV\cdot nm}$: $E = \frac{1240}{400} = 3.10\,\mathrm{eV}$ (since $3.10 > 2.00$, emission occurs!).`,
          },
          {
            label: 'Apply Einstein photoelectric energy balance',
            content: String.raw`$K_{\max} = E - \phi = 3.10\,\mathrm{eV} - 2.00\,\mathrm{eV} = 1.10\,\mathrm{eV}$.`,
          },
          {
            label: 'Determine stopping potential V_s',
            content: String.raw`From $K_{\max} = eV_s$, dividing $1.10\,\mathrm{eV}$ by elementary charge magnitude $e$ gives $V_s = 1.10\,\mathrm{V}$.`,
          },
        ]}
        answer={String.raw`$E = 3.10\,\mathrm{eV},\quad \boxed{K_{\max} = 1.10\,\mathrm{eV}},\quad \boxed{V_s = 1.10\,\mathrm{V}}$.`}
        insight="Notice that if the wavelength were increased to 700 nm (E ≈ 1.77 eV < 2.00 eV), single-photon emission would cease entirely—do NOT compute a negative K_max = −0.23 eV!"
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Reporting negative <InlineMath math={String.raw`K_{\max}`} /> or negative <InlineMath math="V_s" /> when <InlineMath math={String.raw`\nu &lt; \nu_0`} />—below threshold, zero electrons are ejected.</li>
          <li>Confusing threshold <em>wavelength</em> <InlineMath math={String.raw`\lambda_0`} /> (which is a <em>maximum</em> allowed wavelength) with threshold frequency <InlineMath math={String.raw`\nu_0`} /> (a <em>minimum</em> allowed frequency).</li>
          <li>Confusing a bulk metal surface’s work function <InlineMath math={String.raw`\phi`} /> with the gas-phase ionization energy of an isolated single atom.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Light exchanges energy in discrete photons E = hν = hc/λ; Einstein's photoelectric equation hν = φ + K_max proved frequency controls electron energy while intensity scales photon count."
      />
    </div>
  );
};
