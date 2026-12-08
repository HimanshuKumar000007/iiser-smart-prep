import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InlineMath,
} from './bioComponents';
import { MicrotubuleSectionSvg } from './diagrams/CellStructureDiagrams';

export const Module07CellularStructures: React.FC = () => {
  const [sectionKind, setSectionKind] = useState<'axoneme_9_2' | 'cilium_9_0' | 'centriole_triplets'>('axoneme_9_2');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Ribosomes (70S vs 80S), Cytoskeleton, Cilia/Centrioles &amp; Peroxisomes
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li><strong>Ribosomes (George Palade, 1953):</strong> Non-membranous rRNA + protein complexes catalysing peptide synthesis (often chained along mRNA as <strong>polyribosomes</strong>). Eukaryotic cytoplasm uses <strong>80S</strong> (<InlineMath math={String.raw`60\text{S} + 40\text{S}`} />), whereas prokaryotes and chloroplasts use <strong>70S</strong> (<InlineMath math={String.raw`50\text{S} + 30\text{S}`} />).</li>
          <li><strong>Cytoskeleton:</strong> Dynamic protein network supporting cell shape, motility &amp; division: <strong>Microfilaments</strong> (actin; muscle/cleavage ring), <strong>Intermediate filaments</strong> (mechanical stability), and <strong>Microtubules</strong> (tubulin hollow cylinders guiding organelles, mitotic spindle, and cilia/flagella).</li>
          <li><strong>Cilia &amp; Eukaryotic Flagella vs Centrioles:</strong> Motile cilia/flagella share a core <strong>axoneme</strong> of <strong>9 peripheral microtubule doublets + 2 central singlets</strong> (<InlineMath math={String.raw`9+2`} />) powered by ATP-hydrolysing <strong>dynein</strong> arms (primary sensory cilia often exhibit <InlineMath math={String.raw`9+0`} />; exceptions exist). Each cilium grows from a centriole-like <strong>basal body</strong> made of <strong>9 peripheral microtubule triplets</strong>! Most higher plants assemble mitotic spindles without centriole-bearing centrosomes.</li>
          <li><strong>Microbodies / Peroxisomes:</strong> Single-membrane oxidative vesicles detoxifying hydrogen peroxide (<InlineMath math={String.raw`\text{H}_2\text{O}_2`} />) via <strong>catalase</strong>; plants additionally feature photorespiratory peroxisomes and lipid-converting <em>glyoxysomes</em> in germinating oil seeds.</li>
        </ul>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 07
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Cellular Machinery and Microtubule Cross-Section Studio
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {(
              [
                ['axoneme_9_2', 'Motile Cilium (9+2 Doublets)'],
                ['cilium_9_0', 'Primary Cilium (9+0)'],
                ['centriole_triplets', 'Centriole / Basal Body (9 Triplets)'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSectionKind(k)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  sectionKind === k ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <MicrotubuleSectionSvg kind={sectionKind} />
      </section>

      <BiologicalComparisonTable
        title="Cytoskeletal Filaments & Bacterial vs Eukaryotic Flagella"
        headers={['Structure', 'Protein Subunit / Architecture', 'Primary Cellular Role']}
        rows={[
          ['Microfilaments', 'Actin (thin ~7 nm solid double helix)', 'Cytoplasmic streaming, amoeboid movement, animal cleavage furrow'],
          ['Intermediate Filaments', 'Fibrous keratin/lamin/vimentin (~10 nm)', 'Mechanical tensile strength & nuclear lamina support'],
          ['Microtubules', 'α/β-Tubulin hollow tubes (~25 nm)', 'Mitotic spindle, intracellular cargo tracks, 9+2 axoneme & 9-triplet centrioles'],
          ['Bacterial vs Eukaryotic Flagella', 'Bacterial: Flagellin rotary shaft (NO 9+2) | Eukaryotic: Membrane-sheathed 9+2 tubulin axoneme + dynein ATPase', 'Chemotactic swimming via fundamentally distinct mechanisms!'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Doublets vs Triplets Rule:</strong> A motile ciliary/flagellar <strong>axoneme</strong> contains <strong>9 peripheral DOUBLETS + 2 central singlets</strong> (<InlineMath math={String.raw`9+2`} />), whereas a <strong>centriole / basal body</strong> consists of <strong>9 evenly spaced peripheral TRIPLETS</strong> surrounding a central proteinaceous hub!
      </ConceptualTrapCard>
    </div>
  );
};
