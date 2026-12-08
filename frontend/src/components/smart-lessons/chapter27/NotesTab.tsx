import React from 'react';
import { InlineMath, BlockMath } from './MathView';
import { Sparkles, Atom, Scale, Layers, ShieldAlert, Activity, Flame } from 'lucide-react';

export const NotesTab: React.FC = () => {
  return (
    <div data-smartprep-rev="true" data-rev-flat-cards="true" className="space-y-6 sm:space-y-8 max-w-4xl mx-auto pb-12 min-w-0">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-950/30 via-slate-900 to-indigo-950/30 border border-sky-500/20 shadow-xl">
        <div className="flex items-center gap-2 text-sky-400 font-mono text-xs uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4" />
          <span>High-Yield Revision Notes &bull; 6 Modules</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Nuclei Revision Vault &bull; High-Yield Fact Sheet
        </h2>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          Condensed exam-oriented revision notes covering nuclear composition, atomic mass unit definitions (<InlineMath math="1\text{ u} = 931.5\text{ MeV}" />), universal nuclear density (<InlineMath math="\sim 2.3 \times 10^{17}\text{ kg/m}^3" />), mass defect, binding energy per nucleon (<InlineMath math="B/A" />) curve analysis, nuclear force properties, the <InlineMath math="N-Z" /> Segrè chart, radioactive decay laws, half-life kinematics, and reactor fission vs. fusion energetics.
        </p>
      </div>

      {/* 6 High-Yield Concept Cards */}
      <div className="space-y-6">
        {/* Module 1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Atom className="w-3.5 h-3.5" />
              <span>Module 01 &bull; Composition &amp; Atomic Mass Units</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">1 u = 931.494 MeV</span>
          </div>
          <h3 className="text-xl font-bold text-white">Constituents, Notation &amp; Taxonomy</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Nuclidic Notation:</strong> Represented as <InlineMath math="{}^A_Z X" />, where <InlineMath math="Z" /> is proton count (nuclear charge <InlineMath math="+Ze" />), <InlineMath math="N" /> is neutron count, and <InlineMath math="A = Z + N" /> is mass number (total nucleons).
            </p>
            <p>
              &bull; <strong>Chadwick&apos;s Neutron Discovery (1932):</strong> Produced via alpha bombardment of Beryllium: <InlineMath math="{}^4_2\alpha + {}^9_4\text{Be} \to {}^{12}_6\text{C} + {}^1_0\text{n}" />. Neutral particle with <InlineMath math="m_n = 1.008665\text{ u}" />. Free neutron is unstable (<InlineMath math="\tau \approx 880\text{ s}" />), decaying via <InlineMath math="n \to p + e^- + \bar{\nu}_e" />.
            </p>
            <p>
              &bull; <strong>Nuclidic Classifications:</strong>
              <br />- <em>Isotopes:</em> Same <InlineMath math="Z" />, different <InlineMath math="N" /> and <InlineMath math="A" /> (e.g. <InlineMath math="{}^{35}\text{Cl}, {}^{37}\text{Cl}" />).
              <br />- <em>Isobars:</em> Same <InlineMath math="A" />, different <InlineMath math="Z" /> and <InlineMath math="N" /> (e.g. <InlineMath math="{}^{14}_6\text{C}, {}^{14}_7\text{N}" />).
              <br />- <em>Isotones:</em> Same <InlineMath math="N = A - Z" /> (e.g. <InlineMath math="{}^{14}_6\text{C}, {}^{16}_8\text{O}" />, both <InlineMath math="N = 8" />).
              <br />- <em>Mirror Nuclei:</em> <InlineMath math="Z_1 = N_2" /> and <InlineMath math="N_1 = Z_2" /> (e.g. <InlineMath math="{}^3_1\text{H}, {}^3_2\text{He}" />).
            </p>
            <p>
              &bull; <strong>Unified Atomic Mass Unit (u):</strong> Exactly <InlineMath math="1/12" /> the mass of neutral <InlineMath math="{}^{12}_6\text{C}" /> atom: <InlineMath math="1\text{ u} = 1.660539 \times 10^{-27}\text{ kg} = 931.494\text{ MeV}" />.
            </p>
          </div>
        </div>

        {/* Module 2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" />
              <span>Module 02 &bull; Size of Nucleus &amp; Universal Density</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">ρ ≈ 2.3 × 10¹⁷ kg/m³</span>
          </div>
          <h3 className="text-xl font-bold text-white">Nuclear Radius Scaling &amp; Constant Density</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Empirical Radius Law:</strong> <InlineMath math="R = R_0 A^{1/3}" />, where <InlineMath math="R_0 \approx 1.2\text{ fm} = 1.2 \times 10^{-15}\text{ m}" />.
            </p>
            <p>
              &bull; <strong>Volume Proportionality:</strong> <InlineMath math="V = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi R_0^3 A \implies V \propto A" />. Each nucleon occupies constant volume <InlineMath math="v_0 \approx 7.24 \times 10^{-45}\text{ m}^3" /> (incompressible packing).
            </p>
            <p>
              &bull; <strong>Nuclear Density (<InlineMath math="\rho" />):</strong> Mass <InlineMath math="M = A \cdot m_N" /> and volume <InlineMath math="V \propto A" />:
            </p>
            <BlockMath math="\rho = \frac{A \cdot m_N}{\frac{4}{3}\pi R_0^3 A} = \frac{3 m_N}{4\pi R_0^3} \approx 2.3 \times 10^{17}\text{ kg/m}^3" />
            <p>
              &bull; <strong>Key Principle:</strong> Nuclear density is strictly independent of mass number <InlineMath math="A" />. All nuclei in the universe share this same density (<InlineMath math="\sim 2.3 \times 10^{14}\times" /> denser than water).
            </p>
          </div>
        </div>

        {/* Module 3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Module 03 &bull; Mass Defect &amp; Binding Energy</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">E_b = Δm × 931.5 MeV</span>
          </div>
          <h3 className="text-xl font-bold text-white">Mass Defect, B/A Curve &amp; Peak Stability</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Mass Defect (<InlineMath math="\Delta m" />):</strong> Difference between free constituent masses and bound mass:
            </p>
            <BlockMath math="\Delta m = \left[Z \cdot m\left({}^1_1\text{H}\right) + (A - Z) \cdot m_n\right] - M_{\text{atom}}\left({}^A_Z X\right)" />
            <p>
              &bull; <strong>Total Binding Energy:</strong> <InlineMath math="E_b = \Delta m \cdot c^2 = \Delta m(\text{in u}) \times 931.5\text{ MeV}" />.
            </p>
            <p>
              &bull; <strong>Binding Energy per Nucleon (<InlineMath math="B/A" />):</strong> The true gauge of nuclear stability (<InlineMath math="E_{bn} = E_b / A" />).
            </p>
            <p>
              &bull; <strong>B/A Curve Anatomy:</strong>
              <br />- Low <InlineMath math="A < 30" />: Steep rise with prominent local spikes at <InlineMath math="{}^4_2\text{He}" /> (7.07 MeV), <InlineMath math="{}^{12}\text{C}" /> (7.68 MeV), <InlineMath math="{}^{16}\text{O}" /> (7.98 MeV).
              <br />- Plateau: Broad central plateau at <InlineMath math="\sim 8.5\text{ MeV/nucleon}" /> (<InlineMath math="30 < A < 170" />).
              <br />- Peak: Cosmic maximum at <InlineMath math="{}^{56}_{26}\text{Fe}" /> (<InlineMath math="8.79\text{ MeV}" />) and <InlineMath math="{}^{62}_{28}\text{Ni}" /> (<InlineMath math="8.795\text{ MeV}" />).
              <br />- Heavy <InlineMath math="A > 170" />: Decreases to <InlineMath math="\approx 7.6\text{ MeV}" /> for <InlineMath math="{}^{238}\text{U}" /> due to Coulomb repulsion.
            </p>
          </div>
        </div>

        {/* Module 4 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Module 04 &bull; Nuclear Force &amp; Stability</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">F_pp = F_pn = F_nn</span>
          </div>
          <h3 className="text-xl font-bold text-white">Strong Force Properties &amp; The Segrè Valley</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Key Properties:</strong> Short-range (<InlineMath math="\sim 1–2\text{ fm}" />), charge-independent (<InlineMath math="F_{pp} = F_{pn} = F_{nn}" />), non-central/tensor (spin-dependent), saturated (nearest-neighbor only), with a <em>repulsive hard core</em> at <InlineMath math="r < 0.5–0.7\text{ fm}" /> preventing collapse.
            </p>
            <p>
              &bull; <strong>The Valley of Stability:</strong>
              <br />- Light nuclei (<InlineMath math="Z \le 20" />): <InlineMath math="N/Z \approx 1" />.
              <br />- Heavy nuclei (<InlineMath math="Z > 20" />): <InlineMath math="N/Z" /> increases up to <InlineMath math="\sim 1.54" /> at Lead (<InlineMath math="{}^{208}_{82}\text{Pb}" />) to counteract <InlineMath math="\sim Z^2" /> Coulomb repulsion.
            </p>
            <p>
              &bull; <strong>Magic Numbers:</strong> 2, 8, 20, 28, 50, 82, 126. Doubly magic nuclei (<InlineMath math="{}^4_2\text{He}, {}^{16}_8\text{O}, {}^{40}_{20}\text{Ca}, {}^{208}_{82}\text{Pb}" />) possess exceptional binding and stability.
            </p>
          </div>
        </div>

        {/* Module 5 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Module 05 &bull; Radioactivity &amp; Nuclear Decay</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">N(t) = N₀ e^(-λt)</span>
          </div>
          <h3 className="text-xl font-bold text-white">Decay Modes, Exponential Law &amp; Half-Life</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Alpha (<InlineMath math="\alpha" />) Decay:</strong> <InlineMath math="{}^A_Z X \to {}^{A-4}_{Z-2} Y + {}^4_2\text{He}" />. Discrete line spectrum. <InlineMath math="K_\alpha \approx \frac{A-4}{A} Q_\alpha" />.
            </p>
            <p>
              &bull; <strong>Beta (<InlineMath math="\beta" />) Decay:</strong> Weak interaction. Continuous spectrum.
              <br />- <InlineMath math="\beta^-" />: <InlineMath math="n \to p + e^- + \bar{\nu}_e" /> (antineutrino).
              <br />- <InlineMath math="\beta^+" />: <InlineMath math="p \to n + e^+ + \nu_e" /> (neutrino, threshold <InlineMath math="M_P - M_D \ge 2m_e" />).
              <br />- Electron Capture (EC): <InlineMath math="p + e^- \to n + \nu_e" />.
            </p>
            <p>
              &bull; <strong>Gamma (<InlineMath math="\gamma" />) Decay:</strong> De-excitation of nuclear isomers. No change in <InlineMath math="Z" /> or <InlineMath math="A" />.
            </p>
            <p>
              &bull; <strong>Decay Law:</strong> <InlineMath math="N(t) = N_0 e^{-\lambda t} = N_0 (1/2)^n" />, where <InlineMath math="n = t / T_{1/2}" />.
            </p>
            <p>
              &bull; <strong>Activity:</strong> <InlineMath math="\mathcal{A} = \lambda N = \mathcal{A}_0 e^{-\lambda t}" />. 1 Bq = 1 dps; 1 Ci = <InlineMath math="3.7 \times 10^{10}\text{ Bq}" />.
            </p>
            <p>
              &bull; <strong>Relationships:</strong> <InlineMath math="T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0.693}{\lambda}" />, Mean Life <InlineMath math="\tau = \frac{1}{\lambda} \approx 1.443 \, T_{1/2}" />.
            </p>
          </div>
        </div>

        {/* Module 6 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4 hover:border-sky-500/30 transition shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              <span>Module 06 &bull; Nuclear Energy: Fission &amp; Fusion</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">1 kg U ≈ 20,000 t Coal</span>
          </div>
          <h3 className="text-xl font-bold text-white">Reactors, Chain Reactions &amp; Thermonuclear Fusion</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p>
              &bull; <strong>Nuclear Fission:</strong> <InlineMath math="{}^{235}\text{U} + n_{\text{th}} \to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n + 200\text{ MeV}" />. Fragment kinetic energy carries <InlineMath math="\sim 167\text{ MeV}" />.
            </p>
            <p>
              &bull; <strong>Chain Reaction Factor (k):</strong> Ratio of fissions in successive generations. <InlineMath math="k < 1" /> subcritical, <InlineMath math="k = 1" /> critical (steady reactor operation), <InlineMath math="k > 1" /> supercritical.
            </p>
            <p>
              &bull; <strong>Reactor Core Components:</strong>
              <br />- <em>Fuel:</em> Enriched <InlineMath math="{}^{235}\text{U}" /> (<InlineMath math="3–5\%" />).
              <br />- <em>Moderator:</em> Light water, Heavy water (<InlineMath math="\text{D}_2\text{O}" />), or graphite to slow fast neutrons (<InlineMath math="2\text{ MeV} \to 0.025\text{ eV}" />).
              <br />- <em>Control Rods:</em> Cadmium or Boron with high neutron capture cross-sections.
              <br />- <em>Delayed Neutrons:</em> <InlineMath math="\sim 0.65\%" /> emitted seconds after fission, allowing safe mechanical control.
            </p>
            <p>
              &bull; <strong>Thermonuclear Fusion:</strong> <InlineMath math="{}^2\text{H} + {}^3\text{H} \to {}^4\text{He} + n + 17.6\text{ MeV}" />. Solar p-p chain yields <InlineMath math="26.7\text{ MeV}" /> per 4 protons. Yields <InlineMath math="\sim 3.52\text{ MeV/amu}" /> (over <InlineMath math="4\times" /> more energy per kg than fission!).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NotesTab;
