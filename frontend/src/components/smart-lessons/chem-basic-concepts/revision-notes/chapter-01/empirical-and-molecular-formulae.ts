import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_FORMULAE: ChemTopicData = {
  id: 'chem-ch1-topic-07',
  number: 7,
  title: 'Empirical and Molecular Formulae',
  shortTitle: 'Empirical & Mol. Formulae',
  priority: 'High',
  estimatedMinutes: 26,
  syllabusCoverage: [
    'Empirical formula (simplest whole-number ratio)',
    'Molecular formula multiplier k = M_M / M_E',
    'Step-by-step algorithm from percentage composition',
    'Fractional mole ratios (×2, ×3, ×4, ×5 scaling without premature rounding)',
    'Empirical formula from direct elemental mass data',
    'Combustion analysis (m_CO2, m_H2O, O by difference)',
    'Hydrate formula determination from thermal mass loss',
    'Interactive formula & combustion/hydrate solver',
  ],
  overviewSummary:
    'The empirical formula records the simplest whole-number ratio of atoms in a compound, whereas the molecular formula specifies the true number of atoms in one covalent molecule: $\\text{MF} = (\\text{EF})_k$ with positive integer $k = M_{\\text{mol}}/M_{\\text{emp}}$. Careful handling of fractional ratios and combustion mass balances prevents common rounding errors.',
  modules: [
    {
      id: 'c1-t7-m1',
      code: '7.1',
      title: 'Empirical Formula & Multi-Compound Isomerism',
      shortTitle: 'Empirical Formula',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The **empirical formula** expresses the simplest positive whole-number ratio of atoms of each element present in a compound. Structurally unrelated molecules can share the exact same empirical formula (e.g., $\\ce{CH2}$ for $\\ce{C2H4, C3H6, C4H8}$; $\\ce{CH2O}$ for $\\ce{HCHO, CH3COOH, C6H12O6}$).',
      tables: [
        {
          title: 'Empirical vs. Molecular Formula Pairs',
          headers: ['Compound', 'Molecular Formula', 'Simplest Empirical Formula', 'Multiplier $k$'],
          rows: [
            { cells: ['Water', '$\\ce{H2O}$', '$\\ce{H2O}$', '$1$'] },
            { cells: ['Hydrogen Peroxide', '$\\ce{H2O2}$', '$\\ce{HO}$', '$2$'] },
            { cells: ['Ethene / Alkene Series', '$\\ce{C2H4}$', '$\\ce{CH2}$', '$2$'] },
            { cells: ['Glucose', '$\\ce{C6H12O6}$', '$\\ce{CH2O}$', '$6$'] },
            { cells: ['Dinitrogen Tetroxide', '$\\ce{N2O4}$', '$\\ce{NO2}$', '$2$'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t7-m2',
      code: '7.2',
      title: 'Molecular Formula and Integer Multiplier $k$',
      shortTitle: 'Molecular Multiplier',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A covalent molecular formula is an integer multiple $k \\in \\mathbb{Z}^+$ of its empirical formula. Remember never to describe extended ionic crystal lattices (like $\\ce{NaCl}$) as having molecular formulas.',
      formulas: [
        {
          id: 't7-m2-mf',
          title: 'Molecular Formula Relation',
          latex: String.raw`\text{Molecular Formula} = (\text{Empirical Formula})_k, \qquad k = \frac{M_{\text{molecular}}}{M_{\text{empirical}}} \in \mathbb{Z}^+`,
          condition: String.raw`Covalent molecular species only; $k$ must closely approach a positive integer ($\ge 1$)`,
          commonMistake: 'Forcing a rounded integer $k$ when given molar mass is mathematically incompatible with empirical mass.',
        },
      ],
    },
    {
      id: 'c1-t7-m3',
      code: '7.3',
      title: 'Algorithm from Percentage Composition',
      shortTitle: 'Percentage Algorithm',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Follow the 6-step pipeline cleanly: (1) Assume a $100\\text{ g}$ sample so $\\% \\equiv \\text{g}$, (2) divide each mass by atomic mass to obtain moles, (3) divide all moles by the smallest mole quantity, (4) multiply if fractional to reach whole integers, (5) write EF, (6) verify composition match.',
      diagrams: ['empirical-algorithm-flowchart'],
      workedExamples: [
        {
          id: 't7-ex-1',
          title: 'Classic Glucose Derivation from Percentage Composition',
          prompt: String.raw`A compound has $\mathrm{C} = 40.00\%$, $\mathrm{H} = 6.67\%$, $\mathrm{O} = 53.33\%$ and molecular molar mass $180\text{ g mol}^{-1}$. Find empirical and molecular formulae.`,
          steps: [
            String.raw`Assume $100\text{ g}$ sample: $40.00\text{ g C}$, $6.67\text{ g H}$, $53.33\text{ g O}$.`,
            String.raw`Moles: $n_{\mathrm{C}} = \frac{40}{12} = 3.333$; $n_{\mathrm{H}} = \frac{6.67}{1} = 6.67$; $n_{\mathrm{O}} = \frac{53.33}{16} = 3.333$.`,
            String.raw`Divide by smallest ($3.333$): $\mathrm{C} : \mathrm{H} : \mathrm{O} = 1 : 2.00 : 1 \implies \text{EF} = \ce{CH2O}$.`,
            String.raw`Empirical mass $M_E = 12 + 2(1) + 16 = 30\text{ g mol}^{-1} \implies k = \frac{180}{30} = 6$.`,
          ],
          finalAnswerLatex: String.raw`\text{EF} = \boxed{\ce{CH2O}}, \qquad \text{MF} = \boxed{\ce{C6H12O6}}`,
          takeaway: String.raw`Check back: $72/180 = 40\%$ C, $12/180 = 6.67\%$ H, $96/180 = 53.33\%$ O — 100% consistent.`,
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t7-m4',
      code: '7.4',
      title: 'Fractional Mole Ratios & Clean Multiplier Table',
      shortTitle: 'Fractional Ratios',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dividing by the smallest mole number frequently leaves clean rational fractions such as $1.5$, $1.33$, $1.25$, or $1.2$. NEVER blindly round $1.5$ to $2$ — clear the fraction across EVERY subscript using its denominator ($\\times 2, \\times 3, \\times 4, \\times 5$).',
      tables: [
        {
          title: 'Fraction-Clearing Multiplier Cheat Sheet',
          headers: ['Decimal Fractional Part', 'Exact Fraction Equivalent', 'Multiply ALL Ratios By', 'Resulting Integer Pair'],
          rows: [
            { cells: ['$1 : 1.50$', '$1 : \\frac{3}{2}$', '$\\times 2$', '$2 : 3$ (e.g. $\\ce{Fe2O3}$)'] },
            { cells: ['$1 : 1.33$', '$1 : \\frac{4}{3}$', '$\\times 3$', '$3 : 4$ (e.g. $\\ce{Fe3O4}$)'] },
            { cells: ['$1 : 1.25$', '$1 : \\frac{5}{4}$', '$\\times 4$', '$4 : 5$ (e.g. $\\ce{P4O5}$)'] },
            { cells: ['$1 : 1.20$', '$1 : \\frac{6}{5}$', '$\\times 5$', '$5 : 6$'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 't7-ex-2',
          title: 'Iron Oxide Fractional Ratio (1 : 1.5 → Fe₂O₃)',
          prompt: String.raw`An iron oxide contains $69.9\%$ Fe and $30.1\%$ O by mass ($A_{\mathrm{Fe}} = 56, A_{\mathrm{O}} = 16$). Determine its empirical formula.`,
          steps: [
            String.raw`$n_{\mathrm{Fe}} = 69.9/56 = 1.248$; $n_{\mathrm{O}} = 30.1/16 = 1.881$.`,
            String.raw`Divide by $1.248$: $\mathrm{Fe} : \mathrm{O} = 1 : 1.507 \approx 1 : 1.5$.`,
            String.raw`Multiply BOTH numbers by $2$: $\mathrm{Fe} = 2$, $\mathrm{O} = 3$.`,
          ],
          finalAnswerLatex: String.raw`\text{Empirical Formula} = \boxed{\ce{Fe2O3}}`,
          takeaway: 'Experimental rounding leaves 1.507 instead of 1.500 — clear ×2 rather than rounding to 2.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't7-m4-trap1',
          trap: String.raw`Rounding normalized mole ratio $1.33$ or $1.50$ down/up to the nearest integer.`,
          correction: String.raw`Round ONLY when within $\pm 0.05$ of an integer; otherwise spot $\frac{1}{2} (\times 2)$, $\frac{1}{3} (\times 3)$, $\frac{1}{4} (\times 4)$, or $\frac{1}{5} (\times 5)$.`,
        },
      ],
    },
    {
      id: 'c1-t7-m5',
      code: '7.5',
      title: 'Empirical Formula Directly from Mass Data',
      shortTitle: 'Direct Mass Data',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When experimental masses of elements in a weighed sample are supplied directly (rather than percentages), convert masses straight into moles ($n_i = m_i / A_i$) without wasting a step converting to percentages first!',
      workedExamples: [
        {
          id: 't7-ex-3',
          title: 'Copper–Oxygen Mass Experiment',
          prompt: String.raw`$1.27\text{ g}$ of copper reacts completely with oxygen to yield $1.59\text{ g}$ of copper oxide. Find the oxide empirical formula ($\mathrm{Cu}=63.5, \mathrm{O}=16$).`,
          steps: [
            String.raw`Oxygen gained $= 1.59 - 1.27 = 0.32\text{ g}$.`,
            String.raw`$n_{\mathrm{Cu}} = \frac{1.27}{63.5} = 0.020\text{ mol}$; $n_{\mathrm{O}} = \frac{0.32}{16} = 0.020\text{ mol}$.`,
            String.raw`Mole ratio $\mathrm{Cu} : \mathrm{O} = 0.020 : 0.020 = 1 : 1$.`,
          ],
          finalAnswerLatex: String.raw`\text{Empirical Formula} = \boxed{\ce{CuO}}`,
          takeaway: 'Subtract initial metal mass from final oxide mass to get oxygen mass, then divide by atomic masses immediately.',
        },
      ],
    },
    {
      id: 'c1-t7-m6',
      code: '7.6',
      title: 'Combustion Analysis (IISER Application)',
      shortTitle: 'Combustion Analysis',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'Complete combustion of an organic $\\text{C}_x\\text{H}_y\\text{O}_z$ sample traps all carbon as $\\ce{CO2}$ ($12/44$ of $m_{\\ce{CO2}}$ is C) and all hydrogen as $\\ce{H2O}$ ($2/18$ of $m_{\\ce{H2O}}$ is H). Assuming the sample contains **only C, H, and O**, oxygen mass is extracted by difference: $m_{\\mathrm{O}} = m_{\\text{sample}} - (m_{\\mathrm{C}} + m_{\\mathrm{H}})$.',
      formulas: [
        {
          id: 't7-m6-comb',
          title: 'Combustion C, H, O Extraction Equations',
          latex: String.raw`n_{\mathrm{C}} = n_{\ce{CO2}} = \frac{m_{\ce{CO2}}}{44}, \quad n_{\mathrm{H}} = 2 n_{\ce{H2O}} = \frac{2 m_{\ce{H2O}}}{18}, \quad m_{\mathrm{O}} = m_{\text{sample}} - (12 n_{\mathrm{C}} + 1 n_{\mathrm{H}})`,
          condition: 'Complete combustion; compound contains ONLY C, H, and O (no N, S, or halogens).',
          commonMistake: String.raw`Using $n_{\mathrm{H}} = n_{\ce{H2O}}$ without multiplying by 2 — each $\ce{H2O}$ carries TWO hydrogen atoms!`,
        },
      ],
      workedExamples: [
        {
          id: 't7-ex-4',
          title: 'Combustion of an Oxygenated Organic Compound',
          prompt: String.raw`Complete combustion of $3.0\text{ g}$ of a C, H, O organic compound ($M=60\text{ g/mol}$) produces $4.4\text{ g}$ $\ce{CO2}$ and $1.8\text{ g}$ $\ce{H2O}$. Determine its empirical and molecular formulae.`,
          assumptions: ['Complete combustion', 'Sample contains only C, H, O'],
          steps: [
            String.raw`$n_{\mathrm{C}} = \frac{4.4}{44} = 0.10\text{ mol} \implies m_{\mathrm{C}} = 0.10 \times 12 = 1.2\text{ g}$.`,
            String.raw`$n_{\mathrm{H}} = 2 \times \frac{1.8}{18} = 0.20\text{ mol} \implies m_{\mathrm{H}} = 0.20 \times 1 = 0.2\text{ g}$.`,
            String.raw`$m_{\mathrm{O}} = 3.0 - (1.2 + 0.2) = 1.6\text{ g} \implies n_{\mathrm{O}} = \frac{1.6}{16} = 0.10\text{ mol}$.`,
            String.raw`Ratio $\mathrm{C} : \mathrm{H} : \mathrm{O} = 0.10 : 0.20 : 0.10 = 1 : 2 : 1 \implies \text{EF} = \ce{CH2O}$ ($M_E = 30$).`,
            String.raw`Multiplier $k = 60 / 30 = 2 \implies \text{MF} = \ce{C2H4O2}$ (acetic acid / methyl formate).`,
          ],
          finalAnswerLatex: String.raw`\text{EF} = \boxed{\ce{CH2O}}, \qquad \text{MF} = \boxed{\ce{C2H4O2}}`,
          takeaway: 'Oxygen mass in combustion analysis MUST come from sample mass minus (C + H), NEVER from O in CO₂ + H₂O (because excess O₂ gas supplied oxygen!).',
          isQuickCore: true,
        },
        {
          id: 't7-ex-5',
          title: 'Pure Hydrocarbon Combustion (No Oxygen Atom)',
          prompt: String.raw`A $1.40\text{ g}$ pure hydrocarbon burns completely to yield $4.40\text{ g}$ $\ce{CO2}$ and $1.80\text{ g}$ $\ce{H2O}$. Verify if oxygen is present and find the EF.`,
          steps: [
            String.raw`$m_{\mathrm{C}} = 1.20\text{ g}$ ($0.10\text{ mol}$), $m_{\mathrm{H}} = 0.20\text{ g}$ ($0.20\text{ mol}$).`,
            String.raw`$m_{\mathrm{C}} + m_{\mathrm{H}} = 1.40\text{ g} = m_{\text{sample}} \implies m_{\mathrm{O}} = 0$ (no oxygen present!).`,
            String.raw`Ratio $\mathrm{C}:\mathrm{H} = 0.10 : 0.20 = 1 : 2 \implies \text{EF} = \ce{CH2}$.`,
          ],
          finalAnswerLatex: String.raw`m_{\mathrm{O}} = 0 \implies \text{EF} = \boxed{\ce{CH2}}`,
          takeaway: 'Checking $m_{\\mathrm{C}} + m_{\\mathrm{H}}$ vs. total sample mass confirms whether heteroatoms (O, N, Cl) are present.',
        },
      ],
    },
    {
      id: 'c1-t7-m7',
      code: '7.7',
      title: 'Hydrate Formula Determination from Mass Loss',
      shortTitle: 'Hydrate Formula',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Gentle heating drives off water of crystallization cleanly (assuming zero decomposition of the anhydrous salt), leaving dry salt mass to compare against lost water moles ($x = n_{\\ce{H2O}} / n_{\\text{salt}}$).',
      workedExamples: [
        {
          id: 't7-ex-6',
          title: 'Determining Hydration Water in Washing Soda',
          prompt: String.raw`On gentle heating, $2.86\text{ g}$ of hydrated sodium carbonate ($\ce{Na2CO3.\mathit{x}H2O}$) leaves $1.06\text{ g}$ of anhydrous residue ($M_{\ce{Na2CO3}} = 106$). Find $x$.`,
          assumptions: ['Complete dehydration without carbonate decomposition'],
          steps: [
            String.raw`Water driven off $= 2.86 - 1.06 = 1.80\text{ g} \implies n(\ce{H2O}) = \frac{1.80}{18} = 0.10\text{ mol}$.`,
            String.raw`Anhydrous salt moles $= n(\ce{Na2CO3}) = \frac{1.06}{106} = 0.010\text{ mol}$.`,
            String.raw`Ratio $x = \frac{n(\ce{H2O})}{n(\ce{Na2CO3})} = \frac{0.10}{0.010} = 10$.`,
          ],
          finalAnswerLatex: String.raw`x = \boxed{10} \implies \boxed{\ce{Na2CO3.10H2O}}`,
          takeaway: 'Divide moles of lost water strictly by moles of dry anhydrous residue.',
        },
      ],
    },
    {
      id: 'c1-t7-m8',
      code: '7.8',
      title: 'Interactive Empirical & Molecular Formula Solver',
      shortTitle: 'Interactive EF/MF Solver',
      priority: 'High',
      estimatedMinutes: 2,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Experiment with % compositions, combustion analysis CO₂/H₂O masses, hydrate mass loss, and inconsistent molecular mass detection live.',
      interactiveTool: 'empirical-formula-solver',
    },
  ],
  masterSummary: [
    String.raw`$\text{MF} = (\text{EF})_k$ where $k = M_{\text{mol}}/M_{\text{emp}} \in \mathbb{Z}^+$.`,
    String.raw`Fractional normalized ratios: $.5 \to \times 2$, $.33 \to \times 3$, $.25 \to \times 4$, $.2 \to \times 5$.`,
    String.raw`Combustion: $n_{\mathrm{C}} = m_{\ce{CO2}}/44$, $n_{\mathrm{H}} = 2 m_{\ce{H2O}}/18$, $m_{\mathrm{O}} = m_{\text{sample}} - m_{\mathrm{C}} - m_{\mathrm{H}}$.`,
  ],
  revisionChecklist: [
    'Never rounds fractional ratios like 1:1.5 or 1:1.33 prematurely.',
    'Remembers factor of 2 in hydrogen extraction from H₂O during combustion analysis.',
    'Can determine hydrate integer x cleanly from residue vs. mass loss.',
  ],
};
