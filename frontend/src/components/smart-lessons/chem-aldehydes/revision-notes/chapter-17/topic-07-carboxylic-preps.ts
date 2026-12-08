import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_CARBOXYLIC_PREPS: ChemTopicData = {
  id: 'ch17-topic-07',
  number: 7,
  title: 'Methods of Preparation of Carboxylic Acids',
  shortTitle: 'Prep Carboxylic Acids',
  priority: 'Very High',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (7.1–7.3)',
  syllabusCoverage: [
    'Vigorous Oxidation of $1^\\circ$ Alcohols & Aldehydes (Jones $\\ce{CrO3-H2SO4}$, $\\ce{KMnO4}$)',
    'Alkylbenzene Side-Chain Cleavage ($\\ce{KMnO4/KOH, \\Delta}$): Any $\\ge 1$ Benzylic H $\\to \\ce{PhCOOH}$ (*tert*-Butyl Fails!)',
    'Hydrolysis of Nitriles, Amides, Acyl Chlorides, Anhydrides & Esters; **Grignard + Dry Ice ($\\ce{CO2}$)** ($+1\\text{ C}$ Gain)',
  ],
  overviewSummary:
    'Covers every laboratory and industrial oxidation, hydrolysis, and one-carbon homologation route to carboxylic acids, flagging the benzylic hydrogen requirement.',
  modules: [
    {
      id: 'mod-17-7-1',
      code: '7.1',
      title: 'Oxidation of Alcohols, Aldehydes & Alkylbenzenes (Benzylic-H Rule)',
      shortTitle: 'Alcohol & Arene Oxidation',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Primary alcohols and aldehydes oxidise smoothly to carboxylic acids under **Jones reagent ($\\ce{CrO3-H2SO4}$)** or **neutral/acidic/alkaline $\\ce{KMnO4}$**. For aromatic carboxylic acids, boiling ANY alkylbenzene carrying **at least ONE benzylic C–H hydrogen** (toluene, ethylbenzene, propylbenzene, cumene!) with **alkaline $\\ce{KMnO4}$, followed by $\\ce{H3O+}$**, cleaves the entire side chain down to **benzoic acid ($\\ce{C6H5COOH}$)**! Crucially, ***tert*-butylbenzene lacks any benzylic H and refuses oxidation cleanly!**',
      chemicalEquations: [
        {
          id: 'eq-17-7-1',
          title: 'Vigorous Side-Chain Oxidation of Propylbenzene / Cumene to Benzoic Acid',
          ce: 'C6H5-CH2CH2CH3 ->[\\text{1. KMnO4 / KOH, }\\Delta\\;\\text{2. H3O+}] C6H5-COOH',
          note: 'Notice that ALL extra side-chain carbons burn away leaving strictly benzoic acid whenever >= 1 benzylic H exists!',
        },
      ],
      rapidSummary: [
        'Toluene, ethylbenzene, and cumene all boil down cleanly with hot $\\ce{KMnO4}$ into **Benzoic acid**; *tert*-butylbenzene stays unreacted!',
      ],
    },
    {
      id: 'mod-17-7-2',
      code: '7.2',
      title: 'Hydrolysis of Nitriles ($\\ce{R-CN}$), Amides ($\\ce{RCONH2}$) & Acyl Derivatives',
      shortTitle: 'Nitrile, Amide & Ester',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Nitriles ($\\ce{R-CN}$)** hydrolyse stepwise under aqueous $\\ce{H+}$ or $\\ce{OH-}$, first hitting **amides ($\\ce{R-CONH2}$)** under mild catalyst/cold acid, then hydrolysing cleanly to **carboxylic acids** upon heating! **Acyl chlorides** hydrolyse spontaneously in water (faster in aq. alkali), **anhydrides** yield two carboxylic acid equivalents, and **esters** undergo acidic reversible hydrolysis or clean irreversible basic saponification followed by acidification.',
      chemicalEquations: [
        {
          id: 'eq-17-7-2',
          title: 'Stepwise Nitrile Hydrolysis & Carboxylic Acid Liberation',
          ce: 'R-CN + H2O ->[\\text{H+ or OH-}] R-CONH2 ->[\\text{H3O+, }\\Delta] R-COOH + NH4+',
        },
      ],
      rapidSummary: [
        'Mild hydration of nitrile halts at **Amide**; vigorous heating completes **Carboxylic acid** synthesis!',
      ],
    },
    {
      id: 'mod-17-7-3',
      code: '7.3',
      title: 'Grignard + Dry Ice ($\\ce{CO2}$) Carbonation ($+1\\text{ C}$ Chain Extension)',
      shortTitle: 'Grignard + CO2',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Treating a Grignard reagent ($\\ce{R-MgX}$) with **solid carbon dioxide (dry ice)** in dry ether nucleophilically attacks $\\ce{O=C=O}$ forming a halomagnesium carboxylate, then acidic workup ($\\ce{H3O+}$) liberates pure **$\\ce{R-COOH}$ containing ONE extra carbon**! Both aliphatic **$\\ce{R-X} \\to \\ce{R-COOH}$** AND aromatic aryl **$\\ce{Ar-Br} \\to \\ce{Ar-COOH}$** work cleanly—vital for $3^\\circ$ halides where $S_N2$ cyanide ($\\ce{KCN}$) undergoes $E2$ failure cleanly!',
      chemicalEquations: [
        {
          id: 'eq-17-7-3',
          title: 'Dry-Ice Grignard Carboxylation Route (+1 Carbon Gain)',
          ce: 'R-MgX + O=C=O ->[\\text{dry ether}] R-COO-MgX ->[\\text{H3O+}] R-COOH + Mg(OH)X',
        },
      ],
      traps: [
        {
          id: 'trap-17-7-3',
          trap: 'Converting **$t$-butyl bromide** or **bromobenzene** into carboxylic acid using $\\ce{KCN / EtOH -> H3O+}$.',
          correction: '$3^\\circ$ $t$-BuBr undergoes $E2$ alkene elimination with cyanide and PhBr fails $S_N2$ cleanly; ALWAYS prepare **Grignard $\\ce{RMgBr + CO2}$ dry ice $\\to \\ce{H3O+}$** instead!',
        },
      ],
      rapidSummary: [
        'Need $+1\\text{ C}$ acid from **$1^\\circ$ RX**? Both **KCN/$\\ce{H3O+}$** AND **Mg/CO₂** work; for **$3^\\circ$ or Aryl halides**, ONLY **Grignard + Dry Ice** works!',
      ],
    },
  ],
  masterSummary: [
    'Hot alkaline KMnO4 oxidises any alkylbenzene possessing at least one benzylic C–H cleanly into Benzoic acid.',
    'Nitrile/amide hydrolysis and Grignard + CO2 dry-ice carbonation both step up carbon chain length by +1 carbon cleanly.',
  ],
  revisionChecklist: [
    'Choose between KCN/H3O+ and Mg/CO2 when synthesising 2,2-dimethylpropanoic acid from tert-butyl bromide.',
  ],
};
