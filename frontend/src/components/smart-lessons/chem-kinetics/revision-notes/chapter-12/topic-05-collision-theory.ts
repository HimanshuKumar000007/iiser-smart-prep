import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_COLLISION_THEORY: ChemTopicData = {
  id: 'ch12-topic-05',
  number: 5,
  title: 'Collision Theory of Chemical Reactions',
  shortTitle: 'Collision Theory',
  priority: 'High',
  estimatedMinutes: 15,
  recommendedModulesLabel: '4 Modules (5.1–5.4)',
  syllabusCoverage: [
    'Hard-Sphere Binary Collision Frequency Z_AB & Energy Criterion (Effective Collisions)',
    'Orientation / Steric Probability Factor P: Why E ≥ E_a Alone Is Not Enough (k = P Z_AB exp(−E_a/RT))',
    'Mapping Collision Parameters onto Arrhenius Factor A = P Z_AB & Hard-Sphere Limitations',
    'Kinetic Control (Fastest Formation, Low E_a) vs Thermodynamic Control (Most Stable Product, Low ΔG)',
  ],
  overviewSummary:
    'Derives rate constant molecularly via binary collision frequency $Z_{AB}$ and steric factor $P$, integrates Arrhenius $A = P Z_{AB}$, explains structural hard-sphere limits, and distinguishes kinetic vs thermodynamic control.',
  modules: [
    {
      id: 'mod-12-5-1',
      code: '5.1',
      title: 'Binary Collision Frequency ($Z_{AB}$) & Energy Threshold Criterion',
      shortTitle: 'Collision Frequency Z_AB',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Developed by **Max Trautz and William Lewis** from kinetic gas theory, Collision Theory models reactant molecules as **hard spheres**. Only **effective collisions** lead to products! At STP in gas mixtures, binary **collision frequency $Z_{AB}$** reaches $10^{25}\\text{--}10^{28}\\text{ collisions s}^{-1}\\text{cm}^{-3}$—so most collisions simply bounce elastically without reacting.',
      formulas: [
        {
          id: 'f-12-5-1',
          title: 'Two-Factor Unoriented Collision Model',
          latex: '\\text{Rate} = Z_{AB}\\,e^{-E_a / RT} \\quad (Z_{AB} \\propto \\sqrt{T}\\,\\text{only weakly vs exponential}\\;e^{-E_a/RT})',
          symbols: 'Fraction possessing sufficient kinetic collision energy equals Boltzmann factor $e^{-E_a/RT}$.',
          units: '$Z_{AB}$ shares binary concentration rate dimensions matching $A$',
        },
      ],
      rapidSummary: [
        'Collisions must exceed **Threshold Energy ($E_{\\text{thresh}} = E_{\\text{reactants}} + E_a$)** to rupture existing bonds.',
      ],
    },
    {
      id: 'mod-12-5-2',
      code: '5.2',
      title: 'Steric / Probability Factor ($P$): Accounting for Molecular Orientation',
      shortTitle: 'Steric Factor P',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Complex polyatomic reactions consistently measure slower than raw $Z_{AB}\\,e^{-E_a/RT}$ predicts! Introducing the dimensionless **steric / orientation factor $P$ ($0 < P \\le 1$)** captures the geometry requirement that molecules strike at productive angles (such as $180^\\circ$ backside attack on $\\ce{CH3Br}$ by $\\ce{OH-}$!).',
      diagrams: ['collision-steric-orientation'],
      diagramCaptions: {
        'collision-steric-orientation': 'Front-side Br⁻ repulsion fails even when E > E_a, whereas 180° backside alignment lets hydroxide invert methyl cleanly.',
      },
      formulas: [
        {
          id: 'f-12-5-2',
          title: 'Complete Modified Collision Rate Equation',
          latex: '\\text{Rate} = P\\,Z_{AB}\\,e^{-E_a / RT} \\implies k = P\\,Z_{AB}\\,e^{-E_a / RT}, \\qquad A_{\\text{Arrhenius}} = P\\,Z_{AB}',
          symbols: 'Two strict requirements for an **effective collision**: (1) $E_{\\text{coll}} \\ge E_a$ (**energy barrier**) AND (2) proper molecular **orientation** ($P$)!',
          units: '$P$ dimensionless ($10^{-6}$ to $1$); bulky complex substrates give smaller $P$',
        },
      ],
      rapidSummary: [
        'Two non-negotiable gates for every effective reaction hit: **(1) Threshold Energy $E \\ge E_a$** AND **(2) Proper Steric Alignment ($P$)**!',
      ],
    },
    {
      id: 'mod-12-5-3',
      code: '5.3',
      title: 'Arrhenius Equivalence & Limitations of Simple Collision Theory',
      shortTitle: 'Theory Limitations',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Equating modified Collision Theory ($k = P Z_{AB} e^{-E_a/RT}$) with empirical Arrhenius kinetics identifies **$A = P \\cdot Z_{AB}$**, while exposing where rigid hard-sphere approximations give way to quantum/steric Transition State Theory.',
      interactiveTool: 'collision-steric-theory-lab',
      keyPoints: [
        { id: 'kp-12-5-3a', text: 'Comparing $k = P Z_{AB} e^{-E_a / RT}$ with Arrhenius $k = A e^{-E_a / RT}$ directly identifies **$A = P \\cdot Z_{AB}$**.' },
        { id: 'kp-12-5-3b', text: '**Primary NCERT Limitation**: Treating complex molecules as rigid **hard spheres** ignores internal rotational/vibrational degrees of freedom and chemical bond electron delocalization (requiring Transition State / Eyring Theory for exact $P$ prediction!).' },
      ],
      rapidSummary: [
        'Simple collision theory works best for elementary monoatomic/simple gas hits and breaks down quantitatively when internal vibrations/shapes dominate $P$.',
      ],
    },
    {
      id: 'mod-12-5-4',
      code: '5.4',
      title: 'Kinetic Control ($E_a$) vs Thermodynamic Control ($\\Delta G$) — Extension',
      shortTitle: 'Kinetic vs Thermo Control',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'When reactant $R$ can form two competing products—**fast low-$E_a$ Product $P_K$** or **more stable low-$\\Delta G$ Product $P_T$**—**low temperature / short time** favours $P_K$ (**Kinetic Control**), whereas **higher temperature / reversible equilibrium** lets molecules cross the higher barrier to accumulate $P_T$ (**Thermodynamic Control**, e.g. sulfonation of naphthalene at $80^\\circ\\text{C}$ vs $160^\\circ\\text{C}$ or $1,2$- vs $1,4$-diene addition)!',
      rapidSummary: [
        'Cold/fast favors lowest activation barrier ($E_a$, kinetic product); hot/equilibrated favors deepest energy valley (lowest $\\Delta G$, thermodynamic product).',
      ],
    },
  ],
  masterSummary: [
    'Effective collisions require BOTH Threshold Energy ($E_{\\text{coll}} \\ge E_a$) AND Proper Orientation ($P$).',
    'Complete collision equation $k = P Z_{AB} e^{-E_a / RT}$ identifies Arrhenius pre-exponential factor $A = P Z_{AB}$.',
    'Rigid hard-sphere assumptions ignore internal bond structure/vibrations, motivating Transition State Theory.',
  ],
  revisionChecklist: [
    'Compared front-side repulsion vs 180° backside $P$ in $\\ce{CH3Br + OH-}$.',
    'Tested how $P$, $Z_{AB}$, $E_a$, and $T$ scale $k$ in Interactive Lab 6.',
    'Checked low-$T$ kinetic control vs high-$T$ thermodynamic control rule.',
  ],
};
