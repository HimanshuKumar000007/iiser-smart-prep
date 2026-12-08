export interface ChemCh9ConceptMeta {
  id: string;
  moduleNumber: number;
  part: 'Part A' | 'Part B';
  partTitle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  labTitle: string;
  readTime: string;
}

export const CHEM_CH9_MODULES: ChemCh9ConceptMeta[] = [
  {
    id: 'redox_classical',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Foundations, Oxidation Numbers & Reaction Types',
    title: 'Classical Concepts of Oxidation and Reduction',
    shortTitle: 'Classical Redox',
    subtitle: 'Oxygen/hydrogen addition & removal, electropositive/electronegative elements, simultaneous redox, and classical limits.',
    labTitle: 'Classical Oxidation and Reduction Reaction Explorer',
    readTime: '11 min',
  },
  {
    id: 'redox_electron_transfer',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Foundations, Oxidation Numbers & Reaction Types',
    title: 'Electronic Concepts and Redox Agents',
    shortTitle: 'Electron Transfer',
    subtitle: 'OIL RIG electron transfer, oxidizing vs reducing agents, Zn + Cu²⁺ displacement, electron conservation, and covalent limits.',
    labTitle: 'Electron Transfer and Redox Agent Simulator',
    readTime: '13 min',
  },
  {
    id: 'redox_oxidation_number',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Foundations, Oxidation Numbers & Reaction Types',
    title: 'Oxidation Numbers, Rules and Exceptions',
    shortTitle: 'Oxidation Number',
    subtitle: 'Formal charge-balance Σ nᵢ xᵢ = Q, peroxide/superoxide/ozonide/hydride/OF₂ exceptions, fractional averages, and structural sites.',
    labTitle: 'Oxidation Number and Exception Calculator',
    readTime: '15 min',
  },
  {
    id: 'redox_reaction_types',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Foundations, Oxidation Numbers & Reaction Types',
    title: 'Classification of Redox Reactions',
    shortTitle: 'Reaction Types',
    subtitle: 'Combination, decomposition, metal/nonmetal displacement, disproportionation, comproportionation, and non-redox checks.',
    labTitle: 'Redox Reaction Classification Studio',
    readTime: '13 min',
  },
  {
    id: 'redox_ox_number_balancing',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Redox Balancing, Stoichiometry & Electrode Processes',
    title: 'Balancing by the Oxidation Number Method',
    shortTitle: 'Oxidation Method',
    subtitle: 'Formal electron-equivalent accounting n_e = N|Δx|, integer scaling, spectator ions, and net ionic atom–charge checks.',
    labTitle: 'Oxidation Number Redox Balancing Studio',
    readTime: '14 min',
  },
  {
    id: 'redox_ion_electron_balancing',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Redox Balancing, Stoichiometry & Electrode Processes',
    title: 'Balancing Redox Reactions in Acidic and Basic Media',
    shortTitle: 'Ion–Electron Method',
    subtitle: 'Half-reaction splitting, H₂O/H⁺/e⁻ balancing, acidic-to-basic OH⁻ conversion, and medium-dependent MnO₄⁻ pathways.',
    labTitle: 'Acidic and Basic Medium Half-Reaction Laboratory',
    readTime: '16 min',
  },
  {
    id: 'redox_stoichiometry',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Redox Balancing, Stoichiometry & Electrode Processes',
    title: 'Electron Equivalents and Redox Applications',
    shortTitle: 'Redox Stoichiometry',
    subtitle: 'Reaction-dependent n-factor, equivalent mass E = M/n_f, solution equivalence M₁V₁n_f1 = M₂V₂n_f2, limiting reactant, and titrations.',
    labTitle: 'Redox Stoichiometry and Electron-Equivalent Calculator',
    readTime: '15 min',
  },
  {
    id: 'redox_electrode_processes',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Redox Balancing, Stoichiometry & Electrode Processes',
    title: 'Redox Couples and Electrochemical Cell Fundamentals',
    shortTitle: 'Electrode Processes',
    subtitle: 'Direct vs indirect electron transfer, Daniell cell, anode/cathode rules, salt-bridge migration, cell notation, and E°_cell = E°_cath − E°_an.',
    labTitle: 'Redox Couples and Electrochemical Cell Explorer',
    readTime: '15 min',
  },
];
