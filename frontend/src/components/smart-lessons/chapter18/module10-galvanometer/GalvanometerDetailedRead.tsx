import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { GalvanometerLab } from './GalvanometerLab';
import {
  Gauge,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const GalvanometerDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Moving Coil Galvanometer: Precision Detection of Micro-Currents
        </h2>
        <p>
          In biological electrophysiology, chemical titration cells, and electrical bridge circuits (like the Wheatstone bridge and potentiometer), physicists and chemists frequently encounter minuscule electrical currents on the order of microamperes (<InlineMath math="\mu\text{A}" />) or nanoamperes (<InlineMath math="\text{nA}" />). A regular digital multimeter or robust industrial meter cannot detect such faint signals.
        </p>
        <p>
          The instrument designed specifically for detecting and measuring these minute currents is the <strong>Moving Coil Galvanometer (MCG)</strong>, originally invented by Jacques-Arsène d'Arsonval. By exploiting the magnetic torque exerted on a delicate multi-turn coil suspended inside a specialized radial magnetic field, the galvanometer achieves an extraordinary linear response where pointer deflection is directly proportional to electric current. Furthermore, through the addition of simple external resistor networks, a basic galvanometer can be transformed into either an ammeter capable of measuring large currents or a voltmeter capable of measuring high voltages.
        </p>
      </section>

      {/* ── Section 02: Construction & Radial Magnetic Field ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Construction & Radial Geometry</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Construction and the Ingenious Role of the Radial Magnetic Field
        </h2>
        <p>
          A moving coil galvanometer consists of the following essential components:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-xs text-slate-300">
          <li>
            <strong>Rectangular Coil:</strong> Many turns (<InlineMath math="N" />) of fine insulated copper wire wound on a light non-magnetic metallic frame (aluminum) to provide eddy current electromagnetic damping.
          </li>
          <li>
            <strong>Concave Pole Pieces:</strong> The North and South poles of a powerful permanent horseshoe magnet are carved into cylindrical concave shapes.
          </li>
          <li>
            <strong>Cylindrical Soft Iron Core:</strong> A soft iron cylinder is mounted symmetrically between the concave pole pieces. Because soft iron has immense magnetic permeability (<InlineMath math="\mu_r \sim 1000" />), it draws in magnetic flux lines radially.
          </li>
          <li>
            <strong>Hairsprings / Phosphor-Bronze Suspension:</strong> The coil is suspended by a delicate phosphor-bronze strip or balanced between hairsprings that provide a precise mechanical restoring torque of torsional constant <InlineMath math="k" />.
          </li>
        </ul>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Why is a Radial Magnetic Field Essential?
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            In a standard uniform magnetic field, the torque on a coil is <InlineMath math="\tau = N I A B \sin\theta" />, where <InlineMath math="\theta" /> changes continuously as the coil rotates. This would produce a non-linear scale (<InlineMath math="I \propto \sin\theta" />) where scale divisions bunch up at large angles!
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            By combining concave pole pieces with a central cylindrical soft iron core, the magnetic field lines are forced to run strictly <strong>radially</strong> through the annular gap. Consequently, no matter what angle the coil turns to, the plane of the coil remains strictly parallel to the magnetic field lines at all deflections (<InlineMath math="\theta = 90^\circ" />, so <InlineMath math="\sin\theta \equiv 1" />)!
          </p>
          <p className="text-xs text-emerald-400 font-mono">
            Result: The deflecting torque remains constant at τ = NIAB at ALL deflections, creating a perfectly linear graduated scale!
          </p>
        </div>
      </section>

      {/* ── Section 03: Mathematical Formulation ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Detailed Step-by-Step Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 10.1: Working Equation and Sensitivities
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Write the deflecting magnetic torque.</strong>
              <br />
              Because the radial magnetic field ensures <InlineMath math="\sin\theta = 1" /> at all times:
            </p>
            <BlockMath math="\tau_{\text{def}} = N I A B" />

            <p>
              <strong>Step 2: Write the mechanical restoring torque.</strong>
              <br />
              As the coil rotates through angle <InlineMath math="\theta" />, the suspension hairspring winds up, generating an opposing restoring torque directly proportional to angular deflection:
            </p>
            <BlockMath math="\tau_{\text{rest}} = k \theta" />
            <p className="text-xs text-slate-400">
              where <InlineMath math="k" /> is the torsional spring constant (restoring torque per unit angular twist in <InlineMath math="\text{N}\cdot\text{m/rad}" />).
            </p>

            <p>
              <strong>Step 3: Establish steady equilibrium.</strong>
              <br />
              The coil comes to rest when deflecting torque equals restoring torque:
            </p>
            <BlockMath math="\tau_{\text{def}} = \tau_{\text{rest}} \implies N I A B = k \theta" />
            <p>
              Solving for the angular deflection <InlineMath math="\theta" />:
            </p>
            <BlockMath math="\theta = \left(\frac{N A B}{k}\right) I \implies \theta \propto I" />
            <p className="text-xs text-slate-300">
              The deflection <InlineMath math="\theta" /> is directly proportional to electric current <InlineMath math="I" />!
            </p>

            <p>
              <strong>Step 4: Define Current Sensitivity and Voltage Sensitivity.</strong>
              <br />
              • <strong>Current Sensitivity (<InlineMath math="S_i" />):</strong> The deflection produced per unit current:
            </p>
            <BlockMath math="S_i = \frac{\theta}{I} = \frac{N A B}{k} \quad (\text{rad/A or div/A})" />
            <p className="text-xs text-slate-300">
              • <strong>Voltage Sensitivity (<InlineMath math="S_v" />):</strong> The deflection produced per unit potential difference applied across the galvanometer of coil resistance <InlineMath math="G" />:
            </p>
            <BlockMath math="S_v = \frac{\theta}{V} = \frac{\theta}{I G} = \frac{S_i}{G} = \frac{N A B}{k G} \quad (\text{rad/V or div/V})" />
            <p className="text-xs text-slate-300">
              • <strong>Figure of Merit (<InlineMath math="K" />):</strong> The current required to produce unit deflection:
            </p>
            <BlockMath math="K = \frac{I}{\theta} = \frac{1}{S_i} = \frac{k}{N A B}" />
          </div>
        </div>
      </section>

      {/* ── Section 04: Meter Conversions (Ammeter & Voltmeter) ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Meter Conversion Engineering</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Converting a Galvanometer into an Ammeter and Voltmeter
        </h2>

        {/* Ammeter Conversion */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-emerald-400 font-heading">
            Derivation 10.2: Conversion into an Ammeter (Parallel Shunt S)
          </h3>
          <p className="text-sm text-slate-300">
            A galvanometer is a very delicate instrument: its coil burns out if a current exceeding full-scale deflection <InlineMath math="I_g" /> (<InlineMath math="\sim 1\text{ to } 10\text{ mA}" />) passes through it. Furthermore, its resistance <InlineMath math="G" /> (<InlineMath math="\sim 50\ \Omega" />) would perturb any circuit in which it is connected in series.
            <br />
            To measure large currents up to <InlineMath math="I" /> (<InlineMath math="\sim 10\text{ A}" />), we connect a <strong>very low resistance (shunt <InlineMath math="S" />)</strong> in <strong>parallel</strong> with the galvanometer.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              Because the galvanometer <InlineMath math="G" /> and shunt <InlineMath math="S" /> are in parallel, the potential difference across both branches must be identical:
            </p>
            <BlockMath math="V_G = V_S \implies I_g G = (I - I_g) S" />
            <p>
              Solving for the required shunt resistance <InlineMath math="S" />:
            </p>
            <BlockMath math="S = \frac{I_g G}{I - I_g}" />
            <p className="text-xs text-slate-300">
              The total equivalent resistance of the converted ammeter is:
            </p>
            <BlockMath math="R_A = \frac{G S}{G + S} \approx S \quad (\text{extremely small})" />
            <p className="text-xs text-emerald-400 font-mono">
              An ideal ammeter has zero internal resistance (R_A = 0) so that it causes zero voltage drop when inserted in series with a circuit.
            </p>
          </div>
        </div>

        {/* Voltmeter Conversion */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-cyan-400 font-heading">
            Derivation 10.3: Conversion into a Voltmeter (Series Multiplier R_s)
          </h3>
          <p className="text-sm text-slate-300">
            To measure a large potential difference <InlineMath math="V" /> across two circuit points without drawing significant current (which would drop the circuit voltage), we connect a <strong>very high resistance <InlineMath math="R_s" /></strong> in <strong>series</strong> with the galvanometer.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              When the meter measures full-scale voltage <InlineMath math="V" />, the safe full-scale current <InlineMath math="I_g" /> passes through the series combination:
            </p>
            <BlockMath math="V = I_g (G + R_s)" />
            <p>
              Dividing by <InlineMath math="I_g" /> and solving for <InlineMath math="R_s" />:
            </p>
            <BlockMath math="R_s = \frac{V}{I_g} - G" />
            <p className="text-xs text-slate-300">
              The total equivalent resistance of the converted voltmeter is:
            </p>
            <BlockMath math="R_V = G + R_s \approx R_s \quad (\text{extremely large})" />
            <p className="text-xs text-cyan-400 font-mono">
              An ideal voltmeter has infinite internal resistance (R_V = ∞) so that it draws zero current when connected in parallel across circuit components.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Gauge className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Galvanometer & Meter Conversion Bench
        </h2>
        <p className="text-sm text-slate-300">
          Use the interactive laboratory below to test all three operational modes: observe the radial field deflection in Mode 1, design a parallel shunt ammeter in Mode 2, and compute a series multiplier voltmeter in Mode 3.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <GalvanometerLab />
      </section>

      {/* ── Section 06: Physical Applications ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Technological Implementations of the d’Arsonval Movement
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. Analog Multimeters (VOM Meters)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Classical Simpson and Sanwa analog multimeters use a single moving-coil movement paired with a rotary multi-position switch. The switch connects precision wire-wound shunt resistors for ammeter ranges, series precision metal-film resistors for voltmeter ranges, and an internal battery for resistance (ohmmeter) measurements.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. Laser Galvanometer Scanners (Galvos)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Modern industrial laser marking, 3D printing (selective laser sintering), and biomedical optical coherence tomography (OCT) use specialized high-speed moving coil galvanometers. Tiny mirrors mounted directly to the coil shaft deflect high-power laser beams with micro-radian precision at frequencies exceeding 2 kHz.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps: The Sensitivity Paradox
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              The Famous Question: "Does Increasing Current Sensitivity Increase Voltage Sensitivity?"
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Suppose you double the number of turns in the coil (<InlineMath math="N' = 2N" />) to increase sensitivity.
              <br />
              • Current Sensitivity: <InlineMath math="S_i' = \frac{N' A B}{k} = \frac{2 N A B}{k} = 2 S_i" /> (It doubles!).
              <br />
              • But what happens to the coil resistance <InlineMath math="G" />?
              <br />
              Doubling the number of turns doubles the total length of copper wire in the coil! Since resistance is directly proportional to wire length (<InlineMath math="G \propto L_{\text{wire}}" />), the coil resistance also doubles: <InlineMath math="G' = 2G" />.
              <br />
              • The new Voltage Sensitivity is:
            </p>
            <BlockMath math="S_v' = \frac{S_i'}{G'} = \frac{2 S_i}{2 G} = \frac{S_i}{G} = S_v" />
            <p className="text-xs text-emerald-400 font-mono">
              The Voltage Sensitivity remains completely UNCHANGED! Increasing current sensitivity by increasing turn count does NOT increase voltage sensitivity.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Connecting an Ammeter in Parallel or a Voltmeter in Series
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              • <strong>Ammeter connected in parallel:</strong> Because an ammeter has nearly zero resistance (<InlineMath math="R_A \approx 0" />), connecting it in parallel creates a severe dead short-circuit across the power source, drawing catastrophic currents that burn out the meter and power supply!
              <br />
              • <strong>Voltmeter connected in series:</strong> Because a voltmeter has immense resistance (<InlineMath math="R_V \approx \infty" />), connecting it in series with a circuit drops the total current to near zero, stopping normal circuit operation (though the voltmeter itself safely reads the battery EMF).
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
          Work through these standard textbook examples to master moving-coil galvanometer sensitivities, ammeter shunt design with circuit loading analysis, and voltmeter multiplier calculations.
        </p>

        {/* Example 10.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 10.1 — Galvanometer Sensitivity, Figure of Merit & Turn-Doubling Invariance
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A moving-coil galvanometer has a rectangular coil with <InlineMath math="N = 120\text{ turns}" /> and area <InlineMath math="A = 6.00 \times 10^{-4}\text{ m}^2" />, suspended in a uniform radial magnetic field <InlineMath math="B = 0.250\text{ T}" />. The phosphor-bronze suspension fiber provides a torsional restoring constant <InlineMath math="k = 3.00 \times 10^{-6}\text{ N}\cdot\text{m/rad}" />. The coil resistance is <InlineMath math="G = 40.0\text{ }\Omega" />. Calculate:
              (a) the current sensitivity <InlineMath math="S_i" /> (in <InlineMath math="\text{rad/A}" />),
              (b) the figure of merit <InlineMath math="k_{\text{merit}}" /> of the instrument,
              (c) the voltage sensitivity <InlineMath math="S_v" /> (in <InlineMath math="\text{rad/V}" />), and
              (d) evaluate the effect on <InlineMath math="S_i" /> and <InlineMath math="S_v" /> if the number of turns <InlineMath math="N" /> is doubled using identical wire.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="N = 120" />, <InlineMath math="A = 6.00 \times 10^{-4}\text{ m}^2" />, <InlineMath math="B = 0.250\text{ T}" />, <InlineMath math="k = 3.00 \times 10^{-6}\text{ N}\cdot\text{m/rad}" />, <InlineMath math="G = 40.0\text{ }\Omega" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                In a radial magnetic field, deflecting torque is always <InlineMath math="\tau = N I A B" /> (independent of deflection angle).
                At equilibrium, deflecting torque equals restoring torque: <InlineMath math="k \theta = N I A B \implies \theta = \left(\frac{NAB}{k}\right) I" />.
                Current sensitivity is <InlineMath math="S_i = \frac{\theta}{I} = \frac{NAB}{k}" />.
                The figure of merit is current per unit deflection: <InlineMath math="k_{\text{merit}} = \frac{1}{S_i} = \frac{k}{NAB}" />.
                Voltage sensitivity is deflection per unit voltage: <InlineMath math="S_v = \frac{\theta}{V} = \frac{\theta}{I G} = \frac{S_i}{G} = \frac{NAB}{k G}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="S_i = \frac{NAB}{k}, \qquad k_{\text{merit}} = \frac{1}{S_i}, \qquad S_v = \frac{S_i}{G}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="NAB = 120 \times (6.00 \times 10^{-4}\text{ m}^2) \times (0.250\text{ T}) = 0.0180\text{ N}\cdot\text{m/A}" />
              <BlockMath math="S_i = \frac{0.0180\text{ N}\cdot\text{m/A}}{3.00 \times 10^{-6}\text{ N}\cdot\text{m/rad}} = 6000\text{ rad/A}" />
              <BlockMath math="k_{\text{merit}} = \frac{1}{6000\text{ rad/A}} \approx 1.667 \times 10^{-4}\text{ A/rad} = 0.167\text{ mA/rad}" />
              <BlockMath math="S_v = \frac{6000\text{ rad/A}}{40.0\text{ }\Omega} = 150\text{ rad/V}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Turn-Doubling Scaling
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                If the number of turns is doubled (<InlineMath math="N' = 2N" />), the current sensitivity doubles: <InlineMath math="S_i' = 2 S_i = 12{,}000\text{ rad/A}" />.
                However, doubling the turns using the same wire doubles the total length of the wire, thereby doubling the internal resistance: <InlineMath math="G' = 2G = 80.0\text{ }\Omega" />.
                Therefore, the new voltage sensitivity is:
              </p>
              <BlockMath math="S_v' = \frac{S_i'}{G'} = \frac{2 S_i}{2 G} = \frac{S_i}{G} = 150\text{ rad/V} \quad (\text{strictly unchanged!})" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Current Sensitivity: <InlineMath math="S_i = 6000\text{ rad/A}" /></div>
                <div>• Figure of Merit: <InlineMath math="k_{\text{merit}} = 1.67 \times 10^{-4}\text{ A/rad} = 0.167\text{ mA/rad}" /></div>
                <div>• Voltage Sensitivity: <InlineMath math="S_v = 150\text{ rad/V}" /></div>
                <div>• Turn Doubling: <InlineMath math="S_i" /> doubles, but <InlineMath math="S_v" /> remains invariant because <InlineMath math="G \propto N" />.</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                This is a cornerstone concept tested in the IISER Aptitude Test: an increase in current sensitivity does NOT automatically yield an increase in voltage sensitivity. Increasing <InlineMath math="S_v" /> requires strengthening <InlineMath math="B" /> or reducing torsional constant <InlineMath math="k" />, rather than merely adding more turns of resistive wire.
              </p>
            </div>
          </div>
        </div>

        {/* Example 10.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 10.2 — Ammeter Shunt Design & Circuit Insertion Loading Error
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A moving coil galvanometer has coil resistance <InlineMath math="G = 50.0\text{ }\Omega" /> and gives full-scale deflection for a current <InlineMath math="I_g = 2.50\text{ mA} = 2.50 \times 10^{-3}\text{ A}" />.
              (a) Calculate the resistance of the shunt <InlineMath math="S" /> required to convert it into an ammeter with full-scale range <InlineMath math="I_{\max} = 10.0\text{ A}" />.
              (b) Calculate the total equivalent resistance <InlineMath math="R_A" /> of the converted ammeter.
              (c) This ammeter is inserted into a test circuit consisting of a <InlineMath math="12.0\text{ V}" /> battery and a load resistor <InlineMath math="R_L = 4.00\text{ }\Omega" />. Calculate the true circuit current, the current measured by the ammeter, and the percentage insertion error.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="G = 50.0\text{ }\Omega" />, <InlineMath math="I_g = 2.50 \times 10^{-3}\text{ A}" />, <InlineMath math="I_{\max} = 10.0\text{ A}" />, <InlineMath math="\mathcal{E} = 12.0\text{ V}" />, <InlineMath math="R_L = 4.00\text{ }\Omega" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                To convert a galvanometer into an ammeter, a low-resistance shunt <InlineMath math="S" /> is connected in parallel with the coil.
                Because they are in parallel, the potential difference across the galvanometer equals that across the shunt: <InlineMath math="V_g = V_S \implies I_g G = (I - I_g) S \implies S = \frac{I_g G}{I - I_g}" />.
                The equivalent resistance is <InlineMath math="R_A = \frac{G S}{G + S}" />.
                When inserted into a circuit, the total circuit resistance becomes <InlineMath math="R_{\text{total}} = R_L + R_A" />, reducing the true current by a fractional loading error.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="S = \frac{I_g G}{I_{\max} - I_g}, \qquad R_A = \frac{G S}{G + S}, \qquad I_{\text{true}} = \frac{\mathcal{E}}{R_L}, \qquad I_{\text{meas}} = \frac{\mathcal{E}}{R_L + R_A}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="I_{\max} - I_g = 10.0\text{ A} - 0.00250\text{ A} = 9.9975\text{ A}" />
              <BlockMath math="S = \frac{(2.50 \times 10^{-3}\text{ A})(50.0\text{ }\Omega)}{9.9975\text{ A}} = \frac{0.125\text{ V}}{9.9975\text{ A}} \approx 0.012503\text{ }\Omega = 12.50\text{ m}\Omega" />
              <BlockMath math="R_A = \frac{(50.0\text{ }\Omega)(0.012503\text{ }\Omega)}{50.0\text{ }\Omega + 0.012503\text{ }\Omega} \approx 0.01250\text{ }\Omega = 12.50\text{ m}\Omega" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Loading Error
              </p>
              <BlockMath math="I_{\text{true}} = \frac{12.0\text{ V}}{4.00\text{ }\Omega} = 3.0000\text{ A}" />
              <BlockMath math="I_{\text{meas}} = \frac{12.0\text{ V}}{4.00\text{ }\Omega + 0.01250\text{ }\Omega} = \frac{12.0\text{ V}}{4.01250\text{ }\Omega} \approx 2.99065\text{ A}" />
              <BlockMath math="\text{Percentage Error} = \frac{I_{\text{true}} - I_{\text{meas}}}{I_{\text{true}}} \times 100\% = \frac{3.0000 - 2.99065}{3.0000} \times 100\% \approx 0.312\%" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Required Shunt Resistance: <InlineMath math="S \approx 0.01250\text{ }\Omega = 12.50\text{ m}\Omega" /></div>
                <div>• Equivalent Ammeter Resistance: <InlineMath math="R_A \approx 12.50\text{ m}\Omega" /></div>
                <div>• True Current vs Measured: <InlineMath math="I_{\text{true}} = 3.000\text{ A}" />, <InlineMath math="I_{\text{meas}} = 2.991\text{ A}" /></div>
                <div>• Circuit Insertion Error: <InlineMath math="\approx 0.31\%" /> (negligible perturbation)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that the shunt resistor carries <InlineMath math="9.9975\text{ A}" /> out of the total <InlineMath math="10.0\text{ A}" />—more than <InlineMath math="99.97\%" /> of the total current bypasses the delicate moving coil entirely, protecting it from thermal burnout while maintaining precise calibration.
              </p>
            </div>
          </div>
        </div>

        {/* Example 10.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 10.3 — Voltmeter Multiplier Design & Circuit Loading Attenuation
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> The same galvanometer (<InlineMath math="G = 50.0\text{ }\Omega, I_g = 2.50\text{ mA}" />) is to be converted into a voltmeter with a full-scale range of <InlineMath math="V_{\max} = 25.0\text{ V}" />.
              (a) Calculate the required series multiplier resistance <InlineMath math="R_s" />.
              (b) What is the total internal resistance <InlineMath math="R_V" /> of the voltmeter?
              (c) This voltmeter is used to measure the potential difference across a resistor <InlineMath math="R_2 = 2000\text{ }\Omega" /> in a series circuit where a <InlineMath math="20.0\text{ V}" /> source is connected across two equal series resistors <InlineMath math="R_1 = R_2 = 2000\text{ }\Omega" />. Calculate the true voltage, the voltage indicated by the voltmeter, and the loading error percentage.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="G = 50.0\text{ }\Omega" />, <InlineMath math="I_g = 2.50 \times 10^{-3}\text{ A}" />, <InlineMath math="V_{\max} = 25.0\text{ V}" />, circuit: <InlineMath math="\mathcal{E} = 20.0\text{ V}" />, <InlineMath math="R_1 = R_2 = 2000\text{ }\Omega" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                To convert a galvanometer into a voltmeter, a high multiplier resistor <InlineMath math="R_s" /> is connected in series with the coil.
                At full-scale voltage <InlineMath math="V_{\max}" />, the current through the meter must equal full-scale deflection current <InlineMath math="I_g" />:
                <BlockMath math="V_{\max} = I_g(G + R_s) \implies R_s = \frac{V_{\max}}{I_g} - G" />
                Total voltmeter resistance is <InlineMath math="R_V = G + R_s = \frac{V_{\max}}{I_g}" />.
                When connected in parallel across <InlineMath math="R_2" />, the meter draws current, reducing the equivalent resistance across the measured branch and attenuating the measured potential difference.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="R_V = \frac{V_{\max}}{I_g}, \qquad R_s = R_V - G" />
              <BlockMath math="R_p = \frac{R_2 R_V}{R_2 + R_V}, \qquad V_{\text{meas}} = \mathcal{E} \left( \frac{R_p}{R_1 + R_p} \right)" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="R_V = \frac{25.0\text{ V}}{2.50 \times 10^{-3}\text{ A}} = 10{,}000\text{ }\Omega = 10.0\text{ k}\Omega" />
              <BlockMath math="R_s = 10{,}000\text{ }\Omega - 50.0\text{ }\Omega = 9950\text{ }\Omega = 9.95\text{ k}\Omega" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Circuit Loading & Error
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                True unperturbed voltage across <InlineMath math="R_2" />:
              </p>
              <BlockMath math="V_{\text{true}} = 20.0\text{ V} \times \frac{2000\text{ }\Omega}{2000\text{ }\Omega + 2000\text{ }\Omega} = 10.00\text{ V}" />
              <p className="text-xs sm:text-sm text-slate-300">
                With voltmeter in parallel with <InlineMath math="R_2" />:
              </p>
              <BlockMath math="R_p = \frac{2000 \times 10{,}000}{2000 + 10{,}000} = \frac{20{,}000{,}000}{12{,}000}\text{ }\Omega = \frac{5000}{3}\text{ }\Omega \approx 1666.67\text{ }\Omega" />
              <BlockMath math="V_{\text{meas}} = 20.0\text{ V} \times \frac{1666.67\text{ }\Omega}{2000\text{ }\Omega + 1666.67\text{ }\Omega} = 20.0 \times \frac{1666.67}{3666.67} \approx 9.091\text{ V}" />
              <BlockMath math="\text{Percentage Error} = \frac{|10.00\text{ V} - 9.091\text{ V}|}{10.00\text{ V}} \times 100\% = \frac{0.909\text{ V}}{10.00\text{ V}} \times 100\% \approx 9.09\%" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Required Series Multiplier: <InlineMath math="R_s = 9950\text{ }\Omega = 9.95\text{ k}\Omega" /></div>
                <div>• Total Voltmeter Resistance: <InlineMath math="R_V = 10.0\text{ k}\Omega" /></div>
                <div>• True Voltage: <InlineMath math="V_{\text{true}} = 10.00\text{ V}" /></div>
                <div>• Indicated Meter Voltage: <InlineMath math="V_{\text{meas}} \approx 9.09\text{ V}" /> (under-reading by <InlineMath math="\approx 9.1\%" /> due to loading)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Because <InlineMath math="R_V = 10\text{ k}\Omega" /> is only <InlineMath math="5\times" /> larger than the load resistance (<InlineMath math="2\text{ k}\Omega" />), the voltmeter draws significant current away from the circuit, causing a severe <InlineMath math="9.1\%" /> measurement error. This demonstrates why laboratory voltmeters require exceptionally high input impedance (<InlineMath math="> 10\text{ M}\Omega" />) to avoid loading high-resistance circuits.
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
          Common Student Pitfalls
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "The soft iron core is used to make the galvanometer lighter."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> The cylindrical soft iron core is heavy. Its sole purposes are magnetic: (1) to concentrate magnetic flux lines because of its high permeability (<InlineMath math="\mu_r \gg 1" />), and (2) to shape the magnetic field into a strictly <em>radial</em> configuration in the cylindrical gap.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "An ammeter reads slightly higher current than the true circuit current."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> A real ammeter has a non-zero resistance <InlineMath math="R_A > 0" />. When inserted in series, the total circuit resistance increases (<InlineMath math="R_{\text{total}} = R + R_A" />), so the measured current <InlineMath math="I_{\text{meas}} = V / (R + R_A)" /> is always <strong>slightly less</strong> than the true unperturbed circuit current <InlineMath math="I_{\text{true}} = V / R" />!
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
          Module 10 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Galvanometer Deflection Law
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\theta = \left(\frac{N A B}{k}\right) I, \quad \tau_m = N I A B = k \theta" />
            </div>
            <p className="text-slate-400 text-[11px]">Strictly linear scale guaranteed by the radial magnetic field.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Sensitivities
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="S_i = \frac{N A B}{k}, \quad S_v = \frac{N A B}{k G} = \frac{S_i}{G}" />
            </div>
            <p className="text-slate-400 text-[11px]">Current sensitivity S_i and voltage sensitivity S_v.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Ammeter Shunt Resistance
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="S = \frac{I_g G}{I - I_g}, \quad R_A = \frac{G S}{G + S} \approx 0" />
            </div>
            <p className="text-slate-400 text-[11px]">Low parallel resistance bypassing the majority of line current.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Voltmeter Series Resistance
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="R_s = \frac{V}{I_g} - G, \quad R_V = G + R_s \approx \infty" />
            </div>
            <p className="text-slate-400 text-[11px]">High series resistance limiting meter draw to full-scale I_g.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
