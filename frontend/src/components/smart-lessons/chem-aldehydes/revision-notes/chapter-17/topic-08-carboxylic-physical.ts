import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_CARBOXYLIC_PHYSICAL: ChemTopicData = {
  id: 'ch17-topic-08',
  number: 8,
  title: 'Physical Properties of Carboxylic Acids',
  shortTitle: 'Physical Properties (COOH)',
  priority: 'High',
  estimatedMinutes: 7,
  recommendedModulesLabel: '2 Modules (8.1–8.2)',
  syllabusCoverage: [
    'Strong **Cyclic 8-Membered H-Bonded Dimers** Even in Vapour Phase & Aprotic Benzene ($i \\approx 0.5$)',
    'Boiling Points Beating Even Corresponding Alcohols ($391\\text{ K}$ Ethanoic Acid)',
    'Aqueous Solubility Trends & **Even–Odd Melting Point Alternation**',
  ],
  overviewSummary:
    'Explains why cyclic 8-membered dimers elevate carboxylic acid boiling points above alcohols and halve van ’t Hoff molar counts in benzene.',
  modules: [
    {
      id: 'mod-17-8-1',
      code: '8.1',
      title: 'Cyclic Dimers in Vapour/Benzene & Boiling Point Dominance Over Alcohols',
      shortTitle: 'Cyclic H-Bonded Dimers',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carboxylic acids build **exceptionally stable cyclic 8-membered dimers** held by TWO strong hydrogen bonds between carboxyl oxygens and acidic $-\\ce{OH}$ protons! Because both H-bonds stay unbroken even in **aprotic solvents like benzene** ($M_{\\text{obs}} \\approx 120$ for acetic acid, $i \\approx 0.5$!) AND partly inside the **vapour phase**, carboxylic acids exhibit **higher boiling points than aldehydes, ketones, AND comparable-mass alcohols** (ethanoic acid $391\\text{ K} >$ propan-1-ol $370\\text{ K}$)!',
      diagrams: ['cooh-dimer-and-preparations'],
      diagramCaptions: {
        'cooh-dimer-and-preparations': 'Cyclic 8-membered H-bonded carboxylic dimer raising bp above alcohols alongside alkylbenzene KMnO4 and Grignard CO2 preps.',
      },
      rapidSummary: [
        'Double H-bonded dimer makes ethanoic acid ($M=60$) boil cleanly at **$391\\text{ K}$**, beating **propan-1-ol ($370\\text{ K}$)**!',
      ],
    },
    {
      id: 'mod-17-8-2',
      code: '8.2',
      title: 'Water Miscibility Drop & Even–Odd Crystal Melting Alternation',
      shortTitle: 'Solubility & mp Alternation',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Simple carboxylic acids up to **$4$ carbons** ($\\ce{HCOOH}$ through butanoic acid) mix completely with water by forming hydrogen bonds with $\\ce{H2O}$. Solubility vanishes quickly past $5+$ carbons, leaving benzoic acid scarcely soluble in cold water (soluble hot & in benzene/alcohol/ether!). Note the solid crystal pattern: aliphatic acids show an **even–odd melting alternation** where chains with an **EVEN number of carbons pack symmetrically** giving noticeably higher melting points than adjacent odd-carbon homologues!',
      rapidSummary: [
        'Remember **Benzoic acid** crystallises nicely from **hot water** (sparingly cold-soluble), and all acids **$\\le 4\\text{ C}$** mix cleanly with water!',
      ],
    },
  ],
  masterSummary: [
    'Two strong H-bonds lock RCOOH into cyclic dimers surviving into benzene solution (i ≈ 0.5) and vapour phase, beating alcohol bps.',
    'Even-carbon straight chains pack better in crystals, causing classic even > odd melting point alternation.',
  ],
  revisionChecklist: [
    'Connect acetic acid vapour-phase dimerisation cleanly back to van ’t Hoff association factor i ≈ 0.5 in benzene.',
  ],
};
