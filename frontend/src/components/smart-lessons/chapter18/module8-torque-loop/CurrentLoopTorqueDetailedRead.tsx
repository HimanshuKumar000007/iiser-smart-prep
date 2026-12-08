import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { CurrentLoopTorqueLab } from './CurrentLoopTorqueLab';
import {
  RotateCw,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const CurrentLoopTorqueDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          How Magnetic Fields Cause Rotation: The Motor Principle
        </h2>
        <p>
          From the starter motor in an automobile to the spinning hard-drive spindle and high-speed industrial turbines, modern civilization relies on the conversion of electrical energy into continuous mechanical rotation. The physical principle powering all these devices is the <strong>magnetic torque</strong> exerted by an external magnetic field on a closed current-carrying loop.
        </p>
        <p>
          When a closed planar loop carrying electric current is immersed in a <em>uniform</em> magnetic field, the net translational vector force on the loop is identically zero. However, because the forces acting on opposite sides of the loop act along different lines of action, they constitute a mechanical <strong>couple</strong>. This couple produces a rotational torque that seeks to twist the loop until its magnetic dipole moment aligns perfectly with the external magnetic field.
        </p>
      </section>

      {/* ── Section 02: Mathematical Derivation ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 02 • Detailed Step-by-Step Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 8.1: Torque on a Rectangular Current Loop in a Uniform Field
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <p className="text-sm text-slate-300">
            Consider a rectangular loop <InlineMath math="ABCD" /> of length <InlineMath math="a" /> (sides <InlineMath math="AB" /> and <InlineMath math="CD" />) and width <InlineMath math="b" /> (sides <InlineMath math="BC" /> and <InlineMath math="DA" />), carrying a steady current <InlineMath math="I" />, pivoted to rotate about its central longitudinal axis in a uniform magnetic field <InlineMath math="\vec{B}" />.
            Let <InlineMath math="\hat{n}" /> be the unit normal vector to the plane of the loop (oriented by the right-hand grip rule), and let <InlineMath math="\theta" /> be the angle between <InlineMath math="\hat{n}" /> and <InlineMath math="\vec{B}" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Analyze forces on the horizontal arms (BC and DA).</strong>
              <br />
              Sides <InlineMath math="BC" /> and <InlineMath math="DA" /> each have length <InlineMath math="b" />. The magnetic forces acting on them are:
            </p>
            <BlockMath math="\vec{F}_{BC} = I(\vec{L}_{BC} \times \vec{B}), \qquad \vec{F}_{DA} = I(\vec{L}_{DA} \times \vec{B})" />
            <p className="text-xs text-slate-400">
              Because currents flow in opposite directions along these sides, <InlineMath math="\vec{F}_{BC} = -\vec{F}_{DA}" />. Furthermore, these two forces act along the exact same line of action (the central pivot axis). They cancel each other translationally AND exert zero rotational torque about the axis!
            </p>

            <p>
              <strong>Step 2: Analyze forces on the vertical arms (AB and CD).</strong>
              <br />
              Sides <InlineMath math="AB" /> and <InlineMath math="CD" /> have length <InlineMath math="a" /> and are strictly perpendicular to the magnetic field <InlineMath math="\vec{B}" /> (<InlineMath math="\sin 90^\circ = 1" />):
            </p>
            <BlockMath math="F_1 = F_2 = I a B" />
            <p className="text-xs text-slate-400">
              By the right-hand rule, <InlineMath math="\vec{F}_1" /> points perpendicularly out of the page and <InlineMath math="\vec{F}_2" /> points into the page. These forces are equal in magnitude and opposite in direction (<InlineMath math="\vec{F}_1 + \vec{F}_2 = 0" />), confirming that the <strong>net translational force is strictly zero</strong>.
            </p>

            <p>
              <strong>Step 3: Calculate the lever arm and resulting couple torque.</strong>
              <br />
              Looking down at the loop from above, the perpendicular distance between the lines of action of <InlineMath math="\vec{F}_1" /> and <InlineMath math="\vec{F}_2" /> (the lever arm) is:
            </p>
            <BlockMath math="d_{\text{arm}} = b \sin\theta" />
            <p className="text-xs text-slate-300">
              The magnitude of the torque exerted by this force couple is:
            </p>
            <BlockMath math="\tau = F_1 \times d_{\text{arm}} = (I a B) (b \sin\theta) = I (a b) B \sin\theta" />
            <p className="text-xs text-slate-300">
              Since the surface area of the rectangular loop is <InlineMath math="A = a b" />, this simplifies to:
            </p>
            <BlockMath math="\tau = I A B \sin\theta" />
            <p className="text-xs text-slate-300">
              For a tightly wound coil consisting of <InlineMath math="N" /> turns:
            </p>
            <BlockMath math="\tau = N I A B \sin\theta" />

            <p>
              <strong>Step 4: Formulate the vector cross-product equation.</strong>
              <br />
              Define the <strong>magnetic dipole moment vector</strong> of the coil as:
            </p>
            <BlockMath math="\vec{\mu} = N I \vec{A} = N I A \hat{n}" />
            <p className="text-xs text-slate-300">
              The torque vector is expressed compactly as:
            </p>
            <BlockMath math="\vec{\tau} = \vec{\mu} \times \vec{B}" />
            <p className="text-xs text-emerald-400 font-mono">
              Universal Validity: Although derived for a rectangular loop, the vector relation τ = μ × B holds rigorously for planar current loops of ANY arbitrary geometric shape (circles, triangles, ellipses, irregular polygons)!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 03: Magnetic Potential Energy ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 03 • Magnetic Potential Energy</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 8.2: Potential Energy Landscape and Equilibrium States
        </h2>
        <p>
          Because the magnetic field exerts a restoring torque on the current loop, rotating the loop against this torque requires work by an external agent. This work is stored as <strong>magnetic potential energy</strong> <InlineMath math="U" />.
        </p>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <p className="text-sm text-slate-300">
            The differential work done by an external torque to rotate the dipole through angle <InlineMath math="d\theta" /> without angular acceleration is:
          </p>
          <BlockMath math="dW = \tau_{\text{ext}}\,d\theta = (\mu B \sin\theta) d\theta" />
          <p className="text-sm text-slate-300">
            Integrating from a reference angle <InlineMath math="\theta = 90^\circ" /> (where <InlineMath math="U(90^\circ) = 0" /> by convention) to angle <InlineMath math="\theta" />:
          </p>
          <BlockMath math="U(\theta) = \int_{90^\circ}^\theta \mu B \sin\theta'\,d\theta' = \mu B [-\cos\theta']_{90^\circ}^\theta = -\mu B \cos\theta" />
          <p className="text-sm text-slate-300">
            In vector dot-product notation:
          </p>
          <BlockMath math="U = -\vec{\mu} \cdot \vec{B}" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
              Stable Equilibrium (θ = 0°)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When <InlineMath math="\vec{\mu} \parallel \vec{B}" />:
              <br />
              • Torque: <InlineMath math="\tau = \mu B \sin(0^\circ) = 0" />.
              <br />
              • Potential Energy: <InlineMath math="U_{\min} = -\mu B \cos(0^\circ) = -\mu B" /> (Minimum energy well!).
              <br />
              If slightly perturbed, a restoring torque acts to pull the dipole back to <InlineMath math="\theta = 0^\circ" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Unstable Equilibrium (θ = 180°)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When <InlineMath math="\vec{\mu}" /> is antiparallel to <InlineMath math="\vec{B}" />:
              <br />
              • Torque: <InlineMath math="\tau = \mu B \sin(180^\circ) = 0" />.
              <br />
              • Potential Energy: <InlineMath math="U_{\max} = -\mu B \cos(180^\circ) = +\mu B" /> (Maximum energy peak!).
              <br />
              Any infinitesimal perturbation causes the loop to flip spontaneously toward <InlineMath math="\theta = 0^\circ" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 04: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <RotateCw className="w-4 h-4" />
          <span>Section 04 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Current Loop Torque & Energy Explorer
        </h2>
        <p className="text-sm text-slate-300">
          Rotate the current coil in the uniform field below. Observe how the mechanical torque couple peaks at <InlineMath math="\theta = 90^\circ" /> and vanishes at <InlineMath math="\theta = 0^\circ" /> and <InlineMath math="180^\circ" />, while tracking the potential energy curve.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <CurrentLoopTorqueLab />
      </section>

      {/* ── Section 05: The Electric Motor Principle ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 05 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Direct Current (DC) Electric Motor
        </h2>
        <p>
          If a simple current loop were placed in a uniform magnetic field, it would oscillate briefly and settle into stable equilibrium at <InlineMath math="\theta = 0^\circ" />. To produce continuous rotary motion in an electric motor, the torque must never be allowed to reverse direction!
        </p>
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">
            The Split-Ring Commutator Solution
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            In a DC motor, the coil terminals are connected to a <strong>split-ring commutator</strong> that rotates with the shaft against stationary carbon brushes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-300">
            <li>
              Every time the loop passes through the zero-torque neutral plane (<InlineMath math="\theta = 0^\circ" />), the split rings switch contact from one brush to the other.
            </li>
            <li>
              This automatically <strong>reverses the direction of electric current</strong> through the loop every half revolution.
            </li>
            <li>
              Consequently, the torque <InlineMath math="\tau" /> continues pushing the rotor in the same rotational sense throughout the entire 360° cycle, sustaining continuous angular velocity and delivering output mechanical power <InlineMath math="P = \tau \omega" />!
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 06: Galvanometer Torsional Equilibrium & Stability Dynamics ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 06 • Torsional Equilibrium & Stability Dynamics</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Restoring Torques, Equilibrium Angles, and Harmonic Oscillations
        </h2>
        <div className="p-5 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-3 text-sm text-slate-300">
          <p>
            When a current loop is suspended by a delicate elastic suspension or hairspring with torsional spring constant <InlineMath math="C" /> (in <InlineMath math="\text{N}\cdot\text{m/rad}" />), rotation by angle <InlineMath math="\theta" /> develops an elastic restoring torque <InlineMath math="\tau_{\text{restoring}} = -C\theta" />.
          </p>
          <p>
            In equilibrium, the magnetic deflecting torque balances the torsional restoring torque:
          </p>
          <BlockMath math="\tau_{\text{mag}} = \tau_{\text{spring}} \implies N I A B \sin\theta = C \theta" />
          <p>
            For small angular deflections where <InlineMath math="\sin\theta \approx \theta" /> or when a radial magnetic field is used (where <InlineMath math="\sin\theta \equiv 1" />), the deflection angle is directly proportional to current: <InlineMath math="\theta = \left(\frac{NAB}{C}\right) I" />. For small perturbations about the equilibrium orientation in a uniform field, the coil executes simple harmonic torsional oscillations with angular frequency <InlineMath math="\omega = \sqrt{\frac{\mu B + C}{I_{\text{rot}}}}" />.
          </p>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps: Angle Definitions
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Angle With Field vs. Angle With Loop Plane
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Always read the question text with surgical precision!
              <br />
              • If the problem states: <em>"The normal to the coil makes angle <InlineMath math="\theta" /> with the magnetic field"</em>, use:
              <BlockMath math="\tau = N I A B \sin\theta" />
              • If the problem states: <em>"The plane of the coil makes angle <InlineMath math="\alpha" /> with the magnetic field"</em>, then <InlineMath math="\theta = 90^\circ - \alpha" />, so:
              <BlockMath math="\tau = N I A B \sin(90^\circ - \alpha) = N I A B \cos\alpha" />
              Conflating <InlineMath math="\sin" /> and <InlineMath math="\cos" /> due to careless reading of the angle reference is the #1 source of lost marks in competitive magnetostatics questions!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Work Done in Rotating a Loop from 0° to 180°
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              To rotate a current loop from stable equilibrium (<InlineMath math="\theta_1 = 0^\circ" />) to unstable equilibrium (<InlineMath math="\theta_2 = 180^\circ" />):
            </p>
            <BlockMath math="W = \Delta U = U(180^\circ) - U(0^\circ) = (+\mu B) - (-\mu B) = +2\mu B" />
            <p className="text-xs text-slate-300 font-mono">
              The external work required is exactly 2μB (not zero, and not μB)!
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
          Work through these textbook examples to master torque evaluations on inclined coils, potential energy transitions, and torsional harmonic oscillation frequencies.
        </p>

        {/* Example 8.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 8.1 — Rectangular Coil with Inclined Plane in Uniform Field
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A rectangular coil of dimensions <InlineMath math="a = 12.0\text{ cm} = 0.120\text{ m}" /> and <InlineMath math="b = 8.00\text{ cm} = 0.080\text{ m}" /> has <InlineMath math="N = 50\text{ turns}" /> and carries a steady current <InlineMath math="I = 2.00\text{ A}" />. It is placed in a uniform horizontal magnetic field <InlineMath math="B = 0.400\text{ T}" />. If the plane of the coil makes an angle of <InlineMath math="\alpha = 30.0^\circ" /> with the direction of the magnetic field, calculate:
              (a) the magnetic dipole moment <InlineMath math="\mu" /> of the coil,
              (b) the angle <InlineMath math="\theta" /> between the magnetic moment vector <InlineMath math="\vec{\mu}" /> and <InlineMath math="\vec{B}" />, and
              (c) the magnitude of the deflecting torque <InlineMath math="\tau" /> acting on the coil.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="A = 0.120\text{ m} \times 0.080\text{ m} = 9.60 \times 10^{-3}\text{ m}^2" />, <InlineMath math="N = 50" />, <InlineMath math="I = 2.00\text{ A}" />, <InlineMath math="B = 0.400\text{ T}" />, plane angle <InlineMath math="\alpha = 30.0^\circ" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The magnetic moment magnitude is <InlineMath math="\mu = N I A" />, oriented perpendicular to the coil plane.
                Because <InlineMath math="\vec{\mu}" /> is normal to the coil plane, the angle between <InlineMath math="\vec{\mu}" /> and the field is the complement of the plane angle: <InlineMath math="\theta = 90^\circ - \alpha = 90^\circ - 30^\circ = 60^\circ" />.
                The mechanical torque magnitude is given by the cross product: <InlineMath math="\tau = |\vec{\mu} \times \vec{B}| = \mu B \sin\theta = \mu B \cos\alpha" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="\mu = N I A, \qquad \theta = 90^\circ - \alpha, \qquad \tau = \mu B \sin\theta" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\mu = 50 \times (2.00\text{ A}) \times (9.60 \times 10^{-3}\text{ m}^2) = 0.960\text{ A}\cdot\text{m}^2" />
              <BlockMath math="\theta = 90^\circ - 30.0^\circ = 60.0^\circ" />
              <BlockMath math="\tau = (0.960\text{ A}\cdot\text{m}^2)(0.400\text{ T})\sin 60.0^\circ = (0.384\text{ N}\cdot\text{m})\left(\frac{\sqrt{3}}{2}\right)" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="\tau = 0.192 \times \sqrt{3}\text{ N}\cdot\text{m} \approx 0.192 \times 1.73205\text{ N}\cdot\text{m} \approx 0.3326\text{ N}\cdot\text{m} = 0.333\text{ N}\cdot\text{m}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Magnetic Moment: <InlineMath math="\mu = 0.960\text{ A}\cdot\text{m}^2 = 0.960\text{ J/T}" /></div>
                <div>• Effective Dipole Angle: <InlineMath math="\theta = 60.0^\circ" /></div>
                <div>• Deflecting Torque: <InlineMath math="\tau = 0.333\text{ N}\cdot\text{m}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that if a student incorrectly took <InlineMath math="\theta = 30^\circ" />, they would obtain <InlineMath math="\tau = 0.192\text{ N}\cdot\text{m}" />, underestimating torque by <InlineMath math="\approx 42\%" />! Always distinguish between the plane of the coil and the area normal vector.
              </p>
            </div>
          </div>
        </div>

        {/* Example 8.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 8.2 — Mechanical Work Done in Flipping a Current Loop (0° to 180°)
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A circular coil of radius <InlineMath math="R = 6.00\text{ cm} = 0.060\text{ m}" /> with <InlineMath math="N = 80\text{ turns}" /> carrying current <InlineMath math="I = 1.50\text{ A}" /> rests in stable equilibrium in a uniform external magnetic field <InlineMath math="B = 0.500\text{ T}" /> (<InlineMath math="\theta = 0^\circ" />).
              (a) Calculate its initial potential energy <InlineMath math="U_i" />.
              (b) How much mechanical work <InlineMath math="W_{\text{ext}}" /> must an external agent perform to slowly rotate the coil by <InlineMath math="180^\circ" /> to its antiparallel orientation?
              (c) What is the torque at the intermediate orientation <InlineMath math="\theta = 90^\circ" />?
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.060\text{ m}" />, <InlineMath math="A = \pi R^2 = \pi (0.060\text{ m})^2 \approx 0.01131\text{ m}^2" />, <InlineMath math="N = 80" />, <InlineMath math="I = 1.50\text{ A}" />, <InlineMath math="B = 0.500\text{ T}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The magnetic potential energy of a dipole in a field is <InlineMath math="U(\theta) = -\vec{\mu} \cdot \vec{B} = -\mu B \cos\theta" />.
                The mechanical work done by an external agent without changing kinetic energy is equal to the increase in potential energy: <InlineMath math="W_{\text{ext}} = \Delta U = U(180^\circ) - U(0^\circ) = (+\mu B) - (-\mu B) = +2\mu B" />.
                At <InlineMath math="\theta = 90^\circ" />, torque is maximized: <InlineMath math="\tau = \mu B \sin 90^\circ = \mu B" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="\mu = N I (\pi R^2), \qquad U_i = -\mu B, \qquad W_{\text{ext}} = 2\mu B, \qquad \tau(90^\circ) = \mu B" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\mu = 80 \times (1.50\text{ A}) \times \pi (0.060\text{ m})^2 = 120 \times 0.0036\pi = 0.432\pi\text{ A}\cdot\text{m}^2 \approx 1.3572\text{ A}\cdot\text{m}^2" />
              <BlockMath math="U_i = -(1.3572\text{ A}\cdot\text{m}^2)(0.500\text{ T}) \approx -0.6786\text{ J}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="W_{\text{ext}} = 2 \times (1.3572\text{ A}\cdot\text{m}^2 \times 0.500\text{ T}) = 2 \times 0.6786\text{ J} = 1.3572\text{ J} \approx 1.357\text{ J}" />
              <BlockMath math="\tau(90^\circ) = (1.3572\text{ A}\cdot\text{m}^2)(0.500\text{ T}) \approx 0.679\text{ N}\cdot\text{m}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Initial Potential Energy: <InlineMath math="U_i = -0.679\text{ J}" /> (stable ground state)</div>
                <div>• Work to Flip Coil by 180°: <InlineMath math="W_{\text{ext}} = +1.357\text{ J}" /></div>
                <div>• Peak Torque (at 90°): <InlineMath math="\tau_{\max} = 0.679\text{ N}\cdot\text{m}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                At <InlineMath math="\theta = 180^\circ" />, torque is zero, but the loop is situated at the top of an energy barrier (<InlineMath math="U = +0.679\text{ J}" />). The slightest angular disturbance will trigger a release of stored potential energy, spontaneously spinning the loop back to <InlineMath math="\theta = 0^\circ" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 8.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 8.3 — Torsional Spring Equilibrium & Small-Angle Harmonic Oscillation
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A light rectangular coil of area <InlineMath math="A = 20.0\text{ cm}^2 = 2.00 \times 10^{-3}\text{ m}^2" /> with <InlineMath math="N = 100\text{ turns}" /> carrying steady current <InlineMath math="I = 0.100\text{ A}" /> is suspended in a uniform magnetic field <InlineMath math="B = 0.200\text{ T}" /> by a torsion fiber of torsional stiffness constant <InlineMath math="C = 1.00 \times 10^{-4}\text{ N}\cdot\text{m/rad}" />. If the coil possesses rotational inertia <InlineMath math="I_{\text{rot}} = 2.00 \times 10^{-5}\text{ kg}\cdot\text{m}^2" />, calculate the angular frequency <InlineMath math="\omega" /> and natural period <InlineMath math="T" /> of small-angle torsional oscillations about the aligned equilibrium position.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="A = 2.00 \times 10^{-3}\text{ m}^2" />, <InlineMath math="N = 100" />, <InlineMath math="I = 0.100\text{ A}" />, <InlineMath math="B = 0.200\text{ T}" />, <InlineMath math="C = 1.00 \times 10^{-4}\text{ N}\cdot\text{m/rad}" />, <InlineMath math="I_{\text{rot}} = 2.00 \times 10^{-5}\text{ kg}\cdot\text{m}^2" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                For small angular displacement <InlineMath math="\theta" /> (<InlineMath math="\sin\theta \approx \theta" />), the magnetic restoring torque is <InlineMath math="\tau_{\text{mag}} = -\mu B \sin\theta \approx -\mu B \theta" />.
                The mechanical suspension wire contributes restoring torque <InlineMath math="\tau_{\text{fiber}} = -C \theta" />.
                Applying Newton's second law for rotation:
              </p>
              <BlockMath math="I_{\text{rot}} \frac{d^2\theta}{dt^2} = -(\mu B + C)\theta \implies \frac{d^2\theta}{dt^2} + \left( \frac{\mu B + C}{I_{\text{rot}}} \right)\theta = 0" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="\mu = N I A, \qquad \omega = \sqrt{\frac{\mu B + C}{I_{\text{rot}}}}, \qquad T = \frac{2\pi}{\omega}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\mu = 100 \times (0.100\text{ A}) \times (2.00 \times 10^{-3}\text{ m}^2) = 0.0200\text{ A}\cdot\text{m}^2" />
              <BlockMath math="\mu B = (0.0200\text{ A}\cdot\text{m}^2)(0.200\text{ T}) = 4.00 \times 10^{-3}\text{ N}\cdot\text{m/rad}" />
              <BlockMath math="k_{\text{eff}} = \mu B + C = 4.00 \times 10^{-3} + 0.10 \times 10^{-3} = 4.10 \times 10^{-3}\text{ N}\cdot\text{m/rad}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="\omega = \sqrt{\frac{4.10 \times 10^{-3}\text{ N}\cdot\text{m/rad}}{2.00 \times 10^{-5}\text{ kg}\cdot\text{m}^2}} = \sqrt{205}\text{ rad/s} \approx 14.32\text{ rad/s}" />
              <BlockMath math="T = \frac{2\pi}{\omega} = \frac{2\pi}{14.32\text{ rad/s}} \approx 0.439\text{ s}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Effective Torsional Restoring Stiffness: <InlineMath math="k_{\text{eff}} = 4.10 \times 10^{-3}\text{ N}\cdot\text{m/rad}" /></div>
                <div>• Angular Oscillation Frequency: <InlineMath math="\omega \approx 14.32\text{ rad/s}" /> (<InlineMath math="f \approx 2.28\text{ Hz}" />)</div>
                <div>• Natural Period: <InlineMath math="T \approx 0.439\text{ s}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that the external magnetic field provides <InlineMath math="\approx 97.6\%" /> of the total restoring stiffness (<InlineMath math="4.00 \times 10^{-3}" /> vs <InlineMath math="0.10 \times 10^{-3}" />). In vibration magnetometers, measuring the shift in oscillation period between zero-field and applied-field states allows ultra-precise measurement of unknown dipole moments.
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
              Incorrect: "When torque is zero, the magnetic potential energy must also be zero."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> When torque is zero (<InlineMath math="\theta = 0^\circ" /> or <InlineMath math="180^\circ" />), potential energy is at its <strong>extreme values</strong>: minimum <InlineMath math="U = -\mu B" /> or maximum <InlineMath math="U = +\mu B" />! Potential energy is zero at <InlineMath math="\theta = 90^\circ" />, which is precisely where torque is at its absolute maximum (<InlineMath math="\tau = \mu B" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "A current loop in a non-uniform magnetic field experiences zero net force."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> In a <em>uniform</em> magnetic field, <InlineMath math="\vec{F}_{\text{net}} = 0" />. But in a <em>non-uniform</em> magnetic field with spatial gradients, opposite sides of the loop experience unequal magnetic forces. The loop experiences both a net torque AND a non-zero net translational force: <InlineMath math="\vec{F}_{\text{net}} = \nabla(\vec{\mu} \cdot \vec{B})" />!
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
          Module 08 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Magnetic Torque Vector
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{\tau} = \vec{\mu} \times \vec{B}, \quad \tau = N I A B \sin\theta" />
            </div>
            <p className="text-slate-400 text-[11px]">Valid for any closed planar loop; θ measured from area normal.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Magnetic Potential Energy
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="U = -\vec{\mu} \cdot \vec{B} = -\mu B \cos\theta" />
            </div>
            <p className="text-slate-400 text-[11px]">Minimum at 0° (stable); maximum at 180° (unstable).</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Rotation Work Done
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="W = \mu B(\cos\theta_1 - \cos\theta_2)" />
            </div>
            <p className="text-slate-400 text-[11px]">Work performed by external agent against magnetic torque.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Net Force in Uniform Field
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{F}_{\text{net}} = \oint I(d\vec{\ell} \times \vec{B}) \equiv 0" />
            </div>
            <p className="text-slate-400 text-[11px]">Zero translational force; pure rotational couple.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
