import { formatTopicLabel } from './topicLabels';
import { LESSONS_DATA } from './lessons';

export type LessonSubject = 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';

export type ConceptMappingMatchType = 'exact_section' | 'chapter_module' | 'chapter_fallback';

export interface ConceptMappingEntry {
  subject: LessonSubject;
  chapterId: string;
  topicId: string;
  moduleNumber: number;
  moduleId: string;
  moduleTitle?: string;
  anchorId: string;
  sectionLabel?: string;
  exactMatch?: boolean;
}

export interface ConceptNavigationTarget {
  subject: LessonSubject | null;
  chapterId: string;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  moduleNumber: number | null;
  moduleId: string | null;
  moduleTitle: string | null;
  anchorId: string | null;
  sectionLabel: string | null;
  exactMatch: boolean;
  matchType: ConceptMappingMatchType;
  fallbackNote?: string;
}

export interface ParsedSmartLessonRoute {
  lessonId: string;
  startAtQuiz: boolean;
  targetTopicId: string | null;
  targetModule: number | null;
  targetAnchorId: string | null;
  targetQuestionId: string | null;
}

const CHAPTER_LOOKUP = new Map(LESSONS_DATA.map((lesson) => [lesson.id, lesson]));

function inferSubjectFromChapterId(chapterId: string): LessonSubject | null {
  const fromLesson = CHAPTER_LOOKUP.get(chapterId)?.subject;
  if (
    fromLesson === 'Physics' ||
    fromLesson === 'Chemistry' ||
    fromLesson === 'Mathematics' ||
    fromLesson === 'Biology'
  ) {
    return fromLesson;
  }
  if (chapterId.startsWith('phy_')) return 'Physics';
  if (chapterId.startsWith('chem_')) return 'Chemistry';
  if (chapterId.startsWith('math_')) return 'Mathematics';
  if (chapterId.startsWith('bio_')) return 'Biology';
  return null;
}

/**
 * Reusable cross-subject concept-to-module-to-section mapping registry.
 * Connects (chapterId + topicId) to an exact learning module & DOM anchor ID
 * across all four subjects and future modular chapters.
 */
export const CONCEPT_NAVIGATION_REGISTRY: readonly ConceptMappingEntry[] = [
  // ── Physics Chapter 1: Units, Measurements & Error Analysis (7 Modules) ─────
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'si-base-units',
    moduleNumber: 1,
    moduleId: 'the-international-system-of-units-si',
    moduleTitle: 'The International System of Units (SI)',
    anchorId: 'sec-02',
    sectionLabel: 'Section 02 • The Seven SI Base Units',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'significant-figures-counting',
    moduleNumber: 2,
    moduleId: 'significant-figures',
    moduleTitle: 'Significant Figures & Rounding',
    anchorId: 'sf-sec-02',
    sectionLabel: 'Section 02 • Rules for Counting Significant Figures',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'significant-figures-arithmetic',
    moduleNumber: 2,
    moduleId: 'significant-figures',
    moduleTitle: 'Significant Figures & Rounding',
    anchorId: 'sf-sec-05',
    sectionLabel: 'Section 05 • Arithmetic Operations with Significant Figures',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'dimensional-formula',
    moduleNumber: 4,
    moduleId: 'dimensional-formulae-and-equations',
    moduleTitle: 'Dimensional Formulae and Equations',
    anchorId: 'form-sec-02',
    sectionLabel: 'Section 02 • Deriving Dimensional Formulae',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'principle-of-homogeneity',
    moduleNumber: 4,
    moduleId: 'dimensional-formulae-and-equations',
    moduleTitle: 'Dimensional Formulae and Equations',
    anchorId: 'form-sec-06',
    sectionLabel: 'Section 06 • Principle of Dimensional Homogeneity',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'dimensional-analysis-application',
    moduleNumber: 5,
    moduleId: 'dimensional-analysis-and-applications',
    moduleTitle: 'Dimensional Analysis & Applications',
    anchorId: 'dim-ana-sec-03',
    sectionLabel: 'Section 03 • Deriving Physical Relationships',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'unit-conversion',
    moduleNumber: 5,
    moduleId: 'dimensional-analysis-and-applications',
    moduleTitle: 'Dimensional Analysis & Applications',
    anchorId: 'dim-ana-sec-05',
    sectionLabel: 'Section 05 • Systematic Unit Conversions',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'error-propagation-product',
    moduleNumber: 6,
    moduleId: 'measurement-errors-propagation',
    moduleTitle: 'Measurement Errors and Error Propagation',
    anchorId: 'err-sec-05',
    sectionLabel: 'Section 05 • Error Propagation in Products & Quotients',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'error-propagation-power',
    moduleNumber: 6,
    moduleId: 'measurement-errors-propagation',
    moduleTitle: 'Measurement Errors and Error Propagation',
    anchorId: 'err-sec-06',
    sectionLabel: 'Section 06 • Error Propagation Involving Powers',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'vernier-calliper-reading',
    moduleNumber: 7,
    moduleId: 'measuring-instruments-measurements',
    moduleTitle: 'Measuring Instruments and Experimental Measurements',
    anchorId: 'inst-sec-02',
    sectionLabel: 'Section 02 • Vernier Callipers & Zero Error',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_units',
    topicId: 'screw-gauge-reading',
    moduleNumber: 7,
    moduleId: 'measuring-instruments-measurements',
    moduleTitle: 'Measuring Instruments and Experimental Measurements',
    anchorId: 'inst-sec-04',
    sectionLabel: 'Section 04 • Screw Gauge Pitch, Least Count & Zero Error',
  },

  // ── Physics Chapter 2: Motion in a Straight Line ──────────────────────────
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'distance-vs-displacement',
    moduleNumber: 1,
    moduleId: 'instantaneous-velocity-and-speed',
    moduleTitle: 'Instantaneous Velocity and Speed',
    anchorId: 'vel-sec-02',
    sectionLabel: 'Section 02 • Distance vs Displacement',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'speed-vs-velocity',
    moduleNumber: 1,
    moduleId: 'instantaneous-velocity-and-speed',
    moduleTitle: 'Instantaneous Velocity and Speed',
    anchorId: 'vel-sec-03',
    sectionLabel: 'Section 03 • Average Speed vs Average Velocity',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'instantaneous-velocity',
    moduleNumber: 1,
    moduleId: 'instantaneous-velocity-and-speed',
    moduleTitle: 'Instantaneous Velocity and Speed',
    anchorId: 'vel-sec-04',
    sectionLabel: 'Section 04 • Instantaneous Velocity v = dx/dt',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'position-time-graph',
    moduleNumber: 1,
    moduleId: 'instantaneous-velocity-and-speed',
    moduleTitle: 'Instantaneous Velocity and Speed',
    anchorId: 'vel-sec-05',
    sectionLabel: 'Section 05 • Position–Time Graph Slopes',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'velocity-time-graph',
    moduleNumber: 2,
    moduleId: 'acceleration',
    moduleTitle: 'Acceleration',
    anchorId: 'acc-sec-04',
    sectionLabel: 'Section 04 • Velocity–Time Graph Interpretation',
  },
  {
    subject: 'Physics',
    chapterId: 'phy_motion_straight',
    topicId: 'non-uniform-acceleration-calculus',
    moduleNumber: 2,
    moduleId: 'acceleration',
    moduleTitle: 'Acceleration',
    anchorId: 'acc-sec-02',
    sectionLabel: 'Section 02 • Non-Uniform Acceleration via Calculus',
  },

  // ── Chemistry Chapter 1: Some Basic Concepts of Chemistry ─────────────────
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'mole-concept-basics',
    moduleNumber: 6,
    moduleId: 'm06-mole-concept',
    moduleTitle: 'Mole Concept and Avogadro Constant',
    anchorId: 'chem-mod06-sec-01',
    sectionLabel: 'Section 01 • Modern SI Mole Definition & Avogadro Constant',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'mole-conversion-law-equivalence',
    moduleNumber: 7,
    moduleId: 'm07-mole-conversions',
    moduleTitle: 'Molar Mass and Mass–Mole–Particle Relationships',
    anchorId: 'chem-mod07-sec-01',
    sectionLabel: 'Section 01 • Molar Mass Identity & Master Mole Hub',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'empirical-formula-basics',
    moduleNumber: 9,
    moduleId: 'm09-chemical-formulae',
    moduleTitle: 'Empirical and Molecular Formulae',
    anchorId: 'chem-mod09-sec-01',
    sectionLabel: 'Section 01 • Empirical Formula Algorithm',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'molecular-formula-from-vapour-density',
    moduleNumber: 9,
    moduleId: 'm09-chemical-formulae',
    moduleTitle: 'Empirical and Molecular Formulae',
    anchorId: 'chem-mod09-sec-02',
    sectionLabel: 'Section 02 • Molecular Multiplier k & Molar Mass Link',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-combustion',
    moduleNumber: 11,
    moduleId: 'm11-stoichiometry',
    moduleTitle: 'Stoichiometric Calculations',
    anchorId: 'chem-mod11-sec-01',
    sectionLabel: 'Section 01 • Balanced Mole Ratios & Extent of Reaction ξ',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-displacement',
    moduleNumber: 11,
    moduleId: 'm11-stoichiometry',
    moduleTitle: 'Stoichiometric Calculations',
    anchorId: 'chem-mod11-sec-01',
    sectionLabel: 'Section 01 • Balanced Mole Ratios & Extent of Reaction ξ',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-mixed-carbonate',
    moduleNumber: 11,
    moduleId: 'm11-stoichiometry',
    moduleTitle: 'Stoichiometric Calculations',
    anchorId: 'chem-mod11-sec-01',
    sectionLabel: 'Section 01 • Balanced Mole Ratios & Extent of Reaction ξ',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-percentage-purity',
    moduleNumber: 11,
    moduleId: 'm11-stoichiometry',
    moduleTitle: 'Stoichiometric Calculations',
    anchorId: 'chem-mod11-sec-02',
    sectionLabel: 'Section 02 • Impure Samples & Percentage Purity',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'limiting-reagent-calculation',
    moduleNumber: 12,
    moduleId: 'm12-limiting-reagent',
    moduleTitle: 'Limiting Reagent, Excess Reagent and Reaction Yield',
    anchorId: 'chem-mod12-sec-01',
    sectionLabel: 'Section 01 • Maximum Reaction Extent ξ_max',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-limiting-reagent-complex',
    moduleNumber: 12,
    moduleId: 'm12-limiting-reagent',
    moduleTitle: 'Limiting Reagent, Excess Reagent and Reaction Yield',
    anchorId: 'chem-mod12-sec-01',
    sectionLabel: 'Section 01 • Maximum Reaction Extent ξ_max & Excess',
  },
  {
    subject: 'Chemistry',
    chapterId: 'chem_basic_concepts',
    topicId: 'stoichiometry-excess-reagent',
    moduleNumber: 12,
    moduleId: 'm12-limiting-reagent',
    moduleTitle: 'Limiting Reagent, Excess Reagent and Reaction Yield',
    anchorId: 'chem-mod12-sec-01',
    sectionLabel: 'Section 01 • Remaining Excess Accounting',
  },

  // ── Mathematics Chapter 1: Sets, Relations and Functions ──────────────────
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'roster-to-set-builder',
    moduleNumber: 1,
    moduleId: 'representations',
    moduleTitle: 'Sets and Their Representations',
    anchorId: 'mod1-sec-02',
    sectionLabel: 'Section 02 • Roster and Set-Builder Representations',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'power-set-cardinality',
    moduleNumber: 2,
    moduleId: 'subsets-intervals',
    moduleTitle: 'Subsets, Types of Sets and Intervals',
    anchorId: 'mod2-sec-04',
    sectionLabel: 'Section 04 • Power Set Cardinality',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'proper-subsets-formula',
    moduleNumber: 2,
    moduleId: 'subsets-intervals',
    moduleTitle: 'Subsets, Types of Sets and Intervals',
    anchorId: 'mod2-sec-02',
    sectionLabel: 'Section 02 • Counting Proper Subsets',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'set-cardinality-power-inequality',
    moduleNumber: 2,
    moduleId: 'subsets-intervals',
    moduleTitle: 'Subsets, Types of Sets and Intervals',
    anchorId: 'mod2-sec-04',
    sectionLabel: 'Section 04 • Power Set Inequalities',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'set-operations-complement',
    moduleNumber: 3,
    moduleId: 'operations',
    moduleTitle: 'Operations on Sets',
    anchorId: 'mod3-sec-03',
    sectionLabel: 'Section 03 • Complements and Set Differences',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'symmetric-difference-properties',
    moduleNumber: 3,
    moduleId: 'operations',
    moduleTitle: 'Operations on Sets',
    anchorId: 'mod3-sec-05',
    sectionLabel: 'Section 05 • Symmetric Difference Properties',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'venn-diagram-two-sets',
    moduleNumber: 4,
    moduleId: 'laws-venn',
    moduleTitle: 'Properties of Set Operations and Venn Diagrams',
    anchorId: 'mod4-sec-03',
    sectionLabel: 'Section 03 • Venn Diagram Region Analysis',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'venn-diagram-three-sets',
    moduleNumber: 4,
    moduleId: 'laws-venn',
    moduleTitle: 'Properties of Set Operations and Venn Diagrams',
    anchorId: 'mod4-sec-05',
    sectionLabel: 'Section 05 • Three-Set Venn & Inclusion–Exclusion',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'demorgans-laws-sets',
    moduleNumber: 4,
    moduleId: 'laws-venn',
    moduleTitle: 'Properties of Set Operations and Venn Diagrams',
    anchorId: 'mod4-sec-01',
    sectionLabel: "Section 01 • De Morgan's Laws & Algebraic Laws",
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'cartesian-product-elements',
    moduleNumber: 5,
    moduleId: 'cartesian-products',
    moduleTitle: 'Ordered Pairs and Cartesian Products',
    anchorId: 'mod5-sec-02',
    sectionLabel: 'Section 02 • Cartesian Products A × B & Subset Counting',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'relation-reflexive-check',
    moduleNumber: 6,
    moduleId: 'relations',
    moduleTitle: 'Relations and Their Types',
    anchorId: 'mod6-sec-03',
    sectionLabel: 'Section 03 • Reflexive, Symmetric & Transitive Properties',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'relation-count-reflexive',
    moduleNumber: 6,
    moduleId: 'relations',
    moduleTitle: 'Relations and Their Types',
    anchorId: 'mod6-sec-03',
    sectionLabel: 'Section 03 • Counting Reflexive & Special Relations',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'transitive-relation-null',
    moduleNumber: 6,
    moduleId: 'relations',
    moduleTitle: 'Relations and Their Types',
    anchorId: 'mod6-sec-05',
    sectionLabel: 'Section 05 • Transitivity & Vacuous Cases',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'relation-reflexive-symmetric-transitive-comb',
    moduleNumber: 6,
    moduleId: 'relations',
    moduleTitle: 'Relations and Their Types',
    anchorId: 'mod6-sec-05',
    sectionLabel: 'Section 05 • Combined Relation Properties',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'equivalence-classes-modulo',
    moduleNumber: 7,
    moduleId: 'equivalence',
    moduleTitle: 'Equivalence Relations and Classes',
    anchorId: 'mod7-sec-01',
    sectionLabel: 'Section 01 • Equivalence Classes & Modulo Partitions',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'equivalence-relation-overlap',
    moduleNumber: 7,
    moduleId: 'equivalence',
    moduleTitle: 'Equivalence Relations and Classes',
    anchorId: 'mod7-sec-03',
    sectionLabel: 'Section 03 • Intersection & Overlap of Equivalence Relations',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'function-injective-surjective',
    moduleNumber: 8,
    moduleId: 'functions',
    moduleTitle: 'Functions and Their Types',
    anchorId: 'mod8-sec-03',
    sectionLabel: 'Section 03 • Injective (One-to-One) & Surjective (Onto) Functions',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'function-total-onto-count',
    moduleNumber: 8,
    moduleId: 'functions',
    moduleTitle: 'Functions and Their Types',
    anchorId: 'mod8-sec-07',
    sectionLabel: 'Section 07 • Counting Total & Onto Functions',
  },
  {
    subject: 'Mathematics',
    chapterId: 'math_sets',
    topicId: 'composite-function-domain',
    moduleNumber: 9,
    moduleId: 'composition-inverse',
    moduleTitle: 'Composition and Inverse of Functions',
    anchorId: 'mod9-sec-01',
    sectionLabel: 'Section 01 • Domain & Composition of Functions',
  },

  // ── Biology Chapter 1: Diversity in the Living World ──────────────────────
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'binomial-nomenclature-rules',
    moduleNumber: 2,
    moduleId: 'taxonomy',
    moduleTitle: 'Taxonomy and Systematics — Organizing Biological Diversity',
    anchorId: 'bio-mod02-sec-01',
    sectionLabel: 'Section 01 • ICBN/ICZN Binomial Nomenclature & Hierarchy',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'taxonomic-key-couplet-lead',
    moduleNumber: 2,
    moduleId: 'taxonomy',
    moduleTitle: 'Taxonomy and Systematics — Organizing Biological Diversity',
    anchorId: 'bio-mod02-sec-01',
    sectionLabel: 'Section 01 • Taxonomic Keys, Couplets & Identification',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'whittaker-five-kingdom-criteria',
    moduleNumber: 3,
    moduleId: 'five_kingdoms',
    moduleTitle: "Whittaker's Five Kingdoms",
    anchorId: 'bio-mod03-sec-01',
    sectionLabel: "Section 01 • Whittaker's 5-Kingdom Criteria",
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'monera-cell-wall-chitin',
    moduleNumber: 4,
    moduleId: 'monera',
    moduleTitle: 'Monera — Prokaryotic Diversity',
    anchorId: 'bio-mod04-sec-01',
    sectionLabel: 'Section 01 • Prokaryotic Architecture & Cell Wall Structure',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'fungi-ascomycetes-yeast',
    moduleNumber: 6,
    moduleId: 'fungi',
    moduleTitle: 'Fungi — Structure, Nutrition, Reproduction and Classification',
    anchorId: 'bio-mod06-sec-01',
    sectionLabel: 'Section 01 • Fungal Hyphae, Classes & Reproduction',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'fungi-dikaryophase-basidio',
    moduleNumber: 6,
    moduleId: 'fungi',
    moduleTitle: 'Fungi — Structure, Nutrition, Reproduction and Classification',
    anchorId: 'bio-mod06-sec-01',
    sectionLabel: 'Section 01 • Dikaryophase & Ascomycetes / Basidiomycetes',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'lichen-pollution-indicator',
    moduleNumber: 7,
    moduleId: 'viruses_lichens',
    moduleTitle: 'Viruses, Viroids and Symbiotic Associations',
    anchorId: 'bio-mod07-sec-01',
    sectionLabel: 'Section 01 • Lichen Symbiosis & SO₂ Indicators',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'bryophyte-amphibians-plant',
    moduleNumber: 10,
    moduleId: 'bryophytes',
    moduleTitle: 'Bryophytes',
    anchorId: 'bio-mod10-sec-01',
    sectionLabel: 'Section 01 • Amphibians of the Plant Kingdom',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'pteridophyte-vascular-cryptogams',
    moduleNumber: 11,
    moduleId: 'pteridophytes',
    moduleTitle: 'Pteridophytes',
    anchorId: 'bio-mod11-sec-01',
    sectionLabel: 'Section 01 • Vascular Cryptogams',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'gymnosperm-mycorrhiza-pinus',
    moduleNumber: 12,
    moduleId: 'gymnosperms',
    moduleTitle: 'Gymnosperms',
    anchorId: 'bio-mod12-sec-01',
    sectionLabel: 'Section 01 • Mycorrhiza, Coralloid Roots & Gymnosperms',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'alternation-generations-haplodiplontic',
    moduleNumber: 14,
    moduleId: 'plant_life_cycles',
    moduleTitle: 'Plant Life Cycles and Alternation of Generations',
    anchorId: 'bio-mod14-sec-01',
    sectionLabel: 'Section 01 • Haplontic, Diplontic & Haplo-diplontic Cycles',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'radial-bilateral-symmetry-larva',
    moduleNumber: 15,
    moduleId: 'animal_classification',
    moduleTitle: 'Basis of Animal Classification',
    anchorId: 'bio-mod15-sec-01',
    sectionLabel: 'Section 01 • Body Symmetry & Germ Layers',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'coelom-types-pseudocoelom',
    moduleNumber: 15,
    moduleId: 'animal_classification',
    moduleTitle: 'Basis of Animal Classification',
    anchorId: 'bio-mod15-sec-01',
    sectionLabel: 'Section 01 • Coelom Classification',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'coelenterata-cnidocytes-stinger',
    moduleNumber: 16,
    moduleId: 'non_chordates_1',
    moduleTitle: 'Non-Chordates I — Porifera to Platyhelminthes',
    anchorId: 'bio-mod16-sec-01',
    sectionLabel: 'Section 01 • Coelenterata & Non-Chordate Phyla',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'platyhelminthes-flame-cells',
    moduleNumber: 16,
    moduleId: 'non_chordates_1',
    moduleTitle: 'Non-Chordates I — Porifera to Platyhelminthes',
    anchorId: 'bio-mod16-sec-01',
    sectionLabel: 'Section 01 • Platyhelminthes Flame Cells',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'metagenesis-obelia-lifecycle',
    moduleNumber: 16,
    moduleId: 'non_chordates_1',
    moduleTitle: 'Non-Chordates I — Porifera to Platyhelminthes',
    anchorId: 'bio-mod16-sec-01',
    sectionLabel: 'Section 01 • Metagenesis in Cnidarians',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'arthropoda-exoskeleton-chitin',
    moduleNumber: 17,
    moduleId: 'non_chordates_2',
    moduleTitle: 'Non-Chordates II — Aschelminthes to Hemichordata',
    anchorId: 'bio-mod17-sec-01',
    sectionLabel: 'Section 01 • Arthropoda Chitinous Exoskeleton',
  },
  {
    subject: 'Biology',
    chapterId: 'bio_diversity',
    topicId: 'animal-chordates-notochord',
    moduleNumber: 18,
    moduleId: 'chordates',
    moduleTitle: 'Chordates and Vertebrata',
    anchorId: 'chordate-hallmarks',
    sectionLabel: 'Section 01 • Notochord, Nerve Cord & Pharyngeal Gill Slits',
  },
];

const TOPIC_ALIASES: Record<string, string> = {
  'si-units': 'si-base-units',
  sigfig: 'significant-figures-counting',
  'significant-figures': 'significant-figures-counting',
  'rounding-off': 'significant-figures-arithmetic',
  errors: 'error-propagation-product',
  'error-propagation': 'error-propagation-product',
  'error-analysis': 'error-propagation-power',
  vernier: 'vernier-calliper-reading',
  'vernier-callipers': 'vernier-calliper-reading',
  'screw-gauge': 'screw-gauge-reading',
  'measuring-instruments': 'vernier-calliper-reading',
  homogeneity: 'principle-of-homogeneity',
  'dimensional-analysis': 'dimensional-analysis-application',
  cartesian: 'cartesian-product-elements',
  'limiting-reagent': 'limiting-reagent-calculation',
};

const ENTRY_INDEX = new Map<string, ConceptMappingEntry>();
for (const entry of CONCEPT_NAVIGATION_REGISTRY) {
  ENTRY_INDEX.set(`${entry.chapterId}::${entry.topicId}`, entry);
}

/**
 * Resolves any (chapterId, topicId) pair across Physics, Chemistry, Mathematics, and Biology
 * into either an exact module + section anchor or an honest chapter-level fallback.
 */
export function resolveConceptNavigationTarget(params: {
  subject?: string | null;
  chapterId: string;
  topicId?: string | null;
}): ConceptNavigationTarget {
  const cleanChapterId = String(params.chapterId || '').replace(/^lesson_/, '').trim();
  const rawTopicId = String(params.topicId || '').trim();
  const canonicalTopicId = TOPIC_ALIASES[rawTopicId] || rawTopicId;
  const lessonMeta = CHAPTER_LOOKUP.get(cleanChapterId);
  const subject =
    inferSubjectFromChapterId(cleanChapterId) ||
    (params.subject === 'Physics' ||
    params.subject === 'Chemistry' ||
    params.subject === 'Mathematics' ||
    params.subject === 'Biology'
      ? params.subject
      : null);
  const chapterTitle = lessonMeta?.title || cleanChapterId;
  const topicTitle = formatTopicLabel(canonicalTopicId || rawTopicId);

  if (canonicalTopicId) {
    const exact = ENTRY_INDEX.get(`${cleanChapterId}::${canonicalTopicId}`);
    if (exact) {
      return {
        subject: exact.subject,
        chapterId: exact.chapterId,
        chapterTitle,
        topicId: canonicalTopicId,
        topicTitle,
        moduleNumber: exact.moduleNumber,
        moduleId: exact.moduleId,
        moduleTitle: exact.moduleTitle ?? null,
        anchorId: exact.anchorId,
        sectionLabel: exact.sectionLabel ?? null,
        exactMatch: exact.exactMatch !== false,
        matchType: exact.exactMatch === false ? 'chapter_module' : 'exact_section',
      };
    }
  }

  return {
    subject,
    chapterId: cleanChapterId,
    chapterTitle,
    topicId: canonicalTopicId || rawTopicId,
    topicTitle,
    moduleNumber: null,
    moduleId: null,
    moduleTitle: null,
    anchorId: null,
    sectionLabel: null,
    exactMatch: false,
    matchType: 'chapter_fallback',
    fallbackNote: canonicalTopicId
      ? `No direct section pin is configured for "${topicTitle}" yet. Opened ${chapterTitle} from the start — you can review this concept in the chapter overview or its quiz explanation.`
      : undefined,
  };
}

/**
 * Builds a canonical Smart Lesson navigation route carrying concept-level query params
 * so clicks from Dashboard, Weak Areas, Smart Coach, Performance, or Quiz Results
 * open the exact learning module and scroll to the targeted concept anchor.
 */
export function buildConceptRevisionRoute(params: {
  subject?: string | null;
  chapterId: string;
  topicId?: string | null;
  quiz?: boolean;
  questionId?: string | null;
}): string {
  const cleanChapterId = String(params.chapterId || '').replace(/^lesson_/, '').trim();
  const base = `/smart-lessons/${cleanChapterId}${params.quiz ? '::quiz' : ''}`;
  const query = new URLSearchParams();
  if (params.topicId) {
    query.set('topic', String(params.topicId).trim());
  }
  if (params.questionId) {
    query.set('question', String(params.questionId).trim());
  }
  const qs = query.toString();
  return qs ? `${base}?${qs}` : base;
}

/**
 * Parses internal dashboard Smart Lesson routes such as:
 *   /smart-lessons/phy_units
 *   /smart-lessons/phy_units::quiz
 *   /smart-lessons/phy_units?topic=significant-figures-counting
 *   lesson_reader:phy_units?topic=error-propagation-product&question=phy_units-q7
 */
export function parseSmartLessonRoute(rawView: string): ParsedSmartLessonRoute {
  const stripped = String(rawView || '')
    .replace(/^\/?smart-lessons\//, '')
    .replace(/^lesson_reader:/, '')
    .replace(/^lesson_reader$/, '');

  const qIdx = stripped.indexOf('?');
  const pathPart = qIdx >= 0 ? stripped.slice(0, qIdx) : stripped;
  const queryPart = qIdx >= 0 ? stripped.slice(qIdx + 1) : '';

  const startAtQuiz = pathPart.endsWith('::quiz');
  const lessonId = pathPart.replace(/::quiz$/, '').trim();
  const params = new URLSearchParams(queryPart);

  const rawTopic = params.get('topic')?.trim() || null;
  const explicitModuleRaw = params.get('module');
  const explicitModule = explicitModuleRaw ? parseInt(explicitModuleRaw, 10) : NaN;
  const explicitAnchor = params.get('anchor')?.trim() || null;
  const rawQuestion = params.get('question')?.trim() || null;

  const resolved = rawTopic
    ? resolveConceptNavigationTarget({ chapterId: lessonId, topicId: rawTopic })
    : null;

  const hasValidTopicTarget = Boolean(!rawTopic || resolved?.moduleNumber);
  const validatedModule = hasValidTopicTarget
    ? (Number.isFinite(explicitModule) && explicitModule > 0
        ? explicitModule
        : resolved?.moduleNumber ?? null)
    : null;
  const validatedAnchor = hasValidTopicTarget
    ? (explicitAnchor || resolved?.anchorId || null)
    : null;

  return {
    lessonId,
    startAtQuiz,
    targetTopicId: rawTopic,
    targetModule: validatedModule,
    targetAnchorId: validatedAnchor,
    targetQuestionId: rawQuestion,
  };
}
