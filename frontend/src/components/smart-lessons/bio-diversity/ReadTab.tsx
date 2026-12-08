import React from 'react';
import { BIO_CH01_MODULES } from './bioDiversityData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01LivingWorld } from './Module01LivingWorld';
import { Module02Taxonomy } from './Module02Taxonomy';
import { Module03FiveKingdoms } from './Module03FiveKingdoms';
import { Module04Monera } from './Module04Monera';
import { Module05Protista } from './Module05Protista';
import { Module06Fungi } from './Module06Fungi';
import { Module07VirusesLichens } from './Module07VirusesLichens';
import { Module08PlantOverview } from './Module08PlantOverview';
import { Module09Algae } from './Module09Algae';
import { Module10Bryophytes } from './Module10Bryophytes';
import { Module11Pteridophytes } from './Module11Pteridophytes';
import { Module12Gymnosperms } from './Module12Gymnosperms';
import { Module13Angiosperms } from './Module13Angiosperms';
import { Module14PlantLifeCycles } from './Module14PlantLifeCycles';
import { Module15AnimalClassification } from './Module15AnimalClassification';
import { Module16NonChordates1 } from './Module16NonChordates1';
import { Module17NonChordates2 } from './Module17NonChordates2';
import { Module18Chordates } from './Module18Chordates';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Cellular organisation, coordinated metabolism, and environmental consciousness uniquely define living organisms, whereas external crystal accretion and sterile workers prove growth and reproduction alone are insufficient.',
  'Systematics unites identification, ICBN/ICZN binomial nomenclature (Capitalised Genus + lowercase specific epithet), and seven nested ranks descending from Kingdom to Species.',
  'R. H. Whittaker (1969) resolved two-kingdom anomalies using cell complexity, body organisation, nutrition, reproduction, and phylogeny across Monera, Protista, Fungi, Plantae, and Animalia.',
  'Monera encompasses prokaryotic Archaebacteria (extremophile membranes), Eubacteria, oxygenic Cyanobacteria (Nostoc/Anabaena N₂-fixing heterocysts), and wall-less Mycoplasma.',
  'Kingdom Protista bridges unicellular eukaryotes: siliceous diatoms, two-flagella dinoflagellates (Gonyaulax), pellicle-bound mixotrophic Euglena, slime moulds, and locomotory protozoan groups.',
  'Fungi store nutrition via absorptive chitinous hyphae: Phycomycetes (coenocytic), Ascomycetes (asci, conidia), Basidiomycetes (prominent n + n dikaryophase, basidia), and artificial Deuteromycetes.',
  'Viruses (DNA or RNA nucleoprotein capsids), capsid-less free RNA viroids (PSTVd), prions, and dual fungal–photobiont lichens operate outside Whittaker’s five cellular kingdoms.',
  'Plants segregate across Algae, Bryophytes, Pteridophytes, Gymnosperms, and Angiosperms by vascular tissues, ovule enclosure, flowers/fruits, and shifting gametophyte-to-sporophyte dominance.',
  'Algal classes partition by pigment, reserve polymer, wall composition, and flagella: Green (Chl a/b, starch), Brown (fucoxanthin, laminarin/mannitol), and Red (phycoerythrin, floridean starch, ZERO flagella).',
  'Non-vascular bryophytes remain amphibian land pioneers with a dominant haploid gametophyte hosting an attached sporophyte (Marchantia gemma cups; Funaria protonema + foot/seta/capsule).',
  'Pteridophytes introduce vascular xylem/phloem and a dominant diploid sporophyte alongside a free-living prothallus; heterospory in Selaginella and Salvinia foreshadows the seed habit without true seeds.',
  'Gymnosperms expose naked ovules without ovaries or fruits; wind-dispersed pollen eliminates free-water fertilisation, while Cycas coralloid roots and Pinus mycorrhizae nourish embryos inside haploid female gametophytes.',
  'Angiosperms enclose ovules inside carpels, pairing double fertilisation (2n syngamy + 3n triple fusion) inside 7-celled embryo sacs with seeds inside ovaries/fruits.',
  'Mitosis drives gamete formation on gametophytes whereas meiosis drives spore formation on sporophytes across Haplontic (Spirogyra), Diplontic (Fucus/seed plants), and Haplodiplontic (bryophytes/ferns) cycles.',
  'Animal diversity organises cleanly across body-organisation grade, asymmetry/radial/biradial/bilateral symmetry, diploblastic vs triploblastic germ layers, coelom vs haemocoel, metamerism, gut/vascular plans, and notochord.',
  'Non-Chordates I spans cellular Porifera (choanocyte canal system), diploblastic Cnidaria (cnidocytes) & Ctenophora (comb plates/colloblasts), acoelomate Platyhelminthes (flame cells), and pseudocoelomate Aschelminthes/Nematoda.',
  'Non-Chordates II encompasses metameric Annelida, haemocoel-bearing Arthropoda, mantle/radula Mollusca (cephalopod/bivalve exceptions), pentaradial Echinodermata (water vascular system), and stomochord-bearing Hemichordata.',
  'Chordates share a notochord, dorsal hollow nerve cord, pharyngeal slits, and post-anal tail—from larval-tail Urochordata and lifelong Branchiostoma to Cyclostomata through Mammalia (with key crocodile, ostrich & monotreme exceptions).',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = BIO_CH01_MODULES[currentConceptIndex] || BIO_CH01_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0: return <Module01LivingWorld />;
      case 1: return <Module02Taxonomy />;
      case 2: return <Module03FiveKingdoms />;
      case 3: return <Module04Monera />;
      case 4: return <Module05Protista />;
      case 5: return <Module06Fungi />;
      case 6: return <Module07VirusesLichens />;
      case 7: return <Module08PlantOverview />;
      case 8: return <Module09Algae />;
      case 9: return <Module10Bryophytes />;
      case 10: return <Module11Pteridophytes />;
      case 11: return <Module12Gymnosperms />;
      case 12: return <Module13Angiosperms />;
      case 13: return <Module14PlantLifeCycles />;
      case 14: return <Module15AnimalClassification />;
      case 15: return <Module16NonChordates1 />;
      case 16: return <Module17NonChordates2 />;
      case 17: return <Module18Chordates />;
      default: return <Module01LivingWorld />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={BIO_CH01_MODULES.length}
      />

      {/* Exact Physics Ch 2 Detailed Read Module Hero */}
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
