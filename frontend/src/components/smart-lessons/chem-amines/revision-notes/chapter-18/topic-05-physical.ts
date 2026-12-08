import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_PHYSICAL: ChemTopicData = {
  id: 'ch18-topic-05',
  number: 5,
  title: 'Physical Properties of Amines: Boiling Points & H-Bond Solubility',
  shortTitle: 'Physical Properties (Amines)',
  priority: 'Medium',
  estimatedMinutes: 7,
  recommendedModulesLabel: '2 Modules (5.1–5.2)',
  syllabusCoverage: [
    'Intermolecular $\\ce{N-H\\cdots N}$ H-Bonding Boiling Points: **$1^\\circ > 2^\\circ > 3^\\circ$** (Zero H-Bonds in $3^\\circ$!)',
    'Alcohols ($\\ce{O-H}$) Outboil Matching Amines ($\\ce{N-H}$) ($391\\text{ K}$ Butanol vs $351\\text{ K}$ Butanamine)',
    'Aqueous Solubility Drop Past $\\text{C}_6$ & Aromatic Aniline Colourless-to-Brown Air Oxidation',
  ],
  overviewSummary:
    'Ranks primary, secondary, and tertiary isomeric amine boiling points cleanly alongside alcohols and accounts for lower-member water solubility.',
  modules: [
    {
      id: 'mod-18-5-1',
      code: '5.1',
      title: 'Boiling Point Orders: $1^\\circ > 2^\\circ > 3^\\circ$ Amines Yet Lower Than Alcohols',
      shortTitle: 'H-Bonding & bp Order',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Among isomeric amines of identical molar mass (e.g. $\\text{C}_4\\text{H}_{11}\\text{N}$, $73\\text{ g mol}^{-1}$), **boiling point drops strictly as $1^\\circ > 2^\\circ > 3^\\circ$**: **$n$-butan-1-amine ($351\\text{ K}$)** forms extensive intermolecular H-bonds via two $\\ce{N-H}$ hydrogens; **$N$-ethylethanamine ($329\\text{ K}$)** carries just one $\\ce{N-H}$; and **$N,N$-dimethylethanamine ($310.5\\text{ K}$)** carries **ZERO $\\ce{N-H}$ bonds**, leaving only weak van der Waals attraction! Because Nitrogen ($\\chi = 3.04$) is less electronegative than Oxygen ($3.44$), $\\ce{N-H\\cdots N}$ links are weaker than $\\ce{O-H\\cdots O}$, so **butanol ($391\\text{ K}$) boils cleanly higher than matching $1^\\circ$ butanamine ($351\\text{ K}$)**!',
      diagrams: ['amn-basicity-solvation-bp'],
      diagramCaptions: {
        'amn-basicity-solvation-bp': 'Isomeric amine boiling progression (1° > 2° > 3° < Alcohols) paired with Gas Phase vs Methyl/Ethyl aqueous basicity orders.',
      },
      rapidSummary: [
        'Memorise **$\\ce{RCOOH} > \\ce{ROH} > 1^\\circ\\text{ amine} > 2^\\circ\\text{ amine} > 3^\\circ\\text{ amine} > \\text{alkane}$** for matched molar masses!',
      ],
    },
    {
      id: 'mod-18-5-2',
      code: '5.2',
      title: 'Water Solubility & Odours: Aliphatic vs Aromatic Aniline',
      shortTitle: 'Solubility & Air Oxidation',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Even **$3^\\circ$ lower amines** dissolve nicely in water because Nitrogen’s lone pair accepts **hydrogen bonds FROM water $\\ce{H-OH}$** ($1^\\circ, 2^\\circ, 3^\\circ$ lower aliphatic amines up to ~5–6 C are water-soluble, though aniline stays nearly insoluble due to its bulky hydrophobic phenyl group). Lower gaseous/liquid amines smell distinctly **fishy/ammoniacal**, while freshly distilled colourless **aniline turns reddish-brown** on standing due to atmospheric oxidation!',
      rapidSummary: [
        'All three classes ($1^\\circ, 2^\\circ, 3^\\circ$) accept H-bonds from $\\ce{H2O}$ easily, yet only **$1^\\circ$ & $2^\\circ$** self-associate!',
      ],
    },
  ],
  masterSummary: [
    'Amine boiling points obey 1° (two N–H) > 2° (one N–H) > 3° (zero N–H), staying below comparable alcohols (O beats N in electronegativity).',
    'Higher hydrocarbons tails (≥6 C) and aniline resist cold water dissolution while turning dark in air.',
  ],
  revisionChecklist: [
    'Order butan-1-ol, butan-1-amine, diethylamine, ethyldimethylamine, and n-pentane by boiling point.',
  ],
};
