import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_GALVANIC_CELLS: ChemTopicData = {
  id: 'ch11-topic-02',
  number: 2,
  title: 'Galvanic Cells',
  shortTitle: 'Galvanic & Series',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (2.1–2.4)',
  syllabusCoverage: [
    'Galvanic Cell LOAN Anatomy, IUPAC Line Notation & Salt Bridge Function (KCl/KNO₃/NH₄NO₃)',
    'Standard Hydrogen Electrode (SHE ≡ 0.00 V) & Measuring Individual Half-Cell Potentials',
    'Electrochemical Series Rules: Oxidising/Reducing Ranking & H₂ Acid Displacement Boundary',
    'Intensive E° Invariance vs Extensive ΔG° Additivity (Latimer Half-Cell Combination Trap)',
  ],
  overviewSummary:
    'Builds Daniell/galvanic cells using LOAN & IUPAC conventions, anchors standard potentials to the SHE, ranks oxidants/reductants cleanly, and prevents the classic half-cell $E^\\circ$ addition trap.',
  modules: [
    {
      id: 'mod-11-2-1',
      code: '2.1',
      title: 'Daniell Cell Architecture, LOAN Polarity & Salt Bridge Rules',
      shortTitle: 'LOAN & Salt Bridge',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Remember **LOAN** (**L**eft **O**xidation **A**node **N**egative) for standard IUPAC galvanic schematics: phase boundaries take a single vertical bar ($|$) and the **salt bridge** takes a double bar ($\\|$): **$\\ce{Zn(s) | Zn^{2+}(aq) || Cu^{2+}(aq) | Cu(s)}$**.',
      diagrams: ['galvanic-daniell-salt-bridge'],
      diagramCaptions: {
        'galvanic-daniell-salt-bridge': 'Daniell cell circuit showing LOAN left anode, right cathode, wire electron transport, and counter-migrating salt bridge ions.',
      },
      keyPoints: [
        { id: 'kp-11-2-1a', text: '**Salt Bridge Roles**: (1) Completes inner ionic circuit without mixing solutions; (2) Maintains **electrical neutrality** in both beakers (anions $\\ce{Cl-/NO3-}$ flow into anode beaker, cations $\\ce{K+}$ into cathode beaker); (3) Minimizes **liquid junction potential** using equimobile $\\ce{KCl}$, $\\ce{KNO3}$, or $\\ce{NH4NO3}$.' },
        { id: 'kp-11-2-1b', text: '**KCl Caution**: NEVER fill the salt bridge with $\\ce{KCl}$ when the half-cell contains $\\ce{Ag+}$, $\\ce{Pb^{2+}}$, or $\\ce{Hg2^{2+}}$—insoluble chloride precipitates ($\\ce{AgCl}$) ruin the cell! Use $\\ce{KNO3}$ or $\\ce{NH4NO3}$ instead.' },
      ],
      rapidSummary: [
        'Never use $\\ce{KCl}$ salt bridge in $\\ce{Ag+/Pb^{2+}}$ cells; switch to inert $\\ce{KNO3}$ or $\\ce{NH4NO3}$!',
      ],
    },
    {
      id: 'mod-11-2-2',
      code: '2.2',
      title: 'Standard Hydrogen Electrode (SHE) & IUPAC Reduction Potentials',
      shortTitle: 'SHE & E° Convention',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Single electrode potentials cannot be measured alone; IUPAC defines the **Standard Hydrogen Electrode (SHE)**: **$\\text{Pt}(s) | \\text{H}_2(g, 1\\text{ bar}) | \\text{H}^+(aq, 1\\text{ M})$** as **$E^\\circ \\equiv 0.000\\text{ V}$ at all temperatures**, reporting every half-cell strictly as a **reduction potential ($M^{n+} + ne^- \\to M$)**.',
      diagrams: ['she-electrochemical-series-ladder'],
      diagramCaptions: {
        'she-electrochemical-series-ladder': 'Ordered IUPAC reduction series from Li (−3.05 V) across SHE (0.00 V) up to F₂ (+2.87 V).',
      },
      formulas: [
        {
          id: 'f-11-2-2',
          title: 'Standard Cell EMF (Reduction Convention)',
          latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (right)}} - E^\\circ_{\\text{anode (left)}} = E^\\circ_{\\text{red, higher}} - E^\\circ_{\\text{red, lower}}',
          symbols: 'For Daniell: $E^\\circ_{\\text{cell}} = E^\\circ(\\ce{Cu^{2+}/Cu}) - E^\\circ(\\ce{Zn^{2+}/Zn}) = (+0.34) - (-0.76) = +1.10\\text{ V}$',
          units: 'Volts ($\\text{V}$)',
          commonMistake: 'Adding two reduction potentials ($+0.34 + (-0.76)$) instead of subtracting $E^\\circ_R - E^\\circ_L$, OR forgetting to flip sign if given an *oxidation* potential!',
        },
      ],
      rapidSummary: [
        'Given two reduction potentials $E^\\circ$: ALWAYS subtract smaller from larger for a spontaneous cell ($E^\\circ_{\\text{cell}} > 0$).',
      ],
    },
    {
      id: 'mod-11-2-3',
      code: '2.3',
      title: 'Electrochemical Series Diagnostics & Spontaneous Feasibility',
      shortTitle: 'Series Predictions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Higher positive $E^\\circ_{\\text{red}}$ marks a **stronger oxidising agent** ($\\ce{F2}$ $+2.87\\text{ V}$ strongest!), while more negative $E^\\circ_{\\text{red}}$ marks a **stronger reducing metal** ($\\ce{Li}$ $-3.05\\text{ V}$ strongest!). Metals below SHE ($E^\\circ < 0$) liberate $\\ce{H2}$ gas from dilute non-oxidising acids ($\\ce{HCl}$ / dilute $\\ce{H2SO4}$).',
      interactiveTool: 'galvanic-cell-studio-lab',
      traps: [
        {
          id: 't-11-2-3',
          trap: 'Assuming $\\ce{Li}$ has more negative $E^\\circ$ than $\\ce{K}$ or $\\ce{Na}$ because its ionization enthalpy is smallest.',
          correction: '$\\ce{Li}$ actually has the HIGHEST ionization enthalpy among Group 1, yet tiny $\\ce{Li+}$ releases an enormous exothermic **hydration enthalpy** that overcompensates—making $\\ce{Li+/Li} = -3.05\\text{ V}$ the strongest aqueous reducing agent!',
        },
      ],
      rapidSummary: [
        '$\\ce{Cu}$ ($+0.34\\text{ V} > 0$) and $\\ce{Ag}$ ($+0.80\\text{ V}$) CANNOT displace $\\ce{H2}$ from dilute $\\ce{HCl}$; $\\ce{Zn, Fe, Mg}$ CAN!',
      ],
    },
    {
      id: 'mod-11-2-4',
      code: '2.4',
      title: 'Intensive $E^\\circ$ vs Extensive $\\Delta G^\\circ$ (Latimer Step Combination)',
      shortTitle: 'Intensive E° vs ΔG°',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '$E^\\circ$ is strictly an **intensive property** (energy per unit charge: $\\text{J C}^{-1}$), so multiplying a reaction by 2 leaves $E^\\circ$ **UNCHANGED**! Consequently, when combining two half-reactions of the **same element** (sharing a net electron difference), you **MUST add $\\Delta G^\\circ = -nFE^\\circ$** rather than adding $E^\\circ$ values directly!',
      formulas: [
        {
          id: 'f-11-2-4',
          title: 'Gibbs-Weighted Potential Combination (Latimer Rule)',
          latex: 'n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2 \\implies E^\\circ_3 = \\frac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_3}',
          symbols: 'Full cell ($e^-$ cancel out completely, $n_L = n_R$) still yields $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cath}} - E^\\circ_{\\text{an}}$ directly without electron weighting!',
          units: 'Volts ($\\text{V}$)',
          commonMistake: 'Adding $E^\\circ(\\ce{Cu^{2+}/Cu+}) + E^\\circ(\\ce{Cu+/Cu}) = 0.15 + 0.52 = 0.67\\text{ V}$ blindly instead of $(1\\times 0.15 + 1\\times 0.52)/2 = +0.34\\text{ V}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-11-2-4',
          title: 'Finding $E^\\circ(\\ce{Fe^{3+}/Fe})$ from $\\ce{Fe^{3+}/Fe^{2+}}$ and $\\ce{Fe^{2+}/Fe}$',
          prompt: 'Given $E^\\circ(\\ce{Fe^{3+}/Fe^{2+}}) = +0.77\\text{ V}$ ($n_1=1$) and $E^\\circ(\\ce{Fe^{2+}/Fe}) = -0.44\\text{ V}$ ($n_2=2$), compute $E^\\circ(\\ce{Fe^{3+}/Fe})$.',
          steps: [
            'Total electrons for $\\ce{Fe^{3+} + 3e- -> Fe}$ is $n_3 = 1 + 2 = 3$.',
            '$E^\\circ(\\ce{Fe^{3+}/Fe}) = \\frac{1(0.77) + 2(-0.44)}{3} = \\frac{-0.11}{3} = -0.0367\\text{ V}$.',
          ],
          finalAnswerLatex: 'E^\\circ(\\ce{Fe^{3+}/Fe}) = -0.037\\text{ V}',
          takeaway: 'Weight every half-cell potential by its electron count $n_i$ whenever electrons do NOT cancel completely.',
        },
      ],
      rapidSummary: [
        'Doubling an equation doubles $n$ and doubles $\\Delta G^\\circ$, leaving $E^\\circ$ completely untouched!',
      ],
    },
  ],
  masterSummary: [
    'LOAN defines standard galvanic diagrams; $\\ce{KCl}$ bridge fails for $\\ce{Ag+/Pb^{2+}}$ (use $\\ce{KNO3}$).',
    '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ uses reduction values at both electrodes.',
    'Combine partial half-reactions ONLY via $\\Delta G^\\circ$ ($n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$).',
  ],
  revisionChecklist: [
    'Verified why $\\ce{Li}$ beats $\\ce{K}$ in negative $E^\\circ$ via hydration enthalpy.',
    'Solved one Latimer $n$-weighted $E^\\circ$ combination example ($\\ce{Fe^{3+}/Fe}$ or $\\ce{Cu^{2+}/Cu}$).',
    'Tested half-cell swaps and opposing $V_{\\text{ext}}$ in Interactive Lab 1.',
  ],
};
