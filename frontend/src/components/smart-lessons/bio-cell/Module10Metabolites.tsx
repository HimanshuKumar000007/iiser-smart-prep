import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

interface MetaboliteItem {
  name: string;
  category: 'Alkaloids' | 'Terpenoids & Essential Oils' | 'Pigments' | 'Toxins & Lectins' | 'Polymeric & Drugs';
  source: string;
  role: string;
}

const SECONDARY_METABOLITES: MetaboliteItem[] = [
  { name: 'Morphine & Codeine', category: 'Alkaloids', source: 'Opium poppy (Papaver somniferum)', role: 'Nitrogen-containing alkaloids; potent analgesic pharmacology & herbivory deterrence' },
  { name: 'Quinine', category: 'Alkaloids', source: 'Cinchona bark', role: 'Antimalarial alkaloid defending tree bark' },
  { name: 'Caffeine & Nicotine', category: 'Alkaloids', source: 'Coffea / Nicotiana', role: 'Neuroactive defence alkaloids inhibiting insect feeding' },
  { name: 'Menthol & Lemon grass oil', category: 'Terpenoids & Essential Oils', source: 'Mentha / Cymbopogon', role: 'Volatile isoprene-derived essential oils & monoterpenes/diterpenes' },
  { name: 'Carotenoids & Anthocyanins', category: 'Pigments', source: 'Plastids & plant vacuoles', role: 'Flower/fruit pollinator attraction & photoprotection' },
  { name: 'Abrin & Ricin; Concanavalin A', category: 'Toxins & Lectins', source: 'Abrus, Ricinus, Canavalia', role: 'Ribosome-inactivating toxins & carbohydrate-binding lectins' },
  { name: 'Vinblastine, Curcumin, Tannins, Rubber', category: 'Polymeric & Drugs', source: 'Catharanthus, Curcuma, Acacia, Hevea', role: 'Anticancer/antimicrobial drugs, gums, resins & polyisoprene polymers' },
  { name: 'Penicillin', category: 'Polymeric & Drugs', source: 'Penicillium fungus', role: 'Beta-lactam antibiotic inhibiting bacterial peptidoglycan cross-linking' },
];

export const Module10Metabolites: React.FC = () => {
  const [filterCat, setFilterCat] = useState<string>('All');
  const visible = filterCat === 'All'
    ? SECONDARY_METABOLITES
    : SECONDARY_METABOLITES.filter((m) => m.category === filterCat);

  const categories = ['All', 'Alkaloids', 'Terpenoids & Essential Oils', 'Pigments', 'Toxins & Lectins', 'Polymeric & Drugs'];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Primary vs Secondary Metabolites in Cellular &amp; Ecological Life
        </h3>
        <p>
          Animal, plant, fungal, and microbial tissues contain thousands of small organic compounds (biomolecules / metabolites). <strong>Primary metabolites</strong>—glucose, amino acids, fatty acids, nucleotides, ATP—have universal, directly identifiable roles in normal cellular physiology, respiration, growth, and reproduction across almost every living organism.
        </p>
        <p>
          By contrast, plants, fungi, and microbes produce thousands of specialized <strong>secondary metabolites</strong> (alkaloids, flavonoids, terpenoids, essential oils, antibiotics, coloured pigments, scents, gums, spices, tannins, rubber) whose immediate biochemical role inside the producing cell’s primary metabolism is often unknown, yet they provide vital <strong>ecological survival advantages</strong>: herbivore/pathogen deterrence, UV screening, pollinator attraction, and human pharmaceuticals.
        </p>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Primary and Secondary Metabolite Atlas
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-2.5 py-1.5 rounded-xl cursor-pointer border ${
                filterCat === cat ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {visible.map((m) => (
            <div key={m.name} className="rounded-xl border border-white/10 bg-[#060916]/85 p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <strong className="text-amber-300 text-sm">{m.name}</strong>
                <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-sky-300">{m.category}</span>
              </div>
              <div className="text-slate-400">Source: <span className="italic">{m.source}</span></div>
              <div className="text-slate-200">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <BiologicalComparisonTable
        title="Primary Metabolites vs Secondary Metabolites"
        headers={['Criterion', 'Primary Metabolites', 'Secondary Metabolites']}
        rows={[
          ['Distribution', 'Universal across all living organisms', 'Restricted to specific lineages (plants, fungi, microbes)'],
          ['Direct Cellular Role', 'Essential for basic metabolism, energy & growth', 'Not directly required for baseline cellular viability'],
          ['Ecological & Human Significance', 'Structural/energy building blocks', 'Herbivory defence, pollination, antibiotics, drugs, rubber, spices'],
          ['Representative Examples', 'Glucose, glycine, oleic acid, ATP, DNA nucleotides', 'Morphine, quinine, caffeine, menthol, carotenoids, tannins, penicillin'],
        ]}
      />

      <ConceptualTrapCard title="Ecological Function Does Not Mean Metabolic Uselessness">
        <strong>Common Trap:</strong> Secondary metabolites were once dismissed as biologically useless waste.
        <br />
        <strong>Correction:</strong> While secondary metabolites do not participate directly in central primary pathways like glycolysis, they mediate critical ecological defences, symbiosis, and pharmacological interactions.
      </ConceptualTrapCard>
    </div>
  );
};
