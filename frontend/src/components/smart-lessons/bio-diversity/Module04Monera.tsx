import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
  ScientificName,
} from './bioComponents';
import {
  BACTERIAL_CELL_HOTSPOTS,
  BacterialCellSvg,
  NOSTOC_HOTSPOTS,
  NostocFilamentSvg,
} from './diagrams/MicrobiologyDiagrams';

const BINARY_FISSION_STAGES: ProcessStage[] = [
  {
    id: 'bf1',
    stageName: 'Chromosome Replication',
    structure: 'Circular Nucleoid DNA',
    cellularProcess: 'DNA replication begins at single origin',
    ploidy: 'n',
    explanation: 'Bacterial DNA replicates semiconservatively while cell mass increases.',
  },
  {
    id: 'bf2',
    stageName: 'Cell Elongation & Segregation',
    structure: 'Mesosome / Plasma Membrane Attachment',
    cellularProcess: 'Two daughter nucleoids pull apart',
    ploidy: 'n',
    explanation: 'No mitotic spindle is formed; membrane growth separates the two chromosomes.',
  },
  {
    id: 'bf3',
    stageName: 'Septum Ingrowth & Cytokinesis',
    structure: 'Two Genetically Identical Daughter Cells',
    cellularProcess: 'Peptidoglycan septum splits cell',
    ploidy: 'n',
    explanation: 'Produces two clones; endospore formation in contrast is strictly a dormant survival shield, NOT cell multiplication!',
  },
];

export const Module04Monera: React.FC = () => {
  const [diagramTab, setDiagramTab] = useState<'cell' | 'nostoc'>('cell');
  const [selectedShape, setSelectedShape] = useState<'coccus' | 'bacillus' | 'vibrio' | 'spirillum'>('bacillus');

  const shapeNotes: Record<typeof selectedShape, string> = {
    coccus: 'Spherical (cocci; e.g., Streptococcus) — shape only, NOT a single taxonomic clade.',
    bacillus: 'Rod-shaped (bacilli; e.g., Lactobacillus, Bacillus) — some form resistant endospores.',
    vibrio: 'Comma-shaped (vibrios; e.g., Vibrio cholerae) with polar flagellum.',
    spirillum: 'Spiral / helical (spirilla; e.g., Spirillum) propelled by flagella.',
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod04-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Archaebacteria, Eubacteria &amp; Photosynthetic Cyanobacteria
        </h3>
        <p>
          Bacteria are the sole members of Kingdom Monera. Structurally simple (prokaryotic nucleoid + <strong>70S ribosomes</strong>, lacking nuclear envelope), they display the most extensive <strong>metabolic diversity</strong> on Earth:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li>
            <strong>Archaebacteria (Domain Archaea in modern taxonomy):</strong> Thrive in harsh niches due to branched-chain membrane lipids &amp; unique non-peptidoglycan walls — <strong>Halophiles</strong> (extreme salt), <strong>Thermoacidophiles</strong> (hot sulphur springs), and anaerobic <strong>Methanogens</strong> (marshlands &amp; ruminant guts producing biogas <span className="font-mono text-cyan-300">CH₄</span>; note not every archaeon is an extremophile).
          </li>
          <li>
            <strong>Eubacteria (True Bacteria):</strong> Rigid peptidoglycan cell wall. Include <strong>chemosynthetic autotrophs</strong> oxidising <span className="font-mono">NO₂⁻, NH₃, Fe²⁺</span> for ATP synthesis, vast <strong>heterotrophic decomposers</strong> (curd making, antibiotics, legume <ScientificName genus="Rhizobium" />), and pathogens.
          </li>
          <li>
            <strong>Cyanobacteria (Blue-Green Algae — Prokaryotes!):</strong> Contain <strong>chlorophyll <em>a</em></strong> performing <strong>oxygenic photosynthesis</strong>. Colonial/filamentous forms like <ScientificName genus="Nostoc" /> and <ScientificName genus="Anabaena" /> wrap trichomes in a gelatinous sheath and differentiate specialised thick-walled <strong>heterocysts</strong> to fix atmospheric nitrogen (note: not all cyanobacteria possess heterocysts!).
          </li>
          <li>
            <strong>Mycoplasma:</strong> Smallest known living self-replicating cells that <strong>completely lack a cell wall</strong>, exhibit pleomorphic shapes, resist penicillin, and survive without oxygen in host tissues.
          </li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title="Archaebacteria vs Eubacteria vs Cyanobacteria"
        headers={['Feature', 'Archaebacteria', 'Heterotrophic/Chemosynthetic Eubacteria', 'Cyanobacteria (e.g. Nostoc)']}
        rows={[
          ['Cell Wall Chemistry', 'Pseudopeptidoglycan / proteins (no muramic acid)', 'Peptidoglycan (muramic acid)', 'Peptidoglycan + gelatinous mucilage sheath'],
          ['Membrane Lipids', 'Branched phytanyl ether-linked chains', 'Straight-chain fatty-acid esters', 'Fatty-acid esters + thylakoid lamellae'],
          ['Photosynthesis / Energy', 'Non-chlorophyll (halorhodopsin / chemotrophic)', 'Chemolithotrophic oxidation or heterotrophic', 'Oxygenic photosynthesis via Chlorophyll a'],
          ['DNA Transfer & Survival', 'Binary fission', 'Binary fission; endospores in select bacilli; conjugation/transformation/transduction', 'Hormogonia fragmentation, akinetes, N₂-fixing heterocysts (some spp.)'],
        ]}
      />

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 04
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Prokaryotic Cell &amp; Bacterial Diversity Studio
            </h4>
          </div>

          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setDiagramTab('cell')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                diagramTab === 'cell'
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Prokaryotic Cell
            </button>
            <button
              type="button"
              onClick={() => setDiagramTab('nostoc')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                diagramTab === 'nostoc'
                  ? 'bg-emerald-500 text-black font-bold border-emerald-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Nostoc Heterocyst
            </button>
          </div>
        </div>

        {diagramTab === 'cell' ? (
          <InteractiveAnatomyDiagram
            title="Prokaryotic Cell Anatomy (Capsule, Plasmid & Flagellum are Species-Dependent)"
            hotspots={BACTERIAL_CELL_HOTSPOTS}
            renderSvg={(selectedId, _show, onSelect) => (
              <BacterialCellSvg selectedId={selectedId} onSelect={onSelect} />
            )}
          />
        ) : (
          <InteractiveAnatomyDiagram
            title="Nostoc Cyanobacterial Trichome & Heterocyst"
            hotspots={NOSTOC_HOTSPOTS}
            renderSvg={(selectedId, _show, onSelect) => (
              <NostocFilamentSvg selectedId={selectedId} onSelect={onSelect} />
            )}
          />
        )}

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-3.5 space-y-2">
          <div className="text-xs font-mono text-amber-300">Morphological Shape Selector (Shape ≠ Phylogeny):</div>
          <div className="flex flex-wrap gap-2">
            {(['coccus', 'bacillus', 'vibrio', 'spirillum'] as const).map((sh) => (
              <button
                key={sh}
                type="button"
                onClick={() => setSelectedShape(sh)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono capitalize cursor-pointer border ${
                  selectedShape === sh
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {sh}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300">{shapeNotes[selectedShape]}</p>
        </div>
      </section>

      <BiologicalProcessStepper title="Bacterial Binary Fission Sequence" stages={BINARY_FISSION_STAGES} />

      <ConceptualTrapCard>
        Cyanobacteria are <strong>prokaryotic bacteria</strong>—NOT eukaryotic algae! Remember also that prokaryotes DO contain ribosomes (70S), bacterial endospores act as heat/drought survival structures (1 cell → 1 endospore → 1 cell, zero population increase), and <ScientificName genus="Mycoplasma" /> lacks any cell wall.
      </ConceptualTrapCard>
    </div>
  );
};
