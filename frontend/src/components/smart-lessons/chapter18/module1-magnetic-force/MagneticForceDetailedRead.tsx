import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MagneticForceLab } from './MagneticForceLab';
import {
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const MagneticForceDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation & Historical Context ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Riddle of Moving Charges and the Magnetic Interaction
        </h2>
        <p>
          In classical electrostatics, stationary electric charges interact purely through Coulomb’s law. If two point charges are at rest, their interaction is governed entirely by the electrostatic field vector <InlineMath math="\vec{E}" />. However, in the spring of 1820, Danish physicist Hans Christian Oersted made an epoch-making discovery during a lecture demonstration: an electric current flowing through a platinum wire caused a nearby pivoted magnetic needle to deflect abruptly. When the direction of the current was reversed, the needle swung in the opposite direction.
        </p>
        <p>
          This single observation demolished the long-standing belief that electricity and magnetism were independent phenomena. It revealed that <em>moving</em> electric charges create an entirely new physical entity in the surrounding space: the <strong>magnetic field</strong>, denoted by the vector <InlineMath math="\vec{B}" />. Furthermore, when another electric charge moves through this magnetic field, it experiences a mechanical force that behaves unlike any other force in classical mechanics. Unlike gravitation and electrostatics, which act along the line connecting the sources, the magnetic force acts strictly <strong>perpendicular</strong> to both the direction of motion and the magnetic field itself.
        </p>
      </section>

      {/* ── Section 02: Fundamental Definitions & Vector Properties ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Fundamental Definitions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Magnetic Field Vector and the Lorentz Force Law
        </h2>
        <p>
          Consider a point test charge <InlineMath math="q" /> moving with instantaneous velocity <InlineMath math="\vec{v}" /> in a region containing both an electric field <InlineMath math="\vec{E}" /> and a magnetic field <InlineMath math="\vec{B}" />. Comprehensive experimental measurements establish the following properties for the magnetic interaction:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-300">
          <li>
            The magnetic force is directly proportional to the magnitude of the charge <InlineMath math="q" />. A neutral particle (<InlineMath math="q = 0" />, such as a neutron) experiences zero magnetic force regardless of its speed.
          </li>
          <li>
            The magnetic force is directly proportional to the speed <InlineMath math="v" /> of the charge. A stationary charge (<InlineMath math="v = 0" />) in a static magnetic field experiences exactly zero magnetic force.
          </li>
          <li>
            The magnetic force depends on the angle <InlineMath math="\theta" /> between the velocity vector <InlineMath math="\vec{v}" /> and the magnetic field vector <InlineMath math="\vec{B}" />. It vanishes completely when the charge moves parallel or antiparallel to the field (<InlineMath math="\theta = 0^\circ" /> or <InlineMath math="180^\circ" />), and reaches a maximum when the velocity is perpendicular to the field (<InlineMath math="\theta = 90^\circ" />).
          </li>
          <li>
            The force vector is always perpendicular to both <InlineMath math="\vec{v}" /> and <InlineMath math="\vec{B}" />, obeying the mathematical definition of a <strong>vector cross product</strong>.
          </li>
        </ul>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Formal Law: The Full Lorentz Force Equation
          </h3>
          <p className="text-sm text-slate-300">
            The total electromagnetic force <InlineMath math="\vec{F}" /> exerted on a point charge <InlineMath math="q" /> moving with velocity <InlineMath math="\vec{v}" /> in the presence of simultaneous electric and magnetic fields is:
          </p>
          <BlockMath math="\vec{F} = \vec{F}_E + \vec{F}_B = q\vec{E} + q(\vec{v} \times \vec{B}) = q(\vec{E} + \vec{v} \times \vec{B})" />
          <p className="text-xs text-slate-400">
            Here, <InlineMath math="\vec{F}_E = q\vec{E}" /> is the velocity-independent electrostatic force, while <InlineMath math="\vec{F}_B = q(\vec{v} \times \vec{B})" /> is the velocity-dependent magnetic Lorentz force.
          </p>
        </div>

        <p>
          The scalar magnitude of the magnetic force is given by:
        </p>
        <BlockMath math="F_B = |q| v B \sin\theta" />
        <p>
          From this relation, the SI unit of magnetic field <InlineMath math="B" /> is defined. Setting <InlineMath math="q = 1\text{ C}" />, <InlineMath math="v = 1\text{ m/s}" />, and <InlineMath math="\theta = 90^\circ" /> (<InlineMath math="\sin\theta = 1" />), a magnetic field of <strong>1 Tesla (T)</strong> exerts a force of 1 Newton on the charge:
        </p>
        <BlockMath math="1\text{ T} = 1\text{ N}\cdot\text{s}/(\text{C}\cdot\text{m}) = 1\text{ N}/(\text{A}\cdot\text{m}) = 1\text{ Wb}/\text{m}^2" />
        <p>
          In atomic physics and geophysics, the non-SI unit <strong>Gauss (G)</strong> is frequently used, where <InlineMath math="1\text{ T} = 10^4\text{ G}" />. Earth's surface magnetic field is approximately <InlineMath math="0.3\text{ to } 0.5\text{ G}" /> (<InlineMath math="\sim 30\text{ to } 50\text{ }\mu\text{T}" />).
        </p>
      </section>

      {/* ── Section 03: Right-Hand Rule & Directional Conventions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 03 • Directional Conventions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Right-Hand Rules for Positive and Negative Charges
        </h2>
        <p>
          Because the magnetic force involves a vector cross product, determining its direction requires strict spatial orientation rules. For a <strong>positive test charge</strong> (<InlineMath math="q > 0" />):
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              The Right-Hand Flat Palm Rule
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Stretch out your right hand. Point your <strong>thumb</strong> in the direction of the velocity vector <InlineMath math="\vec{v}" />. Point your outstretched <strong>fingers</strong> in the direction of the magnetic field <InlineMath math="\vec{B}" />. The magnetic force <InlineMath math="\vec{F}_B" /> on a positive charge pushes directly out of the <strong>palm</strong> (as if pushing an object).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              The Right-Hand Screw Rule
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Rotate the velocity vector <InlineMath math="\vec{v}" /> toward <InlineMath math="\vec{B}" /> through the smaller angle <InlineMath math="\theta" />. Turn a standard right-handed screw in the same rotational sense; the linear advance of the screw tip indicates the direction of <InlineMath math="\vec{v} \times \vec{B}" />.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-2 text-xs text-rose-200">
          <h4 className="font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono text-rose-400">
            <ShieldAlert className="w-4 h-4" />
            Crucial Examination Rule for Negative Charges (Electrons)
          </h4>
          <p>
            When dealing with an <strong>electron</strong> or any negative ion (<InlineMath math="q = -e < 0" />), the vector direction of <InlineMath math="\vec{F}_B = -e(\vec{v} \times \vec{B})" /> is exactly <strong>opposite (180° inverted)</strong> to the direction predicted by the right-hand rule. You may either use your right hand and flip the resulting direction, or use your left hand. In all cases, never forget the negative sign of the charge!
          </p>
        </div>
      </section>

      {/* ── Section 04: Rigorous Derivations ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 04 • Detailed Step-by-Step Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Foundational Mathematical Derivations
        </h2>

        {/* Derivation A */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-amber-400 font-heading">
            Derivation 1.1: The Zero-Work Theorem of Magnetic Forces
          </h3>
          <p className="text-sm text-slate-300">
            One of the most profound principles in classical electromagnetism is that a <strong>pure, static magnetic field does zero mechanical work on any moving point charge</strong>. Let us prove this rigorously from first principles.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Write the differential work done by a force.</strong>
              <br />
              In mechanics, the differential work <InlineMath math="dW" /> performed by an arbitrary force <InlineMath math="\vec{F}" /> during an infinitesimal displacement <InlineMath math="d\vec{r}" /> over time <InlineMath math="dt" /> is:
            </p>
            <BlockMath math="dW = \vec{F} \cdot d\vec{r} = \vec{F} \cdot \left(\frac{d\vec{r}}{dt}\right) dt = (\vec{F} \cdot \vec{v}) dt" />

            <p>
              <strong>Step 2: Substitute the magnetic Lorentz force expression.</strong>
              <br />
              Substituting <InlineMath math="\vec{F}_B = q(\vec{v} \times \vec{B})" /> into the mechanical power expression:
            </p>
            <BlockMath math="P = \vec{F}_B \cdot \vec{v} = [q(\vec{v} \times \vec{B})] \cdot \vec{v}" />

            <p>
              <strong>Step 3: Apply the properties of the scalar triple product.</strong>
              <br />
              By definition of the vector cross product, the vector <InlineMath math="(\vec{v} \times \vec{B})" /> is perpendicular to the plane formed by <InlineMath math="\vec{v}" /> and <InlineMath math="\vec{B}" />. Consequently, <InlineMath math="(\vec{v} \times \vec{B}) \perp \vec{v}" />. The scalar product of any two mutually perpendicular vectors is identically zero:
            </p>
            <BlockMath math="(\vec{v} \times \vec{B}) \cdot \vec{v} = 0 \implies P = 0" />

            <p>
              <strong>Step 4: Connect to the Work-Energy Theorem.</strong>
              <br />
              Since instantaneous power <InlineMath math="P = dW/dt = 0" />, the total work done over any finite trajectory from time <InlineMath math="t_1" /> to <InlineMath math="t_2" /> is:
            </p>
            <BlockMath math="W = \int_{t_1}^{t_2} P\,dt = 0" />
            <p>
              By the work-energy theorem (<InlineMath math="W_{\text{net}} = \Delta K" />):
            </p>
            <BlockMath math="\Delta K = K_f - K_i = \frac{1}{2}m v_f^2 - \frac{1}{2}m v_i^2 = 0 \implies v_f = v_i" />
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
              Conclusion: A magnetic field can alter the DIRECTION of motion of a free charged particle, but it can NEVER change its speed or kinetic energy!
            </div>
          </div>
        </div>

        {/* Derivation B */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-amber-400 font-heading">
            Derivation 1.2: Magnetic Force on a Straight Current-Carrying Conductor
          </h3>
          <p className="text-sm text-slate-300">
            A macroscopic electric current consists of countless microscopic mobile charge carriers drifting through a metallic crystal lattice. Let us derive the macroscopic force from microscopic Lorentz forces.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Set up the microscopic conductor model.</strong>
              <br />
              Consider a straight metallic wire of cross-sectional area <InlineMath math="A" /> and length <InlineMath math="L" />, carrying steady current <InlineMath math="I" /> in a uniform magnetic field <InlineMath math="\vec{B}" />. Let <InlineMath math="n" /> be the number density of conduction electrons (each of charge <InlineMath math="-e" />), moving with average drift velocity <InlineMath math="\vec{v}_d" />.
            </p>

            <p>
              <strong>Step 2: Calculate the Lorentz force on an individual conduction electron.</strong>
            </p>
            <BlockMath math="\vec{f}_e = -e(\vec{v}_d \times \vec{B})" />

            <p>
              <strong>Step 3: Integrate over the total volume of the conductor.</strong>
              <br />
              The total number of conduction electrons in the segment of length <InlineMath math="L" /> is <InlineMath math="N = n A L" />. The total magnetic force experienced by all mobile carriers is:
            </p>
            <BlockMath math="\vec{F} = N \vec{f}_e = (n A L)[-e(\vec{v}_d \times \vec{B})] = (n e A v_d L)\left(-\frac{\vec{v}_d}{v_d} \times \vec{B}\right)" />

            <p>
              <strong>Step 4: Relate microscopic drift to macroscopic current.</strong>
              <br />
              Recall from current electricity that the macroscopic electric current is <InlineMath math="I = n e A v_d" />. The direction of conventional current is opposite to the drift direction of negative electrons: <InlineMath math="I \vec{L} = -n e A L \vec{v}_d" />. Substituting this yields the famous macroscopic relation:
            </p>
            <BlockMath math="\vec{F} = I(\vec{L} \times \vec{B})" />
            <p>
              The magnitude of this force is:
            </p>
            <BlockMath math="F = I L B \sin\theta" />
            <p className="text-xs text-slate-400">
              where <InlineMath math="\theta" /> is the angle between the length vector <InlineMath math="\vec{L}" /> (pointing in the direction of conventional current) and the magnetic field <InlineMath math="\vec{B}" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Visualizing 3D Lorentz Forces
        </h2>
        <p className="text-sm text-slate-300">
          Use the interactive simulation below to observe how the cross-product vector direction responds when you switch between positive and negative charges, rotate the velocity vector relative to <InlineMath math="\vec{B}" />, and vary the field strength. Notice that the mechanical work is strictly pinned to zero at all times.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <MagneticForceLab />
      </section>

      {/* ── Section 06: Physical Applications & Technological Realities ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Technological Implementations of the Lorentz Force
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. The Velocity Selector
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When electric and magnetic fields are set mutually perpendicular (crossed fields, <InlineMath math="\vec{E} \perp \vec{B}" />), a particle moving perpendicular to both experiences opposing electrostatic and magnetic forces: <InlineMath math="F_E = qE" /> and <InlineMath math="F_B = qvB" />. Setting them equal yields the undeflected transmission condition:
            </p>
            <BlockMath math="qE = qvB \implies v = \frac{E}{B}" />
            <p className="text-xs text-slate-400">
              Only particles with this exact speed emerge undeflected, independent of their mass or charge!
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. The Hall Effect Sensor
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When a current-carrying strip is placed in a transverse magnetic field, mobile carriers are pushed toward one edge by the Lorentz force. This accumulation creates a transverse electric field (the Hall field <InlineMath math="E_H" />) and a measurable potential difference (the Hall voltage <InlineMath math="V_H" />), used in modern smartphones for digital compass navigation and current sensing.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 07: Deep Conceptual Insights & Traps ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Pitfalls
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Confusing Work Done on Point Charges vs Current-Carrying Wires
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students often ask: <em>"If magnetic force does zero work on individual charges, how does an electric motor lift a mechanical elevator?"</em>
              <br />
              The resolution is subtle and rigorously tested: The magnetic force on each drifting electron deflects it sideways against the metallic lattice ions. The collision of electrons with lattice ions transmits a normal force to the wire. However, to maintain the current against the back-EMF generated by the moving wire, the <strong>battery</strong> in the circuit must perform electrical work! The magnetic field acts merely as a <em>deflecting intermediary</em> that transfers energy from the electrical battery to the mechanical load, without supplying energy itself.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Arbitrary Wire Shapes in a Uniform Magnetic Field
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              For any curved conductor of arbitrary shape carrying current <InlineMath math="I" /> from point <InlineMath math="P" /> to point <InlineMath math="Q" /> in a <em>uniform</em> magnetic field <InlineMath math="\vec{B}" />:
            </p>
            <BlockMath math="\vec{F}_{\text{net}} = \int_P^Q I(d\vec{\ell} \times \vec{B}) = I\left(\int_P^Q d\vec{\ell}\right) \times \vec{B} = I(\vec{L}_{PQ} \times \vec{B})" />
            <p className="text-xs text-slate-300 leading-relaxed">
              The net force depends <strong>only on the straight-line displacement vector</strong> <InlineMath math="\vec{L}_{PQ}" /> connecting the endpoints, not on the actual curved length of the wire! Furthermore, for any closed current loop of arbitrary geometry in a uniform field, <InlineMath math="\oint d\vec{\ell} = 0" />, so <InlineMath math="\vec{F}_{\text{net}} \equiv 0" />!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 08: Fully Solved Teaching Examples ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08 • Fully Solved Teaching Examples</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Instructional Demonstrations & Step-by-Step Calculations
        </h2>
        <p className="text-sm text-slate-300">
          Work through these standard textbook examples to master the application of the Lorentz force vector law, the cross product, and the zero-work condition.
        </p>

        {/* Example 1.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 1.1 — Deflection & Invariance of Kinetic Energy
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> An electron (<InlineMath math="m_e = 9.11 \times 10^{-31}\text{ kg}, q = -1.60 \times 10^{-19}\text{ C}" />) enters a uniform magnetic field <InlineMath math="\vec{B} = 0.50\text{ T}\,\hat{k}" /> traveling along the positive x-axis with an initial speed <InlineMath math="v = 4.0 \times 10^6\text{ m/s}" />. Determine the initial magnetic force vector, the initial acceleration, and calculate the work done by the magnetic force after the electron has completed one quarter of its trajectory.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="q = -1.60 \times 10^{-19}\text{ C}" />, <InlineMath math="\vec{v} = 4.0 \times 10^6\hat{i}\text{ m/s}" />, <InlineMath math="\vec{B} = 0.50\hat{k}\text{ T}" />, <InlineMath math="m_e = 9.11 \times 10^{-31}\text{ kg}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The instantaneous magnetic force on a moving point charge is given by the vector cross product <InlineMath math="\vec{F}_B = q(\vec{v} \times \vec{B})" />. The acceleration follows from Newton's second law <InlineMath math="\vec{a} = \vec{F}_B / m_e" />. The mechanical work done by a purely magnetic force is governed by the work-energy relation <InlineMath math="W = \int \vec{F}_B \cdot d\vec{r}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Vector Formula
              </p>
              <BlockMath math="\vec{F}_B = q(\vec{v} \times \vec{B}) = q(v_x\hat{i} \times B_z\hat{k}) = q v_x B_z(\hat{i} \times \hat{k}) = -q v_x B_z \hat{j}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\vec{F}_B = (-1.60 \times 10^{-19}\text{ C})(4.0 \times 10^6\text{ m/s})(0.50\text{ T})(-\hat{j}) = +3.20 \times 10^{-13}\hat{j}\text{ N}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Evaluating the instantaneous acceleration:
              </p>
              <BlockMath math="\vec{a} = \frac{\vec{F}_B}{m_e} = \frac{3.20 \times 10^{-13}\hat{j}\text{ N}}{9.11 \times 10^{-31}\text{ kg}} \approx 3.51 \times 10^{17}\hat{j}\text{ m/s}^2" />
              <p className="text-xs sm:text-sm text-slate-300">
                For the mechanical work done: because <InlineMath math="\vec{F}_B \perp \vec{v}" /> at every infinitesimal displacement <InlineMath math="d\vec{r} = \vec{v}\,dt" />:
              </p>
              <BlockMath math="W = \int \vec{F}_B \cdot d\vec{r} = \int (\vec{F}_B \cdot \vec{v})\,dt = \int 0\,dt = 0\text{ J}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Initial Force: <InlineMath math="\vec{F}_B = +3.20 \times 10^{-13}\hat{j}\text{ N}" /> (directed along <InlineMath math="+y" />)</div>
                <div>• Initial Acceleration: <InlineMath math="\vec{a} = 3.51 \times 10^{17}\hat{j}\text{ m/s}^2" /></div>
                <div>• Mechanical Work Done: <InlineMath math="W \equiv 0.00\text{ J}" /> (Speed remains strictly <InlineMath math="4.0 \times 10^6\text{ m/s}" />)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice the sign reversal: by the right-hand rule, <InlineMath math="\hat{i} \times \hat{k} = -\hat{j}" />. However, because the electron possesses a negative charge (<InlineMath math="q < 0" />), the physical force is directed along <InlineMath math="+y" />. Despite the colossal acceleration of <InlineMath math="10^{17}\text{ m/s}^2" />, the kinetic energy remains exactly invariant because the acceleration is purely centripetal.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 1.2 — Velocity Selector Filter Design
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A mass spectrometer requires a beam of doubly ionized alpha particles (<InlineMath math="q = +2e = +3.20 \times 10^{-19}\text{ C}" />) with an exact speed of <InlineMath math="v = 2.50 \times 10^5\text{ m/s}" />. A velocity selector is constructed using uniform electric plates generating <InlineMath math="\vec{E} = 7.50 \times 10^4\text{ V/m}\,(-\hat{j})" />. What magnetic field <InlineMath math="\vec{B}" /> (magnitude and direction) must be applied so that particles traveling along <InlineMath math="+\hat{i}" /> emerge undeflected? If singly ionized deuterons (<InlineMath math="q = +e" />) with the same speed enter the filter, will they also emerge undeflected?
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="v = 2.50 \times 10^5\hat{i}\text{ m/s}" />, <InlineMath math="\vec{E} = -7.50 \times 10^4\hat{j}\text{ V/m}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                For a particle to pass through crossed fields undeflected, the net Lorentz force must be zero: <InlineMath math="\vec{F}_{\text{net}} = q(\vec{E} + \vec{v} \times \vec{B}) = 0" />. This requires the magnetic force to be equal in magnitude and opposite in direction to the electric force: <InlineMath math="\vec{F}_B = -\vec{F}_E" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Vector Formula & Directional Balance
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The electric force on positive charge is <InlineMath math="\vec{F}_E = q\vec{E} = -qE\hat{j}" /> (downward). Thus, <InlineMath math="\vec{F}_B" /> must point upward (<InlineMath math="+qE\hat{j}" />).
              </p>
              <BlockMath math="\vec{F}_B = q(\vec{v} \times \vec{B}) = q(v\hat{i} \times B_z\hat{k}) = -q v B_z \hat{j}" />
              <p className="text-xs sm:text-sm text-slate-300">
                To obtain <InlineMath math="+q v B \hat{j}" />, we require <InlineMath math="B_z = -B" />, meaning <InlineMath math="\vec{B}" /> must point into the page (<InlineMath math="-\hat{k}" />).
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities & Solve
              </p>
              <BlockMath math="qE = qvB \implies B = \frac{E}{v} = \frac{7.50 \times 10^4\text{ V/m}}{2.50 \times 10^5\text{ m/s}} = 0.300\text{ T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Required Field: <InlineMath math="\vec{B} = 0.300\text{ T}\,(-\hat{k})" /> (pointing into the page)</div>
                <div>• Transmission of Deuterons: <strong>Yes, completely undeflected.</strong></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The balance condition <InlineMath math="v = E/B" /> contains neither the mass <InlineMath math="m" /> nor the charge <InlineMath math="q" /> of the particle. As long as the charge is non-zero, both forces scale proportionally with <InlineMath math="q" /> and cancel exactly for any species with speed <InlineMath math="v = 2.50 \times 10^5\text{ m/s}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 1.3 — Magnetic Force on a Semicircular Conductor
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER IAT
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A rigid wire is bent into a semicircle of radius <InlineMath math="R = 0.25\text{ m}" /> in the xy-plane, connecting point <InlineMath math="P(-R, 0)" /> to point <InlineMath math="Q(+R, 0)" />. It carries a steady current <InlineMath math="I = 4.0\text{ A}" /> directed counterclockwise from <InlineMath math="P" /> to <InlineMath math="Q" />. A uniform magnetic field <InlineMath math="\vec{B} = 1.20\text{ T}\,\hat{k}" /> acts out of the page. Calculate the net magnetic force on the semicircular wire by direct integration and verify the result using the displacement vector theorem.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.25\text{ m}" />, <InlineMath math="I = 4.0\text{ A}" />, <InlineMath math="\vec{B} = 1.20\hat{k}\text{ T}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The magnetic force on an infinitesimal current element is <InlineMath math="d\vec{F} = I(d\vec{\ell} \times \vec{B})" />. In a uniform field, the integral factors out <InlineMath math="\vec{B}" />:
              </p>
              <BlockMath math="\vec{F}_{\text{net}} = \int_P^Q I(d\vec{\ell} \times \vec{B}) = I\left(\int_P^Q d\vec{\ell}\right) \times \vec{B} = I(\vec{L}_{PQ} \times \vec{B})" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Determine the Effective Displacement Vector
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The straight-line displacement from initial point <InlineMath math="P(-R, 0)" /> to final point <InlineMath math="Q(R, 0)" /> is simply:
              </p>
              <BlockMath math="\vec{L}_{PQ} = [R - (-R)]\hat{i} = 2R\hat{i}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities & Compute Cross Product
              </p>
              <BlockMath math="\vec{F}_{\text{net}} = I(2R\hat{i} \times B\hat{k}) = 2 I R B (\hat{i} \times \hat{k}) = -2 I R B \hat{j}" />
              <BlockMath math="\vec{F}_{\text{net}} = -2(4.0\text{ A})(0.25\text{ m})(1.20\text{ T})\hat{j} = -2.40\hat{j}\text{ N}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Magnitude of Net Force: <InlineMath math="F_{\text{net}} = 2.40\text{ N}" /></div>
                <div>• Vector Direction: Directed along the negative y-axis (<InlineMath math="-\hat{j}" />, downward)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that if a student incorrectly used the curved arc length (<InlineMath math="L = \pi R \approx 0.785\text{ m}" />), they would get an inflated answer of <InlineMath math="I(\pi R)B = 3.77\text{ N}" />. The displacement theorem proves that transverse components cancel along the curved path, leaving only the net force on the straight endpoint chord <InlineMath math="2R" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 09: Common Misconceptions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <HelpCircle className="w-4 h-4" />
          <span>Section 09 • Misconception Analysis</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          What Students Get Wrong in Competitive Exams
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "A charged particle released from rest in a magnetic field will begin to accelerate."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> If a charge is released from rest, its initial velocity is <InlineMath math="\vec{v} = 0" />. Because <InlineMath math="\vec{F}_B = q(\vec{v} \times \vec{B}) = 0" />, the magnetic force is identically zero. The particle will remain permanently at rest unless an electric field or other force is present.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "Magnetic force is always maximum when the magnetic field is strong."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Even in a massive 100 Tesla superconducting magnet, a charge moving exactly along the field lines (<InlineMath math="\theta = 0^\circ" /> or <InlineMath math="180^\circ" />) experiences exactly zero magnetic force because <InlineMath math="\sin(0^\circ) = 0" />. Direction is just as critical as field strength.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 10: Module Synthesis & Key Equations ── */}
      <section className="space-y-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 10 • Module Synthesis & Key Equations</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading tracking-tight">
          Module 01 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Lorentz Force Law
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})" />
            </div>
            <p className="text-slate-400 text-[11px]">Linear superposition of electric and magnetic vector forces.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Zero-Work Condition
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{F}_B \cdot \vec{v} \equiv 0 \implies W = 0, \Delta K = 0" />
            </div>
            <p className="text-slate-400 text-[11px]">Speed and kinetic energy are conserved in static B-fields.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Straight Wire Force
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{F} = I(\vec{L} \times \vec{B}), \quad F = I L B \sin\theta" />
            </div>
            <p className="text-slate-400 text-[11px]">Macroscopic integral over drifting conduction charges.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Velocity Selector Condition
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="v = \frac{E}{B} \quad (\text{for } \vec{E} \perp \vec{B} \perp \vec{v})" />
            </div>
            <p className="text-slate-400 text-[11px]">Undeflected trajectory independent of mass and charge.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
