import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_EXPRESSING_CONCENTRATION: ChemTopicData = {
  id: 'ch10-topic-02',
  number: 2,
  title: 'Expressing Concentration of Solutions',
  shortTitle: 'Concentration',
  priority: 'Very High',
  estimatedMinutes: 22,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'Mass % (w/w), Volume % (V/V), Mass-by-Volume % (w/V) & Practical Pharmaceutical Contexts',
    'Parts per Million (ppm) for Atmospheric Pollutants & Dissolved Oxygen Trace Analysis',
    'Mole Fraction (x_i) & Strict Normalization Σ x_i = 1',
    'Molarity (M), Dilution Law M_1 V_1 = M_2 V_2, Mixing vs Molality (m) Temperature Invariance',
    'Exact Density-Linked Master Interconversion Pipeline (w/w% ↔ M ↔ m ↔ x_2)',
  ],
  overviewSummary:
    'Provides every concentration definition, temperature-sensitivity classification, and fast closed-form density conversion needed for zero-error IAT numericals.',
  modules: [
    {
      id: 'mod-10-2-1',
      code: '2.1',
      title: 'Percentage Scales: w/w%, V/V% & w/V%',
      shortTitle: 'w/w, V/V & w/V %',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Commercial reagent bottles and biomedical IV bags express composition as **mass percentage ($w/w$)**, **volume percentage ($V/V$)**, or **mass-by-volume ($w/V$)**. Memorize key NCERT industrial/clinical benchmarks such as **$35\\%(V/V)$ ethylene glycol antifreeze** (lowers water freezing point to $-17.6^\\circ\\text{C}$).',
      formulas: [
        {
          id: 'f-10-2-1',
          title: 'Three Percentage Concentration Definitions',
          latex: '\\%\\,(w/w) = \\frac{w_2}{w_1 + w_2}\\times 100, \\quad \\%\\,(V/V) = \\frac{V_2}{V_{\\text{soln}}}\\times 100, \\quad \\%\\,(w/V) = \\frac{w_2\\;(\\text{g})}{V_{\\text{soln}}\\;(\\text{mL})}\\times 100',
          symbols: '$w_2$ solute mass, $w_1$ solvent mass; $V_{\\text{soln}}$ solution volume',
          units: 'Dimensionless % ($w/w, V/V$) or $\\text{g}/100\\text{ mL}$ ($w/V$)',
          commonMistake: 'For non-ideal mixtures (like ethanol + water), $V_{\\text{soln}} \\neq V_1 + V_2$ slightly! Always use actual $V_{\\text{soln}}$ if given.',
        },
      ],
      rapidSummary: [
        'Only $w/w\\%$ uses total **solution** mass in the denominator ($w_1 + w_2$), NOT pure solvent mass $w_1$.',
      ],
    },
    {
      id: 'mod-10-2-2',
      code: '2.2',
      title: 'Parts per Million (ppm) for Trace Dissolved & Atmospheric Species',
      shortTitle: 'ppm Trace Scale',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For trace solutes like dissolved $\\ce{O2}$ in seawater ($\\sim 5.8\\text{ ppm}$) or fluoride in toothpaste/water, **parts per million ($\\text{ppm}$)** scales solute fraction by $10^6$.',
      formulas: [
        {
          id: 'f-10-2-2',
          title: 'Parts per Million (Mass/Mass & Volume/Volume)',
          latex: '\\text{ppm} = \\frac{\\text{Mass of component}}{\\text{Total mass of solution}}\\times 10^6 = \\frac{w_{\\text{solute}}\\;(\\text{mg})}{w_{\\text{soln}}\\;(\\text{kg})} = \\%\\,(w/w)\\times 10^4',
          symbols: 'Useful equivalence: $1\\text{ ppm}$ aqueous $\\approx 1\\text{ mg L}^{-1}$ when $d_{\\text{soln}} \\approx 1\\text{ g mL}^{-1}$',
          units: '$\\text{mg kg}^{-1}$ ($\\equiv \\mu\\text{g g}^{-1}$)',
          condition: '$1\\text{ ppb}$ substitutes $10^9$ in place of $10^6$.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-2-2',
          title: 'NCERT Dissolved $\\ce{O2}$ in Seawater ($\\text{ppm}$ Benchmark)',
          prompt: 'A $1030\\text{ g}$ sample of seawater contains $6\\times 10^{-3}\\text{ g}$ dissolved $\\ce{O2}$. Compute $\\ce{O2}$ concentration in $\\text{ppm}$.',
          steps: [
            'Convert mass ratio directly into millionths: $(6\\times 10^{-3}\\text{ g}) / (1030\\text{ g}) \\times 10^6$.',
            '$= 6000 / 1030 = 5.83\\text{ ppm}$.',
          ],
          finalAnswerLatex: '\\text{ppm}(\\ce{O2}) \\approx 5.8\\text{ ppm}',
          takeaway: '$1\\text{ mg}$ per $\\text{kg}$ solution equals $1\\text{ ppm}$ instantly without large power mistakes.',
        },
      ],
      rapidSummary: [
        '$1\\%(w/w) = 10{,}000\\text{ ppm}$; $1\\text{ ppm} = 1\\text{ mg}/\\text{kg solution}$.',
      ],
    },
    {
      id: 'mod-10-2-3',
      code: '2.3',
      title: 'Mole Fraction (x_i) & Normalization Identity',
      shortTitle: 'Mole Fraction x_i',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Mole fraction ($x_i$)** is a pure temperature-independent dimensionless ratio central to Raoult’s Law, Henry’s Law, and Dalton’s Law: for every component in a mixture, $\\sum_i x_i = 1$.',
      formulas: [
        {
          id: 'f-10-2-3',
          title: 'Binary & Multicomponent Mole Fraction',
          latex: 'x_i = \\frac{n_i}{\\sum_j n_j}, \\qquad x_1 + x_2 = 1, \\qquad x_{\\text{solute}} = \\frac{m M_1}{1000 + m M_1}',
          symbols: '$n_i = w_i / M_i$; for dilute aqueous $m$ molal solution, $n_1 = 1000/18.015 \\approx 55.5\\text{ mol}$',
          units: 'Dimensionless ($0 \\le x_i \\le 1$)',
          condition: 'For **1 molal aqueous solution**: $x_{\\text{solute}} = 1 / (1 + 55.5) = 0.0177$ (memorize this classic benchmark!).',
        },
      ],
      rapidSummary: [
        '$1\\text{ mol}$ solute in $1000\\text{ g}$ water ($55.5\\text{ mol}$) gives $x_2 = 1/56.5 = 0.0177$ ALWAYS!',
      ],
    },
    {
      id: 'mod-10-2-4',
      code: '2.4',
      title: 'Molarity (M) vs Molality (m) & Temperature Sensitivity',
      shortTitle: 'M vs m & T-Effect',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Molarity ($M$, $\\text{mol L}^{-1}$)** divides solute moles by **solution volume**, so heating expands volume and **decreases Molarity ($M$)**. **Molality ($m$, $\\text{mol kg}^{-1}$)** divides by **pure solvent mass**, staying strictly **temperature-invariant**!',
      tables: [
        {
          title: 'Temperature Dependence Classification Across All Concentration Units',
          headers: ['Quantity', 'Denominator Basis', 'Varies with Temperature?', 'Primary Chemistry Domain'],
          rows: [
            { cells: ['Molarity ($M$), Normality ($N$), $\\%\\,(w/V)$, $\\%\\,(V/V)$', 'Solution Volume $V$', 'YES ($\\downarrow$ as $T\\uparrow$)', 'Volumetric titrations, osmotic pressure $\\Pi=CRT$'] },
            { cells: ['Molality ($m$), Mole Fraction ($x_i$), $\\%\\,(w/w)$, ppm $(w/w)$', 'Mass / Moles', 'NO (Invariant)', 'Boiling elevation $\\Delta T_b$, freezing depression $\\Delta T_f$'] },
          ],
        },
      ],
      formulas: [
        {
          id: 'f-10-2-4',
          title: 'Molarity, Molality, Dilution & Non-Reacting Mixing',
          latex: 'M = \\frac{n_2\\times 1000}{V_{\\text{mL}}}, \\quad m = \\frac{n_2\\times 1000}{w_1\\;(\\text{g})}, \\quad M_1 V_1 = M_2 V_2, \\quad M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}',
          symbols: 'Normality $N = M \\times n_f$; note pure water at $4^\\circ\\text{C}$ has $[\\ce{H2O}] = 1000/18 = 55.56\\text{ M}$!',
          units: '$M$ in $\\text{mol L}^{-1}$; $m$ in $\\text{mol kg}^{-1}$',
          commonMistake: 'In $1\\text{ M}$ vs $1\\text{ m}$ aqueous solutions, **$1\\text{ M} > 1\\text{ m}$ in solute crowding** because $1\\text{ L}$ of solution holds less than $1000\\text{ g}$ solvent water whenever solute displaces volume (when $d \\approx 1\\text{ g mL}^{-1}$)!Wait carefully: let’s derive sign from $M$ vs $m$ algebra cleanly in Module 2.5!',
        },
      ],
      rapidSummary: [
        '$M$ uses **L solution**; $m$ uses **kg pure solvent**. When solute has molar mass & partial volume, $1\\text{ M}$ aqueous is slightly MORE concentrated than $1\\text{ m}$ ($1000\\text{ g}$ solution vs $1000 + M_2$ g)!',
      ],
    },
    {
      id: 'mod-10-2-5',
      code: '2.5',
      title: 'Density-Linked Master Conversion Formula ($d$, $\\%\\,w/w$, $M$, $m$, $x_2$)',
      shortTitle: 'Master Interconversion',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using **$100\\text{ g}$ solution** for mass-$\%$ inputs or **$1000\\text{ mL}$ solution** ($= 1000d\\text{ g}$ solution) for Molarity inputs solves ANY interconversion cleanly in under 30 seconds.',
      diagrams: ['concentration-conversion-wheel'],
      diagramCaptions: {
        'concentration-conversion-wheel': 'Density bridge connecting Mass %, Molarity M, Molality m, and Mole Fraction x₂.',
      },
      interactiveTool: 'concentration-converter-lab',
      formulas: [
        {
          id: 'f-10-2-5',
          title: 'Four Closed-Form Concentration Interconversions',
          latex: 'M = \\frac{10\\cdot d\\cdot \\%(w/w)}{M_2}, \\qquad m = \\frac{1000\\,M}{1000\\,d - M\\,M_2}, \\qquad m = \\frac{1000\\,x_2}{(1 - x_2)M_1}',
          symbols: '$d$ solution density in $\\text{g mL}^{-1}$, $M_2$ solute molar mass, $M_1$ solvent molar mass ($\\text{g mol}^{-1}$)',
          units: '$M$ ($\\text{mol L}^{-1}$), $m$ ($\\text{mol kg}^{-1}$)',
          condition: 'Notice denominator $1000d - M\\,M_2$ IS simply the mass of solvent ($w_1$) inside $1\\text{ L}$ solution!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-2-5',
          title: 'NCERT Intext 2.5 Benchmark: $20\\%\\,(w/w)$ Aqueous $\\ce{KI}$ ($d = 1.202\\text{ g mL}^{-1}$)',
          prompt: 'Calculate molality ($m$), molarity ($M$), and mole fraction ($x_2$) of $20\\%\\,(w/w)$ aqueous $\\ce{KI}$ ($M_{\\ce{KI}} = 166\\text{ g mol}^{-1}$, $d = 1.202\\text{ g mL}^{-1}$).',
          steps: [
            'Take $100\\text{ g}$ solution $\\implies w_2 = 20\\text{ g}$ ($n_2 = 20/166 = 0.1205\\text{ mol}$), $w_1 = 80\\text{ g} = 0.080\\text{ kg}$ ($n_1 = 80/18 = 4.444\\text{ mol}$).',
            '$m = 0.1205 / 0.080 = 1.506\\text{ m}$ (or $1.51\\text{ mol kg}^{-1}$).',
            'Volume of $100\\text{ g}$ solution $= 100 / 1.202 = 83.19\\text{ mL} \\implies M = 10 \\times 1.202 \\times 20 / 166 = 1.448\\text{ M}$.',
            '$x_{\\ce{KI}} = 0.1205 / (0.1205 + 4.444) = 0.0264$.',
          ],
          finalAnswerLatex: 'm = 1.51\\text{ mol kg}^{-1}, \\quad M = 1.45\\text{ mol L}^{-1}, \\quad x_{\\ce{KI}} = 0.0264',
          takeaway: 'Here $m > M$ only if $1000d - M M_2 < 1000$? Actually $1000(1.202) - 1.448(166) = 961.6 < 1000\\text{ g}$ solvent, so $m > M$ whenever $d$ increase lags $M M_2/1000$!',
        },
      ],
      rapidSummary: [
        '$M = 10\\,d\\,(\\%\\,w/w)/M_2$ and $m = 1000\\,M / (1000\\,d - M\\,M_2)$ cover 95% of IAT concentration problems.',
      ],
    },
  ],
  masterSummary: [
    'Volume-based quantities ($M, N, w/V, V/V$) vary with temperature; mass-based ($m, x_i, w/w, \\text{ppm}$) are strictly invariant.',
    'Conversion shortcut: start with $100\\text{ g}$ solution for $\\%\\,w/w$ or $1000\\text{ mL}$ ($= 1000d\\text{ g}$) for Molarity $M$.',
    '$1\\text{ molal}$ aqueous solution always gives $x_{\\text{solute}} = 1 / 56.5 = 0.0177$.',
  ],
  revisionChecklist: [
    'Can derive and apply $M = 10\\,d\\,(\\%\\,w/w)/M_2$ without hesitation.',
    'Checked $m = 1000 M / (1000 d - M M_2)$ units and sign sanity.',
    'Tested the 20% KI / 98% H₂SO₄ conversions in Interactive Lab 1.',
  ],
};
