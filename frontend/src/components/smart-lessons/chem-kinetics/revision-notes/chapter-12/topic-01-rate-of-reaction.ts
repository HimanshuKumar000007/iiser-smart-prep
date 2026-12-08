import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_RATE_OF_REACTION: ChemTopicData = {
  id: 'ch12-topic-01',
  number: 1,
  title: 'Rate of a Chemical Reaction',
  shortTitle: 'Reaction Rates',
  priority: 'High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (1.1–1.4)',
  syllabusCoverage: [
    'Average Rate (−Δ[R]/Δt) vs Instantaneous Rate (−d[R]/dt Tangent Slope)',
    'Stoichiometric Normalization Across Reactants & Products (aA + bB -> cC + dD)',
    'Rate of Disappearance (−d[A]/dt) vs Normalized Overall Reaction Rate r Trap',
    'Concentration vs Gas-Pressure Units of Reaction Rate & NCERT Worked Stoichiometry',
  ],
  overviewSummary:
    'Defines average and instantaneous chemical reaction rates, clarifies positive sign conventions across reactants/products, and eliminates stoichiometric coefficient mix-ups.',
  modules: [
    {
      id: 'mod-12-1-1',
      code: '1.1',
      title: 'Average vs Instantaneous Rate of Reaction',
      shortTitle: 'Average vs Instant Rate',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Rate of reaction** measures how rapidly reactant disappears or product forms per unit time. Because reactant concentration falls over time (slowing the reaction down except for zero order!), **average rate** spans a finite window $\\Delta t$, whereas **instantaneous rate** equals the exact **tangent slope** as $\\Delta t \\to 0$.',
      diagrams: ['kinetics-avg-instantaneous-slope'],
      diagramCaptions: {
        'kinetics-avg-instantaneous-slope': 'Secant line (r_avg) vs tangent slope (r_inst) alongside positive overall stoichiometric normalization.',
      },
      formulas: [
        {
          id: 'f-12-1-1',
          title: 'Average & Instantaneous Rate Definitions (Reactant $R \\to$ Product $P$)',
          latex: 'r_{\\text{avg}} = -\\frac{\\Delta[R]}{\\Delta t} = +\\frac{\\Delta[P]}{\\Delta t}, \\qquad r_{\\text{inst}} = -\\frac{d[R]}{dt} = +\\frac{d[P]}{dt}',
          symbols: 'Minus sign multiplies negative $\\Delta[R] = [R]_2 - [R]_1 < 0$ so reaction rate $r$ stays **strictly positive**!',
          units: '$\\text{mol L}^{-1}\\text{s}^{-1}$ (solutions) or $\\text{atm s}^{-1}$ / $\\text{bar s}^{-1}$ (gases)',
        },
      ],
      rapidSummary: [
        'Reaction rate is ALWAYS reported as a positive quantity; negative sign on $-d[R]/dt$ cancels decreasing $[R]$.',
      ],
    },
    {
      id: 'mod-12-1-2',
      code: '1.2',
      title: 'Stoichiometric Normalization Across Multi-Species Equations',
      shortTitle: 'Stoichiometric Rates',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For any general reaction **$a\\text{A} + b\\text{B} \\to c\\text{C} + d\\text{D}$**, species change at rates proportional to their coefficients. Dividing each individual rate by its **stoichiometric coefficient** yields ONE unique **overall rate of reaction ($r$)**!',
      formulas: [
        {
          id: 'f-12-1-2',
          title: 'Normalized Overall Reaction Rate Identity',
          latex: 'r = -\\frac{1}{a}\\frac{d[\\text{A}]}{dt} = -\\frac{1}{b}\\frac{d[\\text{B}]}{dt} = +\\frac{1}{c}\\frac{d[\\text{C}]}{dt} = +\\frac{1}{d}\\frac{d[\\text{D}]}{dt}',
          symbols: 'For $\\ce{2N2O5 -> 4NO2 + O2}$: $r = -\\frac{1}{2}\\frac{d[\\ce{N2O5}]}{dt} = +\\frac{1}{4}\\frac{d[\\ce{NO2}]}{dt} = +\\frac{d[\\ce{O2}]}{dt}$',
          units: '$\\text{M s}^{-1}$ or $\\text{mol L}^{-1}\\text{min}^{-1}$',
          commonMistake: 'Applying the **same coefficient** when the question asks for **rate of disappearance of A** instead of overall reaction rate $r$!',
        },
      ],
      rapidSummary: [
        '**Key Distinction**: Rate of reaction $r = -\\frac{1}{a}\\frac{d[A]}{dt}$, whereas Rate of disappearance of $A = -\\frac{d[A]}{dt}$ (NO $1/a$ factor!).',
      ],
    },
    {
      id: 'mod-12-1-3',
      code: '1.3',
      title: 'Speeding Through Appearance vs Disappearance Conversions',
      shortTitle: 'Appearance/Disappearance',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Questions routinely test **Haber ammonia synthesis** ($\\ce{N2 + 3H2 -> 2NH3}$) or **bromide–bromate oxidation** ($\\ce{5Br- + BrO3- + 6H+ -> 3Br2 + 3H2O}$): convert ANY species into overall $r$ FIRST, then multiply by target stoichiometry!',
      workedExamples: [
        {
          id: 'ex-12-1-3',
          title: 'NCERT Benchmark: $\\ce{2N2O5 -> 4NO2 + O2}$ Differential Rates',
          prompt: 'If $\\ce{NO2}$ forms at $+d[\\ce{NO2}]/dt = 2.8 \\times 10^{-3}\\text{ M s}^{-1}$, compute (a) overall rate $r$, (b) rate of disappearance of $\\ce{N2O5}$, and (c) $+d[\\ce{O2}]/dt$.',
          steps: [
            '(a) Overall $r = \\frac{1}{4}\\frac{d[\\ce{NO2}]}{dt} = 2.8\\times 10^{-3} / 4 = 7.0 \\times 10^{-4}\\text{ M s}^{-1}$.',
            '(b) Disappearance $-d[\\ce{N2O5}]/dt = 2\\,r = 1.4 \\times 10^{-3}\\text{ M s}^{-1}$.',
            '(c) Appearance $+d[\\ce{O2}]/dt = 1\\,r = 7.0 \\times 10^{-4}\\text{ M s}^{-1}$.',
          ],
          finalAnswerLatex: 'r = 7.0\\times 10^{-4}, \\quad -\\frac{d[\\ce{N2O5}]}{dt} = 1.4\\times 10^{-3}\\text{ M s}^{-1}',
          takeaway: 'Check denominator match directly: $-\\frac{d[\\ce{N2O5}]}{dt} = \\frac{2}{4}\\frac{d[\\ce{NO2}]}{dt} = \\frac{1}{2}\\frac{d[\\ce{NO2}]}{dt}$.',
        },
      ],
      rapidSummary: [
        'Instant ratio: $(1/a)(-d[A]/dt) = (1/c)(+d[C]/dt) \\implies$ cross-multiply ratios only, never keep negative magnitudes!',
      ],
    },
    {
      id: 'mod-12-1-4',
      code: '1.4',
      title: 'Thermodynamic Feasibility vs Kinetic Speed Check',
      shortTitle: 'Thermodynamics vs Kinetics',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A strongly negative $\\Delta_r G < 0$ (such as diamond $\\to$ graphite or $2\\ce{H2 + O2 -> 2H2O}$ at room $T$) proves reaction **feasibility**, NOT **speed**: high activation energy makes many spontaneous reactions immeasurably slow without heat or a catalyst!',
      rapidSummary: [
        'Thermodynamics ($\\Delta G, K_{\\text{eq}}$) tells extent & direction; Kinetics ($E_a, k$) tells time scale & mechanism!',
      ],
    },
  ],
  masterSummary: [
    'Average rate spans $\\Delta t$; instantaneous rate equals the tangent slope $-d[R]/dt$ at instant $t$.',
    'Normalize by stoichiometry ($r = -\\frac{1}{a}\\frac{d[A]}{dt}$) ONLY for overall reaction rate, never for species disappearance rate ($-d[A]/dt$).',
    'Negative $\\Delta_r G$ guarantees thermodynamic possibility, never fast reaction rate.',
  ],
  revisionChecklist: [
    'Checked difference between $-d[A]/dt$ vs overall $r$ on Haber $\\ce{NH3}$ and $\\ce{N2O5}$ decompositions.',
    'Verified concentration units ($\\text{mol L}^{-1}\\text{s}^{-1}$) and gas-pressure rate units ($\\text{bar s}^{-1}$).',
  ],
};
