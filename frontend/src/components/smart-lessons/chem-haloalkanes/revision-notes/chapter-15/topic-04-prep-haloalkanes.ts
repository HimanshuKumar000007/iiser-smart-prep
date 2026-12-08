import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_PREP_HALOALKANES: ChemTopicData = {
  id: 'ch15-topic-04',
  number: 4,
  title: 'Methods of Preparation of Haloalkanes',
  shortTitle: 'Prep Haloalkanes',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (4.1–4.4)',
  syllabusCoverage: [
    'From Alcohols: Lucas ($\\ce{HX/ZnCl2}$), $\\ce{PX3/PCl5}$, & Darzens ($\\ce{SOCl2}$, Retention vs Inversion!)',
    'From Hydrocarbons: Free-Radical Alkane, Alkene + $\\ce{HX}$ & Allylic NBS',
    'Halogen Exchange: Finkelstein ($\\ce{NaI}$ / dry acetone $\\to \\ce{R-I}$) & Swarts ($\\ce{AgF/Hg2F2} \\to \\ce{R-F}$)',
    'Hunsdiecker Silver Salt Decarboxylation ($\\ce{RCOOAg + Br2}$)',
  ],
  overviewSummary:
    'Details every laboratory and industrial route to alkyl halides, why Darzens SOCl₂ yields cleanest chlorides, and why Finkelstein & Swarts unlock R–I and R–F syntheses.',
  modules: [
    {
      id: 'mod-15-4-1',
      code: '4.1',
      title: 'From Alcohols: Lucas Reagent, Phosphorus Halides & Darzens $\\ce{SOCl2}$',
      shortTitle: 'Alcohols to RX',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Conversion of alcohols ($\\ce{R-OH}$) dominates lab alkyl halide preparation. **Thionyl chloride ($\\ce{SOCl2}$, Darzens process)** is vastly preferred for chlorides because **both side products ($\\ce{SO2}$ & $\\ce{HCl}$) escape as gases**, leaving pure $\\ce{R-Cl}$! Note why **phenols ($\\ce{Ar-OH}$)** fail cleanly: partial $\\ce{C=O}$ bond strength blocks C–O cleavage!',
      diagrams: ['hx-haloalkane-haloarene-preps'],
      diagramCaptions: {
        'hx-haloalkane-haloarene-preps': 'Alcohol Darzens/Lucas routes, Finkelstein & Swarts halogen exchanges, plus Sandmeyer/Balz-Schiemann arene preparations.',
      },
      interactiveTool: 'halo-synthesis-router-lab',
      tables: [
        {
          title: 'Alcohol → Haloalkane Reagents Comparison',
          headers: ['Reagent', 'By-Products / Stoichiometry', 'Key Exam Trap'],
          rows: [
            { cells: ['**$\\ce{SOCl2}$ (Neat / Ether)**', '$\\ce{SO2(g)^ + HCl(g)^}$', 'Purest RCl! Neat proceeds via $S_Ni$ **retention**; + pyridine flips to $S_N2$ **inversion**!'] },
            { cells: ['$\\ce{HCl + anhyd. ZnCl2}$ (Lucas)', '$\\ce{H2O}$; Rate **$3^\\circ > 2^\\circ > 1^\\circ$**', 'Immediate turbidity = $3^\\circ$; 5 min = $2^\\circ$; heating needed = $1^\\circ$!'] },
            { cells: ['$\\ce{PCl5}$ vs $\\ce{PCl3}$', '$\\ce{POCl3 + HCl}$ ($1:1$) vs $\\ce{H3PO3}$ ($3:1$)', 'Watch stoichiometry: $3\\,\\ce{ROH} + \\ce{PCl3} \\to 3\\,\\ce{RCl} + \\ce{H3PO3}$ (NOT $\\ce{POCl3}$)!'] },
            { cells: ['$\\ce{NaBr + H2SO4}$ (48% HBr)', 'Generates HBr in situ', 'NEVER use **KI + $\\ce{H2SO4}$** (oxidises $\\ce{I-}$ to $\\ce{I2}$!); use **KI + 95% $\\ce{H3PO4}$** instead!'] },
          ],
        },
      ],
      rapidSummary: [
        'Lucas reactivity: Allyl/Benzyl & **$3^\\circ > 2^\\circ > 1^\\circ$**; Never pair $\\ce{KI}$ with oxidising conc. $\\ce{H2SO4}$ (use $\\ce{H3PO4}$)!',
      ],
    },
    {
      id: 'mod-15-4-2',
      code: '4.2',
      title: 'From Hydrocarbons: Radical Halogenation, Alkene Addition & Allylic NBS',
      shortTitle: 'Hydrocarbon Preps',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Free-radical $\\ce{Cl2/Br2}$ on alkanes creates polyhalogenated isomeric mixtures tricky to isolate. Addition of $\\ce{HX}$ or $\\ce{Br2/CCl4}$ onto alkenes cleanly yields monohalides and vicinal dibromides, while **N-bromosuccinimide (NBS) / light** (or $\\ce{Cl2}$ at $773\\text{ K}$) substitutes cleanly at the **allylic / benzylic** position without destroying $\\ce{C=C}$!',
      rapidSummary: [
        'Propene + $\\ce{Cl2}$ at $773\\text{ K}$ (or NBS/$h\\nu$) gives **3-chloro/3-bromoprop-1-ene** (allylic free-radical substitution!).',
      ],
    },
    {
      id: 'mod-15-4-3',
      code: '4.3',
      title: 'Halogen Exchange: Finkelstein ($\\ce{R-I}$) & Swarts ($\\ce{R-F}$)',
      shortTitle: 'Finkelstein & Swarts',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Direct iodination fails due to reversibility and direct fluorination explodes. Two classic exchange reactions solve both cleanly: **Finkelstein** heats $\\ce{R-Cl/R-Br}$ with **$\\ce{NaI}$ in dry acetone** (insoluble $\\ce{NaCl/NaBr}$ precipitates out, shifting equilibrium right via Le Chatelier!), while **Swarts** heats $\\ce{R-Cl/R-Br}$ with heavy-metal fluorides (**$\\ce{AgF, Hg2F2, CoF2, SbF3}$**) to produce $\\ce{R-F}$!',
      chemicalEquations: [
        {
          id: 'eq-15-4-3',
          title: 'Finkelstein Iodide & Swarts Fluoride Exchanges',
          ce: 'R-X + NaI ->[\\text{dry acetone}] R-I + NaX v; \\qquad CH3Br + AgF -> CH3F + AgBr v',
          note: 'Finkelstein proceeds via SN2 inversion on chiral secondary halides with dry acetone solvent.',
        },
      ],
      rapidSummary: [
        '**Finkelstein** = $\\ce{NaI / dry acetone} \\to \\ce{R-I}$; **Swarts** = $\\ce{AgF / Hg2F2 / SbF3} \\to \\ce{R-F}$!',
      ],
    },
    {
      id: 'mod-15-4-4',
      code: '4.4',
      title: 'Hunsdiecker Decarboxylation of Silver Salts (Extension)',
      shortTitle: 'Hunsdiecker Reaction',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Refluxing the dry silver salt of a carboxylic acid with **$\\ce{Br2}$ in $\\ce{CCl4}$** cleanly produces a haloalkane with **ONE FEWER carbon** ($\\ce{RCOOAg + Br2 -> R-Br + CO2 ^ + AgBr v}$). Unlike soda-lime decarboxylation, Hunsdiecker installs bromine cleanly via free-radical decarboxylation!',
      chemicalEquations: [
        {
          id: 'eq-15-4-4',
          title: 'Hunsdiecker Step-Down Bromide Synthesis',
          ce: 'CH3CH2COOAg + Br2 ->[CCl4] CH3CH2Br + CO2 ^ + AgBr v',
          note: 'Best yields for primary > secondary > tertiary silver carboxylates; I2 (2:1 Ag salt) forms Simonini esters instead!',
        },
      ],
      rapidSummary: [
        'Hunsdiecker drops chain length by 1 C ($\\ce{RCOOAg + Br2 -> R-Br}$); yield order $1^\\circ > 2^\\circ > 3^\\circ$.',
      ],
    },
  ],
  masterSummary: [
    'Darzens ($\\ce{SOCl2}$) is best for pure RCl because gaseous $\\ce{SO2 + HCl}$ escape spontaneously.',
    'Use **KI + $\\ce{H3PO4}$** (NOT $\\ce{H2SO4}$!) on alcohols, or **Finkelstein ($\\ce{NaI / dry acetone}$)** from $\\ce{R-Cl/Br}$.',
    'Swarts ($\\ce{AgF / Hg2F2 / CoF2 / SbF3}$) synthesises alkyl fluorides cleanly.',
  ],
  revisionChecklist: [
    'Remember Finkelstein dry acetone solubility rule: $\\ce{NaI}$ dissolves cleanly while $\\ce{NaCl/NaBr}$ precipitate!',
    'Explain why phenols ($\\ce{Ar-OH}$) fail alcohol-substitution reagents like Lucas/HX.',
  ],
};
