import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_FISSION_REAGENTS_INTERMEDIATES: ChemTopicData = {
  id: 'ch13-topic-06',
  number: 6,
  title: 'Reaction Mechanisms: Bond Fission, Reagents & Reactive Intermediates',
  shortTitle: 'Fission & Intermediates',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (6.1–6.4)',
  syllabusCoverage: [
    'Substrate vs Attacking Reagent & Full-Headed vs Fish-Hook Curved Arrows',
    'Homolytic vs Heterolytic Bond Cleavage Conditions & Polarity Drivers',
    'Nucleophiles (Lewis Bases) vs Electrophiles (Lewis Acids) & Ambident Nu',
    'Carbocations, Carbanions & Free Radicals: Geometry, Hybridisation & Stability Order (+ Carbenes)',
  ],
  overviewSummary:
    'Establishes the two cleavage pathways of covalent carbon bonds, identifies electron-rich nucleophiles vs electron-deficient electrophiles, and maps hybridisation and stability trends across reactive intermediates.',
  modules: [
    {
      id: 'mod-13-6-1',
      code: '6.1',
      title: 'Substrate, Attacking Reagent & Curved-Arrow Cleavage',
      shortTitle: 'Bond Fission',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A covalent $\\ce{C-X}$ bond breaks cleanly in only two ways: **homolytic cleavage** returns one electron per atom ($\\ce{R-X -> R^{.} + ^{.}X}$, non-polar/UV/heat/peroxides, drawn with half-headed **fish-hook** arrows), while **heterolytic cleavage** hands both electrons to the more electronegative fragment ($\\ce{R-Br -> R^+ + Br^-}$, polar solvents, drawn with full double-headed arrows).',
      diagrams: ['org-fission-intermediates-stability'],
      diagramCaptions: {
        'org-fission-intermediates-stability': 'Homolytic radical split vs heterolytic ionic fission alongside 3°/2°/1° intermediate shapes and stability orders.',
      },
      keyPoints: [
        {
          id: 'kp-13-6-1a',
          text: '**Curved-Arrow Rule:** Reaction arrows ALWAYS begin at an **electron source** (lone pair or $\\pi$/$\\sigma$ bond) and point strictly toward an **electron sink** (never draw arrows from an electrophilic $+$ charge!).',
        },
        {
          id: 'kp-13-6-1b',
          text: 'The molecule supplying carbon to the newly formed bond is conventionally labelled the **substrate**, while the interacting partner is the **attacking reagent**.',
        },
      ],
      rapidSummary: [
        'HEPR helper for homolysis: **H**eat, **E**lectricity/light, **P**eroxides, **R**adicals (non-polar phase).',
      ],
    },
    {
      id: 'mod-13-6-2',
      code: '6.2',
      title: 'Nucleophiles vs Electrophiles & Neutral Lewis Traps',
      shortTitle: 'Nu vs E Reagents',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Nucleophiles ($\\text{Nu}:$)** are electron-rich **Lewis bases** carrying a lone pair or $\\pi$ bond (all anions plus neutral $\\ce{H2O, NH3, RNH2, ROH, alkenes}$). **Electrophiles ($\\text{E}^+$)** are electron-seeking **Lewis acids** with vacant orbitals or $\\delta^+$ centres (cations plus neutral incomplete-octet species like $\\ce{BF3, AlCl3, SO3, CO2}$ and carbocations).',
      tables: [
        {
          title: 'High-Yield Nucleophile vs Electrophile Classification Traps',
          headers: ['Species', 'Classification', 'Why Tricky on IAT Exams?'],
          rows: [
            { cells: ['$\\ce{NH4+},\\; \\ce{H3O+}$', '**Neither** (No empty valence orbital!)', 'Positive charge fooled students into calling octet-full ammonium an electrophile!'] },
            { cells: ['$\\ce{BF3, AlCl3, FeCl3}$', '**Neutral Electrophile**', 'Only 6 valence electrons on B/Al; vacant $2p/3p$ orbital accepts lone pair.'] },
            { cells: ['$\\ce{SO3, CO2, R2C=O}$', '**Neutral Electrophile**', 'Multiple bond polarisation creates $\\delta^+$ central S/C that shifts $\\pi$-electrons onto O.'] },
            { cells: ['$\\ce{CN-, NO2-}$', '**Ambident Nucleophiles**', 'Two donor sites ($\\ce{C/N}$ or $\\ce{O/N}$) yield nitrile vs isocyanide depending on mechanism.'] },
          ],
        },
      ],
      rapidSummary: [
        '$\\ce{NH4+}$ & $\\ce{Na+}$ are NOT electrophilic organic reagents (closed octets); $\\ce{BF3, AlCl3, :CCl2, SO3}$ ARE true neutral electrophiles!',
      ],
    },
    {
      id: 'mod-13-6-3',
      code: '6.3',
      title: 'Carbocations, Carbanions & Free Radicals: Structure vs Stability',
      shortTitle: 'Ionic & Radical Stability',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Carbocations ($\\ce{R+}$)** are **$sp^2$ trigonal planar ($120^\\circ$)** $6\\,e^-$ electrophiles stabilised by $+I$, hyperconjugation, and $+R$ ($3^\\circ > 2^\\circ > 1^\\circ > \\ce{CH3+}$). **Alkyl free radicals ($\\ce{R^{.}}$)** ($7\\,e^-$) follow the exact same order ($3^\\circ > 2^\\circ > 1^\\circ > \\ce{CH3^{.}}$). **Carbanions ($\\ce{R-}$)** ($8\\,e^-$, $sp^3$ pyramidal) flip cleanly opposite (**$\\ce{CH3- > 1^\\circ > 2^\\circ > 3^\\circ}$**)!',
      keyPoints: [
        {
          id: 'kp-13-6-3a',
          text: '**Resonance Dominates Simple Alkyl Substitution:** Benzyl ($\\ce{PhCH2+}$) and allyl ($\\ce{CH2=CH-CH2+}$) cations outrank $1^\\circ$/$2^\\circ$ alkyl cations; **$\\ce{Ph3C+} > \\ce{Ph2CH+} > (\\ce{CH3})_3\\ce{C+} \\approx \\ce{PhCH2+}$**!',
        },
        {
          id: 'kp-13-6-3b',
          text: '**Carbocation Rearrangement:** Whenever a less stable $1^\\circ$/$2^\\circ$ carbocation sits next to a $3^\\circ$/$\\pi$/ring-strained carbon, fast **1,2-hydride ($\\ce{H-}$)** or **1,2-methyl/ring-expansion shift** converts it irreversibly to the more stable ion!',
          isExtension: true,
        },
        {
          id: 'kp-13-6-3c',
          text: '**Bredt’s Rule Exception:** Bridgehead carbons in small bicyclic cages cannot flatten into $sp^2$ geometry, making bridgehead carbocations/alkenes explosively unstable.',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Carbocation & radical: $3^\\circ > 2^\\circ > 1^\\circ > \\text{methyl}$; Carbanion: $\\text{methyl} > 1^\\circ > 2^\\circ > 3^\\circ$ and $sp > sp^2 > sp^3$!',
      ],
    },
    {
      id: 'mod-13-6-4',
      code: '6.4',
      title: 'Carbenes ($\\ce{:CR2}$) — Singlet vs Triplet Architecture (Extension)',
      shortTitle: 'Carbenes Overview',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        '**Carbenes** ($\\ce{:CH2, :CCl2}$) are divalent, electrically neutral, sextet carbon intermediates acting as electrophiles (e.g., Reimer–Tiemann dichlorocarbene $\\ce{:CCl2}$). They adopt either a **singlet** ($sp^2$ bent, spin-paired lone pair + empty $p$) or **triplet** ($sp$ linear/bent, two parallel $e^-$ in orthogonal $p$ orbitals, lower Hund’s energy).',
      keyPoints: [
        {
          id: 'kp-13-6-4a',
          text: 'Free $\\ce{:CH2}$ prefers a **triplet** ground state (less $e^-$-$e^-$ repulsion), whereas **$\\ce{:CCl2}$ / $\\ce{:CF2}$** prefers a **singlet** state via halogen $p\\pi$-$p\\pi$ lone-pair backbonding!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        '$\\ce{:CCl2}$ is a **neutral electrophile** generated from $\\ce{CHCl3 + OH-}$ in Reimer–Tiemann / carbylamine reactions.',
      ],
    },
  ],
  masterSummary: [
    'Heterolysis dominates in polar media yielding R⁺/R⁻; homolysis dominates under heat/UV/peroxide giving R•.',
    'Carbocation rearrangement via 1,2-H⁻/R⁻ shifts always seeks lower potential energy ($1^\\circ \\to 2^\\circ / 3^\\circ / \\text{benzylic}$).',
    '$sp$ carbanion ($\\ce{HC#C-}$) > $sp^2$ > $sp^3$ carbanion because 50% $s$-character hugs negative charge tightest.',
  ],
  revisionChecklist: [
    'Classify every species in $\\ce{BF3, AlCl3, NH4+, SO3, :CCl2, CH3NH2, CN-}$ as E⁺, Nu⁻, or neither.',
    'Explain why cyclopropenyl cation ($\\ce{C3H3+}$, $2\\pi$ aromatic) is ultra-stable despite angle strain.',
  ],
};
