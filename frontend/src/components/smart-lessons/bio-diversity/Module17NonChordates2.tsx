import React from 'react';
import { NON_CHORDATE_PHYLA } from './bioDiversityData';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import { EchinodermWvsSvg, WATER_VASCULAR_HOTSPOTS } from './diagrams/ZoologyDiagrams';

export const Module17NonChordates2: React.FC = () => {
  const secondFive = NON_CHORDATE_PHYLA.slice(5, 10);

  const masterHeaders = [
    'Phylum',
    'Symmetry',
    'Germ Layers',
    'Coelom',
    'Segmentation',
    'Digestive / Circulatory / Excretory',
    'Diagnostic Traits & Examples',
  ];

  const masterRows = NON_CHORDATE_PHYLA.map((p) => [
    p.name,
    p.symmetry,
    p.germLayers,
    p.coelom,
    p.segmentation,
    `${p.digestive} | ${p.circulatory} | ${p.excretory}`,
    `${p.diagnostic} [${p.examples}]`,
  ]);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod17-sec-01" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Annelida, Arthropoda, Mollusca, Echinodermata &amp; Hemichordata
        </h3>
        <div className="space-y-3 text-sm text-slate-300">
          {secondFive.map((ph, i) => (
            <div key={ph.id} className="rounded-xl border border-white/10 bg-[#090E20] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-white text-sm sm:text-base">
                  {i + 6}. Phylum {ph.name}
                </span>
                <span className="text-[11px] font-mono text-emerald-300">
                  {ph.coelom} · Excretion: {ph.excretory}
                </span>
              </div>
              <p>{ph.diagnostic}</p>
              <div className="text-xs text-cyan-300">
                Examples: <em>{ph.examples}</em>
              </div>
              <div className="text-xs text-rose-300/90">
                Important Exception: {ph.exception}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab 17 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 17
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Non-Chordate Anatomy Atlas II — Echinoderm Water Vascular System
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Asterias (Starfish) Water Vascular System"
          subtitle="Tap madreporite, central ring canal, or radial tube feet — do NOT confuse with Porifera's water-canal system!"
          hotspots={WATER_VASCULAR_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <EchinodermWvsSvg selectedId={sel} onSelect={onSel} />
          )}
        />
      </section>

      <BiologicalComparisonTable
        title="Complete Master Non-Chordate Comparison Matrix (Porifera → Hemichordata)"
        headers={masterHeaders}
        rows={masterRows}
        enablePairCompare
      />

      <ConceptualTrapCard>
        <strong>High-Yield Exceptions in Modules 17:</strong> (1) <strong>Bivalve molluscs lack a radula</strong>, while <strong>cephalopods (<ScientificName genus="Octopus" />, <ScientificName genus="Sepia" />) possess closed circulation</strong>; (2) Not all arthropods respire via tracheae or excrete via Malpighian tubules (<ScientificName genus="Palaemon" /> uses gills/green glands, <ScientificName genus="Limulus" /> uses book gills); (3) The hemichordate <strong>stomochord</strong> (<ScientificName genus="Balanoglossus" />) is an outgrowth of the gut—NOT a true chordate notochord!
      </ConceptualTrapCard>
    </div>
  );
};
