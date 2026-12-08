import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
} from './bioComponents';
import {
  ENERGY_ORGANELLE_HOTSPOTS,
  EnergyOrganelleSvg,
} from './diagrams/CellStructureDiagrams';

export const Module06MitochondriaPlastids: React.FC = () => {
  const [organelle, setOrganelle] = useState<'mitochondria' | 'chloroplast'>('mitochondria');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Semi-Autonomous Organelles, Plastid Types &amp; Endosymbiotic Origin
        </h3>
        <p>
          Both <strong>mitochondria</strong> and <strong>plastids</strong> possess double-membrane envelopes, circular dsDNA, prokaryotic-type ribosomes, and binary fission division—making them <strong>semi-autonomous</strong>. Crucially, they are NOT completely self-sufficient: their reduced organellar genomes encode only a fraction of their proteins, importing most subunits from nuclear genes translated in the cytosol!
        </p>
        <p className="text-sm text-slate-300">
          <strong>Plastid Classification:</strong> (1) <strong>Chloroplasts</strong> (chlorophylls + carotenoids for photosynthesis); (2) <strong>Chromoplasts</strong> (fat-soluble carotenoid pigments giving yellow/orange/red hues to petals and ripening fruits); (3) Colourless <strong>Leucoplasts</strong> storing nutrients—<strong>amyloplasts</strong> (starch, e.g., potato), <strong>elaioplasts</strong> (fats/oils), and <strong>aleuroplasts / proteinoplasts</strong> (proteins).
        </p>
        <p className="text-xs text-cyan-200/90 bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3">
          <strong>Endosymbiont Enrichment:</strong> Double membranes, circular DNA lacking typical eukaryotic nucleosomes, organellar division, and sensitivity to prokaryotic translation inhibitors support endosymbiotic bacterial ancestry—noting also that mitochondrial ribosomes vary across organisms rather than being universally identical to bacterial 70S.
        </p>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 06
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Mitochondria and Chloroplast Structure Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button type="button" onClick={() => setOrganelle('mitochondria')} className={`px-3 py-1 rounded-lg cursor-pointer border ${organelle === 'mitochondria' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              Mitochondrion Cutaway
            </button>
            <button type="button" onClick={() => setOrganelle('chloroplast')} className={`px-3 py-1 rounded-lg cursor-pointer border ${organelle === 'chloroplast' ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              Chloroplast Cutaway
            </button>
          </div>
        </div>

        <InteractiveAnatomyDiagram
          title={`${organelle === 'mitochondria' ? 'Mitochondrion' : 'Chloroplast'} Double-Membrane Architecture`}
          hotspots={ENERGY_ORGANELLE_HOTSPOTS[organelle]}
          renderSvg={(sel, _show, onSel) => (
            <EnergyOrganelleSvg kind={organelle} selectedId={sel} onSelect={onSel} />
          )}
        />
      </section>

      <BiologicalComparisonTable
        title="Mitochondria vs Chloroplasts & Plastid Subtypes"
        headers={['Property', 'Mitochondria', 'Chloroplasts (Chl a/b + Carotenoids)']}
        rows={[
          ['Occurrence', 'Virtually all aerobic eukaryotes (plants + animals + fungi)', 'Photosynthetic plant & algal cells ONLY (not animals/fungi)'],
          ['Inner Membrane Structures', 'Infolds into CRISTAE (electron transport + ATP synthase)', 'Smooth inner envelope; internal membrane forms THYLAKOIDS & GRANA'],
          ['Internal Compartments', 'Matrix vs Intermembrane space', 'Stroma vs Thylakoid lumen (distinct compartments!)'],
          ['Primary Energy Conversion', 'Oxidative breakdown of respiratory substrates → ATP', 'Light-energy capture (thylakoid) + CO₂ carbohydrate synthesis (stroma)'],
        ]}
      />

      <ConceptualTrapCard>
        Never place chlorophyll inside mitochondrial membranes or confuse the <strong>thylakoid lumen</strong> (where H⁺ accumulates) with the surrounding aqueous <strong>stroma</strong> (where Calvin-cycle enzymes reside)! Also note mitochondria are semi-autonomous, NOT completely self-reliant.
      </ConceptualTrapCard>
    </div>
  );
};
