import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_ISOMERISM: ChemTopicData = {
  id: 'ch13-topic-05',
  number: 5,
  title: 'Isomerism — Structural & Stereoisomerism Foundations',
  shortTitle: 'Isomerism',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '5 Modules (5.1–5.5)',
  syllabusCoverage: [
    'Structural Isomers: Chain, Position, Functional Group, Metamerism & Ring–Chain',
    'Keto–Enol Tautomerism ($\\alpha$-H Migration, Resonance vs Equilibrium & Enol % Drivers)',
    'Geometrical Isomerism ($cis/trans$ & CIP $E/Z$ Priority Rules, Dipole & Melting Points)',
    'Optical Isomerism: Chiral Centres, Enantiomers, Diastereomers, Racemic & Meso Traps',
    'Conformational Analysis: Ethane Staggered vs Eclipsed Energy & Torsional Strain',
  ],
  overviewSummary:
    'Distinguishes connectivity isomers (chain, position, functional, metamerism, ring–chain), keto–enol tautomerism, geometrical CIP E/Z stereochemistry, optical chirality/meso symmetry, and conformational barriers.',
  modules: [
    {
      id: 'mod-13-5-1',
      code: '5.1',
      title: 'Structural Isomerism: Chain, Position, Functional & Metamerism',
      shortTitle: 'Structural Types',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Structural (constitutional) isomers** share the exact molecular formula yet differ in **atom-to-atom bonding connectivity**. **Chain isomers** modify the parent carbon skeleton; **position isomers** shift substituents/multiple bonds on the same skeleton; **metamers** shift alkyl chain lengths flanking a **polyvalent** functional bridge ($\\ce{-O-, -S-, -NH-, -CO-, -COO-}$).',
      tables: [
        {
          title: 'Five Classical Structural Isomer Subclasses',
          headers: ['Type', 'Key Difference', 'Classic NCERT Pair'],
          rows: [
            { cells: ['Chain', 'Carbon skeleton length/branching', 'Butane vs 2-Methylpropane'] },
            { cells: ['Position', 'Location of FG / double bond on same chain', 'Propan-1-ol vs Propan-2-ol'] },
            { cells: ['Functional Group', 'Different chemical FG family ($1^\\circ/2^\\circ/3^\\circ$ amines!)', 'Ethanol vs Methoxymethane; $\\ce{RCHO}$ vs $\\ce{R2CO}$'] },
            { cells: ['Metamerism', 'Unequal alkyl chains on polyvalent bridge', 'Methoxypropane vs Ethoxyethane'] },
            { cells: ['Ring–Chain', 'Open unsaturated vs cyclic chain (same IHD)', 'Propene vs Cyclopropane ($\\ce{C3H6}$)'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-13-5-1',
          trap: 'Calling primary ($\\ce{-NH2}$), secondary ($\\ce{-NH-}$), and tertiary ($\\ce{-N<}$) amines position isomers.',
          correction: 'Because $1^\\circ$, $2^\\circ$, and $3^\\circ$ amines exhibit completely distinct chemical reactions (Hinsberg, $\\ce{HNO2}$), NCERT classifies them as **functional group isomers**!',
        },
      ],
      rapidSummary: [
        '$1^\\circ/2^\\circ/3^\\circ$ **alcohols** are Chain/Position isomers (`OH` unchanged); $1^\\circ/2^\\circ/3^\\circ$ **amines** are **Functional** isomers!',
      ],
    },
    {
      id: 'mod-13-5-2',
      code: '5.2',
      title: 'Keto–Enol Tautomerism & Enol Content Stability Rules',
      shortTitle: 'Tautomerism',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        '**Tautomers** are rapidly interconverting constitutional isomers existing in true dynamic equilibrium — most importantly **keto–enol** equilibrium involving an acidic **$\\alpha$-hydrogen** shift. **Tautomerism is NOT resonance**: atom positions (the $\\alpha$-H and $\\pi$-bond) physically relocate!',
      diagrams: ['org-isomerism-tautomerism-cip'],
      diagramCaptions: {
        'org-isomerism-tautomerism-cip': 'Structural vs stereoisomer branch chart highlighting keto-enol proton migration, CIP E/Z priority, and chiral vs meso forms.',
      },
      chemicalEquations: [
        {
          id: 'eq-13-5-2',
          title: 'Keto–Enol Dynamic Proton-Shift Equilibrium',
          ce: 'CH3-C(=O)-CH3 <=> CH3-C(OH)=CH2',
          note: 'Pure acetone sits >99.99% on the stronger C=O keto side, whereas acetylacetone flips to ~76% enol via conjugation + intramolecular H-bond.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-13-5-2a',
          text: '**Condition:** The molecule must carry at least one **$\\alpha$-H on an $sp^3$ carbon** adjacent to an electronegative multiple bond ($\\ce{C=O, C=N, N=O}$); benzaldehyde ($\\ce{Ph-CHO}$) and $2,2,4,4$-tetramethylpentan-3-one **do not** show keto–enol tautomerism.',
        },
        {
          id: 'kp-13-5-2b',
          text: '**Enol % Drivers:** $\\beta$-diketones (e.g., $\\ce{CH3COCH2COCH3}$) reach ~76%–85% enol via **conjugated $\\pi$-system + 6-membered intramolecular H-bonding**, while cyclohexane-2,4-dienone flips **100% into aromatic phenol**!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Tautomers move an atom (real isomers, separated energy wells); Resonance moves electrons only.',
      ],
    },
    {
      id: 'mod-13-5-3',
      code: '5.3',
      title: 'Geometrical Isomerism ($cis/trans$ vs CIP $E/Z$ Rules)',
      shortTitle: 'Geometrical & E/Z',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Restricted rotation about $\\ce{C=C}$, $\\ce{C=N}$, or small saturated rings splits isomers when **each double-bonded carbon carries two non-identical substituents** ($a \\ne b$ and $c \\ne d$). When four distinct groups prevent simple $cis/trans$ naming, **Cahn–Ingold–Prelog (CIP)** rules assign priorities by **atomic number ($Z$)**.',
      interactiveTool: 'isomerism-cip-classifier-lab',
      keyPoints: [
        {
          id: 'kp-13-5-3a',
          text: '**CIP Priority:** Higher atomic number directly attached to the alkene carbon wins ($\\ce{-I > -Br > -Cl > -SH > -OH > -NH2 > -CH3 > -D > -H}$). On tie, step outward to next highest-Z atom; double bonds split into phantom duplicate atoms.',
        },
        {
          id: 'kp-13-5-3b',
          text: '**Z vs E:** High-priority groups on the **same side** $\\implies (Z)$ (*Zusammen*); **opposite sides** $\\implies (E)$ (*Entgegen*). Usually $cis$-alkene has higher **bp** and **dipole moment $\\mu$**, while symmetrical $trans$-alkene packs tighter for a higher **melting point**.',
        },
      ],
      rapidSummary: [
        'Cycloalkenes smaller than **cyclooctene** cannot accommodate a stable $trans$ double bond due to ring strain.',
      ],
    },
    {
      id: 'mod-13-5-4',
      code: '5.4',
      title: 'Optical Isomerism: Chirality, Enantiomers, Diastereomers & Meso',
      shortTitle: 'Optical & Chirality',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'A carbon bonded to **four distinct groups** ($\\ce{Cabcd}$) is an asymmetric stereocentre. A molecule lacking any **plane ($\\sigma$)** or **centre ($i$)** of symmetry is **chiral** and exists as non-superimposable mirror images (**enantiomers**) that rotate plane-polarised light in equal magnitude and opposite directions.',
      keyPoints: [
        {
          id: 'kp-13-5-4a',
          text: '**Enantiomers:** Identical physical properties ($mp, bp$, density, refractive index) EXCEPT optical sign $(d/l)$ and reactivity with other chiral molecules/enzymes.',
        },
        {
          id: 'kp-13-5-4b',
          text: '**Diastereomers:** Stereoisomers that are **NOT mirror images** (e.g., *cis/trans* isomers or $(2R,3R)$ vs $(2R,3S)$-tartaric acid) — they have **different** $mp, bp$, and solubilities, enabling physical separation!',
        },
        {
          id: 'kp-13-5-4c',
          text: '**Meso vs Racemic Trap:** A **racemic mixture** ($50\\%\\,d + 50\\%\\,l$) is optically inactive by **external compensation**; a **meso compound** (like *meso*-tartaric acid) is a single molecule with $C^*$ centres made inactive by **internal symmetry plane ($\\sigma$)**!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Chirality depends on global symmetry absence ($\\sigma, i$), NOT merely having a chiral carbon ($meso$ has 2 $C^*$ yet is achiral!).',
      ],
    },
    {
      id: 'mod-13-5-5',
      code: '5.5',
      title: 'Conformational Isomers & Rotational Energy Landscapes',
      shortTitle: 'Conformational Isomers',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Rotation around a $\\ce{C-C}$ single bond keeps cylindrical $\\sigma$-overlap intact, rapidly cycling through infinite **conformations**. In ethane, the **staggered** form ($60^\\circ$ dihedral) minimizes electron-cloud repulsion (**torsional strain**), sitting **$12.5\\text{ kJ mol}^{-1}$** below the **eclipsed** barrier.',
      keyPoints: [
        {
          id: 'kp-13-5-5a',
          text: 'At room temperature ($k_B T \\approx 2.5\\text{ kJ mol}^{-1}$), the $12.5\\text{ kJ mol}^{-1}$ barrier is crossed millions of times per second, so ethane conformers **cannot** be bottled separately.',
        },
        {
          id: 'kp-13-5-5b',
          text: 'In *n*-butane ($\\ce{C2-C3}$), stability runs **Anti ($180^\\circ$) > Gauche ($60^\\circ$) > Partially eclipsed > Fully eclipsed ($0^\\circ$)**; ethylene glycol (`HOCH2-CH2OH`) unusually favours **Gauche** due to intramolecular H-bonding!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Ethane torsional gap = $12.5\\text{ kJ mol}^{-1}$; Ethylene glycol/2-fluoroethanol prefer Gauche over Anti via H-bond/gauche effect.',
      ],
    },
  ],
  masterSummary: [
    'Tautomerism shifts a proton dynamically (real equilibrium); Resonance shifts only π/lone-pair electrons.',
    'Alkene $Z/E$ assigns priority strictly by CIP atomic number ($Z$) at the first point of difference.',
    'Meso compounds are optically inactive by internal mirror symmetry; racemic mixtures by 50:50 external cancellation.',
  ],
  revisionChecklist: [
    'Verify CIP priority resolution for substituents like $\\ce{-CHO}$ vs $\\ce{-CH2OH}$ vs $\\ce{-CH(CH3)2}$.',
    'Predict whether a molecule shows enolisation (check $sp^3$ $\\alpha$-H, Bredt bridgehead exceptions!).',
  ],
};
