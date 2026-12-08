import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_PURIFICATION_CHROMATOGRAPHY: ChemTopicData = {
  id: 'ch13-topic-08',
  number: 8,
  title: 'Methods of Purification & Chromatography Principles',
  shortTitle: 'Purification & TLC',
  priority: 'Very High',
  estimatedMinutes: 18,
  recommendedModulesLabel: '5 Modules (8.1–8.5)',
  syllabusCoverage: [
    'Sublimation & Fractional/Differential Crystallisation Based on Solubility Profiles',
    'Simple Distillation vs Fractional Distillation (Fractionating Column & Azeotrope Limit)',
    'Distillation Under Reduced Pressure (Glycerol) & Steam Distillation ($o$- vs $p$-Nitrophenol)',
    'Differential Solvent Extraction (Partition Coefficient in Separating Funnel)',
    'Adsorption (Column, TLC $R_f$) vs Partition (Paper) Chromatography Principles',
  ],
  overviewSummary:
    'Matches physical properties (sublimation vapour pressure, differential solubility, boiling-point gaps, steam volatility, vacuum thermal protection, and polarity adsorption Rf) directly to real lab separations.',
  modules: [
    {
      id: 'mod-13-8-1',
      code: '8.1',
      title: 'Sublimation & Differential Crystallisation',
      shortTitle: 'Sublimation & Crystallisation',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Sublimation** separates volatile sublimable solids (camphor, naphthalene, anthracene, benzoic acid) cleanly from non-sublimable impurities on gentle heating. **Crystallisation** exploits **steep solubility differences with temperature**: dissolve impure solid in minimum **hot** suitable solvent, hot-filter insoluble dirt, and cool slowly so pure crystals form while soluble impurities stay in mother liquor.',
      keyPoints: [
        {
          id: 'kp-13-8-1a',
          text: '**NCERT Benchmark Pairs:** Naphthalene + NaCl $\\to$ Sublimation (or differential solubility in petroleum ether/water); Benzoic acid + NaCl $\\to$ Hot water crystallisation (benzoic acid crystallises cleanly on cooling).',
        },
        {
          id: 'kp-13-8-1b',
          text: '**Coloured impurities** on cooling crystals are removed beforehand using a pinch of **activated charcoal** in the hot solvent.',
        },
      ],
      rapidSummary: [
        'Ideal crystallisation solvent dissolves compound sparingly at cold T yet readily at boiling T (leaves impurity dissolved cold).',
      ],
    },
    {
      id: 'mod-13-8-2',
      code: '8.2',
      title: 'Simple vs Fractional Distillation & Bubble-Cap Equilibrium',
      shortTitle: 'Simple & Fractional Distill',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Simple distillation** separates liquids differing markedly in boiling points ($\\Delta T_b > 25\\text{ K}$), such as **chloroform ($334\\text{ K}$) + aniline ($457\\text{ K}$)**. When boiling points lie close together ($\\Delta T_b < 25\\text{ K}$, e.g. acetone + methanol or crude-oil fractions), a **fractionating column** supplies repeated vaporisation–condensation theoretical plates.',
      diagrams: ['org-purification-distillation-tlc'],
      diagramCaptions: {
        'org-purification-distillation-tlc': 'Complete purification method decision matrix paired with Thin-Layer Chromatography Rf geometry.',
      },
      keyPoints: [
        {
          id: 'kp-13-8-2a',
          text: 'Rising vapours in a fractionating column cool and condense on glass beads; falling liquid exchanges heat with ascending hotter vapour, progressively enriching the **top fraction in the more volatile component**.',
        },
        {
          id: 'kp-13-8-2b',
          text: '**Azeotropic Wall:** Constant-boiling azeotropes (like $95.6\\%$ ethanol + $4.4\\%$ water) have identical liquid and vapour compositions, so ordinary fractional distillation stalls there!',
        },
      ],
      rapidSummary: [
        '$\\ce{CHCl3}$ ($334\\text{ K}$) + Aniline ($457\\text{ K}$) $\\to$ Simple distillation; Close bp $\\to$ Fractional; Azeotrope $\\to$ CANNOT split!',
      ],
    },
    {
      id: 'mod-13-8-3',
      code: '8.3',
      title: 'Vacuum (Reduced-Pressure) & Steam Distillation Benchmarks',
      shortTitle: 'Vacuum & Steam Distill',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Distillation under reduced pressure** rescues liquids with very high normal boiling points that thermally decompose before reaching $1\\text{ atm}$ boiling (classic NCERT case: **glycerol from spent-lye in soap manufacture**). **Steam distillation** purifies compounds that are **steam-volatile** and **water-immiscible** — boiling smoothly below $373\\text{ K}$ once $p_{\\text{org}} + p_{\\text{H2O}} = p_{\\text{atm}}$.',
      interactiveTool: 'purification-tlc-rf-lab',
      formulas: [
        {
          id: 'f-13-8-3',
          title: 'Steam Distillation Co-Boiling & Yield Mass Ratio',
          latex: 'p_1 + p_2 = p_{\\text{atm}} \\implies T_{\\text{boil}} < 373\\text{ K}, \\qquad \\frac{w_{\\text{org}}}{w_{\\text{H2O}}} = \\frac{p_{\\text{org}} \\cdot M_{\\text{org}}}{p_{\\text{H2O}} \\cdot 18}',
          symbols: '$p_{\\text{org}}, p_{\\text{H2O}}$ = pure saturation vapour pressures of the two immiscible liquids at co-boiling temperature',
          units: 'Mass ratio $w_1/w_2$ benefits large $M_{\\text{org}}$ even when $p_{\\text{org}}$ is modest!',
          commonMistake: 'Confusing **p-nitrophenol** with **o-nitrophenol**: **o-nitrophenol** forms **intramolecular H-bonds** (steam-volatile distills first!), whereas intermolecularly H-bonded **p-nitrophenol** stays behind!',
        },
      ],
      rapidSummary: [
        'Glycerol (decomposes at bp) $\\to$ Reduced-pressure distillation; *o*- vs *p*-nitrophenol / Aniline-water $\\to$ Steam distillation.',
      ],
    },
    {
      id: 'mod-13-8-4',
      code: '8.4',
      title: 'Differential Solvent Extraction & Multiple Small Washes',
      shortTitle: 'Differential Extraction',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Shaking an aqueous organic mixture in a separating funnel with an **immiscible** organic solvent (ether, DCM, $\\ce{CHCl3}$) preferentially partitions neutral organic solutes into the higher-solubility solvent phase. Using **$n$ small aliquots** extracts dramatically higher yield than a single bulky wash of equal total volume!',
      keyPoints: [
        {
          id: 'kp-13-8-4a',
          text: 'To separate acidic **benzoic acid** from neutral **naphthalene** in ether, wash with aqueous $\\ce{NaHCO3}$ (acid converts to water-soluble benzoate salt $\\ce{PhCOO-Na+}$ while naphthalene stays in ether)!',
        },
      ],
      rapidSummary: [
        'Chemically active extraction ($\\ce{NaHCO3}$ for acids, $\\ce{HCl}$ for amines) separates mixtures regardless of boiling points.',
      ],
    },
    {
      id: 'mod-13-8-5',
      code: '8.5',
      title: 'Chromatography: Adsorption (Column/TLC $R_f$) vs Partition (Paper)',
      shortTitle: 'Chromatography & Rf',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chromatography partitions solutes dynamically between a **stationary phase** (solid adsorbent silica/alumina or trapped water) and a flowing **mobile phase**. **Column** and **Thin-Layer Chromatography (TLC)** operate by **differential adsorption** (less polar solute elutes fastest), while **Paper chromatography** operates primarily by **liquid–liquid partition** between cellulose-trapped water and organic eluent.',
      formulas: [
        {
          id: 'f-13-8-5',
          title: 'TLC / Paper Retention Factor Identity',
          latex: 'R_f = \\frac{\\text{Distance moved by substance from baseline } (d_{\\text{solute}})}{\\text{Distance moved by solvent front from baseline } (d_{\\text{solvent}})}, \\qquad 0 \\le R_f \\le 1',
          symbols: 'On polar silica gel/alumina TLC: strong polar H-bonding analyte sticks low (**low $R_f$**); non-polar analyte sweeps ahead (**high $R_f$**).',
          units: 'Dimensionless ratio',
          commonMistake: 'Reversing silica gel polarity: polar molecules cling tighter to polar silica $\\ce{Si-OH}$, giving **smaller $R_f$**!',
        },
      ],
      rapidSummary: [
        'Adsorption chromatography = Column & TLC (silica/alumina); Partition chromatography = Paper (water locked in cellulose!).',
      ],
    },
  ],
  masterSummary: [
    'Match mixtures precisely: Chloroform/aniline -> Simple; Acetone/MeOH -> Fractional; Glycerol -> Vacuum; o/p-nitrophenol -> Steam.',
    'Polar solutes bind strongly to polar silica stationary phase $\\implies$ lower TLC $R_f$ value.',
    'Column & TLC rely on adsorption; Paper chromatography relies on partition.',
  ],
  revisionChecklist: [
    'Explain why $p_1 + p_2 = p_{\\text{atm}}$ lowers boiling temperature below $100^\\circ\\text{C}$ in steam distillation.',
    'Practice computing $R_f$ directly from TLC spot & solvent front ruler measurements.',
  ],
};
