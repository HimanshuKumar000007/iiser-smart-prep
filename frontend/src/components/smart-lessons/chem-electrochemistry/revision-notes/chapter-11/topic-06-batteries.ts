import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_BATTERIES: ChemTopicData = {
  id: 'ch11-topic-06',
  number: 6,
  title: 'Batteries',
  shortTitle: 'Batteries',
  priority: 'High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (6.1–6.3)',
  syllabusCoverage: [
    'Primary Batteries: Dry Cell (Leclanché) Half-Reactions & NH₃ Complexation vs Mercury Cell Constant 1.35 V',
    'Secondary Rechargeable Lead Storage Battery (38% H₂SO₄) & Discharge vs Charge Chemistry',
    'Nickel–Cadmium (Ni–Cd) Rechargeable Cell & Commercial Capacity Rating (Ah -> C/Wh)',
  ],
  overviewSummary:
    'Compares non-rechargeable primary cells against reversible secondary batteries, focusing strictly on electrode chemistry, voltage stability, and why lead-acid electrolyte density drops during discharge.',
  modules: [
    {
      id: 'mod-11-6-1',
      code: '6.1',
      title: 'Primary Batteries: Dry Cell ($\\sim 1.5\\text{ V}$) vs Mercury Cell (Constant $1.35\\text{ V}$)',
      shortTitle: 'Dry & Mercury Cells',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Primary batteries** cannot be reversed economically once discharged. A **Leclanché dry cell** produces $\\sim 1.5\\text{ V}$ whose voltage fades during use as ionic activities drop, whereas a **Mercury button cell** maintains a remarkably flat **$1.35\\text{ V}$** throughout its entire service life!',
      chemicalEquations: [
        {
          id: 'eq-11-6-1a',
          title: 'Dry Cell Anode, Cathode & Ammonia Complexation',
          ce: '\\ce{Zn(s) -> Zn^{2+} + 2e-}, \\qquad \\ce{MnO2 + NH4+ + e- -> MnO(OH) + NH3}',
          note: 'Released $\\ce{NH3}$ complexes $\\ce{Zn^{2+}}$ as $[\\ce{Zn(NH3)4}]^{2+}$ preventing free ammonia gas bursting! Carbon graphite rod serves purely as inert current collector.',
        },
        {
          id: 'eq-11-6-1b',
          title: 'Mercury Cell Net Reaction (All Pure Condensed Phases!)',
          ce: '\\ce{Zn(Hg) + HgO(s) -> ZnO(s) + Hg(l)} \\qquad (E \\approx 1.35\\text{ V constant})',
          note: 'Overall reaction contains ZERO dissolved ions whose concentration changes with time $\\implies Q \\approx 1$ always $\\implies$ rock-steady EMF!',
        },
      ],
      traps: [
        {
          id: 't-11-6-1',
          trap: 'Saying Mn is reduced to $+2$ ($\\ce{Mn^{2+}}$) in a commercial dry cell cathode.',
          correction: 'Manganese drops from $+4$ in $\\ce{MnO2}$ to **$+3$** inside solid oxyhydroxide **$\\ce{MnO(OH)}$**!',
        },
      ],
      rapidSummary: [
        'Why does a Mercury cell keep a constant $1.35\\text{ V}$? Zero soluble ion net change in overall stoichiometry ($Q = \\text{const}$)!',
      ],
    },
    {
      id: 'mod-11-6-2',
      code: '6.2',
      title: 'Lead Storage Battery ($38\\%\\,\\ce{H2SO4}$): Discharge vs Recharging',
      shortTitle: 'Lead Storage Battery',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each automotive **lead-acid cell ($\\sim 2.0\\text{ V}$, $6\\text{ cells} = 12\\text{ V}$)** uses spongy **$\\ce{Pb}$** anode and **$\\ce{PbO2}$-packed** cathode submerged in **$38\\%\\,\\ce{H2SO4}$**. During **discharge**, $\\ce{H2SO4}$ is **consumed** to coat BOTH plates with insoluble **$\\ce{PbSO4(s)}$**, lowering acid density from $\\sim 1.30$ down below $1.15\\text{ g cm}^{-3}$!',
      chemicalEquations: [
        {
          id: 'eq-11-6-2',
          title: 'Lead-Acid Reversible Discharge ⇌ Charge Cycle',
          ce: '\\ce{Pb(s) + PbO2(s) + 2H2SO4(aq) <=> 2PbSO4(s) + 2H2O(l)}',
          note: 'Forward ($\\rightarrow$): Discharge consumes $\\ce{H2SO4}$, forms water, deposits $\\ce{PbSO4}$ on BOTH plates! Reverse ($\\leftarrow$): Charging regenerates $\\ce{H2SO4}$, restoring density.',
        },
      ],
      rapidSummary: [
        'Hydrometer testing checks battery state because discharging consumes $\\ce{H2SO4}$ ($d \\downarrow$) while charging regenerates $\\ce{H2SO4}$ ($d \\uparrow$)!',
      ],
    },
    {
      id: 'mod-11-6-3',
      code: '6.3',
      title: 'Nickel–Cadmium (Ni–Cd) Battery & Electrical Capacity Ratings',
      shortTitle: 'Ni–Cd & Capacity Matrix',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **Nickel–Cadmium cell ($\\sim 1.4\\text{ V}$)** replaces acidic $\\ce{H2SO4}$ with alkaline $\\ce{KOH}$ around $\\ce{Cd}$ anode and $\\ce{NiO(OH)}$ cathode—lasting far longer than lead-acid with solid-state hydroxide reversibility.',
      diagrams: ['batteries-primary-secondary-map'],
      diagramCaptions: {
        'batteries-primary-secondary-map': 'Anode, cathode, electrolyte, and voltage-stability taxonomy across all four NCERT batteries.',
      },
      chemicalEquations: [
        {
          id: 'eq-11-6-3',
          title: 'Ni–Cd Overall Discharge/Recharge Equilibrium',
          ce: '\\ce{Cd(s) + 2NiO(OH)(s) + 2H2O(l) <=> Cd(OH)2(s) + 2Ni(OH)2(s)}',
        },
      ],
      rapidSummary: [
        '$1\\text{ Ah} = 3600\\text{ C}$; Energy (J) $= \\text{Voltage (V)} \\times \\text{Charge (C)}$.',
      ],
    },
  ],
  masterSummary: [
    'Dry cell Mn changes $+4 \\to +3$ ($\\ce{MnO(OH)}$) and traps $\\ce{NH3}$ inside $[\\ce{Zn(NH3)4}]^{2+}$.',
    'Mercury cell ($1.35\\text{ V}$) stays constant because $\\ce{Zn(Hg) + HgO -> ZnO + Hg}$ holds no aqueous ion concentration term.',
    'Lead-acid battery ($38\\%\\,\\ce{H2SO4}$) deposits solid $\\ce{PbSO4}$ on BOTH plates and consumes acid during discharge.',
  ],
  revisionChecklist: [
    'Memorized anode/cathode reactions for Dry, Mercury, Lead-Acid, and Ni–Cd cells.',
    'Explained why Lead-Acid acid density drops on discharge.',
  ],
};
