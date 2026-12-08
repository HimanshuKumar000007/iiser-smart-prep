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
  id: 'phy_semiconductor',
  chapterNumber: 28,
  ncertChapter: 14,
  title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
  subject: 'Physics',
  class: 'Class 12 • Chapter 14 / Physics Chapter 28',
  description:
    'Classification of metals, insulators and semiconductors, energy bands and band gaps, intrinsic conduction and electron-hole pairs, donor and acceptor doping in extrinsic n-type and p-type semiconductors, p-n junction physics, depletion layer and built-in barrier, forward and reverse bias diode characteristics, and half-wave and full-wave rectification circuits with capacitor filtering.',
  totalEstimatedMinutes: 130,
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'classification-materials',
    title: 'Classification of Conductors, Insulators and Semiconductors',
    description:
      'Energy band theory in crystalline solids, valence band, conduction band, forbidden energy gap E_g, room-temperature band gaps (Silicon 1.12 eV, Germanium 0.66 eV), electrical resistivity and conductivity, and metallic vs semiconductor temperature coefficients.',
    estimatedMinutes: 20,
  },
  {
    id: 'intrinsic-semiconductors',
    title: 'Intrinsic Semiconductors',
    description:
      'Pure silicon and germanium crystals, tetrahedral diamond lattice, thermal generation of electron-hole pairs, effective hole mobility, intrinsic carrier balance n = p = n_i, the mass-action law np = n_i², drift current density J, and electrical conductivity σ = q n_i(μ_n + μ_p).',
    estimatedMinutes: 20,
  },
  {
    id: 'extrinsic-semiconductors',
    title: 'Extrinsic Semiconductors',
    description:
      'Controlled impurity doping, pentavalent donor impurities (P, As, Sb) forming n-type semiconductors, trivalent acceptor impurities (B, Al, Ga) forming p-type semiconductors, majority and minority carriers, donor/acceptor energy levels, and rigorous electrical neutrality of bulk doped crystals.',
    estimatedMinutes: 25,
  },
  {
    id: 'pn-junction',
    title: 'The p–n Junction',
    description:
      'Formation of p-n junction in a single crystal, carrier diffusion across concentration gradients, uncompensated space charge depletion layer, built-in electric field E_bi from n to p, dynamic balance of diffusion and drift currents, barrier potential V_0 (0.7 V for Si, 0.3 V for Ge), and band bending.',
    estimatedMinutes: 20,
  },
  {
    id: 'semiconductor-diode',
    title: 'Semiconductor Diode',
    description:
      'Anode and cathode terminals, forward bias mechanism (barrier lowering, depletion narrowing, exponential injection), reverse bias mechanism (barrier elevation, depletion widening, reverse saturation current I_s), V-I characteristic curves, knee voltage, dynamic resistance r_d, and DC series circuits.',
    estimatedMinutes: 25,
  },
  {
    id: 'junction-diode-rectifier',
    title: 'Junction Diode as a Rectifier',
    description:
      'Conversion of AC into unidirectional pulsating DC, half-wave rectifier circuit and waveforms (V_DC = V_m/π, f_ripple = f), full-wave centre-tapped and bridge rectifiers (V_DC = 2V_m/π, f_ripple = 2f), capacitor filtering dynamics, and practical regulated DC power supply architecture.',
    estimatedMinutes: 20,
  },
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'band-gap-energy',
    name: 'Forbidden Energy Band Gap',
    latex: 'E_g = E_C - E_V',
    description: 'Energy difference between the lowest unoccupied conduction band edge E_C and the highest occupied valence band edge E_V.',
    category: 'Band Theory & Materials',
    notes: 'Silicon: E_g ≈ 1.12 eV at 300 K; Germanium: E_g ≈ 0.66 eV at 300 K; Insulators: E_g > 3 eV; Metals: E_g = 0 eV (overlapping or partially filled bands).',
  },
  {
    id: 'ev-to-joules',
    name: 'Electronvolt to Joule Conversion',
    latex: '1\\text{ eV} = 1.602176634 \\times 10^{-19}\\text{ J}',
    description: 'Kinetic energy gained or lost by an elementary charge accelerated across a potential difference of exactly one volt.',
    category: 'Band Theory & Materials',
    notes: 'Crucial bridge between semiconductor band gaps (eV) and SI electromagnetic wave calculations (J).',
  },
  {
    id: 'cutoff-wavelength',
    name: 'Optical Absorption Threshold Wavelength',
    latex: '\\lambda_{\\max} = \\frac{hc}{E_g} = \\frac{1239.84\\text{ eV}\\cdot\\text{nm}}{E_g(\\text{in eV})} \\approx \\frac{1240\\text{ eV}\\cdot\\text{nm}}{E_g(\\text{in eV})}',
    description: 'Maximum photon wavelength capable of exciting an electron across the semiconductor band gap from valence to conduction band.',
    category: 'Band Theory & Materials',
    notes: 'Photons with λ > λ_max cannot promote electrons and pass through the crystal without band-to-band absorption.',
  },
  {
    id: 'intrinsic-carrier-balance',
    name: 'Intrinsic Carrier Density Equality',
    latex: 'n = p = n_i',
    description: 'In an undoped pure semiconductor, thermal generation produces electrons in the conduction band (n) and holes in the valence band (p) in strictly equal numbers.',
    category: 'Intrinsic Semiconductors',
    notes: 'At room temperature (300 K): n_i(Si) ≈ 1.5 × 10¹⁶ m⁻³ = 1.5 × 10¹⁰ cm⁻³; n_i(Ge) ≈ 2.4 × 10¹⁹ m⁻³ = 2.4 × 10¹³ cm⁻³.',
  },
  {
    id: 'mass-action-law',
    name: 'Mass-Action Law (Thermal Equilibrium)',
    latex: 'n \\cdot p = n_i^2',
    description: 'Under thermal equilibrium, the product of electron and hole concentrations is a constant dependent only on temperature and material, independent of doping.',
    category: 'Carrier Statistics & Doping',
    notes: 'Valid for nondegenerate semiconductors. Adding donor impurities to raise n forces p to decrease via increased recombination rate.',
  },
  {
    id: 'drift-current-density',
    name: 'Semiconductor Total Current Density',
    latex: 'J = J_n + J_p = q(n \\mu_n + p \\mu_p) E',
    description: 'Total conduction current density driven by an applied electric field E, summing electron drift and hole drift contributions.',
    category: 'Conduction & Transport',
    notes: 'Although electrons drift opposite to E and holes drift along E, both carrier types generate conventional current in the exact same direction!',
  },
  {
    id: 'electrical-conductivity-general',
    name: 'General Semiconductor Electrical Conductivity',
    latex: '\\sigma = q(n \\mu_n + p \\mu_p)',
    description: 'Electrical conductivity of a semiconductor with electron concentration n, hole concentration p, electron mobility μ_n, and hole mobility μ_p.',
    category: 'Conduction & Transport',
    notes: 'Resistivity ρ = 1 / σ. SI unit of conductivity is Siemens per metre (S/m) or (Ω·m)⁻¹.',
  },
  {
    id: 'intrinsic-conductivity',
    name: 'Intrinsic Semiconductor Conductivity',
    latex: '\\sigma_i = q n_i (\\mu_n + \\mu_p)',
    description: 'Conductivity of a pure semiconductor crystal, determined by the intrinsic carrier concentration n_i and combined mobilities.',
    category: 'Intrinsic Semiconductors',
    notes: 'In silicon at 300 K: μ_n ≈ 1350 cm²/(V·s) and μ_p ≈ 480 cm²/(V·s); electrons are significantly more mobile than holes.',
  },
  {
    id: 'intrinsic-temp-dependence',
    name: 'Intrinsic Carrier Density Temperature Scaling',
    latex: 'n_i(T) = A \\, T^{3/2} \\exp\\left(-\\frac{E_g}{2 k_B T}\\right)',
    description: 'Analytical temperature dependence of intrinsic carrier concentration in a nondegenerate semiconductor.',
    category: 'Intrinsic Semiconductors',
    notes: 'The exponential term dominates, causing n_i (and therefore σ_i) to increase very rapidly with rising temperature (negative temperature coefficient of resistance).',
  },
  {
    id: 'n-type-majority-carrier',
    name: 'n-Type Majority Carrier Approximation',
    latex: 'n \\approx N_D \\quad (\\text{assuming complete ionization and } N_D \\gg n_i)',
    description: 'In an n-type semiconductor doped with donor concentration N_D at room temperature, electron density equals donor density.',
    category: 'Extrinsic Semiconductors',
    notes: 'Nearly 100% of donor atoms (e.g. Phosphorus in Silicon with ionization energy ~0.045 eV) are thermally ionized at room temperature.',
  },
  {
    id: 'n-type-minority-carrier',
    name: 'n-Type Minority Hole Concentration',
    latex: 'p = \\frac{n_i^2}{n} \\approx \\frac{n_i^2}{N_D}',
    description: 'Minority hole concentration in an n-type semiconductor determined directly via the mass-action law.',
    category: 'Extrinsic Semiconductors',
    notes: 'Because N_D ≫ n_i, the minority hole concentration p is suppressed by many orders of magnitude below n_i.',
  },
  {
    id: 'p-type-majority-carrier',
    name: 'p-Type Majority Carrier Approximation',
    latex: 'p \\approx N_A \\quad (\\text{assuming complete ionization and } N_A \\gg n_i)',
    description: 'In a p-type semiconductor doped with acceptor concentration N_A at room temperature, hole density equals acceptor density.',
    category: 'Extrinsic Semiconductors',
    notes: 'Acceptor atoms (e.g. Boron in Silicon with ionization energy ~0.045 eV) capture valence electrons, creating mobile holes.',
  },
  {
    id: 'p-type-minority-carrier',
    name: 'p-Type Minority Electron Concentration',
    latex: 'n = \\frac{n_i^2}{p} \\approx \\frac{n_i^2}{N_A}',
    description: 'Minority electron concentration in a p-type semiconductor determined directly via the mass-action law.',
    category: 'Extrinsic Semiconductors',
    notes: 'Minority electrons are thermally generated across the band gap and are crucial in determining diode reverse saturation currents.',
  },
  {
    id: 'n-type-conductivity',
    name: 'n-Type Semiconductor Conductivity',
    latex: '\\sigma_n \\approx q N_D \\mu_n',
    description: 'Electrical conductivity of an n-type semiconductor, where conduction is overwhelmingly dominated by majority electrons.',
    category: 'Extrinsic Semiconductors',
    notes: 'Hole contribution q p μ_p is negligible since p ≪ n.',
  },
  {
    id: 'p-type-conductivity',
    name: 'p-Type Semiconductor Conductivity',
    latex: '\\sigma_p \\approx q N_A \\mu_p',
    description: 'Electrical conductivity of a p-type semiconductor, where conduction is overwhelmingly dominated by majority holes.',
    category: 'Extrinsic Semiconductors',
    notes: 'Electron contribution q n μ_n is negligible since n ≪ p.',
  },
  {
    id: 'built-in-potential',
    name: 'Built-in Junction Potential Barrier',
    latex: 'V_0 = \\frac{k_B T}{q} \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right) = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)',
    description: 'Electrostatic potential difference across the unbiased p-n junction space-charge depletion region at thermal equilibrium.',
    category: 'p–n Junction Physics',
    notes: 'Typical room-temperature textbook values: V_0 ≈ 0.7 V for Silicon and V_0 ≈ 0.3 V for Germanium.',
  },
  {
    id: 'shockley-diode-equation',
    name: 'Shockley Ideal Diode Equation',
    latex: 'I = I_s \\left[\\exp\\left(\\frac{q V_D}{\\eta k_B T}\\right) - 1\\right] = I_s \\left[\\exp\\left(\\frac{V_D}{\\eta V_T}\\right) - 1\\right]',
    description: 'Current-voltage characteristic of a p-n junction diode under forward (V_D > 0) and reverse (V_D < 0) bias.',
    category: 'Semiconductor Diode',
    notes: 'I_s is reverse saturation current; η is ideality factor (1 to 2); V_T = k_B T / q is thermal voltage (≈ 26 mV at 300 K).',
  },
  {
    id: 'thermal-voltage',
    name: 'Thermal Voltage (V_T)',
    latex: 'V_T = \\frac{k_B T}{q} = \\frac{(1.3806 \\times 10^{-23}\\text{ J/K})(300\\text{ K})}{1.6022 \\times 10^{-19}\\text{ C}} \\approx 0.02586\\text{ V} \\approx 26\\text{ mV}',
    description: 'Characteristic voltage scaling factor in semiconductor junction exponential transport equations at T = 300 K.',
    category: 'Semiconductor Diode',
    notes: 'At room temperature, every 60 mV increase in forward voltage multiplies diode current by a factor of 10 (one decade)!',
  },
  {
    id: 'dynamic-resistance',
    name: 'Diode Dynamic (AC) Resistance',
    latex: 'r_d = \\frac{\\Delta V_D}{\\Delta I_D} \\approx \\frac{\\eta V_T}{I_D}',
    description: 'Small-signal dynamic resistance of a forward-biased diode operating at DC bias current I_D.',
    category: 'Semiconductor Diode',
    notes: 'Inversely proportional to operating current: as diode forward current increases, its dynamic resistance drops dramatically (e.g. ~2.6 Ω at 10 mA).',
  },
  {
    id: 'practical-diode-dc-current',
    name: 'Constant-Voltage-Drop DC Series Current',
    latex: 'I = \\frac{V_S - V_{\\text{knee}}}{R} \\quad (\\text{for } V_S > V_{\\text{knee}})',
    description: 'Current in a simple series circuit containing a DC supply V_S, a forward-conducting diode with knee drop V_knee, and a series resistor R.',
    category: 'Semiconductor Diode',
    notes: 'If V_S ≤ V_knee, the diode remains in cut-off and current I ≈ 0.',
  },
  {
    id: 'half-wave-rectifier-dc',
    name: 'Half-Wave Rectifier Average (DC) Voltage',
    latex: 'V_{\\text{DC}} = \\frac{V_m}{\\pi} \\approx 0.318 \\, V_m, \\quad f_{\\text{ripple}} = f_{\\text{in}}',
    description: 'Average DC output voltage across a load resistor for an ideal half-wave rectifier driven by a sinusoidal input of peak amplitude V_m.',
    category: 'Rectification Circuits',
    notes: 'RMS output voltage is V_RMS = V_m / 2 = 0.5 V_m. Ripple frequency equals the AC input supply frequency.',
  },
  {
    id: 'full-wave-rectifier-dc',
    name: 'Full-Wave Rectifier Average (DC) Voltage',
    latex: 'V_{\\text{DC}} = \\frac{2 V_m}{\\pi} \\approx 0.637 \\, V_m, \\quad f_{\\text{ripple}} = 2 f_{\\text{in}}',
    description: 'Average DC output voltage across a load resistor for an ideal full-wave centre-tapped or bridge rectifier.',
    category: 'Rectification Circuits',
    notes: 'RMS output voltage is V_RMS = V_m / √2 ≈ 0.707 V_m. Ripple frequency is exactly double the input AC frequency.',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1-band-gap-classification',
    question:
      'Carbon, Silicon, and Germanium all belong to Group 14 of the Periodic Table with 4 valence electrons each. Their respective forbidden energy band gaps are E_g(C) = 5.4 eV, E_g(Si) = 1.12 eV, and E_g(Ge) = 0.66 eV. How are these three crystalline materials classified at room temperature (300 K)?',
    options: [
      'Carbon is an insulator, Silicon and Germanium are semiconductors.',
      'All three materials are intrinsic semiconductors.',
      'Carbon and Silicon are semiconductors, Germanium is a conductor.',
      'Carbon is a semiconductor, Silicon and Germanium are insulators.',
    ],
    correctIndex: 0,
    explanation:
      'Diamond (crystalline Carbon) has a very wide band gap of E_g = 5.4 eV (>> 3 eV), making it an excellent electrical insulator because thermal energy at 300 K (k_B T ≈ 0.026 eV) cannot excite valence electrons across a 5.4 eV gap. Silicon (1.12 eV) and Germanium (0.66 eV) have moderate band gaps (~1 eV) where significant thermal excitation occurs, classifying them as semiconductors.',
    difficulty: 'Easy',
  },
  {
    id: 'q2-mass-action-minority',
    question:
      'A sample of pure Silicon has an intrinsic carrier concentration of n_i = 1.5 × 10¹⁶ m⁻³ at 300 K. It is doped with Phosphorus atoms at a concentration of N_D = 1.0 × 10²² m⁻³. Assuming complete ionization of donor atoms, what is the minority hole concentration in this n-type silicon sample?',
    options: [
      '2.25 × 10¹⁰ m⁻³',
      '1.50 × 10¹⁶ m⁻³',
      '1.00 × 10²² m⁻³',
      '2.25 × 10²² m⁻³',
    ],
    correctIndex: 0,
    explanation:
      'By the mass-action law at thermal equilibrium: n · p = n_i². For complete donor ionization in an n-type semiconductor, majority electron density n ≈ N_D = 1.0 × 10²² m⁻³. Therefore, minority hole density p = n_i² / n = (1.5 × 10¹⁶)² / (1.0 × 10²²) = (2.25 × 10³²) / 1.0 × 10²² = 2.25 × 10¹⁰ m⁻³.',
    difficulty: 'Medium',
  },
  {
    id: 'q3-electrical-neutrality-trap',
    question:
      'Which of the following statements regarding the net macroscopic electric charge of an extrinsic n-type semiconductor crystal at thermal equilibrium is physically CORRECT?',
    options: [
      'It is negatively charged because electrons are the majority charge carriers.',
      'It is positively charged because donor atoms have lost an electron.',
      'It is completely electrically neutral because the negative charge of all electrons is exactly balanced by the positive charge of ionized donor cores and holes.',
      'It carries a net negative charge on its surface and net positive charge in its interior.',
    ],
    correctIndex: 2,
    explanation:
      'A doped semiconductor crystal is grown from neutral silicon atoms and neutral donor atoms (e.g. Phosphorus). When donor atoms donate an electron to the conduction band, they become fixed positive donor ions (+q). Every conduction electron is accounted for either by a positive hole in the valence band or a fixed positive donor ion: q(p + N_D⁺) = q n. Thus, the bulk n-type crystal is strictly electrically neutral!',
    difficulty: 'Easy',
  },
  {
    id: 'q4-depletion-electric-field',
    question:
      'In an unbiased p–n junction at thermal equilibrium, what is the direction of the built-in electric field across the space-charge depletion region, and what is the net electric current flowing across the junction?',
    options: [
      'From p-region to n-region; net current is zero.',
      'From n-region to p-region; net current is zero.',
      'From n-region to p-region; net current flows from p to n.',
      'From p-region to n-region; net current flows from n to p.',
    ],
    correctIndex: 1,
    explanation:
      'During junction formation, electrons diffuse from n to p, leaving behind fixed uncompensated positive donor ions (N_D⁺) on the n-side of the depletion layer, while holes diffuse from p to n leaving behind fixed negative acceptor ions (N_A⁻) on the p-side. The resulting built-in electric field points from positive ions to negative ions, which is from n-region to p-region. At thermal equilibrium, forward diffusion current is exactly balanced by reverse drift current, so the net junction current is identically zero.',
    difficulty: 'Medium',
  },
  {
    id: 'q5-diode-biasing-behavior',
    question:
      'When a p–n junction diode is connected in forward bias (p-terminal to positive source, n-terminal to negative source), how do the potential barrier height and the width of the depletion layer change?',
    options: [
      'Barrier height decreases and depletion layer width decreases.',
      'Barrier height increases and depletion layer width increases.',
      'Barrier height decreases but depletion layer width increases.',
      'Barrier height increases but depletion layer width decreases.',
    ],
    correctIndex: 0,
    explanation:
      'In forward bias, the externally applied voltage V_F opposes the built-in potential barrier V_0. The effective barrier height is reduced to (V_0 - V_F). This reduction in opposing electric field pushes majority carriers (holes from p, electrons from n) toward the junction, causing the space-charge depletion layer width to narrow significantly and permitting heavy exponential injection of majority carriers.',
    difficulty: 'Easy',
  },
  {
    id: 'q6-diode-circuit-current',
    question:
      'A silicon diode with a forward knee voltage of V_knee = 0.7 V is connected in series with a resistor of R = 220 Ω and a DC power supply of V_S = 5.1 V. Assuming the constant-voltage-drop practical diode model, what is the current flowing in the circuit?',
    options: ['0 mA', '20 mA', '23.2 mA', '2.0 mA'],
    correctIndex: 1,
    explanation:
      'Since V_S = 5.1 V > V_knee = 0.7 V and the diode is forward biased, the diode conducts with a constant voltage drop of 0.7 V across its terminals. By Kirchhoff’s Voltage Law: V_S - V_knee - I · R = 0. Therefore, I = (V_S - V_knee) / R = (5.1 V - 0.7 V) / 220 Ω = 4.4 V / 220 Ω = 0.020 A = 20 mA.',
    difficulty: 'Medium',
  },
  {
    id: 'q7-rectifier-ripple-frequency',
    question:
      'An alternating voltage with an AC mains frequency of 50 Hz is fed into: (i) a half-wave rectifier, and (ii) a full-wave bridge rectifier. What are the respective fundamental ripple frequencies of the output rectified waveforms across the load resistor?',
    options: [
      '50 Hz for half-wave; 50 Hz for full-wave.',
      '50 Hz for half-wave; 100 Hz for full-wave.',
      '100 Hz for half-wave; 100 Hz for full-wave.',
      '25 Hz for half-wave; 50 Hz for full-wave.',
    ],
    correctIndex: 1,
    explanation:
      'A half-wave rectifier conducts only during one half-cycle per input AC period (T_out = T_in), so its output pulses at the exact same frequency as the input: f_ripple = f_in = 50 Hz. A full-wave rectifier inverts the negative half-cycle so that two output pulses occur during each single input AC period (T_out = T_in / 2), doubling the fundamental ripple frequency: f_ripple = 2 f_in = 2 × 50 Hz = 100 Hz.',
    difficulty: 'Easy',
  },
  {
    id: 'q8-full-wave-dc-voltage',
    question:
      'A sinusoidal AC voltage of RMS value 20 V is connected to an ideal full-wave bridge rectifier circuit. What is the approximate average (DC) output voltage across the load resistor, neglecting diode forward voltage drops?',
    options: ['12.7 V', '18.0 V', '25.5 V', '28.3 V'],
    correctIndex: 1,
    explanation:
      'The peak input voltage is V_m = √2 · V_RMS = √2 × 20 V ≈ 1.414 × 20 V ≈ 28.28 V. For an ideal full-wave rectifier, the average DC output voltage is given by V_DC = (2 V_m) / π = (2 × 28.28 V) / 3.14159 ≈ 56.57 V / 3.14159 ≈ 18.01 V (~18.0 V).',
    difficulty: 'Hard',
  },
];
