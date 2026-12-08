import React from 'react';
import { BIO_CH02_MODULES } from './bioStructData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01Root } from './Module01Root';
import { Module02Stem } from './Module02Stem';
import { Module03Leaf } from './Module03Leaf';
import { Module04Inflorescence } from './Module04Inflorescence';
import { Module05Flower } from './Module05Flower';
import { Module06Fruit } from './Module06Fruit';
import { Module07Seed } from './Module07Seed';
import { Module08FloralDescription } from './Module08FloralDescription';
import { Module09PlantFamilies } from './Module09PlantFamilies';
import { Module10PlantTissues } from './Module10PlantTissues';
import { Module11TissueSystems } from './Module11TissueSystems';
import { Module12RootAnatomy } from './Module12RootAnatomy';
import { Module13StemAnatomy } from './Module13StemAnatomy';
import { Module14LeafAnatomy } from './Module14LeafAnatomy';
import { Module15AnimalOrganisation } from './Module15AnimalOrganisation';
import { Module16FrogMorphology } from './Module16FrogMorphology';
import { Module17FrogAnatomy } from './Module17FrogAnatomy';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Taproot, fibrous, and adventitious systems partition root morphology; root hairs emerge in the maturation zone while modified roots store food (sweet potato), prop stems (banyan/maize), or respire via pneumatophores.',
  'Stems develop nodes, internodes, and axillary buds—generating rhizomes (ginger), tubers (potato), corms (Colocasia), bulbs (onion fleshy leaf scales), subaerial runners/offsets, and aerial thorns or phylloclades.',
  'Axillary buds sit exclusively at whole-petiole axils (not leaflets); reticulate/parallel venation, alternate/opposite/whorled phyllotaxy, and pea leaf tendrils vs cactus spines highlight organ origins.',
  'Indefinite racemose peduncles bloom acropetally/centripetally from base upward, whereas terminal-flower cymose axes mature basipetally/centrifugally from apex downward.',
  'Hypogynous, perigynous, and epigynous flowers shift ovary insertion, while valvate/twisted/imbricate/vexillary aestivations and marginal/axile/parietal/free-central/basal placentations map floral architecture.',
  'True fruits ripen from ovary pericarp layers (fleshy mango mesocarp vs fibrous coconut mesocarp with edible endosperm), distinct from accessory thalamus fruits (apple/strawberry) and seedless parthenocarpy.',
  'Bean seeds house two cotyledons without persistent endosperm, whereas maize caryopsis grains fuse pericarp to seed coat around starchy endosperm, protein aleurone, scutellum, coleoptile, and coleorhiza.',
  'Standard 15-step botanical descriptions pair floral formulas (connation parentheses, inter-whorl adhesion arcs, superior/inferior G bars) with top-down mother-axis floral diagrams.',
  'Unified floral data contrasts Fabaceae (zygomorphic papilionaceous, A(9)+1, marginal G1), Solanaceae (epipetalous A5, oblique axile G(2)), Liliaceae (trimerous epiphyllous P(3+3) A3+3), and Brassicaceae (tetradynamous A2+4, parietal replum).',
  'Meristems divide to differentiate simple permanent tissues (living parenchyma, unevenly corner-thickened collenchyma, dead lignified sclerenchyma) and mixed complex tissues (living xylem parenchyma; living enucleate sieve tubes).',
  'Epidermis (kidney dicot vs grass dumbbell stomata), ground tissue, and radial exarch vs conjoint open/closed endarch bundles establish consistent architectural rules across organs.',
  'Both dicot and monocot roots display radial bundles and exarch xylem bounded by Casparian endodermis, differing sharply in xylem-arm count (2–6 vs polyarch) and pith size (tiny vs large).',
  'Dicot stems organise open endarch bundles in a ring beneath collenchymatous hypodermis (allowing cambial secondary growth), whereas maize monocot stems scatter closed bundles inside undifferentiated ground tissue.',
  'Dorsiventral dicot leaves divide mesophyll into palisade + spongy layers (adaxial xylem / abaxial phloem), whereas isobilateral grass leaves retain uniform mesophyll and water-conserving bulliform cells.',
  'Cells unite into epithelial, connective, muscular, and neural tissues that cooperate inside organs and eight organ systems to maintain whole-organism homeostasis.',
  'Rana tigrina (Hoplobatrachus tigerinus) exhibits poikilothermic burrow hibernation/aestivation, moist vascular skin, 4-digit forelimbs + 5-digit webbed hindlimbs, and male vocal sacs + nuptial pads.',
  'Frogs combine cutaneo-buccopharyngeal-pulmonary respiration, a 3-chambered heart (incomplete double circulation + portal veins + nucleated RBCs), ureotelic cloacal excretion, and separate female ovaries feeding oviducal funnels.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = BIO_CH02_MODULES[currentConceptIndex] || BIO_CH02_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0: return <Module01Root />;
      case 1: return <Module02Stem />;
      case 2: return <Module03Leaf />;
      case 3: return <Module04Inflorescence />;
      case 4: return <Module05Flower />;
      case 5: return <Module06Fruit />;
      case 6: return <Module07Seed />;
      case 7: return <Module08FloralDescription />;
      case 8: return <Module09PlantFamilies />;
      case 9: return <Module10PlantTissues />;
      case 10: return <Module11TissueSystems />;
      case 11: return <Module12RootAnatomy />;
      case 12: return <Module13StemAnatomy />;
      case 13: return <Module14LeafAnatomy />;
      case 14: return <Module15AnimalOrganisation />;
      case 15: return <Module16FrogMorphology />;
      case 16: return <Module17FrogAnatomy />;
      default: return <Module01Root />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={BIO_CH02_MODULES.length}
      />

      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-3 py-0.5 rounded-full font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module {String(mod.moduleNumber).padStart(2, '0')} • {mod.partTitle}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
              {mod.readTime}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
              Verified IAT Syllabus
            </span>
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight leading-tight">
            {mod.title}
          </h2>
          <p className="text-[13.5px] sm:text-[15px] text-[#A6B4D0] leading-relaxed max-w-3xl">
            {mod.subtitle}
          </p>
        </div>
      </div>

      {renderModule()}

      <ModuleFooter
        currentIndex={currentConceptIndex}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onSelectConcept}
        synthesis={MODULE_SYNTHESES[currentConceptIndex]}
      />
    </div>
  );
};
