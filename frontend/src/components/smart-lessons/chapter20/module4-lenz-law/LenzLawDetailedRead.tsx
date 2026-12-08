import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { LenzLawLab } from './LenzLawLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, ShieldCheck, Flame, Zap } from 'lucide-react';

export const LenzLawDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>Module 04 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Lenz’s Law and Conservation of Energy
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          The physical origin of the negative sign in Faraday’s law: predicting induced current directions via the 4-step protocol, mechanical opposing forces, thermodynamic energy balance, and macroscopic eddy currents with electromagnetic damping applications.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation: The Impossibility of Free Energy</h2>
        </div>
        <p>
          In 1834, the Russian-German physicist <strong>Heinrich Lenz</strong> formulated a profound rule that governs the direction of every induced electromotive force. Lenz realized that the direction of induction is not arbitrary: it is strictly constrained by the <strong>Law of Conservation of Energy</strong>.
        </p>
        <p>
          Consider what would occur if the induced current acted in the opposite direction. Imagine pushing the North pole of a magnet towards a copper ring:
        </p>
        <div className="p-4 rounded-xl bg-slate-900 border-l-4 border-rose-500 text-slate-200 text-xs sm:text-sm space-y-1.5">
          <p className="font-bold text-rose-300 uppercase tracking-wide">The Hypothetical Nightmare (Perpetual Motion):</p>
          <p>
            If the induced current produced a <strong>South pole</strong> on the near face of the ring, it would attract the incoming North pole. The magnet would accelerate towards the ring without any external push, growing faster and faster while simultaneously generating electrical energy in the ring. You could extract infinite kinetic energy and electrical power from a single gentle tap—creating energy from nothing!
          </p>
        </div>
        <p>
          Because nature forbids free energy, the induced current <strong>must produce a North pole</strong> on the near face, exerting a repulsive mechanical force that opposes the magnet's advance. To sustain current, an external agent must perform real mechanical work against this magnetic repulsion!
        </p>
      </section>

      {/* Section 02: Fundamental Statement */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Fundamental Statement of Lenz’s Law</h2>
        </div>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-5 rounded-2xl text-center space-y-2">
          <h3 className="text-base font-bold text-amber-300 font-heading">Lenz’s Law (1834)</h3>
          <p className="text-sm sm:text-base text-slate-100 italic leading-relaxed font-serif">
            "The polarity of an induced electromotive force is always such that it tends to produce an electric current whose magnetic field opposes the change in magnetic flux that produces it."
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-200 leading-relaxed">
          <span className="font-bold text-amber-300 block mb-0.5">Crucial Conceptual Distinction:</span>
          Lenz’s law states that the induced current opposes the <strong>CHANGE in magnetic flux (<InlineMath math="d\Phi_B/dt" />)</strong>, NOT necessarily the original magnetic field itself!
          <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-300">
            <li>If external flux is <strong>increasing</strong>, the induced field points <em>opposite</em> to the external field (to resist growth).</li>
            <li>If external flux is <strong>decreasing</strong>, the induced field points in the <em>same direction</em> as the external field (to sustain the collapsing flux).</li>
          </ul>
        </div>
      </section>

      {/* Section 03: The Universal 4-Step Procedure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — The Universal 4-Step Direction Protocol</h2>
        </div>
        <p>
          To determine the direction of induced current in any IISER IAT problem with 100% reliability, follow this universal four-step method:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono text-[11px] font-bold">
              STEP 1
            </span>
            <h3 className="font-bold text-white text-sm">Identify External Field Direction (<InlineMath math="\vec{B}_{\text{ext}}" />)</h3>
            <p className="text-xs text-slate-300">
              Determine the spatial direction of magnetic field lines through the loop: into page (<InlineMath math="\otimes" />), out of page (<InlineMath math="\odot" />), left, or right.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[11px] font-bold">
              STEP 2
            </span>
            <h3 className="font-bold text-white text-sm">Determine Flux Trend (<InlineMath math="d\Phi_B/dt" />)</h3>
            <p className="text-xs text-slate-300">
              Is the external flux linking the loop <strong>increasing</strong> (due to approaching magnet or growing field) or <strong>decreasing</strong> (due to receding magnet or collapsing field)?
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[11px] font-bold">
              STEP 3
            </span>
            <h3 className="font-bold text-white text-sm">Determine Required Induced Field (<InlineMath math="\vec{B}_{\text{ind}}" />)</h3>
            <p className="text-xs text-slate-300">
              • If flux is increasing: <InlineMath math="\vec{B}_{\text{ind}}" /> must point <strong>opposite</strong> to <InlineMath math="\vec{B}_{\text{ext}}" />.<br />
              • If flux is decreasing: <InlineMath math="\vec{B}_{\text{ind}}" /> must point in the <strong>same direction</strong> as <InlineMath math="\vec{B}_{\text{ext}}" />.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-[11px] font-bold">
              STEP 4
            </span>
            <h3 className="font-bold text-white text-sm">Apply Right-Hand Grip Rule</h3>
            <p className="text-xs text-slate-300">
              Point your right thumb along the required <InlineMath math="\vec{B}_{\text{ind}}" /> direction. Your curled fingers directly indicate the direction of conventional induced current (Clockwise or Counter-Clockwise).
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Energy Conservation & Mechanical Force */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Energy Conservation &amp; The Mechanical Opposing Force</h2>
        </div>
        <p>
          Lenz’s law is essentially the statement of the First Law of Thermodynamics for electromagnetic systems:
        </p>
        <p>
          When you push a bar magnet towards a conducting loop, the induced current turns the loop face into a matching magnetic pole. A <strong>magnetic retarding force</strong> <InlineMath math="\vec{F}_{\text{mag}}" /> opposes the motion. To keep the magnet moving at speed <InlineMath math="v" />, your hand must apply an external mechanical force <InlineMath math="\vec{F}_{\text{ext}} = -\vec{F}_{\text{mag}}" />.
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="P_{\text{mech}} = \vec{F}_{\text{ext}} \cdot \vec{v} = I^2 R = P_{\text{Joule}}" />
          <p className="text-xs text-slate-400 mt-1">
            The mechanical work performed per second by the external agent equals the rate of electrical energy dissipated as Joule thermal heat in the loop.
          </p>
        </div>
      </section>

      {/* Section 05: Eddy Currents */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Eddy Currents (Foucault Currents)</h2>
        </div>
        <p>
          When a solid bulk conductor (such as a copper plate or iron block) is moved into a magnetic field or subjected to a changing magnetic flux, induced currents do not flow along narrow wires; instead, they swirl in <strong>closed circulating loops throughout the bulk volume</strong>, resembling water whirlpools (eddies). These are known as <strong>eddy currents</strong> (or Foucault currents).
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Applications of Eddy Currents
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h4 className="text-sm font-bold text-amber-400 font-heading">1. Electromagnetic Braking</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              In high-speed trains (e.g. Shinkansen, TGV), electromagnets are energized above metal rails. Eddy currents induced in the rails exert an opposing magnetic drag force that smoothly halts the train without mechanical friction, brake pad wear, or skidding.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h4 className="text-sm font-bold text-cyan-400 font-heading">2. Deadbeat Galvanometers</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The coil of a moving-coil galvanometer is wound onto a lightweight non-magnetic metallic frame (aluminum). As the coil deflects, eddy currents in the frame quickly damp out mechanical oscillations, bringing the pointer to rest at its equilibrium reading without overshoot.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-400 font-heading">3. Induction Furnaces &amp; Cooktops</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              High-frequency alternating magnetic fields induce intense circulating eddy currents in metal pots or scrap metal charges. Because the metal has finite resistance, Joule heating (<InlineMath math="I^2 R" />) rapidly melts the metal cleanly without open flames.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400 font-heading">Mitigation in Transformers: Lamination</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              In transformer cores and electric motors, eddy currents cause parasitic heat loss. To minimize losses, cores are assembled from thin silicon-steel sheets (<strong>laminations</strong>) insulated from one another by lacquer, drastically restricting eddy loop paths and reducing thermal dissipation.
            </p>
          </div>
        </div>
      </section>

      {/* Section 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Laboratory: Lenz’s Law Vector Explorer</h2>
        </div>
        <p className="text-sm text-slate-300">
          Select different physical scenarios below to inspect the opposing magnetic fields, current polarities, and instantaneous Joule dissipation.
        </p>
        <LenzLawLab />
      </section>

      {/* Section 07: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 4.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 4.1 • Loop Entering and Exiting a Magnetic Field
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              IISER Classic • Entering vs Exiting
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A square conducting loop of side <InlineMath math="a = 10.0\text{ cm}" /> and resistance <InlineMath math="R = 0.50\ \Omega" /> is moved horizontally at constant speed <InlineMath math="v = 2.0\text{ m/s}" /> from a field-free region into a sharply defined uniform magnetic field of <InlineMath math="B = 0.80\text{ T}" /> pointing perpendicularly into the page (<InlineMath math="\otimes" />), and subsequently pulled out into field-free space. Determine the direction of induced current and magnitude of magnetic retarding force when the loop is: (a) entering the field, (b) completely inside the field, and (c) leaving the field.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Loop side: <InlineMath math="a = 0.100\text{ m}" /></p>
            <p>• Loop resistance: <InlineMath math="R = 0.50\ \Omega" /></p>
            <p>• Speed: <InlineMath math="v = 2.0\text{ m/s}" /></p>
            <p>• Field: <InlineMath math="B = 0.80\text{ T}" /> (into page <InlineMath math="\otimes" />)</p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Case (a): Entering the field:</strong></p>
            <p>• Inward flux (<InlineMath math="\otimes" />) is <em>increasing</em>. By Lenz's law, <InlineMath math="\vec{B}_{\text{ind}}" /> must point <em>out of the page</em> (<InlineMath math="\odot" />).</p>
            <p>• By right-hand grip rule, current flows <strong>Counter-Clockwise (CCW)</strong>.</p>
            <p>• Induced EMF: <InlineMath math="\mathcal{E} = Bav = (0.80)(0.100)(2.0) = 0.160\text{ V}" />.</p>
            <p>• Current: <InlineMath math="I = \mathcal{E}/R = 0.160 / 0.50 = 0.320\text{ A}" />.</p>
            <p>• Magnetic force on leading vertical wire: <InlineMath math="F_B = I a B = (0.320)(0.100)(0.80) = 0.0256\text{ N} = 25.6\text{ mN}" /> directed to the <strong>left</strong> (opposing entry!).</p>

            <p className="pt-2"><strong>Step 2 — Case (b): Completely inside the field:</strong></p>
            <p>• While entirely inside, flux is constant: <InlineMath math="\Phi_B = B a^2 = \text{const} \implies d\Phi/dt = 0" />.</p>
            <p>• Therefore, <InlineMath math="\mathcal{E} = 0" />, <InlineMath math="I = 0" />, and <InlineMath math="F_B = 0" />.</p>

            <p className="pt-2"><strong>Step 3 — Case (c): Exiting the field:</strong></p>
            <p>• Inward flux (<InlineMath math="\otimes" />) is <em>decreasing</em>. By Lenz's law, <InlineMath math="\vec{B}_{\text{ind}}" /> must reinforce the field by pointing <em>into the page</em> (<InlineMath math="\otimes" />).</p>
            <p>• By right-hand grip rule, current flows <strong>Clockwise (CW)</strong>.</p>
            <p>• Induced EMF: <InlineMath math="\mathcal{E} = 0.160\text{ V}" />, <InlineMath math="I = 0.320\text{ A}" />.</p>
            <p>• Magnetic force on trailing wire inside field: <InlineMath math="F_B = 0.0256\text{ N}" /> directed to the <strong>left</strong> (opposing exit!).</p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) Entering: <strong>CCW</strong>, retarding force <InlineMath math="25.6\text{ mN}" /> left.<br />
            (b) Fully inside: <strong>Zero Current</strong>, zero force.<br />
            (c) Exiting: <strong>CW</strong>, retarding force <InlineMath math="25.6\text{ mN}" /> left.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that in both entering and leaving cases, the magnetic force points to the left, opposing whatever the external agent is trying to do. Nature always resists the change!
          </p>
        </div>

        {/* Example 4.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 4.2 • Magnet Falling in a Copper Pipe (Terminal Speed)
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Electromagnetic Damping
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A cylindrical neodymium magnet of mass <InlineMath math="m = 50.0\text{ g}" /> is dropped vertically down the bore of a long vertical copper pipe. As the magnet accelerates downward, eddy currents induced in the copper walls exert an upward magnetic damping force directly proportional to speed: <InlineMath math="F_{\text{drag}} = \gamma v" />, where <InlineMath math="\gamma = 0.245\text{ N}\cdot\text{s/m}" />. Taking <InlineMath math="g = 9.80\text{ m/s}^2" />, calculate the terminal speed <InlineMath math="v_t" /> of the falling magnet.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Magnet mass: <InlineMath math="m = 50.0\text{ g} = 0.0500\text{ kg}" /></p>
            <p>• Gravitational force: <InlineMath math="W = mg = (0.0500\text{ kg})(9.80\text{ m/s}^2) = 0.490\text{ N}" /></p>
            <p>• Damping coefficient: <InlineMath math="\gamma = 0.245\text{ N}\cdot\text{s/m}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> The net downward force on the falling magnet is <InlineMath math="F_{\text{net}} = mg - F_{\text{drag}} = mg - \gamma v" />.</p>
            <p><strong>Step 2 — Equilibrium at terminal speed:</strong> When terminal speed <InlineMath math="v_t" /> is reached, acceleration is zero (<InlineMath math="a = 0 \implies F_{\text{net}} = 0" />):</p>
            <BlockMath math="mg = \gamma v_t \implies v_t = \frac{mg}{\gamma}" />
            <p><strong>Step 3 — Substitute quantities with visible units:</strong></p>
            <BlockMath math="v_t = \frac{0.490\text{ N}}{0.245\text{ N}\cdot\text{s/m}} = 2.00\text{ m/s}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The falling magnet reaches a steady terminal speed of <InlineMath math="v_t = 2.00\text{ m/s}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> At terminal speed, all potential energy lost per second (<InlineMath math="mg v_t = 0.490 \times 2 = 0.98\text{ W}" />) is dissipated as Joule heat by eddy currents in the copper tube walls. If the copper tube had a longitudinal slit, eddy current loops would be broken and the magnet would accelerate freely with <InlineMath math="a = g" />!
          </p>
        </div>

        {/* Example 4.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 4.3 • Concentric Coplanar Rings
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Advanced • Primary & Secondary Direction
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Two circular concentric conducting loops lie in the same plane. The smaller inner loop carries a time-dependent current <InlineMath math="I_1(t) = I_0 + \alpha t" /> flowing in the counter-clockwise (CCW) direction, where <InlineMath math="I_0 > 0" /> and <InlineMath math="\alpha > 0" />. Determine the direction of the induced current in the larger outer loop.
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Field produced by the inner loop:</strong></p>
            <p>• The inner loop carries CCW current. By the right-hand grip rule, inside the inner loop the field points out of the page (<InlineMath math="\odot" />). However, in the region <em>outside</em> the inner loop (where the outer loop sits), the field lines curve back around and point <strong>into the page (<InlineMath math="\otimes" />)</strong>!</p>
            <p>• However, the magnetic flux linking the <em>interior area of the outer loop</em> is dominated by the strong field inside the inner loop pointing <strong>out of the page (<InlineMath math="\odot" />)</strong>.</p>
            <p><strong>Step 2 — Determine flux trend:</strong> Since <InlineMath math="I_1(t) = I_0 + \alpha t" /> is linearly increasing (<InlineMath math="\alpha > 0" />), the outward flux linking the outer loop is <strong>increasing</strong>.</p>
            <p><strong>Step 3 — Apply Lenz's law:</strong> To oppose the increasing outward flux, the outer loop must generate an induced magnetic field pointing <strong>into the page (<InlineMath math="\otimes" />)</strong>.</p>
            <p><strong>Step 4 — Right-hand grip rule:</strong> A thumb pointing into the page requires fingers curling <strong>Clockwise (CW)</strong>.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The induced current in the outer loop flows in the <strong>Clockwise (CW)</strong> direction.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that the outer loop current (CW) is opposite to the inner loop current (CCW). Parallel currents in opposite directions repel each other, producing a mutual mechanical repulsion that opposes current growth.
          </p>
        </div>
      </section>

      {/* Section 08: Misconceptions and Exam Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common Misconceptions &amp; IISER IAT Conceptual Traps</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              Trap 1: The "Cut Ring" Fallacy
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Scenario:</strong> A bar magnet is dropped vertically through a horizontal metal ring that has a narrow slit (cut).<br />
              <strong>Error:</strong> Students think the magnet falls with <InlineMath math="a < g" /> due to Lenz's law.<br />
              <strong>Correction:</strong> While an induced EMF develops across the cut gap, the open circuit prevents any closed current loop (<InlineMath math="I = 0" />). Without current, no magnetic field is produced to repel the magnet, so it falls freely with acceleration <InlineMath math="a = g" />!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Believing eddy currents only form in ferromagnetic metals
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Eddy currents depend on <em>electrical conductivity</em>, not ferromagnetism. Copper and aluminum are completely non-magnetic, yet because they have outstanding electrical conductivity, they exhibit the strongest eddy current damping of any common metals!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Forgetting the direction reversal when a loop exits a field
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> When a loop enters a field, flux is increasing (<InlineMath math="B_{\text{ind}}" /> opposes). When the loop leaves the field, flux is decreasing (<InlineMath math="B_{\text{ind}}" /> reinforces). The current reverses direction between entry and exit!
            </p>
          </div>
        </div>
      </section>

      {/* Section 09: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 04 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Lenz’s law is the direct consequence of the conservation of energy in electromagnetic induction.</li>
          <li>Induced currents always flow in a direction to oppose the <em>change</em> in magnetic flux.</li>
          <li>Mechanical work performed by an external agent against the magnetic opposing force is converted directly into Joule thermal dissipation (<InlineMath math="P_{\text{mech}} = I^2 R" />).</li>
          <li>In bulk metal pieces, circulating eddy currents provide smooth, non-frictional electromagnetic braking.</li>
          <li>In transformer cores, eddy current thermal losses are suppressed by using thin laminated sheets separated by insulating varnish.</li>
        </ul>
      </section>
    </article>
  );
};
