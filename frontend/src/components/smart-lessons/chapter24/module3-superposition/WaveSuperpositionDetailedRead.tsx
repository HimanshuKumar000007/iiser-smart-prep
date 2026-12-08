import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { WaveSuperpositionLab } from './WaveSuperpositionLab';

export const WaveSuperpositionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 03 • Wave Superposition & Coherence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Superposition and Coherence — How Light Waves Combine
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Master the physics of electromagnetic wave combination. Discover how vector addition of electric fields leads to the interference cross-term, why intensities cannot be added directly for coherent beams, and how random phase fluctuations govern ordinary incoherent illumination.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL INTUITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Intuition — Adding Fields Versus Adding Intensities
        </h2>
        <p>
          When two sound waves or water ripples meet at a point, their physical displacements add together. Light is an electromagnetic wave; therefore, when two light waves illuminate the same spatial point, their <strong>instantaneous electric field vectors add linearly</strong> according to the principle of superposition:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\vec{E}(t) = \vec{E}_1(t) + \vec{E}_2(t)" />
        </div>
        <p>
          However, our eyes, photodetectors, and cameras cannot respond to the ultra-fast optical oscillation of the electric field (<InlineMath math="f \approx 5 \times 10^{14}\text{ Hz}" />, corresponding to a period <InlineMath math="T \sim 2\text{ fs}" />). Any physical detector measures the <strong>time-averaged energy flux (intensity)</strong>:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="I \propto \langle |\vec{E}(t)|^2 \rangle = \langle |\vec{E}_1(t) + \vec{E}_2(t)|^2 \rangle" />
        </div>
        <div className="p-4 rounded-xl bg-emerald-950/20 border-l-4 border-emerald-400 text-sm text-emerald-100 font-medium">
          <strong>The Great Misconception:</strong> Notice that <InlineMath math="\langle (E_1 + E_2)^2 \rangle = \langle E_1^2 \rangle + \langle E_2^2 \rangle + 2\langle E_1 E_2 \rangle" />. The observed intensity is NOT simply <InlineMath math="I_1 + I_2" />! The presence of the <strong>cross-term <InlineMath math="2\langle E_1 E_2 \rangle" /></strong> gives birth to the entire phenomenon of wave interference.
        </div>
      </section>

      {/* ── SECTION 02: PRINCIPLE OF SUPERPOSITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Mathematical Formulation of Two Harmonic Waves
        </h2>
        <p>
          Consider two monochromatic light waves of the same angular frequency <InlineMath math="\omega = 2\pi f" /> arriving at a point with parallel electric field polarizations. The instantaneous electric fields are expressed as:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-mono">
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center">
            <BlockMath math="E_1(t) = A_1 \cos(\omega t)" />
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center">
            <BlockMath math="E_2(t) = A_2 \cos(\omega t + \phi)" />
          </div>
        </div>
        <p>
          Here, <InlineMath math="A_1" /> and <InlineMath math="A_2" /> are the peak electric field amplitudes, and <InlineMath math="\phi" /> is the constant relative phase difference between the two waves at that observation point.
        </p>
      </section>

      {/* ── SECTION 03: RESULTANT AMPLITUDE DERIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Phasor Derivation of Resultant Amplitude
        </h2>
        <p>
          The algebraic sum of the two harmonic oscillations is:
        </p>
        <BlockMath math="E(t) = E_1(t) + E_2(t) = A_1 \cos(\omega t) + A_2 \cos(\omega t + \phi)" />
        <p>
          Using the cosine angle addition identity <InlineMath math="\cos(\omega t + \phi) = \cos(\omega t)\cos\phi - \sin(\omega t)\sin\phi" />:
        </p>
        <BlockMath math="E(t) = \left[A_1 + A_2 \cos\phi\right] \cos(\omega t) - \left[A_2 \sin\phi\right] \sin(\omega t)" />
        <p>
          To condense this into a single harmonic oscillation <InlineMath math="E(t) = A \cos(\omega t + \theta)" />, we make the standard phasor substitutions:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono my-2">
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-center">
            <InlineMath math="A \cos\theta = A_1 + A_2 \cos\phi" />
          </div>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-center">
            <InlineMath math="A \sin\theta = A_2 \sin\phi" />
          </div>
        </div>
        <p>
          Squaring and adding both equations:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/30 text-center font-mono">
          <BlockMath math="A^2 (\cos^2\theta + \sin^2\theta) = (A_1 + A_2 \cos\phi)^2 + (A_2 \sin\phi)^2" />
          <BlockMath math="A^2 = A_1^2 + 2A_1 A_2 \cos\phi + A_2^2 (\cos^2\phi + \sin^2\phi)" />
          <BlockMath math="\boxed{A^2 = A_1^2 + A_2^2 + 2A_1 A_2 \cos\phi}" />
        </div>

        {/* Equal Amplitudes Case */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 text-xs sm:text-sm space-y-2">
          <span className="font-bold text-cyan-300 font-heading block">Special Case: Equal Individual Amplitudes (<InlineMath math="A_1 = A_2 = A_0" />)</span>
          <BlockMath math="A^2 = A_0^2 + A_0^2 + 2A_0^2 \cos\phi = 2A_0^2(1 + \cos\phi) = 4A_0^2 \cos^2\left(\frac{\phi}{2}\right)" />
          <div className="text-center font-mono text-cyan-400 font-bold">
            <BlockMath math="\boxed{A = 2A_0 \left|\cos\left(\frac{\phi}{2}\right)\right|}" />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTENSITY OF SUPERPOSED WAVES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Intensity of Superposed Waves & The Interference Term
        </h2>
        <p>
          Since optical intensity is directly proportional to the square of field amplitude (<InlineMath math="I \propto A^2" />, specifically <InlineMath math="I = \frac{1}{2}\epsilon_0 c A^2" />):
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/40 text-center font-mono text-sm sm:text-base">
          <BlockMath math="\boxed{I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi}" />
        </div>
        <p>
          This is the fundamental <strong>Interference Equation</strong> of wave optics. It contains three distinct terms:
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li><InlineMath math="I_1 + I_2" />: The classical background intensity (the sum of independent intensities).</li>
          <li><InlineMath math="2\sqrt{I_1 I_2}\cos\phi" />: The <strong>Interference Cross-Term</strong>. It can be positive (constructive), zero (in quadrature), or negative (destructive).</li>
        </ul>
      </section>

      {/* ── SECTION 05: CONSTRUCTIVE & DESTRUCTIVE INTERFERENCE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Conditions for Constructive and Destructive Interference
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Constructive */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/30 space-y-2">
            <span className="font-bold text-emerald-400 uppercase tracking-wider font-heading block">
              1. Constructive Interference (Bright Maxima)
            </span>
            <p className="text-slate-300">
              Occurs when waves arrive in identical phase, reinforcing each other (<InlineMath math="\cos\phi = +1" />).
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-center">
              <BlockMath math="\phi = 2m\pi \quad (m = 0, \pm 1, \pm 2, \dots)" />
              <BlockMath math="\Delta = m\lambda" />
            </div>
            <p className="text-slate-300">
              Maximum resultant intensity:
            </p>
            <div className="font-mono text-center text-emerald-300 font-bold">
              <BlockMath math="I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2" />
              For equal intensities (<InlineMath math="I_1 = I_2 = I_0" />):
              <BlockMath math="\boxed{I_{\max} = 4I_0}" />
            </div>
          </div>

          {/* Destructive */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-2">
            <span className="font-bold text-rose-400 uppercase tracking-wider font-heading block">
              2. Destructive Interference (Dark Minima)
            </span>
            <p className="text-slate-300">
              Occurs when waves arrive in opposite phase, canceling each other (<InlineMath math="\cos\phi = -1" />).
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-center">
              <BlockMath math="\phi = (2m + 1)\pi \quad (m = 0, \pm 1, \pm 2, \dots)" />
              <BlockMath math="\Delta = \left(m + \frac{1}{2}\right)\lambda" />
            </div>
            <p className="text-slate-300">
              Minimum resultant intensity:
            </p>
            <div className="font-mono text-center text-rose-300 font-bold">
              <BlockMath math="I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2" />
              For equal intensities (<InlineMath math="I_1 = I_2 = I_0" />):
              <BlockMath math="\boxed{I_{\min} = 0}" />
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300">
          <strong>Energy Conservation Law in Interference:</strong> Notice that energy is neither created at bright fringes nor destroyed at dark fringes. The average intensity across a full cycle is:
          <BlockMath math="\langle I \rangle = \frac{I_{\max} + I_{\min}}{2} = \frac{4I_0 + 0}{2} = 2I_0 = I_1 + I_2" />
          Interference merely <strong>redistributes</strong> optical energy from destructive regions into constructive regions!
        </div>
      </section>

      {/* ── SECTION 06: COHERENT SOURCES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Coherence of Light — Requirements for Stable Interference
        </h2>
        <p>
          Two sources are defined as <strong>mutually coherent</strong> if they emit light waves having:
        </p>
        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li><strong>Identical frequency (or wavelength):</strong> <InlineMath math="\omega_1 = \omega_2" />. If frequencies differ, the phase difference <InlineMath math="\phi(t) = (\omega_1 - \omega_2)t" /> changes continuously, causing fringes to race across the screen faster than the eye can resolve.</li>
          <li><strong>Constant phase difference in time:</strong> <InlineMath math="\frac{d\phi}{dt} = 0" />. The relative phase must remain fixed over observation intervals.</li>
          <li><strong>Compatible (parallel) polarization states:</strong> Orthogonal electric field vectors (<InlineMath math="\vec{E}_1 \perp \vec{E}_2" />) cannot cancel each other.</li>
        </ol>
        <p>
          <strong>Why two independent lamps never interfere:</strong> In an ordinary incandescent filament or discharge lamp, light is emitted by billions of individual excited atoms jumping to lower energy states. Each atom emits a wave-train lasting only about <InlineMath math="\tau_c \approx 10^{-10}\text{ s}" />. Every <InlineMath math="0.1\text{ ns}" />, the phase of each beam undergoes a random, abrupt jump. Two independent lamps have completely uncorrelated phase jumps. Consequently, stable interference requires deriving both beams from a <strong>single common parent source</strong> (e.g., via wavefront division in YDSE or amplitude division in thin films).
        </p>
      </section>

      {/* ── SECTION 07: INCOHERENT ADDITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Incoherent Addition of Waves — Vanishing of the Cross-Term
        </h2>
        <p>
          When two independent, mutually incoherent sources illuminate a screen, the phase difference <InlineMath math="\phi(t)" /> fluctuates randomly between <InlineMath math="0" /> and <InlineMath math="2\pi" /> millions of times per second.
        </p>
        <p>
          Any physical detector averages over time intervals <InlineMath math="T_{\text{det}} \gg \tau_c" />. Because the cosine function is symmetrically distributed around zero:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\langle \cos\phi(t) \rangle = \frac{1}{2\pi}\int_0^{2\pi} \cos\phi \, d\phi = 0" />
        </div>
        <p>
          Consequently, the interference term completely vanishes:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-rose-500/40 text-center font-mono">
          <BlockMath math="\langle I_{\text{incoherent}} \rangle = I_1 + I_2 + 2\sqrt{I_1 I_2}\langle \cos\phi \rangle = \boxed{I_1 + I_2}" />
        </div>
        <p className="text-xs text-slate-300">
          This proves why turning on two independent <InlineMath math="60\text{ W}" /> incandescent bulbs in a room produces twice the uniform illumination (<InlineMath math="2I_0" />) rather than a pattern of alternating bright (<InlineMath math="4I_0" />) and dark (<InlineMath math="0" />) interference bands!
        </p>
      </section>

      {/* ── SECTION 08: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Wave Superposition & Phasor Bench
        </h2>
        <p className="text-sm text-slate-300">
          Adjust the phase difference slider, change wave amplitudes, and toggle between coherent and incoherent addition to observe the phasor vector diagram and resultant intensity in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <WaveSuperpositionLab />
      </section>

      {/* ── SECTION 09: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples
        </h2>

        {/* Example 3.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 3.1 • Constructive & Destructive Interference with Equal Amplitudes
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Two coherent waves of equal intensity <InlineMath math="I_0" /> interfere at two different observation points <InlineMath math="P_1" /> and <InlineMath math="P_2" />. At point <InlineMath math="P_1" />, the path difference is <InlineMath math="\Delta_1 = \lambda/4" />. At point <InlineMath math="P_2" />, the path difference is <InlineMath math="\Delta_2 = \lambda/3" />. Calculate the resultant intensity at both points in terms of <InlineMath math="I_0" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Data:</span>
              <p>• Individual intensities: <InlineMath math="I_1 = I_2 = I_0" /></p>
              <p>• Path differences: <InlineMath math="\Delta_1 = \lambda/4" />, <InlineMath math="\Delta_2 = \lambda/3" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Phase Difference Formula:</strong> The relation between path difference <InlineMath math="\Delta" /> and phase difference <InlineMath math="\phi" /> is:</p>
              <BlockMath math="\phi = \frac{2\pi}{\lambda}\Delta" />

              <p><strong>Step 2 — Evaluation at Point <InlineMath math="P_1" />:</strong></p>
              <BlockMath math="\phi_1 = \frac{2\pi}{\lambda}\left(\frac{\lambda}{4}\right) = \frac{\pi}{2} = 90^\circ" />
              <p>Resultant intensity formula for equal beams:</p>
              <BlockMath math="I_1 = 4I_0 \cos^2\left(\frac{\phi_1}{2}\right) = 4I_0 \cos^2(45^\circ) = 4I_0 \left(\frac{1}{\sqrt{2}}\right)^2 = 4I_0 \left(\frac{1}{2}\right) = 2I_0" />

              <p><strong>Step 3 — Evaluation at Point <InlineMath math="P_2" />:</strong></p>
              <BlockMath math="\phi_2 = \frac{2\pi}{\lambda}\left(\frac{\lambda}{3}\right) = \frac{2\pi}{3} = 120^\circ" />
              <BlockMath math="I_2 = 4I_0 \cos^2\left(\frac{120^\circ}{2}\right) = 4I_0 \cos^2(60^\circ) = 4I_0 \left(\frac{1}{2}\right)^2 = 4I_0 \left(\frac{1}{4}\right) = I_0" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="I(P_1) = 2I_0, \quad I(P_2) = I_0" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> At <InlineMath math="P_1" />, the waves are in quadrature (<InlineMath math="\phi = 90^\circ" />), so the cross-term vanishes (<InlineMath math="\cos 90^\circ = 0" />) yielding exactly <InlineMath math="2I_0" />. At <InlineMath math="P_2" />, destructive partial cancellation reduces the intensity below the incoherent level to <InlineMath math="1.0 I_0" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 3.2 • Unequal Intensity Superposition & Fringe Visibility
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              IISER Diagnostic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Two coherent beams have an intensity ratio of <InlineMath math="I_1 / I_2 = 9 / 1" />. Determine:
              <br />(a) The ratio of maximum intensity to minimum intensity (<InlineMath math="I_{\max} / I_{\min}" />) in the resulting interference pattern.
              <br />(b) The fringe visibility <InlineMath math="V" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Intensity ratio: <InlineMath math="I_1 / I_2 = 9" /> <InlineMath math="\implies A_1 / A_2 = \sqrt{9/1} = 3" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Maximum and Minimum Intensities:</strong></p>
              <BlockMath math="I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2 = (3\sqrt{I_2} + \sqrt{I_2})^2 = (4\sqrt{I_2})^2 = 16 I_2" />
              <BlockMath math="I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2 = (3\sqrt{I_2} - \sqrt{I_2})^2 = (2\sqrt{I_2})^2 = 4 I_2" />
              <BlockMath math="\frac{I_{\max}}{I_{\min}} = \frac{16 I_2}{4 I_2} = 4" />

              <p><strong>Step 2 — Fringe Visibility <InlineMath math="V" />:</strong></p>
              <BlockMath math="V = \frac{I_{\max} - I_{\min}}{I_{\max} + I_{\min}} = \frac{16 I_2 - 4 I_2}{16 I_2 + 4 I_2} = \frac{12 I_2}{20 I_2} = \frac{3}{5} = 0.60 \quad (60\%)" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\frac{I_{\max}}{I_{\min}} = 4.0, \quad V = 0.60 = 60\%" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Because the intensities are unequal, the dark fringes are not completely black (<InlineMath math="I_{\min} = 4I_2 \neq 0" />). The fringe contrast drops from <InlineMath math="100\%" /> down to <InlineMath math="60\%" />, showing that maximum fringe contrast requires equal-amplitude interfering beams.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider">
              Example 3.3 • Coherent vs. Incoherent Addition of N Sources
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-mono">
              Theoretical Benchmark
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Consider <InlineMath math="N = 5" /> identical independent monochromatic sources, each radiating intensity <InlineMath math="I_0" />. Compare the maximum possible intensity on a screen if:
              <br />(a) The sources are mutually coherent and in phase.
              <br />(b) The sources are mutually incoherent.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-violet-400 font-bold block">Given Data:</span>
              <p>• Number of sources: <InlineMath math="N = 5" /></p>
              <p>• Individual source intensity: <InlineMath math="I_0 \implies A_0 = \sqrt{I_0}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Coherent Case:</strong> When <InlineMath math="N" /> coherent sources interfere constructively in phase, their electric field amplitudes add directly:</p>
              <BlockMath math="A_{\text{total}} = A_0 + A_0 + \dots + A_0 = N A_0" />
              <BlockMath math="I_{\text{coherent}} \propto (N A_0)^2 = N^2 I_0 = 5^2 I_0 = 25 I_0" />

              <p><strong>Step 2 — Incoherent Case:</strong> For <InlineMath math="N" /> incoherent sources, cross-terms average to zero (<InlineMath math="\langle \cos(\phi_j - \phi_k)\rangle = 0" />). Intensities add directly:</p>
              <BlockMath math="I_{\text{incoherent}} = I_0 + I_0 + \dots + I_0 = N I_0 = 5 I_0" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="I_{\text{coherent}} = 25 I_0, \quad I_{\text{incoherent}} = 5 I_0, \quad \frac{I_{\text{coherent}}}{I_{\text{incoherent}}} = N = 5" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Coherence provides an <InlineMath math="N" />-fold enhancement in peak intensity over incoherent addition. This explains why coherent lasers generate extraordinarily intense spots compared to standard incoherent lamp bulbs of equal total wattage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: COMMON TRAPS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 10</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Common Conceptual Traps & Pitfalls in Superposition
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: The Energy Destruction Fallacy
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Claiming that at dark fringes, light energy is destroyed and converted into heat.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Light is purely redistributed. The energy absent from the dark zones is transferred directly into the bright zones, preserving total electromagnetic energy flux across the screen.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Adding Intensities for Coherent Waves
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Calculating total intensity of two in-phase coherent waves as <InlineMath math="I_0 + I_0 = 2I_0" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Fields add, not intensities! The amplitude doubles (<InlineMath math="A = 2A_0" />), so intensity quadruples: <InlineMath math="I = (2A_0)^2 = 4I_0" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Mixing Path and Phase Differences
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Setting <InlineMath math="\phi = \Delta" /> in trigonometric functions.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Path difference <InlineMath math="\Delta" /> has units of length (meters), while phase difference <InlineMath math="\phi" /> is an angle in radians: <InlineMath math="\phi = \frac{2\pi}{\lambda}\Delta" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Expecting Interference from Two Bulbs
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Trying to observe interference fringes on a wall by shining two separate LED flashlights.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Independent sources possess uncorrelated, rapidly fluctuating random phases (<InlineMath math="\tau_c \sim 10^{-10}\text{ s}" />). The time average <InlineMath math="\langle\cos\phi\rangle = 0" />, rendering interference completely undetectable to the human eye.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: MODULE SUMMARY ── */}
      <section className="p-6 rounded-2xl bg-[#080C1F] border border-emerald-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Module 03 Synthesis & Key Takeaways
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside">
          <li>Electric fields superpose linearly: <InlineMath math="\vec{E} = \vec{E}_1 + \vec{E}_2" />. Optical intensity satisfies <InlineMath math="I \propto \langle E^2 \rangle" />.</li>
          <li>For two coherent harmonic waves of the same frequency: <InlineMath math="I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi" />.</li>
          <li>Constructive interference occurs when <InlineMath math="\phi = 2m\pi \implies I_{\max} = 4I_0" />. Destructive interference occurs when <InlineMath math="\phi = (2m+1)\pi \implies I_{\min} = 0" />.</li>
          <li>Incoherent addition averages the interference cross-term to zero (<InlineMath math="\langle\cos\phi\rangle = 0" />), yielding the classical sum: <InlineMath math="\langle I_{\text{incoh}}\rangle = I_1 + I_2" />.</li>
        </ul>
      </section>
    </div>
  );
};
