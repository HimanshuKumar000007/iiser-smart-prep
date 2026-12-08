import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { BarMagnetLab } from './BarMagnetLab';
import {
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  Split,
  Zap,
  Info
} from 'lucide-react';

export const BarMagnetDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 01 • Foundational Core
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 9 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Bar Magnet and Magnetic Dipole
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          From the macroscopic phenomenology of iron filings to microscopic circulating electron currents: mastering pole models, equivalent solenoids, field line continuity, and cutting theorems for the IISER Aptitude Test.
        </p>
      </section>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: From Lodestone to Microscopic Current Loops</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          When iron filings are gently sprinkled around an ordinary rectangular bar magnet resting on a glass plate, they spontaneously align themselves into a vivid, symmetric tapestry of curved filaments. Near the extremities of the bar, these filaments converge into intense clusters—traditionally labelled the <strong className="text-white">North-seeking (N)</strong> and <strong className="text-white">South-seeking (S)</strong> poles.
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          However, in striking contrast to an electrostatic dipole formed by separated positive and negative charges, a magnetic dipole exhibits no isolated point charges. If you slice a bar magnet in half right through its center, you never isolate a free North pole and a free South pole; instead, two smaller, complete bar magnets immediately materialize, each possessing its own North and South poles.
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200/90 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-400 font-heading">
            <Lightbulb className="w-4 h-4" />
            <span>The Ampèrian Revolution: All Magnetism Stems from Current</span>
          </div>
          <p className="text-xs sm:text-sm">
            In 1820, André-Marie Ampère boldly hypothesized that the macroscopic magnetism of permanent magnets is entirely microscopic in origin. Rather than fictitious "magnetic fluids" or charges, a bar magnet is packed with countless circulating atomic currents—the quantum orbital motions and intrinsic spins of electrons. The macroscopic bar magnet is literally an ensemble of billions of microscopic current loops whose net magnetic dipole moments add constructively.
          </p>
        </div>
      </section>

      {/* Section 02: Essential Properties */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>02. Four Fundamental Phenomenological Properties of Bar Magnets</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-mono text-amber-300">1</span>
              Directive Property
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              When freely suspended in a horizontal plane, a bar magnet always aligns itself along the local geomagnetic meridian. The end pointing toward Earth’s geographic North is designated the magnetic <strong className="text-white">North-seeking pole</strong> (or simply North pole).
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-mono text-amber-300">2</span>
              Attractive & Repulsive Laws
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Like magnetic poles repel each other (<InlineMath math="\text{N-N}" /> or <InlineMath math="\text{S-S}" />), while unlike magnetic poles attract each other (<InlineMath math="\text{N-S}" />). Repulsion is the only infallible, unambiguous test of magnetization.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-mono text-amber-300">3</span>
              Poles Always Exist in Conjugate Pairs
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Isolated magnetic monopoles have never been observed in experimental physics. Every magnet possesses both North and South pole strengths of equal magnitude: <InlineMath math="q_m^+ = +p" /> and <InlineMath math="q_m^- = -p" />.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-mono text-amber-300">4</span>
              Magnetic Induction
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              When a piece of unmagnetized ferromagnetic material (such as soft iron) is brought near a bar magnet, the magnetic field induces opposite polarity in the near end and similar polarity in the far end, resulting in net attraction.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: Pole Model vs Current Loop Model */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Split className="w-5 h-5 text-amber-400" />
          <span>03. Magnetic Dipole Moment: Pole Strength Model vs Ampèrian Current Loop</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In physics curricula and competitive entrance examinations, two complementary models are employed to describe a magnetic dipole:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-3">
          {/* Fictitious Pole Model */}
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase">Model A: Fictitious Pole Model</span>
              <span className="text-[11px] text-slate-400 font-mono">Coulombic Analogy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The magnet is treated as two fictitious magnetic pole charges: pole strength <InlineMath math="+p" /> (North) and <InlineMath math="-p" /> (South), separated by effective magnetic length <InlineMath math="2\ell" />.
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\vec{m} = p \cdot (2\vec{\ell})" />
              <span className="text-[10px] text-slate-400 block mt-1">
                Direction: South Pole to North Pole (<InlineMath math="\text{S} \to \text{N}" />)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-300">SI Unit of Pole Strength (<InlineMath math="p" />):</strong> <InlineMath math="\text{A}\cdot\text{m}" /> (Ampere-meter) or <InlineMath math="\text{N}/\text{T}" />.
            </p>
          </div>

          {/* Ampere Current Loop Model */}
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Model B: Ampèrian Current Loop</span>
              <span className="text-[11px] text-slate-400 font-mono">True Physical Model</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The fundamental source of all dipole moments is a planar closed loop of area <InlineMath math="\vec{A}" /> carrying electric current <InlineMath math="I" /> with <InlineMath math="N" /> turns.
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\vec{m} = N I \vec{A} = N I A \hat{n}" />
              <span className="text-[10px] text-slate-400 block mt-1">
                Direction: Right-Hand Grip Rule (curl fingers along current)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-300">SI Unit of Dipole Moment (<InlineMath math="m" />):</strong> <InlineMath math="\text{A}\cdot\text{m}^2" /> or <InlineMath math="\text{J}/\text{T}" />.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 space-y-1.5">
          <strong className="text-white">Geometric Length vs Magnetic Length:</strong>
          <p className="text-slate-400 leading-relaxed">
            The actual magnetic poles of a real bar magnet are not situated at the absolute geometric ends of the material; they reside slightly recessed within the bar. Hence, the <strong className="text-white">effective magnetic length</strong> <InlineMath math="L_{\text{mag}} = 2\ell" /> is slightly shorter than the physical <strong className="text-white">geometric length</strong> <InlineMath math="L_{\text{geom}}" />:
          </p>
          <div className="text-center py-1">
            <InlineMath math="L_{\text{mag}} \approx 0.84 \times L_{\text{geom}} = \frac{5}{6} L_{\text{geom}}" />
          </div>
        </div>
      </section>

      {/* Section 04: Solenoid Equivalence Derivation */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>04. Mathematical Derivation: Finite Solenoid as an Equivalent Bar Magnet</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          One of the cornerstone derivations in the NCERT Class 12 curriculum and IISER IAT syllabus is demonstrating that at large distances along its axis, a current-carrying finite solenoid produces an identical magnetic field to that of a bar magnet.
        </p>

        <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-4 text-xs sm:text-sm">
          <div className="font-bold text-amber-400 text-sm font-heading">
            Derivation Setup & Step-by-Step Integration:
          </div>
          <p className="text-slate-300">
            Consider a solenoid of radius <InlineMath math="a" />, total length <InlineMath math="2L" />, having <InlineMath math="n" /> turns per unit length, and carrying steady current <InlineMath math="I" />. Let the origin <InlineMath math="O" /> be at the geometric center of the solenoid. We wish to calculate the axial magnetic field at a point <InlineMath math="P" /> situated at distance <InlineMath math="r" /> from <InlineMath math="O" /> along the solenoid's axis, where <InlineMath math="r \gg a" /> and <InlineMath math="r \gg L" />.
          </p>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 1: Slice the solenoid into elementary circular rings</p>
            <p className="text-slate-400">
              Consider a thin elemental slice of thickness <InlineMath math="dx" /> located at axial coordinate <InlineMath math="x" /> from the origin. The number of turns in this slice is <InlineMath math="dN = n\,dx" />.
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 2: Magnetic field of a circular current loop on its axis</p>
            <p className="text-slate-400">
              The axial field due to a single circular loop of radius <InlineMath math="a" /> at distance <InlineMath math="(r - x)" /> is:
            </p>
            <div className="py-1">
              <BlockMath math="dB = \frac{\mu_0 (n\,dx) I a^2}{2 \left[ a^2 + (r - x)^2 \right]^{3/2}}" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 3: Far-field approximation (<InlineMath math="r \gg a" /> and <InlineMath math="r \gg x" />)</p>
            <p className="text-slate-400">
              Under the far-field regime, we can safely neglect <InlineMath math="a" /> and <InlineMath math="x" /> in the denominator compared to <InlineMath math="r" />:
            </p>
            <div className="py-1">
              <BlockMath math="\left[ a^2 + (r - x)^2 \right]^{3/2} \approx (r^2)^{3/2} = r^3" />
            </div>
            <p className="text-slate-400">
              Thus, the differential field simplifies to:
            </p>
            <div className="py-1">
              <BlockMath math="dB \approx \frac{\mu_0 n I a^2}{2 r^3}\,dx" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 4: Integrate over the entire length of the solenoid (<InlineMath math="x = -L" /> to <InlineMath math="x = +L" />)</p>
            <div className="py-1">
              <BlockMath math="B = \int_{-L}^{+L} \frac{\mu_0 n I a^2}{2 r^3}\,dx = \frac{\mu_0 n I a^2}{2 r^3} [x]_{-L}^{+L} = \frac{\mu_0 n I a^2}{2 r^3} (2L)" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-emerald-500/40 pl-4 py-1 bg-emerald-950/10 rounded-r-lg">
            <p className="font-semibold text-emerald-400">Step 5: Express in terms of total magnetic dipole moment <InlineMath math="m" /></p>
            <p className="text-slate-300">
              The total number of turns in the solenoid is <InlineMath math="N = n(2L)" />. The cross-sectional area is <InlineMath math="A = \pi a^2" />. Therefore, the total magnetic dipole moment of the solenoid is:
            </p>
            <div className="py-1">
              <BlockMath math="m = N I A = n(2L) I (\pi a^2)" />
            </div>
            <p className="text-slate-300">
              Multiplying numerator and denominator of our field equation by <InlineMath math="2\pi" />:
            </p>
            <div className="py-1">
              <BlockMath math="B = \frac{\mu_0}{4\pi} \frac{2 [n (2L) I (\pi a^2)]}{r^3} = \frac{\mu_0}{4\pi} \frac{2m}{r^3}" />
            </div>
          </div>

          <p className="text-xs text-amber-300 font-mono">
            Conclusion: The far-field of a finite solenoid is rigorously identical to that of a bar magnet of dipole moment <InlineMath math="m = NIA" />.
          </p>
        </div>
      </section>

      {/* Section 05: Magnetic Field Lines Topology */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Info className="w-5 h-5 text-amber-400" />
          <span>05. Magnetic Field Lines: Continuous Closed Loops & Cardinal Rules</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Magnetic field lines are continuous spatial curves whose tangents at any point yield the local magnetic field vector <InlineMath math="\vec{B}" />.
        </p>

        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
            <div>
              <strong className="text-white text-sm">Continuous Closed Loops:</strong>
              <p className="text-xs text-slate-400 mt-0.5">
                Unlike electrostatic lines of force which initiate on positive charges and terminate on negative charges, magnetic field lines form unbroken closed loops. <strong className="text-amber-300">Outside the magnet:</strong> they run from North to South. <strong className="text-emerald-300">Inside the magnet:</strong> they run from South to North!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
            <div>
              <strong className="text-white text-sm">Tangents Define Unique Direction:</strong>
              <p className="text-xs text-slate-400 mt-0.5">
                The tangent drawn to a magnetic field line at any spatial point specifies the unambiguous vector direction of <InlineMath math="\vec{B}" /> at that coordinate.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
            <div>
              <strong className="text-white text-sm">Lines Never Intersect:</strong>
              <p className="text-xs text-slate-400 mt-0.5">
                If two magnetic field lines crossed at a point, two tangents could be drawn at the intersection point, implying two distinct directions of net magnetic field at that single location—a physical impossibility.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
            <div>
              <strong className="text-white text-sm">Line Density Reflects Magnitude:</strong>
              <p className="text-xs text-slate-400 mt-0.5">
                The number of field lines crossing per unit area normal to the lines is directly proportional to <InlineMath math="|\vec{B}|" />. The lines crowd closely near the poles where the field is intense, and spread out in weaker distant regions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Cutting & Bending Analysis */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Split className="w-5 h-5 text-amber-400" />
          <span>06. Cutting and Bending of Bar Magnets: Rigorous Case Analysis</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Questions involving cut or deformed bar magnets appear with remarkable regularity in the IISER Aptitude Test. The table and cases below provide the definitive analytical rules.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
          {/* Case 1: Transverse Cut */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2.5">
            <div className="text-xs font-mono font-bold text-amber-400 uppercase">Case A: Transverse Cut (&perp; Axis)</div>
            <p className="text-xs text-slate-300">
              Cut perpendicular to length into two equal halves.
            </p>
            <div className="bg-slate-950 p-2 rounded-lg text-xs font-mono space-y-1 text-slate-300">
              <div>Pole strength: <span className="text-emerald-400">p' = p</span> (unchanged)</div>
              <div>Length: <span className="text-amber-400">2\ell' = \ell</span> (halved)</div>
              <div>New dipole moment: <span className="text-cyan-400">m' = m / 2</span></div>
            </div>
          </div>

          {/* Case 2: Longitudinal Cut */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2.5">
            <div className="text-xs font-mono font-bold text-amber-400 uppercase">Case B: Longitudinal Cut (|| Axis)</div>
            <p className="text-xs text-slate-300">
              Cut lengthwise along the magnetic axis into two equal strips.
            </p>
            <div className="bg-slate-950 p-2 rounded-lg text-xs font-mono space-y-1 text-slate-300">
              <div>Pole strength: <span className="text-amber-400">p' = p / 2</span> (halved)</div>
              <div>Length: <span className="text-emerald-400">2\ell' = 2\ell</span> (unchanged)</div>
              <div>New dipole moment: <span className="text-cyan-400">m' = m / 2</span></div>
            </div>
          </div>

          {/* Case 3: Bending into Arc */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2.5">
            <div className="text-xs font-mono font-bold text-amber-400 uppercase">Case C: Bending into Arc &theta;</div>
            <p className="text-xs text-slate-300">
              A thin magnet of length <InlineMath math="L" /> bent into a circular arc subtending angle <InlineMath math="\theta" /> at center.
            </p>
            <div className="bg-slate-950 p-2 rounded-lg text-xs font-mono space-y-1 text-slate-300">
              <div>Radius: <InlineMath math="R = L / \\theta" /></div>
              <div>Chord distance: <InlineMath math="d = 2R\\sin(\\theta/2)" /></div>
              <div>New moment: <InlineMath math="m' = m \\frac{2\\sin(\\theta/2)}{\\theta}" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <span>07. Interactive Physics Simulation: Bar Magnet Field Visualizer</span>
        </h2>
        <BarMagnetLab />
      </section>

      {/* Section 08: Rigorous Step-by-Step Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>08. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete, mathematically rigorous pedagogical demonstrations adhering to the 8-component analytical protocol.
          </p>
        </div>

        {/* Example 1.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 1.1 • Multi-Turn Rectangular Coil Dipole Moment
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Fundamental Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A closely wound rectangular coil of dimensions <InlineMath math="12.0\text{ cm} \times 8.0\text{ cm}" /> consists of <InlineMath math="250" /> tightly packed turns of insulated copper wire. The coil carries a steady direct current of <InlineMath math="3.50\text{ A}" />. Determine the magnitude of its magnetic dipole moment <InlineMath math="m" />, and calculate the equivalent magnetic pole strength <InlineMath math="p" /> if this coil is modeled as an equivalent bar magnet whose effective magnetic length is <InlineMath math="10.0\text{ cm}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Number of turns: <InlineMath math="N = 250" /></li>
                <li>Length of rectangular loop: <InlineMath math="a = 12.0\text{ cm} = 0.120\text{ m}" /></li>
                <li>Width of rectangular loop: <InlineMath math="b = 8.0\text{ cm} = 0.080\text{ m}" /></li>
                <li>Current carried by coil: <InlineMath math="I = 3.50\text{ A}" /></li>
                <li>Effective magnetic length of equivalent magnet: <InlineMath math="2\ell = 10.0\text{ cm} = 0.100\text{ m}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                The magnetic dipole moment of a flat planar coil with <InlineMath math="N" /> turns carrying current <InlineMath math="I" /> is given by <InlineMath math="m = NIA" />. In the equivalent fictitious pole model, the dipole moment is related to the pole strength <InlineMath math="p" /> and separation <InlineMath math="2\ell" /> by <InlineMath math="m = p \cdot (2\ell)" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="A = a \times b, \quad m = N \cdot I \cdot A, \quad p = \frac{m}{2\ell}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="space-y-1">
                <p className="text-slate-400">
                  Area: <InlineMath math="A = (0.120\text{ m}) \times (0.080\text{ m}) = 9.60 \times 10^{-3}\text{ m}^2" />
                </p>
                <p className="text-slate-400">
                  Dipole moment: <InlineMath math="m = 250 \times (3.50\text{ A}) \times (9.60 \times 10^{-3}\text{ m}^2)" />
                </p>
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Algebraic & Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="m = 250 \times 3.50 \times 0.00960 = 875 \times 0.00960 = 8.40\text{ A}\cdot\text{m}^2" /></div>
                <div><InlineMath math="p = \frac{8.40\text{ A}\cdot\text{m}^2}{0.100\text{ m}} = 84.0\text{ A}\cdot\text{m}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Magnetic Dipole Moment: <InlineMath math="m = 8.40\text{ A}\cdot\text{m}^2 = 8.40\text{ J/T}" />
                <br />
                Equivalent Pole Strength: <InlineMath math="p = 84.0\text{ A}\cdot\text{m}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                The current loop behaves externally as an identical magnetic dipole to a conventional permanent magnet with a fictitious pole strength of <InlineMath math="84\text{ A}\cdot\text{m}" /> separated by <InlineMath math="10\text{ cm}" />. This demonstrates that Ampèrian macro-currents reproduce bar magnet dipole behavior seamlessly.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 1.2 • Cutting a Bar Magnet into 4 Identical Quarters
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A uniform rectangular bar magnet of magnetic dipole moment <InlineMath math="M_0 = 16.0\text{ A}\cdot\text{m}^2" />, geometric length <InlineMath math="L" />, and cross-sectional width <InlineMath math="W" /> is cut twice: first along its transverse equatorial line (cutting length in half), and second along its longitudinal axial line (cutting width in half). This yields 4 identical miniature magnets.
                <br />
                (a) Calculate the pole strength <InlineMath math="p'" /> and magnetic moment <InlineMath math="m'" /> of each of the four pieces in terms of the original pole strength <InlineMath math="p_0" /> and moment <InlineMath math="M_0" />.
                <br />
                (b) Two of these pieces are then joined at right angles with their unlike poles coinciding at the vertex (N of one touching S of the other). Find the net resultant magnetic moment <InlineMath math="M_{\text{net}}" /> of this composite system.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Initial magnetic moment: <InlineMath math="M_0 = 16.0\text{ A}\cdot\text{m}^2" /></li>
                <li>Initial pole strength: <InlineMath math="p_0" /></li>
                <li>Initial length: <InlineMath math="2\ell_0" /></li>
                <li>Part (b) configuration: Orthogonal junction (<InlineMath math="\theta = 90^\circ" />)</li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                When cut transversely, length becomes <InlineMath math="\ell' = \ell_0/2" /> while cross-sectional area (and hence pole strength) is unaffected. When cut longitudinally, cross-sectional area is halved so pole strength becomes <InlineMath math="p' = p_0/2" /> while length is unaffected. Magnetic dipole moments are true vector quantities; when two identical dipoles are oriented at angle <InlineMath math="\theta = 90^\circ" />, their vector resultant is <InlineMath math="M_{\text{net}} = \sqrt{m_1^2 + m_2^2 + 2m_1 m_2 \cos\theta}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="p' = \frac{p_0}{2}, \quad 2\ell' = \frac{2\ell_0}{2} \implies m' = p' \cdot (2\ell') = \left(\frac{p_0}{2}\right) \left(\frac{2\ell_0}{2}\right) = \frac{p_0(2\ell_0)}{4} = \frac{M_0}{4}" />
                <BlockMath math="M_{\text{net}} = \sqrt{(m')^2 + (m')^2 + 2(m')(m')\cos(90^\circ)} = \sqrt{2}\cdot m'" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="m' = \frac{16.0\text{ A}\cdot\text{m}^2}{4} = 4.00\text{ A}\cdot\text{m}^2" /></div>
                <div><InlineMath math="M_{\text{net}} = \sqrt{2} \times 4.00 = 1.4142 \times 4.00 = 5.66\text{ A}\cdot\text{m}^2" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Each piece has pole strength <InlineMath math="p' = p_0 / 2" /> and dipole moment <InlineMath math="m' = 4.00\text{ A}\cdot\text{m}^2 = M_0 / 4" />.
                <br />
                (b) Resultant magnetic moment at right angles: <InlineMath math="M_{\text{net}} = 4\sqrt{2}\text{ A}\cdot\text{m}^2 \approx 5.66\text{ A}\cdot\text{m}^2" />, oriented at <InlineMath math="45^\circ" /> to each axis.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Cutting a magnet divides the total volume <InlineMath math="V" /> while magnetisation <InlineMath math="M = m/V" /> remains invariant, so <InlineMath math="m \propto V" />. Halving both dimensions reduces volume to one-fourth, giving one-fourth the magnetic moment. Vector addition confirms that dipole moments obey parallelogram vector superposition.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 1.3 • Bohr Magneton & Electron Orbital Moment
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Atomic Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                In the semi-classical Bohr model of the hydrogen atom, an electron of mass <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" /> and charge magnitude <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /> orbits a proton in a circular ground-state orbit of Bohr radius <InlineMath math="r_1 = 5.29 \times 10^{-11}\text{ m}" /> with orbital speed <InlineMath math="v_1 = 2.18 \times 10^6\text{ m/s}" />. Derive the gyromagnetic ratio <InlineMath math="\gamma = \mu_L / L" /> and evaluate the Bohr magneton <InlineMath math="\mu_B" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Electron charge magnitude: <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /></li>
                <li>Electron mass: <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" /></li>
                <li>Reduced Planck constant: <InlineMath math="\hbar = h/(2\pi) = 1.0546 \times 10^{-34}\text{ J}\cdot\text{s}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                An orbiting charge constitutes an electric current <InlineMath math="I = e/T = e/(2\pi r / v) = \frac{ev}{2\pi r}" />. The magnetic dipole moment of the orbit is <InlineMath math="\mu_L = I A = I (\pi r^2)" />. Orbital angular momentum is <InlineMath math="L = m_e v r" />. According to Bohr’s quantization condition, <InlineMath math="L = n\hbar" /> with <InlineMath math="n = 1" /> in the ground state.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="\mu_L = \left(\frac{e v}{2\pi r}\right) (\pi r^2) = \frac{e v r}{2} = \frac{e}{2 m_e} (m_e v r) = \frac{e}{2 m_e} L" />
                <BlockMath math="\vec{\mu}_L = -\frac{e}{2 m_e}\vec{L} \implies \mu_B \equiv \frac{e\hbar}{2 m_e}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="py-1">
                <BlockMath math="\mu_B = \frac{(1.602 \times 10^{-19}\text{ C}) \times (1.0546 \times 10^{-34}\text{ J}\cdot\text{s})}{2 \times (9.109 \times 10^{-31}\text{ kg})}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\text{Numerator} = 1.602 \times 1.0546 \times 10^{-53} = 1.6895 \times 10^{-53}" /></div>
                <div><InlineMath math="\text{Denominator} = 1.8218 \times 10^{-30}" /></div>
                <div><InlineMath math="\mu_B = \frac{1.6895 \times 10^{-53}}{1.8218 \times 10^{-30}} = 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Gyromagnetic Ratio: <InlineMath math="\frac{\mu_L}{L} = \frac{e}{2m_e} = 8.79 \times 10^{10}\text{ C/kg}" />
                <br />
                Bohr Magneton: <InlineMath math="\mu_B = \frac{e\hbar}{2m_e} = 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2 = 9.274 \times 10^{-24}\text{ J/T}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                The negative sign in <InlineMath math="\vec{\mu}_L = -\frac{e}{2m_e}\vec{L}" /> reveals that the magnetic dipole moment vector points antiparallel to the orbital angular momentum vector because the electron bears a negative electric charge. The Bohr magneton <InlineMath math="\mu_B" /> represents the fundamental quantum unit of atomic magnetic dipole moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Common Student Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>09. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Believing Magnetic Field Lines Terminate at the South Pole
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> In electrostatics, field lines begin on <InlineMath math="+q" /> and terminate on <InlineMath math="-q" />. In magnetostatics, field lines <strong className="text-amber-300">NEVER terminate</strong>! Outside a bar magnet, they point from N to S; inside the material, they point from S to N, forming seamless closed loops without start or stop points (<InlineMath math="\oint \vec{B}\cdot d\vec{A} = 0" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Confusing Pole Strength with Magnetic Dipole Moment When Cutting
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Students frequently mix up pole strength <InlineMath math="p" /> with moment <InlineMath math="m" />. Remember: cutting across the axis (transverse cut) halves the length while pole strength <InlineMath math="p" /> stays intact (<InlineMath math="m' = m/2" />). Cutting along the axis (longitudinal cut) halves the cross-sectional area and thus halves pole strength <InlineMath math="p' = p/2" />, while length stays intact (<InlineMath math="m' = m/2" />). Both cuts halve the moment!
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Summary */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Module 01 Key Takeaway Summary</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Magnetic dipole moment of a current loop: <InlineMath math="\vec{m} = NIA\hat{n}" /> (<InlineMath math="\text{A}\cdot\text{m}^2" /> or <InlineMath math="\text{J/T}" />).</li>
          <li>Dipole moment in pole model: <InlineMath math="\vec{m} = p(2\vec{\ell})" />, directed from South pole to North pole.</li>
          <li>A finite current-carrying solenoid produces an axial magnetic field identical to a bar magnet: <InlineMath math="B = \frac{\mu_0}{4\pi}\frac{2m}{r^3}" />.</li>
          <li>Magnetic field lines are continuous closed loops: N to S outside, S to N inside.</li>
          <li>Orbital gyromagnetic ratio: <InlineMath math="\mu_L / L = e/(2m_e)" />; Bohr magneton <InlineMath math="\mu_B = \frac{e\hbar}{2m_e} = 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2" />.</li>
        </ul>
      </section>
    </article>
  );
};
