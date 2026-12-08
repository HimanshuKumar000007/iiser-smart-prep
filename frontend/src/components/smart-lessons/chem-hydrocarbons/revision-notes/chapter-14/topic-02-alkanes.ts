import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_ALKANES: ChemTopicData = {
  id: 'ch14-topic-02',
  number: 2,
  title: 'Alkanes — Preparations, Properties, Halogenation & Conformations',
  shortTitle: 'Alkanes & Conformers',
  priority: 'Very High',
  estimatedMinutes: 26,
  recommendedModulesLabel: '7 Modules (2.1–2.7)',
  syllabusCoverage: [
    'Physical Boiling-Point Decrease with Branching vs Melting-Point Even–Odd Alternation',
    'Sabatier–Senderens Hydrogenation, Wurtz Coupling (& Limitations) vs Corey–House Unsymmetrical Route',
    'Soda-Lime Decarboxylation (Step-Down) vs Kolbe Electrolysis (Symmetrical Step-Up & Anode Gases)',
    'Combustion & Controlled Oxidation ($\\ce{Cu}$, $\\ce{Mo2O3}$, $3^\\circ$ Alkane $+ \\ce{KMnO4}$ Exception!)',
    'Free-Radical Halogenation Selectivity ($\\ce{Cl2}$ $1:3.8:5$ vs $\\ce{Br2}$ $1:82:1600$) & HI Reversibility',
    'Isomerisation, Aromatisation/Reforming, Steam Reforming & Cracking',
    'Conformations of Ethane & *n*-Butane ($12.5$ vs $0/3.8/16/19\\text{ kJ mol}^{-1}$)',
  ],
  overviewSummary:
    'Covers every alkane synthesis (Wurtz, soda-lime decarboxylation, Kolbe electrolysis), halogenation selectivity math, controlled oxidations, reforming, and Newman torsional energetics.',
  modules: [
    {
      id: 'mod-14-2-1',
      code: '2.1',
      title: 'Structural Isomers, Boiling Points & Melting-Point Alternation',
      shortTitle: 'Physical Trends',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkanes ($\\ce{C1}$–$\\ce{C4}$ gases, $\\ce{C5}$–$\\ce{C17}$ liquids, $\\ge \\ce{C18}$ waxy solids) interact purely via weak van der Waals dispersion forces. **Branching rounds the molecule into a compact sphere**, reducing surface contact and steadily **lowering boiling point** (*n*-pentane $309\\text{ K} >$ isopentane $301\\text{ K} >$ neopentane $282.5\\text{ K}$).',
      keyPoints: [
        {
          id: 'kp-14-2-1a',
          text: '**Even vs Odd Carbon Melting Point Alternation:** Alkanes with an **even** number of carbons pack tighter in crystals than neighbouring **odd** alkanes, lifting their melting points; symmetric neopentane ($256.4\\text{ K}$) melts vastly higher than isopentane ($113\\text{ K}$)!',
        },
        {
          id: 'kp-14-2-1b',
          text: '**Chain Isomer Count:** $\\ce{C4H10} = 2$, $\\ce{C5H12} = 3$, $\\ce{C6H14} = 5$, $\\ce{C7H16} = 9$, $\\ce{C8H18} = 18$, $\\ce{C10H22} = 75$.',
        },
      ],
      rapidSummary: [
        'More branching $\\implies$ lower surface area $\\implies$ lower bp; symmetry drives higher crystal packing (mp)!',
      ],
    },
    {
      id: 'mod-14-2-2',
      code: '2.2',
      title: 'Hydrogenation, Alkyl Halide Reduction & Wurtz Synthesis Limits',
      shortTitle: 'Wurtz & Reduction',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkenes/alkynes add $\\ce{H2}$ smoothly over finely divided **Pt/Pd at room temperature** or **Ni at $523\\text{–}573\\text{ K}$ (Sabatier–Senderens)**. Alkyl halides reduce cleanly via **$\\ce{Zn + H+}$** (except $\\ce{R-F}$!), whereas **Wurtz coupling ($2\\,\\ce{R-X} + 2\\,\\ce{Na ->[dry ether] R-R}$)** constructs even-carbon **symmetrical** alkanes cleanly.',
      chemicalEquations: [
        {
          id: 'eq-14-2-2',
          title: 'Wurtz Coupling Benchmark vs Odd-Alkane Failure',
          ce: '2CH3CH2Br + 2Na ->[\\text{dry ether}] CH3CH2CH2CH3 + 2NaBr',
          note: 'Using two different halides R-X + R\'-X yields a troublesome mixture of R-R, R\'-R\', and R-R\' with close boiling points!',
        },
      ],
      traps: [
        {
          id: 'trap-14-2-2',
          trap: 'Expecting methane ($\\ce{CH4}$) or a clean single unsymmetrical alkane from Wurtz reaction, or using $3^\\circ$-RX in Wurtz!',
          correction: 'Wurtz ALWAYS forms $\\ge 2\\text{ C}$ (cannot make $\\ce{CH4}$!); $3^\\circ$-RX undergoes elimination giving alkene + alkane; **Corey–House ($\\ce{R2CuLi + R\'X}$)** is needed for clean unsymmetrical alkanes!',
        },
      ],
      rapidSummary: [
        'Wurtz fails for: $\\ce{CH4}$, clean odd-C alkanes, and $3^\\circ$-halides (elimination!). Why dry ether? To prevent Na reaction with water!',
      ],
    },
    {
      id: 'mod-14-2-3',
      code: '2.3',
      title: 'Soda-Lime Decarboxylation vs Kolbe’s Electrolytic Synthesis',
      shortTitle: 'Decarboxylation & Kolbe',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating sodium carboxylate salts with **soda lime ($\\ce{NaOH + CaO}$, 3:1)** strips away $\\ce{CO2}$ as $\\ce{Na2CO3}$, producing an alkane with **ONE FEWER carbon** ($\\ce{RCOONa -> R-H}$). Conversely, **Kolbe’s electrolysis** of aqueous $\\ce{RCOONa/K}$ generates a symmetrical **dimer ($\\ce{R-R}$)** + $\\ce{CO2}$ at the **anode** and $\\ce{H2}$ + $\\ce{OH-}$ at the **cathode**!',
      chemicalEquations: [
        {
          id: 'eq-14-2-3',
          title: 'Soda-Lime Step-Down vs Kolbe Radical Coupling',
          ce: 'CH3COONa + NaOH ->[CaO, \\Delta] CH4 + Na2CO3; \\qquad 2CH3COONa + 2H2O ->[\\text{electrolysis}] C2H6(g) + 2CO2(g) + H2(g) + 2NaOH',
          note: 'Kolbe anode releases Alkane + CO2; cathode releases H2 leaving aqueous OH- (so solution pH rises!). Also cannot prepare CH4!',
        },
      ],
      rapidSummary: [
        'Role of $\\ce{CaO}$ in soda lime: absorbs moisture (hygroscopic $\\ce{NaOH}$) & protects glass tubing from etching.',
      ],
    },
    {
      id: 'mod-14-2-4',
      code: '2.4',
      title: 'Combustion Enthalpy & Controlled Catalytic Oxidation ($\\ce{KMnO4}$ Trap!)',
      shortTitle: 'Combustion & Oxidation',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Complete alkane oxidation follows $\\ce{C_nH_{2n+2}} + \\frac{3n+1}{2}\\ce{O2 -> nCO2 + (n+1)H2O}$ (exothermic), whereas insufficient air gives soot **carbon black** (used in ink/tyres). Though alkanes normally resist $\\ce{KMnO4}$, **alkanes bearing a tertiary ($3^\\circ$) hydrogen** oxidise cleanly to **$3^\\circ$ alcohols**!',
      tables: [
        {
          title: 'NCERT Controlled Alkane Oxidation Conditions',
          headers: ['Reactant + Oxidant Conditions', 'Organic Product'],
          rows: [
            { cells: ['$\\ce{2CH4 + O2}$ over **$\\ce{Cu / 523 K / 100 atm}$**', 'Methanol ($\\ce{2 CH3OH}$)'] },
            { cells: ['$\\ce{CH4 + O2}$ over **$\\ce{Mo2O3 / \\Delta}$**', 'Methanal ($\\ce{HCHO + H2O}$)'] },
            { cells: ['$\\ce{2C2H6 + 3O2}$ with **$(\\ce{CH3COO})_2\\ce{Mn / \\Delta}$**', 'Ethanoic acid ($\\ce{2CH3COOH + 2H2O}$)'] },
            { cells: ['Isobutane $(\\ce{CH3})_3\\ce{CH}$ + **$\\ce{KMnO4}$**', '**2-Methylpropan-2-ol** ($3^\\circ$ alcohol ONLY!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Remember: $\\ce{Cu}$ gives **methanol**; $\\ce{Mo2O3}$ gives **methanal**; Mn acetate gives **ethanoic acid**; $\\ce{KMnO4}$ selectively attacks **$3^\\circ$-CH**!',
      ],
    },
    {
      id: 'mod-14-2-5',
      code: '2.5',
      title: 'Free-Radical Halogenation Mechanism, Selectivity & $\\ce{I2}$ Reversibility',
      shortTitle: 'Halogenation Selectivity',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkanes react with $X_2$ under diffused sunlight/UV or heat ($523\\text{–}673\\text{ K}$) via **Initiation $\\to$ Propagation $\\to$ Termination** free-radical chain steps. Reactivity drops **$F_2 > Cl_2 > Br_2 > I_2$**, whereas **$H$-abstraction regioselectivity moves opposite**: **$\\ce{Br2}$ ($1:82:1600$)** overwhelmingly chooses $3^\\circ > 2^\\circ > 1^\\circ$, while fast **$\\ce{Cl2}$ ($1:3.8:5$)** is statistically unselective!',
      interactiveTool: 'halogenation-selectivity-lab',
      keyPoints: [
        {
          id: 'kp-14-2-5a',
          text: '**Fluorination vs Iodination:** $\\ce{F2}$ reacts explosively (breaking $\\ce{C-C}$ bonds); **iodination is slow and reversible** ($\\ce{CH4 + I2 <=> CH3I + HI}$), requiring an oxidising agent like **$\\ce{HIO3}$ or $\\ce{HNO3}$** to destroy formed HI ($\\ce{5HI + HIO3 -> 3I2 + 3H2O}$)!',
        },
        {
          id: 'kp-14-2-5b',
          text: '**Isobutane Benchmark:** $\\ce{Cl2}$ gives $\\approx 64\\%$ 1-chloro-2-methylpropane ($9 \\times 1$) + $36\\%$ 2-chloro-2-methylpropane ($1 \\times 5$), whereas **$\\ce{Br2}$ gives $>99\\%$ 2-bromo-2-methylpropane**!',
        },
      ],
      rapidSummary: [
        'Add **$\\ce{HIO3}$ / conc. $\\ce{HNO3}$** during iodination to pull $\\ce{CH4 + I2 <=> CH3I + HI}$ forward!',
      ],
    },
    {
      id: 'mod-14-2-6',
      code: '2.6',
      title: 'Isomerisation, Aromatisation (Reforming), Steam & Pyrolysis',
      shortTitle: 'Reforming & Pyrolysis',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating *n*-alkanes with **anhyd. $\\ce{AlCl3 + HCl}$ at $473\\text{ K}$** rearranges straight chains into higher-octane branched **isomers**. Heating $\\ge \\ce{C6}$ *n*-alkanes at **$773\\text{ K}, 10\\text{–}20\\text{ atm}$** over **$\\ce{Cr2O3 / V2O5 / Mo2O3}$ on $\\ce{Al2O3}$** cyclises and dehydrogenates them (**aromatisation**: *n*-hexane $\\to$ benzene, *n*-heptane $\\to$ toluene).',
      chemicalEquations: [
        {
          id: 'eq-14-2-6',
          title: 'Industrial Syngas Steam Reforming & Hexane Aromatisation',
          ce: 'CH4 + H2O ->[Ni, 1273\\text{ K}] CO + 3H2; \\qquad C6H14 ->[Cr2O3/V2O5, 773\\text{ K}] C6H6 + 4H2',
          note: 'Pyrolysis (thermal cracking at ~773 K) fragments higher alkanes like C12H26 -> C7H16 + C5H10 + C6/alkenes (e.g. oil gas).',
        },
      ],
      rapidSummary: [
        '*n*-Hexane $\\to$ Benzene; *n*-Heptane $\\to$ Toluene; Methane + Steam over Ni at $1273\\text{ K}$ gives CO + $3\\,\\ce{H2}$.',
      ],
    },
    {
      id: 'mod-14-2-7',
      code: '2.7',
      title: 'Conformations of Ethane & *n*-Butane (Torsional vs Steric Strain)',
      shortTitle: 'Conformations',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Cylindrical $\\sigma$-symmetry preserves $\\ce{C-C}$ overlap across all dihedral rotations. Ethane fluctuates across a **$12.5\\text{ kJ mol}^{-1}$** **torsional barrier** between lowest-energy **staggered ($60^\\circ$)** and highest-energy **eclipsed ($0^\\circ$)** forms. Replacing one H on each C with methyl produces ***n*-butane**, adding bulky steric repulsion ($\\text{Anti } 0 < \\text{Gauche } 3.8 < \\text{Part. Eclipsed } 16 < \\text{Fully Eclipsed } 19\\text{ kJ mol}^{-1}$).',
      diagrams: ['hc-ethane-butane-conformers'],
      diagramCaptions: {
        'hc-ethane-butane-conformers': 'Ethane Newman staggered vs eclipsed barrier (12.5 kJ/mol) and n-butane C2–C3 dihedral potential landscape.',
      },
      interactiveTool: 'newman-conformation-explorer-lab',
      rapidSummary: [
        'Neither ethane nor *n*-butane conformers can be isolated at room temperature ($RT \\approx 2.5\\text{ kJ mol}^{-1}$, crossing happens $10^9$–$10^{11}\\text{ s}^{-1}$).',
      ],
    },
  ],
  masterSummary: [
    'Wurtz & Kolbe give symmetrical $2n$-carbon alkanes and fail to produce methane.',
    'Halogenation reactivity drops $F_2 > Cl_2 > Br_2 > I_2$, while $3^\\circ/2^\\circ/1^\\circ$ selectivity skyrockets for $\\ce{Br2}$ ($1:82:1600$).',
    'Ethane torsional barrier is $12.5\\text{ kJ mol}^{-1}$; *n*-butane *anti* ($180^\\circ$) beats *gauche* ($60^\\circ$) by $\\approx 3.8\\text{ kJ mol}^{-1}$.',
  ],
  revisionChecklist: [
    'Predict major product ratios of 2-methylpropane with $\\ce{Cl2}$ vs $\\ce{Br2}$ quantitatively.',
    'Distinguish soda-lime decarboxylation ($-1\\text{ C}$) from Kolbe electrolysis ($2n-2\\text{ C}$ dimer + anode $\\ce{CO2}$).',
  ],
};
