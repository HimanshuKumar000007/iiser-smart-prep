import React, { useState } from 'react';
import { FIVE_KINGDOM_DATA } from './bioDiversityData';
import { BiologicalComparisonTable, ConceptualTrapCard } from './bioComponents';

export const Module03FiveKingdoms: React.FC = () => {
  const [selectedKingdomId, setSelectedKingdomId] = useState<
    'monera' | 'protista' | 'fungi' | 'plantae' | 'animalia'
  >('fungi');

  const selected =
    FIVE_KINGDOM_DATA.find((k) => k.id === selectedKingdomId) || FIVE_KINGDOM_DATA[0];

  const comparisonHeaders = ['Characteristic', 'Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'];
  const comparisonRows = [
    ['Cell Type', ...FIVE_KINGDOM_DATA.map((k) => k.cellType)],
    ['Cell Wall', ...FIVE_KINGDOM_DATA.map((k) => k.cellWall)],
    ['Nuclear Membrane', ...FIVE_KINGDOM_DATA.map((k) => k.nuclearMembrane)],
    ['Body Organisation', ...FIVE_KINGDOM_DATA.map((k) => k.bodyOrganization)],
    ['Mode of Nutrition', ...FIVE_KINGDOM_DATA.map((k) => k.nutrition)],
    ['Representative Taxa', ...FIVE_KINGDOM_DATA.map((k) => k.examples.slice(0, 3).join(', '))],
  ];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod03-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Limits of Two Kingdoms &amp; Whittaker’s 1969 Five-Kingdom Criteria
        </h3>
        <p>
          Linnaeus’ original Two-Kingdom system (Plantae and Animalia) lumped prokaryotes with eukaryotes, unicellular <em>Chlamydomonas</em> with multicellular <em>Spirogyra</em>, and heterotrophic chitin-walled fungi together with photosynthetic cellulose-walled plants! In <strong>1969, R. H. Whittaker</strong> proposed the <strong>Five-Kingdom Classification</strong> using five integrated criteria:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Cell structure complexity</strong> (Prokaryotic vs Eukaryotic).</li>
          <li><strong>Thallus / body organisation</strong> (Unicellular vs Multicellular/loose tissue).</li>
          <li><strong>Mode of nutrition</strong> (Photosynthetic autotroph vs Chemosynthetic autotroph vs Absorptive vs Ingestive heterotroph).</li>
          <li><strong>Reproduction &amp; life cycle</strong>.</li>
          <li><strong>Phylogenetic relationships</strong>.</li>
        </ul>
        <p className="text-xs text-cyan-200/90 bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3">
          <strong>Traditional vs Modern Perspective:</strong> Whittaker’s framework remains the prescribed NCERT/IAT baseline, whereas Carl Woese’s modern <strong>Three-Domain System</strong> splits Monera into <em>Domain Archaea</em> + <em>Domain Bacteria</em> alongside <em>Domain Eukarya</em> (creating 6 kingdoms). Viruses, viroids, and lichens remain acellular/symbiotic outside Whittaker’s five kingdoms.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Master Five-Kingdom Comparison Matrix"
        headers={comparisonHeaders}
        rows={comparisonRows}
        enablePairCompare
      />

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 03
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Five-Kingdom Classification Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {FIVE_KINGDOM_DATA.map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setSelectedKingdomId(k.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition-all ${
                selectedKingdomId === k.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              Kingdom {k.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2.5 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300 font-bold">Kingdom {selected.name}</span>
            <span className="text-cyan-300">Nuclear Membrane: {selected.nuclearMembrane}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div><strong className="text-white">Cell Wall:</strong> {selected.cellWall}</div>
            <div><strong className="text-white">Organisation:</strong> {selected.bodyOrganization}</div>
            <div><strong className="text-white">Nutrition:</strong> {selected.nutrition}</div>
            <div><strong className="text-white">Reproduction:</strong> {selected.reproduction}</div>
          </div>
          <div className="text-xs text-emerald-300">
            Representative Organisms: <em>{selected.examples.join(', ')}</em>
          </div>
          <div className="text-xs text-rose-300">
            Key Exceptions: {selected.exceptions}
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        All microorganisms are NOT prokaryotic (<em>Protista</em> &amp; unicellular <em>Saccharomyces</em> yeast are eukaryotic); Fungi are NOT plants (absorptive chitin walls vs photosynthetic cellulose); Autotrophic nutrition occurs in Monera and Protista too, not solely Plantae!
      </ConceptualTrapCard>
    </div>
  );
};
