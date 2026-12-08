import React from 'react';
import { BIO_CH03_MODULES } from './bioCellData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01CellTheory } from './Module01CellTheory';
import { Module02Prokaryotes } from './Module02Prokaryotes';
import { Module03Eukaryotes } from './Module03Eukaryotes';
import { Module04CellMembrane } from './Module04CellMembrane';
import { Module05Endomembrane } from './Module05Endomembrane';
import { Module06MitochondriaPlastids } from './Module06MitochondriaPlastids';
import { Module07CellularStructures } from './Module07CellularStructures';
import { Module08Nucleus } from './Module08Nucleus';
import { Module09ChemicalComposition } from './Module09ChemicalComposition';
import { Module10Metabolites } from './Module10Metabolites';
import { Module11Biomacromolecules } from './Module11Biomacromolecules';
import { Module12Proteins } from './Module12Proteins';
import { Module13Polysaccharides } from './Module13Polysaccharides';
import { Module14NucleicAcids } from './Module14NucleicAcids';
import { Module15Enzymes } from './Module15Enzymes';
import { Module16CellCycle } from './Module16CellCycle';
import { Module17Mitosis } from './Module17Mitosis';
import { Module18Meiosis } from './Module18Meiosis';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Cells unite structural organization with physiological autonomy—Hooke coined "cell", Leeuwenhoek observed living cells, Brown named the nucleus, Schleiden & Schwann formulated cell theory, and Virchow added Omnis cellula-e cellula; high SA/V limits and electron microscopy anchor cellular scale.',
  'Prokaryotes lack membrane-bound nuclei and organelles, organizing circular DNA inside a nucleoid (plus optional plasmids), 70S ribosomes, a 3-layer envelope (glycocalyx–peptidoglycan wall–membrane), and filament–hook–basal-body flagella.',
  'Eukaryotic cells compartmentalize biochemistry across membrane-bound organelles—differentiating double-membraned mitochondria/plastids, single-membraned endomembrane organelles, and non-membranous ribosomes/centrosomes.',
  'Singer–Nicolson fluid mosaic bilayers mediate selective permeability via simple diffusion, facilitated transport, osmosis (with plasmolysis in hypertonic plant cells), ATP-driven Na⁺/K⁺ pumps, and bulk endocytosis/exocytosis.',
  'Only the endoplasmic reticulum (RER protein synthesis vs SER lipid synthesis), Golgi apparatus (cis-to-trans glycosylation & packaging), lysosomes (acid hydrolases), and tonoplast vacuoles coordinate as the endomembrane system.',
  'Mitochondria (cristae + aerobic matrix) and plastids (thylakoid grana + Calvin-cycle stroma; leucoplasts & chromoplasts) house circular DNA and 70S ribosomes, supporting their semi-autonomous endosymbiotic ancestry.',
  'Non-membranous 80S/70S ribosomes translate mRNA, cytoskeletal filaments organize shape and division, 9+2 motile cilia contrast with 9+0 primary cilia and 9-triplet centrioles, and catalase-rich peroxisomes detoxify H₂O₂.',
  'The double-membraned nuclear envelope surrounds nucleoplasm, non-membranous rRNA-synthesizing nucleoli, euchromatin/heterochromatin, and centromeric chromosomes (meta-, submeta-, acro-, telocentric) governed by the centromere counting rule.',
  'Cold trichloroacetic acid fractionation separates low-MW cytoplasmic metabolites (18–800 Da) from four insoluble classes (proteins, polysaccharides, nucleic acids, plus hydrophobic membrane lipids under 800 Da).',
  'Primary metabolites drive essential core metabolism universally, whereas secondary metabolites (alkaloids, terpenoids, pigments, toxins, antibiotics, rubber) mediate specialized plant/microbial ecological adaptations and pharmacology.',
  'Peptide, glycosidic, and 3′→5′ phosphodiester bonds construct true cellular polymers via ATP-activated synthesis, whereas discrete fatty-acid esters and amphipathic phospholipids pack fluidly around cis-double-bond kinks and cholesterol.',
  'Glycine is the sole achiral α-amino acid; zwitterionic properties, (n−1) linear peptide bonds, backbone H-bonded 2° helices/sheets, covalent –S–S– stabilized 3° folds, and 4° multi-subunit complexes dictate protein function (and survive denaturation without peptide cleavage).',
  'C-1 anomer geometry differentiates helical iodine-staining α-glucans (starch, hyper-branched glycogen) from rigid straight H-bonded β(1→4) cellulose microfibrils, NAG chitin homopolymers, and fructose-based inulin.',
  'Antiparallel B-DNA helices pair purines with pyrimidines (2 A=T and 3 G≡C H-bonds) along 3′→5′ phosphodiester backbones, requiring 5′→3′ inversion for reverse complements and dsDNA restriction for Chargaff’s parity.',
  'Enzymes (proteins plus RNA ribozymes) lower activation energy without altering ΔG or equilibrium, follow induced-fit saturation kinetics (competitive raises apparent Km; non-competitive lowers apparent Vmax), require cofactors, and span EC 1–6 plus modern EC 7 translocases.',
  'Interphase prepares division through G₁ growth, S-phase DNA synthesis (2C → 4C while chromosome number stays 2n), G₂ maturation, metabolically active G₀ quiescence, and three CDK-regulated surveillance checkpoints.',
  'Mitosis preserves ploidy across haploid or diploid cells: metaphase aligns chromosomes at the equator, anaphase splits sister chromatids into daughter chromosomes, and cytokinesis uses cleavage furrows (animals) or centrifugal cell plates (plants).',
  'Meiosis halves ploidy (2n → n) via five Prophase I substages (synapsis in zygotene, non-sister crossing over in pachytene, chiasmata in diplotene), reductional homolog segregation in Anaphase I, zero-replication Interkinesis, and equational Anaphase II.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = BIO_CH03_MODULES[currentConceptIndex] || BIO_CH03_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0: return <Module01CellTheory />;
      case 1: return <Module02Prokaryotes />;
      case 2: return <Module03Eukaryotes />;
      case 3: return <Module04CellMembrane />;
      case 4: return <Module05Endomembrane />;
      case 5: return <Module06MitochondriaPlastids />;
      case 6: return <Module07CellularStructures />;
      case 7: return <Module08Nucleus />;
      case 8: return <Module09ChemicalComposition />;
      case 9: return <Module10Metabolites />;
      case 10: return <Module11Biomacromolecules />;
      case 11: return <Module12Proteins />;
      case 12: return <Module13Polysaccharides />;
      case 13: return <Module14NucleicAcids />;
      case 14: return <Module15Enzymes />;
      case 15: return <Module16CellCycle />;
      case 16: return <Module17Mitosis />;
      case 17: return <Module18Meiosis />;
      default: return <Module01CellTheory />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={BIO_CH03_MODULES.length}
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
