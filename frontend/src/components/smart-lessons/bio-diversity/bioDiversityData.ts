export interface BioCh01ModuleMeta {
  id: string;
  moduleNumber: number;
  part: 'Part A' | 'Part B' | 'Part C' | 'Part D';
  partTitle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  labTitle: string;
  readTime: string;
}

export const BIO_CH01_MODULES: BioCh01ModuleMeta[] = [
  {
    id: 'living_world',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Understanding Life — Characteristics and Diversity of Living Organisms',
    shortTitle: 'Living World',
    subtitle: 'Defining vs non-defining attributes of life, internal biological growth vs accretion, sterile organism exceptions, and why nomenclature is essential.',
    labTitle: 'Living Organism Characteristics Explorer',
    readTime: '11 min',
  },
  {
    id: 'taxonomy',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Taxonomy and Systematics — Organizing Biological Diversity',
    shortTitle: 'Taxonomy',
    subtitle: 'Identification, ICBN/ICZN binomial nomenclature formatting, seven-rank taxonomic hierarchy, taxon vs category, and biological species limits.',
    labTitle: 'Interactive Taxonomic Hierarchy Studio',
    readTime: '12 min',
  },
  {
    id: 'five_kingdoms',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: "Whittaker's Five Kingdoms — Foundations of Biological Classification",
    shortTitle: 'Five Kingdoms',
    subtitle: "From two-kingdom conflicts to R. H. Whittaker's 1969 five-kingdom framework, nutrition modes, and the modern three-domain perspective.",
    labTitle: 'Five-Kingdom Classification Explorer',
    readTime: '12 min',
  },
  {
    id: 'monera',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Monera — Prokaryotic Diversity and Microbial Adaptations',
    shortTitle: 'Monera',
    subtitle: 'Prokaryotic cell architecture, shapes, extremophilic archaebacteria, chemosynthetic & heterotrophic eubacteria, Nostoc/Anabaena heterocysts, and wall-less Mycoplasma.',
    labTitle: 'Prokaryotic Cell and Bacterial Diversity Studio',
    readTime: '14 min',
  },
  {
    id: 'protista',
    moduleNumber: 5,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Protista — Diversity of Unicellular Eukaryotes',
    shortTitle: 'Protista',
    subtitle: 'Siliceous diatoms, transverse/longitudinal flagellated dinoflagellates, pellicle-bound Euglena, slime moulds, and protozoan locomotion classes.',
    labTitle: 'Protist Structure and Locomotion Explorer',
    readTime: '13 min',
  },
  {
    id: 'fungi',
    moduleNumber: 6,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Fungi — Structure, Nutrition, Reproduction and Classification',
    shortTitle: 'Fungi',
    subtitle: 'Chitinous cell walls, coenocytic vs septate hyphae, plasmogamy → dikaryon (n + n) → karyogamy, and Phycomycetes to Deuteromycetes.',
    labTitle: 'Fungal Structure and Reproductive Cycle Studio',
    readTime: '14 min',
  },
  {
    id: 'viruses_lichens',
    moduleNumber: 7,
    part: 'Part A',
    partTitle: 'Living World & Biological Classification',
    title: 'Special Biological Entities — Viruses, Viroids and Symbiotic Associations',
    shortTitle: 'Viruses & Lichens',
    subtitle: 'Acellular DNA/RNA viruses (TMV, T-even bacteriophage, enveloped viruses), capsid-free viroids (PSTVd), prions enrichment, and mycobiont–photobiont lichens.',
    labTitle: 'Virus, Viroid and Lichen Comparison Studio',
    readTime: '12 min',
  },
  {
    id: 'plant_overview',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Plant Diversity — Major Groups and Classification Criteria',
    shortTitle: 'Plant Overview',
    subtitle: 'Artificial, natural & phylogenetic systems, cytotaxonomy/chemotaxonomy, vascular differentiation, seed vs flower evolution, and dominant generations.',
    labTitle: 'Plant Kingdom Classification Explorer',
    readTime: '11 min',
  },
  {
    id: 'algae',
    moduleNumber: 9,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Algae — Photosynthetic Diversity, Classification and Reproduction',
    shortTitle: 'Algae',
    subtitle: 'Isogamy/anisogamy/oogamy and deep comparative mastery of Chlorophyceae (Chlamydomonas, Spirogyra), Phaeophyceae (Laminaria, Fucus), and Rhodophyceae (Polysiphonia).',
    labTitle: 'Algal Diversity and Pigment Comparison Studio',
    readTime: '15 min',
  },
  {
    id: 'bryophytes',
    moduleNumber: 10,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Bryophytes — Non-Vascular Land Plants',
    shortTitle: 'Bryophytes',
    subtitle: 'Amphibians of the plant kingdom: dominant haploid gametophyte, water-dependent antherozoids, Marchantia gemma cups, and Funaria protonema + foot/seta/capsule.',
    labTitle: 'Bryophyte Anatomy and Life-Cycle Studio',
    readTime: '13 min',
  },
  {
    id: 'pteridophytes',
    moduleNumber: 11,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Pteridophytes — Seedless Vascular Plants',
    shortTitle: 'Pteridophytes',
    subtitle: 'First vascular terrestrial sporophytes, sori & prothallus gametophytes, four NCERT classes (Psilopsida to Pteropsida), and Selaginella/Salvinia heterospory.',
    labTitle: 'Fern Life Cycle and Heterospory Studio',
    readTime: '13 min',
  },
  {
    id: 'gymnosperms',
    moduleNumber: 12,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Gymnosperms — Seed Plants with Exposed Ovules',
    shortTitle: 'Gymnosperms',
    subtitle: 'Naked ovules without ovaries or fruits, Cycas coralloid N₂-fixing roots vs Pinus mycorrhiza, haploid female-gametophyte endosperm, and free-water-independent pollination.',
    labTitle: 'Gymnosperm Cone and Seed Development Explorer',
    readTime: '13 min',
  },
  {
    id: 'angiosperms',
    moduleNumber: 13,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Angiosperms — Flowering Plants and Reproductive Organization',
    shortTitle: 'Angiosperms',
    subtitle: 'Floral whorls, 7-celled/8-nucleate embryo sac, syngamy + triple fusion double fertilization (3n PEN), fruit vs seed origin, and monocot vs dicot patterns.',
    labTitle: 'Flower Anatomy and Double Fertilization Studio',
    readTime: '14 min',
  },
  {
    id: 'plant_life_cycles',
    moduleNumber: 14,
    part: 'Part B',
    partTitle: 'Plant Kingdom',
    title: 'Alternation of Generations — Connecting the Entire Plant Kingdom',
    shortTitle: 'Plant Life Cycles',
    subtitle: 'Unifying haplontic (Spirogyra, Volvox), diplontic (Fucus vs seed plants), and haplodiplontic (bryophytes, pteridophytes, Ectocarpus/Polysiphonia) cycles with ploidy tracking.',
    labTitle: 'Plant Life-Cycle Comparison Studio',
    readTime: '13 min',
  },
  {
    id: 'animal_classification',
    moduleNumber: 15,
    part: 'Part C',
    partTitle: 'Animal Kingdom',
    title: 'Animal Body Plans — Fundamental Principles of Zoological Classification',
    shortTitle: 'Animal Classification',
    subtitle: 'Cellular to organ-system organisation, asymmetry/radial/biradial/bilateral symmetry, diploblastic vs triploblastic layers, coelom vs haemocoel, metamerism, and notochord.',
    labTitle: 'Animal Body Plan Classification Studio',
    readTime: '14 min',
  },
  {
    id: 'non_chordates_1',
    moduleNumber: 16,
    part: 'Part C',
    partTitle: 'Animal Kingdom',
    title: 'Non-Chordate Diversity I — Sponges, Cnidarians, Ctenophores, Flatworms and Roundworms',
    shortTitle: 'Non-Chordates I',
    subtitle: 'Porifera choanocytes & water-canal system, Cnidaria cnidocytes & metagenesis, Ctenophora comb plates & colloblasts, Platyhelminthes flame cells, and Aschelminthes/Nematoda pseudocoelom.',
    labTitle: 'Non-Chordate Anatomy Atlas I',
    readTime: '15 min',
  },
  {
    id: 'non_chordates_2',
    moduleNumber: 17,
    part: 'Part C',
    partTitle: 'Animal Kingdom',
    title: 'Non-Chordate Diversity II — Segmented Worms, Arthropods, Molluscs, Echinoderms and Hemichordates',
    shortTitle: 'Non-Chordates II',
    subtitle: 'Annelida metameres & nephridia, Arthropoda jointed chitinous appendages & haemocoel, Mollusca mantle/radula exceptions, Echinodermata water vascular system, and Hemichordata stomochord.',
    labTitle: 'Non-Chordate Anatomy Atlas II',
    readTime: '16 min',
  },
  {
    id: 'chordates',
    moduleNumber: 18,
    part: 'Part D',
    partTitle: 'Chordata & Vertebrate Diversity',
    title: 'Chordate Diversity — From Protochordates to Vertebrates',
    shortTitle: 'Chordates',
    subtitle: 'Four chordate hallmarks, Urochordata (Ascidia) vs Cephalochordata (Branchiostoma), and Cyclostomata to Mammalia including crocodiles (4-chambered heart) and monotreme exceptions.',
    labTitle: 'Chordate and Vertebrate Classification Atlas',
    readTime: '18 min',
  },
];

export type TraitStatus =
  | 'Present'
  | 'Absent'
  | 'Variable'
  | 'Not applicable'
  | 'Stage-dependent'
  | 'Group-dependent';

export interface OrganismProfileRecord {
  id: string;
  genus: string;
  species?: string;
  commonName: string;
  group: string;
  habitat: string;
  nutrition: string;
  definingNote: string;
  exceptionNote?: string;
}

export interface TaxonRankNode {
  rank: 'Kingdom' | 'Phylum / Division' | 'Class' | 'Order' | 'Family' | 'Genus' | 'Species';
  human: string;
  mango: string;
  lion: string;
  tiger: string;
  sharedTraitHint: string;
}

export const TAXONOMY_COMPARE_ROWS: TaxonRankNode[] = [
  {
    rank: 'Kingdom',
    human: 'Animalia',
    mango: 'Plantae',
    lion: 'Animalia',
    tiger: 'Animalia',
    sharedTraitHint: 'Broadest rank compared: highest diversity, fewest universally shared traits.',
  },
  {
    rank: 'Phylum / Division',
    human: 'Chordata',
    mango: 'Angiospermae',
    lion: 'Chordata',
    tiger: 'Chordata',
    sharedTraitHint: 'Animals use Phylum; Plants use Division. Notochord & dorsal hollow nerve cord unite Chordata.',
  },
  {
    rank: 'Class',
    human: 'Mammalia',
    mango: 'Dicotyledonae',
    lion: 'Mammalia',
    tiger: 'Mammalia',
    sharedTraitHint: 'Mammary glands, hair & 4-chambered heart group Humans, Lions, and Tigers together.',
  },
  {
    rank: 'Order',
    human: 'Primata',
    mango: 'Sapindales',
    lion: 'Carnivora',
    tiger: 'Carnivora',
    sharedTraitHint: 'Carnivora shares specialised carnassial teeth; Primata diverges with grasping hands & large brain.',
  },
  {
    rank: 'Family',
    human: 'Hominidae',
    mango: 'Anacardiaceae',
    lion: 'Felidae',
    tiger: 'Felidae',
    sharedTraitHint: 'Cat family (Felidae) includes Panthera + Felis (domestic cat).',
  },
  {
    rank: 'Genus',
    human: 'Homo',
    mango: 'Mangifera',
    lion: 'Panthera',
    tiger: 'Panthera',
    sharedTraitHint: 'Panthera unites lion, tiger & leopard (closely related big cats).',
  },
  {
    rank: 'Species',
    human: 'Homo sapiens',
    mango: 'Mangifera indica',
    lion: 'Panthera leo',
    tiger: 'Panthera tigris',
    sharedTraitHint: 'Always Binomial (Genus + specific epithet); sapiens alone is NOT the species name.',
  },
];

export interface KingdomSpec {
  id: 'monera' | 'protista' | 'fungi' | 'plantae' | 'animalia';
  name: string;
  cellType: string;
  cellWall: string;
  nuclearMembrane: TraitStatus;
  bodyOrganization: string;
  nutrition: string;
  reproduction: string;
  examples: string[];
  exceptions: string;
}

export const FIVE_KINGDOM_DATA: KingdomSpec[] = [
  {
    id: 'monera',
    name: 'Monera',
    cellType: 'Prokaryotic (70S ribosomes)',
    cellWall: 'Non-cellulosic peptidoglycan (polysaccharide + amino acids); Variable',
    nuclearMembrane: 'Absent',
    bodyOrganization: 'Unicellular (solitary, colonial, or filamentous)',
    nutrition: 'Autotrophic (photosynthetic / chemosynthetic) & Heterotrophic (saprophytic / parasitic)',
    reproduction: 'Asexual binary fission; DNA transfer via conjugation/transformation/transduction',
    examples: ['Nostoc', 'Anabaena', 'Methanobacterium', 'Escherichia coli', 'Mycoplasma'],
    exceptions: 'Mycoplasma completely lacks a cell wall; Archaebacteria differ in cell wall & membrane lipid chemistry (Domain Archaea).',
  },
  {
    id: 'protista',
    name: 'Protista',
    cellType: 'Eukaryotic (80S cytoplasm, membrane organelles)',
    cellWall: 'Variable (silica in diatoms, cellulose plates in dinoflagellates, absent in Euglena & protozoans)',
    nuclearMembrane: 'Present',
    bodyOrganization: 'Primarily unicellular eukaryotes',
    nutrition: 'Photosynthetic, heterotrophic, or mixotrophic (Euglena)',
    reproduction: 'Asexual fission/spores and sexual gamete fusion or zygote formation',
    examples: ['Diatoms', 'Gonyaulax', 'Euglena', 'Physarum (slime mould)', 'Paramecium', 'Plasmodium'],
    exceptions: 'Euglena switches from photosynthesis in light to predation in darkness using a protein pellicle rather than a cellulose wall.',
  },
  {
    id: 'fungi',
    name: 'Fungi',
    cellType: 'Eukaryotic',
    cellWall: 'Mainly chitin and glucans (non-cellulosic)',
    nuclearMembrane: 'Present',
    bodyOrganization: 'Usually multicellular hyphae / loose mycelium (Yeast is unicellular)',
    nutrition: 'Heterotrophic absorptive (saprophytic, parasitic, mycorrhizal/lichen symbionts)',
    reproduction: 'Fragmentation, budding/conidia; sexual plasmogamy → dikaryon (n+n) → karyogamy → meiosis',
    examples: ['Rhizopus', 'Saccharomyces (Yeast)', 'Penicillium', 'Neurospora', 'Agaricus', 'Trichoderma'],
    exceptions: 'Oomycete traditional inclusions like Albugo have cellulosic walls; Deuteromycetes is an artificial group lacking known sexual stages.',
  },
  {
    id: 'plantae',
    name: 'Plantae',
    cellType: 'Eukaryotic (chloroplasts)',
    cellWall: 'Present (chiefly cellulose)',
    nuclearMembrane: 'Present',
    bodyOrganization: 'Thalloid to vascular tissue & organ differentiation (multicellular)',
    nutrition: 'Primarily photosynthetic autotrophic (rare partial heterotrophs like Cuscuta & insectivorous plants)',
    reproduction: 'Alternation of generations between haploid gametophyte and diploid sporophyte',
    examples: ['Spirogyra', 'Fucus', 'Marchantia', 'Selaginella', 'Pinus', 'Mangifera'],
    exceptions: 'Cuscuta (dodder) is a total stem parasite; insectivorous bladderwort & Venus flytrap supplement nitrogen heterotrophically.',
  },
  {
    id: 'animalia',
    name: 'Animalia',
    cellType: 'Eukaryotic (no plastids)',
    cellWall: 'Absent',
    nuclearMembrane: 'Present',
    bodyOrganization: 'Multicellular: cellular (Porifera), tissue, organ & organ-system',
    nutrition: 'Heterotrophic holozoic (generally ingestive; tapeworms absorb nutrients directly)',
    reproduction: 'Predominantly sexual (gametic meiosis); budding/fragmentation/regeneration in lower groups',
    examples: ['Sycon', 'Hydra', 'Taenia', 'Ascaris', 'Nereis', 'Palaemon', 'Pila', 'Asterias', 'Branchiostoma'],
    exceptions: 'Adult sponges are asymmetrical cellular aggregates without true tissues; Taenia lacks an alimentary canal completely.',
  },
];

export interface ComparisonTableSchema {
  title: string;
  headers: string[];
  rows: string[][];
}

export const FUNGAL_CLASSES_TABLE: ComparisonTableSchema = {
  title: 'Traditional Fungal Classes Comparison (NCERT Framework)',
  headers: ['Feature', 'Phycomycetes', 'Ascomycetes (Sac Fungi)', 'Basidiomycetes (Club Fungi)', 'Deuteromycetes (Imperfect)'],
  rows: [
    ['Mycelium', 'Aseptate and coenocytic', 'Branched and septate', 'Branched and septate (dikaryotic stage prominent)', 'Branched and septate'],
    ['Asexual Spores', 'Zoospores (motile) or aplanospores (non-motile) inside sporangium', 'Exogenous conidia on conidiophores', 'Generally absent; vegetative fragmentation common', 'Conidia only'],
    ['Sexual Spores & Sac', 'Zygospore (fusion of gametes; internal karyogamy)', 'Ascospores (endogenous inside sac-like ascus inside ascocarp)', 'Basidiospores (4 exogenous spores on club-shaped basidium)', 'No sexual phase known (artificial taxon; moved once sexual stage found)'],
    ['Dikaryon (n + n)', 'Short / absent in classic forms', 'Short dikaryotic ascogenous phase', 'Long-lived dominant secondary mycelium', 'Not observed'],
    ['Representative Examples', 'Mucor, Rhizopus, Albugo*', 'Saccharomyces (yeast), Penicillium, Aspergillus, Neurospora, Morels & Truffles', 'Agaricus (mushroom), Ustilago (smut), Puccinia (rust)', 'Alternaria, Colletotrichum, Trichoderma'],
  ],
};

export const ALGAL_CLASSES_TABLE: ComparisonTableSchema = {
  title: 'Master Comparison: Chlorophyceae vs Phaeophyceae vs Rhodophyceae',
  headers: ['Property', 'Chlorophyceae (Green Algae)', 'Phaeophyceae (Brown Algae)', 'Rhodophyceae (Red Algae)'],
  rows: [
    ['Major Pigments', 'Chlorophyll a, b', 'Chlorophyll a, c + Fucoxanthin', 'Chlorophyll a, d + r-Phycoerythrin'],
    ['Stored Food', 'Starch (with protein-starch pyrenoids)', 'Mannitol and Laminarin', 'Floridean starch (amylopectin/glycogen-like)'],
    ['Cell Wall', 'Inner cellulose + outer pectose', 'Cellulose + gelatinous algin coating', 'Cellulose, pectin & polysulphate esters (agar, carrageenan)'],
    ['Flagellar Number & Position', '2–8, equal, apical', '2, unequal (heterokont), lateral', 'ABSENT across ALL stages (non-motile!)'],
    ['Habitat', 'Freshwater, brackish water, salt water', 'Predominantly marine (kelps up to 100 m)', 'Mostly marine (deep warm waters where blue-green light penetrates)'],
    ['Sexual Reproduction', 'Isogamous, anisogamous, or oogamous', 'Isogamous, anisogamous, or oogamous (pyriform gametes)', 'Oogamous with complex post-fertilisation developments'],
    ['Examples', 'Chlamydomonas, Volvox, Ulothrix, Spirogyra, Chara', 'Ectocarpus, Dictyota, Laminaria, Sargassum, Fucus', 'Polysiphonia, Porphyra, Gracilaria, Gelidium'],
  ],
};

export interface AnimalPhylumRecord {
  id: string;
  name: string;
  organization: string;
  symmetry: string;
  germLayers: string;
  coelom: string;
  segmentation: string;
  digestive: string;
  circulatory: string;
  excretory: string;
  diagnostic: string;
  examples: string;
  exception: string;
}

export const NON_CHORDATE_PHYLA: AnimalPhylumRecord[] = [
  {
    id: 'porifera',
    name: 'Porifera (Sponges)',
    organization: 'Cellular',
    symmetry: 'Mostly asymmetrical (few radial e.g. Sycon)',
    germLayers: 'Absent (no true germ layers)',
    coelom: 'Absent (spongocoel water cavity)',
    segmentation: 'Absent',
    digestive: 'Intracellular only (no gut)',
    circulatory: 'Absent (water canal flow)',
    excretory: 'Diffusion across water canal',
    diagnostic: 'Water-canal system: ostia → spongocoel → osculum lined by collar cells (choanocytes); spicules/spongin.',
    examples: 'Sycon, Spongilla (freshwater), Euspongia',
    exception: 'Water vascular system is Echinodermata, NOT Porifera (water canal system)!',
  },
  {
    id: 'cnidaria',
    name: 'Cnidaria (Coelenterata)',
    organization: 'Tissue',
    symmetry: 'Radial',
    germLayers: 'Diploblastic (mesoglea between)',
    coelom: 'Absent (single gastrovascular cavity)',
    segmentation: 'Absent',
    digestive: 'Incomplete (single hypostome opening; extra + intracellular)',
    circulatory: 'Absent',
    excretory: 'Diffusion across body wall',
    diagnostic: 'Cnidocytes (stinging nematocysts); polyp & medusa; metagenesis in Obelia.',
    examples: 'Hydra, Obelia, Aurelia, Physalia, Adamsia, Gorgonia, Meandrina',
    exception: 'Not every cnidarian has both stages (Hydra has only polyp; Aurelia is predominantly medusa).',
  },
  {
    id: 'ctenophora',
    name: 'Ctenophora (Comb Jellies)',
    organization: 'Tissue',
    symmetry: 'Biradial (often grouped radial in NCERT)',
    germLayers: 'Diploblastic',
    coelom: 'Absent',
    segmentation: 'Absent',
    digestive: 'Incomplete (extracellular + intracellular)',
    circulatory: 'Absent',
    excretory: 'Diffusion',
    diagnostic: '8 external rows of ciliated comb plates; colloblasts (sticky adhesive cells); marked bioluminescence.',
    examples: 'Pleurobrachia, Ctenoplana',
    exception: 'Exclusively marine; colloblasts do NOT sting like cnidarian nematocysts!',
  },
  {
    id: 'platyhelminthes',
    name: 'Platyhelminthes (Flatworms)',
    organization: 'Organ & Organ-system',
    symmetry: 'Bilateral',
    germLayers: 'Triploblastic',
    coelom: 'Acoelomate (parenchyma-filled)',
    segmentation: 'Absent (pseudo-metamerism in tapeworms)',
    digestive: 'Incomplete or ABSENT (tapeworms)',
    circulatory: 'Absent',
    excretory: 'Flame cells (solenocytes) for osmoregulation & excretion',
    diagnostic: 'Dorsoventrally flattened body; hooks/suckers in parasites; extreme regeneration in Planaria.',
    examples: 'Planaria, Taenia (tapeworm), Fasciola (liver fluke)',
    exception: 'Taenia lacks a digestive tract completely and absorbs host nutrients across its tegument.',
  },
  {
    id: 'aschelminthes',
    name: 'Aschelminthes / Nematoda',
    organization: 'Organ-system',
    symmetry: 'Bilateral',
    germLayers: 'Triploblastic',
    coelom: 'Pseudocoelomate',
    segmentation: 'Absent',
    digestive: 'Complete (muscular pharynx + mouth + anus)',
    circulatory: 'Absent',
    excretory: 'Excretory tube + excretory pore (renette)',
    diagnostic: 'Circular cross-section, unsegmented cuticle, clear sexual dimorphism (females often longer than curved-tail males).',
    examples: 'Ascaris, Wuchereria (filarial worm), Ancylostoma (hookworm)',
    exception: 'Modern taxonomy calls this clade Phylum Nematoda rather than Aschelminthes.',
  },
  {
    id: 'annelida',
    name: 'Annelida',
    organization: 'Organ-system',
    symmetry: 'Bilateral',
    germLayers: 'Triploblastic',
    coelom: 'True coelomate (schizocoel)',
    segmentation: 'Metameric segmentation (internal & external)',
    digestive: 'Complete',
    circulatory: 'Typically closed circulation',
    excretory: 'Nephridia',
    diagnostic: 'True metameres; paired lateral parapodia in aquatic Nereis vs chitinous setae in earthworms.',
    examples: 'Nereis (dioecious), Pheretima (earthworm), Hirudinaria (leech)',
    exception: 'Nereis is dioecious with parapodia for swimming, whereas Pheretima & Hirudinaria are monoecious.',
  },
  {
    id: 'arthropoda',
    name: 'Arthropoda',
    organization: 'Organ-system',
    symmetry: 'Bilateral',
    germLayers: 'Triploblastic',
    coelom: 'Reduced coelom; main body cavity is blood-filled Haemocoel',
    segmentation: 'Segmented & tagmatized (Head, Thorax, Abdomen)',
    digestive: 'Complete',
    circulatory: 'Open circulatory system',
    excretory: 'Malpighian tubules (insects), green glands (crustaceans), coxal glands (arachnids)',
    diagnostic: 'Largest phylum (>2/3 of named species); jointed appendages; chitinous exoskeleton.',
    examples: 'Apis, Bombyx, Locusta, Anopheles, Culex, Aedes, Limulus (living fossil), Palaemon, Scorpion',
    exception: 'Respiration varies widely: gills (Palaemon), book gills (Limulus), book lungs (Scorpion), tracheae (insects).',
  },
  {
    id: 'mollusca',
    name: 'Mollusca',
    organization: 'Organ-system',
    symmetry: 'Bilateral (torsion can twist adult visceral mass)',
    germLayers: 'Triploblastic',
    coelom: 'True coelom (reduced around heart/gonads; haemocoel main sinus)',
    segmentation: 'Unsegmented body',
    digestive: 'Complete (file-like rasping Radula in most)',
    circulatory: 'Generally open (haemocyanin)',
    excretory: 'Feather-like ctenidia (gills) assist excretion alongside metanephridia',
    diagnostic: 'Calcareous shell (in many), head, muscular foot, visceral hump covered by spongy mantle.',
    examples: 'Pila, Pinctada, Sepia, Loligo, Octopus, Aplysia, Dentalium, Chaetopleura',
    exception: 'Bivalves lack a radula; Cephalopods (Octopus, Loligo, Sepia) have CLOSED circulation; shells may be internal (Sepia) or absent (Octopus).',
  },
  {
    id: 'echinodermata',
    name: 'Echinodermata',
    organization: 'Organ-system',
    symmetry: 'Adult radial (pentaradial); Larva bilateral',
    germLayers: 'Triploblastic',
    coelom: 'True coelomate (enterocoel)',
    segmentation: 'Absent',
    digestive: 'Complete (ventral mouth, dorsal anus)',
    circulatory: 'Reduced open/haemal system',
    excretory: 'ABSENT (diffusion via tube feet & dermal branchiae)',
    diagnostic: 'Exclusively marine; calcareous ossicles endoskeleton; Water Vascular System with tube feet.',
    examples: 'Asterias, Echinus, Antedon, Cucumaria, Ophiura',
    exception: 'Adults look radial yet larvae prove bilateral affinity with deuterostomes!',
  },
  {
    id: 'hemichordata',
    name: 'Hemichordata',
    organization: 'Organ-system',
    symmetry: 'Bilateral',
    germLayers: 'Triploblastic',
    coelom: 'True coelomate (tripartite)',
    segmentation: 'Absent (tripartite regions)',
    digestive: 'Complete',
    circulatory: 'Open circulatory system',
    excretory: 'Proboscis gland',
    diagnostic: 'Marine worm-like body split into Proboscis, Collar & Trunk; pharyngeal gill slits; buccal diverticulum called Stomochord.',
    examples: 'Balanoglossus, Saccoglossus',
    exception: 'Stomochord is NOT homologous to a true notochord — hence placed as an independent non-chordate phylum!',
  },
];

export interface VertebrateClassRecord {
  id: string;
  name: string;
  heart: string;
  thermoregulation: string;
  skeletonOrSkin: string;
  respiration: string;
  reproduction: string;
  examples: string;
  trapNote: string;
}

export const VERTEBRATE_CLASSES: VertebrateClassRecord[] = [
  {
    id: 'cyclostomata',
    name: 'Cyclostomata',
    heart: 'Two-chambered',
    thermoregulation: 'Ectothermic',
    skeletonOrSkin: 'Jawless sucking circular mouth; cartilaginous cranium & vertebral column; no scales or paired fins',
    respiration: '6–15 pairs of gill slits',
    reproduction: 'Marine; migrate to freshwater to spawn and die; ammocoete larvae metamorphose back to sea',
    examples: 'Petromyzon (Lamprey), Myxine (Hagfish)',
    trapNote: 'Lampreys are ectoparasites on fishes, whereas hagfishes are mainly marine scavengers.',
  },
  {
    id: 'chondrichthyes',
    name: 'Chondrichthyes',
    heart: 'Two-chambered (venous heart)',
    thermoregulation: 'Poikilothermous (Ectothermic)',
    skeletonOrSkin: 'Cartilaginous endoskeleton; placoid scales (tooth-like); ventral mouth; NO operculum',
    respiration: 'Gill slits without operculum (5–7 pairs)',
    reproduction: 'Internal fertilisation (male pelvic claspers); many viviparous, some oviparous/ovoviviparous',
    examples: 'Scoliodon (Dogfish), Pristis (Sawfish), Carcharodon (Great white), Trygon (Stingray)',
    trapNote: 'Absence of air/swim bladder forces them to swim constantly to avoid sinking!',
  },
  {
    id: 'osteichthyes',
    name: 'Osteichthyes',
    heart: 'Two-chambered',
    thermoregulation: 'Poikilothermous (Ectothermic)',
    skeletonOrSkin: 'Bony endoskeleton; cycloid or ctenoid scales; terminal mouth; operculum covers gills',
    respiration: '4 pairs of gills covered by operculum',
    reproduction: 'Mostly oviparous with external fertilisation (variable across rare live-bearers)',
    examples: 'Exocoetus, Hippocampus (marine); Labeo, Catla, Clarias (freshwater); Betta (aquarium)',
    trapNote: 'Many species contain a swim bladder regulating buoyancy without nonstop swimming.',
  },
  {
    id: 'amphibia',
    name: 'Amphibia',
    heart: 'Three-chambered (2 auricles + 1 ventricle)',
    thermoregulation: 'Poikilothermous (Ectothermic)',
    skeletonOrSkin: 'Moist, glandular skin without scales; tympanum represents ear; cloaca common exit',
    respiration: 'Gills (larva/some), lungs & moist cutaneous skin',
    reproduction: 'Mostly external fertilisation in water; oviparous; indirect development (tadpole)',
    examples: 'Bufo, Rana, Hyla, Salamandra, Ichthyophis (limbless amphibia)',
    trapNote: 'Ichthyophis looks worm-like yet is a limbless amphibian — NOT a snake or earthworm!',
  },
  {
    id: 'reptilia',
    name: 'Reptilia',
    heart: 'Usually 3-chambered; CROCODILIANS have 4 chambers!',
    thermoregulation: 'Poikilothermous (Ectothermic)',
    skeletonOrSkin: 'Dry cornified keratinised skin with epidermal scales or scutes; tympanum ear',
    respiration: 'Lungs (pulmonary throughout life)',
    reproduction: 'Internal fertilisation; oviparous; amniotic shelled eggs; direct development',
    examples: 'Chelone, Testudo, Chameleon, Calotes, Crocodilus, Alligator, Naja, Bangarus, Vipera',
    trapNote: 'High-frequency IAT check: Crocodilus & Alligator possess a complete 4-chambered heart!',
  },
  {
    id: 'aves',
    name: 'Aves (Birds)',
    heart: 'Four-chambered',
    thermoregulation: 'Homoiothermous (Endothermic)',
    skeletonOrSkin: 'Feathers, beak (no teeth), forelimbs as wings, hollow pneumatic bones, oil gland at tail base',
    respiration: 'Lungs supplemented by vascular air sacs',
    reproduction: 'Internal fertilisation; oviparous; calcareous shelled eggs; direct development',
    examples: 'Corvus, Columba, Psittacula, Struthio (Ostrich — flightless!), Pavo, Aptenodytes (Penguin)',
    trapNote: 'Flightless ratites (Struthio) & swimming penguins (Aptenodytes) still retain feathers, beak & 4-chambered endothermic physiology.',
  },
  {
    id: 'mammalia',
    name: 'Mammalia',
    heart: 'Four-chambered',
    thermoregulation: 'Homoiothermous (Endothermic)',
    skeletonOrSkin: 'Mammary glands, hair/pelage, external pinnae (in most), muscular diaphragm, heterodont/thecodont teeth',
    respiration: 'Pulmonary lungs with diaphragm mechanics',
    reproduction: 'Internal fertilisation; predominantly viviparous (except egg-laying Monotreme Ornithorhynchus!)',
    examples: 'Ornithorhynchus (Platypus), Macropus, Pteropus, Camelus, Macaca, Rattus, Canis, Felis, Balaenoptera, Delphinus',
    trapNote: 'Ornithorhynchus is oviparous; Pteropus flies; Balaenoptera & Delphinus are aquatic mammals — NOT fishes!',
  },
];
