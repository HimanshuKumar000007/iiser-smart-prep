import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Zap,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { WallCollisionPressureLab } from './WallCollisionPressureLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function KineticTheoryPressureDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const FAQS = [
    {
      q: 'Why does pressure depend on ⟨c²⟩ rather than the average speed ⟨c⟩?',
      a: 'Pressure arises from two compounding factors: (1) Momentum change per collision (which is proportional to speed v_x), and (2) Collision frequency with the wall (which is also proportional to speed v_x / 2L). Multiplying momentum transfer by collision rate gives a force proportional to v_x × v_x = v_x². Averaging over all molecules yields the mean squared speed ⟨c²⟩.'
    },
    {
      q: 'Does rotational or vibrational motion contribute to the gas pressure on the container walls?',
      a: 'No! When a molecule strikes a smooth container wall, the normal force acts along the surface normal. Under the standard specular elastic boundary condition, only normal linear translational momentum p_x reverses (-m v_x to +m v_x). Rotational spin and internal bond vibrations do not transfer normal momentum to the wall. Thus, pressure is generated SOLELY by translational kinetic energy: P = (2/3) E_trans / V.'
    },
    {
      q: 'Why do light helium atoms and heavy uranium hexafluoride (UF6) molecules have the exact same average translational kinetic energy at the same temperature?',
      a: 'Because absolute temperature T is defined microscopically purely by ⟨K_trans⟩ = (3/2) kB T. While UF6 (M = 352 g/mol) is 88 times heavier than He (M = 4 g/mol), its molecules move √88 ≈ 9.4 times slower on average! The product (1/2) m c_rms² balances out identically for all ideal gases in thermal equilibrium.'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: Pressure as Momentum Flux
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Microscopic Hailstorms Generate Steady Force
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Imagine standing behind a shield during an intense hail storm. Each tiny falling hailstone delivers a sharp, instantaneous impulse when it bounces off your shield. If a thousand hailstones strike your shield per second, your arm does not perceive individual impacts; instead, you feel a continuous, steady push against your palm.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          This is precisely how gas pressure works! The walls of a container are constantly bombarded by an astronomical number of chaotic, hyper-velocity molecules. Every elastic rebound transfers momentum to the wall. The time-averaged rate of this momentum transfer per unit wall area constitutes <strong>thermodynamic pressure</strong>.
        </p>
      </section>

      {/* ── SECTION 02: POSTULATES OF KINETIC THEORY ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Postulates of the Kinetic Theory of Ideal Gases
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The 8 Foundational Axioms of KTG
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-amber-400 font-bold font-mono">1. Point-like Identical Particles</span>
            <p className="text-white/70">A pure gas consists of a very large number <InlineMath math="N" /> of identical molecules with mass <InlineMath math="m" />. Their physical volume is negligible compared to container volume <InlineMath math="V" />.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-amber-400 font-bold font-mono">2. Continuous Chaotic Motion</span>
            <p className="text-white/70">Molecules are in relentless, random, rapid rectilinear motion in all directions, obeying Newton’s laws of classical mechanics.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold font-mono">3. Perfectly Elastic Collisions</span>
            <p className="text-white/70">All collisions (between molecules, and between molecules and container walls) are frictionless and perfectly elastic. Total kinetic energy and linear momentum are conserved.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold font-mono">4. Negligible Intermolecular Forces</span>
            <p className="text-white/70">Except during the instantaneous moment of a collision, molecules exert zero attractive or repulsive forces on one another. Potential energy is zero.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-emerald-400 font-bold font-mono">5. Negligible Collision Duration</span>
            <p className="text-white/70">The time spent during a collision (<InlineMath math="\sim 10^{-13}\text{ s}" />) is infinitely small compared to the free transit time between collisions (<InlineMath math="\sim 10^{-10}\text{ s}" />).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-emerald-400 font-bold font-mono">6. Spatial Homogeneity</span>
            <p className="text-white/70">Molecular density <InlineMath math="n = N/V" /> is completely uniform throughout the container in the absence of external gravitational fields.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-purple-400 font-bold font-mono">7. Isotropic Velocity Distribution</span>
            <p className="text-white/70">No spatial direction is preferred. The average squared velocities along all three Cartesian axes are strictly identical: <InlineMath math="\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle = \frac{1}{3}\langle c^2 \rangle" />.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-purple-400 font-bold font-mono">8. Classical Newtonian Validity</span>
            <p className="text-white/70">Quantum relativistic effects are ignored; de Broglie thermal wavelength is much smaller than intermolecular separation (<InlineMath math="\lambda_{\text{thermal}} \ll d_{\text{sep}}" />).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MATHEMATICAL DERIVATION ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Step-by-Step Rigorous Mathematical Derivation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deriving P = (1/3) ρ c_rms² from Newton's Laws
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm">
          <p className="text-white/80 leading-relaxed">
            Consider a rectangular cubical container of dimensions <InlineMath math="L_x, L_y, L_z" /> with volume <InlineMath math="V = L_x L_y L_z" /> containing <InlineMath math="N" /> molecules, each of mass <InlineMath math="m" />.
          </p>

          <div className="space-y-3 text-white/80">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-400 block font-mono">Step 1: Momentum Delivered in One Collision</strong>
              <p>Consider molecule <InlineMath math="i" /> with velocity vector <InlineMath math="\mathbf{v}_i = (v_{ix}, v_{iy}, v_{iz})" /> traveling toward the right wall perpendicular to the x-axis at <InlineMath math="x = L_x" />. In a perfectly elastic specular collision, the y and z velocity components are unchanged, while the x-component reverses from <InlineMath math="+v_{ix}" /> to <InlineMath math="-v_{ix}" />:</p>
              <div className="text-center py-1">
                <InlineMath math="\Delta p_{x,\text{molecule}} = -m v_{ix} - (+m v_{ix}) = -2 m v_{ix}" />
              </div>
              <p>By Newton’s Third Law, momentum transferred to the wall is:</p>
              <div className="text-center py-1 font-mono text-cyan-300">
                <InlineMath math="\Delta p_{\text{wall}} = +2 m v_{ix}" />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-cyan-400 block font-mono">Step 2: Time Interval Between Successive Wall Collisions</strong>
              <p>After rebounding from the right wall, the molecule travels a distance <InlineMath math="L_x" /> to hit the left wall, and another distance <InlineMath math="L_x" /> to return. The round-trip distance is <InlineMath math="2 L_x" />:</p>
              <div className="text-center py-1 font-mono text-cyan-300">
                <InlineMath math="\Delta t = \frac{2 L_x}{v_{ix}}" />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-emerald-400 block font-mono">Step 3: Average Force Exerted by One Molecule</strong>
              <p>By Newton's Second Law, the average rate of momentum transfer from molecule <InlineMath math="i" /> is:</p>
              <div className="text-center py-1 font-mono text-emerald-300">
                <InlineMath math="F_{xi} = \frac{\Delta p_{\text{wall}}}{\Delta t} = \frac{2 m v_{ix}}{2 L_x / v_{ix}} = \frac{m v_{ix}^2}{L_x}" />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-purple-400 block font-mono">Step 4: Total Force on the Wall</strong>
              <p>Summing over all <InlineMath math="N" /> molecules in the chamber:</p>
              <div className="text-center py-1 font-mono text-purple-300">
                <InlineMath math="F_{x,\text{total}} = \sum_{i=1}^N F_{xi} = \frac{m}{L_x} \sum_{i=1}^N v_{ix}^2 = \frac{m}{L_x} N \langle v_x^2 \rangle" />
              </div>
              <p>where <InlineMath math="\langle v_x^2 \rangle = \frac{1}{N}\sum v_{ix}^2" /> is the mean squared x-velocity.</p>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-400 block font-mono">Step 5: Wall Pressure & Spatial Isotropy</strong>
              <p>Pressure is force divided by wall area <InlineMath math="A = L_y L_z" />:</p>
              <div className="text-center py-1">
                <InlineMath math="P = \frac{F_{x,\text{total}}}{L_y L_z} = \frac{N m \langle v_x^2 \rangle}{L_x L_y L_z} = \frac{N m \langle v_x^2 \rangle}{V}" />
              </div>
              <p>Because molecular motion is completely isotropic in 3D space:</p>
              <div className="text-center py-1">
                <InlineMath math="\langle c^2 \rangle = \langle v_x^2 \rangle + \langle v_y^2 \rangle + \langle v_z^2 \rangle = 3 \langle v_x^2 \rangle \implies \langle v_x^2 \rangle = \frac{1}{3} \langle c^2 \rangle" />
              </div>
            </div>
          </div>

          {/* Master Pressure Equation Highlight */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-cyan-500/20 border border-amber-500/40 text-center font-mono text-base sm:text-lg text-amber-300 font-bold space-y-2">
            <BlockMath math="P = \frac{1}{3} \frac{N m \langle c^2 \rangle}{V} = \frac{1}{3} \rho c_{\text{rms}}^2" />
            <p className="text-xs font-normal text-white/80">
              The cornerstone equation of Kinetic Theory, linking microscopic mass and speed directly to macroscopic pressure and mass density <InlineMath math="\rho = Nm/V" />!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: KINETIC TEMPERATURE INTERPRETATION ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Microscopic Interpretation of Temperature & Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Temperature is Pure Translational Kinetic Energy
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3 text-xs sm:text-sm">
          <p className="text-white/80 leading-relaxed">
            Multiply both sides of the master pressure equation by volume <InlineMath math="V" />:
          </p>
          <div className="text-center py-1">
            <InlineMath math="P V = \frac{1}{3} N m c_{\text{rms}}^2 = \frac{2}{3} N \left( \frac{1}{2} m c_{\text{rms}}^2 \right) = \frac{2}{3} K_{\text{trans, total}}" />
          </div>
          <p className="text-white/80 leading-relaxed">
            Equating this to the empirical ideal gas law <InlineMath math="P V = N k_B T" /> gives the most profound definition in all of physics:
          </p>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center font-mono text-base sm:text-lg text-emerald-300 font-bold">
            <BlockMath math="\langle K_{\text{trans}} \rangle = \frac{1}{2} m c_{\text{rms}}^2 = \frac{3}{2} k_B T" />
          </div>
          <p className="text-white/80 leading-relaxed">
            Absolute temperature is not an arbitrary property of mercury columns or resistance wires; it is a direct measurement of the <strong>average translational kinetic energy of gas molecules</strong>! For <InlineMath math="n" /> moles, the total translational energy is:
          </p>
          <div className="text-center py-1 font-mono text-cyan-300">
            <InlineMath math="K_{\text{trans, total}} = \frac{3}{2} n R T = \frac{3}{2} N k_B T" />
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Physics Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Molecular Pressure & Wall Momentum Impulse Lab
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Observe molecules bouncing off the active sensing right wall. Watch real-time collision ripples and verify how temperature and molecule density combine to produce bulk thermodynamic pressure:
        </p>

        <WallCollisionPressureLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & Experimental Verification
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Kinetic Theory in Astrophysics & Laser Cooling
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Interstellar Gas Temperature (2.7 K to 10⁶ K)</span>
            <p className="text-white/80 leading-relaxed">
              In deep interstellar space, densities are only <InlineMath math="\sim 1\text{ atom/cm}^3" />. Even with virtually zero bulk pressure, radio astronomers determine gas temperature by measuring the Doppler broadening of spectral emission lines, which directly reveals the RMS thermal speed <InlineMath math="c_{\text{rms}} = \sqrt{3 k_B T / m}" />!
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Optical Molasses & Doppler Laser Cooling</span>
            <p className="text-white/80 leading-relaxed">
              Physicists shine opposing laser beams slightly red-detuned from an atomic resonance. Atoms moving toward a laser preferentially absorb photons, losing momentum until their thermal speeds drop from <InlineMath math="500\text{ m/s}" /> to a few <InlineMath math="\text{cm/s}" />, cooling the gas to microkelvins (<InlineMath math="T \sim 10^{-6}\text{ K}" />) where Bose-Einstein condensates form.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED NUMERICAL PROBLEMS ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Fully Solved IISER IAT Benchmark Problems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Pressure & Energy Derivation Numericals
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Pressure from Microscopic Speed</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Direct Kinetic Master Formula</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A cubical chamber of volume <InlineMath math="V = 1.0 \times 10^{-2}\text{ m}^3" /> holds <InlineMath math="N = 6.0 \times 10^{23}" /> helium atoms (<InlineMath math="m = 6.64 \times 10^{-27}\text{ kg}" />). If the root-mean-square speed of the atoms is <InlineMath math="c_{\text{rms}} = 1200\text{ m/s}" />, calculate: (a) Total mass density of the gas, (b) Pressure exerted on the chamber walls in Pascals and atmospheres.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Calculate Total Mass & Density:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="M_{\text{total}} = N \times m = (6.0 \times 10^{23})(6.64 \times 10^{-27}\text{ kg}) = 3.984 \times 10^{-3}\text{ kg} \approx 3.984\text{ g}" />
              <br />
              <InlineMath math="\rho = \frac{M_{\text{total}}}{V} = \frac{3.984 \times 10^{-3}\text{ kg}}{1.0 \times 10^{-2}\text{ m}^3} = 0.3984\text{ kg/m}^3" />
            </div>
            <p>2. <strong>Calculate Pressure via Kinetic Formula:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="P = \frac{1}{3}\rho c_{\text{rms}}^2 = \frac{1}{3}(0.3984\text{ kg/m}^3)(1200\text{ m/s})^2 = \frac{1}{3}(0.3984)(1.44 \times 10^6) = 191,232\text{ Pa} \approx 1.91 \times 10^5\text{ Pa}" />
            </div>
            <p>3. <strong>Convert to Atmospheres:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="P = \frac{191,232\text{ Pa}}{101,325\text{ Pa/atm}} \approx 1.887\text{ atm}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Final Answer: Density = 0.398 kg/m³; Pressure = 1.91 × 10⁵ Pa (1.89 atm).
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Thermal Kinetic Energy of Nitrogen</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Molecular vs Molar Energy</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            For nitrogen gas (<InlineMath math="N_2" />, <InlineMath math="M = 28\text{ g/mol}" />) at room temperature (<InlineMath math="T = 300\text{ K}" />), calculate: (a) The average translational kinetic energy of a single nitrogen molecule, (b) The total translational kinetic energy of 1.0 mole of nitrogen gas. (Take <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" />, <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Energy per Molecule:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\langle K_{\text{trans}} \rangle = \frac{3}{2} k_B T = 1.5 \times (1.381 \times 10^{-23}\text{ J/K}) \times (300\text{ K}) = 6.215 \times 10^{-21}\text{ J}" />
            </div>
            <p>2. <strong>Energy per Mole (Avogadro scale):</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="K_{\text{trans, total}} = \frac{3}{2} n R T = 1.5 \times (1.0\text{ mol}) \times (8.31446\text{ J/(mol}\cdot\text{K)}) \times (300\text{ K}) = 3741.5\text{ J} \approx 3.74\text{ kJ}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Check: Notice that (6.215 × 10⁻²¹ J) × (6.022 × 10²³ mol⁻¹) = 3742 J. Microscopic and macroscopic energy scales agree exactly!
            </span>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: IISER EXAM TRAPS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • IISER Trap Alerts & Conceptual Pitfalls
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Three Critical Traps in Kinetic Pressure
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Using ⟨c⟩ instead of c_rms
            </span>
            <p className="text-white/70 leading-relaxed">
              Never write <InlineMath math="P = \frac{1}{3}\rho \langle c \rangle^2" />! Because momentum impulse and collision frequency are both proportional to velocity, pressure rigorously involves the mean of squares <InlineMath math="\langle c^2 \rangle = c_{\text{rms}}^2" />, NOT the square of the mean <InlineMath math="\langle c \rangle^2" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: P V = (2/3) U Confusion
            </span>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="P V = \frac{2}{3} E_{\text{trans}}" /> holds for ALL ideal gases. But <InlineMath math="P V = \frac{2}{3} U" /> holds ONLY for monatomic gases! For diatomic gases, <InlineMath math="P V = \frac{2}{5} U" /> because rotational modes add internal energy without affecting wall collision impulse.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Heavy vs Light Gas Energy
            </span>
            <p className="text-white/70 leading-relaxed">
              At equal temperature, heavier molecules move slower (<InlineMath math="c \propto 1/\sqrt{M}" />), but their average kinetic energy <InlineMath math="\frac{3}{2}k_B T" /> is IDENTICAL. A container of <InlineMath math="H_2" /> and <InlineMath math="O_2" /> at 300 K has the exact same average translational KE per molecule!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 03 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Gas pressure arises from elastic molecular impacts on container walls: <InlineMath math="P = \frac{1}{3}\rho c_{\text{rms}}^2 = \frac{2}{3} \frac{K_{\text{trans, total}}}{V}" />. Absolute temperature is the microscopic measure of average translational kinetic energy: <InlineMath math="\langle K_{\text{trans}} \rangle = \frac{3}{2} k_B T" />.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Behaviour of Gases
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`px-5 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            )}
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-sans text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                Next: Molecular Speeds & Maxwell Distribution
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
