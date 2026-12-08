import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_ALKYNES: ChemTopicData = {
  id: 'ch14-topic-04',
  number: 4,
  title: 'Alkynes — Terminal Acidity, Additions & Polymerisation',
  shortTitle: 'Alkynes',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (4.1–4.4)',
  syllabusCoverage: [
    'Linear $sp$ Structure (`120 pm`), Industrial Calcium Carbide ($\\ce{CaC2}$) Route & Double Dehydrohalogenation',
    'Acidic Terminal $\\ce{#C-H}$ Character ($\\ce{HC#CH > CH2=CH2 > CH3-CH3}$) & $\\ce{Ag+/Cu+}$ Acetylide Tests',
    'Alkyne Additions ($\\ce{H2}$, $\\ce{X2}$, $\\ce{HX}$) & Kucherov Hydration ($\\ce{Hg^{2+}/H+}$ Keto–Enol Shift)',
    'Linear Polymerisation (Polyacetylene) & Cyclic Iron-Tube Trimerisation ($\\to$ Benzene / Mesitylene)',
  ],
  overviewSummary:
    'Explains why 50% s-character turns terminal alkynes weakly acidic (enabling Ag⁺/Cu⁺ differentiation tests), Kucherov ketone vs aldehyde hydration, and aliphatic-to-aromatic cyclic trimerisation.',
  modules: [
    {
      id: 'mod-14-4-1',
      code: '4.1',
      title: 'Triple-Bond Architecture, Calcium Carbide & Double Elimination',
      shortTitle: 'Preparations & Shapes',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each triply bonded carbon employs **$sp$ hybridisation ($180^\\circ$ linear, $\\ce{C#C}$ bond length $120\\text{ pm}$, $823\\text{ kJ mol}^{-1}$)** built from **$1\\,\\sigma + 2\\,\\pi$** cylindrical electron clouds. Industrially, heating limestone ($\\ce{CaCO3}$) $\\to$ $\\ce{CaO}$ + coke at electric-arc heat makes **$\\ce{CaC2}$**, which hydrolyses smoothly into **ethyne**; in the lab, **vicinal or geminal dihalides** undergo stepwise double dehydrohalogenation ($\\ce{alc. KOH -> NaNH2}$)!',
      chemicalEquations: [
        {
          id: 'eq-14-4-1',
          title: 'Industrial CaC₂ Hydrolysis & 2-Step Vic-Dibromide Elimination',
          ce: 'CaC2 + 2H2O -> Ca(OH)2 + HC#CH; \\qquad CH2Br-CH2Br ->[\\text{alc. KOH}] CH2=CHBr ->[NaNH2] HC#CH',
          note: 'Alcoholic KOH stops predominantly at stubborn vinyl bromide (partial C=Br double-bond character!), requiring stronger base NaNH2 for Step 2!',
        },
      ],
      rapidSummary: [
        'Use **$\\ce{alc. KOH}$** first then stronger **$\\ce{NaNH2}$** to eliminate sluggish vinyl halide into alkyne!',
      ],
    },
    {
      id: 'mod-14-4-2',
      code: '4.2',
      title: 'Acidic Character of Terminal Alkynes & Diagnostic Spot Tests',
      shortTitle: 'Alkyne Acidity',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Holding **$50\\%\\,s$-character**, an $sp$ carbon pulls the $\\ce{#C-H}$ pair closest to its nucleus (**EN $\\approx 3.25\\text{–}3.29$, exceeding neutral $sp^3$ nitrogen’s $3.04$**). Thus terminal alkynes liberate **$\\ce{H2}$ gas with metallic $\\ce{Na}$ or $\\ce{NaNH2}$** ($\\ce{HC#CH > CH2=CH2 > CH3-CH3}$) and immediately precipitate metal acetylides with **ammoniacal $\\ce{AgNO3}$ (white ppt)** and **ammoniacal $\\ce{Cu2Cl2}$ (red ppt)**!',
      diagrams: ['hc-alkyne-acidity-kucherov-ring'],
      diagramCaptions: {
        'hc-alkyne-acidity-kucherov-ring': 'Terminal sp C–H acidity tests, Kucherov Hg²⁺/H⁺ hydration products, and 873 K red-hot Fe cyclic trimerisation.',
      },
      interactiveTool: 'alkyne-reagent-pathway-lab',
      keyPoints: [
        {
          id: 'kp-14-4-2a',
          text: '**Acidity Sequence Trap ($\\ce{H2O}$ vs $\\ce{HC#CH}$ vs $\\ce{NH3}$):** Since $pK_a$: $\\ce{H2O} (15.7) < \\ce{ROH} (16\\text{–}18) < \\ce{HC#CH} (25) < \\ce{NH3} (38) < \\ce{C2H4} (44) < \\ce{C2H6} (50)$, **sodamide ($\\ce{NH2-}$) deprotonates ethyne cleanly, whereas $\\ce{OH-}$ does NOT!**',
        },
        {
          id: 'kp-14-4-2b',
          text: '**Internal Alkynes Fail:** **But-2-yne** ($\\ce{CH3-C#C-CH3}$) has **no terminal $\\ce{#C-H}$**, so it fails **Na**, **$\\ce{NaNH2}$**, **Tollens $\\ce{[Ag(NH3)2]+}$**, and **$\\ce{Cu2Cl2/NH4OH}$** (separating but-1-yne cleanly from but-2-yne!).',
        },
      ],
      rapidSummary: [
        'Relative acidity: $\\ce{H2O > ROH > HC#CH > NH3 > CH2=CH2 > CH3-CH3}$! Check for **terminal** `$\\equiv\\text{C–H}$` first.',
      ],
    },
    {
      id: 'mod-14-4-3',
      code: '4.3',
      title: 'Stepwise Additions & Kucherov Hydration ($\\ce{Hg^{2+}/H+}$)',
      shortTitle: 'Kucherov Hydration',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Adding **$\\ce{H2O}$ across alkynes with catalytic $\\ce{HgSO4 / dil. H2SO4}$ at $333\\text{ K}$** initially obeys Markovnikov regioselectivity to give an unstable **enol** ($\\ce{-C(OH)=CH-}$), which rapidly tautomerises into a carbonyl! **Ethyne is the ONLY alkyne yielding an aldehyde (ethanal)**; every terminal or internal alkyne with $\\ge 3\\text{ C}$ gives a **ketone**!',
      chemicalEquations: [
        {
          id: 'eq-14-4-3',
          title: 'Kucherov Hydration: Ethanal vs Propanone',
          ce: 'HC#CH + H2O ->[Hg^{2+}/H^+, 333\\text{ K}] [CH2=CH-OH] -> CH3-CHO; \\qquad CH3-C#CH + H2O ->[Hg^{2+}/H^+] CH3-CO-CH3',
          note: 'Additions of HX (2 eq) cleanly form gem-dihalides (e.g. CH3CHBr2, 1,1-dibromoethane) by Markovnikov stabilization via Br lone-pair +R!',
        },
      ],
      rapidSummary: [
        'Propyne + $\\ce{Hg^{2+}/H+}$ gives **propanone** (NOT propanal!); Ethyne + $\\ce{2 HBr}$ gives **1,1-dibromoethane** (geminal!).',
      ],
    },
    {
      id: 'mod-14-4-4',
      code: '4.4',
      title: 'Linear Polyacetylene vs Red-Hot Iron Cyclic Trimerisation',
      shortTitle: 'Cyclic Trimerisation',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Controlled linear polymerisation of ethyne generates **polyacetylene** ($\\ce{-[CH=CH-CH=CH]_n-}$), whose thin films conduct electricity when doped (electrode plastics). Passing ethyne vapour through a **red-hot iron tube at $873\\text{ K}$** snaps three molecules cyclically into **benzene ($\\ce{C6H6}$)** — bridging aliphatic chemistry straight into aromatics!',
      keyPoints: [
        {
          id: 'kp-14-4-4a',
          text: 'Passing **propyne** ($\\ce{CH3-C#CH}$) through red-hot iron at $873\\text{ K}$ yields symmetric **1,3,5-trimethylbenzene (mesitylene)**; **but-2-yne** yields **hexamethylbenzene**!',
        },
      ],
      rapidSummary: [
        '$3\\;\\ce{HC#CH ->[\\text{red-hot Fe, }873\\text{ K}] C6H6}$; Propyne $\\to$ **Mesitylene** (1,3,5-trimethylbenzene).',
      ],
    },
  ],
  masterSummary: [
    'Ammoniacal $\\ce{AgNO3}$ (white) & $\\ce{Cu2Cl2}$ (red) distinguish terminal alkynes ($R-C\\equiv C-H$) from internal alkynes & alkenes.',
    'Kucherov hydration ($\\ce{Hg^{2+}/H+}$ at $333\\text{ K}$) turns ethyne into ethanal, and all $\\ge 3\\text{ C}$ terminal alkynes into ketones.',
    'Red-hot Fe ($873\\text{ K}$) trimerises 3 alkynes directly into aromatic benzene rings.',
  ],
  revisionChecklist: [
    'Verify why $\\ce{H2O}$ is stronger acid than ethyne ($\\ce{NaOH}$ fails to deprotonate $\\ce{C2H2}$ cleanly whereas $\\ce{NaNH2}$ succeeds).',
  ],
};
