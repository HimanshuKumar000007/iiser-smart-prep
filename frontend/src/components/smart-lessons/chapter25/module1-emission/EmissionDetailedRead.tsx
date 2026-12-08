import React from 'react';
import { Shield, Sparkles, AlertTriangle, ArrowRight, BookOpen, Layers, CheckCircle2, Zap, Flame, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { EmissionLab } from './EmissionLab';

export const EmissionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-white/90 leading-relaxed">
      {/* ─── MODULE BANNER ──────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1029] via-[#050716] to-[#0a1535] p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Module 01 • Modern Physics Genesis
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Electron Emission — Work Function, Surface Barriers and Emission Mechanisms
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-3xl leading-relaxed">
            Discover why conduction electrons remain bound inside a metallic conductor, explore the quantum energy step at metal surfaces, quantify the work function <InlineMath math="\phi" />, and master the four physical mechanisms that enable electrons to overcome surface barriers.
          </p>
        </div>
      </div>

      {/* ─── SECTION 01: PHYSICAL INTUITION ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 01 • Physical Intuition & The Surface Dilemma</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Why Don’t Conduction Electrons Freely Fly Out of Metals?
        </h3>
        <p>
          In a metallic lattice (such as copper, silver, or sodium), outer valence electrons detach from individual parent atoms and form a highly mobile, delocalized electron gas or <strong>conduction electron sea</strong>. These electrons move with high thermal speeds (typically <InlineMath math="\sim 10^6\text{ m/s}" />) through the interior of the crystal lattice, scattering freely off stationary positive ion cores.
        </p>
        <p>
          Yet, at room temperature, a piece of metal in vacuum never spontaneously loses its electrons. If these electrons are so energetic and mobile inside the metal, why do they not simply cross the boundary and escape into empty space?
        </p>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 space-y-2">
          <h4 className="font-bold text-amber-300 text-sm flex items-center gap-2">
            <Zap className="w-4 h-4" /> The Restoring Image Force & Surface Dipole Layer
          </h4>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Inside the bulk metal, any individual conduction electron is surrounded symmetrically by positive ion cores, so the net electrostatic force on it averages to zero. However, as an electron attempts to cross the boundary into vacuum:
          </p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-white/70 space-y-1 pl-2">
            <li>The region immediately behind it inside the metal acquires a momentary net positive charge.</li>
            <li>By method of electrostatic images, the escaping electron experiences an attractive backward force—termed the <strong>electrostatic image force</strong>.</li>
            <li>Furthermore, electrons spill over slightly beyond the plane of the positive ions, establishing a permanent <strong>microscopic electric dipole layer</strong> at the surface with negative charge pointing outward, creating a steep inward electrostatic force.</li>
          </ul>
        </div>
        <p>
          Consequently, a sharp potential barrier—the <strong>surface potential barrier</strong>—confines all conduction electrons inside the metal. To liberate an electron into vacuum, external energy equal to or exceeding this binding barrier must be provided.
        </p>
      </section>

      {/* ─── SECTION 02: THE WORK FUNCTION ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Quantitative Definition of the Work Function</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          The Work Function (<InlineMath math="\phi" /> or <InlineMath math="W_0" />)
        </h3>
        <p>
          The energy required to pull an electron out of a metal depends on which energy level the electron occupies inside the conduction band. The electrons easiest to remove are those situated at the very top of the conduction band—the <strong>Fermi Energy Level (<InlineMath math="E_F" />)</strong> at absolute zero.
        </p>

        <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 text-center space-y-2">
          <p className="text-xs uppercase font-mono tracking-widest text-cyan-400">Formal Definition</p>
          <p className="text-sm sm:text-base font-semibold text-white/90">
            <strong>Work Function (<InlineMath math="\phi" />):</strong> The minimum energy required by an electron to escape from the metal surface into the vacuum just outside the surface barrier.
          </p>
          <div className="pt-2">
            <BlockMath math="\phi = E_{\text{vacuum}} - E_F" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-xs font-mono uppercase text-amber-400 font-bold">Standard Energy Units</span>
            <p className="text-xs text-white/70">
              The SI unit of work function is the <strong>Joule (J)</strong>. Because atomic and electronic energies are tiny, physicists universally express work functions in <strong>electronvolts (eV)</strong>:
            </p>
            <div className="bg-black/60 p-2.5 rounded-lg border border-white/5 font-mono text-center text-xs text-cyan-300">
              <InlineMath math="1\text{ eV} = 1.602176634 \times 10^{-19}\text{ J}" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-xs font-mono uppercase text-purple-400 font-bold">Material & Surface Factors</span>
            <p className="text-xs text-white/70">
              The work function is an intrinsic property of the chemical element, its crystal orientation (e.g. [100] vs [111] face), and the cleanliness of its surface. Surface oxides or adsorbed gas layers alter the surface dipole, changing <InlineMath math="\phi" /> significantly.
            </p>
          </div>
        </div>

        {/* Work Function Table */}
        <div className="space-y-2 pt-2">
          <h4 className="text-sm font-bold text-white/80 font-mono uppercase tracking-wider">
            Standard Work Functions for Common Elements (NCERT & IISER Reference)
          </h4>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-white/60 uppercase text-[11px] border-b border-white/10">
                <tr>
                  <th className="py-2.5 px-4">Metal Element</th>
                  <th className="py-2.5 px-4">Chemical Symbol</th>
                  <th className="py-2.5 px-4">Work Function <InlineMath math="\phi\text{ (eV)}" /></th>
                  <th className="py-2.5 px-4">Work Function <InlineMath math="\phi\text{ (}\times 10^{-19}\text{ J)}" /></th>
                  <th className="py-2.5 px-4">Threshold Region</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                <tr className="hover:bg-white/5 transition-colors bg-cyan-500/5">
                  <td className="py-2.5 px-4 font-bold text-cyan-300">Cesium (Lowest <InlineMath math="\phi" />)</td>
                  <td className="py-2.5 px-4">Cs</td>
                  <td className="py-2.5 px-4 text-cyan-300 font-bold">2.14 eV</td>
                  <td className="py-2.5 px-4">3.43</td>
                  <td className="py-2.5 px-4 text-emerald-400">Visible Light (Orange)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white">Potassium</td>
                  <td className="py-2.5 px-4">K</td>
                  <td className="py-2.5 px-4">2.30 eV</td>
                  <td className="py-2.5 px-4">3.69</td>
                  <td className="py-2.5 px-4 text-emerald-400">Visible Light (Green)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white">Sodium</td>
                  <td className="py-2.5 px-4">Na</td>
                  <td className="py-2.5 px-4">2.75 eV</td>
                  <td className="py-2.5 px-4">4.41</td>
                  <td className="py-2.5 px-4 text-emerald-400">Visible Light (Blue)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white">Calcium</td>
                  <td className="py-2.5 px-4">Ca</td>
                  <td className="py-2.5 px-4">3.20 eV</td>
                  <td className="py-2.5 px-4">5.13</td>
                  <td className="py-2.5 px-4 text-violet-400">Near Ultraviolet</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white">Copper</td>
                  <td className="py-2.5 px-4">Cu</td>
                  <td className="py-2.5 px-4">4.65 eV</td>
                  <td className="py-2.5 px-4">7.45</td>
                  <td className="py-2.5 px-4 text-violet-400">Ultraviolet</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-white">Silver</td>
                  <td className="py-2.5 px-4">Ag</td>
                  <td className="py-2.5 px-4">4.70 eV</td>
                  <td className="py-2.5 px-4">7.53</td>
                  <td className="py-2.5 px-4 text-violet-400">Ultraviolet</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors bg-purple-500/5">
                  <td className="py-2.5 px-4 font-bold text-purple-300">Platinum (Highest <InlineMath math="\phi" />)</td>
                  <td className="py-2.5 px-4">Pt</td>
                  <td className="py-2.5 px-4 text-purple-300 font-bold">5.65 eV</td>
                  <td className="py-2.5 px-4">9.05</td>
                  <td className="py-2.5 px-4 text-purple-400">Deep Ultraviolet</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── SECTION 03: TYPES OF EMISSION ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
          <Flame className="w-4 h-4" />
          <span>Section 03 • The Four Fundamental Mechanisms of Electron Emission</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How Can Energy Be Transferred to Overcome the Barrier?
        </h3>
        <p>
          Depending on the nature of the external energy source supplied to the conduction electrons, electron emission is categorized into four fundamental mechanisms:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mechanism 1 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">1</span>
              <span>Thermionic Emission</span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              <strong>Mechanism:</strong> Thermal heating supplies kinetic energy to the conduction electrons. At temperatures <InlineMath math="T > 1000\text{ K}" />, high-energy electrons in the tail of the Fermi-Dirac distribution gain thermal energy <InlineMath math="E \ge \phi" /> and boil off from the metal surface.
            </p>
            <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-xs font-mono text-white/80">
              <p className="text-white/40 text-[10px] uppercase font-bold">Richardson-Dushman Law:</p>
              <InlineMath math="J = A T^2 e^{-\frac{\phi}{k_B T}}" />
            </div>
            <p className="text-[11px] text-white/50">
              <strong>Applications:</strong> Cathode ray tubes (CRTs), thermionic valves, vacuum diode filaments, X-ray tubes.
            </p>
          </div>

          {/* Mechanism 2 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">2</span>
              <span>Photoelectric Emission</span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              <strong>Mechanism:</strong> Electromagnetic radiation of suitable frequency <InlineMath math="f \ge f_0" /> illuminates the metal. An incident photon transfers its entire discrete energy quantum <InlineMath math="hf" /> to a single conduction electron, enabling instantaneous ejection.
            </p>
            <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-xs font-mono text-white/80">
              <p className="text-white/40 text-[10px] uppercase font-bold">Einstein Equation:</p>
              <InlineMath math="K_{\max} = hf - \phi" />
            </div>
            <p className="text-[11px] text-white/50">
              <strong>Applications:</strong> Solar cells, photodetectors, photomultiplier tubes, night-vision intensifiers.
            </p>
          </div>

          {/* Mechanism 3 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs">3</span>
              <span>Field Emission (Cold Cathode)</span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              <strong>Mechanism:</strong> An intense external electrostatic field (<InlineMath math="\sim 10^8\text{ V/m}" />) is applied across the metal surface. The electric field bends and narrows the surface potential barrier into a thin triangular wall, enabling electrons to <strong>quantum tunnel</strong> directly into vacuum without heating.
            </p>
            <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-xs font-mono text-white/80">
              <p className="text-white/40 text-[10px] uppercase font-bold">Fowler-Nordheim Relation:</p>
              <InlineMath math="J \propto E_{\text{ext}}^2 e^{-\frac{B \phi^{3/2}}{E_{\text{ext}}}}" />
            </div>
            <p className="text-[11px] text-white/50">
              <strong>Applications:</strong> Field emission scanning electron microscopes (FESEM), sharp tungsten tip emitters.
            </p>
          </div>

          {/* Mechanism 4 */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
              <span className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-xs">4</span>
              <span>Secondary Electron Emission</span>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              <strong>Mechanism:</strong> A beam of energetic primary particles (such as fast electrons, ions, or alpha particles) collides inelastically with target atoms, transferring kinetic energy to bound lattice electrons, knocking them out as secondary photoelectrons.
            </p>
            <div className="p-2.5 bg-black/60 rounded-xl border border-white/5 text-xs font-mono text-white/80">
              <p className="text-white/40 text-[10px] uppercase font-bold">Secondary Yield Ratio:</p>
              <InlineMath math="\delta = \frac{N_{\text{secondary}}}{N_{\text{primary}}}" />
            </div>
            <p className="text-[11px] text-white/50">
              <strong>Applications:</strong> Photomultiplier dynode cascades (multiplying single photons into <InlineMath math="10^6" /> electrons), SEM imaging.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 04: ENERGY BARRIER DIAGRAMS ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
          <Layers className="w-4 h-4" />
          <span>Section 04 • Energy Level Diagram of the Metal Surface Barrier</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Visualizing the Conduction Band, Fermi Sea, and Vacuum Level
        </h3>
        <p>
          To understand quantum emission rigorously, examine the energy landscape of a metal. At absolute zero (<InlineMath math="T = 0\text{ K}" />), electrons fill all quantum energy states up to a sharp energy threshold known as the <strong>Fermi Energy (<InlineMath math="E_F" />)</strong>.
        </p>

        {/* Vector SVG Energy Diagram */}
        <div className="rounded-2xl border border-white/10 bg-[#050818] p-4 text-center space-y-2">
          <p className="text-[11px] font-mono text-white/40 uppercase">Figure 25.1 — Energy Band Diagram at the Metal-Vacuum Interface</p>
          <svg viewBox="0 0 540 200" className="w-full h-auto max-h-[200px] mx-auto">
            {/* Metal bulk region */}
            <rect x="40" y="30" width="220" height="140" fill="#1e293b" rx="4" />
            <text x="150" y="55" fill="#94a3b8" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Metal Bulk Interior</text>

            {/* Filled Conduction Sea */}
            <rect x="50" y="80" width="200" height="80" fill="#0369a1" fillOpacity="0.4" />
            <text x="150" y="125" fill="#38bdf8" fontSize="11" textAnchor="middle" fontFamily="monospace">Filled Electron States</text>

            {/* Fermi Level */}
            <line x1="45" y1="80" x2="255" y2="80" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
            <text x="75" y="74" fill="#f59e0b" fontSize="10" fontWeight="bold">Fermi Level (E_F)</text>

            {/* Bottom of Conduction Band */}
            <line x1="45" y1="160" x2="255" y2="160" stroke="#64748b" strokeWidth="1.5" />
            <text x="80" y="172" fill="#64748b" fontSize="10">Band Bottom (E_0)</text>

            {/* Surface Step Barrier */}
            <path d="M 250,80 L 260,80 L 260,30 L 490,30" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1="260" y1="20" x2="260" y2="180" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="260" y="192" fill="#f43f5e" fontSize="9" textAnchor="middle" fontWeight="bold">Surface Interface</text>

            {/* Vacuum Level */}
            <line x1="260" y1="30" x2="490" y2="30" stroke="#22d3ee" strokeWidth="2" />
            <text x="375" y="22" fill="#22d3ee" fontSize="11" fontWeight="bold" textAnchor="middle">Vacuum Level (E_vac = 0)</text>

            {/* Work Function Dimension Arrow */}
            <line x1="330" y1="80" x2="330" y2="30" stroke="#f59e0b" strokeWidth="2" />
            <polygon points="330,30 326,38 334,38" fill="#f59e0b" />
            <polygon points="330,80 326,72 334,72" fill="#f59e0b" />
            <text x="340" y="58" fill="#f59e0b" fontSize="12" fontWeight="bold">φ = E_vac - E_F</text>

            {/* Potential Well Depth Dimension */}
            <line x1="460" y1="160" x2="460" y2="30" stroke="#a855f7" strokeWidth="1.5" />
            <polygon points="460,30 456,38 464,38" fill="#a855f7" />
            <polygon points="460,160 456,152 464,152" fill="#a855f7" />
            <text x="470" y="98" fill="#a855f7" fontSize="10" fontWeight="bold">V_0 (Total Depth)</text>
          </svg>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          The total depth of the potential well is <InlineMath math="V_0 = E_F + \phi" />. To liberate the most energetic conduction electron (at <InlineMath math="E_F" />), an amount of energy equal to <InlineMath math="\phi" /> is strictly sufficient. If an electron from a deeper energy level inside the band absorbs energy, it requires even more than <InlineMath math="\phi" /> to reach the vacuum level!
        </p>
      </section>

      {/* ─── SECTION 05: INTERACTIVE LABORATORY ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 05 • Virtual Laboratory</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Interactive Simulation 25.01: Electron Emission Bench
        </h3>
        <p className="text-sm text-white/70">
          Select different metal targets to inspect how their intrinsic work functions determine emission thresholds. Toggle between Photoelectric, Thermionic, Field, and Secondary emission modes to visualize how each energy transfer process overcomes or penetrates the surface barrier.
        </p>
        <EmissionLab />
      </section>

      {/* ─── SECTION 06: DEEP-DIVE ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 06 • Deep-Dive: Material Factors & Experimental Reality</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Why Does Cesium Have the Lowest Work Function?
        </h3>
        <p>
          Cesium (<InlineMath math="\text{Cs}" />) is an alkali metal located at the bottom left of the s-block in the periodic table. It possesses:
        </p>
        <ul className="list-disc list-inside text-xs sm:text-sm text-white/70 space-y-1.5 pl-2">
          <li><strong>Largest Atomic Radius:</strong> The single outermost valence electron (<InlineMath math="6s^1" />) is far removed from the positively charged nucleus.</li>
          <li><strong>Lowest First Ionization Enthalpy:</strong> The positive ion cores in the metallic lattice exert minimal pull on the delocalized electrons.</li>
          <li><strong>Low Cohesive Energy:</strong> Because the valence electron density is diffuse, the surface dipole layer is weak, leading to <InlineMath math="\phi_{\text{Cs}} = 2.14\text{ eV}" />.</li>
        </ul>
        <p>
          Consequently, Cesium and Potassium can emit photoelectrons even when illuminated by ordinary yellow or red visible light. By contrast, transition metals such as Platinum (<InlineMath math="\phi = 5.65\text{ eV}" />) have tightly bound d-electrons and strong surface dipoles, requiring high-energy deep ultraviolet photons (<InlineMath math="\lambda < 220\text{ nm}" />) to trigger emission.
        </p>
      </section>

      {/* ─── SECTION 07: SOLVED TEACHING EXAMPLES ──────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved Instructional Examples</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Mastering Work Function & Threshold Calculations
        </h3>

        {/* Example 1.1 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 1.1 • Work Function Energy Conversion Between eV and Joules
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                IISER Core Foundation
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Difficulty: Foundation
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> The work function of Cesium is <InlineMath math="\phi_{\text{Cs}} = 2.14\text{ eV}" /> and that of Platinum is <InlineMath math="\phi_{\text{Pt}} = 5.65\text{ eV}" />. (a) Express both work functions in Joules. (b) Calculate the energy difference in Joules required to liberate an electron from Platinum compared to Cesium.
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> <InlineMath math="\phi_{\text{Cs}} = 2.14\text{ eV}" />, <InlineMath math="\phi_{\text{Pt}} = 5.65\text{ eV}" />, <InlineMath math="e = 1.60218 \times 10^{-19}\text{ J/eV}" />.</p>
            <p><strong>Governing Formula:</strong> <InlineMath math="\phi(\text{J}) = \phi(\text{eV}) \times 1.60218 \times 10^{-19}" />.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: Calculate work function of Cesium in Joules:</p>
            <p className="text-cyan-300">
              <InlineMath math="\phi_{\text{Cs}} = 2.14 \times 1.60218 \times 10^{-19}\text{ J} = 3.4287 \times 10^{-19}\text{ J}" />
            </p>
            <p>Step 2: Calculate work function of Platinum in Joules:</p>
            <p className="text-cyan-300">
              <InlineMath math="\phi_{\text{Pt}} = 5.65 \times 1.60218 \times 10^{-19}\text{ J} = 9.0523 \times 10^{-19}\text{ J}" />
            </p>
            <p>Step 3: Energy difference in Joules:</p>
            <p className="text-cyan-300">
              <InlineMath math="\Delta \phi = \phi_{\text{Pt}} - \phi_{\text{Cs}} = (9.0523 - 3.4287) \times 10^{-19}\text{ J} = 5.6236 \times 10^{-19}\text{ J}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> <InlineMath math="\phi_{\text{Cs}} = 3.43 \times 10^{-19}\text{ J}" />, <InlineMath math="\phi_{\text{Pt}} = 9.05 \times 10^{-19}\text{ J}" />, <InlineMath math="\Delta \phi = 5.62 \times 10^{-19}\text{ J}" />.<br />
            <span className="text-emerald-400/80 font-normal">IISER Exam Tip: Platinum requires approximately 2.64 times more energy per electron than Cesium. Always perform SI conversions using 1.602 × 10⁻¹⁹ J/eV when calculating kinetic energies or stopping voltages.</span>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 1.2 • Minimum Frequency (Threshold Frequency) for Sodium
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                IISER Core Target
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Difficulty: Moderate
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> The work function of sodium metal is <InlineMath math="\phi = 2.75\text{ eV}" />. (a) Determine the threshold frequency <InlineMath math="f_0" /> for photoelectric emission. (b) If radiation of frequency <InlineMath math="f = 5.00 \times 10^{14}\text{ Hz}" /> strikes the sodium surface, determine whether electron emission occurs.
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> <InlineMath math="\phi = 2.75\text{ eV} = 2.75 \times 1.602 \times 10^{-19}\text{ J} = 4.4055 \times 10^{-19}\text{ J}" />, <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" />.</p>
            <p><strong>Governing Formula:</strong> <InlineMath math="f_0 = \frac{\phi}{h}" />.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: Calculate threshold frequency <InlineMath math="f_0" />:</p>
            <p className="text-cyan-300">
              <InlineMath math="f_0 = \frac{4.4055 \times 10^{-19}\text{ J}}{6.626 \times 10^{-34}\text{ J}\cdot\text{s}} = 6.649 \times 10^{14}\text{ Hz}" />
            </p>
            <p>Step 2: Compare incident frequency with threshold frequency:</p>
            <p className="text-rose-300">
              <InlineMath math="f_{\text{incident}} = 5.00 \times 10^{14}\text{ Hz} < f_0 = 6.65 \times 10^{14}\text{ Hz}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> Threshold frequency <InlineMath math="f_0 = 6.65 \times 10^{14}\text{ Hz}" />. Because <InlineMath math="f_{\text{incident}} < f_0" />, <strong>no electron emission occurs</strong> regardless of beam intensity or illumination duration.<br />
            <span className="text-emerald-400/80 font-normal">IISER Exam Tip: Even a million-watt laser at 5.00 × 10¹⁴ Hz (orange-red light) will eject zero electrons in the single-photon regime. Frequency is the single gatekeeper of photoemission.</span>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-sm font-bold text-white font-mono">
              Example 1.3 • Threshold Wavelength and Emission Threshold Verification
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                High-Yield Analytical
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Difficulty: Advanced
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80">
            <strong>Problem Statement:</strong> A photosensitive plate with work function <InlineMath math="\phi = 2.48\text{ eV}" /> is illuminated by two monochromatic light sources: Source A emits green light at <InlineMath math="\lambda_A = 520\text{ nm}" /> and Source B emits blue light at <InlineMath math="\lambda_B = 400\text{ nm}" />. (a) Compute the threshold wavelength <InlineMath math="\lambda_0" />. (b) Determine which source will cause photoemission.
          </p>
          <div className="space-y-1 text-xs sm:text-sm text-white/70">
            <p><strong>Given Parameters:</strong> <InlineMath math="\phi = 2.48\text{ eV}" />, <InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm}" />.</p>
            <p><strong>Governing Formula:</strong> <InlineMath math="\lambda_0 = \frac{hc}{\phi}" /> with condition <InlineMath math="\lambda \le \lambda_0" /> for emission.</p>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-white/80 font-mono bg-black/50 p-4 rounded-xl border border-white/5">
            <p>Step 1: Calculate threshold wavelength <InlineMath math="\lambda_0" /> using shortcut:</p>
            <p className="text-cyan-300">
              <InlineMath math="\lambda_0 = \frac{1240\text{ eV}\cdot\text{nm}}{2.48\text{ eV}} = 500\text{ nm}" />
            </p>
            <p>Step 2: Evaluate Source A (<InlineMath math="\lambda_A = 520\text{ nm}" />):</p>
            <p className="text-rose-300">
              <InlineMath math="\lambda_A = 520\text{ nm} > \lambda_0 = 500\text{ nm} \implies E_A = \frac{1240}{520} = 2.38\text{ eV} < 2.48\text{ eV} \implies \text{NO EMISSION}" />
            </p>
            <p>Step 3: Evaluate Source B (<InlineMath math="\lambda_B = 400\text{ nm}" />):</p>
            <p className="text-emerald-300">
              <InlineMath math="\lambda_B = 400\text{ nm} \le \lambda_0 = 500\text{ nm} \implies E_B = \frac{1240}{400} = 3.10\text{ eV} > 2.48\text{ eV} \implies \text{EMISSION OCCURS}" />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Result:</strong> Threshold wavelength <InlineMath math="\lambda_0 = 500\text{ nm}" />. Source A causes zero emission; Source B causes electron emission with maximum kinetic energy <InlineMath math="K_{\max} = 3.10 - 2.48 = 0.62\text{ eV}" />.<br />
            <span className="text-emerald-400/80 font-normal">IISER Exam Trap: Note the direction of inequality! Emission requires frequency to be HIGHER than threshold (<InlineMath math="f \ge f_0" />), but wavelength must be SHORTER than threshold (<InlineMath math="\lambda \le \lambda_0" />).</span>
          </div>
        </div>
      </section>

      {/* ─── SECTION 08: COMMON MISCONCEPTIONS ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 08 • IISER IAT Trap Doors & Conceptual Pitfalls</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Critical Exam Traps: Electron Emission
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 1: Assuming Mobile Electrons Are "Free"</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Saying "conduction electrons in metals are free, so they can leave freely."<br />
              <strong>Reality:</strong> They are free to move <em>within the interior potential well</em> of the positive ion lattice. At the surface, they encounter a confining potential barrier <InlineMath math="V_0" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 2: Reversing the Wavelength Inequality</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Thinking emission occurs when <InlineMath math="\lambda > \lambda_0" />.<br />
              <strong>Reality:</strong> Since photon energy <InlineMath math="E = hc/\lambda" /> is inversely proportional to wavelength, shorter wavelength means higher energy. Emission occurs strictly when <InlineMath math="\lambda \le \lambda_0" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 3: Believing Emission Means Net Negative Charge Loss Forever</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Believing an isolated metal plate continues emitting photoelectrons indefinitely without stopping.<br />
              <strong>Reality:</strong> If the metal is electrically isolated, emitting electrons leaves the metal positively charged. This positive potential acts as a retarding voltage, quickly halting further emission!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-400">Trap 4: Conflating Thermionic Heat with Photon Collision</h4>
            <p className="text-xs text-white/70">
              <strong>Mistake:</strong> Assuming heating a metal causes photoemission.<br />
              <strong>Reality:</strong> Thermionic emission is macroscopic statistical thermal kinetic energy transfer (<InlineMath math="\sim k_B T" />), whereas photoelectric emission is a localized microscopic quantum collision (<InlineMath math="E = hf" />).
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 09: MODULE SYNTHESIS ──────────────────────────────────────── */}
      <section className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-transparent border border-cyan-500/20 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Module 01 Synthesis & Key Takeaways</span>
        </div>
        <ul className="list-disc list-inside text-xs sm:text-sm text-white/80 space-y-1.5 pl-2">
          <li><strong>Work Function (<InlineMath math="\phi" />):</strong> The minimum energy needed to liberate an electron from the Fermi level into vacuum. <InlineMath math="1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" />.</li>
          <li><strong>Emission Mechanisms:</strong> Thermionic (heat), Photoelectric (light quanta), Field (high electric field tunneling), Secondary (energetic particle impact).</li>
          <li><strong>Material Variation:</strong> Cesium has the lowest work function (<InlineMath math="2.14\text{ eV}" />); Platinum has among the highest (<InlineMath math="5.65\text{ eV}" />).</li>
          <li><strong>Threshold Gatekeepers:</strong> Emission strictly requires <InlineMath math="f \ge f_0 = \phi/h" /> and <InlineMath math="\lambda \le \lambda_0 = hc/\phi" />.</li>
        </ul>
      </section>
    </div>
  );
};
