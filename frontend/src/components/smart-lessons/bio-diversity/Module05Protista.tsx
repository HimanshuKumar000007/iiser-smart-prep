import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import { PROTIST_HOTSPOTS, ProtistViewerSvg } from './diagrams/MicrobiologyDiagrams';

interface ProtistProfile {
  id: 'diatom' | 'dinoflagellate' | 'euglena' | 'paramecium' | 'amoeba';
  title: string;
  group: string;
  locomotion: string;
  nutrition: string;
  wallOrCover: string;
  habitat: string;
}

const PROTIST_SPECS: ProtistProfile[] = [
  {
    id: 'diatom',
    title: 'Diatom (Chrysophyte)',
    group: 'Chrysophytes (Diatoms & Golden Algae / Desmids)',
    locomotion: 'Passive plankton floating with water currents',
    nutrition: 'Photosynthetic (chief oceanic primary producers)',
    wallOrCover: 'Two overlapping silica-embedded shells (epitheca + hypotheca) → diatomaceous earth',
    habitat: 'Freshwater and marine plankton',
  },
  {
    id: 'dinoflagellate',
    title: 'Gonyaulax (Dinoflagellate)',
    group: 'Dinoflagellates',
    locomotion: 'Two perpendicular flagella (1 longitudinal, 1 transverse in furrow)',
    nutrition: 'Mainly photosynthetic (some heterotrophic); rapid blooms can cause toxic red tides',
    wallOrCover: 'Stiff cellulosic outer plates',
    habitat: 'Mostly marine aquatic',
  },
  {
    id: 'euglena',
    title: 'Euglena (Euglenoid)',
    group: 'Euglenoids',
    locomotion: 'Two anterior flagella (1 short, 1 long)',
    nutrition: 'Mixotrophic: photosynthetic (Chl a, b) in light; heterotrophic predator in darkness!',
    wallOrCover: 'Flexible protein-rich PELLICLE (NO cellulose cell wall!)',
    habitat: 'Fresh stagnant water',
  },
  {
    id: 'paramecium',
    title: 'Paramecium (Ciliated Protozoan)',
    group: 'Protozoans — Ciliates',
    locomotion: 'Thousands of coordinated cilia rows',
    nutrition: 'Holozoic; gullet cavity sweeps food into cell',
    wallOrCover: 'Flexible pellicle (no cell wall)',
    habitat: 'Aquatic freshwater & moist debris',
  },
  {
    id: 'amoeba',
    title: 'Amoeba (Amoeboid Protozoan)',
    group: 'Protozoans — Amoeboids (with parasitic Entamoeba)',
    locomotion: 'Cytoplasmic streaming forming pseudopodia (false feet)',
    nutrition: 'Phagocytosis / holozoic engulfment (marine forms have silica shells)',
    wallOrCover: 'Plasma membrane only (absent wall)',
    habitat: 'Freshwater, sea water, or moist soil',
  },
];

export const Module05Protista: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ProtistProfile['id']>('euglena');
  const current = PROTIST_SPECS.find((p) => p.id === selectedId) || PROTIST_SPECS[0];
  const hotspots = PROTIST_HOTSPOTS[selectedId] || [];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod05-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Five Major NCERT Groups of Unicellular Eukaryotes
        </h3>
        <p>
          All single-celled eukaryotes belong to <strong>Kingdom Protista</strong> (possessing a true membrane-bound nucleus, organelles, and 80S ribosomes), bridging plants, fungi, and animals primarily in aquatic habitats:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li>
            <strong>Chrysophytes (Diatoms &amp; Desmids):</strong> Microscopic phytoplankton floating passively; diatom walls fit like a soapbox and contain indestructible <strong>silica</strong>, leaving gritty deposits called <strong>diatomaceous earth</strong> (polishing, filtration).
          </li>
          <li>
            <strong>Dinoflagellates (<ScientificName genus="Gonyaulax" />):</strong> Mostly marine with stiff cellulose plates and two flagella (transverse + longitudinal). Rapid red-dinoflagellate blooms produce marine <strong>red tides</strong> (though not all dinoflagellates form harmful blooms).
          </li>
          <li>
            <strong>Euglenoids (<ScientificName genus="Euglena" />):</strong> Lack a cell wall; enclosed by a flexible protein <strong>pellicle</strong>. Dual lifestyle—photosynthetic in sunlight, predatory heterotroph in darkness!
          </li>
          <li>
            <strong>Slime Moulds:</strong> Saprophytic protists creeping over decaying leaves as a multinucleate wall-less mass called <strong>plasmodium</strong>, differentiating during famine into fruiting bodies bearing extremely resistant cellulosic spores.
          </li>
          <li>
            <strong>Protozoans (Heterotrophic Predators/Parasites):</strong> Traditionally divided into four locomotory/structural forms—<strong>Amoeboid</strong> (<em>Amoeba</em> pseudopodia; parasitic <ScientificName genus="Entamoeba" />), <strong>Flagellated</strong> (<ScientificName genus="Trypanosoma" /> causing sleeping sickness), <strong>Ciliated</strong> (<ScientificName genus="Paramecium" />), and spore-forming <strong>Sporozoans</strong> (<ScientificName genus="Plasmodium" /> malaria parasite). These four groups reflect ecological/locomotory organisation rather than monophyletic evolutionary clades.
          </li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title="Comparison of Major Protistan Groups"
        headers={['Feature', 'Chrysophytes', 'Dinoflagellates', 'Euglenoids', 'Slime Moulds', 'Protozoans']}
        rows={[
          ['Cell Cover / Wall', 'Silica-impregnated soapbox frustule', 'Stiff outer cellulose plates', 'Protein-rich pellicle (no wall)', 'Absent in vegetative plasmodium; walled spores', 'Pellicle / membrane (marine radiolarians silica)'],
          ['Locomotion', 'Passive currents (flagella absent in typical diatoms)', '2 perpendicular flagella', '2 flagella (1 long, 1 short)', 'Amoeboid creeping plasmodium', 'Pseudopodia, flagella, cilia, or non-motile spores'],
          ['Nutrition', 'Photosynthetic (chief ocean producers)', 'Mostly photosynthetic', 'Mixotrophic (auto + hetero)', 'Saprophytic over decaying twigs/leaves', 'Holozoic or parasitic heterotrophs'],
          ['Key Examples', 'Diatoms, Golden algae (Desmids)', 'Gonyaulax', 'Euglena', 'Physarum', 'Amoeba, Trypanosoma, Paramecium, Plasmodium'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 05
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Protist Structure &amp; Locomotion Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROTIST_SPECS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition-all ${
                selectedId === p.id
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {p.title.split(' (')[0]}
            </button>
          ))}
        </div>

        {hotspots.length > 0 ? (
          <InteractiveAnatomyDiagram
            title={`${current.title} — Structural Hotspots`}
            hotspots={hotspots}
            renderSvg={(sel, _show, onSel) => (
              <ProtistViewerSvg kind={selectedId} selectedId={sel} onSelect={onSel} />
            )}
          />
        ) : (
          <div className="rounded-xl border border-white/10 bg-[#050814] overflow-hidden">
            <ProtistViewerSvg kind={selectedId} selectedId="" onSelect={() => {}} />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-lg bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block">Movement Mechanism</span>
            <span className="text-cyan-200">{current.locomotion}</span>
          </div>
          <div className="rounded-lg bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block">Wall / Pellicle &amp; Habitat</span>
            <span className="text-amber-200">
              {current.wallOrCover} ({current.habitat})
            </span>
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        Distinguish two biological uses of the name <strong>Plasmodium</strong>: the creeping multinucleate feeding body of acellular <strong>slime moulds</strong> (lowercase <em>plasmodium</em>), vs the parasitic sporozoan genus <ScientificName genus="Plasmodium" /> that causes malaria! Also remember <ScientificName genus="Euglena" /> has NO cell wall—only a protein pellicle.
      </ConceptualTrapCard>
    </div>
  );
};
