import { InlineMath, BlockMath } from '../MathView';
import { SuperpositionLab } from './SuperpositionLab';
import { BookOpen, Compass, Zap } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function SuperpositionDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 04</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          The Principle of Superposition of Waves
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          Linear algebraic wave combination, constructive and destructive interference, resultant amplitude derivation, standing wave formation, nodes, antinodes, and fixed-string harmonics.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Superposition Principle in Linear Media
        </h2>
        <p>
          When two or more waves traverse the same region of a physical medium simultaneously, each wave proceeds completely unaffected by the presence of the others.
        </p>
        <p>
          The <strong>Principle of Superposition</strong> states:
        </p>
        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center font-heading text-sm sm:text-base text-amber-300">
          The net displacement of any medium particle at position <InlineMath math="x" /> and time <InlineMath math="t" /> is equal to the algebraic sum of the individual displacements that would be produced by each wave independently:
          <BlockMath math="y_{\text{resultant}}(x, t) = y_1(x, t) + y_2(x, t) + \cdots + y_n(x, t)" />
        </div>
        <p className="text-xs sm:text-sm text-white/80">
          Mathematically, this principle holds because the classical wave equation <InlineMath math="\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}" /> is a <strong>linear homogeneous differential equation</strong>. If <InlineMath math="y_1" /> and <InlineMath math="y_2" /> are independent solutions, any linear combination <InlineMath math="(c_1 y_1 + c_2 y_2)" /> is identically guaranteed to be an exact solution.
        </p>
      </section>

      {/* Section 02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interference of Two Coherent Waves
        </h2>
        <p>
          When two sinusoidal waves of identical frequency <InlineMath math="\omega" /> and wave number <InlineMath math="k" /> propagate in the same direction with amplitudes <InlineMath math="A_1" /> and <InlineMath math="A_2" /> and constant relative phase difference <InlineMath math="\Delta\phi" />:
        </p>
        <BlockMath math="y_1(x, t) = A_1 \sin(kx - \omega t)" />
        <BlockMath math="y_2(x, t) = A_2 \sin(kx - \omega t + \Delta\phi)" />
        <p>
          Applying the trigonometric expansion <InlineMath math="\sin(\theta + \Delta\phi) = \sin\theta\cos\Delta\phi + \cos\theta\sin\Delta\phi" />:
        </p>
        <BlockMath math="y_{\text{res}} = (A_1 + A_2\cos\Delta\phi)\sin(kx - \omega t) + (A_2\sin\Delta\phi)\cos(kx - \omega t)" />
        <p>
          Using phasor vector addition, this combines into a single resultant sinusoidal wave:
        </p>
        <BlockMath math="y_{\text{res}}(x, t) = A_R \sin(kx - \omega t + \theta)" />
        <p>
          Where the resultant amplitude <InlineMath math="A_R" /> is given by the law of cosines:
        </p>
        <BlockMath math="A_R = \sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \cos\Delta\phi}" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300 font-heading">1. Constructive Interference</h4>
            <p className="text-xs sm:text-sm text-white/80">
              Occurs when the two waves arrive exactly in phase:
            </p>
            <BlockMath math="\Delta\phi = 2n\pi \implies \cos\Delta\phi = +1 \quad (n = 0, 1, 2, \dots)" />
            <p className="text-xs sm:text-sm text-white/80">
              Path difference condition: <InlineMath math="\Delta x = n\lambda" />.
            </p>
            <BlockMath math="A_{\max} = A_1 + A_2" />
            <p className="text-xs text-emerald-300">
              If <InlineMath math="A_1 = A_2 = A" />, resultant amplitude doubles to <InlineMath math="2A" />, and intensity quadruples: <InlineMath math="I_{\max} \propto (2A)^2 = 4I_0" />!
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <h4 className="text-sm font-bold text-rose-300 font-heading">2. Destructive Interference</h4>
            <p className="text-xs sm:text-sm text-white/80">
              Occurs when the two waves arrive in exact opposite phase:
            </p>
            <BlockMath math="\Delta\phi = (2n + 1)\pi \implies \cos\Delta\phi = -1" />
            <p className="text-xs sm:text-sm text-white/80">
              Path difference condition: <InlineMath math="\Delta x = (n + \frac{1}{2})\lambda" />.
            </p>
            <BlockMath math="A_{\min} = |A_1 - A_2|" />
            <p className="text-xs text-rose-300">
              If <InlineMath math="A_1 = A_2 = A" />, complete cancellation occurs: <InlineMath math="A_{\min} = 0" /> and <InlineMath math="I_{\min} = 0" />.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-1.5">
          <h4 className="text-sm font-bold text-amber-300 font-heading">Energy Conservation in Interference</h4>
          <p className="text-xs sm:text-sm text-white/80">
            Destructive interference does <strong>not</strong> destroy energy. Rather, energy is spatially redistributed from destructive interference regions into constructive interference regions. The spatial average of the resultant intensity across one complete wavelength is:
          </p>
          <BlockMath math="\langle I \rangle = \frac{1}{2\pi}\int_0^{2\pi} (I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi)\,d\phi = I_1 + I_2" />
          <p className="text-xs text-white/70">
            Total energy is strictly conserved across the entire wavefield!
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
          Standing Waves (Stationary Waves)
        </h2>
        <p>
          When two identical sinusoidal waves of equal amplitude <InlineMath math="A" />, wavelength <InlineMath math="\lambda" />, and frequency <InlineMath math="\omega" /> travel through a medium in <strong>opposite directions</strong>, their superposition forms a <strong>standing (or stationary) wave</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Mathematical Derivation of the Standing Wave Equation
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Let the forward-travelling wave be <InlineMath math="y_1(x,t) = A\sin(kx - \omega t)" /> and the backward-travelling wave be <InlineMath math="y_2(x,t) = A\sin(kx + \omega t)" />. The resultant displacement is:
          </p>
          <BlockMath math="y(x,t) = y_1(x,t) + y_2(x,t) = A\left[ \sin(kx - \omega t) + \sin(kx + \omega t) \right]" />
          <p className="text-xs sm:text-sm text-white/80">
            Applying the standard sum-to-product trigonometric identity:
          </p>
          <BlockMath math="\sin C + \sin D = 2\sin\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)" />
          <p className="text-xs sm:text-sm text-white/80">
            With <InlineMath math="C = kx + \omega t" /> and <InlineMath math="D = kx - \omega t" />, we find <InlineMath math="\frac{C+D}{2} = kx" /> and <InlineMath math="\frac{C-D}{2} = \omega t" />:
          </p>
          <BlockMath math="y(x,t) = [2A\sin(kx)] \cos(\omega t)" />
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">Anatomy of a Standing Wave:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
              <h5 className="text-sm font-bold text-rose-300 font-heading">Nodes (Positions of Zero Oscillation)</h5>
              <p className="text-xs text-white/80">
                Points where the spatial amplitude is permanently zero:
              </p>
              <BlockMath math="\sin(kx) = 0 \implies kx = n\pi \implies \left(\frac{2\pi}{\lambda}\right)x = n\pi" />
              <BlockMath math="x_N = n \left(\frac{\lambda}{2}\right) \quad (n = 0, 1, 2, \dots)" />
              <p className="text-xs text-white/70">
                Nodes are located at <InlineMath math="x = 0, \frac{\lambda}{2}, \lambda, \frac{3\lambda}{2}, \dots" />. The separation between any two successive nodes is strictly <InlineMath math="\lambda / 2" />.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
              <h5 className="text-sm font-bold text-emerald-300 font-heading">Antinodes (Positions of Maximum Amplitude)</h5>
              <p className="text-xs text-white/80">
                Points where the spatial amplitude achieves its maximum value (<InlineMath math="2A" />):
              </p>
              <BlockMath math="|\sin(kx)| = 1 \implies kx = \left(n + \frac{1}{2}\right)\pi" />
              <BlockMath math="x_A = \left(n + \frac{1}{2}\right)\frac{\lambda}{2} \quad (n = 0, 1, 2, \dots)" />
              <p className="text-xs text-white/70">
                Antinodes are located at <InlineMath math="x = \frac{\lambda}{4}, \frac{3\lambda}{4}, \frac{5\lambda}{4}, \dots" />. The distance between a node and its adjacent antinode is strictly <InlineMath math="\lambda / 4" />.
              </p>
            </div>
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
          Normal Modes of a String Fixed at Both Ends
        </h2>
        <p>
          Consider a flexible string of length <InlineMath math="L" /> rigidly clamped at both ends (<InlineMath math="x = 0" /> and <InlineMath math="x = L" />).
        </p>
        <p>
          Because the ends are fixed, the boundary conditions enforce:
        </p>
        <BlockMath math="y(0, t) = 0 \quad \text{and} \quad y(L, t) = 0 \quad (\text{for all } t)" />
        <p>
          Substituting <InlineMath math="x = L" /> into the standing wave equation <InlineMath math="y(L,t) = [2A\sin(kL)]\cos(\omega t) = 0" /> requires:
        </p>
        <BlockMath math="\sin(kL) = 0 \implies kL = n\pi \quad (n = 1, 2, 3, \dots)" />
        <p>
          Since <InlineMath math="k = 2\pi / \lambda" />, this quantizes the allowed resonant wavelengths:
        </p>
        <BlockMath math="\lambda_n = \frac{2L}{n} \quad (n = 1, 2, 3, \dots)" />
        <p>
          The corresponding discrete resonant natural frequencies (harmonics) are:
        </p>
        <BlockMath math="f_n = \frac{v}{\lambda_n} = n \left(\frac{v}{2L}\right) = \frac{n}{2L}\sqrt{\frac{F_T}{\mu}}" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase">Mode n = 1</span>
            <h5 className="text-sm font-bold text-white font-heading">Fundamental (1st Harmonic)</h5>
            <p className="text-xs text-white/70">
              <InlineMath math="\lambda_1 = 2L" />, <InlineMath math="f_1 = \frac{v}{2L}" />. 1 loop, 2 nodes, 1 antinode.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">Mode n = 2</span>
            <h5 className="text-sm font-bold text-white font-heading">2nd Harmonic (1st Overtone)</h5>
            <p className="text-xs text-white/70">
              <InlineMath math="\lambda_2 = L" />, <InlineMath math="f_2 = 2f_1" />. 2 loops, 3 nodes, 2 antinodes.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-purple-400 font-bold uppercase">Mode n = 3</span>
            <h5 className="text-sm font-bold text-white font-heading">3rd Harmonic (2nd Overtone)</h5>
            <p className="text-xs text-white/70">
              <InlineMath math="\lambda_3 = \frac{2L}{3}" />, <InlineMath math="f_3 = 3f_1" />. 3 loops, 4 nodes, 3 antinodes.
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Superposition & Standing Waves Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Switch between Two-Wave Interference and Standing Wave Harmonic modes. Observe the stationary node coordinates and harmonic modes on the clamped string.
        </p>

        <SuperpositionLab />
      </section>

      {/* Section 06: Key Conceptual Distinctions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Conceptual Distinctions: Travelling vs. Standing Waves
        </h2>
        <div className="w-full overflow-x-auto rounded-xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-amber-400 font-heading">
                <th className="p-3.5">Feature</th>
                <th className="p-3.5">Travelling Wave</th>
                <th className="p-3.5">Standing Wave</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-sans">
              <tr>
                <td className="p-3.5 font-bold text-white">Wave Profile Movement</td>
                <td className="p-3.5">Advances through space at speed <InlineMath math="v" /></td>
                <td className="p-3.5 text-amber-300">Profile remains spatially stationary</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Particle Amplitude</td>
                <td className="p-3.5">Every particle oscillates with identical amplitude <InlineMath math="A" /></td>
                <td className="p-3.5 text-amber-300">Varies from 0 (nodes) to <InlineMath math="2A" /> (antinodes)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Net Energy Transport</td>
                <td className="p-3.5">Transports energy continuously forward</td>
                <td className="p-3.5 text-amber-300">Zero net energy transport; energy is trapped between nodes</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Phase Relationships</td>
                <td className="p-3.5">Adjacent particles differ continuously in phase</td>
                <td className="p-3.5 text-amber-300">All particles in a single loop oscillate exactly in phase</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 04 Summary & Essential Takeaways
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Superposition:</strong> Linear algebraic addition <InlineMath math="y_{\text{res}} = y_1 + y_2 + \cdots" /> holds in all non-dispersive linear media.
          </li>
          <li>
            <strong>Resultant Amplitude:</strong> <InlineMath math="A_R = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\Delta\phi}" />. Constructive for <InlineMath math="\Delta\phi = 2n\pi" />; destructive for <InlineMath math="\Delta\phi = (2n+1)\pi" />.
          </li>
          <li>
            <strong>Standing Wave Formula:</strong> <InlineMath math="y(x,t) = [2A\sin(kx)]\cos(\omega t)" />.
          </li>
          <li>
            <strong>Nodes & Antinodes:</strong> Nodes at <InlineMath math="x = n(\lambda/2)" />; Antinodes at <InlineMath math="x = (n + \frac{1}{2})(\lambda/2)" />. Distance between adjacent node and antinode is <InlineMath math="\lambda/4" />.
          </li>
          <li>
            <strong>Fixed String Harmonics:</strong> <InlineMath math="f_n = n\left(\frac{v}{2L}\right) = \frac{n}{2L}\sqrt{\frac{F_T}{\mu}}" /> (<InlineMath math="n = 1, 2, 3, \dots" />).
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 05: Reflection of Waves →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
