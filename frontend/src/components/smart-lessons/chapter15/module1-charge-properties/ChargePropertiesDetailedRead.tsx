import { InlineMath, BlockMath } from '../MathView';
import { ChargeTransferLab } from './ChargeTransferLab';
import { BookOpen, Compass, Zap, ShieldCheck } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function ChargePropertiesDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 01</span>
          <span>•</span>
          <span>Class 12 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Electric Charge and Its Basic Properties
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          The physical origin of charge, fundamental differences between charge and mass, charge quantization, conservation laws, scalar additivity, and macroscopic charging mechanisms.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Physical Origin of Electric Charge
        </h2>
        <p>
          Electric charge is an <strong>intrinsic scalar property</strong> of fundamental subatomic particles that gives rise to all electrostatic and electromagnetic interactions.
        </p>
        <p>
          Unlike mass, which produces purely attractive gravitational forces, electric charge exists in two distinct algebraic varieties, conventionally designated as <strong>positive (+)</strong> and <strong>negative (-)</strong> following Benjamin Franklin (1750):
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>Like charges repel</strong> each other with repulsive electrostatic forces (<InlineMath math="+q" /> and <InlineMath math="+q" />, or <InlineMath math="-q" /> and <InlineMath math="-q" />).
          </li>
          <li>
            <strong>Opposite charges attract</strong> each other with attractive electrostatic forces (<InlineMath math="+q" /> and <InlineMath math="-q" />).
          </li>
        </ul>
        <p>
          At the atomic level, matter is composed of negatively charged electrons surrounding massive, positively charged atomic nuclei made of protons and neutral neutrons:
        </p>
        <BlockMath math="q_{\text{proton}} = +e, \quad q_{\text{electron}} = -e, \quad q_{\text{neutron}} = 0" />
        <p>
          An ordinary macroscopic object is electrically <strong>neutral</strong> not because it lacks charge, but because it contains an extraordinarily balanced, equal number of protons and electrons (<InlineMath math="N_p = N_e" />). A body acquires a net charge only when this microscopic balance is disturbed by transferring electrons.
        </p>

        {/* Charge vs Mass Comparison */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Fundamental Distinctions: Electric Charge vs. Gravitational Mass
          </h4>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-amber-400 font-heading">
                  <th className="p-2">Property</th>
                  <th className="p-2">Electric Charge</th>
                  <th className="p-2">Gravitational Mass</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                <tr>
                  <td className="p-2 font-bold text-white">Algebraic Signs</td>
                  <td className="p-2 text-emerald-300">Two signs (positive and negative)</td>
                  <td className="p-2 text-white/70">Only one sign (strictly positive)</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">Force Nature</td>
                  <td className="p-2 text-emerald-300">Both attractive and repulsive</td>
                  <td className="p-2 text-white/70">Always strictly attractive</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">Relativistic Invariance</td>
                  <td className="p-2 text-emerald-300">Invariant: speed does not alter charge</td>
                  <td className="p-2 text-rose-300">Relativistic: inertial mass increases with velocity</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">Conservation Law</td>
                  <td className="p-2 text-emerald-300">Strictly conserved in all processes</td>
                  <td className="p-2 text-rose-300">Can convert to energy (<InlineMath math="E = mc^2" />)</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-white">Quantization</td>
                  <td className="p-2 text-emerald-300">Quantized in integer multiples of <InlineMath math="e" /></td>
                  <td className="p-2 text-white/70">Not known to be quantized in single unit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Quantization of Electric Charge
        </h2>
        <p>
          Experimental measurements demonstrate that electric charge does not vary continuously. Instead, any freely observable electrostatic charge <InlineMath math="q" /> on any macroscopic or microscopic body is strictly an integer multiple of an elementary quantum of charge:
        </p>
        <BlockMath math="q = n e \quad (n \in \mathbb{Z} = \{0, \pm 1, \pm 2, \dots\})" />
        <p>
          The elementary quantum of charge <InlineMath math="e" /> was experimentally isolated by Robert Millikan (1909) and is defined in the SI system as:
        </p>
        <BlockMath math="e = 1.602176634 \times 10^{-19} \text{ C (exact)}" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
          <h4 className="text-sm font-bold text-cyan-300 font-heading">
            Advanced IISER IAT Insight: Quarks and Fractional Charges
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            In modern quantum chromodynamics (QCD), hadrons (protons and neutrons) are composed of constituent <strong>quarks</strong> carrying fractional charges:
          </p>
          <BlockMath math="q_{\text{up}} = +\frac{2}{3}e, \quad q_{\text{down}} = -\frac{1}{3}e" />
          <p className="text-xs sm:text-sm text-white/80">
            A proton is formed by <InlineMath math="(uud)" />, giving net charge <InlineMath math="(+\frac{2}{3} + \frac{2}{3} - \frac{1}{3})e = +1e" />. A neutron is formed by <InlineMath math="(udd)" />, giving <InlineMath math="(+\frac{2}{3} - \frac{1}{3} - \frac{1}{3})e = 0" />.
          </p>
          <p className="text-xs sm:text-sm text-cyan-200 font-semibold">
            Due to color confinement, isolated fractional quarks cannot be freed at ordinary energy scales. Therefore, all isolated, observable physical charges remain strictly integer multiples of <InlineMath math="e" />.
          </p>
        </div>
      </section>

      {/* Section 03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Conservation of Electric Charge
        </h2>
        <p>
          The <strong>Law of Conservation of Charge</strong> states that the algebraic sum of all electric charges in an electrically isolated system remains strictly constant over time:
        </p>
        <BlockMath math="\sum_{i} q_i = \text{constant}" />
        <p>
          Charge cannot be created or destroyed from nothing; it can only be transferred between different bodies or between constituent particles.
        </p>
        <p>
          Even in high-energy subatomic reactions where matter and antimatter annihilate or materialize, net charge is conserved with absolute precision:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-white/80">
          <li>
            <strong>Pair Production:</strong> A high-energy gamma-ray photon (<InlineMath math="q = 0" />) materializes into an electron-positron pair:
            <BlockMath math="\gamma \longrightarrow e^- + e^+ \quad (q_{\text{initial}} = 0, \quad q_{\text{final}} = -e + e = 0)" />
          </li>
          <li>
            <strong>Beta Decay:</strong> An uncharged neutron decays into a proton, electron, and antineutrino:
            <BlockMath math="n \longrightarrow p^+ + e^- + \bar{\nu}_e \quad (q_{\text{initial}} = 0, \quad q_{\text{final}} = +e - e + 0 = 0)" />
          </li>
        </ul>
      </section>

      {/* Section 04 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Additivity of Electric Charge
        </h2>
        <p>
          Electric charge is a <strong>scalar physical quantity</strong>. If a system contains <InlineMath math="N" /> discrete point charges <InlineMath math="q_1, q_2, \dots, q_N" />, the total charge of the system is the simple algebraic sum:
        </p>
        <BlockMath math="Q_{\text{total}} = \sum_{i=1}^N q_i = q_1 + q_2 + \cdots + q_N" />
        <p className="text-xs sm:text-sm text-white/80">
          Because charge is algebraic, the signs must be retained during summation: a system with charges <InlineMath math="+5\,\mu\text{C}" />, <InlineMath math="-3\,\mu\text{C}" />, and <InlineMath math="-4\,\mu\text{C}" /> has total charge <InlineMath math="Q = (+5 - 3 - 4)\,\mu\text{C} = -2\,\mu\text{C}" />. Note that while charges add algebraically as scalars, the electrostatic <em>forces</em> they exert on other charges add as vectors.
        </p>
      </section>

      {/* Section 05 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mechanisms of Electrostatic Charging
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">1. Charging by Friction</h4>
            <p className="text-xs text-white/80">
              When two dissimilar insulators are vigorously rubbed together, work done against friction breaks weak surface molecular bonds, causing electrons to jump from the material with lower work function to that with higher work function.
            </p>
            <p className="text-[11px] text-white/50">
              Example: Rubbing a glass rod with silk leaves the glass positively charged and silk equally negatively charged.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading">2. Charging by Conduction</h4>
            <p className="text-xs text-white/80">
              When a charged body makes direct physical contact with an uncharged conducting body, mutual electrostatic repulsion causes free electrons to flow across the contact boundary until an electrostatic equilibrium potential is established.
            </p>
            <p className="text-[11px] text-white/50">
              Conduction always transfers charge of the <strong>same sign</strong> as the original charged object.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading">3. Charging by Induction</h4>
            <p className="text-xs text-white/80">
              A charged body is brought near a neutral conductor without touching it. The external field causes internal charge polarization. Connecting the distant end momentarily to Earth drains mobile charges, leaving the conductor permanently with the <strong>opposite sign</strong>.
            </p>
            <p className="text-[11px] text-white/50">
              Zero charge is lost by the inducing rod during induction.
            </p>
          </div>
        </div>
      </section>

      {/* Section 06: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Charge Transfer & Conservation Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Simulate friction, conduction, and induction with grounding. Observe the strict conservation of total charge ledger and quantum counting.
        </p>

        <ChargeTransferLab />
      </section>

      {/* Section 07: Didactic Misconceptions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Conceptual Subtleties in Electrostatics
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Mass Change During Charging
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              Because electrons possess a finite rest mass (<InlineMath math="m_e \approx 9.109 \times 10^{-31}\text{ kg}" />), charging a body alters its rest mass:
            </p>
            <ul className="list-disc pl-5 text-xs text-white/80 space-y-1">
              <li>A negatively charged body gains electrons, so its mass strictly <strong>increases</strong>: <InlineMath math="\Delta m = +n \cdot m_e" />.</li>
              <li>A positively charged body loses electrons, so its mass strictly <strong>decreases</strong>: <InlineMath math="\Delta m = -n \cdot m_e" />.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Why Repulsion Is the Only Sure Test of Electrification
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              A charged rod can attract both an oppositely charged body and a <em>neutral body</em> (via induced electrostatic polarization). However, electrostatic <strong>repulsion</strong> can occur only between two bodies possessing net charges of the identical sign. Thus, repulsion is the sole definitive diagnostic test for electrification.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 01 Summary & Key Principles
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Dual Nature:</strong> Electric charge occurs in two forms (+ and -). Like charges repel; opposite charges attract.
          </li>
          <li>
            <strong>Quantization:</strong> <InlineMath math="q = n e" /> with <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" />. Macroscopic charges are integer multiples of <InlineMath math="e" />.
          </li>
          <li>
            <strong>Conservation:</strong> Net charge in any isolated system is invariant in all physical and nuclear processes.
          </li>
          <li>
            <strong>Additivity:</strong> Total charge is the algebraic scalar sum <InlineMath math="Q = \sum q_i" />.
          </li>
          <li>
            <strong>Charging Pathways:</strong> Friction transfers electrons between insulators; conduction shares charge by contact; induction polarizes conductors, allowing permanent opposite charging via grounding.
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 02: Conductors, Insulators & Induction →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
