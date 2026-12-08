import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_PREP_HALOARENES: ChemTopicData = {
  id: 'ch15-topic-05',
  number: 5,
  title: 'Methods of Preparation of Haloarenes',
  shortTitle: 'Prep Haloarenes',
  priority: 'Very High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (5.1–5.3)',
  syllabusCoverage: [
    'Direct Electrophilic Halogenation ($\\ce{Cl2/Br2 + FeX3}$, Dark) vs Side-Chain UV Chlorination on Toluene',
    'Iodination Reversibility ($\\ce{I2 + HIO3/HNO3}$) & Why Direct Fluorination Is Avoided',
    'Diazotisation + Sandmeyer ($\\ce{Cu2Cl2/Cu2Br2}$), Gattermann ($\\ce{Cu/HX}$), KI Aryl Iodide & Balz–Schiemann ($\\ce{ArF}$)',
  ],
  overviewSummary:
    'Contrasts dark Lewis-acid ring halogenation against hot/UV benzylic radical substitution on arenes, and covers diazonium salt routes unlocking pure Ar–Cl, Ar–Br, Ar–I, and Ar–F.',
  modules: [
    {
      id: 'mod-15-5-1',
      code: '5.1',
      title: 'Direct Electrophilic Ring Halogenation vs Side-Chain Benzylic Attack',
      shortTitle: 'EAS vs Side-Chain',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Toluene ($\\ce{C6H5CH3}$) cleanly separates two competing mechanisms by conditions: in **darkness with cold anhydrous $\\ce{FeCl3}$ / $\\ce{Fe}$** electrophilic substitution places chlorine at **ortho and para** ring positions ($o$- and $p$-chlorotoluene, easily separated due to wide melting-point contrast!). Under **boiling sunlight / UV without catalyst**, free-radical halogenation attacks the **methyl side chain** stepwise: benzyl chloride $\\to$ benzal chloride $\\to$ benzotrichloride! Meanwhile direct **ring iodination is reversible** and needs an oxidising acid ($\\ce{HNO3}$ or $\\ce{HIO3}$) to destroy $\\ce{HI}$. Direct $\\ce{F2}$ destroys the ring violently.',
      chemicalEquations: [
        {
          id: 'eq-15-5-1',
          title: 'Toluene Electrophilic Ring vs Radical Side-Chain Switch',
          ce: 'C6H5CH3 + Cl2 ->[\\text{Fe / dark, 298 K}] o\\text{-}ClC6H4CH3 + p\\text{-}ClC6H4CH3',
          note: 'Contrast UV / 383 K without Lewis acid: C6H5CH3 -> C6H5CH2Cl (benzyl) -> C6H5CHCl2 (benzal) -> C6H5CCl3 (benzo)!',
        },
        {
          id: 'eq-15-5-1b',
          title: 'Oxidative Direct Aryl Iodination',
          ce: 'C6H6 + I2 <=> C6H5I + HI; \\qquad 5HI + HIO3 -> 3I2 + 3H2O',
          note: 'Destroying HI with HIO3 or HNO3 pulls equilibrium cleanly right.',
        },
      ],
      traps: [
        {
          id: 'trap-15-5-1',
          trap: 'Writing *p*-chlorotoluene when toluene is treated with $\\ce{Cl2/h\\nu}$ (or UV light) instead of $\\ce{FeCl3}$ dark.',
          correction: '**Light/UV or heat** generates $\\ce{Cl^.}$ radicals producing **benzyl chloride ($\\ce{PhCH2Cl}$)**; only **dark Lewis acid ($\\ce{FeCl3}$)** drives ring EAS!',
        },
      ],
      rapidSummary: [
        '**Dark + $\\ce{Fe}$**: $o/p$-halotoluene (EAS); **UV / $383\\text{ K}$**: benzyl $\\to$ benzal $\\to$ benzotrichloride (radical)!',
      ],
    },
    {
      id: 'mod-15-5-2',
      code: '5.2',
      title: 'Diazotisation, Sandmeyer & Gattermann Syntheses ($\\ce{Ar-Cl}$, $\\ce{Ar-Br}$)',
      shortTitle: 'Sandmeyer & Gattermann',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Primary aromatic amines (aniline) dissolve in cold aqueous mineral acid ($\\ce{NaNO2 + HX}$ at **$273–278\\text{ K}$**, ice bath!) to form benzene **diazonium halide ($\\ce{Ar-N2+X-}$)**. Mixing fresh cold diazonium chloride with **cuprous chloride ($\\ce{Cu2Cl2}$) / $\\ce{HCl}$** or **cuprous bromide ($\\ce{Cu2Br2}$) / $\\ce{HBr}$** evolves $\\ce{N2(g)}$ cleanly — the **Sandmeyer reaction**! Replacing cuprous salt with **copper powder + $\\ce{HX}$** gives the **Gattermann modification** (often slightly lower yield).',
      chemicalEquations: [
        {
          id: 'eq-15-5-2',
          title: 'Diazotisation Followed by Sandmeyer Displacement',
          ce: 'Ar-NH2 + NaNO2 + 2HX ->[\\text{273-278 K}] Ar-N2+X- ->[\\text{Cu2X2 / HX}] Ar-X + N2 ^',
          note: 'Temperature above 283 K hydrolyses diazonium ions rapidly into phenols (PhOH) with N2 loss.',
        },
      ],
      rapidSummary: [
        'Keep diazotisation strictly ice-cold (**$273–278\\text{ K}$**); **Sandmeyer** uses $\\ce{Cu2X2}$ while **Gattermann** uses metallic $\\ce{Cu}$ powder + $\\ce{HX}$.',
      ],
    },
    {
      id: 'mod-15-5-3',
      code: '5.3',
      title: 'Aryl Iodides (Warm KI) & Aryl Fluorides (Balz–Schiemann)',
      shortTitle: 'Ar–I & Balz–Schiemann',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Iodobenzene ($\\ce{Ar-I}$)** needs NO copper catalyst: simply warming the aqueous diazonium salt with **potassium iodide ($\\ce{KI}$) solution** releases $\\ce{N2}$ briskly leaving pure iodobenzene! For **fluorobenzene ($\\ce{Ar-F}$)**, direct fluorination fails and Sandmeyer CuF is unstable, so the **Balz–Schiemann reaction** precipitates insoluble **benzenediazonium tetrafluoroborate ($\\ce{Ar-N2+BF4-}$)** with $\\ce{HBF4}$ and heats the dry salt cleanly liberating $\\ce{Ar-F + N2 ^ + BF3 ^}$.',
      chemicalEquations: [
        {
          id: 'eq-15-5-3',
          title: 'Warm KI Substitution & Balz–Schiemann Fluorination',
          ce: 'Ar-N2+Cl- + KI ->[\\Delta] Ar-I + KCl + N2 ^; \\qquad Ar-N2+Cl- + HBF4 -> Ar-N2+BF4- ->[\\Delta] Ar-F + BF3 ^ + N2 ^',
        },
      ],
      tables: [
        {
          title: 'Diazonium Conversion Toolbox at a Glance',
          headers: ['Target Haloarene', 'Reagent on $\\ce{Ar-N2+Cl-}$', 'Named Reaction / Condition'],
          rows: [
            { cells: ['$\\ce{Ar-Cl}$, $\\ce{Ar-Br}$', '$\\ce{Cu2Cl2/HCl}$, $\\ce{Cu2Br2/HBr}$', 'Sandmeyer Reaction (radical-ion single electron transfer)'] },
            { cells: ['$\\ce{Ar-Cl}$, $\\ce{Ar-Br}$', '$\\ce{Cu\\;powder / HX}$', 'Gattermann Reaction'] },
            { cells: ['$\\ce{Ar-I}$', 'Warm aqueous $\\ce{KI}$', 'Direct iodide displacement (No Cu salt needed!)'] },
            { cells: ['$\\ce{Ar-F}$', '$\\ce{HBF4}$, filter, dry heat ($\\Delta$)', 'Balz–Schiemann Reaction (only clean $\\ce{Ar-F}$ lab route)'] },
          ],
        },
      ],
      rapidSummary: [
        '**Warm $\\ce{KI}$** needs no Cu catalyst for $\\ce{Ar-I}$; **$\\ce{HBF4 / \\Delta}$ (Balz–Schiemann)** is the standard synthesis for $\\ce{Ar-F}$!',
      ],
    },
  ],
  masterSummary: [
    'Cold dark FeX₃ halogenates the benzene ring (o/p on toluene), while light/heat substitutes the benzylic CH₃ group.',
    'Benzene diazonium ions at 273–278 K act as the universal gateway: Sandmeyer (ArCl/ArBr), warm KI (ArI), and Balz–Schiemann HBF₄/Δ (ArF).',
  ],
  revisionChecklist: [
    'Distinguish reagent outcomes on toluene: FeCl₃/dark vs Cl₂/hν (383 K) vs excess Cl₂/AlCl₃/dark.',
    'Explain why keeping NaNO₂ + HCl at 273–278 K prevents unintended phenol formation.',
  ],
};
