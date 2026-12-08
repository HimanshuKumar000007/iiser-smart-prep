import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ChargedParticleTrajectoryLab } from './ChargedParticleTrajectoryLab';
import {
  Activity,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const ChargedParticleMotionDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Orbital Mechanics in Magnetic Fields: From Auroras to Particle Colliders
        </h2>
        <p>
          High above Earth’s atmosphere, energetic streams of charged solar particles—protons and electrons ejected by coronal mass ejections—collide with the geomagnetic field. Instead of penetrating straight down to the planetary surface, these particles become trapped in invisible magnetic corkscrews, spiraling thousands of kilometers along geomagnetic field lines toward the polar regions. When they finally collide with atmospheric oxygen and nitrogen atoms, they excite the dazzling light displays known as the <em>Aurora Borealis</em> and <em>Aurora Australis</em>.
        </p>
        <p>
          The underlying physics that governs these planetary auroras is identical to the mechanism behind modern mass spectrometers, cyclotrons, and fusion tokamaks: the purely centripetal action of the magnetic Lorentz force. Because the magnetic force <InlineMath math="\vec{F}_B = q(\vec{v} \times \vec{B})" /> acts perpendicularly to the instantaneous velocity at every point, it performs no work and causes no change in speed. Instead, it bends the particle trajectory into precise, mathematically elegant geometric orbits: <strong>circles, straight lines, or helices</strong>.
        </p>
      </section>

      {/* ── Section 02: Fundamental Definitions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Kinematic Classification</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Three Canonical Trajectories in Uniform Magnetic Fields
        </h2>
        <p>
          Let a charged particle with mass <InlineMath math="m" /> and charge <InlineMath math="q" /> enter a region of uniform magnetic field <InlineMath math="\vec{B}" /> with initial velocity <InlineMath math="\vec{v}" />. The nature of its trajectory is governed completely by the angle <InlineMath math="\theta" /> between <InlineMath math="\vec{v}" /> and <InlineMath math="\vec{B}" />:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
              Case 1: θ = 0° or 180°
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Straight-Line Motion</h4>
            <p className="text-xs text-slate-300">
              When <InlineMath math="\vec{v} \parallel \vec{B}" />, <InlineMath math="\sin\theta = 0 \implies \vec{F}_B = 0" />. The particle undergoes unaccelerated, uniform rectilinear motion along the field lines.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Case 2: θ = 90°
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Uniform Circular Orbit</h4>
            <p className="text-xs text-slate-300">
              When <InlineMath math="\vec{v} \perp \vec{B}" />, <InlineMath math="F_B = |q|vB" /> is constant and always points toward the center of curvature. The particle executes uniform circular motion in the plane perpendicular to <InlineMath math="\vec{B}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
              Case 3: 0° &lt; θ &lt; 90°
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Helical Motion</h4>
            <p className="text-xs text-slate-300">
              Velocity decomposes into <InlineMath math="v_\parallel = v\cos\theta" /> (constant axial drift) and <InlineMath math="v_\perp = v\sin\theta" /> (circular rotation). The superposition produces a uniform cylindrical helix.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 03: Mathematical Formulation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Mathematical Formulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Centripetal Equilibrium and Orbital Parameters
        </h2>
        <p>
          When <InlineMath math="\vec{v} \perp \vec{B}" />, the magnetic force provides the entire centripetal force required for circular motion of radius <InlineMath math="r" />:
        </p>
        <BlockMath math="|q|v_\perp B = \frac{m v_\perp^2}{r}" />
        <p>
          Solving directly for orbital radius <InlineMath math="r" />:
        </p>
        <BlockMath math="r = \frac{m v_\perp}{|q|B} = \frac{p_\perp}{|q|B} = \frac{\sqrt{2mK_\perp}}{|q|B}" />
        <p>
          The angular velocity (cyclotron angular frequency) <InlineMath math="\omega_c" /> is:
        </p>
        <BlockMath math="\omega_c = \frac{v_\perp}{r} = \frac{|q|B}{m}" />
        <p>
          From <InlineMath math="\omega_c" />, the period of revolution <InlineMath math="T" /> and the cyclotron frequency <InlineMath math="f_c" /> are obtained:
        </p>
        <BlockMath math="T = \frac{2\pi}{\omega_c} = \frac{2\pi m}{|q|B}, \qquad f_c = \frac{1}{T} = \frac{|q|B}{2\pi m}" />
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed font-mono">
          <strong>The Isochronous Principle:</strong> Notice that neither the period <InlineMath math="T" /> nor the frequency <InlineMath math="f_c" /> depends on the speed <InlineMath math="v" /> or the orbit radius <InlineMath math="r" />! Faster particles travel along larger circles, but they take the EXACT same amount of time to complete one revolution. This invariance is the physical foundation of the cyclotron particle accelerator.
        </div>
      </section>

      {/* ── Section 04: Detailed Step-by-Step Derivations ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Detailed Step-by-Step Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivations: Helical Pitch and Accelerated Orbits
        </h2>

        {/* Derivation 2.1 */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-amber-400 font-heading">
            Derivation 2.1: The Pitch of a Helical Trajectory
          </h3>
          <p className="text-sm text-slate-300">
            Consider a particle entering a uniform field <InlineMath math="\vec{B} = B\hat{k}" /> at an arbitrary angle <InlineMath math="\theta" /> with speed <InlineMath math="v" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Resolve the velocity into orthogonal components.</strong>
            </p>
            <BlockMath math="v_\parallel = v \cos\theta \quad (\text{along } \vec{B}), \qquad v_\perp = v \sin\theta \quad (\text{perpendicular to } \vec{B})" />

            <p>
              <strong>Step 2: Analyze parallel dynamics.</strong>
              <br />
              The magnetic force along <InlineMath math="\vec{B}" /> is <InlineMath math="F_\parallel = q(\vec{v} \times \vec{B})_\parallel \equiv 0" />. Since no force acts parallel to the field, the axial acceleration is zero:
            </p>
            <BlockMath math="a_\parallel = 0 \implies v_\parallel(t) = v\cos\theta = \text{constant}" />

            <p>
              <strong>Step 3: Analyze perpendicular dynamics.</strong>
              <br />
              The transverse component <InlineMath math="v_\perp" /> experiences a continuous centripetal acceleration, producing a circle in the x-y plane of radius:
            </p>
            <BlockMath math="r = \frac{m v_\perp}{|q|B} = \frac{m v\sin\theta}{|q|B}" />

            <p>
              <strong>Step 4: Define and calculate the helical pitch.</strong>
              <br />
              The <strong>pitch</strong> <InlineMath math="p" /> of the helix is defined as the linear distance traveled along the magnetic field line during one complete circular revolution (<InlineMath math="\Delta t = T" />):
            </p>
            <BlockMath math="p = v_\parallel \times T = (v \cos\theta) \left(\frac{2\pi m}{|q|B}\right) = \frac{2\pi m v \cos\theta}{|q|B}" />
          </div>
        </div>

        {/* Derivation 2.2 */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-amber-400 font-heading">
            Derivation 2.2: Radius Expressed in Terms of Accelerating Potential
          </h3>
          <p className="text-sm text-slate-300">
            In competitive examination problems, particles are frequently accelerated from rest through a potential difference <InlineMath math="V_{\text{acc}}" /> before entering the magnetic field.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Apply electrostatic energy conservation.</strong>
              <br />
              Work done by the electric field equals kinetic energy gained:
            </p>
            <BlockMath math="q V_{\text{acc}} = \frac{1}{2}m v^2 \implies v = \sqrt{\frac{2 q V_{\text{acc}}}{m}}" />

            <p>
              <strong>Step 2: Substitute into the orbital radius formula.</strong>
            </p>
            <BlockMath math="r = \frac{m v}{q B} = \frac{m}{q B} \sqrt{\frac{2 q V_{\text{acc}}}{m}} = \frac{1}{B}\sqrt{\frac{2 m V_{\text{acc}}}{q}}" />
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
              For a fixed potential difference V_acc and magnetic field B:
              <br />
              Radius scales as: r ∝ √(m / q)
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Activity className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Cyclotron & Helical Trajectory Simulator
        </h2>
        <p className="text-sm text-slate-300">
          Select different particle species (protons, electrons, alpha particles), adjust their entry velocity and magnetic field, and observe the transitions between circular orbits, helical corkscrews, and straight drifts. Notice the dramatic mass difference between electrons and protons.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <ChargedParticleTrajectoryLab />
      </section>

      {/* ── Section 06: Physical Applications ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Cyclotron: Resonance Particle Acceleration
        </h2>
        <p>
          Invented by Ernest O. Lawrence and M. Stanley Livingston in 1934, the <strong>cyclotron</strong> was the first cyclic particle accelerator capable of accelerating subatomic particles to millions of electron-volts (MeV) using moderate radiofrequency voltages.
        </p>
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Cyclotron Operating Mechanism
          </h4>
          <ul className="list-disc pl-5 space-y-2 text-xs text-slate-300">
            <li>
              <strong>Two D-shaped hollow metallic cavities (Dees):</strong> Immersed in an intense perpendicular magnetic field <InlineMath math="\vec{B}" /> that forces particles into circular paths.
            </li>
            <li>
              <strong>Alternating High-Frequency Oscillator:</strong> Applied across the narrow gap between the Dees. While inside the hollow Dees, the electric field is zero (Faraday cage shielding); the particle accelerates <em>only</em> when crossing the gap.
            </li>
            <li>
              <strong>The Resonance Condition:</strong> Because the revolution period <InlineMath math="T = \frac{2\pi m}{qB}" /> is constant, the oscillator frequency <InlineMath math="f_{\text{osc}}" /> is tuned to match the cyclotron frequency exactly:
              <BlockMath math="f_{\text{osc}} = f_c = \frac{qB}{2\pi m}" />
              Every time the ion reaches the gap, the polarity of the electric field reverses, providing an accelerating kick.
            </li>
            <li>
              <strong>Maximum Kinetic Energy:</strong> As speed increases, the orbital radius grows until it reaches the outer radius of the Dees <InlineMath math="R_{\text{dee}}" />:
              <BlockMath math="v_{\max} = \frac{q B R_{\text{dee}}}{m} \implies K_{\max} = \frac{1}{2}m v_{\max}^2 = \frac{q^2 B^2 R_{\text{dee}}^2}{2m}" />
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Comparison Sheets ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Particle Comparison Table</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Benchmark Ratios
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="text-[11px] font-mono uppercase text-amber-400 border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Condition</th>
                <th className="py-2.5 px-3">Radius Scaling</th>
                <th className="py-2.5 px-3">Ratio: Proton / Alpha Particle</th>
                <th className="py-2.5 px-3">Ratio: Proton / Electron</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              <tr>
                <td className="py-2.5 px-3 text-white">Same Speed (v)</td>
                <td className="py-2.5 px-3 text-cyan-300">r ∝ m / q</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_α = (1)/(4/2) = 1 : 2</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_e = 1836 : 1</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-white">Same Linear Momentum (p)</td>
                <td className="py-2.5 px-3 text-cyan-300">r ∝ 1 / q</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_α = (1/e) / (1/2e) = 2 : 1</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_e = 1 : 1</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-white">Same Kinetic Energy (K)</td>
                <td className="py-2.5 px-3 text-cyan-300">r ∝ √m / q</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_α = (√1/1) / (√4/2) = 1 : 1</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_e = √1836 ≈ 42.8 : 1</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-white">Same Accel. Potential (V)</td>
                <td className="py-2.5 px-3 text-cyan-300">r ∝ √(m / q)</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_α = √(1/1) / √(4/2) = 1 : √2</td>
                <td className="py-2.5 px-3 text-amber-300">r_p / r_e = √1836 ≈ 42.8 : 1</td>
              </tr>
            </tbody>
          </table>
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
          Step-by-step solutions illustrating radius scaling, helical trajectory decomposition, and cyclotron energy boundaries.
        </p>

        {/* Example 2.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 2.1 — Kinetic Energy vs Orbital Radii Ratios
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A proton (<InlineMath math="m_p, q_p = +e" />) and an alpha particle (<InlineMath math="m_\alpha = 4m_p, q_\alpha = +2e" />) are accelerated from rest through identical kinetic energies <InlineMath math="K = 4.0\text{ MeV}" /> and enter a uniform transverse magnetic field <InlineMath math="B = 0.80\text{ T}" />. Determine the ratio of their orbital radii <InlineMath math="r_p / r_\alpha" /> and calculate their cyclotron frequencies.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="K_p = K_\alpha = 4.0\text{ MeV}" />, <InlineMath math="B = 0.80\text{ T}" />, <InlineMath math="m_p = 1.67 \times 10^{-27}\text{ kg}" />, <InlineMath math="e = 1.60 \times 10^{-19}\text{ C}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Relate orbital radius to kinetic energy <InlineMath math="K = p^2 / 2m \implies p = \sqrt{2mK}" />. Substituting momentum into the magnetic radius formula <InlineMath math="r = p / (|q|B)" /> yields:
              </p>
              <BlockMath math="r = \frac{\sqrt{2mK}}{|q|B}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Compute the Scaling Ratio
              </p>
              <BlockMath math="\frac{r_p}{r_\alpha} = \frac{\sqrt{m_p}/q_p}{\sqrt{m_\alpha}/q_\alpha} = \frac{\sqrt{m_p}/e}{\sqrt{4m_p}/(2e)} = \frac{\sqrt{m_p}}{e} \times \frac{2e}{2\sqrt{m_p}} = 1 : 1" />
              <p className="text-xs sm:text-sm text-slate-300">
                For the cyclotron frequency <InlineMath math="f_c = \frac{|q|B}{2\pi m}" />:
              </p>
              <BlockMath math="\frac{f_{c,p}}{f_{c,\alpha}} = \frac{q_p / m_p}{q_\alpha / m_\alpha} = \frac{e / m_p}{2e / (4m_p)} = \frac{e}{m_p} \times \frac{2m_p}{e} = 2 : 1" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Numerical Evaluation
              </p>
              <BlockMath math="f_{c,p} = \frac{(1.60 \times 10^{-19}\text{ C})(0.80\text{ T})}{2\pi(1.67 \times 10^{-27}\text{ kg})} \approx 1.22 \times 10^7\text{ Hz} = 12.2\text{ MHz}" />
              <BlockMath math="f_{c,\alpha} = \frac{12.2\text{ MHz}}{2} = 6.10\text{ MHz}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Radius Ratio: <InlineMath math="r_p / r_\alpha = 1 : 1" /> (Identical orbital trajectories!)</div>
                <div>• Cyclotron Frequency: <InlineMath math="f_{c,p} = 12.2\text{ MHz}" />, <InlineMath math="f_{c,\alpha} = 6.10\text{ MHz}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Even though the alpha particle is four times heavier than the proton, it carries twice the charge. For equal kinetic energy, the square root of mass (<InlineMath math="\sqrt{4} = 2" />) exactly cancels the doubled charge (<InlineMath math="q = 2e" />), resulting in identical radii. However, the proton completes revolutions twice as fast because of its higher charge-to-mass ratio.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 2.2 — Helical Trajectory & Pitch Decomposition
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A proton enters a uniform magnetic field <InlineMath math="\vec{B} = 0.200\hat{k}\text{ T}" /> with initial velocity <InlineMath math="\vec{v} = (3.00\hat{i} + 4.00\hat{k}) \times 10^5\text{ m/s}" />. Decompose the motion into perpendicular and parallel components, and compute the radius of the circular orbit, the cyclotron period, and the pitch of the resulting helix.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="\vec{B} = 0.200\hat{k}\text{ T}" />, <InlineMath math="v_x = 3.00 \times 10^5\text{ m/s}" />, <InlineMath math="v_z = 4.00 \times 10^5\text{ m/s}" />, <InlineMath math="m_p = 1.67 \times 10^{-27}\text{ kg}" />, <InlineMath math="q = +1.60 \times 10^{-19}\text{ C}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Vector Velocity Decomposition
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Because <InlineMath math="\vec{B}" /> points along <InlineMath math="\hat{k}" />:
              </p>
              <BlockMath math="v_\parallel = v_z = 4.00 \times 10^5\text{ m/s}, \quad v_\perp = v_x = 3.00 \times 10^5\text{ m/s}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Compute Orbital Radius and Period
              </p>
              <BlockMath math="r = \frac{m_p v_\perp}{q B} = \frac{(1.67 \times 10^{-27}\text{ kg})(3.00 \times 10^5\text{ m/s})}{(1.60 \times 10^{-19}\text{ C})(0.200\text{ T})} = 1.566 \times 10^{-2}\text{ m} \approx 1.57\text{ cm}" />
              <BlockMath math="T = \frac{2\pi m_p}{q B} = \frac{2\pi(1.67 \times 10^{-27}\text{ kg})}{(1.60 \times 10^{-19}\text{ C})(0.200\text{ T})} = 3.279 \times 10^{-7}\text{ s} \approx 0.328\text{ }\mu\text{s}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Compute Helical Pitch
              </p>
              <BlockMath math="p = v_\parallel T = (4.00 \times 10^5\text{ m/s})(3.279 \times 10^{-7}\text{ s}) = 0.1312\text{ m} \approx 13.1\text{ cm}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Helix Radius: <InlineMath math="r = 1.57\text{ cm}" /> (governed purely by <InlineMath math="v_\perp" />)</div>
                <div>• Revolution Period: <InlineMath math="T = 0.328\text{ }\mu\text{s}" /></div>
                <div>• Helical Pitch: <InlineMath math="p = 13.1\text{ cm}" /> (axial displacement per complete revolution)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The uniform magnetic field exerts zero force along its own axis (<InlineMath math="\vec{F}_{\parallel} = 0" />), allowing the proton to coast at constant velocity <InlineMath math="v_\parallel = 4.00 \times 10^5\text{ m/s}" /> along <InlineMath math="+z" />. Simultaneously, the transverse component undergoes uniform circular motion in the xy-plane, tracing a perfect right-handed spiral.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 2.3 — Cyclotron Energy Ceiling
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER IAT
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A large research cyclotron has an extraction dee radius <InlineMath math="R = 0.60\text{ m}" /> and operates with an electromagnet providing <InlineMath math="B = 1.50\text{ T}" />. Calculate the maximum kinetic energy (in Joules and in MeV) and the extraction velocity for accelerated deuterons (<InlineMath math="m_d = 3.34 \times 10^{-27}\text{ kg}, q = +1.60 \times 10^{-19}\text{ C}" />). Verify whether non-relativistic kinematics remains valid.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.60\text{ m}" />, <InlineMath math="B = 1.50\text{ T}" />, <InlineMath math="m_d = 3.34 \times 10^{-27}\text{ kg}" />, <InlineMath math="q = 1.60 \times 10^{-19}\text{ C}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Equation
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The maximum speed occurs when the orbital radius matches the outer boundary of the dees (<InlineMath math="r = R" />):
              </p>
              <BlockMath math="v_{\max} = \frac{q B R}{m_d}" />
              <BlockMath math="K_{\max} = \frac{1}{2} m_d v_{\max}^2 = \frac{q^2 B^2 R^2}{2m_d}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Substitute Values and Evaluate
              </p>
              <BlockMath math="v_{\max} = \frac{(1.60 \times 10^{-19}\text{ C})(1.50\text{ T})(0.60\text{ m})}{3.34 \times 10^{-27}\text{ kg}} = 4.31 \times 10^7\text{ m/s}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Evaluating the kinetic energy:
              </p>
              <BlockMath math="K_{\max} = \frac{(1.60 \times 10^{-19})^2(1.50)^2(0.60)^2}{2(3.34 \times 10^{-27})} \approx 3.10 \times 10^{-12}\text{ J}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Converting to MeV (<InlineMath math="1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" />):
              </p>
              <BlockMath math="K_{\max} = \frac{3.10 \times 10^{-12}\text{ J}}{1.602 \times 10^{-13}\text{ J/MeV}} \approx 19.4\text{ MeV}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Exit Speed: <InlineMath math="v_{\max} = 4.31 \times 10^7\text{ m/s}" /> (<InlineMath math="\approx 0.144 c" />)</div>
                <div>• Exit Kinetic Energy: <InlineMath math="K_{\max} = 3.10 \times 10^{-12}\text{ J} = 19.4\text{ MeV}" /></div>
                <div>• Non-Relativistic Error: Rest energy <InlineMath math="E_0 = m_d c^2 \approx 1876\text{ MeV}" />. Ratio <InlineMath math="K / E_0 \approx 1.0\%" /> (Relativistic error <InlineMath math="\approx 1\%" />, non-relativistic model valid).</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that the maximum kinetic energy scales as <InlineMath math="B^2 R^2" />. To double the beam energy without changing the magnetic field, one must enlarge the machine to <InlineMath math="\sqrt{2} R" />. At <InlineMath math="v / c \approx 14\%" />, relativistic detuning begins to emerge, setting the practical ceiling for fixed-frequency classical cyclotrons.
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
          Critical Examination Traps in Trajectory Analysis
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "A cyclotron can be used to accelerate electrons to relativistic speeds."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Cyclotrons <strong>cannot</strong> accelerate electrons. Because electrons have extremely small rest mass (<InlineMath math="\sim 0.511\text{ MeV}" />), even a small kinetic energy causes their speed to approach <InlineMath math="c" />. By Einstein's special relativity, their relativistic mass increases (<InlineMath math="m = \gamma m_0" />), which lowers their cyclotron frequency (<InlineMath math="f_c = qB / (2\pi m)" />). The electrons quickly fall out of phase with the fixed oscillator frequency. Special accelerators like <em>Betatrons</em> or <em>Synchrotrons</em> are required for electrons.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "When pitch increases, the radius of the helix must also increase."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Pitch is determined by <InlineMath math="v_\parallel = v\cos\theta" />, whereas radius is determined by <InlineMath math="v_\perp = v\sin\theta" />. As entry angle <InlineMath math="\theta" /> decreases toward zero, <InlineMath math="\cos\theta \to 1" /> (pitch increases) while <InlineMath math="\sin\theta \to 0" /> (radius decreases to zero). They vary in opposite directions for constant total speed!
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
          Module 02 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Orbital Radius Formula
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="r = \frac{m v_\perp}{|q|B} = \frac{p_\perp}{|q|B} = \frac{\sqrt{2mK_\perp}}{|q|B}" />
            </div>
            <p className="text-slate-400 text-[11px]">Directly proportional to transverse momentum, inversely to B.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Cyclotron Frequency & Period
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="f_c = \frac{|q|B}{2\pi m}, \quad T = \frac{2\pi m}{|q|B}" />
            </div>
            <p className="text-slate-400 text-[11px]">Strictly independent of velocity and radius (isochronism).</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Helical Pitch
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="p = v_\parallel T = \frac{2\pi m v \cos\theta}{|q|B}" />
            </div>
            <p className="text-slate-400 text-[11px]">Axial translation during one complete circular cycle.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Max Cyclotron Energy
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="K_{\max} = \frac{q^2 B^2 R_{\text{dee}}^2}{2m}" />
            </div>
            <p className="text-slate-400 text-[11px]">Limited by outer Dee radius and magnet gap field.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
