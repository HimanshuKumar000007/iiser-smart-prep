import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { MatterClassificationLab } from './MatterClassificationLab';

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
            <Layers className="w-3.5 h-3.5" />
            Module 01 • Matter Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Understanding Matter — From Everyday Materials to the Particle Level
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Chemistry studies the composition, structure, properties, and transformations of <strong className="text-white">matter</strong> — connecting directly to Physics (energy &amp; thermodynamics), Biology (biomolecules), and Materials Science. Every chemical phenomenon can be understood simultaneously at three levels: <strong className="text-cyan-300">Macroscopic</strong> (observable substances), <strong className="text-emerald-300">Microscopic</strong> (atoms, molecules, ions), and <strong className="text-amber-300">Symbolic</strong> (formulae &amp; equations).
        </p>
      </div>

      {/* Section 01: Matter, Particulate Nature & Three States */}
      <section id="chem-mod01-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Particulate Nature &amp; Physical States of Matter
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Matter</strong> is anything that possesses mass and occupies space (volume), built from microscopic particles (atoms, molecules, and ions) — distinguishing matter from energy forms such as light. Particles possess continuous thermal motion and interparticle attractions; heating changes their spacing and kinetic motion <strong className="text-white">without altering individual particle size</strong>.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="p-3">Property</th>
                  <th className="p-3">Solid</th>
                  <th className="p-3">Liquid</th>
                  <th className="p-3">Gas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[#CAD4E5]">
                <tr><td className="p-3 font-semibold text-white">Shape &amp; Volume</td><td className="p-3">Fixed shape · Fixed volume</td><td className="p-3">Container shape · Fixed volume</td><td className="p-3">Fills container · Variable volume</td></tr>
                <tr><td className="p-3 font-semibold text-white">Arrangement</td><td className="p-3">Closely packed (crystalline or amorphous)</td><td className="p-3">Closely spaced, mobile</td><td className="p-3">Widely separated</td></tr>
                <tr><td className="p-3 font-semibold text-white">Motion &amp; Compressibility</td><td className="p-3">Local vibrations · Very low</td><td className="p-3">Translational mobility · Low</td><td className="p-3">Extensive fast motion · High</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 02: Classification of Matter & Properties / Changes */}
      <section id="chem-mod01-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Classification Hierarchy, Mixtures &amp; Physical vs. Chemical Changes
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Matter divides cleanly into <strong className="text-white">Pure Substances</strong> (fixed chemical identity &amp; composition: either <strong className="text-cyan-300">Elements</strong> or <strong className="text-cyan-300">Compounds</strong>) and <strong className="text-white">Mixtures</strong> (variable physical combinations whose components preserve their identities and can be separated by physical methods like filtration or distillation). Mixtures divide into <strong className="text-emerald-300">Homogeneous</strong> (uniform composition at the relevant scale: clean air, salt solution) and <strong className="text-amber-300">Heterogeneous</strong> (distinguishable non-uniform phases: oil + water, sand + water). Remember: visual uniformity alone never guarantees purity!
          </p>
          <p>
            <strong className="text-white">Physical properties</strong> (density, colour, melting point, boiling point, state) can be observed without changing chemical identity, whereas <strong className="text-white">chemical properties</strong> (combustibility, oxidation, acidity) manifest only through chemical transformation. Compare melting ice (<InlineMath math={String.raw`\mathrm{H_2O(s) \rightarrow H_2O(l)}`} />, physical change preserving <InlineMath math={String.raw`\mathrm{H_2O}`} /> molecules) with burning hydrogen (<InlineMath math={String.raw`\mathrm{2H_2(g) + O_2(g) \rightarrow 2H_2O(l)}`} />, chemical change forming new bonds).
          </p>
        </div>
      </section>

      <MatterClassificationLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating a transparent homogeneous solution (like saltwater or brass) with a pure substance — composition can still vary freely.</li>
          <li>Assuming a pure compound can contain only one element (<InlineMath math={String.raw`\mathrm{H_2O}`} /> is a pure substance with two elements in fixed ratio).</li>
          <li>Thinking molecules swell larger when ice melts or boils, or thinking all physical changes are easily reversible (grinding wood into sawdust is physical yet practically irreversible!).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Understanding matter across macroscopic, microscopic, and symbolic levels separates pure substances from mixtures and physical state shifts from true reactions. Next, Module 02 zooms directly into the microscopic particles themselves: atoms, molecules, elements, and compounds."
      />
    </div>
  );
};
