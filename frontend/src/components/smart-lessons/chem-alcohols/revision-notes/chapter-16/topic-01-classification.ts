import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CLASSIFICATION: ChemTopicData = {
  id: 'ch16-topic-01',
  number: 1,
  title: 'Classification of Alcohols, Phenols and Ethers',
  shortTitle: 'Classification',
  priority: 'Medium',
  estimatedMinutes: 10,
  recommendedModulesLabel: '3 Modules (1.1–1.3)',
  syllabusCoverage: [
    'Hydroxyl Count: Monohydric, Dihydric (Glycols) & Trihydric (Glycerol) Alcohols/Phenols',
    '$sp^3$ $\\ce{C-OH}$ Substitution ($1^\\circ, 2^\\circ, 3^\\circ$), Allylic ($\\ce{C=C-CH2OH}$), Benzylic ($\\ce{Ar-CH2OH}$) & $sp^2$ Vinylic Enols',
    'Ethers ($\\ce{R-O-R\\prime}$): Symmetrical (Simple) vs Unsymmetrical (Mixed) & Aliphatic vs Aryl Alkyl',
  ],
  overviewSummary:
    'Categorises alcohols, phenols, and ethers strictly by hydroxyl count, degree of carbinol substitution, C(sp³) vs C(sp²) bonding, and ether symmetry.',
  modules: [
    {
      id: 'mod-16-1-1',
      code: '1.1',
      title: 'Hydroxyl Count & $1^\\circ / 2^\\circ / 3^\\circ$ Carbinol Substitution Classes',
      shortTitle: 'OH Count & Degree',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alcohols and phenols classify into **monohydric**, **dihydric** (e.g. ethylene glycol, catechol), and **trihydric** (e.g. glycerol, pyrogallol) by counting $\\ce{-OH}$ groups attached directly to carbon. Monohydric aliphatic alcohols sub-divide as **$1^\\circ$ (primary)**, **$2^\\circ$ (secondary)**, or **$3^\\circ$ (tertiary)** solely by counting carbons bonded directly to the **$\\ce{C-OH}$ carbon** itself!',
      diagrams: ['alc-classification-nomenclature'],
      diagramCaptions: {
        'alc-classification-nomenclature': 'Complete taxonomic separation across sp³ alcohols, sp² phenols/enols, and symmetrical vs mixed ethers.',
      },
      rapidSummary: [
        'Always inspect carbons attached to the **$C-\\ce{OH}$ carbon** itself (`(CH3)3C-CH2OH` is **$1^\\circ$**, NOT $3^\\circ$!).',
      ],
    },
    {
      id: 'mod-16-1-2',
      code: '1.2',
      title: '$sp^3$ Conjugated (Allylic, Benzylic) vs Unstable $sp^2$ Vinylic Enols & Phenols',
      shortTitle: 'Allyl, Benzyl & Vinyl',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Allylic alcohols** ($\\ce{CH2=CH-CH2OH}$) and **benzylic alcohols** ($\\ce{C6H5-CH2OH}$) keep $\\ce{-OH}$ on an **$sp^3$ saturated carbon next to a $\\pi$-system**, reacting rapidly in carbocation Lucas tests ($1^\\circ$ benzyl reacts immediately!). In contrast, **vinylic alcohols** ($\\ce{CH2=CH-OH}$) place $\\ce{-OH}$ directly on an **$sp^2$ alkene carbon** (enol tautomer $\\rightleftharpoons$ carbonyl), while **phenols** anchor $\\ce{-OH}$ on an **aromatic $sp^2$ benzene carbon**, gaining resonance stability.',
      traps: [
        {
          id: 'trap-16-1-2',
          trap: 'Calling benzyl alcohol ($\\ce{C6H5CH2OH}$) a phenol or $o$-cresol an aromatic alcohol.',
          correction: '$\\ce{C6H5CH2OH}$ is a **benzylic alcohol** (neutral, fails $\\ce{NaOH}$ & $\\ce{FeCl3}$); **$o$-cresol ($\\ce{CH3C6H4OH}$)** has $\\ce{-OH}$ straight on the benzene ring and behaves as a true acidic **phenol**!',
        },
      ],
      rapidSummary: [
        '**Benzyl alcohol** ($sp^3$) $\\ne$ **Phenol / Cresol** ($sp^2$): phenolic $\\ce{Ar-OH}$ turns violet with neutral $\\ce{FeCl3}$ and dissolves in aq. $\\ce{NaOH}$!',
      ],
    },
    {
      id: 'mod-16-1-3',
      code: '1.3',
      title: 'Symmetrical (Simple) vs Unsymmetrical (Mixed) Ethers',
      shortTitle: 'Simple & Mixed Ethers',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ethers ($\\ce{R-O-R\\prime}$) classify as **simple (symmetrical)** when both alkyl/aryl groups attached to oxygen are identical ($\\ce{C2H5-O-C2H5}$) and **mixed (unsymmetrical)** when they differ ($\\ce{CH3-O-C2H5}$, or alkyl-aryl anisole $\\ce{C6H5-O-CH3}$). Note why unsymmetrical ethers require **Williamson synthesis** rather than self-dehydration of mixed alcohols!',
      rapidSummary: [
        '**Symmetrical**: $\\ce{R = R\\prime}$ (accessible via $413\\text{ K}$ alcohol dehydration); **Mixed**: $\\ce{R \\ne R\\prime}$ (requires Williamson $S_N2$!).',
      ],
    },
  ],
  masterSummary: [
    'Separate true aromatic phenols (Ar–OH, sp²) from benzylic alcohols (Ar–CH₂OH, sp³) immediately on reagent questions.',
    'Vinylic –OH tautomerises to ketones/aldehydes, whereas phenolic –OH is aromaticity-locked.',
  ],
  revisionChecklist: [
    'Classify benzyl alcohol, allyl alcohol, vinyl alcohol, cresol, and diphenyl ether accurately.',
  ],
};
