import React from 'react';
import {
  ArrowRightLeft,
  Zap,
  Activity,
  Flame,
  ShieldCheck,
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  TrendingDown,
  Layers,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { TransformerLab } from './TransformerLab';

export const TransformerDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
          <span>Module 07</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 7</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Transformers & Long-Distance Power Transmission
        </h1>
        <p className="mt-3 text-slate-300 text-sm md:text-base max-w-2xl">
          Master the operational physics of the transformer, derive the transformation equations linking turns ratio, voltage, and current, investigate the 5 thermodynamic energy loss mechanisms in real cores, comprehend why steady DC destroys transformers, and explore how high-voltage AC transmission makes modern continental power grids possible.
        </p>
      </div>

      {/* SECTION 01: Physical Genesis & Operating Principle */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            01
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Physical Genesis & Mutual Induction Operating Principle
          </h2>
        </div>

        <p>
          A <strong>transformer</strong> is a static electromagnetic device designed to step up (increase) or step down (decrease) alternating voltages and currents without changing the electrical supply frequency (<InlineMath math="f" />). It operates strictly on the principle of <strong>Faraday’s Law of Mutual Electromagnetic Induction</strong>.
        </p>

        <p>
          Structurally, an ideal transformer consists of two separate, electrically insulated coils of copper wire wound around a continuous, closed ferromagnetic core possessing high magnetic permeability (<InlineMath math="\mu_r \gg 1" />):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase">1. Primary Coil (<InlineMath math="N_p" /> turns)</span>
            <p className="text-xs text-slate-300">
              Connected directly to the external alternating EMF source <InlineMath math="v_p(t) = V_{0p}\sin(\omega t)" />. The alternating current flowing through it sets up a time-varying magnetic flux <InlineMath math="\Phi(t)" /> confined almost entirely within the high-permeability iron core.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase">2. Secondary Coil (<InlineMath math="N_s" /> turns)</span>
            <p className="text-xs text-slate-300">
              Coupled to the primary coil purely through the mutual magnetic flux linkage of the core. As the flux oscillates, an induced EMF <InlineMath math="e_s(t)" /> appears across the secondary terminals, driving alternating current through the load impedance <InlineMath math="R_L" />.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-950/40 to-slate-900 p-4 rounded-xl border border-blue-500/30 text-xs md:text-sm space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <Lightbulb className="w-4 h-4" />
            Static Device Conservation Principle:
          </div>
          <p className="text-slate-300">
            A transformer contains no rotating or moving parts. There is <strong>no direct galvanic (electrical conduction) contact</strong> between the primary and secondary circuits; electrical energy is transferred entirely across space via the magnetic flux of the core!
          </p>
        </div>
      </section>

      {/* SECTION 02: Mathematical Derivation of Transformer Equations */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            02
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Mathematical Derivation of Master Transformer Laws
          </h2>
        </div>

        <p>
          Let <InlineMath math="\Phi(t)" /> be the instantaneous magnetic flux passing through each individual turn of both coils, assuming ideal flux confinement (zero leakage).
        </p>

        <p>
          By Faraday's law of induction, the back-EMF induced across the primary winding of <InlineMath math="N_p" /> turns is:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <BlockMath math="e_p = -N_p \frac{d\Phi}{dt}" />
        </div>

        <p>
          If the primary winding possesses negligible ohmic resistance (<InlineMath math="R_p \approx 0" />), Kirchhoff's loop rule applied to the primary circuit dictates that the applied voltage must exactly oppose the induced back-EMF:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <BlockMath math="v_p = -e_p = N_p \frac{d\Phi}{dt}" />
        </div>

        <p>
          Similarly, the magnetic flux passing through each turn of the secondary winding is identical. The induced EMF across the secondary coil of <InlineMath math="N_s" /> turns is:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <BlockMath math="e_s = -N_s \frac{d\Phi}{dt} \implies v_s = N_s \frac{d\Phi}{dt}" />
        </div>

        <p>
          Dividing the secondary voltage equation by the primary voltage equation yields the fundamental <strong>Voltage Transformation Ratio</strong>:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-amber-500/30 text-center space-y-2">
          <span className="text-xs uppercase font-bold text-amber-400">Voltage Transformation Law</span>
          <BlockMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = k" />
        </div>

        <h3 className="text-lg font-bold text-white pt-2">
          Current Relation from Conservation of Energy
        </h3>
        <p className="text-sm text-slate-300">
          For an <strong>ideal transformer</strong> (100% efficiency, <InlineMath math="\eta = 1.0" />), no electrical energy is converted into heat or radiated away. Power input to the primary must identically equal power output from the secondary:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
          <BlockMath math="P_{\text{in}} = P_{\text{out}} \iff V_p I_p \cos\phi_p = V_s I_s \cos\phi_s" />
          <p className="text-xs text-slate-300">
            For resistive loads where power factor is unity, or assuming identical phase angles:
          </p>
          <BlockMath math="V_p I_p = V_s I_s \iff \frac{I_p}{I_s} = \frac{V_s}{V_p} = \frac{N_s}{N_p} = k" />
        </div>

        <div className="bg-gradient-to-r from-amber-950/40 to-slate-900 p-6 rounded-xl border border-amber-500/40 text-center space-y-2">
          <span className="text-xs text-amber-400 uppercase font-bold tracking-wider">
            Combined Master Transformer Equation
          </span>
          <BlockMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} = k" />
        </div>

        <h3 className="text-lg font-bold text-white pt-2">
          Impedance Transformation (Reflected Resistance)
        </h3>
        <p className="text-sm text-slate-300">
          If a load resistance <InlineMath math="R_L" /> is connected across the secondary terminals, <InlineMath math="V_s = I_s R_L" />. The effective resistance <InlineMath math="R_p" /> seen by the primary source is:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center space-y-2">
          <BlockMath math="R_p = \frac{V_p}{I_p} = \frac{V_s / k}{k I_s} = \frac{1}{k^2} \left(\frac{V_s}{I_s}\right) = \frac{R_L}{k^2} = \left(\frac{N_p}{N_s}\right)^2 R_L" />
          <p className="text-xs text-slate-400">
            This impedance matching property is widely exploited in audio amplifiers and RF transmission systems to maximize power transfer!
          </p>
        </div>
      </section>

      {/* SECTION 03: Step-Up vs Step-Down Regimes */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            03
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Step-Up vs. Step-Down Transformers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Step-Up Card */}
          <div className="bg-slate-900/90 p-5 rounded-xl border border-red-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-red-400 uppercase tracking-wide">
                Step-Up Transformer (<InlineMath math="k > 1" />)
              </span>
              <span className="text-xs font-mono bg-red-950/60 px-2 py-0.5 rounded text-red-300 border border-red-500/30">
                <InlineMath math="N_s > N_p" />
              </span>
            </div>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                <span><strong>Voltage:</strong> Stepped up (<InlineMath math="V_s > V_p" />).</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                <span><strong>Current:</strong> Stepped down proportionally (<InlineMath math="I_s < I_p" />).</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                <span><strong>Wire Gauge:</strong> Primary carries high current <InlineMath math="\to" /> <strong>thick wire</strong>. Secondary carries low current <InlineMath math="\to" /> <strong>thin wire</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                <span><strong>Application:</strong> Generating stations (<InlineMath math="11\text{ kV} \to 220\text{ kV} / 400\text{ kV}" />) for long-distance grid transmission.</span>
              </li>
            </ul>
          </div>

          {/* Step-Down Card */}
          <div className="bg-slate-900/90 p-5 rounded-xl border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400 uppercase tracking-wide">
                Step-Down Transformer (<InlineMath math="k < 1" />)
              </span>
              <span className="text-xs font-mono bg-emerald-950/60 px-2 py-0.5 rounded text-emerald-300 border border-emerald-500/30">
                <InlineMath math="N_s < N_p" />
              </span>
            </div>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Voltage:</strong> Stepped down (<InlineMath math="V_s < V_p" />).</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Current:</strong> Stepped up proportionally (<InlineMath math="I_s > I_p" />).</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Wire Gauge:</strong> Primary carries low current <InlineMath math="\to" /> <strong>thin wire</strong>. Secondary carries high current <InlineMath math="\to" /> <strong>thick wire</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Application:</strong> Substation distribution (<InlineMath math="11\text{ kV} \to 230\text{ V}" />), smartphone chargers, electric arc welding.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 04: The 5 Practical Energy Loss Mechanisms */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            04
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The 5 Practical Energy Loss Mechanisms & Engineering Mitigations
          </h2>
        </div>

        <p>
          In practical transformers, operating efficiencies range from <InlineMath math="90\%" /> to <InlineMath math="99\%" />. The <InlineMath math="1\%" /> to <InlineMath math="10\%" /> energy loss is dissipated into heat through five distinct physical mechanisms:
        </p>

        <div className="space-y-3">
          {/* Loss 1 */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase">1. Copper Loss (Ohmic <InlineMath math="I^2 R" /> Loss)</span>
              <span className="text-[11px] font-mono text-slate-400">Windings</span>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Origin:</strong> Electrical resistance of copper wire coils dissipates Joule heat <InlineMath math="P_{\text{cu}} = I_p^2 R_p + I_s^2 R_s" />.
            </p>
            <p className="text-xs text-emerald-400">
              <strong>Engineering Mitigation:</strong> Use thick, low-resistance copper conductors for the high-current winding (primary in step-up, secondary in step-down).
            </p>
          </div>

          {/* Loss 2 */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 uppercase">2. Iron Core Eddy Current Loss</span>
              <span className="text-[11px] font-mono text-slate-400">Core</span>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Origin:</strong> The alternating magnetic flux induces closed circular electric currents within the conducting bulk iron core, dissipating energy proportional to <InlineMath math="P_e \propto f^2 B_{\max}^2 t^2 / \rho" />, where <InlineMath math="t" /> is core thickness.
            </p>
            <p className="text-xs text-emerald-400">
              <strong>Engineering Mitigation:</strong> Construct the core not from a solid iron block, but from thin <strong>laminated sheets of silicon steel</strong> insulated from each other by varnish or oxide coating. This breaks up macroscopic eddy loops, drastically shrinking loop radius and reducing losses by <InlineMath math="t^2" />.
            </p>
          </div>

          {/* Loss 3 */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-400 uppercase">3. Hysteresis Loss</span>
              <span className="text-[11px] font-mono text-slate-400">Core</span>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Origin:</strong> The alternating magnetic field continually flips magnetic domains in the iron core back and forth 50 times per second. Energy dissipated per cycle equals the area enclosed by the B-H hysteresis loop (<InlineMath math="\oint B\,dH" />).
            </p>
            <p className="text-xs text-emerald-400">
              <strong>Engineering Mitigation:</strong> Use <strong>soft iron or cold-rolled silicon steel</strong> having high magnetic permeability and a very narrow hysteresis loop area.
            </p>
          </div>

          {/* Loss 4 */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase">4. Flux Leakage Loss</span>
              <span className="text-[11px] font-mono text-slate-400">Coupling</span>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Origin:</strong> Some magnetic flux lines pass through the surrounding air rather than linking both coils, lowering coupling coefficient <InlineMath math="k_{\text{coupling}} < 1.0" />.
            </p>
            <p className="text-xs text-emerald-400">
              <strong>Engineering Mitigation:</strong> Wind secondary coil directly over the primary coil (concentric winding) on a closed-shell ferromagnetic core.
            </p>
          </div>

          {/* Loss 5 */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-400 uppercase">5. Magnetostriction & Acoustic Hum</span>
              <span className="text-[11px] font-mono text-slate-400">Acoustic</span>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Origin:</strong> Ferromagnetic domains physically change shape and dimension slightly during alternating magnetization, causing mechanical vibrations and acoustic humming at twice the line frequency (<InlineMath math="2f = 100\text{ Hz}" />).
            </p>
            <p className="text-xs text-emerald-400">
              <strong>Engineering Mitigation:</strong> Rigid clamping of core laminations and acoustic dampening enclosure.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05: Virtual Laboratory Simulator */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            05
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Interactive Virtual Physics Laboratory
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          Experiment with turns ratio, observe mutual magnetic flux in the core, toggle core laminations to inspect eddy current losses, and inspect long-distance high-voltage transmission efficiency:
        </p>

        <TransformerLab />
      </section>

      {/* SECTION 06: Why Transformers Cannot Operate on Steady DC */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            06
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Why Transformers Cannot Operate on Steady Direct Current (DC)
          </h2>
        </div>

        <p>
          A canonical question in IISER IAT and JEE Advanced asks: <em>"What happens if a transformer's primary winding is connected to a steady DC battery?"</em>
        </p>

        <div className="bg-red-950/20 border border-red-500/40 p-5 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-sm uppercase">
            <AlertTriangle className="w-5 h-5" />
            Two Catastrophic Physical Failures on Steady DC:
          </div>
          
          <div className="space-y-2 text-xs md:text-sm text-slate-300">
            <div>
              <strong className="text-white">1. Zero Secondary Output (<InlineMath math="V_s = 0" />):</strong>
              <p className="mt-0.5">
                On steady DC, current is constant <InlineMath math="\implies" /> magnetic flux <InlineMath math="\Phi" /> in the iron core is static and unchanging. Because <InlineMath math="\frac{d\Phi}{dt} = 0" />, by Faraday’s law:
              </p>
              <div className="text-center font-mono text-red-300 my-1">
                <InlineMath math="e_s = -N_s \frac{d\Phi}{dt} = 0\text{ V}" />
              </div>
              <p>The secondary output voltage is identically zero. The transformer fails completely to transfer power.</p>
            </div>

            <div className="pt-2 border-t border-red-500/20">
              <strong className="text-white">2. Catastrophic Thermal Burnout of Primary Coil:</strong>
              <p className="mt-0.5">
                On alternating current (AC), the primary current is throttled by massive inductive reactance (<InlineMath math="X_L = \omega L" />) and back-EMF (<InlineMath math="e_p \approx v_p" />).
              </p>
              <p className="mt-0.5">
                On steady DC, <InlineMath math="\omega = 0 \implies X_L = 0" /> and back-EMF is zero (<InlineMath math="e_p = 0" />). The only limit on current is the tiny ohmic resistance of the copper winding (<InlineMath math="R_p \approx 0.1\,\Omega" />).
              </p>
              <div className="text-center font-mono text-red-300 my-1">
                <InlineMath math="I_p = \frac{V_{\text{DC}}}{R_p} = \frac{220\text{ V}}{0.1\,\Omega} = 2200\text{ A}!" />
              </div>
              <p className="text-red-300 font-semibold">
                This colossal current produces tremendous Joule heating (<InlineMath math="I^2 R" />), instantly vaporizing the lacquer insulation, causing violent short-circuiting and catastrophic coil fire!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: Power Grid Transmission Physics */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            07
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            High-Voltage Electrical Grid Transmission Physics
          </h2>
        </div>

        <p>
          Why do power stations step up electricity to <InlineMath math="220\text{ kV}" /> or <InlineMath math="400\text{ kV}" /> before sending it across transmission lines over hundreds of kilometers?
        </p>

        <p>
          Let a power plant transmit electric power <InlineMath math="P" /> to a distant city over transmission lines of total round-trip cable resistance <InlineMath math="R_{\text{line}}" />. If transmitted at voltage <InlineMath math="V" />:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
          <p className="text-xs text-slate-300">
            The transmission line current is inversely proportional to voltage:
          </p>
          <BlockMath math="I = \frac{P}{V}" />
          <p className="text-xs text-slate-300">
            The power lost as thermal Joule dissipation in the transmission cables is:
          </p>
          <div className="text-center bg-slate-950 p-3 rounded-lg border border-amber-500/40">
            <BlockMath math="P_{\text{loss}} = I^2 R_{\text{line}} = \left(\frac{P}{V}\right)^2 R_{\text{line}} = \frac{P^2 R_{\text{line}}}{V^2}" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 p-4 rounded-xl border border-emerald-500/40 space-y-2 text-xs md:text-sm">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <CheckCircle2 className="w-4 h-4" />
            The Inverse-Square Scaling Law of Power Transmission:
          </div>
          <BlockMath math="P_{\text{loss}} \propto \frac{1}{V^2}" />
          <p className="text-slate-300">
            If transmission voltage <InlineMath math="V" /> is stepped up by a factor of <InlineMath math="100\times" /> (e.g. from <InlineMath math="2.2\text{ kV}" /> to <InlineMath math="220\text{ kV}" />):
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-300">
            <li>Line current <InlineMath math="I" /> decreases by <InlineMath math="100\times" /> (<InlineMath math="I \to I/100" />).</li>
            <li>Cable Joule heating loss <InlineMath math="P_{\text{loss}}" /> plummets by <InlineMath math="100^2 = 10,000\times" />!</li>
            <li>Voltage drop across lines <InlineMath math="\Delta V = I R_{\text{line}}" /> drops by <InlineMath math="100\times" />.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 08: 3 Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            08
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Master Solved Teaching Examples (IISER IAT Benchmarks)
          </h2>
        </div>

        {/* EXAMPLE 7.1 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 7.1
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Smartphone Charger Step-Down Transformer
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A smartphone fast charger utilizes an ideal step-down transformer to step down <InlineMath math="220\text{ V}" /> AC mains down to <InlineMath math="11\text{ V}" /> AC to power the charging circuit. The primary coil has <InlineMath math="N_p = 1000\text{ turns}" />. When delivering an output current of <InlineMath math="I_s = 2.0\text{ A}" /> to the phone: (a) find the number of secondary turns <InlineMath math="N_s" />, (b) find the current drawn from the mains line <InlineMath math="I_p" />, and (c) calculate the power transferred.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="V_p = 220\text{ V}" /></div>
                <div><InlineMath math="V_s = 11\text{ V}" /></div>
                <div><InlineMath math="N_p = 1000" /></div>
                <div><InlineMath math="I_s = 2.0\text{ A}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Apply the transformer turns-voltage relation <InlineMath math="V_s / V_p = N_s / N_p = k" /> and the ideal transformer current-voltage conservation law <InlineMath math="V_p I_p = V_s I_s" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="N_s = N_p \left(\frac{V_s}{V_p}\right),\quad I_p = I_s \left(\frac{V_s}{V_p}\right),\quad P = V_s I_s = V_p I_p" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="k = \frac{11\text{ V}}{220\text{ V}} = \frac{1}{20} = 0.05" />
                <BlockMath math="N_s = 1000 \times \frac{1}{20} = 50\text{ turns}" />
                <BlockMath math="I_p = 2.0\text{ A} \times \frac{1}{20} = 0.10\text{ A} = 100\text{ mA}" />
                <BlockMath math="P = (11\text{ V})(2.0\text{ A}) = 22\text{ W}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Arithmetic & Power Conservation Check</span>
              <p className="text-slate-300 mt-1">
                Primary input power check: <InlineMath math="P_{\text{in}} = V_p I_p = (220\text{ V})(0.10\text{ A}) = 22\text{ W}" />. Output power <InlineMath math="P_{\text{out}} = 22\text{ W}" />. <InlineMath math="P_{\text{in}} = P_{\text{out}}" /> confirms conservation of energy.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="N_s = 50\text{ turns}" /></div>
                <div><InlineMath math="I_p = 0.10\text{ A}" /></div>
                <div><InlineMath math="P = 22\text{ W}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                The transformer steps down voltage by a factor of 20, which simultaneously steps up current by a factor of 20. The primary draws only 100 mA from the wall outlet, even though the phone receives 2000 mA!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 7.2 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 7.2
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Real Transformer with 90% Efficiency
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A non-ideal step-down transformer connected to a <InlineMath math="220\text{ V}" /> line delivers power to a <InlineMath math="110\text{ V}, 550\text{ W}" /> electric heater. If the overall operating efficiency of the transformer is <InlineMath math="\eta = 90\%" />, calculate: (a) the secondary current <InlineMath math="I_s" />, (b) the primary current <InlineMath math="I_p" />, and (c) the rate of thermal energy dissipated as waste heat inside the transformer core and coils.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="V_p = 220\text{ V}" /></div>
                <div><InlineMath math="V_s = 110\text{ V}" /></div>
                <div><InlineMath math="P_{\text{out}} = 550\text{ W}" /></div>
                <div><InlineMath math="\eta = 90\% = 0.90" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Efficiency is defined as <InlineMath math="\eta = P_{\text{out}} / P_{\text{in}}" />. Output power is <InlineMath math="P_{\text{out}} = V_s I_s" />. Input power is <InlineMath math="P_{\text{in}} = V_p I_p" />. Rate of heat dissipation is <InlineMath math="P_{\text{loss}} = P_{\text{in}} - P_{\text{out}}" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="I_s = \frac{P_{\text{out}}}{V_s},\quad P_{\text{in}} = \frac{P_{\text{out}}}{\eta},\quad I_p = \frac{P_{\text{in}}}{V_p},\quad P_{\text{loss}} = P_{\text{in}} - P_{\text{out}}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="I_s = \frac{550\text{ W}}{110\text{ V}} = 5.0\text{ A}" />
                <BlockMath math="P_{\text{in}} = \frac{550\text{ W}}{0.90} = 611.11\text{ W}" />
                <BlockMath math="I_p = \frac{611.11\text{ W}}{220\text{ V}} \approx 2.78\text{ A}" />
                <BlockMath math="P_{\text{loss}} = 611.11\text{ W} - 550\text{ W} = 61.11\text{ W}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Arithmetic Verification</span>
              <p className="text-slate-300 mt-1">
                If the transformer were ideal (<InlineMath math="100\%" />), primary current would be <InlineMath math="550 / 220 = 2.50\text{ A}" />. Due to the <InlineMath math="10\%" /> internal loss, primary current increases to <InlineMath math="2.50 / 0.90 = 2.78\text{ A}" />. Exactly correct.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="I_s = 5.0\text{ A}" /></div>
                <div><InlineMath math="I_p = 2.78\text{ A}" /></div>
                <div><InlineMath math="P_{\text{loss}} = 61.1\text{ W}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                The primary source must supply <InlineMath math="611.1\text{ W}" /> of total power. While <InlineMath math="550\text{ W}" /> heats the secondary appliance, <InlineMath math="61.1\text{ W}" /> is converted into waste heat in the iron core and copper windings, which is why commercial transformers require cooling oil and cooling fins!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 7.3 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 7.3
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Long-Distance Grid Transmission Optimization
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A hydroelectric plant generates <InlineMath math="500\text{ kW}" /> of electric power to be transmitted to a city over a transmission line of total resistance <InlineMath math="R_{\text{line}} = 10\,\Omega" />. Compare the power lost as heat in the transmission lines and the percentage loss if the power is transmitted at: (a) low voltage <InlineMath math="V_1 = 250\text{ V}" />, and (b) high voltage <InlineMath math="V_2 = 25\text{ kV}" /> via a step-up transformer.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="P = 500\text{ kW} = 5 \times 10^5\text{ W}" /></div>
                <div><InlineMath math="R_{\text{line}} = 10\,\Omega" /></div>
                <div><InlineMath math="V_1 = 250\text{ V}" /></div>
                <div><InlineMath math="V_2 = 25\text{ kV} = 25000\text{ V}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Calculate line current <InlineMath math="I = P / V" /> in each case, then calculate Joule dissipation in the transmission cables <InlineMath math="P_{\text{loss}} = I^2 R_{\text{line}}" /> and percentage loss <InlineMath math="\% = (P_{\text{loss}} / P) \times 100" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="I_1 = \frac{P}{V_1},\quad P_{\text{loss},1} = I_1^2 R_{\text{line}}" />
                <BlockMath math="I_2 = \frac{P}{V_2},\quad P_{\text{loss},2} = I_2^2 R_{\text{line}}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <p className="text-xs text-amber-300 font-semibold">Case A: Transmission at 250 V:</p>
                <BlockMath math="I_1 = \frac{500000\text{ W}}{250\text{ V}} = 2000\text{ A}" />
                <BlockMath math="P_{\text{loss},1} = (2000\text{ A})^2 \times 10\,\Omega = 4 \times 10^6 \times 10 = 40,000,000\text{ W} = 40\text{ MW}!" />
                <BlockMath math="\text{Percentage Loss} = \frac{40000\text{ kW}}{500\text{ kW}} \times 100 = 8000\%!" />

                <p className="text-xs text-emerald-300 font-semibold pt-1">Case B: Transmission at 25 kV (100× Voltage):</p>
                <BlockMath math="I_2 = \frac{500000\text{ W}}{25000\text{ V}} = 20\text{ A}" />
                <BlockMath math="P_{\text{loss},2} = (20\text{ A})^2 \times 10\,\Omega = 400 \times 10 = 4000\text{ W} = 4.0\text{ kW}" />
                <BlockMath math="\text{Percentage Loss} = \frac{4.0\text{ kW}}{500\text{ kW}} \times 100 = 0.80\%!" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Scaling Verification</span>
              <p className="text-slate-300 mt-1">
                Ratio of line losses: <InlineMath math="P_{\text{loss},1} / P_{\text{loss},2} = 40,000\text{ kW} / 4\text{ kW} = 10,000 = (V_2 / V_1)^2 = 100^2" />. Confirms the inverse-square law perfectly.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="P_{\text{loss}} (250\text{ V}) = 40\text{ MW (8000\% — impossible)}" /></div>
                <div><InlineMath math="P_{\text{loss}} (25\text{ kV}) = 4.0\text{ kW (0.80\% loss)}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                At 250 V, transmitting 500 kW is physically impossible because the required 2000 A current would generate 40 MW of heat, instantly melting the cables. By stepping up voltage 100-fold to 25 kV, current plummets to just 20 A, and transmission line losses drop to a negligible 0.8%, preserving 99.2% of generated power!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: The IISER IAT Trap Door */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm border border-red-500/30">
            09
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The IISER IAT Trap Door: Subtle Conceptual Hazards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 1: "A Step-Up Transformer Multiplies Power"
            </div>
            <p className="text-xs text-slate-300">
              Novices incorrectly believe stepping up voltage creates free energy. <strong>A transformer never creates power!</strong> In an ideal transformer, <InlineMath math="P_s = P_p" />; in a real transformer, <InlineMath math="P_s < P_p" />. Voltage is amplified solely by sacrificing current in exact inverse proportion.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 2: Connecting DC to a Transformer
            </div>
            <p className="text-xs text-slate-300">
              Exam questions present a transformer with <InlineMath math="N_p = 100, N_s = 500" /> connected to a <InlineMath math="12\text{ V}" /> DC battery and ask for secondary voltage. Many calculate <InlineMath math="12 \times 5 = 60\text{ V}" />. The correct answer is <strong>0 V</strong>, and the primary coil burns out immediately due to zero back-EMF!
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 3: Eddy Current Loss Proportionality
            </div>
            <p className="text-xs text-slate-300">
              Remember that eddy current power loss depends on the <strong>square of the lamination thickness (<InlineMath math="t^2" />)</strong>: <InlineMath math="P_e \propto t^2" />. If core laminations are made 10 times thinner, eddy current losses decrease by a factor of <InlineMath math="100\times" />!
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 4: Line Loss Formula Misapplication
            </div>
            <p className="text-xs text-slate-300">
              Students sometimes mistakenly calculate line loss as <InlineMath math="V_{\text{line}}^2 / R_{\text{line}}" /> where <InlineMath math="V_{\text{line}}" /> is the 220 kV transmission voltage. That would mean higher voltage causes <em>more</em> loss! That formula is valid only across the load. Across the transmission line cables, the voltage drop is <InlineMath math="\Delta V = I R_{\text{line}} \ll V" />, so the correct loss formula is <InlineMath math="I^2 R_{\text{line}}" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Chapter 21 Grand Epistemological Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            10
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Chapter 21 Grand Epistemological Synthesis & Master Directory
          </h2>
        </div>

        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="text-sm text-slate-300">
            You have now mastered all seven pillars of Alternating Current for the IISER Aptitude Test (IAT):
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold uppercase">1. Resistor (M01)</span>
              <p className="text-slate-300">
                Current and voltage in phase (<InlineMath math="\phi = 0" />). <InlineMath math="P_{\text{avg}} = I_{\text{rms}}^2 R" />. RMS heating value <InlineMath math="I_{\text{rms}} = I_0 / \sqrt{2}" />.
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-cyan-400 font-bold uppercase">2. Phasors (M02)</span>
              <p className="text-slate-300">
                Rotating vectors with angular frequency <InlineMath math="\omega" />. Vertical projections yield instantaneous values. Vector addition solves coupled circuits.
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-emerald-400 font-bold uppercase">3. Inductor (M03)</span>
              <p className="text-slate-300">
                Current lags voltage by <InlineMath math="\pi/2" /> (<InlineMath math="90^\circ" />). <InlineMath math="X_L = \omega L" />. Average power is zero (<InlineMath math="P_{\text{avg}} = 0" />).
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-purple-400 font-bold uppercase">4. Capacitor (M04)</span>
              <p className="text-slate-300">
                Current leads voltage by <InlineMath math="\pi/2" /> (<InlineMath math="90^\circ" />). <InlineMath math="X_C = 1/(\omega C)" />. Average power is zero (<InlineMath math="P_{\text{avg}} = 0" />).
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-yellow-400 font-bold uppercase">5. Series LCR (M05)</span>
              <p className="text-slate-300">
                Impedance <InlineMath math="Z = \sqrt{R^2 + (X_L - X_C)^2}" />. Resonance at <InlineMath math="\omega_0 = 1/\sqrt{LC}" /> where <InlineMath math="Z_{\min} = R" /> and <InlineMath math="Q = \frac{\omega_0 L}{R}" />.
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-red-400 font-bold uppercase">6. Power & Power Factor (M06)</span>
              <p className="text-slate-300">
                <InlineMath math="P = V I \cos\phi" />. Power triangle <InlineMath math="S^2 = P^2 + Q^2" />. Wattless current <InlineMath math="I_w = I\sin\phi" />. Shunt capacitor correction.
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5 md:col-span-2">
              <span className="text-indigo-400 font-bold uppercase">7. Transformers (M07)</span>
              <p className="text-slate-300">
                Mutual induction in laminated iron core: <InlineMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} = k" />. High-voltage grid transmission reduces cable Joule heating via <InlineMath math="P_{\text{loss}} \propto 1/V^2" />.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
