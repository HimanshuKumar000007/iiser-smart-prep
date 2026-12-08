import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_ETHERS: ChemTopicData = {
  id: 'ch16-topic-06',
  number: 6,
  title: 'Ethers: Preparation, Williamson $S_N2$ Limits, H-Bonding, $\\ce{HI}$ Cleavage & Anisole EAS',
  shortTitle: 'Ethers',
  priority: 'Very High',
  estimatedMinutes: 24,
  recommendedModulesLabel: '6 Modules (6.1–6.6)',
  syllabusCoverage: [
    'Acid-Catalysed Alcohol Dehydration ($413\\text{ K}$, $S_N2$) vs $443\\text{ K}$ Alkene & $2^\\circ/3^\\circ$ Scope Limit',
    '**Williamson Ether Synthesis**: Choosing **$3^\\circ$ Alkoxide + $1^\\circ$ Halide** & Avoiding $3^\\circ$-RX $E2$ / Aryl Inertness',
    'Physical Properties: Absence of Self H-Bonding (Sharp bp Drop) vs Alcohol-Like Water Miscibility',
    'Hot Concentrated **$\\ce{HI/HBr}$ Cleavage**: Unhindered $S_N2$ (Smaller $\\ce{R-I}$), $3^\\circ$/Benzylic **$S_N1$ Switch**, & **Anisole Ar–O Retention**',
    'Electrophilic Aromatic Substitution (EAS) of **Anisole**: $+R$ *o/p*-Directing (Catalyst-Free $\\ce{Br2/AcOH}$, Friedel–Crafts, Nitration)',
  ],
  overviewSummary:
    'Covers every ether exam favorite: 413 K vs 443 K switch, Williamson 3° alkoxide pairing, water solubility vs boiling point paradox, SN1/SN2/anisole HI cleavage, and anisole EAS.',
  modules: [
    {
      id: 'mod-16-6-1',
      code: '6.1',
      title: 'Preparation of Symmetrical Ethers by Dehydration ($413\\text{ K}$, $S_N2$ Limit)',
      shortTitle: 'Dehydration to Ether',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Excess **primary alcohol** warmed with conc. $\\ce{H2SO4}$ strictly at **$413\\text{ K}$** undergoes **bimolecular $S_N2$ displacement** ($\\ce{ROH}$ attacks protonated $\\ce{ROH2+}$) forming a symmetrical ether ($\\ce{2 C2H5OH -> C2H5OC2H5 + H2O}$). Raise temperature to **$443\\text{ K}$** OR switch to **$2^\\circ/3^\\circ$ alcohols**, and elimination overtakes cleanly yielding **alkenes** instead of ethers! Mixed $1^\\circ$ alcohols give a statistical 3-ether mixture.',
      chemicalEquations: [
        {
          id: 'eq-16-6-1',
          title: 'Temperature-Controlled Ethanol Dehydration: Ether vs Ethene',
          ce: '2CH3CH2OH ->[\\text{H2SO4, 413 K}] C2H5-O-C2H5 + H2O; \\qquad CH3CH2OH ->[\\text{H2SO4, 443 K}] CH2=CH2 + H2O',
        },
      ],
      rapidSummary: [
        '$413\\text{ K}$ dehydration works reliably ONLY for **symmetrical $1^\\circ$ alkyl ethers**; $2^\\circ/3^\\circ$ substrates eliminate to alkenes.',
      ],
    },
    {
      id: 'mod-16-6-2',
      code: '6.2',
      title: 'Williamson Ether Synthesis: The $3^\\circ$ Alkoxide + $1^\\circ$ Halide Rule',
      shortTitle: 'Williamson Synthesis',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Williamson synthesis** couples sodium alkoxide/phenoxide ($\\ce{R-ONa}$) with an alkyl halide ($\\ce{R\\prime-X}$) via **backside $S_N2$ displacement**, making both symmetrical and mixed ethers! Because alkoxides are simultaneously **strong bases**, the halide partner ($\\ce{R\\prime-X}$) MUST be **methyl or $1^\\circ$**. Reverse it ($\\ce{CH3ONa} + (\\ce{CH3})_3\\ce{CBr}$), and **$E2$ elimination dominates ($>99\\%$ isobutene alkene)**! Likewise, to make **anisole ($\\ce{ArOCH3}$)**, always react **sodium phenoxide + $\\ce{CH3I}$** (NEVER $\\ce{PhBr + CH3ONa}$).',
      diagrams: ['alc-williamson-hi-anisole-eas'],
      diagramCaptions: {
        'alc-williamson-hi-anisole-eas': 'Williamson SN2 vs E2 trap, hot conc. HI cleavage switch (SN2 vs SN1 vs Anisole), and anisole +R EAS orientation.',
      },
      interactiveTool: 'williamson-ether-validator-lab',
      chemicalEquations: [
        {
          id: 'eq-16-6-2',
          title: 'Valid vs Failed Williamson Routes to tert-Butyl Methyl Ether',
          ce: '(CH3)3C-ONa + CH3Br -> (CH3)3C-O-CH3 + NaBr; \\qquad CH3ONa + (CH3)3C-Br -> CH2=C(CH3)2 + CH3OH + NaBr',
        },
      ],
      rapidSummary: [
        'Golden Williamson rule: put **bulk on the alkoxide ($\\ce{3° RO-}$)** and keep the **halide unhindered ($\\ce{CH3X}$ or $1^\\circ$)**!',
      ],
    },
    {
      id: 'mod-16-6-3',
      code: '6.3',
      title: 'Physical Properties: Why Ethers Boil Near Alkanes Yet Mix Like Alcohols',
      shortTitle: 'bp vs Water Solubility',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because ethers lack any **$\\ce{O-H}$ bond**, they CANNOT form **intermolecular hydrogen bonds with themselves**, giving them dramatically **lower boiling points** than isomeric alcohols (methoxyethane $308\\text{ K}$ vs ethan-1-ol $351\\text{ K}$; ethoxyethane $307.6\\text{ K}$ sits right near pentane $309.1\\text{ K}$!). Yet ethoxyethane and butan-1-ol share surprisingly similar **water solubility ($\\sim 7.5–9\\text{ g}/100\\text{ mL}$)** because ether oxygen lone pairs gladly accept **intermolecular hydrogen bonds from $\\ce{H2O}$**!',
      traps: [
        {
          id: 'trap-16-6-3',
          trap: 'Assuming ethers are completely hydrophobic/insoluble like alkanes just because their boiling points match alkanes.',
          correction: 'Ether boiling point matches **alkanes** (zero self H-bonding!), YET water miscibility matches **isomeric alcohols** (both accept H-bonds from $\\ce{H2O}$)!',
        },
      ],
      rapidSummary: [
        'Bp comparison ($M \\approx 74$): *n*-pentane ($309\\text{ K}$) $\\approx$ ethoxyethane ($307.6\\text{ K}$) $\\ll$ **butan-1-ol ($390\\text{ K}$)**!',
      ],
    },
    {
      id: 'mod-16-6-4',
      code: '6.4',
      title: 'Hot Conc. $\\ce{HI}$ / $\\ce{HBr}$ Cleavage I: Unhindered $S_N2$ Regioselectivity',
      shortTitle: 'HI Cleavage (SN2)',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ethers resist cold bases and metals, yet hot concentrated **$\\ce{HI}$** ($\\ce{HI > HBr \\gg HCl}$) protonates oxygen forming $\\ce{R-OH+-R\\prime}$, followed by nucleophilic iodide cleavage. When both alkyl groups are **methyl, $1^\\circ$, or $2^\\circ$**, attack proceeds strictly by **$S_N2$**, directing **$\\ce{I-}$ cleanly to the LESS sterically hindered (smaller) alkyl carbon** ($\\ce{CH3-O-C2H5 + HI -> CH3I + C2H5OH}$)! With **excess hot $\\ce{HI}$**, the alcohol subsequently converts to a second alkyl iodide ($\\ce{C2H5I + H2O}$).',
      chemicalEquations: [
        {
          id: 'eq-16-6-4',
          title: 'SN2 Cleavage of Unsymmetrical 1°/1° Ether vs Excess HI',
          ce: 'CH3-O-CH2CH3 + HI ->[\\Delta] CH3I + CH3CH2OH ->[\\text{excess HI, }\\Delta] CH3I + CH3CH2I + H2O',
        },
      ],
      rapidSummary: [
        'For $1^\\circ$/$2^\\circ$ ethers + $1$ equiv. $\\ce{HI}$: **$S_N2$ iodide picks the SMALLER alkyl group**!',
      ],
    },
    {
      id: 'mod-16-6-5',
      code: '6.5',
      title: 'Hot Conc. $\\ce{HI}$ Cleavage II: $3^\\circ$/Benzylic $S_N1$ Flip & Anisole Preservation',
      shortTitle: 'SN1 Flip & Anisole',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Watch two critical $\\ce{HI}$ exceptions tested relentlessly on IISER IAT: **(1) If ONE alkyl group is $3^\\circ$, allylic, or benzylic**, the protonated ether dissociates by **$S_N1$** into the stable **carbocation**, forcing iodide onto the **BULKIER $3^\\circ$/benzylic carbon** (`t-Bu–O–CH3 + HI -> t-Bu–I + CH3OH` — complete flip from $S_N2$!). **(2) For alkyl aryl ethers (Anisole, $\\ce{Ar-O-CH3}$)**, the **$sp^2$ $\\ce{Ar-O}$ bond ($136\\text{ pm}$)** NEVER cleaves: hot HI ALWAYS produces **Phenol ($\\ce{C6H5OH}$) + Methyl Iodide ($\\ce{CH3I}$)** (excess HI still leaves phenol intact!).',
      interactiveTool: 'ether-hi-cleavage-lab',
      chemicalEquations: [
        {
          id: 'eq-16-6-5',
          title: 'Contrasting tert-Butyl Methyl Ether SN1 vs Anisole Cleavage',
          ce: '(CH3)3C-O-CH3 + HI -> (CH3)3C-I + CH3OH; \\qquad C6H5-O-CH3 + HI -> C6H5-OH + CH3I',
        },
      ],
      rapidSummary: [
        'Shortcut: **1°/2° = $S_N2$ (smaller $\\ce{R-I}$)**; **3°/Benzyl = $S_N1$ (bulkier $3^\\circ\\text{-I}$)**; **Anisole = ALWAYS Phenol + $\\ce{CH3I}$**!',
      ],
    },
    {
      id: 'mod-16-6-6',
      code: '6.6',
      title: 'Electrophilic Aromatic Substitution (EAS) of Anisole ($+R$ Activation)',
      shortTitle: 'Anisole EAS',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The methoxy group ($\\ce{-OCH3}$) strongly activates benzene via **$+R$ lone-pair resonance** (outweighing $-I$ inductive pull), directing electrophiles sharply to ***ortho* and *para*** positions (**para major** due to less steric clash). So reactive is anisole that **bromination in ethanoic acid works smoothly WITHOUT $\\ce{FeBr3}$ catalyst**, delivering **$\\sim 90\\%$ *p*-bromoanisole**! Friedel–Crafts alkylation/acylation ($\\ce{CH3Cl / CH3COCl + anhyd. AlCl3}$) and nitration ($\\ce{HNO3/H2SO4}$) similarly favour *para* products.',
      chemicalEquations: [
        {
          id: 'eq-16-6-6',
          title: 'Catalyst-Free Bromination & Acylation of Anisole (*para* Major)',
          ce: 'C6H5OCH3 + Br2 ->[\\text{CH3COOH}] p\\text{-}BrC6H4OCH3\\;(90\\%) + o\\text{-}BrC6H4OCH3',
        },
      ],
      rapidSummary: [
        '$\\ce{-OCH3}$ matches $\\ce{-OH}$ in directing **EAS *o/p* (*para* major)**; remember $\\ce{Br2 / CH3COOH}$ brominates anisole even **without Lewis acid**!',
      ],
    },
  ],
  masterSummary: [
    'Williamson requires 3° alkoxide + methyl/1° halide; reversing to 3° halide forces E2 elimination.',
    'Hot HI obeys three cleanly split pathways: 1°/2° SN2 (smaller R–I), 3°/benzyl SN1 (3°–I), and Anisole (always Phenol + CH₃I).',
  ],
  revisionChecklist: [
    'Select reagents to prepare tert-butyl ethyl ether, anisole, and 1-propoxypropane smoothly via Williamson.',
    'Predict products when phenyl benzyl ether (PhCH2–O–Ph) reacts with hot concentrated HI (benzyl iodide + phenol!).',
  ],
};
