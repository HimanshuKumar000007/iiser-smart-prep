import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DriftVelocityLab } from './DriftVelocityLab';
import {
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Cpu
} from 'lucide-react';

export const DriftVelocityDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 04 • Microscopic Drude Transport
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Drift of Electrons & Origin of Resistivity
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Microscopic foundation of electrical conduction: step-by-step mathematical derivation of drift velocity <InlineMath math="v_d = eE\tau/m" />, current relation <InlineMath math="I = neAv_d" />, conductivity <InlineMath math="\sigma = ne^2\tau/m" />, and carrier mobility <InlineMath math="\mu" />.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Drift Formula <InlineMath math="v_d = \frac{eE\tau}{m}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Current Relation <InlineMath math="I = n e A v_d" />
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              Resistivity Origin <InlineMath math="\rho = \frac{m}{ne^2\tau}" />
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL INTUITION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Classical Drude Conduction Model
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In 1900, Paul Drude proposed that valence electrons in a metal detach from parent atoms to form an itinerant &ldquo;gas&rdquo; of non-interacting free electrons that permeates the rigid crystal lattice of positively charged metal ions.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          At room temperature (<InlineMath math="T \approx 300\text{ K}" />), electrons possess tremendous kinetic thermal energy, bouncing randomly in every direction with root-mean-square speeds of order <InlineMath math="v_{\text{th}} \approx 10^5\text{ m/s}" />. Because this motion is entirely isotropic, the spatial average of thermal velocity across billions of electrons is strictly zero:
        </p>
        <BlockMath math="\langle \vec{u} \rangle = \frac{1}{N} \sum_{i=1}^N \vec{u}_i = \vec{0}" />

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">A Gentle Breeze in a Raging Hurricane:</strong>
          When an external electric field <InlineMath math="\vec{E}" /> is applied, it exerts a tiny electrostatic force <InlineMath math="\vec{F} = -e\vec{E}" /> on every electron. Between successive lattice collisions, each electron accelerates slightly in the direction opposite to <InlineMath math="\vec{E}" />. Although the individual trajectory remains a chaotic zigzag, a slow, ordered net motion is superimposed upon the random thermal hurricane. This minute net velocity is called the <strong className="text-white">drift velocity (<InlineMath math="\vec{v}_d" />)</strong>, typically on the order of just <InlineMath math="10^{-4}\text{ m/s} = 0.1\text{ mm/s}" />!
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL DEFINITIONS                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Definitions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Relaxation Time, Mean Free Path & Electron Mobility
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Mean Free Path (\(\lambda\))
            </span>
            <p>
              The average physical distance traversed by a conduction electron between two consecutive scattering events with lattice ions or impurities:
            </p>
            <BlockMath math="\lambda \approx 10\text{ to }100\text{ \AA} = 10^{-9}\text{ to }10^{-8}\text{ m}" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Relaxation Time (\(\tau\))
            </span>
            <p>
              The average time interval elapsed between two successive collisions of an electron with the vibrating lattice ions:
            </p>
            <BlockMath math="\tau = \frac{\lambda}{v_{\text{th}}} \approx \frac{10^{-8}\text{ m}}{10^5\text{ m/s}} \sim 10^{-14}\text{ s} = 10\text{ to }50\text{ fs}" />
            <p className="text-xs text-slate-400">
              Crucially, in metals, <InlineMath math="\tau" /> is primarily determined by thermal lattice vibrations (phonons). As temperature increases, lattice ions vibrate with larger amplitudes, decreasing <InlineMath math="\lambda" /> and therefore decreasing <InlineMath math="\tau" />.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Electron Mobility (\(\mu\))
            </span>
            <p>
              Mobility measures how readily a charge carrier drifts through a conducting medium per unit applied electric field:
            </p>
            <BlockMath math="\mu = \frac{|\vec{v}_d|}{E} = \frac{e \tau}{m_e}" />
            <p className="text-xs text-slate-400">
              The SI unit of mobility is <strong className="text-white"><InlineMath math="\text{m}^2\cdot\text{V}^{-1}\cdot\text{s}^{-1}" /></strong> (or <InlineMath math="\text{cm}^2\cdot\text{V}^{-1}\cdot\text{s}^{-1}" />). Mobility is always defined as a positive scalar.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — MATHEMATICAL DERIVATION: DRIFT VELOCITY               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Derivation of Drift Velocity
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Step-by-Step Derivation of Drift Velocity <InlineMath math="\vec{v}_d" />
        </h3>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-amber-400">Step 1: Newton’s second law on an individual electron</p>
          <p>
            An electric field <InlineMath math="\vec{E}" /> exerts a constant electrostatic force on an electron of charge <InlineMath math="-e" /> and mass <InlineMath math="m_e" />:
          </p>
          <BlockMath math="\vec{F} = -e \vec{E} \implies \vec{a} = \frac{\vec{F}}{m_e} = -\frac{e \vec{E}}{m_e}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 2: Velocity of the i-th electron before its next collision</p>
          <p>
            Let <InlineMath math="\vec{u}_i" /> be the random thermal velocity of the <InlineMath math="i" />-th electron immediately after its last collision. If a time <InlineMath math="t_i" /> has elapsed since that collision:
          </p>
          <BlockMath math="\vec{v}_i = \vec{u}_i + \vec{a} t_i = \vec{u}_i - \left(\frac{e \vec{E}}{m_e}\right) t_i" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 3: Average over all N conduction electrons</p>
          <p>
            The average velocity of the electron population is:
          </p>
          <BlockMath math="\vec{v}_d = \langle \vec{v}_i \rangle = \frac{1}{N}\sum_{i=1}^N \vec{u}_i - \left(\frac{e \vec{E}}{m_e}\right) \left(\frac{1}{N}\sum_{i=1}^N t_i\right)" />
          <p>
            Since thermal velocities are completely random in direction, <InlineMath math="\frac{1}{N}\sum \vec{u}_i = \vec{0}" />. The average time elapsed between collisions across the ensemble is the relaxation time <InlineMath math="\tau = \frac{1}{N}\sum t_i" />.
          </p>
          <BlockMath math="\vec{v}_d = -\frac{e \tau}{m_e} \vec{E}" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            In magnitude: <InlineMath math="v_d = \frac{e E \tau}{m_e}" />. The negative sign explicitly demonstrates that negative conduction electrons drift in the direction opposite to the applied electric field vector.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — DERIVATION: CURRENT RELATION & RESISTIVITY             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Derivation of I = n e A vd and Resistivity ρ
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Connecting Microscopic Drift to Macroscopic Current
        </h3>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-amber-400">Step 1: Volumetric charge transport formulation</p>
          <p>
            Consider a cylindrical conductor of cross-sectional area <InlineMath math="A" /> with free electron number density <InlineMath math="n" /> (electrons per unit volume). In a time interval <InlineMath math="\Delta t" />, all electrons within a distance <InlineMath math="\Delta x = v_d \Delta t" /> will cross a given cross-sectional plane.
          </p>
          <BlockMath math="\Delta V = A \cdot \Delta x = A (v_d \Delta t)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 2: Total mobile charge in swept volume</p>
          <p>
            The number of electrons contained within volume <InlineMath math="\Delta V" /> is <InlineMath math="\Delta N = n \Delta V = n A v_d \Delta t" />. Since each electron carries charge <InlineMath math="e" />:
          </p>
          <BlockMath math="\Delta q = \Delta N \cdot e = n e A v_d \Delta t" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 3: Electric current and current density</p>
          <BlockMath math="I = \frac{\Delta q}{\Delta t} = n e A v_d" />
          <BlockMath math="J = \frac{I}{A} = n e v_d" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 4: Microscopic origin of conductivity and resistivity</p>
          <p>
            Substitute <InlineMath math="v_d = \frac{e E \tau}{m_e}" /> into the current density formula:
          </p>
          <BlockMath math="J = n e \left(\frac{e E \tau}{m_e}\right) = \left(\frac{n e^2 \tau}{m_e}\right) E" />
          <p>
            Comparing with Ohm’s microscopic law <InlineMath math="J = \sigma E" />:
          </p>
          <BlockMath math="\sigma = \frac{n e^2 \tau}{m_e} \quad (\text{Electrical Conductivity})" />
          <p>
            Taking the reciprocal gives the fundamental formula for electrical resistivity:
          </p>
          <BlockMath math="\rho = \frac{1}{\sigma} = \frac{m_e}{n e^2 \tau} \quad (\text{Electrical Resistivity})" />
          <p className="text-amber-300 font-semibold text-xs sm:text-sm">
            Remarkable Insight: Resistivity depends on only two material parameters: the carrier density <InlineMath math="n" /> and the relaxation time <InlineMath math="\tau" />. The electronic charge <InlineMath math="e" /> and mass <InlineMath math="m_e" /> are universal constants of nature!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Physics Laboratory
          </h2>
        </div>

        <DriftVelocityLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — SCALING LAWS & GEOMETRIC DEPENDENCE                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scaling Laws & Analytical Dependencies
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How Drift Velocity Transforms Under Experimental Constraints
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Constraint 1: Constant Current (I = const)
            </span>
            <p>
              From <InlineMath math="I = n e A v_d" />:
            </p>
            <BlockMath math="v_d = \frac{I}{n e A} = \frac{4I}{n e \pi d^2} \implies v_d \propto \frac{1}{A} \propto \frac{1}{d^2}" />
            <p className="text-slate-400 text-xs">
              If a wire’s diameter is halved while carrying the same total current, electrons must drift <strong className="text-white">4 times faster</strong> to transport the identical charge flux.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              Constraint 2: Constant Potential Difference (V = const)
            </span>
            <p>
              From <InlineMath math="E = V/L" />:
            </p>
            <BlockMath math="v_d = \frac{e E \tau}{m} = \frac{e V \tau}{m L} \implies v_d \propto \frac{V}{L}" />
            <p className="text-slate-400 text-xs">
              Crucially, under constant voltage <InlineMath math="V" />, <InlineMath math="v_d" /> is <strong className="text-white">completely independent of wire cross-sectional area \(A\)</strong>! It depends solely on wire length <InlineMath math="L" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COMMON MISCONCEPTIONS & TRAPS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Does relaxation time \(\tau\) depend on the applied electric field \(E\)?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">No!</strong> The drift speed (<InlineMath math="\sim 10^{-4}\text{ m/s}" />) is utterly minuscule compared to the thermal speed (<InlineMath math="\sim 10^5\text{ m/s}" />). Therefore, the time between collisions <InlineMath math="\tau = \lambda/v_{\text{th}}" /> is completely governed by thermal lattice vibrations and is practically independent of standard electric fields.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;If electron drift speed is only <InlineMath math="0.1\text{ mm/s}" />, why does a lamp ignite instantaneously?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">Critical distinction!</strong> You are not waiting for electrons from the switch to crawl to the filament. The electromagnetic field signal travels through the surrounding dielectric at speed <InlineMath math="c/\sqrt{\epsilon_r} \approx 2 \times 10^8\text{ m/s}" />. As soon as the wave passes, electrons <strong className="text-white">already inside the filament</strong> begin drifting simultaneously.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 04 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Drift velocity: <InlineMath math="\vec{v}_d = -\frac{e\tau}{m_e}\vec{E}" />, magnitude <InlineMath math="v_d = \frac{eE\tau}{m_e}" />.</li>
          <li>Fundamental current equation: <InlineMath math="I = n e A v_d" /> and current density <InlineMath math="J = n e v_d" />.</li>
          <li>Conductivity: <InlineMath math="\sigma = \frac{n e^2 \tau}{m_e}" /> and resistivity: <InlineMath math="\rho = \frac{m_e}{n e^2 \tau}" />.</li>
          <li>Carrier mobility: <InlineMath math="\mu = \frac{v_d}{E} = \frac{e\tau}{m_e}" />, yielding conductivity relation <InlineMath math="\sigma = n e \mu" />.</li>
        </ul>
      </footer>
    </article>
  );
};
