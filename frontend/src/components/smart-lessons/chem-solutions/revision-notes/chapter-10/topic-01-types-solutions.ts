import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_TYPES_SOLUTIONS: ChemTopicData = {
  id: 'ch10-topic-01',
  number: 1,
  title: 'Types of Solutions',
  shortTitle: 'Types of Solutions',
  priority: 'Medium',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (1.1–1.3)',
  syllabusCoverage: [
    'Binary Homogeneous Mixtures & Physical-State Solute/Solvent Convention',
    'All 9 Physical Phase Combinations Across Gaseous, Liquid & Solid Solutions',
    'Thermodynamic Cycle of Dissolution: ΔH_sol = ΔH_lattice + ΔH_hydration & ΔG_sol',
    'Molecular vs Electrolytic Particle Dissolution & Colligative Particle Multiplicity Preview',
  ],
  overviewSummary:
    'Establishes IUPAC solute–solvent conventions across all 9 homogeneous phase combinations and resolves the enthalpy–entropy balance governing why salts like ammonium nitrate still dissolve endothermically.',
  modules: [
    {
      id: 'mod-10-1-1',
      code: '1.1',
      title: 'Binary Solution Definitions & Dissolution Thermodynamics',
      shortTitle: 'Conventions & ΔH_sol',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **solution** is a **homogeneous single-phase mixture** of two or more chemically non-reacting components. In a **binary solution**, component **1 = solvent** (determines physical state, present in excess) and **2 = solute** (dissolved minor species; note water is always treated as solvent in dilute aqueous solutions even when sugar syrup mass looks comparable).',
      definitions: [
        {
          term: 'Solvent (Component 1)',
          symbol: '1',
          definition: 'Component present in largest amount or the component whose physical state matches the final homogeneous solution.',
        },
        {
          term: 'Solute (Component 2)',
          symbol: '2',
          definition: 'One or more minor components uniformly dispersed at atomic/molecular/ionic dimensions ($< 1\\text{ nm}$).',
        },
      ],
      formulas: [
        {
          id: 'f-10-1-1',
          title: 'Gibbs & Enthalpy Dissolution Balance',
          latex: '\\Delta_{\\text{sol}} H = \\Delta_{\\text{lattice}} H + \\Delta_{\\text{hyd}} H, \\qquad \\Delta_{\\text{sol}} G = \\Delta_{\\text{sol}} H - T\\Delta_{\\text{sol}} S < 0',
          symbols: '$\\Delta_{\\text{lattice}} H > 0$ (endothermic bond breaking), $\\Delta_{\\text{hyd}} H < 0$ (exothermic solvation)',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Even if $\\Delta_{\\text{sol}} H > 0$ (e.g. $\\ce{NH4NO3}$ or $\\ce{KCl}$), large entropy gain $\\Delta_{\\text{sol}} S > 0$ makes $\\Delta_{\\text{sol}} G < 0$!',
        },
      ],
      traps: [
        {
          id: 't-10-1-1',
          trap: 'Assuming every solution must be a liquid containing dissolved solid or that spontaneous dissolution is always exothermic.',
          correction: 'Solid solutions (brass alloys), gaseous air, and endothermic salts ($\\ce{KNO3, NH4Cl}$ cooling the beaker) are genuine spontaneous solutions driven by $+\\Delta_{\\text{sol}}S$!',
        },
      ],
      rapidSummary: [
        'True solutions are homogeneous down to $< 1\\text{ nm}$ molecular/ionic scale (no Tyndall scattering or gravity settling).',
        'Endothermic dissolution succeeds whenever $+T\\Delta_{\\text{sol}} S > \\Delta_{\\text{sol}} H$.',
      ],
    },
    {
      id: 'mod-10-1-2',
      code: '1.2',
      title: 'The Nine Physical Types of Binary Solutions (NCERT Benchmark Table)',
      shortTitle: '9 Solution Types',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Combining three solute phases $\\times$ three solvent phases generates exactly **nine classical solution classes**, repeatedly tested in IAT match-the-column questions (especially **camphor in $\\ce{N2}$**, **$\\ce{H2}$ in Pd**, and **sodium amalgam**).',
      diagrams: ['solutions-9types-thermo-map'],
      diagramCaptions: {
        'solutions-9types-thermo-map': 'Nine solute–solvent phase pairs alongside the Born-like enthalpy/entropy dissolution cycle.',
      },
      tables: [
        {
          title: 'NCERT Classification Matrix of All 9 Solution Types',
          headers: ['Solution Class', 'Solute Phase', 'Solvent Phase', 'Classic NCERT Benchmark Example'],
          rows: [
            { cells: ['Gaseous', 'Gas', 'Gas', 'Mixture of $\\ce{O2}$ and $\\ce{N2}$ gases (Dry Air)'] },
            { cells: ['Gaseous', 'Liquid', 'Gas', 'Chloroform ($\\ce{CHCl3}$) vapour mixed with $\\ce{N2}$ gas'] },
            { cells: ['Gaseous', 'Solid', 'Gas', 'Camphor ($\\ce{C10H16O}$) in nitrogen gas (sublimation vapour)'] },
            { cells: ['Liquid', 'Gas', 'Liquid', 'Oxygen or $\\ce{CO2}$ gas dissolved in water'] },
            { cells: ['Liquid', 'Liquid', 'Liquid', 'Ethanol ($\\ce{C2H5OH}$) dissolved in water (completely miscible)'] },
            { cells: ['Liquid', 'Solid', 'Liquid', 'Glucose or $\\ce{NaCl}$ dissolved in water'] },
            { cells: ['Solid', 'Gas', 'Solid', 'Solution of hydrogen ($\\ce{H2}$) in palladium (interstitial occluding)'] },
            { cells: ['Solid', 'Liquid', 'Solid', 'Amalgam of liquid mercury ($\\ce{Hg}$) with solid sodium ($\\ce{Na}$)'] },
            { cells: ['Solid', 'Solid', 'Solid', 'Copper dissolved in gold; $\\ce{Cu-Zn}$ substitutional brass'] },
          ],
        },
      ],
      rapidSummary: [
        'Camphor in $\\ce{N2}$ = Solid-in-Gas; $\\ce{CHCl3}$ in $\\ce{N2}$ = Liquid-in-Gas; $\\ce{H2}$ in $\\ce{Pd}$ = Gas-in-Solid.',
        'Sodium amalgam ($\\ce{Na-Hg}$) = Liquid $\\ce{Hg}$ solute dispersed inside Solid $\\ce{Na}$ solvent!',
      ],
    },
    {
      id: 'mod-10-1-3',
      code: '1.3',
      title: 'Molecular Non-Electrolytes vs Ion-Dissociating Electrolytes',
      shortTitle: 'Particles vs Moles',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A $1\\text{ molal}$ urea or glucose solution yields $1\\text{ mol}$ of solute particles per $\\text{kg}$ water ($i=1$), whereas $1\\text{ molal}$ $\\ce{NaCl}$ or $\\ce{CaCl2}$ yields $\\sim 2\\text{ mol}$ or $\\sim 3\\text{ mol}$ hydrated ions—foreshadowing **colligative property dependence on particle count**, not chemical identity.',
      keyPoints: [
        { id: 'kp-10-1-3a', text: 'Hydration stabilizes ions by surrounding cations ($\\ce{Na+}$) with $\\delta^-\\text{O}$ and anions ($\\ce{Cl-}$) with $\\delta^+\\text{H}$ dipoles.' },
        { id: 'kp-10-1-3b', text: 'Covalent molecular solids rich in $-\\text{OH}$ or $-\\text{CONH2}$ groups (glucose, sucrose, urea) dissolve via H-bonding without ionizing ($i = 1$).' },
      ],
      workedExamples: [
        {
          id: 'ex-10-1-3',
          title: 'Ranking Total Dissolved Particle Molarity Across $0.1\\text{ M}$ Aqueous Bottles',
          prompt: 'Order $0.1\\text{ M}$ aqueous solutions of glucose, $\\ce{NaCl}$, $\\ce{CaCl2}$, and $\\ce{K4[Fe(CN)6]}$ by total ideal dissolved particle concentration.',
          steps: [
            'Glucose stays molecular ($\\nu = 1 \\implies 0.1\\text{ M}$ particles).',
            '$\\ce{NaCl -> Na+ + Cl-}$ ($\\nu = 2 \\implies 0.2\\text{ M}$ particles).',
            '$\\ce{CaCl2 -> Ca^{2+} + 2Cl-}$ ($\\nu = 3 \\implies 0.3\\text{ M}$ particles).',
            '$\\ce{K4[Fe(CN)6] -> 4K+ + [Fe(CN)6]^{4-}}$ ($\\nu = 5 \\implies 0.5\\text{ M}$ particles; the complex ion never splits further!).',
          ],
          finalAnswerLatex: '\\text{Glucose } (0.1\\text{ M}) < \\ce{NaCl } (0.2\\text{ M}) < \\ce{CaCl2 } (0.3\\text{ M}) < \\ce{K4[Fe(CN)6] } (0.5\\text{ M})',
          takeaway: 'Coordination brackets stay intact as a single complex ion particle in dilute aqueous solutions.',
        },
      ],
      rapidSummary: [
        'Coordination complex salts count counter-ions + 1 complex ion for $\\nu$ (e.g. $\\ce{K4[Fe(CN)6]} \\implies \\nu = 5$).',
      ],
    },
  ],
  masterSummary: [
    'Solutions span all 9 solute/solvent phase combinations; solvent dictates phase.',
    'Lattice cleavage ($+\\Delta H$) vs Hydration ($-\\Delta H$) and $+T\\Delta S$ dictate dissolution spontaneity.',
    'Colligative magnitude scales with dissolved particle count ($\\nu / i$), not solute formula mass.',
  ],
  revisionChecklist: [
    'Memorized NCERT examples of all 9 phase types (especially Solid-in-Gas & Liquid-in-Solid).',
    'Verified $\\ce{NH4NO3}$ endothermic dissolution via $\\Delta G = \\Delta H - T\\Delta S < 0$.',
    'Distinguished non-ionizing molecular H-bonders (glucose/urea) from coordination electrolytes.',
  ],
};
