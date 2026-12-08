import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_CARBONYL_PREPS: ChemTopicData = {
  id: 'ch17-topic-02',
  number: 2,
  title: 'Methods of Preparation of Aldehydes and Ketones',
  shortTitle: 'Prep Aldehydes/Ketones',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (2.1–2.4)',
  syllabusCoverage: [
    'Shared Alcohol/Alkene/Alkyne Routes: PCC / $\\ce{Cu/573 K}$, Reductive Ozonolysis & Kucherov Hydration',
    'Aldehyde Exclusives: **Rosenmund** ($\\ce{Pd-BaSO4}$), **Stephen** ($\\ce{SnCl2/HCl}$) & **DIBAL-H** ($195\\text{ K}$ Nitrile/Ester Stop)',
    'Aromatic Aldehydes: **Etard** ($\\ce{CrO2Cl2}$), Chromic Anhydride ($\\ce{CrO3/Ac2O}$ Diacetate Lock) & **Gattermann–Koch**',
    'Ketone Exclusives: Acyl Chlorides + **$\\ce{R2Cd}$**, Nitriles + **$\\ce{RMgX}$** & **Friedel–Crafts Acylation**',
  ],
  overviewSummary:
    'Systematises every selective aldehyde synthesis avoiding carboxylic over-oxidation (Rosenmund, Stephen, DIBAL-H, Etard, Gattermann–Koch) alongside mild ketone routes.',
  modules: [
    {
      id: 'mod-17-2-1',
      code: '2.1',
      title: 'Common Routes: Alcohol Oxidation/Dehydrogenation, Ozonolysis & Kucherov',
      shortTitle: 'Alcohols, Alkenes, Alkynes',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Both aldehydes and ketones arise cleanly from alcohols using mild **PCC ($\\ce{CH2Cl2}$)** or vapour-phase **$\\ce{Cu / 573 K}$** ($1^\\circ \\to \\text{aldehyde}$, $2^\\circ \\to \\text{ketone}$), by **reductive ozonolysis ($\\ce{O3}$, then $\\ce{Zn/H2O}$)** splitting alkenes at $\\ce{C=C}$, and via **Kucherov alkyne hydration ($\\ce{HgSO4 / H2SO4, 333 K}$)** where ethyne yields ethanal cleanly while all internal/higher terminal alkynes give **ketones**!',
      rapidSummary: [
        'Ethyne hydration gives **Ethanal exclusively**; propyne & higher alkynes yield **Ketones** cleanly!',
      ],
    },
    {
      id: 'mod-17-2-2',
      code: '2.2',
      title: 'Aldehyde Exclusives: Rosenmund, Stephen & DIBAL-H Low-T Reduction',
      shortTitle: 'Rosenmund, Stephen, DIBAL',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Three named mild reductions halt cleanly at aldehydes: **(1) Rosenmund reduction** hydrogenates acyl chlorides ($\\ce{R-COCl + H2 -> R-CHO}$) over **Pd deposited on $\\ce{BaSO4}$** partially poisoned with sulfur/quinoline (blocks reduction down to $1^\\circ$ alcohol; **never forms $\\ce{HCHO}$** since formyl chloride is unstable!). **(2) Stephen reaction** reduces nitriles ($\\ce{R-CN}$) with **$\\ce{SnCl2 + conc. HCl}$** into imine stannichloride salt, steam-hydrolysed ($\\ce{H3O+}$) to $\\ce{R-CHO}$. **(3) DIBAL-H (diisobutylaluminium hydride)** at **$195\\text{ K}$ ($-78^\\circ\\text{C}$) followed by $\\ce{H2O}$** selectively converts BOTH **nitriles and esters** straight to **aldehydes**, leaving isolated $\\ce{C=C}$ double bonds untouched!',
      diagrams: ['co-named-carbonyl-preparations'],
      diagramCaptions: {
        'co-named-carbonyl-preparations': 'Aliphatic stops (Rosenmund, Stephen, DIBAL-H), aromatic aldehyde locks (Etard, CrO3/Ac2O, Gattermann–Koch), and R2Cd ketones.',
      },
      chemicalEquations: [
        {
          id: 'eq-17-2-2',
          title: 'Rosenmund Acyl Reduction & Low-Temperature DIBAL-H Nitrile/Ester Stop',
          ce: 'C6H5COCl + H2 ->[\\text{Pd-BaSO4}] C6H5CHO + HCl; \\qquad R-CN ->[\\text{1. DIBAL-H, 195 K; 2. H2O}] R-CHO',
        },
      ],
      rapidSummary: [
        'Use **DIBAL-H ($195\\text{ K}$)** whenever cutting nitriles OR esters into aldehydes **without reducing adjacent $\\ce{C=C}$**!',
      ],
    },
    {
      id: 'mod-17-2-3',
      code: '2.3',
      title: 'Aromatic Aldehydes: Etard ($\\ce{CrO2Cl2}$), Chromic Anhydride & Gattermann–Koch',
      shortTitle: 'Etard & Gattermann–Koch',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because strong $\\ce{KMnO4}$ oxidises toluene all the way to benzoic acid, three NCERT strategies stop safely at **Benzaldehyde ($\\ce{PhCHO}$)**: **(1) Etard reaction** oxidises toluene with **chromyl chloride ($\\ce{CrO2Cl2}$ in $\\ce{CS2}$)** forming an insoluble brown chromium complex, hydrolysed to pure benzaldehyde; **(2) $\\ce{CrO3}$ in acetic anhydride ($273–283\\text{ K}$)** traps benzaldehyde temporarily as **benzylidene diacetate ($\\ce{PhCH(OAc)2}$)** immune to further oxidation until warm hydrolysis; **(3) Gattermann–Koch** passes $\\ce{CO + HCl}$ through benzene over **anhyd. $\\ce{AlCl3 / CuCl}$**; **(4) Side-chain chlorination ($\\ce{Cl2/h\\nu}$) $\\to$ benzal chloride ($\\ce{PhCHCl2}$) $\\xrightarrow{\\text{H2O, 373 K}}$ $\\ce{PhCHO}$**.',
      interactiveTool: 'carbonyl-prep-router-lab',
      chemicalEquations: [
        {
          id: 'eq-17-2-3',
          title: 'Etard Toluene Chromyl Oxidation & Gattermann–Koch Formylation',
          ce: 'C6H5CH3 ->[\\text{1. CrO2Cl2 / CS2, 2. H3O+}] C6H5CHO; \\qquad C6H6 + CO + HCl ->[\\text{anhyd. AlCl3 / CuCl}] C6H5CHO',
        },
      ],
      rapidSummary: [
        '**Etard**: $\\ce{CrO2Cl2/CS2}$; **Diacetate trap**: $\\ce{CrO3 + Ac2O}$; **Gattermann–Koch**: Benzene + $\\ce{CO + HCl / AlCl3-CuCl}$!',
      ],
    },
    {
      id: 'mod-17-2-4',
      code: '2.4',
      title: 'Ketone Exclusives: Dialkylcadmium ($\\ce{R2Cd}$), Nitrile + $\\ce{RMgX}$ & Friedel–Crafts',
      shortTitle: 'Ketone Routes (R2Cd)',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Three clean NCERT ketone-only methods: **(1) Acyl chloride + Dialkylcadmium ($\\ce{R2Cd}$)** (prepared fresh via $2\\,\\ce{RMgX + CdCl2}$): milder cadmium avoids adding a second time cleanly stopping at **ketone $\\ce{R\\prime-CO-R}$** (contrast reactive $\\ce{RMgX}$ which charges on to a $3^\\circ$ alcohol!); **(2) Nitrile + Grignard ($\\ce{R-CN + R\\prime MgX -> H3O+}$)** gives ketones cleanly ($1:1$ nucleophilic addition onto $-\\ce{C#N}$ yielding imine salt hydrolysed to ketone); **(3) Friedel–Crafts acylation ($\\ce{ArH + RCOCl / AlCl3}$)** yields aryl ketones ($\\ce{PhCOCH3}$).',
      chemicalEquations: [
        {
          id: 'eq-17-2-4',
          title: 'Dialkylcadmium Stop vs Nitrile + Grignard Ketone Synthesis',
          ce: '2 R\\prime-COCl + R2Cd -> 2 R\\prime-CO-R + CdCl2; \\qquad CH3CN + PhMgBr ->[\\text{H3O+}] Ph-CO-CH3',
        },
      ],
      rapidSummary: [
        'Use **$\\ce{R2Cd}$** (NOT free $\\ce{RMgX}$!) with acyl chlorides when you want a ketone instead of a $3^\\circ$ alcohol!',
      ],
    },
  ],
  masterSummary: [
    'Rosenmund (Pd–BaSO₄), Stephen (SnCl₂/HCl), DIBAL-H (195 K), Etard (CrO₂Cl₂), and Gattermann–Koch build aldehydes cleanly.',
    'Dialkylcadmium (R₂Cd) + RCOCl, Grignard + RCN, and Friedel–Crafts acylation yield ketones selectively.',
  ],
  revisionChecklist: [
    'Distinguish DIBAL-H + ester/nitrile vs Stephen vs Rosenmund reagents.',
    'Explain how CrO₃/Ac₂O and Etard CrO₂Cl₂ prevent over-oxidation to benzoic acid.',
  ],
};
