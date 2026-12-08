import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { WireResistanceDesignerLab } from './WireResistanceDesignerLab';
import {
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Scale,
  Maximize2
} from 'lucide-react';

export const ResistivityMaterialsDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 06 • Material Properties & Geometric Scaling
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 16 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Resistivity of Various Materials & Geometric Scaling
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From intrinsic resistivity <InlineMath math="\rho" /> spanning 24 orders of magnitude to geometric resistance <InlineMath math="R = \rho L/A" />, volume-conserved wire stretching scaling laws (<InlineMath math="R \propto L^2 \propto 1/d^4" />), and engineering material selection.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Formula <InlineMath math="R = \frac{\rho L}{A}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-amber-400" />
              Volume Conserved Stretching <InlineMath math="R' = n^2 R" />
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              Conductors, Alloys & Insulators
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL INTUITION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Intensive Resistivity vs Extensive Resistance
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In physics, it is essential to distinguish between <strong className="text-white">intensive</strong> material properties (which depend strictly on atomic composition and crystal structure) and <strong className="text-white">extensive</strong> structural properties (which depend on physical dimensions):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Electrical Resistivity (\(\rho\)) • Intensive
            </span>
            <p>
              An inherent, specific characteristic of a substance independent of its shape, length, or mass. A copper needle and a ten-ton copper cable share the exact same resistivity: <InlineMath math="\rho \approx 1.7 \times 10^{-8}\ \Omega\cdot\text{m}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              Electrical Resistance (\(R\)) • Extensive
            </span>
            <p>
              An extrinsic property that quantifies total opposition to current flow across a specific geometric specimen. A long, thin copper wire has high resistance, while a short, thick copper busbar has negligible resistance.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL DEFINITIONS & SCALING FORMULA              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Definitions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Cylindrical Conductor Scaling Law
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <p>
              For a uniform conductor of length <InlineMath math="L" />, cross-sectional area <InlineMath math="A" />, and circular diameter <InlineMath math="d" />:
            </p>
            <BlockMath math="R = \rho \frac{L}{A} = \frac{\rho L}{\frac{\pi d^2}{4}} = \frac{4 \rho L}{\pi d^2}" />
            <p className="mt-2 text-xs text-slate-400">
              The SI unit of resistivity is derived from <InlineMath math="\rho = R A / L" />:
            </p>
            <BlockMath math="[\rho] = \frac{\Omega \cdot \text{m}^2}{\text{m}} = \Omega \cdot \text{m} \quad (\text{Ohm-meter})" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Physical Interpretation of \(\rho\)
            </span>
            <p>
              The resistivity of a material equals the resistance offered by a cube of that material of unit side length (<InlineMath math="1\text{ m}" />) when current flows perpendicularly between opposite parallel faces.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — 24 ORDERS OF MAGNITUDE CLASSIFICATION                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Material Spectrum Across 24 Orders of Magnitude
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          From Superconductors to Dielectric Insulators
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-amber-400 font-mono">
                <th className="py-2.5 px-3">Classification</th>
                <th className="py-2.5 px-3">Representative Materials</th>
                <th className="py-2.5 px-3">Resistivity (\(\rho\) at 300 K)</th>
                <th className="py-2.5 px-3">Key Technical Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-emerald-400">Conductors (Metals)</td>
                <td className="py-2.5 px-3">Silver, Copper, Aluminium</td>
                <td className="py-2.5 px-3 font-mono text-slate-200"><InlineMath math="10^{-8}" /> to <InlineMath math="10^{-7}\ \Omega\cdot\text{m}" /></td>
                <td className="py-2.5 px-3">Ultra-low loss electrical transmission</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-amber-400">Alloys</td>
                <td className="py-2.5 px-3">Nichrome, Manganin, Constantan</td>
                <td className="py-2.5 px-3 font-mono text-slate-200"><InlineMath math="10^{-6}\ \Omega\cdot\text{m}" /> (100× metals)</td>
                <td className="py-2.5 px-3">Heating elements; standard calibration resistors</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-cyan-400">Semiconductors</td>
                <td className="py-2.5 px-3">Silicon, Germanium, GaAs</td>
                <td className="py-2.5 px-3 font-mono text-slate-200"><InlineMath math="10^{-5}" /> to <InlineMath math="10^{4}\ \Omega\cdot\text{m}" /></td>
                <td className="py-2.5 px-3">Transistors, ICs, microprocessors</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-rose-400">Insulators</td>
                <td className="py-2.5 px-3">Glass, Mica, Fused Quartz, Teflon</td>
                <td className="py-2.5 px-3 font-mono text-slate-200"><InlineMath math="10^{10}" /> to <InlineMath math="10^{16}\ \Omega\cdot\text{m}" /></td>
                <td className="py-2.5 px-3">Dielectric barriers; high-voltage insulation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — MATHEMATICAL DERIVATION: WIRE STRETCHING               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation: Wire Stretching Laws
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Volume Conservation Under Mechanical Deformation
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            When a wire of original length <InlineMath math="L_1" />, cross-sectional area <InlineMath math="A_1" />, and resistance <InlineMath math="R_1" /> is stretched plastically without loss of material, its <strong className="text-white">total volume remains strictly constant</strong>:
          </p>
          <BlockMath math="V = A_1 L_1 = A_2 L_2 \implies A_2 = A_1 \left(\frac{L_1}{L_2}\right)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Case 1: Wire stretched to n times its original length (\(L_2 = n L_1\))
          </p>
          <p>
            By volume conservation, <InlineMath math="A_2 = A_1 / n" />. The new resistance is:
          </p>
          <BlockMath math="R_2 = \rho \frac{L_2}{A_2} = \rho \frac{n L_1}{A_1 / n} = n^2 \left(\rho \frac{L_1}{A_1}\right) = n^2 R_1" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Hence, stretching a wire to double its length (<InlineMath math="n = 2" />) increases its resistance <strong className="text-white">fourfold (\(4R\))</strong>!
          </p>

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Case 2: Wire drawn through a die such that radius reduces (\(r_2 = r_1 / \eta\))
          </p>
          <p>
            Since <InlineMath math="A = \pi r^2" />, <InlineMath math="A_2 = A_1 / \eta^2" />. Volume conservation gives <InlineMath math="L_2 = \eta^2 L_1" />:
          </p>
          <BlockMath math="R_2 = \rho \frac{\eta^2 L_1}{A_1 / \eta^2} = \eta^4 R_1 \implies R \propto \frac{1}{r^4} \propto \frac{1}{d^4}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Case 3: Fractional / Percentage Changes for Small Strains (\(\Delta L / L \ll 1\))
          </p>
          <p>
            Since <InlineMath math="R = \rho \frac{L}{V/L} = \frac{\rho L^2}{V}" />, differentiating gives:
          </p>
          <BlockMath math="\frac{\Delta R}{R} \approx 2 \frac{\Delta L}{L}" />
          <p className="text-xs text-slate-400">
            If a wire is stretched elastically by <InlineMath math="0.1\%" />, its electrical resistance increases by approximately <InlineMath math="2 \times 0.1\% = 0.2\%" />!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Physics Laboratory
          </h2>
        </div>

        <WireResistanceDesignerLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — ENGINEERING MATERIAL SELECTION                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Engineering Material Selection Criteria
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-amber-400">Power Lines: Aluminium</h4>
            <p>
              Although Copper has lower resistivity, Aluminium has roughly <InlineMath math="1/3" /> the mass density of copper. For equal resistance, an aluminium cable weighs half as much as a copper cable, reducing sag and transmission tower loads.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-emerald-400">Heating Elements: Nichrome</h4>
            <p>
              Nichrome (80% Ni, 20% Cr) has high resistivity (<InlineMath math="\sim 60\times" /> copper), so a compact coil generates high Joule heat. Furthermore, it forms a protective chromium oxide passivating layer that prevents oxidation at red heat (<InlineMath math="1000^\circ\text{C}" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-cyan-400">Standard Coils: Manganin</h4>
            <p>
              Manganin (84% Cu, 12% Mn, 4% Ni) and Constantan exhibit near-zero temperature coefficients of resistivity (<InlineMath math="\alpha \approx 10^{-5}\text{ K}^{-1}" />), ensuring laboratory resistance standards remain unchanged during temperature fluctuations.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COMMON MISCONCEPTIONS & TRAPS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;A wire is stretched to double its length vs connected to an identical wire.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">Do not confuse!</strong> Adding an identical wire in series doubles length while keeping cross-sectional area constant, so <InlineMath math="R_{\text{new}} = 2R" />. But <strong className="text-white">stretching</strong> the same wire doubles length while simultaneously halving cross-sectional area, yielding <InlineMath math="R_{\text{new}} = 2^2 R = 4R" />!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;If a wire is cut in half, its resistivity becomes half.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> Resistivity <InlineMath math="\rho" /> is an intrinsic material intensive property. Cutting the wire leaves <InlineMath math="\rho" /> completely unchanged; only the extrinsic resistance <InlineMath math="R = \rho L/A" /> becomes <InlineMath math="R/2" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 06 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Resistivity <InlineMath math="\rho" /> is intrinsic (intensive); resistance <InlineMath math="R = \rho L/A" /> is geometric (extensive).</li>
          <li>For plastic stretching with constant volume: <InlineMath math="R \propto L^2 \propto 1/A^2 \propto 1/d^4" />.</li>
          <li>For small percentage elongations: <InlineMath math="\frac{\Delta R}{R} \approx 2 \frac{\Delta L}{L} \approx -4 \frac{\Delta d}{d}" />.</li>
          <li>Alloys (Nichrome, Manganin) provide high resistivity and near-zero temperature sensitivity for precision instrumentation and heating.</li>
        </ul>
      </footer>
    </article>
  );
};
