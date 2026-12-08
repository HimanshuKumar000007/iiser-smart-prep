import React, { useState } from 'react';
import { PLANT_FAMILY_PRESETS } from './bioStructData';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  FloralDiagramSvg,
  FloralFormulaRenderer,
} from './FloralFormulaRenderer';

export const Module09PlantFamilies: React.FC = () => {
  const [familyId, setFamilyId] = useState<string>('fabaceae');
  const active = PLANT_FAMILY_PRESETS.find((f) => f.id === familyId) || PLANT_FAMILY_PRESETS[0];

  const masterHeaders = [
    'Character',
    'Fabaceae (Papilionoideae)',
    'Solanaceae (Potato Family)',
    'Liliaceae (Traditional Lily)',
    'Brassicaceae (Mustard Ref.)',
  ];

  const masterRows = [
    ['Habit & Vegetative', 'Herbs/shrubs/trees; N₂-fixing root nodules; compound/simple with pulvinus & stipules', 'Herbs/shrubs; bicollateral stem bundles; alternate exstipulate simple/pinnatisect', 'Perennial herbs with underground bulbs/corms/rhizomes; parallel-veined', 'Herbs; pungent watery sap; alternate/basal simple or lyrate leaves'],
    ['Inflorescence', 'Racemose', 'Solitary axillary or cymose (as in Solanum)', 'Solitary / cymose (often umbellate clusters)', 'Racemose (raceme / corymb)'],
    ['Symmetry & Sex', 'Zygomorphic (%), Bisexual (⚥)', 'Actinomorphic (⊕), Bisexual (⚥)', 'Actinomorphic (⊕), Bisexual (⚥)', 'Actinomorphic (⊕), Bisexual (⚥)'],
    ['Calyx / Corolla / Perianth', 'K(5) valvate/imbricate; C1+2+(2) vexillary papilionaceous', 'K(5) persistent valvate; C(5) valvate', 'Perianth P(3+3) (6 tepals in 2 whorls, valvate, petaloid)', 'K2+2; C4 free cruciform petals'],
    ['Androecium', '10 stamens, commonly diadelphous (9)+1; dithecous', '5 stamens, free, EPIPETALOUS (C—A)', '6 stamens (3+3), EPIPHYLLOUS (P—A)', '6 stamens, TETRADYNAMOUS (2+4)'],
    ['Gynoecium & Placentation', 'G1 superior, monocarpellary, unilocular; Marginal', 'G(2) superior, bicarpellary, oblique axile swollen placenta', 'G(3) superior, tricarpellary syncarpous, trilocular; Axile', 'G(2) superior, bicarpellary; Parietal (replum false septum)'],
    ['Fruit & Seed', 'Legume (pod); mostly non-endospermic', 'Berry or Capsule; endospermic', 'Capsule (rarely berry); endospermic', 'Siliqua or Silicula; non-endospermic'],
    ['Examples & Economic Roles', 'Pea, Gram, Arhar, Moong, Soyabean, Groundnut, Indigofera, Sunhemp, Sesbania', 'Potato, Tomato, Brinjal, Chilli, Belladonna (toxic alkaloid!), Ashwagandha, Petunia', 'Lilium, Tulipa, Gloriosa (*Allium, Aloe, Colchicum traditional)', 'Mustard, Radish, Turnip, Cabbage, Cauliflower'],
  ];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Syllabus Alignment &amp; Core Angiosperm Families (Fabaceae, Solanaceae, Liliaceae &amp; Brassicaceae)
        </h3>
        <p>
          Older NCERT editions cover <strong>Fabaceae</strong> (subfamily Papilionoideae), <strong>Solanaceae</strong>, and <strong>Liliaceae</strong>, while revised curricula highlight <strong>Brassicaceae</strong> (mustard) alongside Solanaceae and sometimes introduce Malvaceae/Asteraceae/Poaceae briefly. All four core diagnostic families are unified here from one verified botanical schema.
        </p>
        <p className="text-xs text-slate-300 bg-white/[0.03] border border-white/10 rounded-xl p-3">
          <strong>Concise Supporting Notes (Additional Families):</strong> <em>Malvaceae</em> (China rose/cotton — monadelphous epipetalous stamens, twisted corolla, epicalyx); <em>Asteraceae</em> (Sunflower — capitulum, syngenesious anthers, inferior ovary, basal placentation); <em>Poaceae</em> (Wheat/Maize — spikelet, reduced lodicules, versatile anthers, caryopsis grain). Note: poisonous Solanaceae species such as <em>Atropa belladonna</em> or <em>Datura</em> yield potent tropane alkaloids and are medicinal/toxic, not edible crops!
        </p>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Flowering Plant Family Comparison Atlas
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {PLANT_FAMILY_PRESETS.map((fam) => (
            <button
              key={fam.id}
              type="button"
              onClick={() => setFamilyId(fam.id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                familyId === fam.id ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {fam.presetName}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="text-amber-300 font-bold">{active.presetName}</div>
            <FloralFormulaRenderer spec={active} />
            <div><strong>Examples:</strong> <em>{active.representative}</em></div>
            <div><strong>Fruit &amp; Placentation:</strong> {active.fruitType} · {active.placentation} placentation</div>
            <p className="text-xs text-emerald-300">{active.keyNotes}</p>
          </div>
          <div>
            <FloralDiagramSvg spec={active} />
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Master Angiosperm Families Comparison"
        headers={masterHeaders}
        rows={masterRows}
        enablePairCompare
      />

      <ConceptualTrapCard>
        <strong>Traditional vs Modern Family Boundaries:</strong> Classic NCERT places garlic/onion (<em>Allium</em>) and <em>Aloe</em> in Liliaceae, whereas modern APG classification separates them into <em>Amaryllidaceae</em> and <em>Asphodelaceae</em>. Also note that the papilionaceous formula <span className="font-mono">% ⚥ K(5) C1+2+(2) A(9)+1 G1</span> applies to subfamily Papilionoideae (pea/bean), NOT to every member across all of modern Fabaceae!
      </ConceptualTrapCard>
    </div>
  );
};
