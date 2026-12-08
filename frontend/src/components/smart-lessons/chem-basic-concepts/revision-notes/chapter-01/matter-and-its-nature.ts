import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_MATTER: ChemTopicData = {
  id: 'chem-ch1-topic-01',
  number: 1,
  title: 'Matter and Its Nature',
  shortTitle: 'Matter & Nature',
  priority: 'Medium',
  estimatedMinutes: 16,
  syllabusCoverage: [
    'Definition & particulate nature of matter',
    'States of matter (Solid, Liquid, Gas)',
    'Changes of state (Endothermic vs. Exothermic)',
    'Classification of matter (Pure substances vs. Mixtures)',
    'Physical vs. Chemical properties & separation techniques',
  ],
  overviewSummary:
    'Matter consists of continuously moving discrete particles (atoms, molecules, ions) separated by interparticle spaces. Its macroscopic classification distinguishes pure elements/compounds from homogeneous/heterogeneous mixtures, while physical states and changes reflect thermal energy versus interparticle attractions.',
  modules: [
    {
      id: 'c1-t1-m1',
      code: '1.1',
      title: 'Definition and Particulate Nature of Matter',
      shortTitle: 'Particulate Matter',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Matter is anything that has mass and occupies space (volume). It is composed of microscopic constituent particles — atoms, molecules, or ions — separated by empty interparticle spaces and bound by interparticle attractive forces. Particles are in ceaseless random thermal motion whose average kinetic energy rises with temperature, driving diffusion.',
      definitions: [
        {
          term: 'Matter',
          definition: 'Any physical entity possessing rest mass and occupying a finite volume (excludes radiation/light, heat, and emotions).',
        },
        {
          term: 'Diffusion',
          definition: 'Spontaneous intermixing of particles of two or more substances driven by continuous random thermal motion from higher to lower concentration.',
          condition: 'Rate rises with $T$ and falls with particle molar mass $M$.',
        },
      ],
      keyPoints: [
        { id: 't1-m1-k1', text: 'Gases possess mass & occupy space: an inflated balloon weighs measurably more than a deflated balloon, and an inverted tumbler dipped vertically into water traps air that blocks water entry.' },
        { id: 't1-m1-k2', text: 'Why solids are not completely stationary: even well below melting, particles inside solids continuously oscillate thermally around equilibrium lattice sites (amplitudes increase with $T$).' },
        { id: 't1-m1-k3', text: 'Heating expands interparticle spacing and increases thermal kinetic speed — individual particle radius stays invariant.' },
      ],
      diagrams: ['states-particle-arrangement', 'diffusion-dye-and-gas', 'piston-gas-compression'],
      interactiveTool: 'particle-diffusion-simulator',
      conceptualApplications: [
        {
          id: 't1-m1-ca1',
          prompt: 'Potassium permanganate crystal in cold vs. hot water',
          explanation: String.raw`Deep purple $\ce{MnO4^-}$ ions spread rapidly throughout warm water compared to cold water because elevated temperature increases average kinetic energy ($K_{\mathrm{avg}} \propto T$), speeding both solute and solvent random collisions.`,
        },
      ],
      shortcuts: [
        {
          id: 't1-m1-s1',
          title: 'Qualitative Diffusion Speed Ordering',
          technique: String.raw`At identical temperature, rate drops steeply from Gas $\gg$ Liquid $\gg$ Solid because mean free path decreases and interparticle collisions restrain translation.`,
        },
      ],
      traps: [
        {
          id: 't1-m1-trap1',
          trap: 'Believing solid particles are dead still (zero kinetic energy).',
          correction: 'Solid particles constantly vibrate around equilibrium positions; translational motion is restricted, not vibrational motion.',
        },
        {
          id: 't1-m1-trap2',
          trap: 'Assuming compressing gas shrinks the size of gas molecules themselves.',
          correction: 'Compression merely reduces empty interparticle space between molecules; individual molecular size remains unchanged.',
        },
      ],
    },
    {
      id: 'c1-t1-m2',
      code: '1.2',
      title: 'Physical States of Matter',
      shortTitle: 'Physical States',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Solids, liquids, and gases arise from the competition between cohesive interparticle attractions and disruptive thermal energy ($k_B T$). Solids have rigid shape and volume; liquids flow with fixed volume; gases are highly compressible fluids filling the entire container.',
      interactiveTool: 'states-of-matter-explorer',
      tables: [
        {
          title: 'Complete State Comparison Table (Solids vs. Liquids vs. Gases)',
          headers: ['Property', 'Solid', 'Liquid', 'Gas'],
          rows: [
            { cells: ['Shape', 'Definite (rigid geometry)', 'Takes shape of container', 'No definite shape'] },
            { cells: ['Volume', 'Definite (nearly constant)', 'Definite (nearly incompressible)', 'Variable (fills entire vessel)'] },
            { cells: ['Particle Arrangement', 'Closely packed, ordered crystal lattice', 'Closely spaced, short-range disorder', 'Far apart, negligible order'] },
            { cells: ['Mobility', 'Vibrational about mean position only', 'Translational & rotational; slide past neighbours', 'Rapid straight-line motion + collisions'] },
            { cells: ['Compressibility', 'Negligibly small', 'Very low', 'Very high'] },
            { cells: ['Fluidity', 'Non-fluid (rigid)', 'Fluid (pours & wets surfaces)', 'Highly fluid (rapid flow & effusion)'] },
            { cells: ['Interparticle Forces', 'Strongest (dominates thermal energy)', 'Intermediate', 'Weakest (negligible between collisions)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't1-m2-trap1',
          trap: 'Classifying fine sand, sugar crystals, or sponge as non-solids because they pour or compress.',
          correction: 'Each crystal grain is a rigid solid (apparent compression of sponge only expels trapped air from pores).',
        },
        {
          id: 't1-m2-trap2',
          trap: 'Ignoring amorphous solids vs. crystalline order.',
          correction: 'Glass and rubber lack long-range crystalline order yet remain rigid solids on ordinary timescales.',
        },
      ],
    },
    {
      id: 'c1-t1-m3',
      code: '1.3',
      title: 'Changes of State (Phase Transitions)',
      shortTitle: 'Phase Changes',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Matter interconverts reversibly among solid, liquid, and gaseous phases via heating or cooling without changing chemical identity. Melting, vaporisation, and sublimation absorb energy (endothermic) to overcome interparticle attractions; freezing, condensation, and deposition release energy (exothermic).',
      keyPoints: [
        { id: 't1-m3-k1', text: 'Endothermic transitions (heat absorbed, $\\Delta H > 0$): **Melting** (Solid $\\to$ Liquid), **Vaporisation** (Liquid $\\to$ Gas), **Sublimation** (Solid $\\to$ Gas, e.g., dry ice $\\ce{CO2}$, camphor, $\\ce{I2}$, $\\ce{NH4Cl}$).' },
        { id: 't1-m3-k2', text: 'Exothermic transitions (heat released, $\\Delta H < 0$): **Freezing** (Liquid $\\to$ Solid), **Condensation** (Gas $\\to$ Liquid), **Deposition** (Gas $\\to$ Solid, e.g., frost formation).' },
        { id: 't1-m3-k3', text: 'Evaporation occurs at the surface below boiling point at any temperature, whereas boiling is bulk vaporisation when vapour pressure matches external pressure.' },
      ],
      diagrams: ['phase-transitions-diagram'],
      traps: [
        {
          id: 't1-m3-trap1',
          trap: 'Calling condensation or freezing endothermic processes.',
          correction: 'Forming stronger interparticle contacts releases energy (exothermic): condensing steam releases latent heat onto skin.',
        },
        {
          id: 't1-m3-trap2',
          trap: 'Calling any phase change a chemical change because appearance changes dramatically.',
          correction: String.raw`Chemical composition stays identical ($\ce{H2O(s) -> H2O(l) -> H2O(g)}$); no intramolecular covalent bonds break.`,
        },
      ],
    },
    {
      id: 'c1-t1-m4',
      code: '1.4',
      title: 'Classification of Matter',
      shortTitle: 'Matter Classification',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Macroscopic samples divide into Pure Substances (fixed chemical composition & sharp melting/boiling points: Elements with one type of atom, or Compounds with fixed elemental ratios) and Mixtures (variable composition retaining component identities: Homogeneous single-phase solutions vs. Heterogeneous multiphase mixtures).',
      definitions: [
        {
          term: 'Pure Substance',
          definition: 'Matter having invariant composition and constant intrinsic properties; cannot be separated by simple physical methods.',
        },
        {
          term: 'Ionic Formula Unit vs. Discrete Molecule',
          definition: String.raw`Ionic solids like $\ce{NaCl}$ form continuous 3D electrostatic lattices ($\ce{Na^+}$ surrounded by 6 $\ce{Cl^-}$). Therefore, $\ce{NaCl}$ represents the simplest stoichiometric lattice ratio rather than an isolated discrete molecule.`,
        },
      ],
      keyPoints: [
        { id: 't1-m4-k1', text: 'Elements vs. Molecules: $\\ce{Fe}$ (monoatomic lattice), $\\ce{O2}$ (diatomic), and $\\ce{O3}$ (ozone, triatomic) are ALL pure **elements** (only one atomic number $Z$).' },
        { id: 't1-m4-k2', text: 'Compounds: $\\ce{H2O}$, $\\ce{CO2}$ (discrete covalent molecules), and $\\ce{NaCl}$ (ionic crystal lattice formula unit) have fixed stoichiometric proportions.' },
        { id: 't1-m4-k3', text: 'Homogeneous Mixtures: Clean Air, Brass ($\\text{Cu}+\\text{Zn}$ alloy), Aqueous Salt Solution ($\\ce{NaCl(aq)}$) possess uniform single-phase composition.' },
        { id: 't1-m4-k4', text: 'Heterogeneous Mixtures: Oil and Water, Soil, Smoke (solid particulates in gas), and Milk (colloidal dispersion of fat droplets in water).' },
      ],
      interactiveTool: 'matter-classification-tree',
      traps: [
        {
          id: 't1-m4-trap1',
          trap: 'Mistaking homogeneous salt water or brass alloy for a pure compound because it looks uniform.',
          correction: 'Homogeneous mixtures remain impure mixtures because their component ratios can vary continuously without fixed stoichiometry.',
        },
        {
          id: 't1-m4-trap2',
          trap: String.raw`Calling $\ce{NaCl}$ a discrete neutral molecule like $\ce{CO2}$.`,
          correction: String.raw`$\ce{NaCl}$ is a 1:1 empirical formula unit of an extended crystalline ionic lattice.`,
        },
      ],
    },
    {
      id: 'c1-t1-m5',
      code: '1.5',
      title: 'Physical vs. Chemical Changes and Separation Techniques',
      shortTitle: 'Changes & Separation',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Physical properties (density, melting point, refractive index) are measured without changing substance identity, whereas chemical properties describe reactivity (combustibility, acidity). Physical separation techniques exploit differences in particle size, volatility, boiling point, density, sublimation, or magnetism.',
      diagrams: ['separation-techniques-grid'],
      tables: [
        {
          title: 'Physical vs. Chemical Changes & Separation Conditions',
          headers: ['Technique', 'Mixture Type Separated', 'Controlling Physical Property'],
          rows: [
            { cells: ['Filtration', 'Insoluble solid + liquid (sand + water)', 'Particle size vs. filter pore size'] },
            { cells: ['Evaporation', 'Non-volatile soluble solid + solvent (salt + water)', 'Volatility difference (solvent escapes)'] },
            { cells: ['Distillation', 'Miscible liquids (large b.p. gap) or pure solvent recovery', 'Boiling point / vapour pressure difference'] },
            { cells: ['Separating Funnel', 'Immiscible liquids (oil + water)', 'Density & immiscibility'] },
            { cells: ['Sublimation', 'Sublimable solid + non-sublimable solid (camphor + NaCl)', 'Direct solid → vapour transition'] },
            { cells: ['Magnetic Separation', 'Ferromagnetic + non-magnetic solid (Fe + S powder)', 'Magnetic susceptibility'] },
          ],
        },
      ],
      traps: [
        {
          id: 't1-m5-trap1',
          trap: 'Assuming dissolving sugar or salt in water is a chemical reaction because crystal disappears.',
          correction: 'Evaporating the water recovers unchanged sugar/salt crystals — dissolution of neutral solutes without bond cleavage is primarily physical.',
        },
        {
          id: 't1-m5-trap2',
          trap: 'Applying simple filtration to separate true homogeneous aqueous salt solution.',
          correction: String.raw`Hydrated $\ce{Na^+}$ and $\ce{Cl^-}$ ions ($< 1\text{ nm}$) pass freely through ordinary filter paper; use evaporation or distillation instead.`,
        },
      ],
    },
  ],
  masterSummary: [
    String.raw`Matter possesses mass and volume; solids vibrate thermally around equilibrium sites while gases undergo rapid free translation.`,
    String.raw`Heating widens interparticle spacing and boosts kinetic energy while preserving individual particle radius.`,
    String.raw`Pure substances = fixed composition ($\ce{Fe, O2, O3, H2O, CO2, NaCl}$); Mixtures = variable composition (Air, Brass, Milk, Smoke, Soil, Oil+Water).`,
    String.raw`Ionic crystal lattices like $\ce{NaCl}$ have no isolated molecules and are represented by formula units.`,
  ],
  revisionChecklist: [
    'Can distinguish elements, compounds, homogeneous mixtures, and colloids/heterogeneous mixtures (especially Air, Brass, Milk, O3, NaCl).',
    'Can trace all 6 phase transitions and classify energy absorption vs. release cleanly.',
    'Can match any binary mixture to its valid physical separation condition (filtration, distillation, funnel, sublimation, magnetism).',
  ],
};
