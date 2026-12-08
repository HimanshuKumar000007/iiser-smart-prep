import { InlineMath, BlockMath } from '../MathView';
import { ProgressiveWaveLab } from './ProgressiveWaveLab';
import { BookOpen, Compass, Zap } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function ProgressiveWaveDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 02</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Displacement Relation in a Progressive Wave
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          The mathematical formulation of travelling disturbances, directional sign conventions, angular wave number, phase relations, particle kinematics vs wave speed, and the classical one-dimensional wave equation.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mathematical Description of a Travelling Disturbance
        </h2>
        <p>
          Consider an arbitrary pulse or continuous disturbance created at time <InlineMath math="t = 0" /> on a taut string. Let the vertical displacement profile at this initial instant be described by a known function of position:
        </p>
        <BlockMath math="y(x, 0) = f(x)" />
        <p>
          If the transmission medium is perfectly <strong>homogeneous, linear, and non-dispersive</strong>, the pulse moves forward with a constant phase velocity <InlineMath math="v" /> without altering its geometric shape.
        </p>
        <p>
          After a time interval <InlineMath math="t" />, every point on the disturbance has translated along the <InlineMath math="+x" /> direction by a distance <InlineMath math="\Delta x = v t" />. Therefore, the displacement of the string at coordinate <InlineMath math="x" /> at time <InlineMath math="t" /> is identical to the displacement that existed at the earlier coordinate <InlineMath math="(x - v t)" /> at time <InlineMath math="t = 0" />:
        </p>
        <BlockMath math="y(x, t) = f(x - vt)" />
        <p>
          Conversely, if the identical disturbance translates along the negative <InlineMath math="-x" /> direction with speed <InlineMath math="v" />, its spatial profile is given by:
        </p>
        <BlockMath math="y(x, t) = f(x + vt)" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            D'Alembert's General Principle
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Any mathematical function whose independent spatial variable <InlineMath math="x" /> and temporal variable <InlineMath math="t" /> appear strictly in the combination <InlineMath math="(x \mp vt)" /> or <InlineMath math="(kx \mp \omega t)" /> represents a rigid travelling wave profile moving at constant speed <InlineMath math="v = \omega/k" />.
          </p>
        </div>
      </section>

      {/* Section 02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Harmonic Progressive Wave Equation
        </h2>
        <p>
          When the source generates continuous simple harmonic oscillations at <InlineMath math="x = 0" />, the disturbance is sinusoidal. Let the motion of the source particle at the origin be:
        </p>
        <BlockMath math="y(0, t) = A \sin(\omega t + \phi_0)" />
        <p>
          A disturbance created at the origin arrives at a downstream coordinate <InlineMath math="x > 0" /> after a finite transit time delay <InlineMath math="\Delta t = x / v" />. Consequently, the motion of the particle at position <InlineMath math="x" /> at time <InlineMath math="t" /> is identical to the motion of the source particle at the earlier time <InlineMath math="(t - x/v)" />:
        </p>
        <BlockMath math="y(x, t) = A \sin\left[ \omega\left(t - \frac{x}{v}\right) + \phi_0 \right] = A \sin\left( \omega t - \frac{\omega}{v}x + \phi_0 \right)" />
        <p>
          Defining the <strong>angular wave number</strong> <InlineMath math="k \equiv \omega / v" /> and adjusting the initial phase constant <InlineMath math="\phi \equiv -\phi_0" />, we obtain the standard canonical progressive wave equation for propagation along the <strong>positive x-axis</strong>:
        </p>
        <BlockMath math="y(x, t) = A \sin(kx - \omega t + \phi)" />
        <p>
          If the wave travels along the <strong>negative x-axis</strong> (<InlineMath math="-x" />), the transit delay becomes <InlineMath math="(t + x/v)" />, yielding:
        </p>
        <BlockMath math="y(x, t) = A \sin(kx + \omega t + \phi)" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
          <h4 className="text-sm font-bold text-cyan-300 font-heading">
            Physical Insight: Why Opposite Signs Mean Forward Motion
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            To track the motion of a specific physical feature of the wave (such as a crest), we follow a point of constant phase:
          </p>
          <BlockMath math="kx - \omega t = \text{constant}" />
          <p className="text-xs sm:text-sm text-white/80">
            Differentiating this relation with respect to time <InlineMath math="t" />:
          </p>
          <BlockMath math="k \frac{dx}{dt} - \omega = 0 \implies \frac{dx}{dt} = +\frac{\omega}{k} > 0" />
          <p className="text-xs sm:text-sm text-white/80">
            Because <InlineMath math="dx/dt > 0" />, the constant-phase feature translates forward toward positive <InlineMath math="x" />. In contrast, for <InlineMath math="(kx + \omega t = C)" />, differentiating gives <InlineMath math="dx/dt = -\omega/k < 0" />, indicating propagation toward negative <InlineMath math="x" />.
          </p>
        </div>
      </section>

      {/* Section 03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Wave Parameters and Fundamental Relationships
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">Angular Wave Number (k)</h4>
            <BlockMath math="k = \frac{2\pi}{\lambda}" />
            <p className="text-xs text-white/70">
              Measures the spatial rate of phase change per unit distance. SI Unit: <InlineMath math="\text{rad/m}" /> or <InlineMath math="\text{m}^{-1}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading">Angular Frequency (ω)</h4>
            <BlockMath math="\omega = 2\pi f = \frac{2\pi}{T}" />
            <p className="text-xs text-white/70">
              Measures the temporal rate of phase change per unit time. SI Unit: <InlineMath math="\text{rad/s}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading">Phase Velocity (v)</h4>
            <BlockMath math="v = \frac{\omega}{k} = f\lambda = \frac{\lambda}{T}" />
            <p className="text-xs text-white/70">
              The speed at which any point of constant phase advances through the medium. SI Unit: <InlineMath math="\text{m/s}" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 04 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Phase and Phase Difference
        </h2>
        <p>
          The total argument of the sinusoidal wave function, <InlineMath math="\Phi(x,t) = (kx - \omega t + \phi)" />, is termed the <strong>instantaneous phase</strong>. It specifies both the displacement and direction of motion of the particle at coordinate <InlineMath math="x" /> and time <InlineMath math="t" />.
        </p>

        <div className="space-y-3">
          <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              1. Spatial Phase Difference (Simultaneous Observation at time t)
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              Let two points along the wave path be located at <InlineMath math="x_1" /> and <InlineMath math="x_2" />. At an identical instant <InlineMath math="t" />, their phase difference is:
            </p>
            <BlockMath math="\Delta\phi = \Phi(x_2, t) - \Phi(x_1, t) = k(x_2 - x_1) = \frac{2\pi}{\lambda}\Delta x" />
            <p className="text-xs text-white/70">
              When the path difference <InlineMath math="\Delta x = n\lambda" /> (integer multiple of wavelength), <InlineMath math="\Delta\phi = 2n\pi" />: the two particles oscillate completely in phase. When <InlineMath math="\Delta x = (n + \frac{1}{2})\lambda" />, <InlineMath math="\Delta\phi = (2n+1)\pi" />: the two particles oscillate in exact opposite phase.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              2. Temporal Phase Difference (At Fixed Coordinate x)
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              At a fixed spatial position <InlineMath math="x" />, the phase difference between two different moments <InlineMath math="t_1" /> and <InlineMath math="t_2" /> is:
            </p>
            <BlockMath math="\Delta\phi = |\Phi(x, t_2) - \Phi(x, t_1)| = \omega(t_2 - t_1) = \frac{2\pi}{T}\Delta t" />
          </div>
        </div>
      </section>

      {/* Section 05 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Particle Velocity and Acceleration in a Progressive Wave
        </h2>
        <p>
          A vital conceptual distinction in wave physics is that <strong>wave speed</strong> (<InlineMath math="v" />) is constant throughout a homogeneous medium, whereas the <strong>particle velocity</strong> (<InlineMath math="v_y" />) of any medium element varies harmonically between <InlineMath math="-v_{\max}" /> and <InlineMath math="+v_{\max}" />.
        </p>

        <p>
          Differentiating the displacement function <InlineMath math="y(x,t) = A\sin(kx - \omega t + \phi)" /> partially with respect to time:
        </p>
        <BlockMath math="v_y(x,t) = \frac{\partial y}{\partial t} = -\omega A \cos(kx - \omega t + \phi)" />
        <p>
          Differentiating once more yields the transverse particle acceleration:
        </p>
        <BlockMath math="a_y(x,t) = \frac{\partial^2 y}{\partial t^2} = -\omega^2 A \sin(kx - \omega t + \phi) = -\omega^2 y(x,t)" />
        <p>
          This confirms that each individual medium element executes simple harmonic motion about its own equilibrium coordinate with natural angular frequency <InlineMath math="\omega" />.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
          <h4 className="text-sm font-bold text-rose-300 font-heading">
            The Fundamental Velocity-Slope Relationship (Master IAT Principle)
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Differentiating <InlineMath math="y(x,t)" /> partially with respect to position gives the local spatial slope of the wave profile:
          </p>
          <BlockMath math="\frac{\partial y}{\partial x} = k A \cos(kx - \omega t + \phi)" />
          <p className="text-xs sm:text-sm text-white/80">
            Comparing this directly with the particle velocity expression <InlineMath math="v_y = -\omega A \cos(kx - \omega t + \phi)" />:
          </p>
          <BlockMath math="v_y = -\left(\frac{\omega}{k}\right) \frac{\partial y}{\partial x} = -v \left(\frac{\partial y}{\partial x}\right)" />
          <p className="text-xs sm:text-sm text-rose-200 font-semibold">
            Particle Velocity Rule: For a wave moving toward <InlineMath math="+x" /> (<InlineMath math="v > 0" />), the transverse particle velocity is the negative of the wave speed multiplied by the wave slope. Wherever the slope is positive (<InlineMath math="\partial y/\partial x > 0" />), the particle moves downward (<InlineMath math="v_y < 0" />). Wherever the slope is negative (<InlineMath math="\partial y/\partial x < 0" />), the particle moves upward (<InlineMath math="v_y > 0" />)!
          </p>
        </div>
      </section>

      {/* Section 06 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Classical 1D Wave Differential Equation
        </h2>
        <p>
          To establish the fundamental law governing all non-dispersive wave motion, compare the second partial spatial derivative of <InlineMath math="y(x,t)" /> with its second partial time derivative:
        </p>
        <BlockMath math="\frac{\partial^2 y}{\partial x^2} = -k^2 A \sin(kx - \omega t + \phi) = -k^2 y" />
        <BlockMath math="\frac{\partial^2 y}{\partial t^2} = -\omega^2 A \sin(kx - \omega t + \phi) = -\omega^2 y" />
        <p>
          Taking the ratio of these two second derivatives:
        </p>
        <BlockMath math="\frac{\partial^2 y / \partial t^2}{\partial^2 y / \partial x^2} = \frac{-\omega^2 y}{-k^2 y} = \left(\frac{\omega}{k}\right)^2 = v^2" />
        <p>
          Rearranging yields the celebrated <strong>one-dimensional wave equation</strong>:
        </p>
        <BlockMath math="\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}" />
        <p className="text-xs sm:text-sm text-white/80">
          This second-order linear partial differential equation is fundamental across all of classical physics. Any physical disturbance whose space and time variations satisfy this equation is guaranteed to propagate without distortion at speed <InlineMath math="v" />.
        </p>
      </section>

      {/* Section 07: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Progressive Wave Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Adjust amplitude, wavelength, frequency, and initial phase. Toggle the wave direction and observe how the transverse particle velocity vectors (red arrows) invert according to <InlineMath math="v_y = -v(\partial y / \partial x)" />.
        </p>

        <ProgressiveWaveLab />
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 02 Summary & Essential Takeaways
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Wave Function:</strong> <InlineMath math="y(x,t) = A\sin(kx - \omega t + \phi)" /> represents motion toward <InlineMath math="+x" />; <InlineMath math="y(x,t) = A\sin(kx + \omega t + \phi)" /> represents motion toward <InlineMath math="-x" />.
          </li>
          <li>
            <strong>Angular Wave Number:</strong> <InlineMath math="k = 2\pi / \lambda" /> (spatial frequency in rad/m).
          </li>
          <li>
            <strong>Phase Speed:</strong> <InlineMath math="v = \omega / k = f\lambda = \lambda / T" />.
          </li>
          <li>
            <strong>Phase vs Path Difference:</strong> <InlineMath math="\Delta\phi = \frac{2\pi}{\lambda}\Delta x" /> (for simultaneous spatial observation).
          </li>
          <li>
            <strong>Particle Kinematics:</strong> <InlineMath math="v_y = -v (\partial y / \partial x)" /> and <InlineMath math="a_y = -\omega^2 y" />.
          </li>
          <li>
            <strong>Wave Equation:</strong> <InlineMath math="\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}" />.
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 03: Speed of a Travelling Wave →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
