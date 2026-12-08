import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';
import { ROOT_ANAT_HOTSPOTS, RootAnatomyComparisonSvg } from './diagrams/PlantAnatomyDiagrams';

export const Module12RootAnatomy: React.FC = () => {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('xylem');
  const activeLayer =
    ROOT_ANAT_HOTSPOTS.find((h) => h.id === selectedLayerId) || ROOT_ANAT_HOTSPOTS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Internal Layers of Dicot vs Monocot Roots &amp; Casparian Checkpoints
        </h3>
        <p>
          Moving radially inward across a root transverse section reveals: <strong>Epiblema</strong> (cuticle-free outermost layer extending unicellular root hairs) → parenchymatous <strong>Cortex</strong> → single-layered barrel-shaped <strong>Endodermis</strong> bearing suberised <strong>Casparian strips</strong> (blocking free apoplastic leaks and routing water symplastically through cell membranes!) → thick-walled parenchymatous <strong>Pericycle</strong> (lateral roots &amp; dicot vascular cambium origin!) → <strong>Radial Exarch Xylem &amp; Phloem</strong> separated by conjunctive tissue → <strong>Pith</strong>.
        </p>
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 12
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Synchronised Monocot–Dicot Root Cross-Section Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {ROOT_ANAT_HOTSPOTS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedLayerId(h.id)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                selectedLayerId === h.id
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <RootAnatomyComparisonSvg kind="dicot" highlightId={selectedLayerId} />
          <RootAnatomyComparisonSvg kind="monocot" highlightId={selectedLayerId} />
        </div>

        <div className="rounded-xl border border-cyan-500/25 bg-[#060916]/85 p-3.5 text-xs sm:text-sm space-y-1">
          <div className="font-bold text-cyan-300">{activeLayer.label}</div>
          <p className="text-slate-200">{activeLayer.role}</p>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Typical Dicot Root vs Typical Monocot Root Comparison"
        headers={['Characteristic', 'Typical Dicot Root', 'Typical Monocot Root']}
        rows={[
          ['Vascular Arrangement', 'Radial', 'Radial'],
          ['Xylem Maturation', 'Exarch (protoxylem outer)', 'Exarch (protoxylem outer)'],
          ['Number of Xylem Arms', '2 to 6 (diarch to hexarch, typically tetrarch)', 'Polyarch (usually more than 6 xylem bundles)'],
          ['Pith Size', 'Small or inconspicuous', 'Large, well-developed parenchymatous pith'],
          ['Conventional Secondary Growth', 'Present (cambium arises from conjunctive tissue & pericycle)', 'Generally absent'],
        ]}
      />

      <ConceptualTrapCard>
        Both dicot AND monocot roots exhibit <strong>radial vascular bundles</strong> and <strong>exarch xylem</strong>! Never confuse radial exarch roots (small pith in dicot, huge pith in monocot) with conjoint endarch stems!
      </ConceptualTrapCard>
    </div>
  );
};
