import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_ELECTROLYTIC_CELLS_ELECTROLYSIS: ChemTopicData = {
  id: 'ch11-topic-05',
  number: 5,
  title: 'Electrolytic Cells and Electrolysis',
  shortTitle: 'Electrolysis & Faraday',
  priority: 'Very High',
  estimatedMinutes: 22,
  recommendedModulesLabel: '5 Modules (5.1–5.5)',
  syllabusCoverage: [
    'Electrolytic Cell Polarity Reversal (Positive Anode / Negative Cathode) with Preserved Oxidation/Reduction Sites',
    'Faraday’s First Law (w = Z I t) & Second Law in Series Cells (w₁/w₂ = E₁/E₂) with F ≈ 96500 C/mol',
    'Discharge Competition Hierarchy & Kinetic Oxygen Overpotential in Concentrated NaCl Brine',
    'Inert (Pt) vs Active (Cu) Electrode Switches & Dilute vs Concentrated H₂SO₄ Products',
    'Charge Requirements for Polyatomic Oxidations & Reductions (MnO₄⁻, Cr₂O₇²⁻, H₂O -> O₂)',
  ],
  overviewSummary:
    'Unifies quantitative Faraday charge stoichiometry ($Q = It$) with competitive electrode discharge rules, highlighting kinetic $\\ce{O2}$ overpotential in brine and inert vs active anode switches.',
  modules: [
    {
      id: 'mod-11-5-1',
      code: '5.1',
      title: 'Electrolytic Polarity & Copper Refining Principle',
      shortTitle: 'Electrolytic Polarity',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An **electrolytic cell** forces a non-spontaneous redox reaction using an external DC battery: anions migrate toward the **positive ($+$) ANODE** to oxidize, while cations migrate toward the **negative ($-$) CATHODE** to reduce (basis of **electrolytic copper refining** where impure Cu forms the anode and pure Cu plates the cathode!).',
      rapidSummary: [
        'Industrial $\\text{Na, Mg, Al}$ (Downs/Hall–Héroult) and pure $99.99\\%$ Cu rely strictly on controlled electrolytic reduction.',
      ],
    },
    {
      id: 'mod-11-5-2',
      code: '5.2',
      title: 'Faraday’s First & Second Laws of Electrolysis ($Q = I\\cdot t$)',
      shortTitle: 'Faraday’s 1st & 2nd Laws',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Michael Faraday established that liberated mass scales linearly with total electric charge passed (**1st Law: $w = Z\\,Q$**), and connecting different electrolytic tanks **in series** delivers equal equivalents per tank (**2nd Law: $w_1/w_2 = E_1/E_2$**)! Charge of $1\\text{ mole } e^- = 1\\text{ F} = 96487 \\approx 96500\\text{ C mol}^{-1}$.',
      diagrams: ['electrolysis-discharge-faraday-flow'],
      diagramCaptions: {
        'electrolysis-discharge-faraday-flow': 'Brine discharge competition alongside Faraday First Law (mass from Q) and Second Law series ratio.',
      },
      interactiveTool: 'faraday-electrolysis-lab',
      formulas: [
        {
          id: 'f-11-5-2',
          title: 'Faraday Quantitative Electrolysis Laws & Current Efficiency',
          latex: 'w = Z\\,I\\,t\\,\\eta = \\left(\\frac{M}{n_f\\,F}\\right) I\\,t\\,\\eta, \\qquad \\text{Series Cells: } \\frac{w_1}{w_2} = \\frac{E_1}{E_2} = \\frac{M_1 / n_{f1}}{M_2 / n_{f2}}',
          symbols: '$Z = M/(n_f F)$ = electrochemical equivalent ($\\text{g C}^{-1}$); $1\\text{ F} \\approx 96487\\text{ C mol}^{-1}$ ($96500\\text{ C}$ rounded)',
          units: '$I$ (A), $t$ (s!), $w$ (g); always convert minutes/hours to SECONDS!',
          commonMistake: 'Forgetting to divide by $n_f$ (e.g. putting $z=1$ instead of $z=2$ for $\\ce{Cu^{2+}}$ or $z=3$ for $\\ce{Al^{3+}}$), OR forgetting **current efficiency $\\eta$** when side gas evolves!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-11-5-2',
          title: 'NCERT Example 3.10 + Series Cell Check ($\\ce{ZnSO4, AgNO3, CuSO4}$)',
          prompt: '$\\ce{CuSO4}$ solution is electrolyzed for $10\\text{ minutes}$ with a current of $1.5\\text{ A}$. What mass of Cu ($M = 63.5\\text{ g mol}^{-1}$) deposits at the cathode?',
          steps: [
            'Charge passed $Q = I\\times t = 1.5 \\times (10 \\times 60) = 900\\text{ C}$.',
            'Since $\\ce{Cu^{2+} + 2e- -> Cu(s)}$ takes $2\\text{ F}$ per mole ($n_f = 2$): $w = \\frac{63.5 \\times 900}{2 \\times 96487} = 0.296\\text{ g}$.',
          ],
          finalAnswerLatex: 'Q = 900\\text{ C}, \\qquad w(\\ce{Cu}) = 0.296\\text{ g}',
          takeaway: 'In NCERT Ex 3.11 (three cells in series): passing identical $Q = 1440\\text{ C}$ deposits $1.45\\text{ g}$ $\\ce{Ag}$ ($E=108$), $0.427\\text{ g}$ $\\ce{Cu}$ ($E=31.75$), and $0.439\\text{ g}$ $\\ce{Zn}$ ($E=32.7$) directly in equivalent-weight proportion!',
        },
      ],
      rapidSummary: [
        'Time MUST be in seconds; equivalent mass $= M / n_f$ governs both laws identically!',
      ],
    },
    {
      id: 'mod-11-5-3',
      code: '5.3',
      title: 'Competitive Product Prediction & Kinetic $\\ce{O2}$ Overpotential',
      shortTitle: 'Discharge & Overpotential',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At inert Pt electrodes in aqueous solution: **Cathode prefers the cation/water with HIGHER $E^\\circ_{\\text{red}}$**; **Anode prefers the anion/water with LOWER $E^\\circ_{\\text{red}}$**—EXCEPT for **concentrated brine ($\\ce{NaCl}$ aq)** where sluggish $\\ce{O2}$ kinetics creates high **overpotential**, letting **$\\ce{Cl2(g)}$** discharge instead!',
      tables: [
        {
          title: 'Standard Electrolysis Products Matrix (NCERT Must-Know Cases)',
          headers: ['Electrolyte + Electrode', 'Cathode ($-$) Product', 'Anode ($+$) Product', 'Governing Reason / Solution Shift'],
          rows: [
            { cells: ['Molten $\\ce{NaCl}$ (Inert)', '$\\ce{Na(l)}$', '$\\ce{Cl2(g)}$', 'Only $\\ce{Na+}$ and $\\ce{Cl-}$ present'] },
            { cells: ['Conc. $\\ce{NaCl(aq)}$ Brine (Inert)', '$\\ce{H2(g)}$ ($+\\,\\ce{OH-}$)', '**$\\ce{Cl2(g)}$**', '$\\ce{H2O}$ beats $\\ce{Na+}$ at cathode; **$\\ce{O2}$ overpotential** favours $\\ce{Cl2}$! Solution turns alkaline!'] },
            { cells: ['Very Dilute $\\ce{NaCl(aq)}$ (Inert)', '$\\ce{H2(g)}$', '$\\ce{O2(g)}$', 'Low $[\\ce{Cl-}]$ restores $\\ce{H2O}$ oxidation'] },
            { cells: ['$\\ce{CuSO4(aq)}$ (Inert Pt)', '$\\ce{Cu(s)}$ deposit', '$\\ce{O2(g)}$ ($+\\,\\ce{H+}$)', 'Blue colour fades; $\\text{pH}$ drops ($\\ce{H2SO4}$ forms)'] },
            { cells: ['$\\ce{CuSO4(aq)}$ (Active Cu)', '$\\ce{Cu(s)}$ deposit', '$\\ce{Cu -> Cu^{2+}}$ dissolves', 'Blue intensity stays strictly constant!'] },
            { cells: ['$\\ce{AgNO3(aq)}$ (Inert Pt vs Active Ag)', '$\\ce{Ag(s)}$ in both', '$\\ce{O2(g)}$ (Pt) vs $\\ce{Ag+}$ (Ag)', 'Active Ag oxidizes ($+0.80\\text{ V}$) below water ($+1.23\\text{ V}$)!'] },
          ],
        },
      ],
      rapidSummary: [
        'In concentrated aqueous $\\ce{NaCl}$, products are $\\ce{H2(g)}$ (cathode), **$\\ce{Cl2(g)}$ (anode via overpotential)**, and $\\ce{NaOH(aq)}$ in bath!',
      ],
    },
    {
      id: 'mod-11-5-4',
      code: '5.4',
      title: 'Inert vs Active Electrodes & Dilute vs Concentrated $\\ce{H2SO4}$ Switch',
      shortTitle: 'Inert/Active & H₂SO₄',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Switching platinum to an **active metal electrode** allows the anode metal itself ($\\ce{Cu, Ag}$) to dissolve preferentially over water oxidation. Meanwhile, raising $[\\ce{H2SO4}]$ changes the anode product from pure water $\\ce{O2}$ to **peroxydisulfate ion ($\\ce{S2O8^{2-}}$)**!',
      interactiveTool: 'electrolysis-product-predictor-lab',
      chemicalEquations: [
        {
          id: 'eq-11-5-4a',
          title: 'Dilute vs Concentrated H₂SO₄ Anode Switch',
          ce: '\\text{Dilute: } \\ce{2H2O(l) -> O2(g) + 4H+ + 4e-} \\qquad | \\qquad \\text{Conc.: } \\ce{2SO4^{2-}(aq) -> S2O8^{2-}(aq) + 2e-}',
          note: 'Used industrially in electrolytic preparation of Marshall’s acid / peroxydisulfate at high current density!',
        },
      ],
      rapidSummary: [
        'Dilute $\\ce{H2SO4}$ gives $2:1$ $\\ce{H2}:\\ce{O2}$ gas ratio; very concentrated $\\ce{H2SO4}$ generates $\\ce{S2O8^{2-}}$ at the anode!',
      ],
    },
    {
      id: 'mod-11-5-5',
      code: '5.5',
      title: 'Quick Faraday Mole-Counting Shortcuts ($\\ce{H2O}$, $\\ce{MnO4-}$, $\\ce{Cr2O7^{2-}}$)',
      shortTitle: 'Faraday Mole Drills',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Direct NCERT Exercise 3.13/3.14 speed counts: ALWAYS write balanced half-reactions per **1 mole of REACTANT converted**, reading off the coefficient of $e^-$ directly in Faradays!',
      workedExamples: [
        {
          id: 'ex-11-5-5',
          title: 'Faradays Required for $1\\text{ mol}$ $\\ce{H2O -> O2}$ & $1\\text{ mol}$ $\\ce{Cr2O7^{2-} -> 2Cr^{3+}}$',
          prompt: 'How much electricity in Faradays produces oxidation of $1\\text{ mol}$ $\\ce{H2O}$ to $\\ce{O2}$, and reduction of $1\\text{ mol}$ $\\ce{Cr2O7^{2-}}$ to $\\ce{Cr^{3+}}$ in acid?',
          steps: [
            '$\\ce{H2O -> \\frac{1}{2}O2 + 2H+ + 2e-}$: oxidizing $1\\text{ mol}$ $\\ce{H2O}$ transfers **$2\\text{ F}$** (even though producing $1\\text{ mol}$ $\\ce{O2}$ needs $4\\text{ F}$!).',
            '$\\ce{Cr2O7^{2-} + 14H+ + 6e- -> 2Cr^{3+} + 7H2O}$: total Cr ON drops $2 \\times (+6 \\to +3) = 6$, taking **$6\\text{ F}$**!',
          ],
          finalAnswerLatex: '\\ce{1 mol H2O -> \\frac{1}{2}O2}: 2\\text{ F}; \\qquad \\ce{1 mol Cr2O7^{2-}}: 6\\text{ F}',
          takeaway: 'Oxidizing $1\\text{ mol}$ $\\ce{FeO -> \\frac{1}{2}Fe2O3}$ needs $1\\text{ F}$ ($+2 \\to +3$); check target mole species carefully!',
        },
      ],
      rapidSummary: [
        '$1\\text{ mol } \\ce{H2O} \\to \\frac{1}{2}\\ce{O2}$ = **$2\\text{ F}$**; $1\\text{ mol } \\ce{MnO4-} \\to \\ce{Mn^{2+}}$ = **$5\\text{ F}$**; $1\\text{ mol } \\ce{Al^{3+}} \\to \\ce{Al}$ = **$3\\text{ F}$**!',
      ],
    },
  ],
  masterSummary: [
    'Electrolytic Anode = $+$ (oxidation still occurs here); Cathode = $-$ (reduction).',
    'Faraday’s laws combine as $w = \\frac{M I t \\eta}{n_f F}$, and series cells enforce equal equivalents deposited ($w_1/w_2 = E_1/E_2$).',
    'Kinetic $\\ce{O2}$ overpotential makes concentrated brine yield $\\ce{Cl2(g)}$ over $\\ce{O2(g)}$ at inert anodes.',
  ],
  revisionChecklist: [
    'Verified $\\text{CuSO4}$ with inert Pt vs active Cu electrodes in Interactive Lab 5.',
    'Converted time to seconds and checked $n_f$ inside Interactive Lab 6.',
    'Distinguished $1\\text{ mol H2O}$ ($2\\text{ F}$) vs $1\\text{ mol O2}$ ($4\\text{ F}$).',
  ],
};
