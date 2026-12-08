import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CLASSIFICATION: ChemTopicData = {
  id: 'ch15-topic-01',
  number: 1,
  title: 'Classification of Haloalkanes & Haloarenes',
  shortTitle: 'Classification',
  priority: 'Medium',
  estimatedMinutes: 11,
  recommendedModulesLabel: '3 Modules (1.1–1.3)',
  syllabusCoverage: [
    'Halogen Count (Mono-, Di-, Polyhalides) & $1^\\circ / 2^\\circ / 3^\\circ$ Alkyl Branching',
    '$sp^3$ $\\ce{C-X}$ Families: Alkyl, Allylic ($\\ce{C=C-CH2X}$) & Benzylic ($\\ce{Ar-CH2X}$)',
    '$sp^2$ $\\ce{C-X}$ Families (Vinylic vs Aryl) & Geminal vs Vicinal Dihalides',
  ],
  overviewSummary:
    'Classifies organohalides cleanly by halogen count, substitution degree on C–X, carbon hybridisation (sp³ vs sp²), and geminal vs vicinal dihalide placement.',
  modules: [
    {
      id: 'mod-15-1-1',
      code: '1.1',
      title: 'Halogen Count & $1^\\circ, 2^\\circ, 3^\\circ$ Alkyl Substitution Classes',
      shortTitle: 'Substitution & Count',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Organohalides divide into **mono-, di-, or polyhaloalkanes** depending on whether one, two, or three+ halogens replace hydrogen. Monohaloalkanes further classify as **primary ($1^\\circ$)**, **secondary ($2^\\circ$)**, or **tertiary ($3^\\circ$)** by counting carbons attached directly to the carbon bearing halogen $\\ce{X}$.',
      diagrams: ['hx-classification-hybridisation'],
      diagramCaptions: {
        'hx-classification-hybridisation': 'sp³ alkyl/allylic/benzylic vs sp² vinylic/aryl halides plus geminal/vicinal dihalide geometry.',
      },
      rapidSummary: [
        'Inspect carbons attached to the **$\\ce{C-X}$ carbon itself** (`(CH3)3C-CH2Cl` is **$1^\\circ$**, NOT $3^\\circ$!).',
      ],
    },
    {
      id: 'mod-15-1-2',
      code: '1.2',
      title: '$sp^3$ Conjugated Halides: Allylic vs Benzylic',
      shortTitle: 'Allylic & Benzylic',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Allylic halides** place $\\ce{X}$ on an **$sp^3$ carbon directly adjacent to a $\\ce{C=C}$ double bond** ($\\ce{CH2=CH-CH2-X}$, e.g. 3-bromocyclohexene). **Benzylic halides** place $\\ce{X}$ on an **$sp^3$ carbon attached straight to an aromatic ring** ($\\ce{C6H5-CH2-Cl}$, benzyl chloride). Both react rapidly in $S_N1$ and $S_N2$!',
      rapidSummary: [
        'Allyl/Benzyl hold $\\ce{X}$ on $sp^3$ carbon one step removed from the $\\pi$-system.',
      ],
    },
    {
      id: 'mod-15-1-3',
      code: '1.3',
      title: '$sp^2$ Halides (Vinylic & Aryl) & Geminal vs Vicinal Dihalides',
      shortTitle: 'Vinylic, Aryl & Dihalides',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Vinylic halides** ($\\ce{CH2=CH-X}$) and **aryl halides** ($\\ce{Ar-X}$) attach halogen directly onto an **$sp^2$ doubly bonded or benzene carbon**, resisting mild displacement. Dihalides split into **geminal** (two $\\ce{X}$ on the SAME carbon) and **vicinal** (one $\\ce{X}$ on each of two ADJACENT carbons).',
      traps: [
        {
          id: 'trap-15-1-3',
          trap: 'Calling $\\ce{CH2=CH-CH2Cl}$ vinylic or $\\ce{C6H5CH2Cl}$ an aryl halide.',
          correction: '$\\ce{CH2=CH-CH2Cl}$ is **allylic** ($sp^3$ C–Cl) and $\\ce{C6H5CH2Cl}$ is **benzylic** ($sp^3$ C–Cl); only $\\ce{CH2=CHCl}$ (vinyl) and $\\ce{C6H5Cl}$ (aryl) are $sp^2$-bonded!',
        },
      ],
      rapidSummary: [
        'Geminal = **same** carbon ($\\ce{CH3CHCl2}$); Vicinal = **adjacent** carbons ($\\ce{ClCH2CH2Cl}$).',
      ],
    },
  ],
  masterSummary: [
    'Classify halides accurately into sp³ (alkyl, allylic, benzylic) vs sp² (vinylic, aryl).',
    'Neopentyl chloride (`(CH₃)₃CCH₂Cl`) is $1^\\circ$ yet resists $S_N2$ due to adjacent *tert*-butyl steric shield!',
  ],
  revisionChecklist: [
    'Distinguish 3-bromocyclohex-1-ene (allylic $2^\\circ$) from 1-bromocyclohex-1-ene (vinylic $sp^2$).',
  ],
};
