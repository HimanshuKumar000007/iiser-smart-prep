import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_ACTINOIDS: ChemTopicData = {
  id: 'ch5-topic-06',
  number: 6,
  title: 'The Actinoids',
  shortTitle: 'Actinoids (5f)',
  priority: 'High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '4 Modules (6.1–6.4)',
  syllabusCoverage: [
    'Series span Th(90)–Lr(103) following Ac(89), radioactivity & synthesis beyond Uranium',
    '5f¹⁻¹⁴ 6d⁰⁻² 7s² configurations, early 6d occupancy (Ac, Th, Pa, U, Np, Cm) & relativistic Lr 7p¹',
    'Wide oxidation states (+3 to +7 at Np/Pu), linear actinyl cations (UO₂²⁺) & complexation power',
    'Actinoid contraction & comprehensive side-by-side comparison between Lanthanoids (4f) and Actinoids (5f)',
  ],
  overviewSummary:
    'Explains why spatially diffuse 5f orbitals produce wide variable oxidation states (+3 to +7), actinyl oxocations, greater complex formation, sharper contraction, and a crisp contrast against the 4f lanthanoids.',
  modules: [
    {
      id: 'mod-5-6-1',
      code: '6.1',
      title: 'Series Span, Radioactivity & $5f$ Electronic Configurations (Including $\\text{Th}, \\text{Cm}, \\text{Lr}$)',
      shortTitle: '5f Configurations',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Comprising the 14 radioactive elements from **Thorium ($Z=90$) to Lawrencium ($Z=103$)** following **Actinium ($Z=89$)**, actinoid ground states reflect near-degeneracy of **$5f$, $6d$, and $7s$** — making the first half rich in $6d^1/6d^2$ electrons and terminating with **relativistic $\\text{Lr} = [\\text{Rn}]\\,5f^{14}7s^2 7p^1$**.',
      interactiveTool: 'actinoid-comparator-lab',
      tables: [
        {
          title: 'Key Actinoid Ground-State Configurations & Trivalent Ions ($[\\text{Rn}]$ core)',
          headers: ['Element (Z)', 'Neutral Ground State', '$\\text{An}^{3+}$ / Dominant Ion', 'Distinguishing Fact'],
          rows: [
            { cells: ['$\\text{Ac}\\;(89)$', '$6d^1 7s^2$', '$5f^0$ ($+3$)', 'Only $+3$; non-f transition anchor'] },
            { cells: ['$\\mathbf{Th\\;(90)}$', '$\\mathbf{6d^2 7s^2}$ ($5f^0$!)', '$\\text{Th}^{4+}$ ($[\\text{Rn}]$, $+4$)', '**NO $5f$ electron in neutral Thorium atom!**'] },
            { cells: ['$\\text{Pa}\\;(91),\\;\\mathbf{U\\;(92)}$', '$5f^2 6d^1 7s^2$, $\\mathbf{5f^3 6d^1 7s^2}$', '$+5$ (Pa), $+6$ ($\\ce{UO2^2+}$)', 'Heavy natural radioactive fuels ($\\text{Th}, \\text{U}$)'] },
            { cells: ['$\\text{Np}\\;(93),\\;\\text{Pu}\\;(94)$', '$5f^4 6d^1 7s^2$, $5f^6 7s^2$', 'Up to **$+7$** ($\\text{NpO}_5^{3-}$)', 'Peak oxidation-state richness in actinoids'] },
            { cells: ['$\\mathbf{Cm\\;(96)}$', '$\\mathbf{5f^7 6d^1 7s^2}$', '$5f^7$ ($+3$)', 'Parallel to **Gd**: retains half-filled $5f^7$'] },
            { cells: ['$\\text{No}\\;(102)$', '$5f^{14} 7s^2$', '$+2, +3$ ($\\text{No}^{2+}$ stable!)', '**Closed $5f^{14}$ actually stabilizes aqueous $\\ce{No^2+}$!**'] },
            { cells: ['$\\mathbf{Lr\\;(103)}$', '$\\mathbf{5f^{14} 7s^2 7p^1}$', '$5f^{14}$ ($+3$)', '**Relativistic $7p^1$ instead of $6d^1$** (IAT highlight)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-6-1',
          trap: 'Writing neutral Thorium ($Z=90$) as $5f^1 6d^1 7s^2$ or Lawrencium ($Z=103$) as $5f^{14} 6d^1 7s^2$.',
          correction: '**Th(90)** has zero $5f$ electrons ($[\\text{Rn}]\\,6d^2 7s^2$), and **Lr(103)** uses a relativistically stabilized **$7p^1$** orbital ($[\\text{Rn}]\\,5f^{14} 7s^2 7p^1$)! Notice elements beyond $\\text{U}(92)$ (**Np–Lr**) are **transuranic** artificial elements.',
        },
      ],
      rapidSummary: [
        'ALL actinoids are radioactive; only Th and U occur naturally in appreciable quantities (Ac, Pa trace; Np–Lr synthetic/transuranic).',
        'Memorize Th (6d² 7s²), U (5f³ 6d¹ 7s²), Cm (5f⁷ 6d¹ 7s²), and Lr (5f¹⁴ 7s² 7p¹).',
      ],
    },
    {
      id: 'mod-5-6-2',
      code: '6.2',
      title: 'Why Actinoids Span $+3$ to $+7$ States & Form Linear Actinyl Ions ($\\ce{UO2^2+}$)',
      shortTitle: 'Wide Ox States (+3..+7)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Whereas $4f$ electrons sit deeply buried inside $5s^2 5p^6$, early actinoid **$5f, 6d,$ and $7s$ orbitals have almost identical energies and larger radial reach** — allowing ALL valence electrons (up to 7 in $\\text{Np, Pu}$) to participate cleanly in covalent bonding.',
      keyPoints: [
        {
          id: 'kp-5-6-2a',
          text: '**Across-Series Oxidation Pyramid:** Peaks in the middle at **Np and Pu ($+7$ max established state)**, with **$+3$ steadily taking over after $\\text{Am}(95)$** as rising $Z_{\\text{eff}}$ pulls $5f$ orbitals deeper into the core (resembling lanthanoids!).',
        },
        {
          id: 'kp-5-6-2b',
          text: '**Linear Dioxocations:** High states ($+5, +6$) exist in water as extraordinarily stable **linear $[\\text{O=An=O}]^{n+}$ cations** ($\\ce{UO2^2+}$, $\\ce{NpO2^2+}$, $\\ce{PuO2^2+}$, $\\ce{UO2+}$) stabilized by strong $5f\\text{–O}(2p)$ multiple $\\pi$-bonding!',
        },
      ],
      rapidSummary: [
        'Comparable 5f ≈ 6d ≈ 7s energies unlock +4(Th), +5(Pa), +6(U), and up to +7(Np, Pu) — after Am, +3 dominates.',
        'Uranyl UO₂²⁺ is strictly linear [O=U=O]²⁺ (very common in aqueous U(VI) chemistry).',
      ],
    },
    {
      id: 'mod-5-6-3',
      code: '6.3',
      title: 'Actinoid Contraction, Chemical Reactivity & Strong Complexation',
      shortTitle: 'Actinoid Contraction',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because **$5f$ electrons shield nuclear charge even MORE poorly than $4f$ electrons**, successive addition across $\\text{Ac} \\to \\text{Lr}$ produces a **stronger Actinoid Contraction** from element to element, driving high charge density and **far stronger complex formation** than lanthanoids.',
      keyPoints: [
        {
          id: 'kp-5-6-3a',
          text: '**Why 5f Shields Worse Than 4f:** $5f$ orbitals possess a radial node plus three angular nodes and extend more diffusely, leaving outer valence electrons even more exposed to each $+1$ nuclear step.',
        },
        {
          id: 'kp-5-6-3b',
          text: '**High Reactivity & Amphoteric Protection:** Finely divided actinoids ignite rapidly, boil water to yield oxides/hydrides, dissolve in $\\text{HCl}$ releasing $\\ce{H2}$, yet **$\\text{HNO}_3$ renders them passive** (forming a protective oxide skin), while $\\text{OH}^-$ triggers practically no attack!',
        },
      ],
      rapidSummary: [
        'Actinoid contraction > Lanthanoid contraction because 5f shielding is even weaker than 4f.',
        'Actinoids form complexes (even with simple halides Cl⁻ and π-ligands) far more strongly than lanthanoids.',
      ],
    },
    {
      id: 'mod-5-6-4',
      code: '6.4',
      title: 'Master Comparison Matrix: Lanthanoids ($4f$) vs Actinoids ($5f$)',
      shortTitle: '4f vs 5f Matrix',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Exam questions frequently test side-by-side distinctions between $4f$ and $5f$ behaviour — centered on **radial shielding, oxidation state width, oxocation formation, basicity, magnetism, and radioactivity**.',
      diagrams: ['actinoid-vs-lanthanoid-catalysis'],
      tables: [
        {
          title: 'Complete Side-by-Side Comparison: Lanthanoids (4f) vs Actinoids (5f)',
          headers: ['Property / Feature', 'Lanthanoids ($4f$)', 'Actinoids ($5f$)'],
          rows: [
            { cells: ['Oxidation States', 'Dominantly **$+3$** (limited $+2/+4$: $\\text{Ce}^{4+}, \\text{Eu}^{2+}, \\text{Yb}^{2+}$)', '**$+3$ PLUS $+4, +5, +6, +7$** (narrow $5f/6d/7s$ gap)'] },
            { cells: ['Oxocations', 'Do **NOT** form stable oxocations in water', 'Readily form stable **$\\ce{UO2^2+}, \\ce{PuO2^2+}, \\ce{UO2+}$**'] },
            { cells: ['Contraction Strength', 'Substantial ($\\sim 17\\text{ pm}$ over series)', '**Even stronger** step-by-step contraction ($5f$ worse shielding)'] },
            { cells: ['Complex Tendency', 'Weak/moderate (mostly hard O-donors)', '**Much stronger** (higher charge $+4/+6$ & $5f$ covalency)'] },
            { cells: ['Hydroxide Basicity', 'Less basic overall ($\\text{La(OH)}_3 \\to \\text{Lu(OH)}_3$)', '**More basic** (for matching $+3$ oxidation state)'] },
            { cells: ['Magnetic Behaviour', 'Easier to interpret ($4f$ decoupled; spin+orbital)', 'Complex (large crystal-field & strong spin–orbit coupling)'] },
            { cells: ['Colour & $f\\text{–}f$ Bands', 'Sharp, narrow, weak pale colours ($\\text{La}^{3+}/\\text{Lu}^{3+}$ colourless)', 'Deeply coloured ions (broader, $10\\times$ stronger $5f$–$6d$ bands)'] },
            { cells: ['Radioactivity', 'All non-radioactive **EXCEPT Promethium ($\\text{Pm}, 61$)**', '**ALL 15 members strictly radioactive**'] },
          ],
        },
      ],
      rapidSummary: [
        'Memory triad for Actinoids over Lanthanoids: Wider ox states (+3..+7) · Greater complexation · Linear oxocations (UO₂²⁺) · All radioactive.',
        'Hydroxides of An³⁺ are MORE basic than hydroxides of Ln³⁺.',
      ],
    },
  ],
  masterSummary: [
    '5f, 6d, and 7s closeness yields wide oxidation states (+3 to +7 at Np/Pu), actinyl oxocations UO₂²⁺, and heavy complexation.',
    'All actinoids are radioactive; only Th (6d² 7s²) and U occur naturally in large deposits (Lr finishes at relativistic 7p¹).',
    'Actinoid contraction exceeds lanthanoid contraction per element because 5f shields even less effectively than 4f.',
  ],
  revisionChecklist: [
    'Write configurations for Ac, Th, U, Cm, No, and Lr without error.',
    'Explain why +6/+7 states disappear late in the actinoid series (post-Am).',
    'Recite all 8 contrast axes between 4f Lanthanoids and 5f Actinoids.',
  ],
};
