import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MotionalEmfLab } from './MotionalEmfLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, MoveHorizontal } from 'lucide-react';

export const MotionalEmfDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <MoveHorizontal className="w-4 h-4" />
          <span>Module 05 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Motional Electromotive Force
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Generating voltage through physical motion in magnetic fields: the microscopic Lorentz force derivation, sliding rods on parallel conducting rails, complete mechanical-electrical power balance (<InlineMath math="P_{\text{mech}} \equiv P_{\text{elec}}" />), and rotational electromotive forces in rotating rods and Faraday discs.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation: The Microscopic Lorentz Force Origin</h2>
        </div>
        <p>
          In previous modules, we viewed electromagnetic induction through the macroscopic lens of Faraday’s flux law (<InlineMath math="\mathcal{E} = -d\Phi_B/dt" />). When a conductor physically moves through a static magnetic field, we can understand the origin of the induced EMF directly from the microscopic interaction between moving charges and magnetic fields: the <strong>Lorentz force</strong>.
        </p>
        <p>
          Consider a straight metallic rod of length <InlineMath math="\ell" /> moving horizontally with constant velocity <InlineMath math="\vec{v}" /> perpendicular to a uniform magnetic field <InlineMath math="\vec{B}" /> pointing into the page:
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li>The rod contains a sea of mobile conduction electrons with charge <InlineMath math="q = -e" />.</li>
          <li>Because the rod moves with velocity <InlineMath math="\vec{v}" />, every electron experiences a magnetic Lorentz force:</li>
        </ul>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\vec{F}_B = q(\vec{v} \times \vec{B}) = -e(\vec{v} \times \vec{B})" />
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          By the right-hand rule, <InlineMath math="\vec{v} \times \vec{B}" /> points towards the top end of the rod. Because electrons carry negative charge, the magnetic force <InlineMath math="\vec{F}_B" /> pushes electrons <strong>downward</strong> towards the bottom end.
        </p>
        <p className="text-xs sm:text-sm text-slate-300">
          As electrons accumulate at the bottom terminal, they leave behind unneutralized positive ions at the top terminal. This charge separation sets up an internal electrostatic electric field <InlineMath math="\vec{E}_{\text{int}}" /> pointing downward (from positive top to negative bottom).
        </p>
        <p className="text-xs sm:text-sm text-slate-300">
          This electric field exerts an upward electrostatic force <InlineMath math="\vec{F}_E = q\vec{E}_{\text{int}} = -e\vec{E}_{\text{int}}" /> that opposes further downward electron drift. Charge migration continues until dynamic equilibrium is established:
        </p>
        <BlockMath math="|\vec{F}_E| = |\vec{F}_B| \implies e E_{\text{int}} = e v B \implies E_{\text{int}} = v B" />
        <p className="text-xs sm:text-sm text-slate-300">
          The potential difference established across the ends of the rod of length <InlineMath math="\ell" /> in equilibrium is the <strong>motional electromotive force</strong>:
        </p>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E} = \int \vec{E}_{\text{int}} \cdot d\vec{\ell} = E_{\text{int}}\ell = B\ell v" />
          <p className="text-xs text-amber-300 mt-1 font-semibold">
            Fundamental Formula for Translating Motional EMF (<InlineMath math="\vec{v} \perp \vec{B} \perp \vec{\ell}" />)
          </p>
        </div>
      </section>

      {/* Section 02: Sliding Rod on Conducting Rails */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Sliding Rod on Conducting Rails (The Complete Derivation)</h2>
        </div>
        <p>
          Now suppose the rod of length <InlineMath math="\ell" /> slides without friction across two parallel horizontal rails separated by distance <InlineMath math="\ell" />. A fixed resistor <InlineMath math="R" /> bridges the left ends of the rails, forming a closed rectangular circuit. A uniform magnetic field <InlineMath math="\vec{B}" /> is directed perpendicularly into the plane.
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Equivalence to Faraday’s Flux Law
        </h3>
        <p>
          Let the position of the sliding rod at time <InlineMath math="t" /> be <InlineMath math="x(t)" />. The area enclosed by the circuit is <InlineMath math="A(t) = \ell x(t)" />. The magnetic flux linking the loop is:
        </p>
        <BlockMath math="\Phi_B(t) = B A(t) = B \ell x(t)" />
        <p>
          Applying Faraday’s law of induction:
        </p>
        <BlockMath math="\mathcal{E} = -\frac{d\Phi_B}{dt} = -\frac{d}{dt}(B \ell x) = -B\ell \frac{dx}{dt} = -B\ell v" />
        <p className="text-xs sm:text-sm text-slate-300">
          The macroscopic flux law and the microscopic Lorentz force yield <em>precisely identical</em> results!
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Induced Current and Magnetic Opposing Force
        </h3>
        <p>
          Assuming the resistance of the rod and rails is negligible compared to the load resistor <InlineMath math="R" />, the induced current is:
        </p>
        <BlockMath math="I = \frac{\mathcal{E}}{R} = \frac{B\ell v}{R}" />
        <p>
          Because this current <InlineMath math="I" /> flows upward through the rod in the magnetic field <InlineMath math="\vec{B}" />, the conduction electrons experience an opposing magnetic force:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\vec{F}_B = I(\vec{\ell} \times \vec{B}) \implies F_B = I\ell B = \left(\frac{B\ell v}{R}\right)\ell B = \frac{B^2\ell^2 v}{R}" />
          <p className="text-xs text-rose-400 mt-1 font-semibold">
            By the right-hand rule, this magnetic force points to the LEFT—opposing the rightward velocity <InlineMath math="v" />!
          </p>
        </div>
      </section>

      {/* Section 03: Energy Balance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — The Master Energy Balance Proof (<InlineMath math="P_{\text{mech}} \equiv P_{\text{elec}}" />)</h2>
        </div>
        <p>
          To maintain the sliding rod at a constant velocity <InlineMath math="v" />, an external agent must apply an external mechanical pull force equal and opposite to the magnetic drag:
        </p>
        <BlockMath math="F_{\text{ext}} = F_B = \frac{B^2\ell^2 v}{R}" />
        <p>
          The mechanical power delivered by the external agent is:
        </p>
        <BlockMath math="P_{\text{mech}} = F_{\text{ext}} \cdot v = \left(\frac{B^2\ell^2 v}{R}\right) v = \frac{B^2\ell^2 v^2}{R}" />
        <p>
          Meanwhile, electrical power is dissipated as Joule heat in the resistor:
        </p>
        <BlockMath math="P_{\text{elec}} = I^2 R = \left(\frac{B\ell v}{R}\right)^2 R = \frac{B^2\ell^2 v^2}{R^2} \cdot R = \frac{B^2\ell^2 v^2}{R}" />
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold text-center">
          Exact Mathematical Identity Verified: <InlineMath math="P_{\text{mech}} \equiv P_{\text{elec}} = \frac{B^2\ell^2 v^2}{R}" />.
          Every single joule of mechanical work supplied by the external agent is converted into electrical energy and dissipated as thermal heat!
        </div>
      </section>

      {/* Section 04: Rotational Motional EMF */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Rotational Motional EMF: Rotating Rods and Faraday’s Disc</h2>
        </div>
        <p>
          In many practical and exam scenarios, the conductor does not translate uniformly; instead, it rotates about a fixed pivot.
        </p>
        <p>
          Consider a straight conducting rod of length <InlineMath math="\ell" /> rotated with constant angular velocity <InlineMath math="\omega" /> in a plane perpendicular to a uniform magnetic field <InlineMath math="B" />, with one end pivoted at origin <InlineMath math="O" />:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2 text-xs sm:text-sm text-slate-300">
          <p>• The linear velocity of a point on the rod at distance <InlineMath math="r" /> from the pivot is <InlineMath math="v(r) = \omega r" />.</p>
          <p>• An infinitesimal segment of length <InlineMath math="dr" /> at radius <InlineMath math="r" /> develops an elementary motional EMF:</p>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 font-mono text-amber-300 text-center">
            <InlineMath math="d\mathcal{E} = B \cdot v(r) \cdot dr = B (\omega r) dr = B\omega r\,dr" />
          </div>
          <p>• Integrating from the pivot (<InlineMath math="r = 0" />) to the outer tip (<InlineMath math="r = \ell" />):</p>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 font-mono text-emerald-400 text-center">
            <InlineMath math="\mathcal{E}_{\text{rot}} = \int_0^\ell B\omega r\,dr = B\omega \left[ \frac{r^2}{2} \right]_0^\ell = \frac{1}{2}B\omega\ell^2" />
          </div>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Faraday’s Disc Generator (Homopolar Generator)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          A solid circular conducting disc of radius <InlineMath math="R" /> rotating about its central axis in a perpendicular magnetic field <InlineMath math="B" /> can be modeled as an infinite number of identical radial rods connected in parallel from the central axle to the rim.
        </p>
        <p className="text-xs sm:text-sm text-slate-300">
          The potential difference developed between the central axle and the outer circumferential rim is identically:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center text-amber-300 font-mono text-sm">
          <InlineMath math="\mathcal{E}_{\text{disc}} = \frac{1}{2}B\omega R^2 = B f (\pi R^2) = B A f" />
        </div>
      </section>

      {/* Section 05: Special Cases */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Special Geometric Cases &amp; Field Boundaries</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">1. Velocity Parallel to Field</span>
            <p className="text-xs text-slate-300">
              When <InlineMath math="\vec{v} \parallel \vec{B}" />, the vector cross product vanishes:
            </p>
            <div className="font-mono text-xs text-rose-400">
              <InlineMath math="\vec{v} \times \vec{B} = 0 \implies \mathcal{E} = 0" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">2. Motion Along Rod Length</span>
            <p className="text-xs text-slate-300">
              When the rod moves along its own axis (<InlineMath math="\vec{v} \parallel \vec{\ell}" />), <InlineMath math="\vec{v} \times \vec{B}" /> is perpendicular to <InlineMath math="d\vec{\ell}" />:
            </p>
            <div className="font-mono text-xs text-rose-400">
              <InlineMath math="(\vec{v}\times\vec{B})\cdot d\vec{\ell} = 0 \implies \mathcal{E} = 0" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">3. Closed Loop in Uniform Field</span>
            <p className="text-xs text-slate-300">
              Translating a complete rigid closed loop uniformly through a uniform field produces equal EMFs in opposing arms:
            </p>
            <div className="font-mono text-xs text-emerald-400">
              <InlineMath math="\mathcal{E}_{\text{net}} = 0 \implies I_{\text{net}} = 0" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Laboratory: Sliding Rod Rails System</h2>
        </div>
        <p className="text-sm text-slate-300">
          Slide the conducting rod across the rails below. Observe the microscopic electron drift, the opposing magnetic Lorentz force, and the real-time mechanical-electrical power balance.
        </p>
        <MotionalEmfLab />
      </section>

      {/* Section 07: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 5.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 5.1 • Sliding Rail Generator &amp; Power Balance
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Rails Problem
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A straight conducting rod of length <InlineMath math="\ell = 0.50\text{ m}" /> and resistance <InlineMath math="r = 0.40\ \Omega" /> slides at constant velocity <InlineMath math="v = 4.0\text{ m/s}" /> across two frictionless horizontal rails placed in a uniform vertical magnetic field <InlineMath math="B = 0.80\text{ T}" />. The rails have negligible resistance and are connected to an external load resistor <InlineMath math="R = 1.60\ \Omega" />. Calculate: (a) the induced EMF, (b) the circuit current, (c) the external mechanical force required to maintain constant speed, and (d) verify the conservation of power.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Rod length: <InlineMath math="\ell = 0.50\text{ m}" /></p>
            <p>• Field strength: <InlineMath math="B = 0.80\text{ T}" /></p>
            <p>• Speed: <InlineMath math="v = 4.0\text{ m/s}" /></p>
            <p>• Total resistance: <InlineMath math="R_{\text{total}} = R + r = 1.60\ \Omega + 0.40\ \Omega = 2.00\ \Omega" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate motional EMF:</strong></p>
            <BlockMath math="\mathcal{E} = B\ell v = (0.80\text{ T})(0.50\text{ m})(4.0\text{ m/s}) = 1.60\text{ V}" />
            <p><strong>Step 2 — Calculate circuit current:</strong></p>
            <BlockMath math="I = \frac{\mathcal{E}}{R_{\text{total}}} = \frac{1.60\text{ V}}{2.00\ \Omega} = 0.80\text{ A}" />
            <p><strong>Step 3 — Calculate external pulling force:</strong></p>
            <BlockMath math="F_{\text{ext}} = I\ell B = (0.80\text{ A})(0.50\text{ m})(0.80\text{ T}) = 0.320\text{ N}" />
            <p><strong>Step 4 — Verify power conservation:</strong></p>
            <BlockMath math="P_{\text{mech}} = F_{\text{ext}} \cdot v = (0.320\text{ N})(4.0\text{ m/s}) = 1.28\text{ W}" />
            <BlockMath math="P_{\text{elec}} = I^2 R_{\text{total}} = (0.80\text{ A})^2 (2.00\ \Omega) = (0.64)(2.00) = 1.28\text{ W}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="\mathcal{E} = 1.60\text{ V}" />, (b) <InlineMath math="I = 0.80\text{ A}" />, (c) <InlineMath math="F_{\text{ext}} = 0.32\text{ N}" />, and (d) <InlineMath math="P_{\text{mech}} = P_{\text{elec}} = 1.28\text{ W}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> The electrical power dissipated in the load resistor is <InlineMath math="I^2 R = (0.8)^2(1.6) = 1.024\text{ W}" />, while the remaining <InlineMath math="I^2 r = 0.256\text{ W}" /> is dissipated as heat inside the rod itself, perfectly matching the <InlineMath math="1.28\text{ W}" /> of mechanical input.
          </p>
        </div>

        {/* Example 5.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 5.2 • Rod Pivoted at an Arbitrary Off-Center Point
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Advanced • Rotational Motional EMF
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A thin metallic rod of total length <InlineMath math="L = 1.20\text{ m}" /> is rotated at a constant angular velocity of <InlineMath math="\omega = 20.0\text{ rad/s}" /> in a plane perpendicular to a uniform magnetic field of <InlineMath math="B = 0.60\text{ T}" />. The axis of rotation passes through a point located at a distance <InlineMath math="d = L/4 = 0.30\text{ m}" /> from end <InlineMath math="A" />. Determine the potential difference developed between the two ends <InlineMath math="A" /> and <InlineMath math="B" /> of the rod.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Total length: <InlineMath math="L = 1.20\text{ m}" /></p>
            <p>• Pivot point <InlineMath math="O" />: <InlineMath math="OA = \ell_1 = 0.30\text{ m}" /></p>
            <p>• Long segment: <InlineMath math="OB = \ell_2 = L - \ell_1 = 1.20 - 0.30 = 0.90\text{ m}" /></p>
            <p>• Field: <InlineMath math="B = 0.60\text{ T}" /></p>
            <p>• Angular speed: <InlineMath math="\omega = 20.0\text{ rad/s}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Understand potential profile along rotating segments:</strong></p>
            <p>For any segment of length <InlineMath math="r" /> rotating about one end, the potential at the outer tip relative to the pivot <InlineMath math="O" /> is <InlineMath math="V(r) - V(O) = \frac{1}{2}B\omega r^2" />.</p>
            <p><strong>Step 2 — Potential difference from pivot to End A:</strong></p>
            <BlockMath math="V_A - V_O = \frac{1}{2}B\omega \ell_1^2 = \frac{1}{2}(0.60)(20.0)(0.30)^2 = 6.0 \times 0.090 = +0.540\text{ V}" />
            <p><strong>Step 3 — Potential difference from pivot to End B:</strong></p>
            <BlockMath math="V_B - V_O = \frac{1}{2}B\omega \ell_2^2 = \frac{1}{2}(0.60)(20.0)(0.90)^2 = 6.0 \times 0.810 = +4.860\text{ V}" />
            <p><strong>Step 4 — Potential difference between ends A and B:</strong></p>
            <BlockMath math="V_B - V_A = (V_B - V_O) - (V_A - V_O) = 4.860\text{ V} - 0.540\text{ V} = 4.320\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The potential difference between the ends is <InlineMath math="|V_B - V_A| = 4.32\text{ V}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Both ends <InlineMath math="A" /> and <InlineMath math="B" /> are at higher potentials than the pivot <InlineMath math="O" />. Therefore, their difference is found by subtracting their potentials relative to the pivot, NOT by integrating continuously across the pivot with a single <InlineMath math="\ell^2" />!
          </p>
        </div>

        {/* Example 5.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 5.3 • Airplane Wingspan EMF &amp; The Voltmeter Trap
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              IISER Conceptual • Terrestrial Magnetism
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A jet airplane with a metallic wingspan of <InlineMath math="b = 36.0\text{ m}" /> flies horizontally due north at a constant speed of <InlineMath math="v = 900\text{ km/h}" /> in a region where the Earth's magnetic field has a magnitude of <InlineMath math="B = 5.0 \times 10^{-5}\text{ T}" /> and a dip angle of <InlineMath math="\delta = 53.13^\circ" /> (<InlineMath math="\sin\delta = 0.80, \cos\delta = 0.60" />). (a) Calculate the motional EMF induced between the tips of the wings. (b) Explain whether a sensitive voltmeter placed inside the passenger cabin connected to the wingtips by internal wires can measure this voltage.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Wingspan: <InlineMath math="b = 36.0\text{ m}" /></p>
            <p>• Velocity: <InlineMath math="v = 900\text{ km/h} = \frac{900 \times 1000}{3600}\text{ m/s} = 250\text{ m/s}" /></p>
            <p>• Vertical magnetic component: <InlineMath math="B_V = B\sin\delta = (5.0 \times 10^{-5}\text{ T})(0.80) = 4.0 \times 10^{-5}\text{ T}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the active field component:</strong></p>
            <p>The airplane moves horizontally (<InlineMath math="\vec{v}" /> is horizontal). The wings extend horizontally (<InlineMath math="\vec{b}" /> is horizontal). The horizontal magnetic component <InlineMath math="B_H" /> is parallel to <InlineMath math="\vec{v}" /> and cuts no lines. Only the <strong>vertical component <InlineMath math="B_V" /></strong> cuts perpendicularly across the wingspan.</p>
            <p><strong>Step 2 — Calculate motional EMF:</strong></p>
            <BlockMath math="\mathcal{E} = B_V b v = (4.0 \times 10^{-5}\text{ T})(36.0\text{ m})(250\text{ m/s}) = (4.0 \times 10^{-5})(9000) = 0.360\text{ V}" />
            <p><strong>Step 3 — Analyze the passenger cabin voltmeter reading:</strong></p>
            <p>The voltmeter and its connecting leads are inside the plane and move at the <em>exact same velocity</em> <InlineMath math="\vec{v}" /> through <InlineMath math="B_V" />. An identical motional EMF of <InlineMath math="0.360\text{ V}" /> is induced across the connecting wires in the exact same direction! Because the two EMFs oppose each other around the closed voltmeter loop, the net potential difference across the meter terminals is identically <strong>zero</strong>. The voltmeter reads <InlineMath math="0\text{ V}" />!</p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) The motional EMF developed across the wingtips is <InlineMath math="\mathcal{E} = 0.360\text{ V}" />.<br />
            (b) A voltmeter moving with the airplane reads <strong>0.00 V</strong>.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> To measure this EMF, one would need stationary ground-based brush contacts touching the wingtips as the jet flies past!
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
              Trap 1: The Closed Loop Translation Fallacy
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Error:</strong> Students calculate <InlineMath math="\mathcal{E} = B\ell v" /> for the front arm of a square loop translating in a uniform magnetic field and conclude current flows.<br />
              <strong>Correction:</strong> Both the front and rear arms cut the same magnetic field at the same speed, generating identical EMFs that push against each other in the loop. The net circulation of EMF is <InlineMath math="\oint \vec{E}\cdot d\vec{\ell} = 0" />, so zero current flows unless the field is non-uniform or the loop is entering/leaving the field.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Forgetting the 1/2 factor in rotational EMF
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> For translation, every point moves at speed <InlineMath math="v" />, yielding <InlineMath math="\mathcal{E} = B\ell v" />. For rotation, linear velocity varies linearly from <InlineMath math="0" /> at the pivot to <InlineMath math="\omega\ell" /> at the tip. The average speed is <InlineMath math="\frac{1}{2}\omega\ell" />, giving <InlineMath math="\mathcal{E} = \frac{1}{2}B\omega\ell^2" />. Do not forget the factor of <InlineMath math="1/2" />!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Open Circuit vs. Closed Circuit Force
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Motional EMF <InlineMath math="\mathcal{E} = B\ell v" /> exists across the ends of a moving conductor whether the circuit is open or closed. However, the magnetic retarding force <InlineMath math="F_B = I\ell B" /> exists <em>only when current flows</em>. In an open circuit, <InlineMath math="I = 0 \implies F_B = 0" />!
            </p>
          </div>
        </div>
      </section>

      {/* Section 09: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 05 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Motional EMF arises from the microscopic magnetic Lorentz force <InlineMath math="\vec{F} = q(\vec{v} \times \vec{B})" /> acting on mobile conduction electrons.</li>
          <li>For straight translation perpendicular to field lines, <InlineMath math="\mathcal{E} = B\ell v" />.</li>
          <li>In a sliding-rail system with total resistance <InlineMath math="R" />, the magnetic opposing force is <InlineMath math="F_B = \frac{B^2\ell^2 v}{R}" />.</li>
          <li>Conservation of power is exact: <InlineMath math="P_{\text{mech}} = F_{\text{ext}}v = \frac{B^2\ell^2 v^2}{R} = I^2 R = P_{\text{elec}}" />.</li>
          <li>For a rod of length <InlineMath math="\ell" /> rotating about one end, <InlineMath math="\mathcal{E}_{\text{rot}} = \frac{1}{2}B\omega\ell^2" />.</li>
        </ul>
      </section>
    </article>
  );
};
