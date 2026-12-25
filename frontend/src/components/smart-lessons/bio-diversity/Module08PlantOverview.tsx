import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './bioComponents';

interface PlantGroupCard {
  id: string;
  name: string;
  vascular: boolean;
  seeds: boolean;
  flowers: boolean;
  dominant: 'Gametophyte (n)' | 'Sporophyte (2n)' | 'Variable (Mostly Haplontic)';
  waterForFert: boolean;
  note: string;
}

const PLANT_GROUPS: PlantGroupCard[] = [
  {
    id: 'algae',
    name: 'Algae',
    vascular: false,
    seeds: false,
    flowers: false,
    dominant: 'Variable (Mostly Haplontic)',
    waterForFert: true,
    note: 'Aquatic chlorophyll-bearing simple thalloids (Cryptogams).',
  },
  {
    id: 'bryophytes',
    name: 'Bryophytes',
    vascular: false,
    seeds: false,
    flowers: false,
    dominant: 'Gametophyte (n)',
    waterForFert: true,
    note: 'True vascular tissues xylem & phloem absent; amphibians of plant kingdom (Cryptogams).',
  },
  {
    id: 'pteridophytes',
    name: 'Pteridophytes',
    vascular: true,
    seeds: false,
    flowers: false,
    dominant: 'Sporophyte (2n)',
    waterForFert: true,
    note: 'First terrestrial vascular plants (Vascular Cryptogams), yet still lack true seeds & require water for flagellated antherozoids.',
  },
  {
    id: 'gymnosperms',
    name: 'Gymnosperms',
    vascular: true,
    seeds: true,
    flowers: false,
    dominant: 'Sporophyte (2n)',
    waterForFert: false,
    note: 'Naked ovules & seeds without fruits (Phanerogams without ovary); pollination does not require free water.',
  },
  {
    id: 'angiosperms',
    name: 'Angiosperms',
    vascular: true,
    seeds: true,
    flowers: true,
    dominant: 'Sporophyte (2n)',
    waterForFert: false,
    note: 'Flowering plants with enclosed ovules forming seeds inside fruits, plus double fertilisation.',
  },
];

export const Module08PlantOverview: React.FC = () => {
  const [filterVascular, setFilterVascular] = useState<'all' | 'yes' | 'no'>('all');
  const [filterSeeds, setFilterSeeds] = useState<'all' | 'yes' | 'no'>('all');

  const matches = (g: PlantGroupCard) => {
    if (filterVascular === 'yes' && !g.vascular) return false;
    if (filterVascular === 'no' && g.vascular) return false;
    if (filterSeeds === 'yes' && !g.seeds) return false;
    if (filterSeeds === 'no' && g.seeds) return false;
    return true;
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod08-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Classical vs Phylogenetic Plant Taxonomy Approaches
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li><strong>Artificial Systems (Linnaeus):</strong> Used superficial gross morphological traits (habit, colour, number of stamens), often separating closely related species and giving equal weight to vegetative vs sexual features.</li>
          <li><strong>Natural Systems (Bentham &amp; Hooker):</strong> Considered natural affinities across ultrastructure, anatomy, embryology, and phytochemistry alongside external morphology.</li>
          <li><strong>Phylogenetic Systems (Modern):</strong> Classify organisms based on shared evolutionary ancestry; resolved further via <strong>Numerical Taxonomy</strong> (computer-coded equal-weight traits), <strong>Cytotaxonomy</strong> (chromosome number, structure &amp; behaviour), and <strong>Chemotaxonomy</strong> (chemical constituents).</li>
        </ul>
        <p className="text-sm text-slate-300">
          Historically, non-seed plants (Algae, Bryophytes, Pteridophytes) were termed <strong>Cryptogams</strong> (“hidden reproduction”), while seed plants (Gymnosperms, Angiosperms) are <strong>Phanerogams</strong>.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Master Plant Kingdom Comparison (Comparative Textbook Framework)"
        headers={['Characteristic', 'Algae', 'Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms']}
        rows={[
          ['Vascular Tissue', 'Absent', 'Absent (non-vascular)', 'Present (xylem & phloem)', 'Present', 'Present'],
          ['True Roots/Stem/Leaves', 'Absent (thallus)', 'Root-like rhizoids, stem/leaf-like axis', 'Present', 'Present', 'Present'],
          ['Seeds & Ovules', 'Absent', 'Absent', 'Absent (rare heterospory only)', 'Present (naked ovules)', 'Present (enclosed in ovary)'],
          ['Flowers & Fruits', 'Absent', 'Absent', 'Absent', 'Absent (cones instead)', 'Present'],
          ['Dominant Phase', 'Variable (often haploid)', 'Gametophyte (n)', 'Sporophyte (2n)', 'Sporophyte (2n)', 'Sporophyte (2n)'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
            Interactive Laboratory • 08
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Kingdom Characteristic Filter Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-3 text-xs font-mono">
          <label className="text-slate-300">
            Vascular Tissue:{' '}
            <select
              value={filterVascular}
              onChange={(e) => setFilterVascular(e.target.value as 'all' | 'yes' | 'no')}
              className="bg-[#060916] border border-white/15 rounded-lg px-2 py-1 text-cyan-200"
            >
              <option value="all">All</option>
              <option value="yes">Present (Tracheophytes)</option>
              <option value="no">Absent (Non-vascular)</option>
            </select>
          </label>
          <label className="text-slate-300">
            Seeds:{' '}
            <select
              value={filterSeeds}
              onChange={(e) => setFilterSeeds(e.target.value as 'all' | 'yes' | 'no')}
              className="bg-[#060916] border border-white/15 rounded-lg px-2 py-1 text-amber-200"
            >
              <option value="all">All</option>
              <option value="yes">Seed Plants (Spermatophytes)</option>
              <option value="no">Seedless (Cryptogams)</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {PLANT_GROUPS.map((g) => {
            const ok = matches(g);
            return (
              <div
                key={g.id}
                className={`rounded-xl border p-3 transition-all ${
                  ok
                    ? 'border-emerald-400/50 bg-emerald-500/10 text-white'
                    : 'border-white/5 bg-white/[0.02] text-slate-500 opacity-45'
                }`}
              >
                <div className="font-bold text-sm">{g.name}</div>
                <div className="font-mono text-[11px] text-amber-300 mt-0.5">
                  Dominant: {g.dominant}
                </div>
                <p className="mt-1 leading-snug">{g.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      <ConceptualTrapCard>
        Do NOT view living algae, mosses, ferns, conifers, and angiosperms as a simplistic “linear ladder” where one living species evolved directly from another living species—each extant lineage has followed its own parallel evolutionary trajectory since splitting from shared ancestors.
      </ConceptualTrapCard>
    </div>
  );
};
