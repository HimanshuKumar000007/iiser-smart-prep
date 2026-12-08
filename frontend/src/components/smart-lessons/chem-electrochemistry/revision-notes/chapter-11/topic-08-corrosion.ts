import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_CORROSION: ChemTopicData = {
  id: 'ch11-topic-08',
  number: 8,
  title: 'Corrosion',
  shortTitle: 'Corrosion',
  priority: 'High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (8.1–8.3)',
  syllabusCoverage: [
    'Electrochemical Micro-Galvanic Mechanism of Rusting of Iron & Aerial Hydration to Fe₂O₃·xH₂O',
    'Factors Accelerating Rust: Acidic pH Nernst Shift, Dissolved Electrolytes, CO₂ & Differential Aeration',
    'Corrosion Prevention: Barrier Coating, Zinc Galvanization vs Tin Scratch Trap & Sacrificial Anodes',
  ],
  overviewSummary:
    'Treats rusting of iron as a local aerated galvanic micro-cell driven by $\\ce{O2/H+}$ reduction, proves via Nernst why acid rain accelerates rust, and resolves the classic Zn vs Sn scratch riddle.',
  modules: [
    {
      id: 'mod-11-8-1',
      code: '8.1',
      title: 'Electrochemical Mechanism of Iron Rusting ($E^\\circ_{\\text{cell}} = +1.67\\text{ V}$)',
      shortTitle: 'Rusting Micro-Cell',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A water droplet sitting on strained/impure iron sets up a complete **tiny galvanic cell**: electrons freed when **$\\ce{Fe -> Fe^{2+}}$ at the internal anodic spot** race through the metal to an oxygen-rich **cathodic edge** where dissolved **$\\ce{O2}$ + $\\ce{H+}$ reduce to water** ($E^\\circ_{\\text{overall}} = 1.23 - (-0.44) = +1.67\\text{ V}$)!',
      diagrams: ['iron-corrosion-sacrificial-anode'],
      diagramCaptions: {
        'iron-corrosion-sacrificial-anode': 'Local iron-drop rusting micro-cell alongside sacrificial Zn protection vs accelerated Fe corrosion under scratched tin.',
      },
      chemicalEquations: [
        {
          id: 'eq-11-8-1',
          title: 'Three-Stage Iron Rusting Cascade (NCERT Core)',
          ce: '\\text{Anode: } \\ce{2Fe(s) -> 2Fe^{2+}(aq) + 4e-}, \\qquad \\text{Cathode: } \\ce{O2(g) + 4H+(aq) + 4e- -> 2H2O(l)}',
          note: 'Stage 3 (Aerial Oxidation to Rust): $\\ce{4Fe^{2+} + O2 + 4H2O -> 2Fe2O3(s) + 8H+}$ — notice $\\ce{H+}$ is **catalytically regenerated**, hydrating $\\ce{Fe2O3}$ into flaky **$\\ce{Fe2O3.xH2O}$**!',
        },
      ],
      rapidSummary: [
        'Hydrated ferric oxide rust ($\\ce{Fe2O3.xH2O}$) is porous and flakes off, endlessly exposing fresh underlying steel!',
      ],
    },
    {
      id: 'mod-11-8-2',
      code: '8.2',
      title: 'Why Acid, Salt Water & Differential Aeration Accelerate Corrosion',
      shortTitle: 'pH & Salinity Acceleration',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dry pure $\\ce{O2}$ or deaerated pure water does NOT rust iron quickly. Rusting rockets forward when **acid rain / dissolved $\\ce{CO2}$** lowers $\\text{pH}$ (raising cathode potential $E_{\\ce{O2}} = 1.23 - 0.0591\\,\\text{pH}$!), when **coastal $\\ce{NaCl}$** cuts electrolyte resistance between spots, OR at buried **$\\ce{O2}$-starved crevices (differential aeration)**!',
      traps: [
        {
          id: 't-11-8-2',
          trap: 'Assuming the oxygen-rich spot on an immersed steel plate is where iron pits and dissolves.',
          correction: 'High-$\\ce{O2}$ zones act as the **CATHODE** ($\\ce{O2}$ reduction)! The **OXYGEN-STARVED crevice / covered bolt head** becomes the **ANODE** where Fe pits away destructively!',
        },
      ],
      rapidSummary: [
        'Oxygen-poor zones corrode (anode); oxygen-rich edges reduce $\\ce{O2}$ (cathode). Acid ($\\text{pH}\\downarrow$) and salt ($\\kappa\\uparrow$) multiply speed!',
      ],
    },
    {
      id: 'mod-11-8-3',
      code: '8.3',
      title: 'Prevention: Barrier Coatings, Sacrificial Zn/Mg vs the Tin ($\\text{Sn}$) Scratch Trap',
      shortTitle: 'Prevention & Zn/Sn Trap',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      interactiveTool: 'iron-corrosion-nernst-lab',
      conceptSnapshot:
        'Beyond paints, oils, bisphenol coatings, and $\\ce{Al2O3}$ passive films, **cathodic/sacrificial protection** bolts a **more reactive metal** ($E^\\circ < -0.44\\text{ V}$, such as **$\\ce{Zn} = -0.76\\text{ V}$ or $\\ce{Mg} = -2.36\\text{ V}$**) onto steel pipes/ships so it oxidizes harmlessly instead of iron!',
      tables: [
        {
          title: 'Comparing Galvanization (Zn) vs Tin-Plating (Sn) Once Scratched',
          headers: ['Coating on Steel (Fe = −0.44 V)', 'Coating $E^\\circ_{\\text{red}}$', 'If Coating Is Intact', 'If Coating Is Scratched & Exposed to Moisture'],
          rows: [
            { cells: ['**Zinc Galvanization**', '$-0.76\\text{ V}$ ($< -0.44$)', 'Physical barrier protects Fe', '**Zn acts as Anode** and sacrifices itself; Fe stays unrusted!'] },
            { cells: ['**Magnesium Block**', '$-2.36\\text{ V}$ ($\\ll -0.44$)', 'Remote electrical wire', 'Protects buried pipelines / boat hulls cleanly'] },
            { cells: ['**Tin Plating (Cans)**', '$-0.14\\text{ V}$ ($> -0.44$)', 'Physical barrier protects Fe', '⚠ **Fe becomes Anode!** Steel rusts FASTER than bare iron!'] },
          ],
        },
      ],
      rapidSummary: [
        'Coat steel with lower-$E^\\circ$ metal (**Zn, Mg**) for sacrificial protection; coating with higher-$E^\\circ$ metal (**Sn, Cu**) accelerates rust once scratched!',
      ],
    },
  ],
  masterSummary: [
    'Iron rusting couples $\\ce{Fe -> Fe^{2+}}$ (anode) + $\\ce{O2 + 4H+ -> 2H2O}$ (cathode), regenerating $\\ce{H+}$ upon oxidation to $\\ce{Fe2O3.xH2O}$.',
    'Low pH (Nernst), NaCl salts (conductivity), and oxygen-poor crevices worsen corrosion.',
    'Zinc ($-0.76\\text{ V}$) protects scratched steel sacrificially; Tin ($-0.14\\text{ V}$) accelerates iron corrosion at a scratch!',
  ],
  revisionChecklist: [
    'Memorized all three iron rusting chemical steps ($+1.67\\text{ V}$ overall std driving EMF).',
    'Simulated pH and Zn/Mg vs scratched Sn protection inside Interactive Lab 8.',
  ],
};
