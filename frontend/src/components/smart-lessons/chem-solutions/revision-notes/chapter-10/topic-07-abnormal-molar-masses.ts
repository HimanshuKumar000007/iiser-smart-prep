import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_ABNORMAL_MOLAR_MASSES: ChemTopicData = {
  id: 'ch10-topic-07',
  number: 7,
  title: 'Abnormal Molar Masses',
  shortTitle: 'Abnormal Masses & i',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (7.1–7.4)',
  syllabusCoverage: [
    'Origin of Abnormal Molar Masses When Particle Count Changes via Association or Dissociation',
    'Three Equivalent Definitions of van ’t Hoff Factor (i) & Modified Colligative Laws',
    'Electrolyte Dissociation: i = 1 + α(ν − 1), Infinite Dilution Limit & Weak-Acid K_a Links',
    'Carboxylic Acid Association (Dimerization / n-merization): i = 1 − α(1 − 1/n) & Benzene/Water Contrast',
  ],
  overviewSummary:
    'Resolves every ion-splitting and H-bonded dimerization discrepancy through the van ’t Hoff factor $i = M_{\\text{normal}} / M_{\\text{observed}}$, connecting $i$, degree $\\alpha$, and acid/association equilibrium constants $K_a / K_c$.',
  modules: [
    {
      id: 'mod-10-7-1',
      code: '7.1',
      title: 'Why Experimental Molar Masses Deviate: Inverse Colligative Scaling',
      shortTitle: 'Abnormal Molar Mass',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Since colligative equations infer **$M_{\\text{observed}} \\propto 1 / \\text{Colligative Shift}$**, any process multiplying particle count (**dissociation**) inflates colligative shifts and yields an **abnormally SMALL $M_{\\text{obs}}$** (e.g. $\\ce{KCl}$ looks like $\\sim 37.2\\text{ g/mol}$ instead of $74.5$), whereas clustering (**association**) shrinks particle count and yields an **abnormally LARGE $M_{\\text{obs}}$** (e.g. benzoic acid looks like $\\sim 244\\text{ g/mol}$ instead of $122$)!',
      tables: [
        {
          title: 'Direction of van ’t Hoff Factor $i$, Colligative Shifts & Apparent Molar Mass',
          headers: ['Microscopic Behaviour', 'Particle Multiplier $i$', 'Observed Colligative Shift', 'Measured $M_{\\text{obs}}$ vs True $M_{\\text{norm}}$'],
          rows: [
            { cells: ['No dissociation / association (urea, glucose)', '$i = 1$', 'Matches ideal normal formula', '$M_{\\text{obs}} = M_{\\text{normal}}$'] },
            { cells: ['Electrolyte dissociation ($\\ce{NaCl, BaCl2, K2SO4}$)', '$i > 1$', 'LARGER than normal ($\\times i$)', '$M_{\\text{obs}} < M_{\\text{normal}}$ ($\\div i$)'] },
            { cells: ['Solute association (benzoic/acetic acid in $\\ce{C6H6}$)', '$i < 1$', 'SMALLER than normal ($\\times i$)', '$M_{\\text{obs}} > M_{\\text{normal}}$ ($\\div i$)'] },
          ],
        },
      ],
      rapidSummary: [
        'Shortcut: Dissociation doubles/triples particles $\\implies$ divides apparent molar mass ($M_{\\text{obs}} < M_{\\text{norm}}$); Dimerization halves particles $\\implies$ doubles apparent molar mass ($M_{\\text{obs}} > M_{\\text{norm}}$)!',
      ],
    },
    {
      id: 'mod-10-7-2',
      code: '7.2',
      title: 'The van ’t Hoff Factor ($i$) & Corrected Colligative Suite',
      shortTitle: 'van ’t Hoff Factor i',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'van ’t Hoff introduced the factor **$i$** to rescue all colligative equations universally across ideal non-electrolytes, strong/weak electrolytes, and associating carboxylic acids.',
      diagrams: ['vant-hoff-dissociation-association'],
      diagramCaptions: {
        'vant-hoff-dissociation-association': 'Visual particle contrast between electrolyte splitting (i > 1) and H-bonded dimerization (i < 1).',
      },
      formulas: [
        {
          id: 'f-10-7-2',
          title: 'Three Equivalent Definitions of $i$ + Corrected Colligative Suite',
          latex: 'i = \\frac{M_{\\text{normal}}}{M_{\\text{abnormal}}} = \\frac{\\text{Observed colligative property}}{\\text{Calculated normal property}} = \\frac{\\text{Total moles after dissoc/assoc}}{\\text{Initial moles added}}',
          symbols: 'Modified laws: $\\frac{p_1^\\circ - p_1}{p_1} = i\\frac{n_2}{n_1}$, $\\Delta T_b = i K_b m$, $\\Delta T_f = i K_f m$, $\\Pi = i C R T$',
          units: 'Dimensionless factor $i > 0$',
          commonMistake: 'Inverting $M_{\\text{norm}}/M_{\\text{obs}}$! Remember $i$ sits directly IN THE NUMERATOR of $\\Delta T_f$, so $i = M_{\\text{norm}} / M_{\\text{obs}}$ (NOT $M_{\\text{obs}}/M_{\\text{norm}}$)!',
        },
      ],
      rapidSummary: [
        'For comparing colligative magnitudes across equimolar/equimolal solutions at equal $T$, compare **$i \\times m$** (or **$i \\times C$**)!',
      ],
    },
    {
      id: 'mod-10-7-3',
      code: '7.3',
      title: 'Dissociation ($i > 1$), Degree of Dissociation ($\\alpha$) & Equilibrium $K_a$',
      shortTitle: 'Dissociation α & K_a',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Suppose $1\\text{ mol}$ electrolyte $A_x B_y$ splits into $\\nu = x + y$ ions with fractional dissociation $\\alpha$: $(1 - \\alpha)\\text{ mol}$ undissociated + $\\nu\\alpha\\text{ mol}$ ions = **$1 + \\alpha(\\nu - 1)$** total moles. Hence **$i = 1 + \\alpha(\\nu - 1)$** and **$\\alpha = (i - 1)/(\\nu - 1)$**!',
      formulas: [
        {
          id: 'f-10-7-3',
          title: 'Dissociation Algebra + Weak Electrolyte Ostwald Link',
          latex: 'i = 1 + \\alpha(\\nu - 1) \\implies \\alpha = \\frac{i - 1}{\\nu - 1}, \\qquad K_a = \\frac{C\\alpha^2}{1 - \\alpha}\\;\\text{or}\\;\\frac{m\\alpha^2}{1 - \\alpha}',
          symbols: 'At **infinite dilution**: inter-ionic Debye–Hückel attraction vanishes so strong electrolytes reach limiting $\\nu$ ($\\ce{NaCl} \\to 2, \\ce{K2SO4} \\to 3, \\ce{K4[Fe(CN)6]} \\to 5$)',
          units: '$\\alpha \\in [0, 1]$',
          condition: 'Check $0.1\\text{ M}$ real $\\ce{KCl}$ vs infinite dilution: $i \\approx 1.85$ at $0.1\\text{ M}$ due to ion pairing, approaching $2.00$ as $C \\to 0$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-7-3',
          title: 'NCERT Intext/Exercise 2.13 Pattern: Weak Monobasic Acid $\\Delta T_f \\to i \\to \\alpha \\to K_a$',
          prompt: '$0.01\\text{ m}$ aqueous $\\ce{CH3COOH}$ freezes at $-0.0193^\\circ\\text{C}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$). Find van ’t Hoff $i$, degree of ionization $\\alpha$, and $K_a$.',
          steps: [
            '$\\Delta T_f = 0.0193\\text{ K} = i \\times 1.86 \\times 0.01 \\implies i = 0.0193 / 0.0186 = 1.038$.',
            'Since $\\ce{CH3COOH <=> H+ + CH3COO-}$ gives $\\nu = 2$: $\\alpha = (i - 1)/(2 - 1) = 0.038$ ($3.8\\%$).',
            'Taking dilute aqueous $C \\approx m = 0.01\\text{ M}$: $K_a = \\frac{m\\alpha^2}{1 - \\alpha} = \\frac{0.01 \\times (0.038)^2}{0.962} \\approx 1.5 \\times 10^{-5}$.',
          ],
          finalAnswerLatex: 'i = 1.038, \\quad \\alpha = 0.038, \\quad K_a \\approx 1.5 \\times 10^{-5}',
          takeaway: 'Thermodynamics ($\\Delta T_f$) measures total particle count ($i$), unlocking Ionic Equilibrium ($\\alpha, K_a$) cleanly!',
        },
      ],
      rapidSummary: [
        'Always verify $\\nu$ from complex brackets first: $\\ce{K3[Fe(CN)6]}$ splits into **4 ions** ($3\\ce{K+} + 1[\\text{Fe(CN)}_6]^{3-}$), NOT 10!',
      ],
    },
    {
      id: 'mod-10-7-4',
      code: '7.4',
      title: 'Association ($i < 1$): Carboxylic Acid Dimerization in Non-Polar Solvents',
      shortTitle: 'Association & Dimer Lab',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In low-dielectric aprotic solvents like **benzene or $\\ce{CCl4}$**, carboxylic acids ($\\ce{CH3COOH}$, $\\ce{C6H5COOH}$) pair via **cyclic double hydrogen bonds** ($nA \\rightleftharpoons A_n$). Losing $(1 - 1/n)$ moles per mole converted lowers total particles to **$i = 1 - \\alpha(1 - 1/n)$**!',
      interactiveTool: 'vant-hoff-abnormal-lab',
      formulas: [
        {
          id: 'f-10-7-4',
          title: 'General $n$-mer Association & Benzoic Acid Dimer Benchmark',
          latex: 'i = 1 - \\alpha\\left(1 - \\frac{1}{n}\\right) \\implies \\alpha = \\frac{n(1 - i)}{n - 1}, \\qquad \\text{For dimerization } (n=2):\\; i = 1 - \\frac{\\alpha}{2} \\implies \\alpha = 2(1 - i)',
          symbols: 'Acetic acid ($M = 60$) or Benzoic acid ($M = 122$) in benzene gives $i \\approx 0.5$ ($100\\%$ dimerized, $M_{\\text{obs}} \\approx 120$ or $244\\text{ g mol}^{-1}$)',
          units: '$i \\in [1/n, 1]$',
          commonMistake: 'Confusing **same solute in different solvents**: $\\ce{CH3COOH}$ in **WATER** ionizes ($i > 1$), whereas $\\ce{CH3COOH}$ in **BENZENE** dimerizes ($i < 1$)! Always read the solvent!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-7-4',
          title: 'NCERT Example 2.12: $2\\text{ g}$ Benzoic Acid in $25\\text{ g}$ Benzene ($K_f = 4.9\\text{ K kg mol}^{-1}$)',
          prompt: '$2\\text{ g}$ benzoic acid ($M_{\\text{norm}} = 122\\text{ g mol}^{-1}$) dissolved in $25\\text{ g}$ benzene depresses freezing point by $\\Delta T_f = 1.62\\text{ K}$ ($K_f = 4.9$). Find percentage dimerization ($n=2$).',
          steps: [
            'Apparent molar mass from unmodified formula: $M_{\\text{obs}} = \\frac{1000\\times 4.9\\times 2}{25\\times 1.62} = 241.98\\text{ g mol}^{-1}$.',
            '$i = M_{\\text{norm}} / M_{\\text{obs}} = 122 / 241.98 = 0.504$.',
            'Since $n=2$ (dimerization), $\\alpha = 2(1 - i) = 2(1 - 0.504) = 0.992 = 99.2\\%$!',
          ],
          finalAnswerLatex: 'M_{\\text{obs}} = 242\\text{ g mol}^{-1}, \\qquad i = 0.504, \\qquad \\alpha = 99.2\\%',
          takeaway: 'Nearly $100\\%$ cyclic H-bonded dimer formation doubles measured molar mass from $122$ to $242\\text{ g mol}^{-1}$.',
        },
      ],
      rapidSummary: [
        'For dimerization ($n=2$): $\\alpha = 2(1 - i)$ immediately! Check your intuition: if $i = 0.6$, $\\alpha = 2(0.4) = 80\\%$ dimerized.',
      ],
    },
  ],
  masterSummary: [
    '$i = M_{\\text{normal}}/M_{\\text{observed}}$ directly rescues all four colligative laws.',
    'Dissociation: $i = 1 + \\alpha(\\nu - 1) > 1$; Association: $i = 1 - \\alpha(1 - 1/n) < 1$ (dimer: $1 - \\alpha/2$).',
    'Solvent controls solute fate: $\\ce{CH3COOH}$ in water partially dissociates ($i > 1$), while in benzene it dimerizes ($i \\approx 0.5 < 1$).',
  ],
  revisionChecklist: [
    'Verified sign conventions on $i = M_{\\text{norm}}/M_{\\text{obs}}$ so association gives $M_{\\text{obs}} > M_{\\text{norm}}$.',
    'Solved NCERT Benzoic acid dimerization and weak acid $\\Delta T_f \\to K_a$ numerically.',
    'Explored both Dissociation ($\\nu$) and Association ($n$) sliders in Interactive Lab 7.',
  ],
};
