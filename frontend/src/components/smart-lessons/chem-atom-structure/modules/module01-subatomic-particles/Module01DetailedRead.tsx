import React from 'react';
import { Clock, Zap, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { CathodeCanalRayLab } from './CathodeCanalRayLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Zap className="w-3.5 h-3.5" />
            Module 01 • Subatomic Particles
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Inside the Atom — Discovery of Electrons, Protons and Neutrons
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Dalton’s 1808 atomic theory treated atoms as structureless, indivisible spheres. Yet nineteenth-century electrical discharge, electrolysis, and nuclear collision experiments revealed that every atom is built from three fundamental particles: electrons, protons, and neutrons.
        </p>
      </div>

      {/* Section 01: Cathode Rays & Thomson's e/m Ratio */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Cathode Ray Tube &amp; Thomson’s Charge-to-Mass Ratio
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            When high voltage (<InlineMath math={String.raw`\sim 10\,\mathrm{kV}`} />) is applied across a partially evacuated glass discharge tube (<InlineMath math={String.raw`P \sim 10^{-3}\,\mathrm{mmHg}`} />), rays stream from the negative <strong className="text-white">cathode</strong> toward the perforated <strong className="text-white">anode</strong> and excite a glow on a zinc sulfide fluorescent screen behind it. Note that electrons travel from cathode to anode—opposite to the textbook direction of conventional electric current.
          </p>
          <p>
            Key observations proved cathode rays carry universal negative particles (<strong className="text-white">electrons</strong>): in field-free vacuum they cast sharp straight-line shadows; they rotate tiny paddle wheels (momentum); they deflect toward the positive plate in an electric field and perpendicularly under magnetic fields; and critically, their properties and charge-to-mass ratio never depend on the cathode metal or residual gas!
          </p>
          <p>
            Using a simplified crossed electric (<InlineMath math="E" />) and magnetic (<InlineMath math="B" />) velocity-selector geometry, zero net deflection implies <InlineMath math={String.raw`eE = evB \implies v = E/B`} />, after which a purely magnetic region bends the beam into radius <InlineMath math="r" /> (<InlineMath math="evB = m_e v^2/r" />):
          </p>
          <BlockMath math={String.raw`\boxed{v = \frac{E}{B}}, \qquad \boxed{\frac{e}{m_e} = \frac{v}{Br} \approx 1.7588 \times 10^{11}\,\mathrm{C\,kg^{-1}}}`} />
          <p className="text-xs text-slate-400">
            Note: In Thomson’s actual 1897 tube, fields overlapped within a single compact region rather than separated velocity-selector stages, though the conceptual force-balance physics is the same.
          </p>
        </div>
      </section>

      {/* Section 02: Millikan Oil-Drop, Canal Rays, Protons & Neutrons */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Millikan’s Charge Quantization, Canal Rays &amp; Chadwick’s Neutron
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In <strong className="text-white">Millikan’s oil-drop experiment</strong>, fine X-ray-ionized oil droplets fall between parallel plates. Balancing gravity, air buoyancy <InlineMath math="F_b" />, and upward electrostatic pull (<InlineMath math="|q|E = mg - F_b" />) alongside Stokes terminal-velocity fall corrections showed every measured charge is an integer multiple <InlineMath math={String.raw`\boxed{q = ne}`} /> of one elementary charge magnitude:
          </p>
          <BlockMath math={String.raw`\boxed{e = 1.602176634 \times 10^{-19}\,\mathrm{C}}, \qquad q_e = -e, \qquad \boxed{m_e = \frac{e}{e/m_e} \approx 9.1094 \times 10^{-31}\,\mathrm{kg}}.`} />
          <p>
            Earlier, Goldstein’s perforated-cathode discharge tube revealed <strong className="text-white">canal (anode) rays</strong> moving opposite to cathode rays. Crucially, canal rays are <strong className="text-white">positive gas ions</strong> whose <InlineMath math="q/m" /> varies with whichever gas fills the tube—only ionized <InlineMath math={String.raw`\mathrm{H_2}`} /> produces bare protons (<InlineMath math={String.raw`q_p = +e, m_p \approx 1.6726 \times 10^{-27}\,\mathrm{kg}`} />, later recognized by Rutherford as a fundamental nuclear constituent). Finally, in 1932 Chadwick bombarded beryllium with <InlineMath math={String.raw`\alpha`} /> particles and measured neutral penetrating radiation ejecting high-speed protons from paraffin wax, identifying the electrically neutral <strong className="text-white">neutron</strong> (<InlineMath math={String.raw`q_n = 0, m_n \approx 1.6749 \times 10^{-27}\,\mathrm{kg}`} />).
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10">
                <tr>
                  <th className="p-3">Particle</th>
                  <th className="p-3">Symbol</th>
                  <th className="p-3">Charge</th>
                  <th className="p-3">Approximate Mass (kg)</th>
                  <th className="p-3">Relative Mass (~u)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr>
                  <td className="p-3 font-sans font-semibold">Electron</td>
                  <td className="p-3"><InlineMath math="e^-" /></td>
                  <td className="p-3 text-cyan-300"><InlineMath math="-e" /></td>
                  <td className="p-3"><InlineMath math={String.raw`9.1094 \times 10^{-31}`} /></td>
                  <td className="p-3">~0.00055 u (1/1836 <InlineMath math="m_p" />)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Proton</td>
                  <td className="p-3"><InlineMath math="p" /></td>
                  <td className="p-3 text-rose-300"><InlineMath math="+e" /></td>
                  <td className="p-3"><InlineMath math={String.raw`1.6726 \times 10^{-27}`} /></td>
                  <td className="p-3">~1.007 u</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Neutron</td>
                  <td className="p-3"><InlineMath math="n" /></td>
                  <td className="p-3 text-slate-400">0</td>
                  <td className="p-3"><InlineMath math={String.raw`1.6749 \times 10^{-27}`} /></td>
                  <td className="p-3">~1.009 u</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 03: Z, A, Nuclides, Ions, Isotopes & Isobars */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Atomic Number, Mass Number, Ions &amp; Nuclide Families
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Every element’s chemical identity is anchored by its <strong className="text-white">atomic number <InlineMath math="Z" /></strong> (nuclear proton count), while its integer nucleon count defines <strong className="text-white">mass number <InlineMath math="A" /></strong>:
          </p>
          <BlockMath math={String.raw`\boxed{Z = \text{protons}}, \qquad \boxed{A = Z + N} \implies \boxed{N = A - Z}, \qquad {}^{A}_{Z}\mathrm{X}^{z}, \qquad \boxed{n_e = Z - z}.`} />
          <p>
            Thus a positive cation (<InlineMath math="z &gt; 0" />, e.g. <InlineMath math={String.raw`^{27}_{13}\mathrm{Al}^{3+}`} />) has lost electrons (<InlineMath math={String.raw`13 - 3 = 10\,e^-`} />), while an anion (<InlineMath math="z &lt; 0" />, e.g. <InlineMath math={String.raw`^{35}_{17}\mathrm{Cl}^-`} />) has gained electrons (<InlineMath math={String.raw`17 - (-1) = 18\,e^-`} />). Nuclides share family relationships by fixing one parameter: <strong className="text-white">Isotopes</strong> have equal <InlineMath math="Z" /> (<InlineMath math={String.raw`^{12}_6\mathrm{C}, ^{14}_6\mathrm{C}`} /> — linking directly to Chapter 1’s abundance-weighted atomic masses); <strong className="text-white">Isobars</strong> have equal <InlineMath math="A" /> (<InlineMath math={String.raw`^{14}_6\mathrm{C}, ^{14}_7\mathrm{N}`} />); and <strong className="text-white">Isotones</strong> have equal <InlineMath math="N" /> (<InlineMath math={String.raw`^{14}_6\mathrm{C}, ^{16}_8\mathrm{O}`} />, both with <InlineMath math="N=8" />).
          </p>
        </div>
      </section>

      <CathodeCanalRayLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating canal rays directly with bare protons — canal rays are gas-dependent positive ions; only hydrogen gas yields predominantly <InlineMath math={String.raw`\mathrm{H^+}`} />.</li>
          <li>Confusing mass number <InlineMath math="A" /> (exact integer <InlineMath math="Z+N" />) with atomic mass in <InlineMath math={String.raw`\mathrm{u}`} /> (e.g. <InlineMath math={String.raw`m({}^{35}\mathrm{Cl}) \approx 34.969\,\mathrm{u}`} />).</li>
          <li>Assuming cation formation changes proton number <InlineMath math="Z" /> — ordinary chemical ionization alters only electron count <InlineMath math="n_e = Z - z" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Cathode rays, oil-drop charge quantization, canal ions, and neutron recoil replaced Dalton's featureless sphere with three subatomic building blocks indexed by Z, A, and ionic electron count Z − z."
      />
    </div>
  );
};
