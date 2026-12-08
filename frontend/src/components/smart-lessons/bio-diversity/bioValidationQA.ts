export interface ScientificValidationEntry {
  entity: string;
  expectedGroupOrTrait: string;
  moduleRef: number;
}

/**
 * Developer-facing scientific accuracy baseline (Section 36).
 * Validated automatically via scratch QA script during build verification.
 */
export const BIO_CH01_VALIDATION_DATASET: ScientificValidationEntry[] = [
  { entity: 'Nostoc', expectedGroupOrTrait: 'Cyanobacterium (Monera, heterocyst N2 fixation)', moduleRef: 4 },
  { entity: 'Mycoplasma', expectedGroupOrTrait: 'Cell wall absent (pleomorphic Monera)', moduleRef: 4 },
  { entity: 'Diatoms', expectedGroupOrTrait: 'Siliceous cell wall (Chrysophytes, diatomaceous earth)', moduleRef: 5 },
  { entity: 'Euglena', expectedGroupOrTrait: 'Protein-rich pellicle (lacks cellulose cell wall)', moduleRef: 5 },
  { entity: 'Paramecium', expectedGroupOrTrait: 'Cilia & coordinated oral groove (Ciliated protozoan)', moduleRef: 5 },
  { entity: 'Rhizopus', expectedGroupOrTrait: 'Representative coenocytic fungus (Phycomycetes)', moduleRef: 6 },
  { entity: 'Penicillium', expectedGroupOrTrait: 'Ascomycete (septate hyphae, exogenous conidia, asci)', moduleRef: 6 },
  { entity: 'Agaricus', expectedGroupOrTrait: 'Basidiomycete (basidiocarp & exogenous basidiospores)', moduleRef: 6 },
  { entity: 'Viroid', expectedGroupOrTrait: 'Infectious free RNA molecule without protein capsid', moduleRef: 7 },
  { entity: 'Spirogyra', expectedGroupOrTrait: 'Green alga (Chlorophyceae; haplontic zygotic meiosis)', moduleRef: 9 },
  { entity: 'Fucus', expectedGroupOrTrait: 'Brown alga (Phaeophyceae; fucoxanthin, diplontic cycle)', moduleRef: 9 },
  { entity: 'Polysiphonia', expectedGroupOrTrait: 'Red alga (Rhodophyceae; phycoerythrin, no flagella, haplodiplontic)', moduleRef: 9 },
  { entity: 'Marchantia', expectedGroupOrTrait: 'Liverwort (thalloid bryophyte with gemma cups)', moduleRef: 10 },
  { entity: 'Funaria', expectedGroupOrTrait: 'Moss (protonema + leafy gametophyte + foot/seta/capsule)', moduleRef: 10 },
  { entity: 'Selaginella', expectedGroupOrTrait: 'Heterosporous pteridophyte (microspores & megaspores)', moduleRef: 11 },
  { entity: 'Pinus', expectedGroupOrTrait: 'Gymnosperm (monoecious cones, mycorrhizal roots, naked ovules)', moduleRef: 12 },
  { entity: 'Sycon', expectedGroupOrTrait: 'Poriferan (cellular level, choanocytes & water-canal system)', moduleRef: 16 },
  { entity: 'Hydra', expectedGroupOrTrait: 'Cnidarian (tissue level, diploblastic, cnidocytes/nematocysts)', moduleRef: 16 },
  { entity: 'Pleurobrachia', expectedGroupOrTrait: 'Ctenophore (8 ciliary comb plates, colloblasts, bioluminescence)', moduleRef: 16 },
  { entity: 'Taenia', expectedGroupOrTrait: 'Flatworm (Platyhelminthes, acoelomate, flame cells, lacks gut)', moduleRef: 16 },
  { entity: 'Ascaris', expectedGroupOrTrait: 'Roundworm (Aschelminthes / Nematoda, pseudocoelomate)', moduleRef: 16 },
  { entity: 'Nereis', expectedGroupOrTrait: 'Annelid (metameric segmentation, closed circulation, parapodia)', moduleRef: 17 },
  { entity: 'Palaemon', expectedGroupOrTrait: 'Arthropod (jointed appendages, chitinous exoskeleton, haemocoel)', moduleRef: 17 },
  { entity: 'Pila', expectedGroupOrTrait: 'Mollusc (muscular foot, visceral hump, mantle & radula)', moduleRef: 17 },
  { entity: 'Asterias', expectedGroupOrTrait: 'Echinoderm (water vascular system, adult radial / bilateral larva)', moduleRef: 17 },
  { entity: 'Balanoglossus', expectedGroupOrTrait: 'Hemichordate (proboscis, collar, trunk & stomochord)', moduleRef: 17 },
  { entity: 'Ascidia', expectedGroupOrTrait: 'Tunicate (Urochordata; notochord restricted to larval tail)', moduleRef: 18 },
  { entity: 'Branchiostoma', expectedGroupOrTrait: 'Cephalochordate (notochord persistent head-to-tail throughout life)', moduleRef: 18 },
  { entity: 'Petromyzon', expectedGroupOrTrait: 'Cyclostome (jawless vertebrate, circular mouth, cartilaginous skeleton)', moduleRef: 18 },
  { entity: 'Scoliodon', expectedGroupOrTrait: 'Chondrichthyan (cartilaginous, placoid scales, no swim bladder)', moduleRef: 18 },
  { entity: 'Labeo', expectedGroupOrTrait: 'Bony fish (Osteichthyes, operculum, cycloid scales, swim bladder)', moduleRef: 18 },
  { entity: 'Crocodilian', expectedGroupOrTrait: 'Four-chambered heart exception within Reptilia', moduleRef: 18 },
  { entity: 'Ornithorhynchus', expectedGroupOrTrait: 'Egg-laying mammal (oviparous monotreme with mammary glands)', moduleRef: 18 },
  { entity: 'Balaenoptera', expectedGroupOrTrait: 'Aquatic mammal (endothermic 4-chambered heart, mammary glands)', moduleRef: 18 },
];
