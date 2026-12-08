export interface BioCh02ModuleMeta {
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

export const BIO_CH02_MODULES: BioCh02ModuleMeta[] = [
  {
    id: 'root',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Root Morphology — Absorption, Anchorage and Specialized Adaptations',
    shortTitle: 'Root',
    subtitle: 'Taproot, fibrous & adventitious systems, longitudinal root-tip zones, food storage, prop/stilt/pneumatophore modifications, and sweet potato vs potato.',
    labTitle: 'Root Morphology and Modification Explorer',
    readTime: '12 min',
  },
  {
    id: 'stem',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Stem Morphology — Structural Support, Transport and Modifications',
    shortTitle: 'Stem',
    subtitle: 'Plumule axis with nodes & internodes, underground (rhizome, tuber, corm, bulb), subaerial (runner, stolon, sucker, offset), and aerial tendrils/thorns/phylloclades.',
    labTitle: 'Stem Modification and Vegetative Propagation Studio',
    readTime: '13 min',
  },
  {
    id: 'leaf',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Leaf Morphology — Photosynthetic Structures and Specialized Adaptations',
    shortTitle: 'Leaf',
    subtitle: 'Leaf base/petiole/lamina, reticulate vs parallel venation, axillary bud test for simple vs compound leaves, alternate/opposite/whorled phyllotaxy, and tendrils/spines/phyllodes.',
    labTitle: 'Leaf Morphology and Modification Atlas',
    readTime: '13 min',
  },
  {
    id: 'inflorescence',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Inflorescence — Organization of Flowers on the Floral Axis',
    shortTitle: 'Inflorescence',
    subtitle: 'Peduncle vs pedicel, continued racemose growth (acropetal/centripetal) vs flower-terminated cymose axes (basipetal/centrifugal), and major inflorescence architectures.',
    labTitle: 'Interactive Inflorescence Development Studio',
    readTime: '11 min',
  },
  {
    id: 'flower',
    moduleNumber: 5,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Flower Morphology — Reproductive Structures, Symmetry and Floral Organization',
    shortTitle: 'Flower',
    subtitle: 'Four floral whorls, symmetry (actinomorphic/zygomorphic/asymmetric), hypogynous/perigynous/epigynous ovary positions, aestivation patterns, stamen unions, and placentation cross-sections.',
    labTitle: 'Interactive Flower Anatomy and Floral Characteristics Studio',
    readTime: '16 min',
  },
  {
    id: 'fruit',
    moduleNumber: 6,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Fruit Morphology — Development, Pericarp and Fruit Classification',
    shortTitle: 'Fruit',
    subtitle: 'Ovary-to-pericarp walls (epicarp, mesocarp, endocarp), true vs accessory fruits, parthenocarpy, mango & coconut drupes, and simple/aggregate/multiple fruits.',
    labTitle: 'Fruit Development and Cross-Section Explorer',
    readTime: '11 min',
  },
  {
    id: 'seed',
    moduleNumber: 7,
    part: 'Part A',
    partTitle: 'Morphology of Flowering Plants',
    title: 'Seed Structure — Embryo, Food Reserves and Germination',
    shortTitle: 'Seed',
    subtitle: 'Dicot bean seed (testa, hilum, micropyle, two cotyledons) vs monocot maize caryopsis (fused pericarp, aleurone, scutellum, coleoptile & coleorhiza), plus albuminous vs exalbuminous.',
    labTitle: 'Monocot and Dicot Seed Anatomy Studio',
    readTime: '12 min',
  },
  {
    id: 'floral_description',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Floral Formula & Plant Families',
    title: 'Botanical Description — Reading and Constructing Floral Formulas and Diagrams',
    shortTitle: 'Floral Description',
    subtitle: 'Standard 15-step semi-technical sequence, floral symbols, whorl fusion vs inter-whorl adhesion, superior/inferior G notation, Solanum nigrum worked description, and interactive formula builder.',
    labTitle: 'Premium Floral Formula and Floral Diagram Builder',
    readTime: '15 min',
  },
  {
    id: 'plant_families',
    moduleNumber: 9,
    part: 'Part B',
    partTitle: 'Floral Formula & Plant Families',
    title: 'Flowering Plant Families — Comparative Morphology and Floral Classification',
    shortTitle: 'Plant Families',
    subtitle: 'Comprehensive comparative coverage of Fabaceae (papilionoid), Solanaceae, Liliaceae (traditional & modern notes), and Brassicaceae (mustard cruciform reference), plus supporting family notes.',
    labTitle: 'Flowering Plant Family Comparison Atlas',
    readTime: '15 min',
  },
  {
    id: 'plant_tissues',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Anatomy of Flowering Plants',
    title: 'Plant Tissues — Cellular Organization, Growth and Specialization',
    shortTitle: 'Plant Tissues',
    subtitle: 'Apical/intercalary/lateral meristems, simple permanent (parenchyma, living collenchyma, dead lignified sclerenchyma), and complex xylem & phloem (enucleate living sieve tubes).',
    labTitle: 'Plant Tissue Microscopy Explorer',
    readTime: '14 min',
  },
  {
    id: 'tissue_systems',
    moduleNumber: 11,
    part: 'Part C',
    partTitle: 'Anatomy of Flowering Plants',
    title: 'Plant Tissue Systems — Epidermal, Ground and Vascular Organization',
    shortTitle: 'Tissue Systems',
    subtitle: 'Stomatal guard cells (kidney vs grass dumbbell), root hairs & trichomes, cortex/endodermis/pith, radial vs conjoint open/closed bundles, and exarch vs endarch xylem maturation.',
    labTitle: 'Vascular Bundle and Tissue System Studio',
    readTime: '13 min',
  },
  {
    id: 'root_anatomy',
    moduleNumber: 12,
    part: 'Part C',
    partTitle: 'Anatomy of Flowering Plants',
    title: 'Root Anatomy — Comparative Internal Organization',
    shortTitle: 'Root Anatomy',
    subtitle: 'Dicot (2–6 exarch xylem arms, small pith, secondary cambium potential) vs Monocot (polyarch exarch xylem, large pith, no secondary growth) plus endodermal Casparian strips.',
    labTitle: 'Monocot–Dicot Root Cross-Section Studio',
    readTime: '13 min',
  },
  {
    id: 'stem_anatomy',
    moduleNumber: 13,
    part: 'Part C',
    partTitle: 'Anatomy of Flowering Plants',
    title: 'Stem Anatomy — Vascular Organization and Structural Differences',
    shortTitle: 'Stem Anatomy',
    subtitle: 'Dicot (collenchymatous hypodermis, ring of conjoint open endarch bundles, pith) vs Monocot maize (sclerenchymatous hypodermis, scattered closed endarch bundles, protoxylem lacuna).',
    labTitle: 'Monocot–Dicot Stem Anatomy Studio',
    readTime: '13 min',
  },
  {
    id: 'leaf_anatomy',
    moduleNumber: 14,
    part: 'Part C',
    partTitle: 'Anatomy of Flowering Plants',
    title: 'Leaf Anatomy — Dorsiventral and Isobilateral Organization',
    shortTitle: 'Leaf Anatomy',
    subtitle: 'Dorsiventral dicot palisade + spongy mesophyll (adaxial xylem / abaxial phloem) vs isobilateral grass leaf with motor bulliform cells & supporting C4 Kranz note.',
    labTitle: 'Monocot–Dicot Leaf Anatomy Studio',
    readTime: '13 min',
  },
  {
    id: 'animal_organisation',
    moduleNumber: 15,
    part: 'Part D',
    partTitle: 'Structural Organisation in Animals & Frog',
    title: 'Animal Structural Organization — From Cells to Integrated Organ Systems',
    shortTitle: 'Animal Organisation',
    subtitle: 'Cell → Tissue → Organ → Organ System → Organism hierarchy, four fundamental animal tissues, organ cooperation (heart/stomach), and systemic metabolic integration.',
    labTitle: 'Animal Structural Organisation Explorer',
    readTime: '10 min',
  },
  {
    id: 'frog_morphology',
    moduleNumber: 16,
    part: 'Part D',
    partTitle: 'Structural Organisation in Animals & Frog',
    title: 'Amphibian Morphology — Frog Structure and Environmental Adaptations',
    shortTitle: 'Frog Morphology',
    subtitle: 'Rana tigrina (Hoplobatrachus tigerinus), poikilothermy, camouflage, aestivation/hibernation, moist cutaneous skin, 4/5-digit limbs, nictitating membrane, and male vocal sacs/nuptial pads.',
    labTitle: 'Frog External Anatomy Explorer',
    readTime: '12 min',
  },
  {
    id: 'frog_anatomy',
    moduleNumber: 17,
    part: 'Part D',
    partTitle: 'Structural Organisation in Animals & Frog',
    title: 'Frog Internal Anatomy — Integrated Organ Systems',
    shortTitle: 'Frog Anatomy',
    subtitle: 'Complete coelomic map & isolated interactive exploration of Digestive, Respiratory, 3-chambered Circulatory + Portal systems, Ureotelic Excretory, Nervous, Endocrine & Reproductive systems.',
    labTitle: 'Interactive Frog Internal Anatomy Studio',
    readTime: '18 min',
  },
];

// Consistent colour tokens across Plant Tissue & Anatomy modules (Modules 10-14)
export const TISSUE_PALETTE = {
  epidermis: '#4ade80',
  hypodermis: '#f59e0b',
  cortex: '#a78bfa',
  endodermis: '#fb923c',
  pericycle: '#f472b6',
  xylem: '#ef4444',
  phloem: '#38bdf8',
  cambium: '#facc15',
  pith: '#94a3b8',
} as const;

export interface FloralFormulaSpec {
  id: string;
  presetName: string;
  representative: string;
  bract: 'Br' | 'Ebr';
  symmetry: '⊕' | '%' | 'Asymmetric';
  sexuality: '⚥' | '♂' | '♀';
  usePerianth: boolean;
  calyxText: string; // e.g., '(5)' or '2+2'
  corollaText: string; // e.g., '1+2+(2)' or '4' or '(5)'
  perianthText: string; // e.g., '(3+3)'
  androeciumText: string; // e.g., '(9)+1' or '5' or '3+3' or '2+4'
  adhesion?: 'C-A' | 'P-A' | 'None';
  carpelText: string; // e.g., '1' or '(2)' or '(3)'
  ovaryPosition: 'superior' | 'inferior' | 'half-inferior';
  placentation: 'Marginal' | 'Axile' | 'Parietal' | 'Free-central' | 'Basal';
  fruitType: string;
  keyNotes: string;
}

export const PLANT_FAMILY_PRESETS: FloralFormulaSpec[] = [
  {
    id: 'solanaceae',
    presetName: 'Solanaceae (Potato Family)',
    representative: 'Solanum nigrum (Makoi), Tomato, Datura, Potato',
    bract: 'Ebr',
    symmetry: '⊕',
    sexuality: '⚥',
    usePerianth: false,
    calyxText: '(5)',
    corollaText: '(5)',
    perianthText: '',
    androeciumText: '5',
    adhesion: 'C-A',
    carpelText: '(2)',
    ovaryPosition: 'superior',
    placentation: 'Axile',
    fruitType: 'Berry or Capsule (endospermic seed)',
    keyNotes: 'Persistent calyx, epipetalous stamens (C joined to A), obliquely placed bicarpellary syncarpous superior ovary with swollen axile placenta.',
  },
  {
    id: 'fabaceae',
    presetName: 'Fabaceae (Papilionoideae — Pea Family)',
    representative: 'Pisum sativum (Pea), Bean, Gram, Soybean, Groundnut',
    bract: 'Br',
    symmetry: '%',
    sexuality: '⚥',
    usePerianth: false,
    calyxText: '(5)',
    corollaText: '1+2+(2)',
    perianthText: '',
    androeciumText: '(9)+1',
    adhesion: 'None',
    carpelText: '1',
    ovaryPosition: 'superior',
    placentation: 'Marginal',
    fruitType: 'Legume (pod), non-endospermic seed',
    keyNotes: 'Zygomorphic papilionaceous corolla (1 standard + 2 wings + 2 fused keel) with vexillary aestivation, diadelphous (9)+1 stamens, monocarpellary ovary. Note: Not all modern Fabaceae are papilionaceous (Caesalpinioideae/Mimosoideae differ!).',
  },
  {
    id: 'liliaceae',
    presetName: 'Liliaceae (Traditional Lily Family)',
    representative: 'Lilium (Lily), Tulipa (Tulip); traditional NCERT also includes Gloriosa, Allium*, Aloe*',
    bract: 'Br',
    symmetry: '⊕',
    sexuality: '⚥',
    usePerianth: true,
    calyxText: '',
    corollaText: '',
    perianthText: '(3+3)',
    androeciumText: '3+3',
    adhesion: 'P-A',
    carpelText: '(3)',
    ovaryPosition: 'superior',
    placentation: 'Axile',
    fruitType: 'Capsule (rarely berry); endospermic seeds',
    keyNotes: 'Trimerous monocot flower with undifferentiated petaloid Perianth of 6 tepals (3+3, often united into tube) and epiphyllous (P joined to A) stamens. *Modern APG places Allium in Amaryllidaceae & Aloe in Asphodelaceae.',
  },
  {
    id: 'brassicaceae',
    presetName: 'Brassicaceae (Mustard Reference)',
    representative: 'Brassica campestris (Mustard), Radish, Cabbage',
    bract: 'Ebr',
    symmetry: '⊕',
    sexuality: '⚥',
    usePerianth: false,
    calyxText: '2+2',
    corollaText: '4',
    perianthText: '',
    androeciumText: '2+4',
    adhesion: 'None',
    carpelText: '(2)',
    ovaryPosition: 'superior',
    placentation: 'Parietal',
    fruitType: 'Siliqua or Silicula',
    keyNotes: 'Cruciform 4 free petals, 6 tetradynamous stamens (2 short outer + 4 long inner), bicarpellary ovary initially unilocular turning bilocular via a false septum (replum)!',
  },
];

export const PLANT_ANATOMY_COMPARISON = {
  title: 'Master Plant Anatomy Comparison (Dicot vs Monocot Roots, Stems & Leaves)',
  headers: ['Feature', 'Dicot Root', 'Monocot Root', 'Dicot Stem', 'Monocot Stem (Maize)', 'Dicot Leaf (Dorsiventral)', 'Monocot Leaf (Grass Isobilateral)'],
  rows: [
    ['Epidermis / Cover', 'Epiblema + unicellular root hairs; no cuticle', 'Epiblema + root hairs; no cuticle', 'Cuticle + multicellular trichomes', 'Thick cuticle; trichomes usually absent', 'Thick cuticle upper > lower; stomata mostly lower', 'Stomata ~equal on both; bulliform motor cells upper'],
    ['Hypodermis', 'Absent', 'Absent', 'Collenchymatous (living)', 'Sclerenchymatous (dead)', '—', '—'],
    ['Cortex / Mesophyll / Ground', 'Multilayered parenchyma; Casparian endodermis', 'Broad parenchyma + Casparian endodermis', 'Differentiated into cortex, starch-sheath endodermis & pith', 'Undifferentiated parenchymatous ground tissue', 'Differentiated Palisade (upper) + Spongy (lower)', 'Undifferentiated uniform mesophyll'],
    ['Vascular Arrangement', 'Radial (2–6 xylem/phloem patches)', 'Radial (polyarch >6 xylem groups)', 'Conjoint collateral in a RING', 'Conjoint collateral SCATTERED', 'Conjoint, closed, net-reticulate veins (varying size)', 'Conjoint, closed, parallel similar-sized veins (except midrib)'],
    ['Cambium & Bundle Type', 'Absent initially (arises secondarily)', 'Absent', 'OPEN (cambium present)', 'CLOSED (no cambium; protoxylem lacuna)', 'Closed', 'Closed'],
    ['Xylem Maturation', 'Exarch (protoxylem outer)', 'Exarch (protoxylem outer)', 'Endarch (protoxylem inner)', 'Endarch (protoxylem inner)', 'Adaxial xylem (upper) / Abaxial phloem', 'Adaxial xylem / Abaxial phloem'],
    ['Pith', 'Small or inconspicuous', 'Large well-developed', 'Large parenchymatous pith + rays', 'No distinct pith', '—', '—'],
  ],
};
