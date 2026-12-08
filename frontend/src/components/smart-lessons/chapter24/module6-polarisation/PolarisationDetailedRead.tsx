import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PolarisationMalusLab } from './PolarisationMalusLab';

export const PolarisationDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-fuchsia-950/40 via-slate-900 to-indigo-950/40 border border-fuchsia-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 06 • Vector Nature of Light</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Polarisation of Light — Transverse Waves, Polaroids, Malus' Law and Brewster's Law
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Discover the definitive experimental evidence proving that light is a transverse electromagnetic wave. Derive Malus' law, understand the quantum-like three-polaroid paradox, explore polarization by reflection via Brewster's law, and connect all six modules in the Grand Epistemological Synthesis of Wave Optics.
        </p>
      </div>

      {/* ── SECTION 01: WHY POLARISATION MATTERS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Why Polarisation Matters — Proving Light is a Transverse Wave
        </h2>
        <p>
          Both interference (Module 04) and diffraction (Module 05) conclusively establish that light is a wave phenomenon. However, neither interference nor diffraction can distinguish whether light is a <strong>longitudinal wave</strong> (like sound in air, where oscillations are parallel to the direction of wave travel) or a <strong>transverse wave</strong> (where oscillations are perpendicular to the propagation direction).
        </p>
        <p>
          <strong>Polarisation is the unique optical phenomenon that can occur ONLY in transverse waves.</strong>
        </p>
        <div className="p-4 rounded-xl bg-fuchsia-950/20 border-l-4 border-fuchsia-400 text-sm text-fuchsia-100 font-medium">
          <strong>The Fundamental Symmetry Principle:</strong> If a wave is longitudinal, its oscillations possess complete cylindrical symmetry about its axis of propagation; rotating an optical filter around the beam cannot alter any property. If a wave is transverse, its oscillations define a specific plane perpendicular to the ray; rotating the filter changes the alignment between the filter and the wave's electric field, modulating the transmitted intensity!
        </div>
        <p>
          In an electromagnetic light wave, the electric field vector <InlineMath math="\vec{E}" /> and magnetic field vector <InlineMath math="\vec{B}" /> oscillate mutually perpendicular to each other and perpendicular to the wave propagation vector <InlineMath math="\vec{k}" />:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\vec{E} \perp \vec{k}, \quad \vec{B} \perp \vec{k}, \quad \vec{E} \perp \vec{B}" />
        </div>
        <p className="text-xs text-slate-400">
          By universal scientific convention, the <strong>direction of polarisation of light</strong> is specified by the direction of its electric field vector <InlineMath math="\vec{E}" />, because it is the electric field that interacts predominantly with electronic charges in matter and photographic detectors.
        </p>
      </section>

      {/* ── SECTION 02: UNPOLARISED VS POLARISED LIGHT ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Unpolarised vs. Linearly Polarised Light
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Unpolarised */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="font-bold text-cyan-400 uppercase tracking-wider block font-heading">
              1. Unpolarised Light (Natural Light)
            </span>
            <p className="text-slate-300">
              Emitted by conventional thermal sources (sunlight, incandescent filament, candle flames). Millions of independent atoms radiate independently with electric field vectors randomly oriented in all possible directions perpendicular to the propagation axis.
            </p>
            <p className="text-slate-400">
              Represented in diagrams as a symmetric starburst of arrows pointing in all radial transverse directions.
            </p>
          </div>

          {/* Linearly Polarised */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-fuchsia-500/30 space-y-2">
            <span className="font-bold text-fuchsia-400 uppercase tracking-wider block font-heading">
              2. Linearly (Plane) Polarised Light
            </span>
            <p className="text-slate-300">
              A light wave in which the electric field vector <InlineMath math="\vec{E}" /> is strictly confined to oscillate in a single fixed plane containing the direction of propagation.
            </p>
            <p className="text-slate-400">
              The plane containing <InlineMath math="\vec{E}" /> and the ray is the <strong>plane of vibration</strong>. The perpendicular plane containing the ray and <InlineMath math="\vec{B}" /> is the <strong>plane of polarisation</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: POLARISATION BY SELECTIVE ABSORPTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Polaroids and Polarisation by Selective Absorption (Dichroism)
        </h2>
        <p>
          Commercial polarizing filters (Polaroids invented by Edwin Land in 1938) consist of long hydrocarbon polymer chains (such as polyvinyl alcohol) aligned parallel to one another and doped with iodine.
        </p>
        <p>
          Electrons can move freely along the conducting polymer chains. When incident light has its electric field vector <InlineMath math="\vec{E}" /> parallel to the chains, it accelerates the electrons, dissipating energy into Joule heat (strong absorption). When <InlineMath math="\vec{E}" /> is perpendicular to the chains, electrons cannot move easily across the chains, and the light is transmitted with minimal absorption.
        </p>
        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs sm:text-sm space-y-1">
          <span className="font-bold text-cyan-300 font-heading block">The Transmission Axis Rule:</span>
          The direction perpendicular to the aligned polymer chains is called the <strong>Transmission Axis (Pass Axis)</strong>. Only the component of the electric field vector parallel to the transmission axis emerges from the polaroid!
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION OF MALUS' LAW ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Mathematical Derivation of Malus' Law
        </h2>
        <p>
          First, consider unpolarised light of intensity <InlineMath math="I_0" /> incident upon an ideal polaroid (the <strong>Polariser</strong>).
        </p>
        <p>
          Since electric fields are randomly distributed across all angles <InlineMath math="\theta" /> uniformly from <InlineMath math="0" /> to <InlineMath math="2\pi" />, the transmitted intensity is the average over all orientations:
        </p>
        <BlockMath math="I_1 = I_0 \langle \cos^2\theta \rangle = I_0 \left(\frac{1}{2\pi}\int_0^{2\pi} \cos^2\theta \, d\theta\right) = I_0 \left(\frac{1}{2}\right) = \boxed{\frac{I_0}{2}}" />
        <div className="p-4 rounded-xl bg-fuchsia-950/20 border border-fuchsia-500/30 text-xs sm:text-sm font-medium">
          <strong>The One-Half Law:</strong> Whenever unpolarised light of intensity <InlineMath math="I_0" /> passes through an ideal linear polariser, exactly half the intensity is transmitted (<InlineMath math="I_1 = I_0/2" />), regardless of the polariser's orientation!
        </div>

        <p className="pt-2">
          Now, let this linearly polarised beam of electric field amplitude <InlineMath math="E_0" /> and intensity <InlineMath math="I_1" /> encounter a second polaroid (the <strong>Analyser</strong>) whose transmission axis makes an angle <InlineMath math="\theta" /> with the incident beam's plane of polarisation.
        </p>
        <p>
          Resolving the electric field vector <InlineMath math="\vec{E}_0" /> into components:
        </p>
        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300">
          <li>Component parallel to the analyser axis: <InlineMath math="E_{\parallel} = E_0 \cos\theta" /> (transmitted).</li>
          <li>Component perpendicular to the analyser axis: <InlineMath math="E_{\perp} = E_0 \sin\theta" /> (absorbed).</li>
        </ul>
        <p>
          Because optical intensity is proportional to the square of electric field amplitude (<InlineMath math="I \propto E^2" />):
        </p>
        <BlockMath math="I = c \cdot E_{\parallel}^2 = c \cdot (E_0 \cos\theta)^2 = (c E_0^2) \cos^2\theta" />
        <div className="p-4 rounded-xl bg-black/40 border border-fuchsia-500/40 text-center font-mono text-base font-bold text-fuchsia-300">
          <BlockMath math="\boxed{I = I_1 \cos^2\theta}" />
        </div>
        <p className="text-xs text-slate-300 text-center">
          This is <strong>Malus' Law</strong>, formulated by Étienne-Louis Malus in 1809.
        </p>
      </section>

      {/* ── SECTION 05: CROSSED POLAROIDS & 3-POLAROID PARADOX ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Crossed Polaroids and the Three-Polariser Effect
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Crossed Polaroids */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 uppercase tracking-wider block font-heading">
              1. Two Crossed Polaroids (<InlineMath math="\theta = 90^\circ" />)
            </span>
            <p className="text-slate-300">
              When the transmission axis of the analyser is perpendicular to the polariser (<InlineMath math="\theta = 90^\circ" />):
            </p>
            <BlockMath math="I = I_1 \cos^2(90^\circ) = I_1 \times 0 = \boxed{0}" />
            <p className="text-slate-400">
              Total darkness. The analyser absorbs <InlineMath math="100\%" /> of the incident electric field.
            </p>
          </div>

          {/* Three Polariser Paradox */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <span className="font-bold text-emerald-400 uppercase tracking-wider block font-heading">
              2. The Three-Polaroid Paradox (<InlineMath math="\theta = 45^\circ" />)
            </span>
            <p className="text-slate-300">
              What happens if you insert a third polaroid between two crossed polaroids? Intuition might suggest that adding another filter would only block more light!
            </p>
            <p className="text-slate-300">
              In reality, <strong>light emerges where there was total darkness</strong>!
            </p>
          </div>
        </div>

        {/* 3 Polariser Mathematical Proof */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-fuchsia-500/20 space-y-2 text-xs sm:text-sm">
          <h4 className="text-sm font-bold text-fuchsia-300 font-heading">
            Mathematical Derivation of the Three-Polaroid Transmission:
          </h4>
          <ol className="space-y-1.5 list-decimal list-inside text-slate-300">
            <li>Polariser 1 (at <InlineMath math="0^\circ" />) transmits linearly polarised light with vertical electric field <InlineMath math="E_1" /> and intensity <InlineMath math="I_1 = I_0/2" />.</li>
            <li>Middle Polariser 2 is inserted at angle <InlineMath math="\theta" /> relative to Polariser 1. The transmitted field is <InlineMath math="E_2 = E_1 \cos\theta" />, and intensity is:
              <BlockMath math="I_2 = I_1 \cos^2\theta" />
              Crucially, the electric field vector has now been <strong>rotated</strong> to angle <InlineMath math="\theta" />!
            </li>
            <li>Analyser 3 is at <InlineMath math="90^\circ" />. The angle between Polariser 2 and Analyser 3 is <InlineMath math="90^\circ - \theta" />. By Malus' law:
              <BlockMath math="I_3 = I_2 \cos^2(90^\circ - \theta) = I_2 \sin^2\theta = (I_1 \cos^2\theta) \sin^2\theta" />
            </li>
            <li>Using the double-angle identity <InlineMath math="\sin(2\theta) = 2\sin\theta\cos\theta" />:
              <BlockMath math="I_3 = I_1 (\sin\theta\cos\theta)^2 = I_1 \left(\frac{\sin(2\theta)}{2}\right)^2 = \frac{I_1}{4} \sin^2(2\theta) = \boxed{\frac{I_0}{8} \sin^2(2\theta)}" />
            </li>
            <li>Maximum transmission occurs when <InlineMath math="\sin(2\theta) = 1 \implies 2\theta = 90^\circ \implies \theta = 45^\circ" />:
              <BlockMath math="I_{3,\max} = \frac{I_0}{8} = 0.125 I_0 = 12.5\%" />
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 06: BREWSTER'S LAW ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Polarisation by Reflection and Brewster's Law
        </h2>
        <p>
          In 1812, Scottish physicist Sir David Brewster discovered that when natural unpolarised light is reflected from a transparent dielectric surface (such as glass or water), the reflected light becomes partially polarised.
        </p>
        <p>
          At a specific angle of incidence called the <strong>Brewster Angle (or Polarising Angle, <InlineMath math="i_B" />)</strong>, the reflected light is <strong>100% linearly polarised</strong> with its electric field vector vibrating strictly perpendicular to the plane of incidence (parallel to the surface boundary).
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Derivation of Brewster's Law & The 90° Geometry:
          </h4>
          <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              At the Brewster angle of incidence <InlineMath math="i_B" />, experimental measurement proves that the <strong>reflected ray is strictly perpendicular to the refracted ray</strong>:
              <BlockMath math="i_B + r_B = 90^\circ \implies r_B = 90^\circ - i_B" />
            </li>
            <li>
              Apply Snell's law at the boundary between medium 1 and medium 2:
              <BlockMath math="n_1 \sin i_B = n_2 \sin r_B" />
            </li>
            <li>
              Substitute <InlineMath math="r_B = 90^\circ - i_B" />:
              <BlockMath math="n_1 \sin i_B = n_2 \sin(90^\circ - i_B) = n_2 \cos i_B" />
            </li>
            <li>
              Dividing by <InlineMath math="\cos i_B" /> yields <strong>Brewster's Law</strong>:
              <div className="p-3 my-2 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-base font-bold text-amber-300">
                <BlockMath math="\boxed{\tan i_B = \frac{n_2}{n_1} = n_{21}}" />
              </div>
            </li>
          </ol>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          <strong>Physical Mechanism:</strong> Light entering the dielectric medium causes bound atomic electrons to oscillate. The oscillating electric dipoles re-radiate electromagnetic waves. An oscillating dipole cannot radiate energy along its own axis of oscillation! When the reflected direction is exactly perpendicular to the refracted ray, the dipoles oscillating in the plane of incidence are aligned straight along the reflected ray direction, radiating <strong>zero energy</strong> into the reflected beam. Only the perpendicular oscillations (dots) can reflect, producing <InlineMath math="100\%" /> s-polarised light!
        </p>
      </section>

      {/* ── SECTION 07: APPLICATIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Engineering & Scientific Applications of Polarisation
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-cyan-400 block font-heading">1. Polaroid Sunglasses & Glare Reduction</span>
            <p className="text-slate-300">
              Sunlight reflecting off horizontal surfaces (wet roads, water lakes, snow) is predominantly horizontally polarised by Brewster reflection. Polaroid sunglasses have vertical transmission axes, blocking the glare completely while transmitting comfortable ambient light.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-emerald-400 block font-heading">2. Liquid Crystal Displays (LCDs)</span>
            <p className="text-slate-300">
              Laptop and smartphone screens sandwich twisted nematic liquid crystals between two crossed polaroids. When an electric voltage is applied, the crystals untwist, controlling the polarization rotation of backlight and modulating pixel brightness from pure black to bright color.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-violet-400 block font-heading">3. Photoelastic Stress Analysis</span>
            <p className="text-slate-300">
              Transparent mechanical prototypes (gears, turbine blades) placed between crossed polaroids become birefringent under mechanical strain, displaying vivid rainbow fringe patterns that pinpoint internal stress concentrations.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-amber-400 block font-heading">4. Optical Rotation & Saccharimetry</span>
            <p className="text-slate-300">
              Optically active chiral solutions (such as glucose and sugar syrups) rotate the plane of linearly polarised light by angle <InlineMath math="\theta = [\alpha] \cdot L \cdot C" />, allowing quantitative concentration measurements using polarimeters.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Polarisation, Malus & Brewster Bench
        </h2>
        <p className="text-sm text-slate-300">
          Switch between 2-polariser Malus verification, the 3-polaroid paradox, and Brewster's angle reflection in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <PolarisationMalusLab />
      </section>

      {/* ── SECTION 09: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples (4 Examples)
        </h2>

        {/* Example 6.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-fuchsia-400 uppercase tracking-wider">
              Example 6.1 • Two Polarisers with Specific Angle
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Unpolarised light of intensity <InlineMath math="I_0 = 64\text{ W/m}^2" /> passes through two ideal polaroids whose pass axes are inclined at an angle of <InlineMath math="60.0^\circ" /> to each other. Calculate the intensity of the light transmitted by the second polaroid.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-fuchsia-400 font-bold block">Given Data:</span>
              <p>• Incident unpolarised intensity: <InlineMath math="I_0 = 64\text{ W/m}^2" /></p>
              <p>• Angle between transmission axes: <InlineMath math="\theta = 60.0^\circ" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Intensity after Polariser 1:</strong> By the one-half law for unpolarised light:</p>
              <BlockMath math="I_1 = \frac{I_0}{2} = \frac{64\text{ W/m}^2}{2} = 32\text{ W/m}^2" />

              <p><strong>Step 2 — Apply Malus' Law at Analyser:</strong></p>
              <BlockMath math="I_2 = I_1 \cos^2\theta = (32\text{ W/m}^2) \cos^2(60.0^\circ) = 32 \times (0.500)^2 = 32 \times 0.250 = 8.0\text{ W/m}^2" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="I_2 = 8.0\text{ W/m}^2 \quad \left(\frac{I_2}{I_0} = \frac{1}{8} = 12.5\%\right)" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The first polariser cuts intensity by half (<InlineMath math="50\%" />), and the second polariser cuts the remaining light by an additional factor of <InlineMath math="\cos^2(60^\circ) = 1/4" />, resulting in an overall transmission of <InlineMath math="1/8" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 6.2 • Rotation Required to Reduce Intensity by Target Percentage
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Diagnostic Angle
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Two polaroids are initially oriented with parallel transmission axes (<InlineMath math="\theta = 0^\circ" />). By what angle must the second polaroid be rotated so that the transmitted intensity drops to <InlineMath math="25\%" /> of its initial parallel value?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Data:</span>
              <p>• Initial parallel intensity: <InlineMath math="I_{\parallel} = I_1" /></p>
              <p>• Final target intensity: <InlineMath math="I = 0.25 I_1" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Apply Malus' Law:</strong></p>
              <BlockMath math="I = I_{\parallel} \cos^2\theta \implies \frac{I}{I_{\parallel}} = \cos^2\theta = 0.25 = \frac{1}{4}" />

              <p><strong>Step 2 — Solve for <InlineMath math="\theta" />:</strong></p>
              <BlockMath math="\cos\theta = \sqrt{\frac{1}{4}} = \frac{1}{2} \implies \theta = 60^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\theta = 60.0^\circ \quad (\text{or } 120.0^\circ)" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Rotating by <InlineMath math="60^\circ" /> reduces transmitted intensity to a quarter of its maximum value. Rotating further to <InlineMath math="90^\circ" /> reduces it to zero.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 6.3 • Three-Polaroid Cascade Transmission
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              IISER Level Classic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> An unpolarised light beam of intensity <InlineMath math="I_0 = 80\text{ W/m}^2" /> is incident on a system of three polaroids <InlineMath math="P_1, P_2, P_3" />. The transmission axis of <InlineMath math="P_1" /> is vertical (<InlineMath math="0^\circ" />) and that of <InlineMath math="P_3" /> is horizontal (<InlineMath math="90^\circ" />). The middle polaroid <InlineMath math="P_2" /> has its pass axis at <InlineMath math="30.0^\circ" /> to the vertical. Calculate the final intensity emerging from <InlineMath math="P_3" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Data:</span>
              <p>• Incident intensity: <InlineMath math="I_0 = 80\text{ W/m}^2" /></p>
              <p>• Axis angles: <InlineMath math="\theta_1 = 0^\circ" />, <InlineMath math="\theta_2 = 30^\circ" />, <InlineMath math="\theta_3 = 90^\circ" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Intensity after <InlineMath math="P_1" />:</strong></p>
              <BlockMath math="I_1 = \frac{I_0}{2} = \frac{80\text{ W/m}^2}{2} = 40\text{ W/m}^2" />

              <p><strong>Step 2 — Intensity after <InlineMath math="P_2" />:</strong> The angle between <InlineMath math="P_1" /> and <InlineMath math="P_2" /> is <InlineMath math="\theta_{12} = 30^\circ" />:</p>
              <BlockMath math="I_2 = I_1 \cos^2(30^\circ) = 40 \times \left(\frac{\sqrt{3}}{2}\right)^2 = 40 \times \frac{3}{4} = 30\text{ W/m}^2" />

              <p><strong>Step 3 — Intensity after <InlineMath math="P_3" />:</strong> The angle between <InlineMath math="P_2" /> and <InlineMath math="P_3" /> is <InlineMath math="\theta_{23} = 90^\circ - 30^\circ = 60^\circ" />:</p>
              <BlockMath math="I_3 = I_2 \cos^2(60^\circ) = 30 \times \left(\frac{1}{2}\right)^2 = 30 \times \frac{1}{4} = 7.5\text{ W/m}^2" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="I_3 = 7.5\text{ W/m}^2 \quad \left(\frac{I_3}{I_0} = \frac{3}{32} = 9.375\%\right)" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Without the middle polaroid <InlineMath math="P_2" />, the transmitted intensity would be zero (<InlineMath math="I_3 = 0" />). Inserting <InlineMath math="P_2" /> at <InlineMath math="30^\circ" /> re-orients the electric field vector, enabling <InlineMath math="7.5\text{ W/m}^2" /> of light to pass through crossed polaroids!
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.4 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 6.4 • Brewster's Angle Calculation for Air-Water Interface
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Calculate the Brewster angle for light traveling in air (<InlineMath math="n_1 = 1.00" />) incident on the surface of water (<InlineMath math="n_2 = 4/3 \approx 1.333" />). What is the angle of refraction in water at this angle of incidence?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Medium 1 (air): <InlineMath math="n_1 = 1.00" /></p>
              <p>• Medium 2 (water): <InlineMath math="n_2 = 1.333" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Brewster's Angle:</strong></p>
              <BlockMath math="\tan i_B = \frac{n_2}{n_1} = \frac{1.333}{1.00} = 1.333 \implies i_B = \arctan(1.333) \approx 53.06^\circ \approx 53.1^\circ" />

              <p><strong>Step 2 — Angle of Refraction:</strong> By the Brewster orthogonality theorem (<InlineMath math="i_B + r_B = 90^\circ" />):</p>
              <BlockMath math="r_B = 90^\circ - i_B = 90^\circ - 53.06^\circ = 36.94^\circ \approx 36.9^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="i_B = 53.1^\circ, \quad r_B = 36.9^\circ, \quad i_B + r_B = 90.0^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> When sunlight reflects from a calm lake at an incidence angle of <InlineMath math="53.1^\circ" />, the reflected glare is <InlineMath math="100\%" /> linearly polarised horizontally. Polarised sunglasses oriented vertically will extinguish this reflected glare completely.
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
          Common Conceptual Traps & Pitfalls in Polarisation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: Applying Malus' Law to Unpolarised Light
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Writing <InlineMath math="I = I_0 \cos^2\theta" /> when unpolarised light strikes the first polaroid.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Malus' law applies ONLY to linearly polarised light entering an analyser! Unpolarised light always emerges with <InlineMath math="I_1 = I_0/2" />, regardless of orientation.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Believing Longitudinal Waves Can Be Polarised
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming ultrasound or sound waves in air can be polarised using a grid.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Longitudinal oscillations occur parallel to propagation and possess complete axial symmetry. Only transverse waves (<InlineMath math="\vec{E} \perp \vec{k}" />) can exhibit polarization.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Measuring Angle from Normal Instead of Axis
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> In Malus' law, measuring <InlineMath math="\theta" /> relative to a surface normal.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> In <InlineMath math="I = I_0 \cos^2\theta" />, angle <InlineMath math="\theta" /> is strictly the relative angle between the <strong>plane of polarisation of the incident light</strong> and the <strong>transmission axis of the analyser</strong>!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Inverting Brewster's Ratio
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Writing <InlineMath math="\tan i_B = n_1/n_2" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Brewster's law is strictly <InlineMath math="\tan i_B = \frac{n_2}{n_1} = n_{21}" /> (the refractive index of the reflecting medium relative to the incident medium).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: GRAND EPISTEMOLOGICAL SYNTHESIS ── */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-[#080C1F] to-fuchsia-950/40 border border-fuchsia-500/30 space-y-4 shadow-2xl">
        <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sparkles className="w-4 h-4" />
          <span>Chapter 24 Grand Epistemological Synthesis</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Architectural Symphony of Wave Optics
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The journey through Wave Optics establishes the complete physical triumph of the wave theory of light over the classical corpuscular model:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono pt-2">
          <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block">1. The Geometrical Wave Basis</span>
            <p className="text-slate-300">
              Huygens' secondary wavelets (<InlineMath math="r = v\Delta t" />) derive macroscopic reflection (<InlineMath math="i = r" />) and refraction (<InlineMath math="n_1\sin i = n_2\sin r" />), proving frequency invariance and wavelength contraction.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-violet-500/20 space-y-1">
            <span className="text-violet-400 font-bold block">2. Interference & Diffraction Limits</span>
            <p className="text-slate-300">
              Linear field addition gives YDSE fringes (<InlineMath math="\beta = \lambda D/d" />) and single-slit diffraction (<InlineMath math="a\sin\theta = m\lambda" />), showing that light inherently diffracts around all physical boundaries.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-fuchsia-500/20 space-y-1">
            <span className="text-fuchsia-400 font-bold block">3. Transverse EM Vector Nature</span>
            <p className="text-slate-300">
              Polarisation laws (Malus: <InlineMath math="I = I_0\cos^2\theta" /> and Brewster: <InlineMath math="\tan i_B = n_2/n_1" />) decisively establish that light waves oscillate transversely in space (<InlineMath math="\vec{E} \perp \vec{k}" />).
            </p>
          </div>
        </div>

        <div className="pt-2 text-center text-xs text-slate-400 font-mono">
          Wavefronts → Huygens' Principle → Superposition → YDSE Interference → Single-Slit Diffraction → Polarisation
        </div>
      </section>
    </div>
  );
};
