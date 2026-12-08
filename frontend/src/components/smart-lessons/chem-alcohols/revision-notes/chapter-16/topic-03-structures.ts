import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_STRUCTURES: ChemTopicData = {
  id: 'ch16-topic-03',
  number: 3,
  title: 'Structures of Functional Groups: Bond Angles, Hybridisation & Resonance Shortening',
  shortTitle: 'Functional Group Structures',
  priority: 'High',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (3.1–3.2)',
  syllabusCoverage: [
    'Oxygen $sp^3$ Hybridisation in Alcohols, Phenols & Ethers (Two Non-Bonding Lone Pairs)',
    'Angle Progression ($108.9^\\circ$ Methanol vs $109.0^\\circ$ Phenol vs $111.7^\\circ$ Dimethyl Ether) & $109.5^\\circ$ Baseline',
    '$\\ce{C-O}$ Bond Length Shortening in Phenol (**$136\\text{ pm}$** vs **$142\\text{ pm}$** Methanol) & Ether Polarity ($1.18\\text{ D}$)',
  ],
  overviewSummary:
    'Quantifies NCERT geometry metrics around sp³ oxygen, explaining why dimethyl ether widens above tetrahedral while phenol contracts its C–O bond to 136 pm.',
  modules: [
    {
      id: 'mod-16-3-1',
      code: '3.1',
      title: 'Bond Angle Deviations Around $sp^3$ Oxygen ($108.9^\\circ$ vs $111.7^\\circ$)',
      shortTitle: 'Bond Angles & Lone Pairs',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In alcohols, phenols, and ethers, oxygen is **$sp^3$-hybridised** with two bonding pairs and two lone pairs. In **methanol ($\\ce{CH3OH}$)**, stronger lone-pair–lone-pair repulsion squeezes the $\\ce{C-O-H}$ angle slightly BELOW ideal $109.5^\\circ$ to **$108.9^\\circ$** (with $\\ce{O-H} = 96\\text{ pm}$). Conversely, in **methoxymethane ($\\ce{CH3-O-CH3}$)**, steric repulsion between two bulky $\\ce{-CH3}$ groups overcomes lone-pair squeezing and **widens the $\\ce{C-O-C}$ angle cleanly ABOVE tetrahedral to $111.7^\\circ$**! Because dimethyl ether is bent, bond dipoles fail to cancel leaving net $\\mu \\approx 1.18\\text{ D}$.',
      diagrams: ['alc-functional-group-geometries'],
      diagramCaptions: {
        'alc-functional-group-geometries': 'Exact NCERT bond angles and C–O distances across Methanol, Phenol, and Dimethyl Ether.',
      },
      interactiveTool: 'functional-geometry-lab',
      rapidSummary: [
        'VSEPR clash order: **Methanol ($108.9^\\circ$) < Phenol ($109.0^\\circ$) < Tetrahedral ($109.5^\\circ$) < Dimethyl ether ($111.7^\\circ$)**!',
      ],
    },
    {
      id: 'mod-16-3-2',
      code: '3.2',
      title: 'Phenol $\\ce{C-O}$ Bond Shortening ($136\\text{ pm}$ vs $142\\text{ pm}$) via $+R$ Conjugation',
      shortTitle: 'Phenol 136 pm Bond',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whereas $\\ce{C-O}$ measures **$142\\text{ pm}$** in methanol and **$141\\text{ pm}$** in dimethyl ether, phenol compresses sharply to **$136\\text{ pm}$**! Two causes combine: **(1) $+R$ resonance** delocalises an oxygen lone pair into the aromatic $\\pi$-cloud imparting partial $\\ce{C=O+}$ double-bond character; **(2) the benzene carbon is $sp^2$-hybridised** ($33\\%$ $s$-character), holding bonding electrons tighter and shortening the $\\sigma$-bond. This explains why **phenols resist cleavage by $\\ce{HX}$, $\\ce{SOCl2}$, or hot $\\ce{HI}$**!',
      traps: [
        {
          id: 'trap-16-3-2',
          trap: 'Assuming ether $\\ce{C-O-C}$ bonds are linear ($180^\\circ$, zero dipole moment) or that phenol $\\ce{C-O}$ cleaves like an alcohol.',
          correction: 'Oxygen remains $sp^3$ bent (**$111.7^\\circ$**, $\\mu \\ne 0$) in ethers; phenol $\\ce{C-O}$ ($136\\text{ pm}$) has partial double-bond strength blocking mild nucleophilic displacement.',
        },
      ],
      rapidSummary: [
        'Short **$136\\text{ pm}$** aryl C–O explains both phenol inertness toward Lucas/$\\ce{HX}$ AND why anisole ($\\ce{Ar-O-CH3}$) + HI ALWAYS yields Phenol + $\\ce{CH3I}$!',
      ],
    },
  ],
  masterSummary: [
    'Two bulky methyl groups widen dimethyl ether C–O–C to 111.7°; oxygen lone pairs compress methanol C–O–H to 108.9°.',
    'Phenol C–O contracts to 136 pm due to sp² hybridisation plus +R partial double-bond character.',
  ],
  revisionChecklist: [
    'State exact NCERT bond lengths (142, 136, 141 pm) and angles (108.9°, 109.0°, 111.7°) across all three groups.',
  ],
};
