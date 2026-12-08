import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_FUEL_CELLS: ChemTopicData = {
  id: 'ch11-topic-07',
  number: 7,
  title: 'Fuel Cells',
  shortTitle: 'Fuel Cells',
  priority: 'High',
  estimatedMinutes: 13,
  recommendedModulesLabel: '3 Modules (7.1–7.3)',
  syllabusCoverage: [
    'Hydrogen–Oxygen Alkaline Fuel Cell Construction (Porous Carbon + Pt/Pd Catalysts, Apollo Mission)',
    'Alkaline Half-Cell Reactions & Continuous Reactant Feed Advantage over Stored Batteries',
    'Thermodynamic Efficiency η = Δ_r G / Δ_r H (~83% Ideal, ~70% Practical) vs ~40% Heat Engines',
  ],
  overviewSummary:
    'Details the continuous-feed $\\ce{H2–O2}$ alkaline fuel cell used on Apollo spacecraft, half-cell balance in hot $\\ce{NaOH}$, and thermodynamic efficiency $\\Delta G / \\Delta H$ beating thermal Carnot limits.',
  modules: [
    {
      id: 'mod-11-7-1',
      code: '7.1',
      title: 'The $\\ce{H2–O2}$ Fuel Cell Architecture & Continuous Operation',
      shortTitle: 'H₂–O₂ Fuel Cell',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Fuel cells** convert combustion energy of fuels ($\\ce{H2, CH4, CH3OH}$) **directly into electricity** via continuous gas flow through **porous carbon electrodes impregnated with finely divided Pt/Pd catalysts**—requiring zero recharging as long as reactants flow! Famously powered the **Apollo space programme** while yielding pure drinkable water.',
      diagrams: ['h2-o2-fuel-cell-schematic'],
      diagramCaptions: {
        'h2-o2-fuel-cell-schematic': 'Alkaline H₂–O₂ fuel cell compartments showing OH⁻ migration, catalyst electrodes, and pure H₂O product.',
      },
      rapidSummary: [
        'Unlike ordinary batteries storing finite reagents internally, fuel cells run continuously from external fuel + oxidizer feeds.',
      ],
    },
    {
      id: 'mod-11-7-2',
      code: '7.2',
      title: 'Alkaline Electrolyte Half-Reactions ($\\ce{NaOH(aq)}$)',
      shortTitle: 'Electrode Reactions',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      interactiveTool: 'battery-fuel-cell-explorer-lab',
      conceptSnapshot:
        'Bubbling $\\ce{H2}$ and $\\ce{O2}$ through porous carbon into concentrated aqueous $\\ce{NaOH/KOH}$ ($\\sim 200^\\circ\\text{C}$) sustains steady hydroxide exchange with net pure liquid water product ($E^\\circ = 1.23\\text{ V}$).',
      chemicalEquations: [
        {
          id: 'eq-11-7-2',
          title: 'Alkaline H₂–O₂ Fuel Cell Anode, Cathode & Net',
          ce: '\\text{Anode: } \\ce{2H2(g) + 4OH-(aq) -> 4H2O(l) + 4e-}, \\qquad \\text{Cathode: } \\ce{O2(g) + 2H2O(l) + 4e- -> 4OH-(aq)}',
          note: 'Summing gives clean net combustion without flame loss: $2\\ce{H2(g) + O2(g) -> 2H2O(l)}$.',
        },
      ],
      rapidSummary: [
        '$\\ce{OH-}$ ion balance stays completely conserved inside hot $\\ce{NaOH(aq)}$ while liquid water distills cleanly off.',
      ],
    },
    {
      id: 'mod-11-7-3',
      code: '7.3',
      title: 'Thermodynamic Fuel-Cell Efficiency ($\\eta = \\Delta_r G / \\Delta_r H$)',
      shortTitle: 'η = ΔG / ΔH Efficiency',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Thermal coal/steam power plants convert heat $\\Delta H$ into work subject to Carnot heat-engine losses ($\\sim 40\\%$ practical efficiency). Fuel cells convert chemical free energy **$\\Delta G$ directly to electrical work**, hitting **$70\\%$ practical efficiency** (up to **$83\\%$ theoretical** for liquid water at $298\\text{ K}$)!',
      formulas: [
        {
          id: 'f-11-7-3',
          title: 'Thermodynamic & Voltage Fuel-Cell Efficiency',
          latex: '\\eta_{\\text{thermo}} = \\frac{\\Delta_r G}{\\Delta_r H} = \\frac{-nFE_{\\text{cell}}}{\\Delta_r H} \\xrightarrow{298\\text{ K, } \\ce{H2O(l)}} \\frac{-237.1\\text{ kJ mol}^{-1}}{-285.8\\text{ kJ mol}^{-1}} \\approx 83\\%',
          symbols: 'Notice ideal $E^\\circ_{\\text{H2-O2}} = 237100 / (2 \\times 96485) = +1.229\\text{ V} \\approx 1.23\\text{ V}$!',
          units: 'Dimensionless fraction or percentage ($\\sim 70\\%$ practical)',
        },
      ],
      rapidSummary: [
        'Fuel cell theoretical maximum efficiency equals **$\\Delta_r G / \\Delta_r H$**, bypassing thermal Carnot limits!',
      ],
    },
  ],
  masterSummary: [
    'Alkaline $\\ce{H2–O2}$ fuel cell oxidizes $\\ce{H2}$ with $\\ce{OH-}$ at porous C/Pt anode and reduces $\\ce{O2}$ at cathode.',
    'Continuous fuel supply + clean water exhaust + $\\sim 70\\%$ real efficiency (vs $\\sim 40\\%$ thermal) explain space/clean-energy utility.',
  ],
  revisionChecklist: [
    'Verified $\\eta = \\Delta G / \\Delta H = 83\\%$ benchmark and inspected Fuel Cell tab in Interactive Lab 7.',
  ],
};
