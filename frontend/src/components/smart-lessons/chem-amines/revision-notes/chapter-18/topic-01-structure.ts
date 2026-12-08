import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_STRUCTURE: ChemTopicData = {
  id: 'ch18-topic-01',
  number: 1,
  title: 'Structure of Amines: Pyramidal $sp^3$ Nitrogen & Chirality',
  shortTitle: 'Structure of Amines',
  priority: 'Medium',
  estimatedMinutes: 5,
  recommendedModulesLabel: '1 Module (1.1)',
  syllabusCoverage: [
    'Pyramidal $sp^3$ Hybridisation of Nitrogen & Trimethylamine Bond Angle ($108^\\circ$ vs $\\ce{NH3}$ $107^\\circ$)',
    'Unshared Electron Pair Umbrella Inversion Barrier ($\\sim 25\\text{ kJ mol}^{-1}$) vs Resolvable Quaternary Ammonium ($\\ce{R4N+X-}$)',
  ],
  overviewSummary:
    'Explains pyramidal sp³ orbital geometry around nitrogen, the 108° C–N–C angle in trimethylamine, and why chiral simple tertiary amines race-flip rapidly while quaternary salts resolve cleanly.',
  modules: [
    {
      id: 'mod-18-1-1',
      code: '1.1',
      title: 'Pyramidal $sp^3$ Geometry ($108^\\circ$) & Nitrogen Inversion Barrier',
      shortTitle: 'Pyramidal sp³ & Inversion',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Like ammonia ($\\ce{NH3}$), nitrogen in amines is **trivalent and $sp^3$-hybridised**, carrying **one unshared electron pair in the fourth $sp^3$ orbital** yielding a **pyramidal geometry**. Lone pair–bond pair repulsion squeezes the $\\ce{C-N-H}$ / $\\ce{C-N-C}$ bond angles slightly BELOW ideal $109.5^\\circ$—measuring **$108^\\circ$ in trimethylamine ($\\ce{(CH3)3N}$)** vs $107^\\circ$ in $\\ce{NH3}$. Note an essential stereochemistry check: although an unsymmetrical tertiary amine ($R_1R_2R_3N$) holds four different entities (including its lone pair), **rapid nitrogen umbrella inversion** flips enantiomers at room temperature, whereas **quaternary ammonium salts ($R_1R_2R_3R_4\\ce{N+X-}$)** lock tetrahedrally and resolve cleanly!',
      diagrams: ['amn-structure-classification'],
      diagramCaptions: {
        'amn-structure-classification': 'Pyramidal sp³ nitrogen (108°), fast umbrella racemisation vs quaternary salt resolution, and 1°/2°/3° carbon count.',
      },
      rapidSummary: [
        '**$(\\ce{CH3})_3\\ce{N}$ angle $= 108^\\circ$** (steric bulk slightly wider than $\\ce{NH3}$ $107^\\circ$, still $<109.5^\\circ$)!',
      ],
    },
  ],
  masterSummary: [
    'Amine nitrogen is pyramidal sp³ (~108°) carrying one lone pair.',
    'Simple R₁R₂R₃N racemises rapidly via nitrogen inversion, whereas R₁R₂R₃R₄N⁺ salts are optically resolvable.',
  ],
  revisionChecklist: [
    'State exact C–N–C angle in (CH3)3N (108°) and explain why it cannot resolve enantiomers at room temperature.',
  ],
};
