import React from 'react';
import { Sparkles, AlertTriangle, CheckCircle2, BookOpen, Layers, Compass, Eye, ShieldAlert, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PhotoelectricTubeLab } from './PhotoelectricTubeLab';

export const PhotoelectricDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-white/90 leading-relaxed">
      {/* ─── MODULE BANNER ──────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1029] via-[#050716] to-[#0a1535] p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Module 02 • Core Phenomenon
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Photoelectric Effect — How Light Ejects Electrons from Matter
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-3xl leading-relaxed">
            Trace the historical discoveries of Hertz, Hallwachs, and Lenard, dissect the classic evacuated quartz-tube apparatus, define photocurrent, distinguish electron count from kinetic energy, and formalize the threshold frequency and stopping potential.
          </p>
        </div>
      </div>

      {/* ─── SECTION 01: HISTORICAL DISCOVERY ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
          <Compass className="w-4 h-4" />
          <span>Section 01 • Physical Intuition & The Surprise to Classical Physics</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          A Spark in the Dark: From Hertz to Hallwachs
        </h3>
        <p>
          In 1887, while performing experiments to generate electromagnetic waves and confirm Maxwell’s wave theory, <strong>Heinrich Hertz</strong> noticed a curious secondary effect: high-voltage electric sparks across the detector spark gap occurred far more readily when the metal spark gap was illuminated by ultraviolet light from an arc lamp.
        </p>
        <p>
          Shortly thereafter (1888), <strong>Wilhelm Hallwachs</strong> investigated this further using an electroscope connected to a polished zinc plate:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
            <span className="text-xs font-mono uppercase font-bold text-rose-400">Observation A</span>
            <p className="text-xs text-white/70">
              A <strong>negatively charged</strong> zinc plate rapidly loses its charge when illuminated by an ultraviolet beam.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
            <span className="text-xs font-mono uppercase font-bold text-amber-400">Observation B</span>
            <p className="text-xs text-white/70">
              An <strong>uncharged</strong> zinc plate becomes positively charged when illuminated by UV light.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
            <span className="text-xs font-mono uppercase font-bold text-emerald-400">Observation C</span>
            <p className="text-xs text-white/70">
              A <strong>positively charged</strong> zinc plate experiences an increase in positive potential upon UV illumination.
            </p>
          </div>
        </div>
        <p className="text-sm text-white/80">
          These observations conclusively indicated that negatively charged particles (subsequently identified by J.J. Thomson in 1897 as <strong>electrons</strong>) were being ejected from the metal surface under the action of light. The phenomenon was named the <strong>Photoelectric Effect</strong>, and the ejected electrons were designated <strong>photoelectrons</strong>.
        </p>
      </section>

      {/* ─── SECTION 02: EXPERIMENTAL ARRANGEMENT ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Basic Experimental Apparatus</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Dissecting the Evacuated Quartz Tube Setup
        </h3>
        <p>
          Between 1899 and 1902, <strong>Philipp Lenard</strong> redesigned the apparatus to study the phenomenon under rigorous, evacuated laboratory conditions. The standard laboratory setup consists of:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 1. Evacuated Glass Tube & Quartz Window
            </h4>
            <p className="text-xs text-white/70">
              The entire apparatus is enclosed in an evacuated glass envelope to prevent emitted photoelectrons from colliding with air molecules. A <strong>quartz window</strong> permits transmission of ultraviolet radiation (ordinary glass absorbs UV rays).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 2. Photosensitive Cathode (Emitter C)
            </h4>
            <p className="text-xs text-white/70">
              A metallic plate coated with a photosensitive substance (e.g. alkali metals like Cs, K for visible light, or Zn, Cu for UV light). When light strikes C, photoelectrons are liberated.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 3. Collector Anode (Plate A)
            </h4>
            <p className="text-xs text-white/70">
              A metallic plate placed opposite the cathode to collect emitted electrons, completing the electrical circuit.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-purple-300 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 4. Commutator & Variable DC Supply
            </h4>
            <p className="text-xs text-white/70">
              A reversing commutator allows the experimenter to make collector plate A either positive (accelerating) or negative (retarding) with respect to cathode C, monitored by a voltmeter and microammeter.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 03: CURRENT VS ENERGY ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 03 • Photoelectric Current vs. Electron Energy</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Distinguishing "How Many" from "How Energetic"
        </h3>
        <p>
          A vital conceptual distinction in modern physics is the difference between <strong>electron emission rate</strong> and <strong>electron kinetic energy</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
            <span className="text-xs font-mono uppercase font-bold text-cyan-400">Quantity of Emission</span>
            <h4 className="text-base font-bold text-white">Photocurrent (<InlineMath math="I_{\text{photo}}" />)</h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Photocurrent is the total electric charge collected per second: <InlineMath math="I = \frac{dq}{dt} = e \cdot \dot{N}_e" />.
            </p>
            <p className="text-xs text-white/70">
              It measures <strong>how many photoelectrons</strong> reach the collector per second. It scales directly with the number of incident photons (beam intensity).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-purple-950/20 border border-purple-500/20 space-y-2">
            <span className="text-xs font-mono uppercase font-bold text-purple-400">Quality of Emission</span>
            <h4 className="text-base font-bold text-white">Maximum Kinetic Energy (<InlineMath math="K_{\max}" />)</h4>
            <p className="text-xs text-white/70 leading-relaxed">
              <InlineMath math="K_{\max} = \frac{1}{2}m_e v_{\max}^2" /> is the kinetic energy possessed by the fastest emitted electron.
            </p>
            <p className="text-xs text-white/70">
              It measures <strong>how energetic each individual electron is</strong>. It depends solely on the energy of the incident photon (<InlineMath math="hf" />) and the material work function (<InlineMath math="\phi" />), completely independent of beam intensity!
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 04: THRESHOLD FREQUENCY ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 04 • The Threshold Frequency Gatekeeper</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Threshold Frequency (<InlineMath math="f_0" /> or <InlineMath math="\nu_0" />)
        </h3>
        <p>
          Lenard’s experiments revealed a striking physical fact: for every photosensitive metal surface, there exists a definite minimum cut-off frequency, termed the <strong>threshold frequency (<InlineMath math="f_0" />)</strong>, below which <strong>no photoelectric emission takes place</strong>, no matter how intense the incident light or how long the exposure lasts!
        </p>

        <div className="p-5 rounded-2xl bg-black/40 border border-white/10 text-center space-y-2">
          <BlockMath math="f < f_0 \implies I_{\text{photo}} = 0 \quad (\text{Regardless of Intensity!})" />
          <p className="text-xs text-white/60 font-mono">
            Correspondingly, the <strong>threshold wavelength</strong> is the maximum cut-off wavelength: <InlineMath math="\lambda_0 = \frac{c}{f_0}" />.
          </p>
        </div>
      </section>

      {/* ─── SECTION 05: STOPPING POTENTIAL ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
          <Zap className="w-4 h-4" />
          <span>Section 05 • Retarding Voltage & Stopping Potential</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Stopping Potential (<InlineMath math="V_s" /> or <InlineMath math="V_0" />)
        </h3>
        <p>
          If collector plate A is given a negative potential with respect to emitter C, the resulting electrostatic field exerts a decelerating retarding force on photoelectrons traveling toward the anode.
        </p>
        <p>
          As the negative potential is made increasingly retarding, slower electrons are turned back first. Eventually, at a critical retarding voltage, even the most energetic electron (possessing <InlineMath math="K_{\max}" />) is brought to rest just before reaching the collector plate, and the photocurrent drops strictly to zero.
        </p>

        <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
          <p className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">Work-Energy Principle</p>
          <p className="text-sm text-white/80">
            By work-energy theorem, the electrostatic work done by the retarding field in stopping the most energetic electron is equal to its maximum initial kinetic energy:
          </p>
          <BlockMath math="W_{\text{electric}} = e V_s = K_{\max} = \frac{1}{2}m_e v_{\max}^2" />
          <p className="text-xs text-white/60 text-center font-mono">
            where <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /> and <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" />.
          </p>
        </div>

        <p className="text-xs sm:text-sm text-white/70">
          Note that photoelectrons are emitted with a continuous spectrum of velocities ranging from <InlineMath math="v = 0" /> up to <InlineMath math="v_{\max}" />. The stopping potential measures strictly the maximum kinetic energy <InlineMath math="K_{\max}" /> of the fastest electrons originating from the Fermi level.
        </p>
      </section>

      {/* ─── SECTION 06: INTERACTIVE LABORATORY ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 06 • Virtual Laboratory</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Interactive Simulation 25.02: Photoelectric Tube Simulator
        </h3>
        <p className="text-sm text-white/70">
          Operate a virtual evacuated quartz tube. Adjust the incident wavelength <InlineMath math="\lambda" />, beam intensity, and collector voltage <InlineMath math="V" />. Observe how retarding voltages decelerate photoelectrons, and verify that the current drops to zero precisely at <InlineMath math="V = -V_s" />.
        </p>
        <PhotoelectricTubeLab />
      </section>

      {/* ─── SECTION 07: SOLVED TEACHING EXAMPLES ──────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved Instructional Examples</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Photoelectric Effect Calculations
        </h3>

        {/* Example 2.1 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 2.1 • Maximum Kinetic Energy from Measured Stopping Potential
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                IISER Core Concept
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Difficulty: Foundation
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> In a photoelectric experiment with a potassium cathode, the retarding potential required to reduce the photocurrent to zero is found to be <InlineMath math="V_s = 2.40\text{ V}" />. Calculate (a) the maximum kinetic energy of the emitted photoelectrons in eV, and (b) the maximum kinetic energy in Joules.
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> Stopping potential <InlineMath math="V_s = 2.40\text{ V}" />, elementary charge <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" />.</p>
            <p><strong>Governing Formula:</strong> <InlineMath math="K_{\max} = e V_s" />.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: In electronvolts (eV), by definition:</p>
            <p className="text-cyan-300">
              <InlineMath math="K_{\max} = e \times (2.40\text{ V}) = 2.40\text{ eV}" />
            </p>
            <p>Step 2: Convert to Joules:</p>
            <p className="text-cyan-300">
              <InlineMath math="K_{\max} = 2.40 \times 1.602 \times 10^{-19}\text{ J} = 3.8448 \times 10^{-19}\text{ J}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> <InlineMath math="K_{\max} = 2.40\text{ eV} = 3.84 \times 10^{-19}\text{ J}" />.<br />
            <span className="text-emerald-400/80 font-normal">IISER Exam Tip: Whenever stopping potential is given in Volts, the maximum kinetic energy in eV has the exact same numerical magnitude! (e.g. 2.40 V stopping potential = 2.40 eV kinetic energy).</span>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 2.2 • Maximum Photoelectron Speed Calculation
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                High-Yield Target
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Difficulty: Moderate
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> For a photosensitive surface illuminated with monochromatic light, the stopping potential is <InlineMath math="V_s = 2.40\text{ V}" />. Find the maximum velocity with which photoelectrons emerge from the surface. (Take mass of electron <InlineMath math="m_e = 9.11 \times 10^{-31}\text{ kg}" />).
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> <InlineMath math="V_s = 2.40\text{ V}" />, <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" />, <InlineMath math="m_e = 9.11 \times 10^{-31}\text{ kg}" />.</p>
            <p><strong>Governing Formula:</strong> <InlineMath math="K_{\max} = \frac{1}{2}m_e v_{\max}^2 = e V_s \implies v_{\max} = \sqrt{\frac{2 e V_s}{m_e}}" />.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: Substitute SI values into velocity formula:</p>
            <p className="text-cyan-300">
              <InlineMath math="v_{\max} = \sqrt{\frac{2 \times (1.602 \times 10^{-19}\text{ C}) \times 2.40\text{ V}}{9.11 \times 10^{-31}\text{ kg}}}" />
            </p>
            <p>Step 2: Simplify arithmetic:</p>
            <p className="text-cyan-300">
              <InlineMath math="v_{\max} = \sqrt{\frac{7.6896 \times 10^{-19}}{9.11 \times 10^{-31}}} = \sqrt{8.4408 \times 10^{11}} = 9.187 \times 10^5\text{ m/s}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> <InlineMath math="v_{\max} = 9.19 \times 10^5\text{ m/s} \approx 919\text{ km/s}" />.<br />
            <span className="text-emerald-400/80 font-normal">Physical Check: Notice that <InlineMath math="v_{\max}/c \approx 9.19 \times 10^5 / 3 \times 10^8 \approx 0.003" /> (0.3% of the speed of light), thoroughly validating the non-relativistic classical kinetic energy formula.</span>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 2.3 • Threshold Verification for Zinc Plate under UV vs Visible Light
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                IISER Core Target
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Difficulty: Advanced
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> The work function of zinc is <InlineMath math="\phi = 4.31\text{ eV}" />. (a) What is its threshold frequency? (b) Will a bright visible laser beam of wavelength <InlineMath math="\lambda = 450\text{ nm}" /> and power <InlineMath math="10\text{ W}" /> eject photoelectrons from zinc? (c) Will a weak ultraviolet lamp of wavelength <InlineMath math="\lambda = 250\text{ nm}" /> and power <InlineMath math="1\text{ mW}" /> eject photoelectrons?
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> <InlineMath math="\phi = 4.31\text{ eV}" />, <InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm}" />, <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" />.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: Threshold wavelength of zinc:</p>
            <p className="text-cyan-300">
              <InlineMath math="\lambda_0 = \frac{1240\text{ eV}\cdot\text{nm}}{4.31\text{ eV}} = 287.7\text{ nm} \quad (\text{Threshold frequency } f_0 = 1.042 \times 10^{15}\text{ Hz})" />
            </p>
            <p>Step 2: Evaluate 450 nm visible laser (10 W):</p>
            <p className="text-rose-300">
              <InlineMath math="\lambda = 450\text{ nm} > \lambda_0 = 288\text{ nm} \implies E = \frac{1240}{450} = 2.76\text{ eV} < 4.31\text{ eV} \implies \text{ZERO EMISSION}" />
            </p>
            <p>Step 3: Evaluate 250 nm UV lamp (1 mW):</p>
            <p className="text-emerald-300">
              <InlineMath math="\lambda = 250\text{ nm} < \lambda_0 = 288\text{ nm} \implies E = \frac{1240}{250} = 4.96\text{ eV} > 4.31\text{ eV} \implies \text{EMISSION OCCURS!}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> Threshold frequency <InlineMath math="f_0 = 1.04 \times 10^{15}\text{ Hz}" />. The powerful 10 W visible laser ejects <strong>zero</strong> electrons. The feeble 1 mW UV lamp ejects photoelectrons with <InlineMath math="K_{\max} = 4.96 - 4.31 = 0.65\text{ eV}" /> (<InlineMath math="V_s = 0.65\text{ V}" />).<br />
            <span className="text-emerald-400/80 font-normal">IISER Lesson: Optical power and brightness can never compensate for deficient photon frequency!</span>
          </div>
        </div>
      </section>

      {/* ─── SECTION 08: COMMON MISCONCEPTIONS ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 08 • Conceptual Traps in Photoelectric Effect</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Exam Traps & Pitfalls: Module 02
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 1: Confusing Stopping Voltage with Accelerating Voltage</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Thinking stopping potential accelerates electrons.<br />
              <strong>Reality:</strong> Stopping potential is a <em>retarding potential</em> applied to the collector plate (collector is negative relative to emitter) that decelerates electrons to zero.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 2: Assuming All Electrons Have Kinetic Energy <InlineMath math="K_{\max}" /></h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Believing every emitted photoelectron flies out with <InlineMath math="K_{\max}" />.<br />
              <strong>Reality:</strong> Only electrons escaping directly from the surface without inelastic scattering have <InlineMath math="K_{\max}" />. Sub-surface electrons undergo collisions, yielding a continuous kinetic energy distribution from <InlineMath math="0" /> to <InlineMath math="K_{\max}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 3: Believing Intensity Affects Stopping Potential</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Believing brighter light requires a larger stopping potential.<br />
              <strong>Reality:</strong> Increasing intensity multiplies the number of emitted electrons, but leaves the kinetic energy of each electron completely unchanged. Stopping potential <InlineMath math="V_s" /> is strictly independent of intensity.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 4: Missing the Work Function Role of the Collector</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Thinking contact potential difference between cathode and anode has no effect on external voltage readings.<br />
              <strong>Reality:</strong> In precise laboratory experiments, contact potential difference (<InlineMath math="\phi_{\text{emitter}} - \phi_{\text{collector}}" />) offsets the applied voltmeter reading.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 09: MODULE SYNTHESIS ──────────────────────────────────────── */}
      <section className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-transparent border border-cyan-500/20 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Module 02 Synthesis & Key Takeaways</span>
        </div>
        <ul className="list-disc list-inside text-xs sm:text-sm text-white/80 space-y-1.5 pl-2">
          <li><strong>Photoelectric Effect:</strong> Ejection of electrons when light of frequency <InlineMath math="f \ge f_0" /> strikes a metal cathode.</li>
          <li><strong>Current vs Energy:</strong> Photocurrent measures emission count rate; stopping potential measures maximum kinetic energy per electron.</li>
          <li><strong>Stopping Potential:</strong> <InlineMath math="eV_s = K_{\max} = \frac{1}{2}m_e v_{\max}^2" />. Stops even the fastest emitted electrons.</li>
          <li><strong>Frequency Gate:</strong> Below <InlineMath math="f_0" /> (or above <InlineMath math="\lambda_0 = c/f_0" />), emission is strictly impossible.</li>
        </ul>
      </section>
    </div>
  );
};
