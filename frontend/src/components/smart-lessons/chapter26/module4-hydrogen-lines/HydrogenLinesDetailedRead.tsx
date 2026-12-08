import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { HydrogenLinesLab } from './HydrogenLinesLab';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const HydrogenLinesDetailedRead: React.FC<ModuleProps> = ({ onNext, onPrev }) => {
  return (
    <div className="space-y-10 text-slate-300 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* Module Title Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Module 04
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">
            Rydberg Formula &bull; Spectral Series &bull; Quantum Cascades
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Hydrogen Line Spectra &amp; Spectral Series
        </h1>
        <p className="text-base text-slate-400 mt-2">
          Derive the universal Rydberg formula, analyze the five canonical spectral series (Lyman, Balmer, Paschen, Brackett, Pfund), calculate series limits, and master quantum cascade combinatorics.
        </p>
      </div>

      {/* Section 01: Empirical Genesis */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          01. Empirical Genesis: Balmer and Rydberg Formulas
        </h2>
        <p>
          In 1885, Swiss high school mathematics teacher Johann Jakob Balmer made an astonishing numerical discovery. Examining the four known visible emission lines of atomic hydrogen (<InlineMath math="H_\alpha = 656.3\text{ nm}" />, <InlineMath math="H_\beta = 486.1\text{ nm}" />, <InlineMath math="H_\gamma = 434.0\text{ nm}" />, <InlineMath math="H_\delta = 410.2\text{ nm}" />), Balmer noticed that their wavelengths obeyed a simple empirical equation:
        </p>
        <BlockMath math="\lambda = B \left( \frac{n^2}{n^2 - 4} \right) = B \left( \frac{n^2}{n^2 - 2^2} \right) \quad (n = 3, 4, 5, 6)" />
        <p>
          where <InlineMath math="B = 364.56\text{ nm}" /> is Balmer&apos;s empirical constant.
        </p>
        <p>
          In 1888, Swedish physicist Johannes Rydberg generalized Balmer&apos;s formula into terms of <strong>wavenumber</strong> <InlineMath math="\bar{\nu} = \frac{1}{\lambda}" /> (the number of complete wavelengths per unit length):
        </p>
        <BlockMath math="\frac{1}{\lambda} = \bar{\nu} = R_H \left( \frac{1}{2^2} - \frac{1}{n^2} \right) \quad (n = 3, 4, 5, \dots)" />
        <p>
          where <InlineMath math="R_H \approx 1.097 \times 10^7\text{ m}^{-1}" /> is the celebrated <strong>Rydberg Constant</strong>. For a quarter of a century, this formula remained a complete theoretical enigma—until Niels Bohr provided its exact physical derivation from first principles.
        </p>
      </section>

      {/* Section 02: Bohr's Derivation of the Rydberg Formula */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          02. Theoretical Derivation of the Rydberg Formula
        </h2>
        <p>
          According to Bohr&apos;s third postulate, when an electron jumps from an initial stationary state <InlineMath math="n_i" /> of energy <InlineMath math="E_{n_i}" /> to a lower final state <InlineMath math="n_f" /> of energy <InlineMath math="E_{n_f}" /> (with <InlineMath math="n_i > n_f" />), a photon of frequency <InlineMath math="f" /> is emitted:
        </p>
        <BlockMath math="hf = E_{n_i} - E_{n_f} \implies \frac{hc}{\lambda} = E_{n_i} - E_{n_f}" />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 text-sm">
          <p>
            Recall the total energy expression derived in Module 03:
          </p>
          <BlockMath math="E_n = -\frac{m_e Z^2 e^4}{8 \varepsilon_0^2 h^2} \frac{1}{n^2}" />

          <p>Substituting into the photon energy condition:</p>
          <BlockMath math="\frac{hc}{\lambda} = \left( -\frac{m_e Z^2 e^4}{8 \varepsilon_0^2 h^2 n_i^2} \right) - \left( -\frac{m_e Z^2 e^4}{8 \varepsilon_0^2 h^2 n_f^2} \right) = \frac{m_e Z^2 e^4}{8 \varepsilon_0^2 h^2} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right)" />

          <p>Dividing both sides by <InlineMath math="hc" /> yields the universal Rydberg equation:</p>
          <BlockMath math="\frac{1}{\lambda} = \bar{\nu} = \left( \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} \right) Z^2 \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) = R_\infty Z^2 \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right)" />
        </div>

        <div className="bg-sky-950/40 border border-sky-500/40 rounded-xl p-4 text-sky-200 text-xs">
          <div className="font-bold text-sm mb-1">Rydberg Constant Value &amp; Reciprocal Shortcut:</div>
          <p className="leading-relaxed">
            The theoretical Rydberg constant assuming an infinitely heavy stationary nucleus is:
          </p>
          <div className="font-mono text-center font-bold text-sm my-1 text-white">
            <InlineMath math="R_\infty = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} = 1.097373 \times 10^7\text{ m}^{-1}" />
          </div>
          <p className="text-emerald-300 font-semibold mt-1">
            Crucial Exam Shortcut: <InlineMath math="\frac{1}{R_H} \approx 91.16\text{ nm} = 912\text{ \AA}" />. Whenever finding <InlineMath math="\lambda" />, factor out <InlineMath math="1/R_H" /> and multiply by 912 Å directly!
          </p>
        </div>
      </section>

      {/* Section 03: Finite Nuclear Mass & Isotope Shift */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          03. Finite Nuclear Mass Correction &amp; Isotope Shifts
        </h2>
        <p>
          In reality, the atomic nucleus does not have infinite mass; it recoils slightly as the electron orbits. Both the electron (mass <InlineMath math="m_e" />) and the nucleus (mass <InlineMath math="M" />) revolve around their common center of mass.
        </p>
        <p>
          Newtonian two-body mechanics shows that this can be described precisely by replacing the electron mass <InlineMath math="m_e" /> with the <strong>reduced mass</strong> <InlineMath math="\mu" /> of the system:
        </p>
        <BlockMath math="\mu = \frac{m_e M}{m_e + M} = \frac{m_e}{1 + \frac{m_e}{M}}" />
        <p>
          Consequently, the actual Rydberg constant for an atom of nuclear mass <InlineMath math="M" /> is:
        </p>
        <BlockMath math="R_M = R_\infty \left( \frac{\mu}{m_e} \right) = \frac{R_\infty}{1 + \frac{m_e}{M}}" />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300">
          <strong className="text-amber-400 block mb-1">Physical Consequence: Discovery of Deuterium (Heavy Hydrogen)</strong>
          Because a deuteron (<InlineMath math="^2\text{H}" />) has approximately twice the mass of a proton (<InlineMath math="M_D \approx 2 M_p" />), <InlineMath math="R_D" /> is slightly larger than <InlineMath math="R_H" />:
          <BlockMath math="\frac{R_D - R_H}{R_H} \approx \frac{m_e}{2 M_p} \approx \frac{1}{3672} \approx 0.027\%" />
          This tiny shift (<InlineMath math="\Delta \lambda \approx 0.18\text{ nm}" /> for the <InlineMath math="H_\alpha" /> line) was spectroscopically detected by Harold Urey in 1931, earning him the 1934 Nobel Prize in Chemistry for discovering Deuterium!
        </div>
      </section>

      {/* Section 04: The Five Canonical Spectral Series */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          04. The Five Canonical Spectral Series of Hydrogen
        </h2>
        <p>
          Depending on the final quantum state <InlineMath math="n_f" /> onto which the cascading electron terminates, hydrogen emission lines are categorized into five canonical spectral series:
        </p>

        <div className="space-y-4 my-4">
          {/* Lyman */}
          <div className="bg-slate-900 border border-indigo-900/40 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-indigo-400 text-base">1. Lyman Series (<InlineMath math="n_f = 1" />)</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                Ultraviolet (UV)
              </span>
            </div>
            <p className="text-xs text-slate-300 mb-2">
              Transitions from higher states to the ground state: <InlineMath math="n_i = 2, 3, 4, \dots" />
            </p>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{1^2} - \frac{1}{n_i^2} \right) \quad (n_i = 2, 3, 4, \dots)" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400 mt-2">
              <div>&bull; First line (<InlineMath math="n_i = 2 \to 1" />): <InlineMath math="\lambda_{\max} = \frac{4}{3R_H} = 121.6\text{ nm}" /> (1216 Å)</div>
              <div>&bull; Series limit (<InlineMath math="n_i \to \infty \to 1" />): <InlineMath math="\lambda_{\min} = \frac{1}{R_H} = 91.2\text{ nm}" /> (912 Å)</div>
            </div>
          </div>

          {/* Balmer */}
          <div className="bg-slate-900 border border-sky-900/40 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-sky-400 text-base">2. Balmer Series (<InlineMath math="n_f = 2" />)</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20 font-mono">
                Visible &amp; Near-UV
              </span>
            </div>
            <p className="text-xs text-slate-300 mb-2">
              Transitions to the first excited state: <InlineMath math="n_i = 3, 4, 5, \dots" />
            </p>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{2^2} - \frac{1}{n_i^2} \right) = R_H \left( \frac{1}{4} - \frac{1}{n_i^2} \right)" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400 mt-2">
              <div>&bull; <InlineMath math="H_\alpha" /> (<InlineMath math="n_i = 3 \to 2" />, Red): <InlineMath math="\lambda = \frac{36}{5R_H} = 656.3\text{ nm}" /></div>
              <div>&bull; <InlineMath math="H_\beta" /> (<InlineMath math="n_i = 4 \to 2" />, Cyan): <InlineMath math="\lambda = \frac{16}{3R_H} = 486.1\text{ nm}" /></div>
              <div>&bull; <InlineMath math="H_\gamma" /> (<InlineMath math="n_i = 5 \to 2" />, Blue): <InlineMath math="\lambda = \frac{100}{21R_H} = 434.0\text{ nm}" /></div>
              <div>&bull; Series limit (<InlineMath math="n_i \to \infty \to 2" />): <InlineMath math="\lambda_{\min} = \frac{4}{R_H} = 364.6\text{ nm}" /></div>
            </div>
          </div>

          {/* Paschen */}
          <div className="bg-slate-900 border border-rose-900/40 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-rose-400 text-base">3. Paschen Series (<InlineMath math="n_f = 3" />)</h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                Infrared (Near-IR)
              </span>
            </div>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{3^2} - \frac{1}{n_i^2} \right) = R_H \left( \frac{1}{9} - \frac{1}{n_i^2} \right) \quad (n_i = 4, 5, 6, \dots)" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400 mt-2">
              <div>&bull; First line (<InlineMath math="n_i = 4 \to 3" />): <InlineMath math="\lambda_{\max} = \frac{144}{7R_H} = 1875\text{ nm}" /></div>
              <div>&bull; Series limit (<InlineMath math="n_i \to \infty \to 3" />): <InlineMath math="\lambda_{\min} = \frac{9}{R_H} = 820.4\text{ nm}" /></div>
            </div>
          </div>

          {/* Brackett & Pfund */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900 border border-amber-900/40 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-amber-400 text-sm">4. Brackett Series (<InlineMath math="n_f = 4" />)</h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono">
                  Mid-IR
                </span>
              </div>
              <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{16} - \frac{1}{n_i^2} \right)" />
              <div className="text-[11px] font-mono text-slate-400 space-y-1 mt-1">
                <div>&bull; <InlineMath math="\lambda_{\max} = \frac{400}{9R_H} = 4051\text{ nm}" /></div>
                <div>&bull; <InlineMath math="\lambda_{\min} = \frac{16}{R_H} = 1458\text{ nm}" /></div>
              </div>
            </div>

            <div className="bg-slate-900 border border-fuchsia-900/40 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-fuchsia-400 text-sm">5. Pfund Series (<InlineMath math="n_f = 5" />)</h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20 font-mono">
                  Far-IR
                </span>
              </div>
              <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{25} - \frac{1}{n_i^2} \right)" />
              <div className="text-[11px] font-mono text-slate-400 space-y-1 mt-1">
                <div>&bull; <InlineMath math="\lambda_{\max} = \frac{900}{11R_H} = 7458\text{ nm}" /></div>
                <div>&bull; <InlineMath math="\lambda_{\min} = \frac{25}{R_H} = 2279\text{ nm}" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Series Limit Formula */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          05. The Universal Series Limit Formula
        </h2>
        <p>
          The <strong>series limit</strong> corresponds to the transition from the continuum boundary (<InlineMath math="n_i \to \infty" />, representing a free electron at rest) down to the series ground state <InlineMath math="n_f" />.
        </p>
        <p>
          Because <InlineMath math="1/n_i^2 \to 0" />, the series limit represents the <strong>maximum photon energy</strong> (<InlineMath math="\Delta E_{\max}" />) and therefore the <strong>shortest wavelength</strong> (<InlineMath math="\lambda_{\min}" />) of the entire series:
        </p>
        <BlockMath math="\frac{1}{\lambda_{\min}} = R_H Z^2 \left( \frac{1}{n_f^2} - 0 \right) = \frac{R_H Z^2}{n_f^2} \implies \lambda_{\min} = \frac{n_f^2}{R_H Z^2}" />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300">
          <strong className="text-emerald-400 block mb-1">Ratio of Maximum to Minimum Wavelength in a Series:</strong>
          The longest wavelength <InlineMath math="\lambda_{\max}" /> corresponds to the adjacent jump <InlineMath math="n_i = n_f + 1" />:
          <BlockMath math="\frac{1}{\lambda_{\max}} = R_H Z^2 \left( \frac{1}{n_f^2} - \frac{1}{(n_f+1)^2} \right) = R_H Z^2 \frac{2n_f + 1}{n_f^2 (n_f+1)^2}" />
          Taking the ratio gives:
          <BlockMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{(n_f + 1)^2}{2n_f + 1}" />
          For Lyman (<InlineMath math="n_f=1" />): <InlineMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{2^2}{3} = \frac{4}{3} = 1.333" />.
          For Balmer (<InlineMath math="n_f=2" />): <InlineMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{3^2}{5} = \frac{9}{5} = 1.800" />.
        </div>
      </section>

      {/* Section 06: Combinatorics of Quantum Cascades */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          06. Combinatorics of Cascade Transitions (<InlineMath math="N_{\max}" />)
        </h2>
        <p>
          When a macroscopic sample of hydrogen atoms is excited to principal quantum state <InlineMath math="n" />, electrons de-excite back to the ground state (<InlineMath math="n=1" />) either in a single direct jump or through various stepwise cascades (e.g. <InlineMath math="4 \to 3 \to 1" /> or <InlineMath math="4 \to 2 \to 1" />).
        </p>
        <p>
          Since a distinct spectral line is produced by every unique pair of energy levels between which a transition occurs, the maximum number of distinct spectral lines is simply the combination of choosing any 2 levels out of <InlineMath math="n" />:
        </p>
        <BlockMath math="N_{\max} = \binom{n}{2} = \frac{n(n-1)}{2} = \sum_{k=1}^{n-1} k" />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs space-y-2 text-slate-300">
          <div className="font-bold text-amber-300">Generalization for Excitation Between Any Two Arbitrary Levels:</div>
          <p>
            If an electron cascades from level <InlineMath math="n_2" /> to level <InlineMath math="n_1" /> (where <InlineMath math="n_2 > n_1" />):
          </p>
          <BlockMath math="N = \frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2} = \binom{n_2 - n_1 + 1}{2}" />
          <p className="text-slate-400">
            For example, from <InlineMath math="n_2 = 5" /> to <InlineMath math="n_1 = 2" /> (terminating on Balmer level): <InlineMath math="N = \frac{(5-2)(5-2+1)}{2} = \frac{3 \times 4}{2} = 6" /> lines.
          </p>
        </div>
      </section>

      {/* Section 07: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          07. Interactive Virtual Laboratory: Hydrogen Spectral Line Analyzer
        </h2>
        <p>
          Select any of the 5 canonical series below. Adjust initial state <InlineMath math="n_i" /> or click &ldquo;Select Series Limit&rdquo; to observe live wavelength calculations, energy differences, and energy diagram trajectories.
        </p>

        {/* Embedded Simulation 26.04 */}
        <HydrogenLinesLab />
      </section>

      {/* Section 08: Master Solved Instructional Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          08. Master Solved Instructional Examples
        </h2>
        <p className="text-sm text-slate-400">
          Work through these 5 rigorously detailed examples covering Balmer-alpha wavelength derivation, Lyman-alpha photon frequency, intermediate transition identification, series limits, and cascade combinatorics.
        </p>

        {/* Example 4.1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 4.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Balmer-Alpha (H-alpha) Wavelength</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Derive from the Rydberg formula the exact wavelength in nanometers of the first member of the Balmer series (<InlineMath math="H_\alpha" />) in atomic hydrogen. Take <InlineMath math="R_H = 1.097 \times 10^7\text{ m}^{-1}" />.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Balmer series final state: <InlineMath math="n_f = 2" /></div>
            <div>&bull; First member (<InlineMath math="H_\alpha" />): <InlineMath math="n_i = n_f + 1 = 3" /></div>
            <div>&bull; Rydberg constant: <InlineMath math="R_H = 1.097 \times 10^7\text{ m}^{-1}" /></div>
            <div>&bull; <InlineMath math="Z = 1" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) = R_H \left( \frac{1}{2^2} - \frac{1}{3^2} \right)" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{4} - \frac{1}{9} \right) = R_H \left( \frac{9 - 4}{36} \right) = \frac{5}{36} R_H" />
              <BlockMath math="\lambda = \frac{36}{5 R_H} = \frac{7.2}{R_H}" />
              <BlockMath math="\lambda = \frac{7.2}{1.097 \times 10^7\text{ m}^{-1}} = 6.563 \times 10^{-7}\text{ m} = 656.3\text{ nm} = 6563\text{ \AA}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[\lambda] = [1 / R_H] = 1 / [\text{m}^{-1}] = \text{m}" /> (correct length units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; <InlineMath math="H_\alpha" /> Wavelength: <InlineMath math="\lambda = 656.3\text{ nm} = 6563\text{ \AA}" />
              <br />
              &bull; Color: <strong>Deep Crimson Red</strong> (Prominent visible emission line)
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice how writing <InlineMath math="\lambda = \frac{36}{5} \times \left(\frac{1}{R_H}\right)" /> and plugging in <InlineMath math="\frac{1}{R_H} \approx 91.2\text{ nm}" /> gives <InlineMath math="7.2 \times 91.2 = 656.6\text{ nm}" /> within two seconds without long division!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This 656.3 nm red line has the smallest energy difference (<InlineMath math="\Delta E = 1.89\text{ eV}" />) and therefore the longest wavelength of all visible hydrogen transitions.
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 4.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Lyman-Alpha Frequency and Energy</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Calculate the frequency <InlineMath math="f" /> and photon energy in eV of the Lyman-alpha (<InlineMath math="Ly_\alpha" />) spectral line of atomic hydrogen.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Lyman series: <InlineMath math="n_f = 1" /></div>
            <div>&bull; First line (<InlineMath math="Ly_\alpha" />): <InlineMath math="n_i = 2" /></div>
            <div>&bull; Speed of light: <InlineMath math="c = 3.00 \times 10^8\text{ m/s}" /></div>
            <div>&bull; <InlineMath math="R_H = 1.097 \times 10^7\text{ m}^{-1}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{1^2} - \frac{1}{2^2} \right) = \frac{3}{4} R_H \implies f = c \cdot \frac{1}{\lambda} = \frac{3}{4} c R_H" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <BlockMath math="f = \frac{3}{4} \times (3.00 \times 10^8\text{ m/s}) \times (1.097 \times 10^7\text{ m}^{-1}) = 2.468 \times 10^{15}\text{ Hz}" />
              <BlockMath math="\Delta E = hf = \frac{(6.626 \times 10^{-34}\text{ J}\cdot\text{s})(2.468 \times 10^{15}\text{ s}^{-1})}{1.602 \times 10^{-19}\text{ J/eV}} = 10.20\text{ eV}" />
              <BlockMath math="\lambda = \frac{c}{f} = \frac{3.00 \times 10^8}{2.468 \times 10^{15}} = 1.2155 \times 10^{-7}\text{ m} = 121.6\text{ nm} = 1216\text{ \AA}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[f] = [\text{m/s}] \times [\text{m}^{-1}] = \text{s}^{-1} = \text{Hz}" /> (correct).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Frequency: <InlineMath math="f = 2.47 \times 10^{15}\text{ Hz}" />
              <br />
              &bull; Photon Energy: <InlineMath math="\Delta E = 10.20\text{ eV}" />
              <br />
              &bull; Wavelength: <InlineMath math="\lambda = 121.6\text{ nm}" /> (Ultraviolet)
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> In Hydrogen, the energy difference between <InlineMath math="n=1" /> and <InlineMath math="n=2" /> is <InlineMath math="13.6 - 3.4 = 10.2\text{ eV}" />. This single transition represents 75% of the total ionization energy of the ground state!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This is the famous Lyman-alpha forest line observed in quasar spectra to map the large-scale distribution of neutral hydrogen in the early universe.
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 4.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Transition Level Identification</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Find the wavelength of the photon emitted when an electron in a hydrogen atom transitions from <InlineMath math="n = 4" /> to <InlineMath math="n = 2" /> (<InlineMath math="H_\beta" /> line).
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; <InlineMath math="n_i = 4" />, <InlineMath math="n_f = 2" /></div>
            <div>&bull; <InlineMath math="R_H = 1.097 \times 10^7\text{ m}^{-1}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\frac{1}{\lambda} = R_H \left( \frac{1}{2^2} - \frac{1}{4^2} \right) = R_H \left( \frac{1}{4} - \frac{1}{16} \right) = \frac{3}{16} R_H" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="\lambda = \frac{16}{3 R_H} = \frac{16}{3 \times 1.097 \times 10^7\text{ m}^{-1}} = 4.861 \times 10^{-7}\text{ m} = 486.1\text{ nm} = 4861\text{ \AA}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[\lambda] = \text{m}" /> (correct length units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; <InlineMath math="H_\beta" /> Wavelength: <InlineMath math="\lambda = 486.1\text{ nm} = 4861\text{ \AA}" />
              <br />
              &bull; Observed Color: <strong>Cyan / Blue-Green</strong>
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice that as <InlineMath math="n_i" /> increases in the Balmer series (<InlineMath math="3 \to 4 \to 5 \to \dots" />), the spectral lines crowd closer and closer together because the energy gap between adjacent levels diminishes quadratically (<InlineMath math="\Delta E \propto 1/n^2" />).
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This <InlineMath math="H_\beta" /> cyan line is the second brightest visible emission line in the hydrogen spectrum.
          </div>
        </div>

        {/* Example 4.4 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 4.4
            </span>
            <span className="text-xs text-slate-400 font-mono">Balmer Series Limit</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Calculate the shortest wavelength (series limit) of the Balmer series of atomic hydrogen.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Balmer series final state: <InlineMath math="n_f = 2" /></div>
            <div>&bull; Shortest wavelength <InlineMath math="\implies n_i \to \infty" /> (Series Limit)</div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\frac{1}{\lambda_{\min}} = R_H \left( \frac{1}{2^2} - \frac{1}{\infty^2} \right) = \frac{R_H}{4} \implies \lambda_{\min} = \frac{4}{R_H}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="\lambda_{\min} = \frac{4}{1.097 \times 10^7\text{ m}^{-1}} = 3.646 \times 10^{-7}\text{ m} = 364.6\text{ nm} = 3646\text{ \AA}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[\lambda_{\min}] = \text{m}" /> (correct length units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Balmer Series Limit: <InlineMath math="\lambda_{\min} = 364.6\text{ nm} = 3646\text{ \AA}" />
              <br />
              &bull; Spectral Domain: <strong>Near-Ultraviolet (UV)</strong>
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice that <InlineMath math="364.6\text{ nm}" /> is slightly below the human eye visibility limit (<InlineMath math="\sim 380\text{ nm}" />). Thus, although the Balmer series is famous as the &ldquo;visible series&rdquo;, its high-order lines and series limit actually spill over into the near-ultraviolet!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This 364.6 nm edge is known in astrophysics as the &ldquo;Balmer Break&rdquo; or &ldquo;Balmer Discontinuity&rdquo;, a key observational diagnostic used to date starburst galaxies.
          </div>
        </div>

        {/* Example 4.5 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 4.5
            </span>
            <span className="text-xs text-slate-400 font-mono">Maximum Distinct Cascade Lines</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              A sample of atomic hydrogen gas is excited to the fourth excited state (<InlineMath math="n = 5" />).
              <br />
              (a) What is the maximum number of distinct spectral lines emitted as the electrons cascade back to the ground state?
              <br />
              (b) How many of these emitted lines belong to the Lyman series, Balmer series, Paschen series, and Brackett series?
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Fourth excited state: <InlineMath math="n = 4 + 1 = 5" /></div>
            <div>&bull; Ground state: <InlineMath math="n = 1" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="N_{\max} = \binom{n}{2} = \frac{n(n-1)}{2}" />
            <p className="text-sm text-slate-300">
              The number of lines belonging to a series with final level <InlineMath math="n_f" /> is given by <InlineMath math="n - n_f" /> (since initial levels are <InlineMath math="n_i = n_f + 1, \dots, n" />).
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <div>
                <strong>Total Number of Lines:</strong>
                <BlockMath math="N_{\max} = \frac{5 \times (5 - 1)}{2} = \frac{5 \times 4}{2} = 10\text{ spectral lines}" />
              </div>
              <div>
                <strong>Breakdown by Spectral Series:</strong>
                <ul className="list-disc list-inside space-y-1 text-xs font-mono text-slate-400 ml-2">
                  <li>&bull; Lyman series (<InlineMath math="n_f = 1" />): <InlineMath math="5 - 1 = 4" /> lines (<InlineMath math="5\to 1, 4\to 1, 3\to 1, 2\to 1" />) [UV]</li>
                  <li>&bull; Balmer series (<InlineMath math="n_f = 2" />): <InlineMath math="5 - 2 = 3" /> lines (<InlineMath math="5\to 2, 4\to 2, 3\to 2" />) [Visible]</li>
                  <li>&bull; Paschen series (<InlineMath math="n_f = 3" />): <InlineMath math="5 - 3 = 2" /> lines (<InlineMath math="5\to 3, 4\to 3" />) [IR]</li>
                  <li>&bull; Brackett series (<InlineMath math="n_f = 4" />): <InlineMath math="5 - 4 = 1" /> line (<InlineMath math="5\to 4" />) [Far-IR]</li>
                </ul>
              </div>
              <BlockMath math="\text{Total} = 4 + 3 + 2 + 1 = 10\text{ lines}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="N" /> is an integer counting discrete spectral transitions.
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Total distinct lines: <strong>10 lines</strong>
              <br />
              &bull; Lyman lines (UV): <strong>4 lines</strong>
              <br />
              &bull; Balmer lines (Visible): <strong>3 lines</strong>
              <br />
              &bull; Paschen lines (IR): <strong>2 lines</strong>
              <br />
              &bull; Brackett lines (Far-IR): <strong>1 line</strong>
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> If the question asks: <em>&ldquo;How many spectral lines are emitted by a SINGLE isolated hydrogen atom excited to <InlineMath math="n = 5" />?&rdquo;</em>, the answer is NOT 10! A single atom can follow only one cascade path (e.g. <InlineMath math="5 \to 3 \to 1" /> = 2 lines, or <InlineMath math="5 \to 4 \to 3 \to 2 \to 1" /> = 4 lines maximum). The formula <InlineMath math="\frac{n(n-1)}{2}" /> applies to a <em>gas sample containing a large statistical ensemble of atoms</em>!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This statistical branching explains why a gas discharge glows simultaneously with multiple colors representing every allowed pathway through the quantum energy ladder.
          </div>
        </div>
      </section>

      {/* Section 09: Common Misconceptions & Pitfalls */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          09. Common Misconceptions &amp; IISER IAT Trap Alerts
        </h2>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 1: Longest vs Shortest Wavelength Transition
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Thinking that the transition from infinity (<InlineMath math="n_i = \infty" />) produces the longest wavelength because <InlineMath math="\infty" /> is the largest number.
              <br />
              <strong>Correction:</strong> Energy and wavelength are inversely proportional (<InlineMath math="\Delta E = hc/\lambda" />). Maximum energy (<InlineMath math="n_i = \infty" />) gives the <em>shortest wavelength</em> (<InlineMath math="\lambda_{\min}" />, series limit). Minimum energy (<InlineMath math="n_i = n_f + 1" />) gives the <em>longest wavelength</em> (<InlineMath math="\lambda_{\max}" />).
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 2: Forgetting <InlineMath math="Z^2" /> for Hydrogenic Ions in the Rydberg Formula
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Using <InlineMath math="\frac{1}{\lambda} = R_H \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)" /> for <InlineMath math="\text{He}^+" />.
              <br />
              <strong>Correction:</strong> The full formula is <InlineMath math="\frac{1}{\lambda} = R_H Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)" />. For <InlineMath math="\text{He}^+" />, <InlineMath math="Z^2 = 4" />, so all wavelengths are 4 times shorter!
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 3: Number of Lines for a Single Atom vs a Gas Sample
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Stating that a single atom emits <InlineMath math="\frac{n(n-1)}{2}" /> photons.
              <br />
              <strong>Correction:</strong> A single atom takes one specific decay chain, emitting at most <InlineMath math="n - 1" /> photons. The formula <InlineMath math="\frac{n(n-1)}{2}" /> is the ensemble maximum over many atoms.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Summary & Key Formulas */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
          Module 04 Summary &amp; Key Formula Matrix
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="space-y-2">
            <div>&bull; <strong>Rydberg Formula:</strong> <InlineMath math="\frac{1}{\lambda} = R_H Z^2 \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right)" />.</div>
            <div>&bull; <strong>Rydberg Constant:</strong> <InlineMath math="R_H \approx 1.097 \times 10^7\text{ m}^{-1}" />, <InlineMath math="\frac{1}{R_H} \approx 91.2\text{ nm} = 912\text{ \AA}" />.</div>
            <div>&bull; <strong>Series Limits:</strong> <InlineMath math="\lambda_{\min} = \frac{n_f^2}{R_H Z^2}" /> (Maximum energy).</div>
          </div>
          <div className="space-y-2">
            <div>&bull; <strong>Lyman:</strong> <InlineMath math="n_f = 1" /> (UV), <InlineMath math="\lambda \in [91.2, 121.6]\text{ nm}" />.</div>
            <div>&bull; <strong>Balmer:</strong> <InlineMath math="n_f = 2" /> (Visible), <InlineMath math="\lambda \in [364.6, 656.3]\text{ nm}" />.</div>
            <div>&bull; <strong>Paschen:</strong> <InlineMath math="n_f = 3" /> (IR), <strong>Brackett:</strong> <InlineMath math="n_f = 4" /> (IR), <strong>Pfund:</strong> <InlineMath math="n_f = 5" /> (Far-IR).</div>
            <div>&bull; <strong>Max Cascade Lines:</strong> <InlineMath math="N_{\max} = \frac{n(n-1)}{2}" />.</div>
          </div>
        </div>
      </section>

      {/* Module Navigation Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            &larr; Prev: Bohr Model
          </button>
        ) : <div />}
        {onNext ? (
          <button
            onClick={onNext}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all"
          >
            Next: de Broglie&apos;s Quantisation &rarr;
          </button>
        ) : <div />}
      </div>
    </div>
  );
};
