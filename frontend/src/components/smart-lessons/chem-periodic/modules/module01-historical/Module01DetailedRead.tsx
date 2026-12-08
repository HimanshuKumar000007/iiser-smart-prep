import React from 'react';
import { Clock, History, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { HistoricalClassificationLab } from './HistoricalClassificationLab';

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
            <History className="w-3.5 h-3.5" />
            Module 01 • Genesis of Classification
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Evolution of the Periodic Table — From Early Classification to Modern Periodic Law
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          As chemists isolated dozens of elements across the nineteenth century, memorizing disconnected facts became impossible. The periodic table emerged not as a decorative chart, but as a predictive scientific framework linking elemental properties to atomic structure.
        </p>
      </div>

      {/* Section 01: Triads, Octaves & Lothar Meyer */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Early Metals/Nonmetals, Döbereiner’s Triads, Newlands &amp; Lothar Meyer
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Early binary divisions into <strong className="text-white">metals and nonmetals</strong> left intermediate elements (metalloids) and family trends unorganized. In 1817–1829, <strong className="text-white">Johann Döbereiner</strong> grouped selected chemically similar elements into <strong className="text-white">triads</strong> (<InlineMath math={String.raw`\mathrm{Li, Na, K}`} />; <InlineMath math={String.raw`\mathrm{Ca, Sr, Ba}`} />; <InlineMath math={String.raw`\mathrm{Cl, Br, I}`} />) where the middle element’s approximate atomic mass fell close to the arithmetic mean of the outer pair (<InlineMath math={String.raw`\boxed{M_{\text{middle}} \approx (M_1 + M_3)/2}`} />, e.g. <InlineMath math="(7 + 39)/2 = 23" /> for Na). However, most elements could not be squeezed into triads.
          </p>
          <p>
            In 1865, <strong className="text-white">John Newlands</strong> noticed that ordering known elements (prior to noble-gas discovery) by increasing atomic mass caused properties to recur roughly every eighth element—analogous to musical octaves (<strong className="text-white">Law of Octaves</strong>). The pattern worked decently up through calcium (<InlineMath math="Z=20" />), then failed completely for heavier elements when forced into seven-column rows. Shortly afterward, <strong className="text-white">Lothar Meyer</strong> plotted physical properties such as atomic volume against atomic mass and observed striking periodic peaks and valleys.
          </p>
        </div>
      </section>

      {/* Section 02: Mendeleev & Moseley */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Mendeleev’s Periodic Law, Gaps and Moseley’s X-Ray Breakthrough
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In 1869, <strong className="text-white">Dmitri Mendeleev</strong> formulated the historical <strong className="text-white">Periodic Law</strong>: <em>the physical and chemical properties of elements are periodic functions of their atomic masses</em>. Crucially, Mendeleev organized groups by valency and shared oxide/hydride formulae—boldly overriding strict increasing atomic mass whenever chemical properties demanded it (notably reversing <InlineMath math={String.raw`\mathrm{Ar/K}`} />, <InlineMath math={String.raw`\mathrm{Co/Ni}`} />, and <InlineMath math={String.raw`\mathrm{Te/I}`} />) and leaving deliberate gaps for undiscovered elements (<strong className="text-white">Eka-boron → Scandium</strong>, <strong className="text-white">Eka-aluminium → Gallium</strong>, <strong className="text-white">Eka-silicon → Germanium</strong>) whose properties were soon verified experimentally!
          </p>
          <p>
            Yet Mendeleev’s mass-based table left unresolved puzzles: hydrogen’s ambiguous placement, anomalous atomic-mass reversals, placement of isotopes (<InlineMath math={String.raw`^{35}\mathrm{Cl}`} /> vs <InlineMath math={String.raw`^{37}\mathrm{Cl}`} /> having different masses yet identical chemistry), and inner transition elements. In 1913, <strong className="text-white">Henry Moseley</strong> measured characteristic X-ray frequencies across solid targets and discovered a crisp linear correlation with atomic number <InlineMath math="Z" /> rather than atomic mass:
          </p>
          <BlockMath math={String.raw`\boxed{\sqrt{\nu} \propto Z - b} \quad (\text{screening-related constant } b).`} />
          <p>
            Moseley’s work proved nuclear charge <InlineMath math="Z" />—and hence neutral-atom electronic structure—is the true foundation of periodicity, resolving <InlineMath math={String.raw`\mathrm{Ar\,(18) \to K\,(19)}`} />, <InlineMath math={String.raw`\mathrm{Co\,(27) \to Ni\,(28)}`} />, and <InlineMath math={String.raw`\mathrm{Te\,(52) \to I\,(53)}`} /> and placing all isotopes of an element into a single periodic-table cell!
          </p>
        </div>
      </section>

      <HistoricalClassificationLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Assuming Mendeleev arranged elements strictly by atomic mass without exception—he explicitly prioritized chemical similarity and valency (<InlineMath math={String.raw`\mathrm{Te \to I}`} />, <InlineMath math={String.raw`\mathrm{Co \to Ni}`} />).</li>
          <li>Treating Newlands’ Law of Octaves as valid beyond calcium or forgetting that noble gases had not yet been discovered in 1865.</li>
          <li>Placing isotopes of the same element in separate cells—since they share equal atomic number <InlineMath math="Z" />, isotopes occupy the exact same position.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Classification progressed from Döbereiner's triads and Newlands' octaves to Mendeleev's predictive table, before Moseley's X-ray law shifted the organizing axis from atomic mass to atomic number Z."
      />
    </div>
  );
};
