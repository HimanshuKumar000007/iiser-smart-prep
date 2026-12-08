import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_ELECTROCHEMICAL_CELLS: ChemTopicData = {
  id: 'ch11-topic-01',
  number: 1,
  title: 'Electrochemical Cells',
  shortTitle: 'Electrochemical Cells',
  priority: 'Medium',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (1.1–1.3)',
  syllabusCoverage: [
    'Spontaneous Galvanic (Voltaic) Energy Generation vs Non-Spontaneous Electrolytic Cells',
    'Daniell Cell Under External Opposing Voltage (V_ext < 1.10 V, = 1.10 V, > 1.10 V)',
    'Metallic (Electronic) vs Electrolytic (Ionic) Conduction Mechanisms & Temperature Trends',
  ],
  overviewSummary:
    'Contrasts chemical-to-electrical galvanic cells with electricity-driven electrolytic cells, clarifies reversible opposition voltage thresholds, and separates metallic vs ionic conduction physics.',
  modules: [
    {
      id: 'mod-11-1-1',
      code: '1.1',
      title: 'Galvanic vs Electrolytic Cells — Thermodynamics & Sign Polarity',
      shortTitle: 'Galvanic vs Electrolytic',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In BOTH galvanic and electrolytic cells, **oxidation ALWAYS occurs at the anode** and **reduction ALWAYS occurs at the cathode**. What flips between them is the **external electrical sign** and **spontaneity ($\\Delta G$)**!',
      tables: [
        {
          title: 'Core Distinction Between Galvanic & Electrolytic Cells',
          headers: ['Criterion', 'Galvanic / Voltaic Cell', 'Electrolytic Cell'],
          rows: [
            { cells: ['Energy Conversion', 'Chemical $\\to$ Electrical', 'Electrical $\\to$ Chemical'] },
            { cells: ['Spontaneity & $\\Delta_r G$', 'Spontaneous ($\\Delta_r G < 0$, $E_{\\text{cell}} > 0$)', 'Non-spontaneous ($\\Delta_r G > 0$, external DC drives it)'] },
            { cells: ['Anode Site & Polarity', 'Oxidation occurs here; **NEGATIVE ($-$)**', 'Oxidation STILL occurs here; **POSITIVE ($+$)**'] },
            { cells: ['Cathode Site & Polarity', 'Reduction occurs here; **POSITIVE ($+$)**', 'Reduction STILL occurs here; **NEGATIVE ($-$)**'] },
            { cells: ['Salt Bridge / Mixing', 'Two half-cells linked via salt bridge', 'Single molten/aqueous tank (or diaphragm)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-11-1-1',
          trap: 'Memorizing "Anode = Negative" universally across all cells.',
          correction: 'Only **Galvanic** anodes are negative ($-$); **Electrolytic** anodes connected to the battery $+$ terminal are **POSITIVE ($+$)**! **Process never flips**: Anode = Oxidation ALWAYS.',
        },
      ],
      rapidSummary: [
        '**An Ox / Red Cat** (Anode Oxidation, Reduction Cathode) holds unconditionally in EVERY electrochemical device.',
      ],
    },
    {
      id: 'mod-11-1-2',
      code: '1.2',
      title: 'Daniell Cell Under External Opposing Potential ($V_{\\text{ext}}$)',
      shortTitle: 'Opposing V_ext Regimes',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Connecting an adjustable opposing external voltage $V_{\\text{ext}}$ across a standard Daniell cell ($E^\\circ = 1.10\\text{ V}$) sweeps smoothly from **spontaneous galvanic** ($V_{\\text{ext}} < 1.10\\text{ V}$) through **reversible null balance** ($V_{\\text{ext}} = 1.10\\text{ V}$) into **reversed electrolytic recharging** ($V_{\\text{ext}} > 1.10\\text{ V}$)!',
      diagrams: ['echem-daniell-opposition-regimes'],
      diagramCaptions: {
        'echem-daniell-opposition-regimes': 'Comparing electron flow, current direction, and Zn/Cu electrode mass changes across the three V_ext regimes.',
      },
      keyPoints: [
        { id: 'kp-11-1-2a', text: '$V_{\\text{ext}} < 1.10\\text{ V}$: electrons travel **$\\text{Zn} \\to \\text{Cu}$** externally; conventional current $I$ travels **$\\text{Cu} \\to \\text{Zn}$**; $\\text{Zn}$ dissolves and $\\text{Cu}$ plates.' },
        { id: 'kp-11-1-2b', text: '$V_{\\text{ext}} = 1.10\\text{ V}$: zero current, zero chemical conversion (true thermodynamic equilibrium!).' },
        { id: 'kp-11-1-2c', text: '$V_{\\text{ext}} > 1.10\\text{ V}$: cell reverses completely as an electrolytic cell: $e^-$ pushed **$\\text{Cu} \\to \\text{Zn}$**, $\\text{Cu}$ dissolves as $\\ce{Cu^{2+}}$, and $\\text{Zn}^{2+}$ plates onto $\\text{Zn}$.' },
      ],
      rapidSummary: [
        'As soon as $V_{\\text{ext}} > E_{\\text{cell}}$, current reverses: $\\text{Zn}$ becomes cathode ($-$) and $\\text{Cu}$ becomes anode ($+$)!',
      ],
    },
    {
      id: 'mod-11-1-3',
      code: '1.3',
      title: 'Metallic (Electronic) vs Electrolytic (Ionic) Conduction',
      shortTitle: 'Metallic vs Ionic',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electrochemical circuits combine **metallic wires** (delocalized electron flow) in series with **electrolyte solutions** (bulk ion transport). Heating affects them in **exact opposite directions**!',
      tables: [
        {
          title: 'Metallic vs Electrolytic Conduction Factors',
          headers: ['Feature', 'Metallic / Electronic Conductor', 'Electrolytic / Ionic Conductor'],
          rows: [
            { cells: ['Charge Carriers', 'Valence electrons ($e^-$)', 'Solvated cations ($+$) & anions ($-$)'] },
            { cells: ['Matter Transfer', 'Zero bulk atomic transport', 'Physical ions migrate to electrodes!'] },
            { cells: ['Chemical Change', 'None during conduction', 'Faradaic redox occurs at interfaces'] },
            { cells: ['Effect of Raising $T$', 'Conductance **DECREASES ($\\downarrow$)** (lattice vibrations)', 'Conductance **INCREASES ($\\uparrow$)** (viscosity $\\downarrow$, $\\alpha\\uparrow$)'] },
          ],
        },
      ],
      rapidSummary: [
        'Heating **lowers** metal conductivity (more phonon scattering) yet **raises** solution conductivity (lower viscosity, faster ion drift)!',
      ],
    },
  ],
  masterSummary: [
    'Oxidation always lives at Anode; Reduction always lives at Cathode. Only electrode $+ / -$ polarity swaps between Galvanic and Electrolytic cells.',
    'Crossing $V_{\\text{ext}} > E_{\\text{cell}}$ continuously converts any reversible galvanic cell into its electrolytic charging reverse.',
    'Temperature boosts electrolytic conductance while hindering metallic conductance.',
  ],
  revisionChecklist: [
    'Checked conventional current vs electron flow in all three Daniell $V_{\\text{ext}}$ regimes.',
    'Verified opposite $T$-dependence of metals vs electrolyte solutions.',
  ],
};
