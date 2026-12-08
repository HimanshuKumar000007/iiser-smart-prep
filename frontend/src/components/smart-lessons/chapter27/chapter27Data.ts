export interface ConceptMeta {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  description: string;
  category: string;
  notes?: string;
}

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const CHAPTER_META = {
  id: 'phy_nuclei',
  chapterNumber: 27,
  ncertChapter: 13,
  title: 'Nuclei',
  subject: 'Physics',
  class: 'Class 12 • Chapter 13 / Physics Chapter 27',
  description:
    'Atomic masses and composition, nuclear radius and universal density, mass defect, binding energy and the B/A curve, nuclear forces, N-Z stability, alpha/beta/gamma radioactivity, exponential decay law, nuclear fission, chain reactions, and thermonuclear fusion.',
  totalEstimatedMinutes: 135,
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'atomic-masses-composition',
    title: 'Atomic Masses and Composition of the Nucleus',
    description:
      'Protons, neutrons, atomic number Z, neutron number N, mass number A = Z + N, nuclear charge +Ze, notation ^A_Z X, isotopes, isobars, isotones, unified atomic mass unit u, and neutral atom vs nuclear mass accounting.',
    estimatedMinutes: 20,
  },
  {
    id: 'size-and-density',
    title: 'Size of the Nucleus and Universal Nuclear Density',
    description:
      'Electron scattering evidence, femtometre scale, empirical radius R = R₀ A^(1/3), volume scaling V ∝ A, and the rigorous derivation showing nuclear density is invariant across all elements (~ 2.3 × 10¹⁷ kg/m³).',
    estimatedMinutes: 20,
  },
  {
    id: 'binding-energy-mass-defect',
    title: 'Mass–Energy Equivalence and Nuclear Binding Energy',
    description:
      'Einstein’s E = mc², mass defect Δm for bare nuclei and neutral atomic tables, binding energy E_b = Δm × 931.5 MeV, binding energy per nucleon (B/A), the B/A curve, iron peak, fusion of light nuclei, and fission of heavy nuclei.',
    estimatedMinutes: 25,
  },
  {
    id: 'nuclear-force-stability',
    title: 'Nuclear Force and Nuclear Stability',
    description:
      'The strong interaction overcoming Coulomb proton repulsion, short range (1–2 fm), repulsive hard core (< 0.5 fm), charge independence, saturation, tensor character, and the N-Z stability line / valley of stability.',
    estimatedMinutes: 20,
  },
  {
    id: 'radioactivity-decay',
    title: 'Radioactivity and Nuclear Decay',
    description:
      'Spontaneous disintegration, alpha decay and kinematics, beta-minus decay (antineutrino), beta-plus decay (positron, neutrino), electron capture, gamma de-excitation, radioactive decay law dN/dt = -λN, activity, half-life T_1/2, and mean life τ.',
    estimatedMinutes: 25,
  },
  {
    id: 'nuclear-energy-fission-fusion',
    title: 'Nuclear Energy: Fission, Fusion and Applications',
    description:
      'Thermal neutron fission of ²³⁵U, energy release (~ 200 MeV), prompt vs delayed neutrons, chain reactions and multiplication factor k, reactor components (moderator, control rods, coolant), and thermonuclear fusion (D-T and stellar p-p cycle).',
    estimatedMinutes: 25,
  },
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'mass-number-relation',
    name: 'Nuclear Mass Number Relation',
    latex: 'A = Z + N',
    description: 'Total number of nucleons (mass number A) equals proton number (atomic number Z) plus neutron number (N).',
    category: 'Composition & Units',
    notes: 'Fundamental conservation law in all non-high-energy nuclear reactions: nucleon number is strictly conserved.',
  },
  {
    id: 'atomic-mass-unit',
    name: 'Unified Atomic Mass Unit (u)',
    latex: '1\\text{ u} = \\frac{1}{12} m\\left({}^{12}\\text{C}\\right) = \\frac{10^{-3}\\text{ kg/mol}}{N_A} \\approx 1.660539 \\times 10^{-27}\\text{ kg}',
    description: 'Standard unit of mass defined precisely as 1/12th the mass of an unbound neutral carbon-12 atom in its ground state.',
    category: 'Composition & Units',
    notes: 'Mass of proton m_p ≈ 1.007276 u; mass of neutron m_n ≈ 1.008665 u; mass of electron m_e ≈ 0.0005486 u.',
  },
  {
    id: 'energy-equivalent-u',
    name: 'Energy Equivalent of 1 u',
    latex: 'E_0 = 1\\text{ u} \\cdot c^2 \\approx 931.494\\text{ MeV} \\approx 931.5\\text{ MeV}',
    description: 'Relativistic rest-mass energy conversion factor connecting mass in atomic mass units directly to energy in mega-electronvolts.',
    category: 'Composition & Units',
    notes: 'Crucial shortcut for IISER IAT numerical problem solving: E (in MeV) = Δm (in u) × 931.5 MeV/u.',
  },
  {
    id: 'nuclear-radius-law',
    name: 'Empirical Nuclear Radius Formula',
    latex: 'R = R_0 A^{1/3}',
    description: 'Empirical relationship between the equivalent spherical nuclear charge radius R and the mass number A.',
    category: 'Nuclear Size & Density',
    notes: 'R_0 is a constant determined from high-energy electron scattering: R_0 ≈ 1.2 fm = 1.2 × 10⁻¹⁵ m.',
  },
  {
    id: 'nuclear-volume-scaling',
    name: 'Nuclear Volume Proportionality',
    latex: 'V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A \\propto A',
    description: 'Nuclear volume is directly proportional to the total number of nucleons A, indicating incompressible close-packing of nucleons.',
    category: 'Nuclear Size & Density',
    notes: 'Because nucleons pack together with approximately constant spacing, each nucleon occupies a constant volume v_0 = (4/3)πR_0³.',
  },
  {
    id: 'nuclear-density-constant',
    name: 'Universal Nuclear Matter Density',
    latex: '\\rho = \\frac{M}{V} = \\frac{A \\cdot m_N}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3 m_N}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3',
    description: 'Mass density of nuclear matter is invariant across all nuclides because mass number A cancels out identically.',
    category: 'Nuclear Size & Density',
    notes: 'Nuclear density is approximately 2.3 × 10¹⁴ times denser than liquid water, reflecting absence of atomic empty space.',
  },
  {
    id: 'einstein-mass-energy',
    name: 'Einstein’s Mass–Energy Equivalence',
    latex: 'E = m c^2, \\quad \\Delta E = \\Delta m \\cdot c^2',
    description: 'Fundamental relativistic principle stating mass and energy are mutually convertible aspects of the same physical quantity.',
    category: 'Mass Defect & Binding Energy',
    notes: 'In nuclear reactions, a detectable decrease in rest mass Δm is converted directly into kinetic energy and photon radiation.',
  },
  {
    id: 'mass-defect-bare',
    name: 'Nuclear Mass Defect (Bare Nucleus)',
    latex: '\\Delta m = \\left[Z m_p + (A - Z) m_n\\right] - M_{\\text{nucleus}}',
    description: 'Difference between the sum of individual free nucleon masses and the measured bound mass of the bare nucleus.',
    category: 'Mass Defect & Binding Energy',
    notes: 'Always positive for stable bound nuclei: bound mass is always strictly less than the constituent free parts.',
  },
  {
    id: 'mass-defect-atomic',
    name: 'Atomic Mass Defect (Practical Formula)',
    latex: '\\Delta m = \\left[Z m\\left({}^1\\text{H}\\right) + (A - Z) m_n\\right] - M\\left({}^A_Z X\\right)',
    description: 'Calculation of mass defect using tabulated neutral atomic masses, wherein the Z electron masses cancel out precisely.',
    category: 'Mass Defect & Binding Energy',
    notes: 'Neglects electron binding energies (~ a few eV to keV), which are negligible compared to nuclear binding energies (~ MeV).',
  },
  {
    id: 'total-binding-energy',
    name: 'Total Nuclear Binding Energy',
    latex: 'E_b = \\Delta m \\cdot c^2 = \\Delta m(\\text{u}) \\times 931.5\\text{ MeV}',
    description: 'Total energy required to completely dissociate a nucleus into its constituent separate, non-interacting protons and neutrons.',
    category: 'Mass Defect & Binding Energy',
    notes: 'Also equals the total energy liberated when constituent nucleons coalesce from infinity to form the bound nucleus.',
  },
  {
    id: 'binding-energy-per-nucleon',
    name: 'Binding Energy per Nucleon (B/A)',
    latex: 'E_{bn} = \\frac{E_b}{A} = \\frac{\\Delta m \\cdot c^2}{A}',
    description: 'The average energy binding each individual nucleon inside the nucleus; the definitive measure of intrinsic nuclear stability.',
    category: 'Mass Defect & Binding Energy',
    notes: 'Peaks at A ≈ 56–62 (Fe-56: 8.79 MeV/nucleon, Ni-62: 8.795 MeV/nucleon); drops to ~7.6 MeV/nucleon for heavy actinides like ²³⁸U.',
  },
  {
    id: 'reaction-q-value',
    name: 'Nuclear Reaction Q-Value',
    latex: 'Q = \\left(M_{\\text{reactants}} - M_{\\text{products}}\\right) c^2 = E_{b,\\text{products}} - E_{b,\\text{reactants}}',
    description: 'Net kinetic energy released (exoergic, Q > 0) or absorbed (endoergic, Q < 0) in a nuclear transmutation reaction.',
    category: 'Mass Defect & Binding Energy',
    notes: 'Exoergic reactions are spontaneously thermodynamically favorable provided quantum mechanical barriers (Coulomb/centrifugal) can be penetrated.',
  },
  {
    id: 'alpha-q-value',
    name: 'Alpha-Decay Disintegration Energy (Q-Value)',
    latex: 'Q_\\alpha = \\left[M\\left({}^A_Z X\\right) - M\\left({}^{A-4}_{Z-2} Y\\right) - M\\left({}^4_2\\text{He}\\right)\\right] c^2',
    description: 'Total energy liberated in alpha decay, shared between the emitted alpha particle and the recoiling daughter nucleus.',
    category: 'Radioactivity & Decay',
    notes: 'For spontaneous alpha decay to occur, Q_α must be strictly positive (Q_α > 0).',
  },
  {
    id: 'alpha-kinetic-energy',
    name: 'Alpha Particle Kinetic Energy Fraction',
    latex: 'K_\\alpha = \\left(\\frac{A - 4}{A}\\right) Q_\\alpha, \\quad K_Y = \\left(\\frac{4}{A}\\right) Q_\\alpha',
    description: 'Non-relativistic two-body momentum conservation shows the light alpha particle carries away the overwhelming majority of decay energy.',
    category: 'Radioactivity & Decay',
    notes: 'For heavy nuclei (e.g., A = 238), the alpha particle carries away (234/238) ≈ 98.3% of the total Q-value.',
  },
  {
    id: 'beta-minus-q-value',
    name: 'Beta-Minus (β⁻) Decay Energy',
    latex: 'Q_{\\beta^-} = \\left[M\\left({}^A_Z X\\right) - M\\left({}^A_{Z+1} Y\\right)\\right] c^2',
    description: 'Energy released in isobaric β⁻ transmutation (n → p + e⁻ + ν̄_e) where atomic electron mass cancel out completely.',
    category: 'Radioactivity & Decay',
    notes: 'Energy is continuously partitioned between the beta electron and the electron antineutrino, explaining continuous beta spectrum.',
  },
  {
    id: 'beta-plus-q-value',
    name: 'Beta-Plus (β⁺) Decay Energy Threshold',
    latex: 'Q_{\\beta^+} = \\left[M\\left({}^A_Z X\\right) - M\\left({}^A_{Z-1} Y\\right) - 2m_e\\right] c^2',
    description: 'Energy released in positron emission (p → n + e⁺ + ν_e), requiring the parent atomic mass to exceed daughter mass by at least 2m_e.',
    category: 'Radioactivity & Decay',
    notes: 'Threshold condition: M_parent - M_daughter > 2m_e ≈ 1.022 MeV; otherwise only electron capture is energetically allowed.',
  },
  {
    id: 'decay-differential-law',
    name: 'Radioactive Decay Differential Law',
    latex: '\\frac{dN}{dt} = -\\lambda N(t)',
    description: 'Rate of disintegration of radioactive nuclei at any instant is directly proportional to the number of radioactive nuclei present.',
    category: 'Radioactivity & Decay',
    notes: 'λ is the decay constant (disintegration constant), an intrinsic nuclear property independent of temperature, pressure, or chemical state.',
  },
  {
    id: 'decay-integrated-law',
    name: 'Integrated Radioactive Decay Law',
    latex: 'N(t) = N_0 e^{-\\lambda t}',
    description: 'Number of undecayed nuclei remaining at time t decays exponentially from the initial population N_0.',
    category: 'Radioactivity & Decay',
    notes: 'Valid for statistically large ensembles of independent radioactive nuclei.',
  },
  {
    id: 'activity-law',
    name: 'Activity / Disintegration Rate Law',
    latex: '\\mathcal{A}(t) = -\\frac{dN}{dt} = \\lambda N(t) = \\mathcal{A}_0 e^{-\\lambda t}',
    description: 'Activity represents the number of disintegrations per second, measured in Becquerels (1 Bq = 1 dps) or Curies (1 Ci = 3.7 × 10¹⁰ Bq).',
    category: 'Radioactivity & Decay',
    notes: 'Activity follows the exact same exponential decay law as the undecayed population count.',
  },
  {
    id: 'half-life-formula',
    name: 'Radioactive Half-Life (T_1/2)',
    latex: 'T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.69315}{\\lambda}',
    description: 'Time period required for half of the initial radioactive nuclei in a sample to disintegrate.',
    category: 'Radioactivity & Decay',
    notes: 'After n half-lives (t = n T_1/2), the remaining fraction of original nuclei is (1/2)^n.',
  },
  {
    id: 'mean-life-formula',
    name: 'Mean Lifetime of a Radionuclide (τ)',
    latex: '\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.4427 \\, T_{1/2}',
    description: 'Average life expectancy of an individual radioactive nucleus, equal to the reciprocal of the decay constant.',
    category: 'Radioactivity & Decay',
    notes: 'During one mean lifetime t = τ, the active population drops to N_0/e ≈ 0.368 N_0 (63.2% of nuclei have decayed).',
  },
  {
    id: 'neutron-multiplication-factor',
    name: 'Neutron Multiplication Factor (k)',
    latex: 'k = \\frac{\\text{Number of fissions in present generation}}{\\text{Number of fissions in preceding generation}}',
    description: 'Dimensionless ratio characterizing reproduction of thermal neutrons in a nuclear reactor core.',
    category: 'Nuclear Energy & Reactors',
    notes: 'k < 1: subcritical (reaction dies out); k = 1: critical (steady power output); k > 1: supercritical (exponential escalation).',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1-nuclear-density',
    question:
      'Two nuclei have mass numbers in the ratio 1 : 27. What is the ratio of their respective nuclear matter densities?',
    options: ['1 : 27', '1 : 3', '1 : 1', '3 : 1'],
    correctIndex: 2,
    explanation:
      'The nuclear radius scales as R = R₀ A^(1/3), so the nuclear volume scales as V ∝ R³ ∝ A. Since mass M is proportional to nucleon number A, the nuclear density ρ = M/V ∝ A/A = constant, completely independent of mass number A. Thus the ratio is strictly 1 : 1.',
    difficulty: 'Easy',
  },
  {
    id: 'q2-mass-defect-fe',
    question:
      'Which of the following statements regarding nuclear binding energy per nucleon (B/A) is physically INCORRECT?',
    options: [
      'B/A is nearly constant (~ 8.5 MeV) for intermediate nuclei in the mass range 30 < A < 170.',
      'Heavy nuclei with A > 200 undergo fission because daughter fragments have higher B/A values.',
      'Light nuclei (A < 20) have lower B/A and release energy upon undergoing fusion into heavier nuclei.',
      'Nuclear binding energy per nucleon continuously increases with mass number A, reaching a maximum for Uranium-238.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is completely false. B/A does not increase continuously; it peaks at A ≈ 56–62 (around Iron-56 and Nickel-62 with ~8.79 MeV/nucleon) and then steadily decreases for heavier nuclei down to ~7.6 MeV/nucleon for Uranium-238 due to increasing electrostatic Coulomb repulsion between protons.',
    difficulty: 'Medium',
  },
  {
    id: 'q3-half-life-remaining',
    question:
      'A radioactive isotope has a half-life of 20 days. A newly prepared sample exhibits an initial activity of 8000 Bq. What will be the activity of this sample after 60 days?',
    options: ['1000 Bq', '2000 Bq', '2667 Bq', '500 Bq'],
    correctIndex: 0,
    explanation:
      'The elapsed time is t = 60 days. The number of half-lives elapsed is n = t / T_1/2 = 60 / 20 = 3. The activity after n half-lives is A(t) = A₀ × (1/2)ⁿ = 8000 × (1/2)³ = 8000 / 8 = 1000 Bq.',
    difficulty: 'Easy',
  },
  {
    id: 'q4-alpha-kinetics',
    question:
      'A stationary parent nucleus of mass number A decays spontaneously by emitting an alpha particle with kinetic energy K_α. If the recoil kinetic energy of the daughter nucleus is K_D, what is the exact non-relativistic ratio K_α / Q_α?',
    options: ['4 / A', '(A - 4) / A', 'A / (A - 4)', '(A - 2) / A'],
    correctIndex: 1,
    explanation:
      'By conservation of linear momentum in the parent rest frame: p_D = p_α = p. Non-relativistic kinetic energy is K = p² / (2M). Thus K_α / K_D = M_D / M_α = (A - 4) / 4. Total Q = K_α + K_D = K_α [1 + 4/(A - 4)] = K_α [A / (A - 4)]. Inverting this gives K_α / Q = (A - 4) / A.',
    difficulty: 'Medium',
  },
  {
    id: 'q5-beta-decay-threshold',
    question:
      'In positron emission (beta-plus decay), a proton inside the parent nucleus transforms into a neutron. What is the necessary mass threshold condition between parent neutral atom mass M_P and daughter neutral atom mass M_D?',
    options: [
      'M_P > M_D',
      'M_P > M_D + m_e',
      'M_P > M_D + 2m_e',
      'M_P > M_D - 2m_e',
    ],
    correctIndex: 2,
    explanation:
      'In β⁺ decay: ^A_Z X → ^A_{Z-1} Y + e⁺ + ν_e. Using atomic masses, the daughter atom only has (Z - 1) orbital electrons, so one orbital electron is discarded to maintain electrical neutrality, plus the created positron itself has rest mass m_e. Hence rest mass deficit requires M_P - M_D ≥ 2m_e (≈ 1.022 MeV). If M_P - M_D < 2m_e, β⁺ decay is forbidden, but electron capture may still proceed if M_P > M_D.',
    difficulty: 'Hard',
  },
  {
    id: 'q6-nuclear-force-properties',
    question:
      'Which set of characteristics correctly describes the fundamental nuclear strong force acting between nucleons?',
    options: [
      'Long-range, inverse-square, strongly charge-dependent, purely attractive at all distances.',
      'Short-range (~1–2 fm), non-central/tensor, charge-independent, repulsive at distances less than 0.5 fm.',
      'Mediated by photons, saturates only in heavy nuclei, independent of nuclear spin orientations.',
      'Weakest of all fundamental forces, identical in range to the Coulomb electrostatic force.',
    ],
    correctIndex: 1,
    explanation:
      'The strong nuclear force is short-range (acting over ~1 to 2 fm), saturates with nucleon number, is strictly charge-independent (F_pp = F_pn = F_nn in identical quantum states), has a non-central tensor component dependent on spin alignments, and possesses a crucial repulsive hard core at r < 0.5–0.7 fm that prevents nuclear collapse.',
    difficulty: 'Medium',
  },
  {
    id: 'q7-fission-energy-yield',
    question:
      'Approximately 200 MeV of energy is liberated in each single fission of a ²³⁵U nucleus. What is the approximate electrical energy produced if 1 kg of ²³⁵U undergoes complete fission in a nuclear power plant operating at 30% thermal efficiency? (Molar mass of U-235 = 235 g/mol)',
    options: [
      '~ 2.5 × 10⁴ kWh',
      '~ 6.9 × 10⁶ kWh',
      '~ 1.2 × 10³ kWh',
      '~ 5.1 × 10⁸ kWh',
    ],
    correctIndex: 1,
    explanation:
      'Number of nuclei in 1 kg = (1000 / 235) × 6.022 × 10²³ = 2.56 × 10²⁴ nuclei. Total thermal energy released = 2.56 × 10²⁴ × 200 MeV = 5.12 × 10²⁶ MeV = 5.12 × 10²⁶ × (1.602 × 10⁻¹³ J) ≈ 8.2 × 10¹³ J. Electrical output at 30% efficiency = 0.30 × 8.2 × 10¹³ J = 2.46 × 10¹³ J. Converting to kilowatt-hours (1 kWh = 3.6 × 10⁶ J): E = 2.46 × 10¹³ / (3.6 × 10⁶) ≈ 6.84 × 10⁶ kWh (~6.9 × 10⁶ kWh).',
    difficulty: 'Hard',
  },
  {
    id: 'q8-mean-life-decay',
    question:
      'In a sample containing N₀ radioactive atoms initially with mean lifetime τ, what percentage of the original sample has disintegrated after an elapsed time of exactly t = τ?',
    options: ['50.0%', '36.8%', '63.2%', '69.3%'],
    correctIndex: 2,
    explanation:
      'The remaining fraction at t = τ = 1/λ is N(τ)/N₀ = e^(-λτ) = e^(-1) ≈ 0.3679 or 36.8%. The fraction that has DISINTEGRATED (decayed) is 1 - e^(-1) = 1 - 0.3679 = 0.6321 or 63.2%. Notice the question asked for percentage disintegrated, not percentage remaining!',
    difficulty: 'Medium',
  },
];
