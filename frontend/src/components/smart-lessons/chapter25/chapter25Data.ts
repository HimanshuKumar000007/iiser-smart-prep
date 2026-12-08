export interface ConceptItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  summary: string;
  keyFormula: string;
  tags: string[];
}

export interface FormulaItem {
  id: string;
  name: string;
  category: 'Emission' | 'Photoelectric' | 'Characteristics' | 'Quantum' | 'Photon' | 'Matter Waves';
  latex: string;
  description: string;
  conditions: string;
}

export interface PracticeQuestion {
  id: string;
  moduleNumber: string;
  moduleTitle: string;
  difficulty: 'Foundation' | 'Moderate' | 'Advanced';
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
  formulaUsed: string;
}

export const CHAPTER_META = {
  id: 'phy_dual_nature',
  chapterNumber: 25,
  ncertChapter: 11,
  title: 'Dual Nature of Radiation and Matter',
  subtitle: 'NCERT Class 12 • Chapter 11 / Chapter 25',
  subject: 'Physics',
  totalModules: 7,
  estimatedTime: '3.5 Hours',
  pyqFrequency: 'High (0.65)',
  weightage: 'High Yield',
};

export const CONCEPTS: ConceptItem[] = [
  {
    id: 'concept-25-1',
    number: '01',
    title: 'Electron Emission',
    subtitle: 'Work Function, Surface Barriers & Emission Mechanisms',
    duration: '25 min',
    summary: 'Conduction electron binding potential, work function phi, surface dipole layers, and comparison of thermionic, photoelectric, field, and secondary emission mechanisms.',
    keyFormula: 'W = \\phi = h f_0 = \\frac{hc}{\\lambda_0}',
    tags: ['Work Function', 'Thermionic', 'Field Emission', 'Secondary Emission']
  },
  {
    id: 'concept-25-2',
    number: '02',
    title: 'Photoelectric Effect',
    subtitle: 'Apparatus, Photocurrent & Threshold Condition',
    duration: '25 min',
    summary: 'Evacuated quartz-tube experimental arrangement, photosensitive cathode, collector anode, photocurrent generation, threshold frequency f0, and stopping potential Vs.',
    keyFormula: 'K_{\\max} = e V_s = \\frac{1}{2} m_e v_{\\max}^2',
    tags: ['Photoelectric Apparatus', 'Threshold Frequency', 'Stopping Potential']
  },
  {
    id: 'concept-25-3',
    number: '03',
    title: 'Experimental Study of Photoelectric Effect',
    subtitle: 'Photocurrent, Intensity, Potential & Frequency Characteristics',
    duration: '30 min',
    summary: 'Systematic parametric study: linear scaling of saturation current with intensity, collector potential curves, universal linear Vs-f response, and the 4 laws of photoemission.',
    keyFormula: 'V_s = \\frac{h}{e}f - \\frac{\\phi}{e}, \\quad \\text{Slope} = \\frac{h}{e}',
    tags: ['I-V Curves', 'Saturation Current', 'Vs-f Slope', 'Laws of Photoemission']
  },
  {
    id: 'concept-25-4',
    number: '04',
    title: 'Failure of Classical Wave Theory',
    subtitle: 'Threshold Frequency, Instantaneous Emission & Classical Dilemma',
    duration: '25 min',
    summary: 'Direct contradictions between classical Maxwellian wave theory and experimental observations: the threshold frequency contradiction, kinetic energy vs intensity, and the impossible time lag.',
    keyFormula: '\\tau_{\\text{classical}} = \\frac{\\phi}{\\pi r_{\\text{atom}}^2 I} \\gg 10^3\\text{ s} \\quad \\text{vs.} \\quad \\tau_{\\text{exp}} < 10^{-9}\\text{ s}',
    tags: ['Classical Failure', 'Time Delay Dilemma', 'Wavefront Spreading', 'Quantum Resolution']
  },
  {
    id: 'concept-25-5',
    number: '05',
    title: 'Einstein’s Photoelectric Equation',
    subtitle: 'Energy Quanta, Work Function & Maximum Kinetic Energy',
    duration: '30 min',
    summary: 'Planck-Einstein localized light quantum hypothesis E = hf, rigorous conservation derivation hf = phi + Kmax, threshold wavelength lambda_0 = hc/phi, and eV-nm shortcut conversions.',
    keyFormula: 'K_{\\max} = hf - \\phi = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)',
    tags: ['Einstein Equation', 'Light Quanta', 'Threshold Wavelength', 'Energy Conservation']
  },
  {
    id: 'concept-25-6',
    number: '06',
    title: 'Particle Nature of Light — The Photon',
    subtitle: 'Photon Energy, Momentum, Radiation Pressure & Duality',
    duration: '25 min',
    summary: 'Photons as discrete electromagnetic field quanta: zero rest mass, energy E = hf, momentum p = h/lambda, photon flux, momentum transfer, radiation pressure, and wave-particle duality.',
    keyFormula: 'p = \\frac{E}{c} = \\frac{h}{\\lambda}, \\quad P_{\\text{rad}} = \\frac{I}{c} \\text{ (abs)}, \\quad P_{\\text{rad}} = \\frac{2I}{c} \\text{ (refl)}',
    tags: ['Photon Momentum', 'Radiation Pressure', 'Photon Flux', 'Wave-Particle Duality']
  },
  {
    id: 'concept-25-7',
    number: '07',
    title: 'Wave Nature of Matter — de Broglie Hypothesis',
    subtitle: 'de Broglie Wavelength, Electron Diffraction & Davisson-Germer',
    duration: '30 min',
    summary: 'de Broglie symmetry postulate lambda = h/p, kinetic energy derivations, accelerated electron formula lambda ~ 1.227/sqrt(V) nm, Davisson-Germer nickel crystal diffraction, and probability interpretation.',
    keyFormula: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2m_e eV}} \\approx \\frac{1.227}{\\sqrt{V}}\\text{ nm}',
    tags: ['de Broglie Wavelength', 'Matter Waves', 'Davisson-Germer', 'Electron Diffraction']
  }
];

export const FORMULAS: FormulaItem[] = [
  // Emission
  {
    id: 'f-25-01',
    name: 'Work Function & Threshold Relations',
    category: 'Emission',
    latex: '\\phi = h f_0 = \\frac{hc}{\\lambda_0}',
    description: 'Minimum energy required to liberate a conduction electron from the metal surface into vacuum.',
    conditions: 'Valid under zero external electric field and absolute zero surface potential.'
  },
  {
    id: 'f-25-02',
    name: 'Electronvolt to Joule Conversion',
    category: 'Emission',
    latex: '1\\text{ eV} = 1.602176634 \\times 10^{-19}\\text{ J}',
    description: 'Kinetic energy gained by an electron accelerating across an electric potential difference of 1 Volt.',
    conditions: 'Exact fundamental SI constant definition.'
  },
  // Photoelectric
  {
    id: 'f-25-03',
    name: 'Maximum Kinetic Energy from Stopping Potential',
    category: 'Photoelectric',
    latex: 'K_{\\max} = e V_s = \\frac{1}{2} m_e v_{\\max}^2',
    description: 'Equates maximum electron kinetic energy to the electrostatic work performed by retarding stopping voltage Vs.',
    conditions: 'Valid in non-relativistic regime (K_max << m_e c^2).'
  },
  {
    id: 'f-25-04',
    name: 'Maximum Photoelectron Speed',
    category: 'Photoelectric',
    latex: 'v_{\\max} = \\sqrt{\\frac{2 e V_s}{m_e}} = \\sqrt{\\frac{2(hf - \\phi)}{m_e}}',
    description: 'Maximum velocity of electrons liberated from the outermost Fermi level.',
    conditions: 'Single-photon absorption with zero internal inelastic collisions.'
  },
  // Characteristics
  {
    id: 'f-25-05',
    name: 'Saturation Photocurrent Proportionality',
    category: 'Characteristics',
    latex: 'I_{\\text{sat}} = \\eta e \\dot{N}_{\\text{photon}} = \\eta e \\left(\\frac{P}{hf}\\right) \\propto \\text{Intensity}',
    description: 'Saturation current is directly proportional to incident light intensity at fixed frequency above threshold.',
    conditions: 'Monochromatic radiation, constant cathode area, f > f_0.'
  },
  {
    id: 'f-25-06',
    name: 'Stopping Potential vs Frequency Linear Relation',
    category: 'Characteristics',
    latex: 'V_s = \\left(\\frac{h}{e}\\right)f - \\frac{\\phi}{e}',
    description: 'Linear relationship between retarding stopping potential and incident radiation frequency.',
    conditions: 'Slope h/e is a universal constant for all photosensitive materials; f-intercept is f0.'
  },
  // Quantum
  {
    id: 'f-25-07',
    name: 'Planck-Einstein Photon Energy',
    category: 'Quantum',
    latex: 'E = hf = \\frac{hc}{\\lambda}',
    description: 'Energy quantum carried by an individual photon of electromagnetic frequency f and wavelength lambda.',
    conditions: 'Vacuum propagation; h = 6.626e-34 J s, c = 2.998e8 m/s.'
  },
  {
    id: 'f-25-08',
    name: 'Einstein’s Photoelectric Equation',
    category: 'Quantum',
    latex: 'hf = \\phi + K_{\\max} \\implies K_{\\max} = hf - \\phi',
    description: 'Conservation of energy for single-photon single-electron collision at metal surface.',
    conditions: 'Applicable when incident frequency satisfies f >= f_0.'
  },
  {
    id: 'f-25-09',
    name: 'Threshold Wavelength Formula',
    category: 'Quantum',
    latex: '\\lambda_0 = \\frac{hc}{\\phi} \\implies \\lambda \\le \\lambda_0',
    description: 'Maximum cut-off wavelength capable of ejecting photoelectrons from a metal of work function phi.',
    conditions: 'Emission occurs strictly for lambda <= lambda_0.'
  },
  {
    id: 'f-25-10',
    name: 'Photon Energy Practical Shortcut',
    category: 'Quantum',
    latex: 'E(\\text{eV}) \\approx \\frac{1240}{\\lambda(\\text{nm})} \\quad \\text{or} \\quad \\frac{12400}{\\lambda(\\text{\\AA})}',
    description: 'Rapid calculation shortcut for photon energy from wavelength in nanometres.',
    conditions: 'Product hc = 1239.84 eV nm rounded to 1240 eV nm for competitive exam calculation.'
  },
  // Photon
  {
    id: 'f-25-11',
    name: 'Photon Momentum in Vacuum',
    category: 'Photon',
    latex: 'p = \\frac{E}{c} = \\frac{hf}{c} = \\frac{h}{\\lambda}',
    description: 'Linear momentum transported by an individual photon having zero invariant rest mass.',
    conditions: 'Valid in vacuum; verified experimentally via Compton scattering.'
  },
  {
    id: 'f-25-12',
    name: 'Photon Arrival Rate (Number Flux)',
    category: 'Photon',
    latex: '\\dot{N} = \\frac{P}{hf} = \\frac{P\\lambda}{hc}',
    description: 'Number of photons incident per second from a monochromatic beam of optical power P.',
    conditions: 'Uniform monochromatic beam at normal incidence.'
  },
  {
    id: 'f-25-13',
    name: 'Radiation Force & Pressure (Complete Absorption)',
    category: 'Photon',
    latex: 'F_{\\text{abs}} = \\frac{P}{c}, \\quad P_{\\text{rad, abs}} = \\frac{I}{c}',
    description: 'Mechanical force and pressure exerted by a beam completely absorbed by a blackbody target.',
    conditions: 'Normal incidence on 100% absorbing surface.'
  },
  {
    id: 'f-25-14',
    name: 'Radiation Force & Pressure (Complete Reflection)',
    category: 'Photon',
    latex: 'F_{\\text{refl}} = \\frac{2P}{c}, \\quad P_{\\text{rad, refl}} = \\frac{2I}{c}',
    description: 'Mechanical force and pressure doubled due to 2p momentum reversal upon ideal reflection.',
    conditions: 'Normal incidence on 100% specular reflecting surface.'
  },
  // Matter Waves
  {
    id: 'f-25-15',
    name: 'de Broglie Matter-Wave Relation',
    category: 'Matter Waves',
    latex: '\\lambda = \\frac{h}{p} = \\frac{h}{mv}',
    description: 'Wavelength associated with any particle of non-relativistic mass m moving at velocity v.',
    conditions: 'Non-relativistic velocity (v << c).'
  },
  {
    id: 'f-25-16',
    name: 'Matter Wavelength from Kinetic Energy',
    category: 'Matter Waves',
    latex: '\\lambda = \\frac{h}{\\sqrt{2mK}}',
    description: 'Expresses de Broglie wavelength directly in terms of particle kinetic energy K.',
    conditions: 'Non-relativistic particle with rest mass m > 0.'
  },
  {
    id: 'f-25-17',
    name: 'Electron Accelerated through Potential Difference V',
    category: 'Matter Waves',
    latex: '\\lambda_e = \\frac{h}{\\sqrt{2m_e eV}} \\approx \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}',
    description: 'Rapid computation formula for an electron accelerated from rest across potential difference V (volts).',
    conditions: 'Non-relativistic approximation valid for V < 10 kV.'
  },
  {
    id: 'f-25-18',
    name: 'Thermal Gas Molecule / Neutron Wavelength',
    category: 'Matter Waves',
    latex: '\\lambda_{\\text{thermal}} = \\frac{h}{\\sqrt{3m k_B T}}',
    description: 'Average de Broglie wavelength of gas molecules or thermal neutrons at absolute temperature T.',
    conditions: 'Equipartition kinetic energy <K> = (3/2) k_B T; k_B = 1.381e-23 J/K.'
  },
  {
    id: 'f-25-19',
    name: 'Bragg Diffraction Condition for Matter Waves',
    category: 'Matter Waves',
    latex: '2d \\sin\\phi = n\\lambda',
    description: 'Constructive interference condition for electron matter waves reflected from crystal lattice planes.',
    conditions: 'd is interplanar lattice spacing; phi is glancing angle relative to atomic plane.'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq-25-1',
    moduleNumber: '01',
    moduleTitle: 'Electron Emission',
    difficulty: 'Foundation',
    question: 'The work function of Cesium is 2.14 eV. What is the minimum energy in Joules required to liberate an electron from a cesium cathode into vacuum?',
    options: [
      { id: 'A', text: '3.43 × 10⁻¹⁹ J', isCorrect: true },
      { id: 'B', text: '1.34 × 10⁻¹⁹ J', isCorrect: false },
      { id: 'C', text: '5.18 × 10⁻¹⁹ J', isCorrect: false },
      { id: 'D', text: '2.14 × 10⁻¹⁹ J', isCorrect: false }
    ],
    explanation: 'Converting eV to Joules: W = phi = 2.14 eV * 1.60218e-19 J/eV = 3.42866e-19 J ~= 3.43e-19 J.',
    formulaUsed: '\\phi(\\text{J}) = \\phi(\\text{eV}) \\times 1.602 \\times 10^{-19}'
  },
  {
    id: 'pq-25-2',
    moduleNumber: '02',
    moduleTitle: 'Photoelectric Effect',
    difficulty: 'Moderate',
    question: 'In a photoelectric experiment, the stopping potential is measured to be 1.50 V. What is the maximum kinetic energy and maximum speed of the emitted photoelectrons? (mass of electron = 9.11 × 10⁻³¹ kg)',
    options: [
      { id: 'A', text: 'K_max = 1.50 eV, v_max = 7.26 × 10⁵ m/s', isCorrect: true },
      { id: 'B', text: 'K_max = 3.00 eV, v_max = 1.03 × 10⁶ m/s', isCorrect: false },
      { id: 'C', text: 'K_max = 1.50 eV, v_max = 5.12 × 10⁵ m/s', isCorrect: false },
      { id: 'D', text: 'K_max = 0.75 eV, v_max = 3.63 × 10⁵ m/s', isCorrect: false }
    ],
    explanation: 'K_max = e * V_s = 1.50 eV = 1.50 * 1.602e-19 = 2.403e-19 J. v_max = sqrt(2 * K_max / m_e) = sqrt(2 * 2.403e-19 / 9.11e-31) = 7.26e5 m/s.',
    formulaUsed: 'K_{\\max} = e V_s = \\frac{1}{2} m_e v_{\\max}^2'
  },
  {
    id: 'pq-25-3',
    moduleNumber: '03',
    moduleTitle: 'Experimental Characteristics',
    difficulty: 'Moderate',
    question: 'A graph of stopping potential Vs versus incident light frequency f is plotted for two metals A (phi_A = 2.0 eV) and B (phi_B = 4.0 eV). Which statement correctly describes the two linear graphs?',
    options: [
      { id: 'A', text: 'Both lines are parallel with equal slope h/e, but line A has a lower threshold frequency intercept', isCorrect: true },
      { id: 'B', text: 'Line B has a steeper slope because metal B has a higher work function', isCorrect: false },
      { id: 'C', text: 'Line A has a steeper slope because more electrons are emitted', isCorrect: false },
      { id: 'D', text: 'Both lines have identical frequency intercepts but different stopping voltages', isCorrect: false }
    ],
    explanation: 'From V_s = (h/e)f - phi/e, the slope is strictly h/e, which is a universal constant independent of the metal cathode. The f-intercept is f0 = phi/h. Since phi_A < phi_B, f0A < f0B, so line A intercepts at a lower threshold frequency while running strictly parallel to line B.',
    formulaUsed: 'V_s = \\left(\\frac{h}{e}\\right)f - \\frac{\\phi}{e}'
  },
  {
    id: 'pq-25-4',
    moduleNumber: '04',
    moduleTitle: 'Failure of Classical Wave Theory',
    difficulty: 'Foundation',
    question: 'According to classical Maxwellian wave theory, why should intense red light eject electrons from any metal eventually, contrary to experimental observation?',
    options: [
      { id: 'A', text: 'Classical wave energy spreads uniformly, allowing continuous accumulation over time until work function energy is absorbed', isCorrect: true },
      { id: 'B', text: 'Classical theory assumes red light has higher frequency than ultraviolet light', isCorrect: false },
      { id: 'C', text: 'Classical theory predicts that red light photons carry more momentum', isCorrect: false },
      { id: 'D', text: 'Classical theory assumes electrons cannot absorb electric field oscillations', isCorrect: false }
    ],
    explanation: 'In classical wave theory, light energy is continuous and proportional to E^2. An atom absorbing continuous power across its cross-sectional area would eventually accumulate enough energy phi to eject an electron, regardless of frequency. The existence of a strict threshold frequency f0 below which no emission occurs proves energy arrives in discrete packets E = hf.',
    formulaUsed: 'E_{\\text{classical}} = \\int I \\cdot A_{\\text{atom}}\\,dt'
  },
  {
    id: 'pq-25-5',
    moduleNumber: '05',
    moduleTitle: 'Einstein’s Photoelectric Equation',
    difficulty: 'Advanced',
    question: 'Light of wavelength 310 nm illuminates a metal surface with work function 2.50 eV. When the incident wavelength is changed to 200 nm, by how much does the stopping potential increase?',
    options: [
      { id: 'A', text: 'Increases by 2.20 V', isCorrect: true },
      { id: 'B', text: 'Increases by 1.50 V', isCorrect: false },
      { id: 'C', text: 'Increases by 3.70 V', isCorrect: false },
      { id: 'D', text: 'Increases by 0.70 V', isCorrect: false }
    ],
    explanation: 'E1 = 1240 / 310 = 4.00 eV => eV_s1 = 4.00 - 2.50 = 1.50 eV => V_s1 = 1.50 V. E2 = 1240 / 200 = 6.20 eV => eV_s2 = 6.20 - 2.50 = 3.70 eV => V_s2 = 3.70 V. Delta V_s = 3.70 V - 1.50 V = 2.20 V.',
    formulaUsed: 'e\\Delta V_s = \\Delta E = hc\\left(\\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_1}\\right)'
  },
  {
    id: 'pq-25-6',
    moduleNumber: '06',
    moduleTitle: 'Particle Nature of Light — The Photon',
    difficulty: 'Moderate',
    question: 'A 60 W monochromatic laser emits light of wavelength 663 nm. What is the rate of photon emission (photons per second) from this laser? (h = 6.63 × 10⁻³⁴ J s)',
    options: [
      { id: 'A', text: '2.0 × 10²⁰ photons/s', isCorrect: true },
      { id: 'B', text: '1.5 × 10¹⁹ photons/s', isCorrect: false },
      { id: 'C', text: '4.0 × 10²¹ photons/s', isCorrect: false },
      { id: 'D', text: '6.0 × 10¹⁸ photons/s', isCorrect: false }
    ],
    explanation: 'Energy of one photon: E = hc/lambda = (6.63e-34 * 3e8) / (663e-9) = 3.00e-19 J. Rate of emission: dN/dt = P / E = 60 / 3.00e-19 = 2.0e20 photons/second.',
    formulaUsed: '\\dot{N} = \\frac{P}{hf} = \\frac{P\\lambda}{hc}'
  },
  {
    id: 'pq-25-7',
    moduleNumber: '07',
    moduleTitle: 'Wave Nature of Matter',
    difficulty: 'Advanced',
    question: 'An electron and a proton have identical de Broglie wavelengths. What is the ratio of their kinetic energies (K_electron / K_proton)? (mass of proton = 1836 × mass of electron)',
    options: [
      { id: 'A', text: '1836', isCorrect: true },
      { id: 'B', text: '1 / 1836', isCorrect: false },
      { id: 'C', text: 'sqrt(1836) ≈ 42.8', isCorrect: false },
      { id: 'D', text: '1.0 (equal)', isCorrect: false }
    ],
    explanation: 'de Broglie wavelength lambda = h/p. Equal lambda implies equal linear momentum p_e = p_p. Kinetic energy K = p^2 / (2m). Therefore K_e / K_p = (p^2 / 2m_e) / (p^2 / 2m_p) = m_p / m_e = 1836.',
    formulaUsed: 'K = \\frac{p^2}{2m} \\implies \\frac{K_e}{K_p} = \\frac{m_p}{m_e}'
  }
];
