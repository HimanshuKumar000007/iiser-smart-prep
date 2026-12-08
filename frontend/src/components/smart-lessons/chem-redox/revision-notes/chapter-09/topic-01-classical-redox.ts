import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CLASSICAL_REDOX: ChemTopicData = {
  id: 'ch9-topic-01',
  number: 1,
  title: 'Classical Idea of Redox Reactions',
  shortTitle: 'Classical Redox',
  priority: 'Medium',
  estimatedMinutes: 18,
  recommendedModulesLabel: '4 Modules (1.1–1.4)',
  syllabusCoverage: [
    'Classical Oxidation: Addition of Oxygen / Electronegative Element or Removal of Hydrogen / Electropositive Element',
    'Classical Reduction: Addition of Hydrogen / Electropositive Element or Removal of Oxygen / Electronegative Element',
    'Simultaneous Coupling Requirement (Redox Reactions Always Pair Oxidation + Reduction)',
    'Scope & Limitations of Classical Definition vs Electronegativity Polarization',
  ],
  overviewSummary:
    'Introduces Lavoisier’s oxygen-centered framework extended across electronegative vs electropositive exchange, proving why oxidation never occurs alone without an accompanying reduction partner.',
  modules: [
    {
      id: 'mod-9-1-1',
      code: '1.1',
      title: 'Classical Oxidation Criteria (Oxygen, Electronegative Gain & Hydrogen Loss)',
      shortTitle: 'Classical Oxidation',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Historically, **Oxidation** denoted union with $\\ce{O2}$ (e.g. $2\\ce{Mg + O2 -> 2MgO}$); NCERT broadens this classical definition cleanly to addition of **any electronegative element ($\\text{F, Cl, S}$)** OR removal of **hydrogen / electropositive element ($\\text{K, Na}$)**.',
      diagrams: ['classical-redox-compass'],
      tables: [
        {
          title: 'Four Equivalent Classical Paths of Oxidation & Reduction',
          headers: ['Criterion Change', 'Oxidation Example', 'Reduction Mirror Example'],
          rows: [
            { cells: ['Oxygen Transfer', '$\\ce{2Mg + O2 -> 2MgO}$ ($+\\text{O}$)', '$\\ce{2HgO -> 2Hg + O2}$ ($-\\text{O}$)'] },
            { cells: ['Hydrogen Transfer', '$\\ce{2H2S + O2 -> 2S + 2H2O}$ ($-\\text{H}$)', '$\\ce{CH2=CH2 + H2 -> C2H6}$ ($+\\text{H}$)'] },
            { cells: ['Electronegative ($\\text{F, Cl, S}$)', '$\\ce{Mg + Cl2 -> MgCl2}$ ($+\\text{Cl}$)', '$\\ce{2FeCl3 + H2 -> 2FeCl2 + 2HCl}$ ($-\\text{Cl}$)'] },
            { cells: ['Electropositive ($\\text{K, Hg}$)', '$\\ce{2K4[Fe(CN)6] + H2O2 -> 2K3[Fe(CN)6] + 2KOH}$ ($-\\text{K}$)', '$\\ce{2HgCl2 + SnCl2 -> Hg2Cl2 + SnCl4}$ ($+\\text{Hg}$ ratio!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Oxidation (classical) = +O / +electronegative atom OR −H / −electropositive atom.',
        'Hg₂Cl₂ increases Hg:Cl ratio relative to HgCl₂ → addition of electropositive metal Hg = REDUCTION!',
      ],
    },
    {
      id: 'mod-9-1-2',
      code: '1.2',
      title: 'Classical Reduction Criteria & Coupled Redox Systems',
      shortTitle: 'Classical Reduction & Coupling',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Reduction** reverses oxidation identically—oxygen/halide loss OR hydrogen/metal gain—and EVERY classical chemical transformation pairs both processes together: **whenever one species oxidizes, a partner MUST simultaneously reduce!**',
      interactiveTool: 'classical-electron-agent-lab',
      workedExamples: [
        {
          id: 'ex-9-1-2',
          title: 'Identifying Both Classical Oxidation & Reduction Inside $\\ce{H2S + Cl2 -> 2HCl + S}$',
          prompt:
            'In $\\ce{H2S(g) + Cl2(g) -> 2HCl(g) + S(s)}$, classify which reactant suffers classical oxidation, which suffers classical reduction, and identify the oxidizing vs reducing agent.',
          steps: [
            '$\\ce{H2S}$ loses electropositive hydrogen to yield elemental sulfur $\\ce{S}$ $\\implies$ $\\ce{H2S}$ undergoes **Oxidation** (therefore $\\ce{H2S}$ acts as the **Reducing Agent**).',
            '$\\ce{Cl2}$ gains hydrogen to yield $\\ce{HCl}$ $\\implies$ $\\ce{Cl2}$ undergoes **Reduction** (therefore $\\ce{Cl2}$ acts as the **Oxidizing Agent**).',
          ],
          finalAnswerLatex: '\\ce{H2S}\\;(\\text{oxidized, Reductant}) \\quad | \\quad \\ce{Cl2}\\;(\\text{reduced, Oxidant})',
          takeaway: 'Notice how **H₂S loses H while Cl₂ gains H** cleanly — classical hydrogen accounting mirrors electron flow!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Oxidant / Oxidizing Agent is the species that GETS REDUCED itself; Reductant / Reducing Agent is the species that GETS OXIDIZED!',
      ],
    },
    {
      id: 'mod-9-1-3',
      code: '1.3',
      title: 'Why $\\ce{SnCl2 + 2HgCl2 -> SnCl4 + Hg2Cl2}$ Proves Complementary Exchange',
      shortTitle: 'Electronegative Ratio Trap',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In $\\ce{2HgCl2 + SnCl2 -> Hg2Cl2 + SnCl4}$, stannous chloride increases its electronegative chlorine share ($2 \\to 4$ atoms: **oxidation**), simultaneously forcing mercuric chloride’s metal-to-halide ratio up ($1:2 \\to 2:2 = 1:1$ gain of electropositive $\\ce{Hg}$: **reduction**)!',
      rapidSummary: [
        'Rising electronegative count per atom (SnCl₂ → SnCl₄) = Oxidation; Rising metal ratio (HgCl₂ → Hg₂Cl₂) = Reduction.',
      ],
    },
    {
      id: 'mod-9-1-4',
      code: '1.4',
      title: 'Limits of Classical Redox Criteria & Need for Electron Accounting',
      shortTitle: 'Limits of Classical Idea',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Classical oxygen/hydrogen descriptions break down quickly in ionic aqueous displacements ($\\ce{Zn + Cu^{2+} -> Zn^{2+} + Cu}$), simple halide swaps ($\\ce{Cl2 + 2Br- -> 2Cl- + Br2}$), or covalent redox ($\\ce{P4 + 3OH- + 3H2O}$) lacking oxygen/hydrogen shifts — requiring **electron-transfer and oxidation-number accounting**!',
      traps: [
        {
          id: 't-9-1-4',
          trap: 'Saying $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$ has no reduction because NO oxygen is lost from any species.',
          correction: 'Look at **$O_2$**: each neutral oxygen atom gains bond polarity toward C/H (reducing from $0 \\to -2$ while gaining H/electropositive density into $\\ce{H2O}$)! Electron-transfer and oxidation numbers expose ALL redox reactions unambiguously.',
        },
      ],
      rapidSummary: [
        'Ionic aqueous reactions (Fe²⁺ + MnO₄⁻ or Zn + Cu²⁺) contain zero H/O exchange on the metal ions → need electron-transfer rules!',
      ],
    },
  ],
  masterSummary: [
    'Classical oxidation: +O, +F/Cl/S, −H, −electropositive element; Classical reduction is exact reverse.',
    'Oxidation and reduction ALWAYS occur simultaneously in coupled pairs.',
    'Reactant reduced = Oxidizing Agent (Oxidant); Reactant oxidized = Reducing Agent (Reductant).',
  ],
  revisionChecklist: [
    'Classify oxidation vs reduction across all four classical criteria (O, H, electronegative, electropositive).',
    'Explain HgCl₂ → Hg₂Cl₂ as classical reduction via electropositive metal-proportion gain.',
  ],
};
