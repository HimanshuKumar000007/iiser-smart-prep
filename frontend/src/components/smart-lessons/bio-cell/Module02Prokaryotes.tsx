import React, { useState } from 'react';
import {
  BlockMath,
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InlineMath,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import {
  BACTERIAL_CELL_HOTSPOTS,
  BacterialCellSvg,
} from '../bio-diversity/diagrams/MicrobiologyDiagrams';

export const Module02Prokaryotes: React.FC = () => {
  const [gramType, setGramType] = useState<'gram_pos' | 'gram_neg'>('gram_pos');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Cell Envelope, Genetic Material, 70S Ribosomes &amp; Surface Structures
        </h3>
        <p>
          Prokaryotes (bacteria, cyanobacteria, <ScientificName genus="Mycoplasma" />) carry circular chromosomal DNA in an unbound <strong>nucleoid</strong> (plus optional small <strong>plasmids</strong> conferring traits like antibiotic resistance) and synthesise proteins on <strong>70S ribosomes</strong> (<InlineMath math={String.raw`50\text{S} + 30\text{S}`} />; note Svedberg coefficients measure sedimentation rate and are NOT additive!).
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Three-Layered Envelope:</strong> Optional outer <strong>glycocalyx</strong> (loose <em>slime layer</em> vs tough <em>capsule</em>) → rigid peptidoglycan <strong>cell wall</strong> → selectively permeable <strong>plasma membrane</strong>.</li>
          <li><strong>Motile Flagella &amp; Pili/Fimbriae:</strong> Bacterial flagella consist of <em>filament, hook, and basal body</em> rotating cleanly like a motor (NOT eukaryotic <InlineMath math={String.raw`9+2`} /> tubulin!). Pili mediate conjugation DNA transfer; fimbriae anchor onto host/rock surfaces.</li>
          <li><strong>Mesosomes &amp; Modern Cell Biology Note:</strong> Classical textbooks depicted folded plasma-membrane <em>mesosomes</em>; modern electron cryo-microscopy proves these structures are <strong>chemical-fixation artifacts</strong> rather than true living bacterial organelles, whereas cyanobacterial <em>chromatophores</em> ARE genuine pigment-bearing membranes!</li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title="Gram-Positive vs Gram-Negative Bacterial Envelopes"
        headers={['Feature', 'Gram-Positive Bacteria', 'Gram-Negative Bacteria']}
        rows={[
          ['Peptidoglycan Thickness', 'Thick multi-layered peptidoglycan mesh', 'Thin single/few peptidoglycan layer'],
          ['Outer Lipopolysaccharide Membrane', 'Absent', 'PRESENT outside peptidoglycan + periplasmic space'],
          ['Gram Stain Retention', 'Retains crystal violet–iodine dye (Purple)', 'Decolourises & takes safranin counterstain (Pink/Red)'],
        ]}
      />

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Prokaryotic Cell Anatomy &amp; Envelope Studio
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Prokaryotic Cell Structures (Capsule, Plasmid & Flagellum are Species-Dependent)"
          hotspots={BACTERIAL_CELL_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <BacterialCellSvg selectedId={sel} onSelect={onSel} />
          )}
        />

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3.5 space-y-2 text-xs">
          <div className="flex flex-wrap gap-2 font-mono">
            <button
              type="button"
              onClick={() => setGramType('gram_pos')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                gramType === 'gram_pos' ? 'bg-purple-500 text-white font-bold border-purple-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Inspect Gram-Positive Envelope
            </button>
            <button
              type="button"
              onClick={() => setGramType('gram_neg')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                gramType === 'gram_neg' ? 'bg-rose-500 text-white font-bold border-rose-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Inspect Gram-Negative Envelope
            </button>
          </div>
          <p className="text-slate-300">
            {gramType === 'gram_pos'
              ? 'Thick cross-linked peptidoglycan (teichoic acids) retains crystal violet–iodine complexes during alcohol wash; no outer LPS bilayer.'
              : 'Thin peptidoglycan sandwiched in periplasm beneath an outer lipopolysaccharide (LPS) membrane + porins; alcohol dissolves outer lipid and leaks primary dye.'}
          </p>
        </div>
        <BlockMath math={String.raw`70\text{S Ribosome} = 50\text{S} + 30\text{S} \quad (\text{Svedberg } S \text{ values are NOT additive!})`} />
      </section>

      <ConceptualTrapCard>
        <strong>Four Common Prokaryote Traps:</strong> (1) Prokaryotes DO have DNA &amp; 70S ribosomes; (2) Bacterial flagella lack the eukaryotic 9+2 microtubule axoneme; (3) Plasmids &amp; capsules are optional, not universal; (4) Mesosomes are chemical-fixation microscopy artifacts, not native respiratory/division organelles!
      </ConceptualTrapCard>
    </div>
  );
};
