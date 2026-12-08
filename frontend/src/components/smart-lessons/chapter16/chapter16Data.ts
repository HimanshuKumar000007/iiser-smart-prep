export interface ConceptMeta {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  learningOutcomes: string[];
}

export interface FormulaParameter {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  category: string;
  condition: string;
  description: string;
  parameters: FormulaParameter[];
  unit?: string;
}

export interface PracticeQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Level';
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  formulaUsed?: string;
  examTip?: string;
}

export const CHAPTER_META = {
  id: 'phy_potential_cap',
  chapterNumber: 16,
  title: 'Electrostatic Potential and Capacitance',
  tagline:
    'Comprehensive mathematical foundations of electrostatic potential, potential difference, equipotential surfaces, dipole potential, conductor electrostatics, dielectric polarization, capacitance, dielectric effects, series/parallel combinations, and stored energy for IISER IAT 2027.',
  totalModules: 14,
  durationMinutes: 240,
  weightage: 'High' as const,
  pyqFrequency: 0.85
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'electrostatic-potential',
    title: 'Electrostatic Potential & Conservative Work',
    subtitle: 'Definition, potential difference, line integral, and potential gradient',
    durationMinutes: 18,
    learningOutcomes: [
      'Define electrostatic potential from first principles of external work',
      'Understand path independence and closed-loop zero circulation',
      'Relate electric field and potential gradient E = -grad V'
    ]
  },
  {
    id: 'potential-point-charge',
    title: 'Potential Due to a Point Charge',
    subtitle: 'Inverse-distance scaling, algebraic sign preservation, and medium dependence',
    durationMinutes: 16,
    learningOutcomes: [
      'Derive and calculate V = kq/r in vacuum and dielectric media',
      'Understand the 1/r scaling vs 1/r^2 electric field scaling',
      'Compute potential difference between two radial boundaries'
    ]
  },
  {
    id: 'potential-electric-dipole',
    title: 'Potential Due to an Electric Dipole',
    subtitle: 'Exact dipole potential, far-field approximation, and axial/equatorial rules',
    durationMinutes: 20,
    learningOutcomes: [
      'Calculate exact two-charge potential vs far-field 1/r^2 approximation',
      'Prove that potential is identically zero on the equatorial plane while field is non-zero',
      'Evaluate axial potentials on positive and negative charge sides'
    ]
  },
  {
    id: 'potential-system-charges',
    title: 'Potential Due to a System of Charges',
    subtitle: 'Scalar superposition, Apollonian zero-potential locus, and continuous distributions',
    durationMinutes: 20,
    learningOutcomes: [
      'Apply scalar algebraic superposition to discrete charge assemblies',
      'Evaluate axial potential of a uniformly charged circular ring',
      'Analyze potentials inside and outside spherical shells and solid dielectric spheres'
    ]
  },
  {
    id: 'equipotential-surfaces',
    title: 'Equipotential Surfaces & Field Geometry',
    subtitle: 'Zero work, surface-normal field lines, and spacing vs gradient',
    durationMinutes: 16,
    learningOutcomes: [
      'Define equipotential surfaces and prove zero work along them',
      'Demonstrate why electric field vectors must be normal to equipotential surfaces',
      'Relate equipotential spacing directly to local electric field intensity'
    ]
  },
  {
    id: 'potential-energy-system',
    title: 'Potential Energy of a System of Charges',
    subtitle: 'Two-charge, three-charge, and N-charge assembly work and sign conventions',
    durationMinutes: 18,
    learningOutcomes: [
      'Calculate pair interaction energy U = k q_1 q_2 / r_12',
      'Sum pairwise energies over all N(N-1)/2 unique pairs for multi-charge systems',
      'Distinguish internal mutual interaction energy from external work'
    ]
  },
  {
    id: 'potential-energy-external-field',
    title: 'Potential Energy in an External Field',
    subtitle: 'Charge in external potential, dipole orientation energy U = -p.E, and equilibrium',
    durationMinutes: 16,
    learningOutcomes: [
      'Calculate potential energy of charges and assemblies in external fields',
      'Analyze dipole potential energy U = -p E cos(theta)',
      'Determine stable (theta = 0) vs unstable (theta = 180) equilibrium states and work to rotate'
    ]
  },
  {
    id: 'electrostatics-conductors',
    title: 'Electrostatics of Conductors',
    subtitle: 'Zero internal field, constant interior potential, surface field, and shielding',
    durationMinutes: 18,
    learningOutcomes: [
      'Understand why electric field is zero inside conducting material in equilibrium',
      'Prove that the entire conductor volume is an equipotential body',
      'Apply electrostatic shielding principles in hollow metallic cavities'
    ]
  },
  {
    id: 'dielectrics-polarisation',
    title: 'Dielectrics and Polarisation',
    subtitle: 'Polar/nonpolar molecules, polarisation vector P, susceptibility, and bound charges',
    durationMinutes: 18,
    learningOutcomes: [
      'Understand electronic polarization vs molecular dipole orientation',
      'Relate polarization vector P to susceptibility and relative permittivity kappa',
      'Calculate bound surface charge density and the reduced internal electric field'
    ]
  },
  {
    id: 'capacitors-capacitance',
    title: 'Capacitors and Capacitance Foundations',
    subtitle: 'Definition C = Q/V, geometric dependence, isolated spheres, and coaxial systems',
    durationMinutes: 16,
    learningOutcomes: [
      'Define capacitance and understand why it is independent of charge Q and voltage V',
      'Calculate capacitance of isolated conducting spheres and Earth',
      'Derive concentric spherical and coaxial cylindrical capacitances'
    ]
  },
  {
    id: 'parallel-plate-capacitor',
    title: 'The Parallel Plate Capacitor',
    subtitle: 'Ideal vacuum capacitance C = epsilon_0 A/d, plate field, attraction force, and pressure',
    durationMinutes: 18,
    learningOutcomes: [
      'Derive and apply C_0 = epsilon_0 A / d for parallel plates',
      'Calculate attractive electrostatic force between plates with the factor of 1/2',
      'Evaluate electrostatic pressure P = 0.5 epsilon_0 E^2 on plate surfaces'
    ]
  },
  {
    id: 'dielectric-effects-capacitance',
    title: 'Effect of Dielectric on Capacitance',
    subtitle: 'Battery disconnected (fixed Q) vs battery connected (fixed V), and partial slabs',
    durationMinutes: 20,
    learningOutcomes: [
      'Master the critical comparison: battery disconnected (fixed Q) vs battery connected (fixed V)',
      'Derive capacitance of a capacitor with a partial dielectric slab of thickness t',
      'Calculate effective gap reduction from conducting slab insertion'
    ]
  },
  {
    id: 'combinations-capacitors',
    title: 'Combination of Capacitors & Charge Sharing',
    subtitle: 'Series and parallel networks, charge/voltage division, and charge sharing energy loss',
    durationMinutes: 20,
    learningOutcomes: [
      'Derive equivalent capacitances for series and parallel networks',
      'Calculate charge sharing common potential V_common between connected capacitors',
      'Evaluate electrostatic energy loss dissipated as heat during charge redistribution'
    ]
  },
  {
    id: 'energy-stored-capacitor',
    title: 'Energy Stored in a Capacitor & Field Energy Density',
    subtitle: 'Three equivalent energy formulas, electric field energy density, and battery work balance',
    durationMinutes: 18,
    learningOutcomes: [
      'Apply U = 0.5 CV^2 = Q^2/(2C) = 0.5 QV across circuit configurations',
      'Calculate electric field energy density u_E = 0.5 epsilon_0 E^2',
      'Understand the 50% energy loss theorem during capacitor charging from a battery'
    ]
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq-1',
    title: 'Battery Disconnected Dielectric Insertion',
    difficulty: 'IISER IAT Level',
    question:
      'A parallel plate capacitor is charged by a battery of voltage V_0 and then isolated by disconnecting the battery. A dielectric slab of dielectric constant kappa = 4 is then fully inserted between the plates. Which of the following statements is correct regarding the stored energy U and potential difference V across the plates?',
    options: [
      { id: 'A', text: 'V remains V_0, and U increases to 4 U_0' },
      { id: 'B', text: 'V decreases to V_0 / 4, and U decreases to U_0 / 4' },
      { id: 'C', text: 'V decreases to V_0 / 4, and U increases to 4 U_0' },
      { id: 'D', text: 'V increases to 4 V_0, and U decreases to U_0 / 4' }
    ],
    correctAnswer: 'B',
    explanation:
      'Because the battery was disconnected, the free charge Q on the plates is conserved (Q = Q_0). Inserting the dielectric increases capacitance to C = kappa C_0 = 4 C_0. Therefore, the voltage drops to V = Q / C = V_0 / 4. The stored energy is U = Q^2 / (2C) = U_0 / 4.',
    formulaUsed: 'U = Q^2 / (2C); \\quad V = V_0 / \\kappa',
    examTip:
      'Always check whether the battery remains connected or is disconnected before calculating changes in stored energy!'
  },
  {
    id: 'pq-2',
    title: 'Force Between Capacitor Plates',
    difficulty: 'Medium',
    question:
      'An isolated parallel plate capacitor has charge Q and plate area A in vacuum. What is the electrostatic attractive force exerted by one plate on the other, and how does this force depend on plate separation d?',
    options: [
      { id: 'A', text: 'F = Q^2 / (epsilon_0 A), inversely proportional to d' },
      { id: 'B', text: 'F = Q^2 / (2 epsilon_0 A), strictly independent of d' },
      { id: 'C', text: 'F = Q^2 / (2 epsilon_0 A d), inversely proportional to d' },
      { id: 'D', text: 'F = Q^2 / (epsilon_0 A), strictly independent of d' }
    ],
    correctAnswer: 'B',
    explanation:
      'The electric field produced by one plate alone is E_1 = sigma / (2 epsilon_0) = Q / (2 epsilon_0 A). The force on the second plate is F = Q E_1 = Q^2 / (2 epsilon_0 A). Because the electric field in the ideal gap is uniform, this force is completely independent of plate separation d for an isolated capacitor with fixed charge Q.',
    formulaUsed: 'F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE',
    examTip:
      'Do not forget the factor of 1/2! One plate cannot exert a force on itself.'
  },
  {
    id: 'pq-3',
    title: 'Charge Sharing Energy Dissipation',
    difficulty: 'Hard',
    question:
      'A capacitor of capacitance C_1 = 1 muF charged to 10 V is connected in parallel to an uncharged capacitor of capacitance C_2 = 1 muF with like polarities connected together. What is the energy lost during the redistribution of charge?',
    options: [
      { id: 'A', text: '0 muJ (energy is conserved)' },
      { id: 'B', text: '12.5 muJ' },
      { id: 'C', text: '25 muJ' },
      { id: 'D', text: '50 muJ' }
    ],
    correctAnswer: 'C',
    explanation:
      'Initial energy: U_i = 0.5 * C_1 * V_1^2 = 0.5 * (1e-6) * 100 = 50 muJ. Common potential: V_c = (C_1 V_1) / (C_1 + C_2) = 10 / 2 = 5 V. Final energy: U_f = 0.5 * (C_1 + C_2) * V_c^2 = 0.5 * (2e-6) * 25 = 25 muJ. Energy lost: Delta U_loss = 50 - 25 = 25 muJ.',
    formulaUsed: '\\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2',
    examTip:
      'Total charge is conserved during sharing, but electrostatic field energy is ALWAYS lost as Joule heat and radiation!'
  }
];
