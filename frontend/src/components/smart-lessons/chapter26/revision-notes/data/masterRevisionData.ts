import {
  BohrScalingRow,
  SpectralSeriesRow,
  DecisionTreeNode,
  ConceptTrapItem,
} from '../types';

// ============================================================================
// SECTION C: BOHR MODEL MASTER PARAMETER SCALING MATRIX (14 PARAMETERS)
// ============================================================================
export const BOHR_SCALING_MATRIX: BohrScalingRow[] = [
  {
    parameter: 'Orbit Radius',
    symbol: 'r_n',
    formula: 'r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m Z e^2} = a_0 \\frac{n^2}{Z}',
    nDependence: 'r \\propto n^2',
    zDependence: 'r \\propto Z^{-1}',
    hGroundValue: '0.529 \\text{ \\AA} = 52.9 \\text{ pm}',
  },
  {
    parameter: 'Orbital Speed',
    symbol: 'v_n',
    formula: 'v_n = \\frac{Z e^2}{2\\varepsilon_0 h n} = c\\alpha \\frac{Z}{n}',
    nDependence: 'v \\propto n^{-1}',
    zDependence: 'v \\propto Z',
    hGroundValue: '2.18 \\times 10^6 \\text{ m/s} = c / 137',
  },
  {
    parameter: 'Orbital Time Period',
    symbol: 'T_n',
    formula: 'T_n = \\frac{2\\pi r_n}{v_n} = \\frac{4\\varepsilon_0^2 h^3 n^3}{m Z^2 e^4}',
    nDependence: 'T \\propto n^3',
    zDependence: 'T \\propto Z^{-2}',
    hGroundValue: '1.52 \\times 10^{-16} \\text{ s}',
  },
  {
    parameter: 'Orbital Frequency',
    symbol: 'f_n',
    formula: 'f_n = \\frac{1}{T_n} = \\frac{m Z^2 e^4}{4\\varepsilon_0^2 h^3 n^3}',
    nDependence: 'f \\propto n^{-3}',
    zDependence: 'f \\propto Z^2',
    hGroundValue: '6.58 \\times 10^{15} \\text{ Hz} = 6.58 \\text{ PHz}',
  },
  {
    parameter: 'Angular Velocity',
    symbol: '\\omega_n',
    formula: '\\omega_n = 2\\pi f_n = \\frac{m Z^2 e^4}{2\\varepsilon_0^2 h^3 n^3}',
    nDependence: '\\omega \\propto n^{-3}',
    zDependence: '\\omega \\propto Z^2',
    hGroundValue: '4.13 \\times 10^{16} \\text{ rad/s}',
  },
  {
    parameter: 'Orbital Electric Current',
    symbol: 'I_n',
    formula: 'I_n = e f_n = \\frac{m Z^2 e^5}{4\\varepsilon_0^2 h^3 n^3}',
    nDependence: 'I \\propto n^{-3}',
    zDependence: 'I \\propto Z^2',
    hGroundValue: '1.05 \\times 10^{-3} \\text{ A} = 1.05 \\text{ mA}',
  },
  {
    parameter: 'Magnetic Field at Nucleus',
    symbol: 'B_n',
    formula: 'B_n = \\frac{\\mu_0 I_n}{2r_n} = \\frac{\\mu_0 \\pi m^2 Z^3 e^7}{8\\varepsilon_0^3 h^5 n^5}',
    nDependence: 'B \\propto n^{-5}',
    zDependence: 'B \\propto Z^3',
    hGroundValue: '12.5 \\text{ Tesla}',
  },
  {
    parameter: 'Magnetic Dipole Moment',
    symbol: '\\mu_l',
    formula: '\\mu_l = I_n A_n = n \\left(\\frac{e\\hbar}{2m}\\right) = n \\mu_B',
    nDependence: '\\mu_l \\propto n',
    zDependence: '\\text{Independent of } Z',
    hGroundValue: '9.27 \\times 10^{-24} \\text{ A}\\cdot\\text{m}^2 = 1\\mu_B',
  },
  {
    parameter: 'Orbital Angular Momentum',
    symbol: 'L_n',
    formula: 'L_n = m v_n r_n = n\\hbar = \\frac{nh}{2\\pi}',
    nDependence: 'L \\propto n',
    zDependence: '\\text{Independent of } Z',
    hGroundValue: '1.055 \\times 10^{-34} \\text{ J}\\cdot\\text{s} = 1\\hbar',
  },
  {
    parameter: 'Kinetic Energy',
    symbol: 'K_n',
    formula: 'K_n = \\frac{1}{2}m v_n^2 = \\frac{m Z^2 e^4}{8\\varepsilon_0^2 h^2 n^2}',
    nDependence: 'K \\propto n^{-2}',
    zDependence: 'K \\propto Z^2',
    hGroundValue: '+13.60 \\text{ eV}',
  },
  {
    parameter: 'Electrostatic Potential Energy',
    symbol: 'U_n',
    formula: 'U_n = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{r_n} = -2K_n',
    nDependence: 'U \\propto n^{-2}',
    zDependence: 'U \\propto Z^2',
    hGroundValue: '-27.20 \\text{ eV}',
  },
  {
    parameter: 'Total Mechanical Energy',
    symbol: 'E_n',
    formula: 'E_n = K_n + U_n = -K_n = \\frac{U_n}{2} = -\\frac{13.6 Z^2}{n^2}',
    nDependence: 'E \\propto n^{-2}',
    zDependence: 'E \\propto Z^2',
    hGroundValue: '-13.60 \\text{ eV}',
  },
  {
    parameter: 'De Broglie Wavelength',
    symbol: '\\lambda_n',
    formula: '\\lambda_n = \\frac{h}{m v_n} = \\frac{2\\pi r_n}{n} = \\frac{2\\pi a_0}{Z} n',
    nDependence: '\\lambda \\propto n',
    zDependence: '\\lambda \\propto Z^{-1}',
    hGroundValue: '3.324 \\text{ \\AA} = 2\\pi a_0',
  },
  {
    parameter: 'Centripetal Acceleration',
    symbol: 'a_n',
    formula: 'a_n = \\frac{v_n^2}{r_n} = \\frac{\\pi m Z^3 e^6}{\\varepsilon_0^3 h^4 n^4}',
    nDependence: 'a \\propto n^{-4}',
    zDependence: 'a \\propto Z^3',
    hGroundValue: '8.99 \\times 10^{22} \\text{ m/s}^2',
  },
];

// ============================================================================
// SECTION D: SPECTRAL SERIES MASTER CLASSIFICATION & EXTREME WAVELENGTHS
// ============================================================================
export const SPECTRAL_SERIES_MASTER: SpectralSeriesRow[] = [
  {
    series: 'Lyman',
    discoverer: 'Theodore Lyman (1906)',
    lowerLevel: 1,
    upperLevels: '2, 3, 4, 5... ∞',
    spectralRegion: 'Ultraviolet (UV)',
    longestWavelength: '121.6 nm (4 / 3R) [Ly-α]',
    seriesLimit: '91.2 nm (1 / R) [Ly-∞]',
    energySpan: '10.20 eV to 13.60 eV',
  },
  {
    series: 'Balmer',
    discoverer: 'Johann Balmer (1885)',
    lowerLevel: 2,
    upperLevels: '3, 4, 5, 6... ∞',
    spectralRegion: 'Visible (380-700 nm) & Near UV',
    longestWavelength: '656.3 nm (36 / 5R) [H-α]',
    seriesLimit: '364.6 nm (4 / R) [H-∞]',
    energySpan: '1.89 eV to 3.40 eV',
  },
  {
    series: 'Paschen',
    discoverer: 'Friedrich Paschen (1908)',
    lowerLevel: 3,
    upperLevels: '4, 5, 6, 7... ∞',
    spectralRegion: 'Infrared (Near IR)',
    longestWavelength: '1875.1 nm (144 / 7R) [Pa-α]',
    seriesLimit: '820.4 nm (9 / R) [Pa-∞]',
    energySpan: '0.66 eV to 1.51 eV',
  },
  {
    series: 'Brackett',
    discoverer: 'Frederick Brackett (1922)',
    lowerLevel: 4,
    upperLevels: '5, 6, 7, 8... ∞',
    spectralRegion: 'Infrared (Mid IR)',
    longestWavelength: '4051.2 nm (400 / 9R) [Br-α]',
    seriesLimit: '1458.4 nm (16 / R) [Br-∞]',
    energySpan: '0.31 eV to 0.85 eV',
  },
  {
    series: 'Pfund',
    discoverer: 'August Pfund (1924)',
    lowerLevel: 5,
    upperLevels: '6, 7, 8, 9... ∞',
    spectralRegion: 'Far Infrared (Far IR)',
    longestWavelength: '7457.8 nm (900 / 11R) [Pf-α]',
    seriesLimit: '2278.9 nm (25 / R) [Pf-∞]',
    energySpan: '0.17 eV to 0.54 eV',
  },
  {
    series: 'Humphreys',
    discoverer: 'Curtis Humphreys (1953)',
    lowerLevel: 6,
    upperLevels: '7, 8, 9, 10... ∞',
    spectralRegion: 'Far Infrared (Far IR)',
    longestWavelength: '12368.5 nm (1764 / 13R)',
    seriesLimit: '3281.6 nm (36 / R)',
    energySpan: '0.10 eV to 0.38 eV',
  },
];

// ============================================================================
// SECTION E: ATOMIC PHYSICS PROBLEM-SOLVING DECISION ENGINE
// ============================================================================
export const ATOMS_DECISION_TREE: Record<string, DecisionTreeNode> = {
  root: {
    id: 'root',
    question: 'What is the primary physical quantity or scenario to resolve?',
    detail: 'Select the nature of the atomic physics problem under examination.',
    yesNext: 'q-spectral',
    noNext: 'q-orbit',
  },
  'q-spectral': {
    id: 'q-spectral',
    question: 'Does the problem involve photon emission, absorption, or spectral series?',
    detail: 'Resolving transitions between energy levels, emitted lines count, or series limits.',
    yesNext: 'q-series-limits',
    noNext: 'q-recoil-momentum',
  },
  'q-series-limits': {
    id: 'q-series-limits',
    question: 'Are you calculating maximum/minimum wavelength or ratio for a spectral series?',
    detail: 'Checking whether the question asks for the first line (λ_max) or series limit (λ_min).',
    recommendation: {
      technique: 'Use the Universal Series Ratio Formula: λ_max / λ_min = (n₁ + 1)² / (2n₁ + 1)',
      formulaLatex: '\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{(n_1+1)^2}{(n_1+1)^2 - n_1^2} = \\frac{(n_1+1)^2}{2n_1+1}',
      example: 'For Balmer (n₁ = 2): λ_max / λ_min = 3² / (2(2) + 1) = 9/5 = 1.80.',
    },
  },
  'q-recoil-momentum': {
    id: 'q-recoil-momentum',
    question: 'Does the question ask for atomic recoil velocity or recoil kinetic energy?',
    detail: 'Photon emission conservation of linear momentum: p_atom = p_photon.',
    recommendation: {
      technique: 'Conserve momentum: p = hν/c = ΔE/c. Atom recoil KE: K_r = p²/(2M) = (ΔE)² / (2Mc²)',
      formulaLatex: 'K_{\\text{recoil}} = \\frac{(\\Delta E)^2}{2 M c^2}, \\qquad v_{\\text{recoil}} = \\frac{\\Delta E}{M c}',
      example: 'For H Lyman-α (ΔE = 10.2 eV, M = 1.67 × 10⁻²⁷ kg): v_r ≈ 3.27 m/s, K_r ≈ 5.5 × 10⁻⁸ eV.',
    },
  },
  'q-orbit': {
    id: 'q-orbit',
    question: 'Does the problem ask for orbital scaling with n or Z (radius, speed, B-field, period)?',
    detail: 'Testing parameter power laws in Bohr orbits.',
    yesNext: 'q-mag-field',
    noNext: 'q-scattering',
  },
  'q-mag-field': {
    id: 'q-mag-field',
    question: 'Is it the magnetic field at the nucleus or orbital current?',
    detail: 'Center magnetic field varies as Z³ / n⁵; orbital current varies as Z² / n³.',
    recommendation: {
      technique: 'Apply B_n ∝ Z³ / n⁵ and I_n ∝ Z² / n³',
      formulaLatex: 'B_n \\propto \\frac{Z^3}{n^5}, \\quad I_n \\propto \\frac{Z^2}{n^3}, \\quad T_n \\propto \\frac{n^3}{Z^2}',
      example: 'Ratio of magnetic field in n=1 to n=2 of Hydrogen is 2⁵ = 32.',
    },
  },
  'q-scattering': {
    id: 'q-scattering',
    question: 'Is it Rutherford alpha scattering (impact parameter b or closest approach r_min)?',
    detail: 'Geiger-Marsden scattering dynamics and Coulomb turning points.',
    recommendation: {
      technique: 'Head-on collision (b = 0): K_α = (1/4πε₀)(2Ze²)/r_min. Scattering counts: N(θ) ∝ 1/sin⁴(θ/2)',
      formulaLatex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{K_\\alpha}, \\quad b = \\frac{r_{\\min}}{2} \\cot\\left(\\frac{\\theta}{2}\\right), \\quad N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}',
      example: 'To double r_min, halve K_α or double Z.',
    },
  },
};

// ============================================================================
// SECTION F: 36 HIGH-YIELD CONCEPT TRAPS & PITFALLS FOR IISER IAT
// ============================================================================
export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  {
    id: 'trap-m-01',
    trap: 'Assuming impact parameter b = 0 means the alpha particle misses the nucleus without deflection.',
    whyWrong: 'b = 0 is a direct head-on collision right into the Coulomb repulsive barrier, resulting in maximum θ = 180° backscattering!',
    correction: 'b = 0 yields θ = 180°; b = ∞ yields θ = 0° (undeflected).',
    latex: 'b = 0 \\iff \\theta = 180^\\circ',
  },
  {
    id: 'trap-m-02',
    trap: 'Writing Rutherford’s closest approach formula as r_min = Ze² / (4πε₀ K).',
    whyWrong: 'Alpha particle has charge +2e, not +e! Omitting the factor of 2 leads to a 50% underestimation of nuclear size upper bound.',
    correction: 'r_min = 2Ze² / (4πε₀ K).',
    latex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{K_\\alpha}',
  },
  {
    id: 'trap-m-03',
    trap: 'Assuming Rutherford differential scattering formula N(θ) ∝ 1/sin⁴(θ/2) holds at arbitrarily high energies.',
    whyWrong: 'Above ~25 MeV, alpha particles breach the nuclear surface (r_min < R_nucleus), where strong nuclear force dominates and Rutherford’s law completely breaks down.',
    correction: 'Rutherford scattering is valid strictly outside the nuclear boundary.',
  },
  {
    id: 'trap-m-04',
    trap: 'Believing that doubling alpha particle speed cuts the closest approach in half.',
    whyWrong: 'Kinetic energy K = ½mv² scales quadratically with speed! Doubling speed quadruples K, so r_min reduces by a factor of 4.',
    correction: 'r_min ∝ 1/v².',
    latex: 'r_{\\min} \\propto \\frac{1}{v^2}',
  },
  {
    id: 'trap-m-05',
    trap: 'Assuming gold foil scattering counts N(θ) vary linearly with target atomic number Z.',
    whyWrong: 'Coulomb potential energy is proportional to Z, and cross section is proportional to Z²! Hence N(θ) ∝ Z².',
    correction: 'N(θ) ∝ Z².',
    latex: 'N(\\theta) \\propto Z^2',
  },
  {
    id: 'trap-m-06',
    trap: 'Thinking cold hydrogen gas at room temperature exhibits dark absorption lines in the visible Balmer series.',
    whyWrong: 'At 300 K, thermal energy kT ≈ 0.026 eV is negligible compared to the 10.2 eV needed for n=1 to n=2. All electrons reside in n=1, so cold gas absorbs ONLY Lyman UV photons!',
    correction: 'Cold hydrogen gas shows absorption exclusively in the Lyman series (UV).',
  },
  {
    id: 'trap-m-07',
    trap: 'Believing the Balmer series lies entirely within the human visible spectrum.',
    whyWrong: 'Only the first four lines (H_α, H_β, H_γ, H_δ) are in the visible range (380-700 nm). The series limit converges at 364.6 nm in the near-ultraviolet!',
    correction: 'Balmer series is partially visible and partially near-UV.',
  },
  {
    id: 'trap-m-08',
    trap: 'Confusing the 1st excited state with n = 1.',
    whyWrong: 'n = 1 is the ground state! The 1st excited state is n = 2; 2nd excited state is n = 3; m-th excited state is n = m + 1.',
    correction: 'm-th excited state corresponds to n = m + 1.',
    latex: 'n = m + 1',
  },
  {
    id: 'trap-m-09',
    trap: 'Applying Bohr’s model to neutral Helium (He) or neutral Lithium (Li).',
    whyWrong: 'Bohr’s model does not account for electron-electron repulsion and applies strictly to single-electron hydrogenic ions: H (Z=1), He⁺ (Z=2), Li²⁺ (Z=3), Be³⁺ (Z=4).',
    correction: 'Bohr model is valid only for single-electron systems.',
  },
  {
    id: 'trap-m-10',
    trap: 'Believing orbital angular momentum L depends on atomic number Z.',
    whyWrong: 'Bohr’s quantisation postulate states L = nh/(2π) = nℏ. It is strictly quantized by integer n and has zero dependence on Z!',
    correction: 'L_n is identical for H, He⁺, Li²⁺ in the same orbit n.',
    latex: 'L_n = n\\hbar \\quad (\\text{independent of } Z)',
  },
  {
    id: 'trap-m-11',
    trap: 'Confusing the sign of kinetic, potential, and total energy in Bohr orbits.',
    whyWrong: 'Kinetic energy K is strictly positive (+13.6 Z²/n² eV). Potential energy U is negative (-27.2 Z²/n² eV). Total energy E is negative (-13.6 Z²/n² eV).',
    correction: 'Virial relation: E = -K = U/2.',
    latex: 'E = -K = \\frac{U}{2}',
  },
  {
    id: 'trap-m-12',
    trap: 'Assuming orbit radius r_n scales linearly with n.',
    whyWrong: 'Orbit radius scales quadratically with n: r_n ∝ n²/Z. The 4th orbit is 16 times larger than the 1st orbit, not 4 times!',
    correction: 'r_n = a₀ (n²/Z).',
    latex: 'r_n \\propto n^2',
  },
  {
    id: 'trap-m-13',
    trap: 'Assuming electron speed v_n increases as the electron is excited to higher orbits.',
    whyWrong: 'Electron velocity v_n = cα (Z/n) is inversely proportional to n! Outer electrons travel much slower than inner electrons.',
    correction: 'v_n ∝ 1/n.',
    latex: 'v_n \\propto \\frac{1}{n}',
  },
  {
    id: 'trap-m-14',
    trap: 'Writing orbital time period scaling as T_n ∝ n².',
    whyWrong: 'T_n = 2πr_n / v_n ∝ (n²) / (1/n) = n³! Period scales as n³/Z².',
    correction: 'T_n ∝ n³/Z²; Frequency f_n ∝ Z²/n³.',
    latex: 'T_n \\propto \\frac{n^3}{Z^2}',
  },
  {
    id: 'trap-m-15',
    trap: 'Thinking the magnetic field at the nucleus scales as 1/n³.',
    whyWrong: 'Current I ∝ 1/n³, but radius r ∝ n²! B = μ₀I/(2r) ∝ (1/n³) / (n²) = 1/n⁵! Center magnetic field drops extremely fast as 1/n⁵.',
    correction: 'B_n ∝ Z³/n⁵.',
    latex: 'B_n \\propto \\frac{Z^3}{n^5}',
  },
  {
    id: 'trap-m-16',
    trap: 'Believing a single isolated hydrogen atom excited to level n emits n(n-1)/2 lines.',
    whyWrong: 'n(n-1)/2 is the total number of lines emitted by an ensemble of millions of atoms. A single isolated atom undergoes a single cascade path emitting at most (n - 1) photons!',
    correction: 'Single atom: max (n - 1) lines; Gas sample: n(n - 1)/2 lines.',
  },
  {
    id: 'trap-m-17',
    trap: 'Writing the Rydberg formula with positive or negative signs reversed: 1/λ = R(1/n₂² - 1/n₁²).',
    whyWrong: 'Since n₂ > n₁, 1/n₂² < 1/n₁². Writing 1/n₂² - 1/n₁² produces a negative wavelength!',
    correction: '1/λ = R Z² (1/n₁² - 1/n₂²).',
    latex: '\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
  },
  {
    id: 'trap-m-18',
    trap: 'Assuming de Broglie wavelength decreases in higher orbits because energy increases.',
    whyWrong: 'In higher orbits, speed decreases (v ∝ 1/n), so linear momentum p decreases. Since λ = h/p, de Broglie wavelength INCREASES linearly: λ_n ∝ n!',
    correction: 'λ_n = (2πa₀/Z) n ∝ n.',
    latex: '\\lambda_n \\propto n',
  },
  {
    id: 'trap-m-19',
    trap: 'Stating that the number of nodes in the electron standing wave of the n-th Bohr orbit is n.',
    whyWrong: 'There are n complete wavelengths, but each wave has 2 nodes! Hence there are 2n nodes and 2n antinodes.',
    correction: 'Wavelengths = n; Nodes = 2n; Antinodes = 2n.',
  },
  {
    id: 'trap-m-20',
    trap: 'Believing Bohr’s model correctly predicts that the ground state of hydrogen has L = 0.',
    whyWrong: 'Bohr’s formula gives L = 1ℏ for n = 1. Modern Schrödinger quantum mechanics shows that 1s orbital has l = 0, so orbital angular momentum is actually L = √[l(l+1)]ℏ = 0! Bohr’s model fails here.',
    correction: 'Bohr: L₁ = 1ℏ; Real Schrödinger: L₁ = 0.',
  },
  {
    id: 'trap-m-21',
    trap: 'Assuming recoil energy of the emitting atom can always be ignored.',
    whyWrong: 'While small (~10⁻⁸ eV), photon recoil momentum p = ΔE/c causes a slight Doppler red-shift that prevents resonant re-absorption in nuclear physics (Mössbauer effect).',
    correction: 'K_recoil = (ΔE)² / (2Mc²).',
  },
  {
    id: 'trap-m-22',
    trap: 'Confusing excitation energy with ionisation energy.',
    whyWrong: 'Excitation energy is the energy to jump from ground state to level n: E_n - E₁. Ionisation energy is the energy to jump from level n to infinity: E_∞ - E_n = -E_n.',
    correction: 'Excitation: E_n - E₁; Ionisation: 0 - E_n.',
  },
  {
    id: 'trap-m-23',
    trap: 'Thinking ionisation potential of He⁺ is equal to that of Hydrogen (13.6 V).',
    whyWrong: 'He⁺ has Z = 2, so ground state energy is E₁ = -13.6 × 2² = -54.4 eV. Its ionisation potential is 54.4 V (4 times that of H)!',
    correction: 'IE(He⁺) = 54.4 eV; IE(Li²⁺) = 122.4 eV.',
  },
  {
    id: 'trap-m-24',
    trap: 'Assuming the ratio λ_max / λ_min depends on the Rydberg constant R or atomic number Z.',
    whyWrong: 'R and Z cancel completely in the ratio! For any series starting at n₁: λ_max / λ_min = (n₁+1)² / (2n₁+1). It is a pure dimensionless constant.',
    correction: 'λ_max / λ_min is independent of both R and Z.',
  },
  {
    id: 'trap-m-25',
    trap: 'Assuming the wavelength of He⁺ transitions can never equal any wavelength in Hydrogen.',
    whyWrong: 'Z_He² (1/n₁² - 1/n₂²) = 4(1/n₁² - 1/n₂²) = 1/(n₁/2)² - 1/(n₂/2)². Whenever both n₁ and n₂ in He⁺ are even, the transition exactly matches Hydrogen!',
    correction: 'He⁺ (4→2) produces identical wavelength as H (2→1) [Lyman-α]!',
  },
  {
    id: 'trap-m-26',
    trap: 'Believing Bohr’s model explains the fine structure splitting of spectral lines.',
    whyWrong: 'Fine structure arises from relativistic mass variations and spin-orbit coupling (L · S), which cannot be derived from simple non-relativistic circular Bohr orbits.',
    correction: 'Bohr model fails to predict fine structure.',
  },
  {
    id: 'trap-m-27',
    trap: 'Believing Bohr’s model explains the Zeeman effect (splitting in magnetic field).',
    whyWrong: 'Zeeman splitting requires space quantisation (magnetic quantum number m_l) and electron intrinsic spin (m_s = ±½), which are absent in Bohr’s 1D planar model.',
    correction: 'Bohr model fails to explain Zeeman and Stark effects.',
  },
  {
    id: 'trap-m-28',
    trap: 'Assuming that during photon absorption, the electron absorbs a photon of any energy greater than the bandgap.',
    whyWrong: 'In an isolated atom, bound-bound transitions require EXACT resonance: hν must match ΔE to within the natural linewidth! Photons with arbitrary intermediate energies pass right through without being absorbed.',
    correction: 'Bound-bound atomic absorption is strictly resonant (hν = E_f - E_i).',
  },
  {
    id: 'trap-m-29',
    trap: 'Thinking the Paschen series contains visible lines.',
    whyWrong: 'Paschen series (n₁ = 3) has its shortest wavelength at 820.4 nm, which is well above the 700 nm limit of visible light. It is entirely in the infrared!',
    correction: 'Paschen, Brackett, and Pfund series are strictly Infrared.',
  },
  {
    id: 'trap-m-30',
    trap: 'Believing the electron in the ground state of Hydrogen is stationary.',
    whyWrong: 'The electron orbits with speed v₁ = c/137 ≈ 2.18 × 10⁶ m/s, completing ~6.58 × 10¹⁵ revolutions per second!',
    correction: 'Ground state electron speed is ~0.73% the speed of light.',
  },
  {
    id: 'trap-m-31',
    trap: 'Assuming nuclear mass M is infinite in all practical spectroscopy.',
    whyWrong: 'Accounting for finite nuclear mass replaces m_e with reduced mass μ = m_e M / (m_e + M). The resulting 0.05% wavelength shift between Protium and Deuterium led to Urey’s discovery of heavy water and Deuterium!',
    correction: 'Reduced mass μ = m_e / (1 + m_e/M).',
  },
  {
    id: 'trap-m-32',
    trap: 'Thinking orbital current I_n increases with principal quantum number n.',
    whyWrong: 'Orbital frequency f_n drops sharply as 1/n³, so current I_n = e f_n ∝ 1/n³ decreases drastically in outer orbits.',
    correction: 'I_n ∝ 1/n³; outer orbits have much smaller current.',
  },
  {
    id: 'trap-m-33',
    trap: 'Assuming Thomson’s model predicted large-angle alpha particle scattering.',
    whyWrong: 'In Thomson’s diffuse plum pudding, positive charge is spread over the whole 10⁻¹⁰ m volume; the maximum single-collision deflection was calculated to be < 0.02°!',
    correction: 'Thomson model could never explain deflections θ > 90°.',
  },
  {
    id: 'trap-m-34',
    trap: 'Assuming number of spectral lines absorbed from ground state is n(n-1)/2.',
    whyWrong: 'In absorption from the ground state (n = 1), transitions can ONLY originate from n = 1: (1→2, 1→3, 1→4... 1→n). Hence exactly (n - 1) absorption lines appear, all in the Lyman series!',
    correction: 'Absorption lines from ground state = n - 1 (never n(n-1)/2).',
  },
  {
    id: 'trap-m-35',
    trap: 'Thinking Bohr’s model is consistent with Heisenberg’s uncertainty principle.',
    whyWrong: 'Bohr assigns both an exact radial position r_n and an exact tangential momentum p_n = mv_n simultaneously, which directly contradicts Δx · Δp ≥ ℏ/2.',
    correction: 'Bohr’s deterministic orbits violate the uncertainty principle.',
  },
  {
    id: 'trap-m-36',
    trap: 'Confusing orbital magnetic moment μ_l with Bohr magneton μ_B.',
    whyWrong: 'Bohr magneton μ_B = eℏ/(2m) ≈ 9.27 × 10⁻²⁴ A·m² is the fundamental quantum unit. Orbital magnetic moment in the n-th state is μ_l = n μ_B.',
    correction: 'μ_l = n μ_B (scales with n).',
  },
];

// ============================================================================
// SECTION G: 28-POINT PRE-EXAM RAPID RECALL CHECKLIST
// ============================================================================
export const RAPID_RECALL_CHECKLIST: string[] = [
  'Alpha particle: Helium nucleus He²⁺, charge q = +2e, mass m = 4 a.m.u. ≈ 6.64 × 10⁻²⁷ kg.',
  'Closest approach (head-on): r_min = 2Ze² / (4πε₀ K_α) = (2.88 × Z) / K_α (in MeV) femtometers.',
  'Impact parameter: b = (r_min / 2) cot(θ/2); b = 0 gives θ = 180° backscatter; b = ∞ gives θ = 0°.',
  'Rutherford scattering law: N(θ) ∝ 1 / sin⁴(θ/2) ∝ Z² / K_α².',
  'Atomic vs Nuclear size: Atom ~10⁻¹⁰ m; Nucleus ~10⁻¹⁴ to 10⁻¹⁵ m; Volume ratio ~10¹² to 10¹⁵.',
  'Larmor radiation catastrophe: Accelerated electron radiates P ∝ a², spiraling into nucleus in ~10⁻¹¹ s.',
  'Bohr Postulate 1: Non-radiating stationary circular orbits.',
  'Bohr Postulate 2: Angular momentum quantisation: L = mvr = nh/(2π) = nℏ (strictly independent of Z).',
  'Bohr Postulate 3: Frequency condition: hν = E_i - E_f.',
  'Bohr orbit radius: r_n = 0.529 (n² / Z) Å; r_n ∝ n² / Z.',
  'Electron orbital speed: v_n = 2.18 × 10⁶ (Z / n) m/s; v₁/c = α ≈ 1/137.',
  'Total energy: E_n = -13.6 (Z² / n²) eV; Bound state (E < 0).',
  'Kinetic energy: K_n = +13.6 (Z² / n²) eV; Always positive.',
  'Potential energy: U_n = -27.2 (Z² / n²) eV; Attractive Coulomb.',
  'Virial Theorem: E_n = -K_n = U_n / 2 ⟹ U_n = 2E_n, K_n = |E_n|.',
  'Orbital period & frequency: T_n ∝ n³ / Z²; f_n ∝ Z² / n³.',
  'Orbital current & central B-field: I_n ∝ Z² / n³; B_n ∝ Z³ / n⁵.',
  'Rydberg equation: 1/λ = R Z² (1/n₁² - 1/n₂²); 1/R ≈ 91.2 nm = 912 Å.',
  'Lyman series: n₁ = 1, UV; λ_max = 121.6 nm (4/3R); λ_min = 91.2 nm (1/R); Ratio = 4/3.',
  'Balmer series: n₁ = 2, Visible & near-UV; H_α = 656.3 nm (36/5R); Limit = 364.6 nm (4/R); Ratio = 9/5.',
  'Paschen series: n₁ = 3, Near-IR; Limit = 820.4 nm (9/R); Ratio = 16/7.',
  'Brackett (n₁ = 4, IR, Ratio = 25/9) & Pfund (n₁ = 5, Far-IR, Ratio = 36/11).',
  'Max lines emitted in gas sample: N = n(n - 1) / 2.',
  'Max lines emitted by a single isolated atom: N = n - 1.',
  'Max lines absorbed from ground state: N = n - 1 (all Lyman series lines).',
  'De Broglie standing wave condition: 2π r_n = n λ_n ⟹ mvr = nℏ.',
  'De Broglie wavelength in orbit: λ_n = (2π a₀ / Z) n ∝ n / Z; λ₁ ≈ 3.32 Å.',
  'Nodes & antinodes in orbit: n wavelengths, 2n nodes, 2n antinodes.',
];

// ============================================================================
// SECTION H: IISER IAT HIGH-YIELD QUESTION ARCHETYPES
// ============================================================================
export const HIGH_YIELD_IAT_PATTERNS = [
  {
    title: 'Archetype 1: Hydrogenic Transition Matching Hydrogen Lines',
    description:
      'Finding the quantum numbers in a hydrogenic ion (e.g. He⁺, Z=2 or Li²⁺, Z=3) that produce the exact same photon wavelength as a given transition in Hydrogen (Z=1).',
    keyMethod:
      'Set Z₁²(1/n₁² - 1/n₂²) = Z₂²(1/m₁² - 1/m₂²). For He⁺ (Z=2) matching H (Z=1): n₁ = 2m₁ and n₂ = 2m₂. Hence He⁺ (4→2) matches H (2→1) Lyman-α!',
    trapAlert:
      'Remember that both quantum numbers in He⁺ must be even integers for an exact match.',
  },
  {
    title: 'Archetype 2: Recoil Momentum Conservation in Photon Emission',
    description:
      'Calculating the recoil velocity and kinetic energy of an isolated hydrogen atom when it de-excites from an excited state to ground state.',
    keyMethod:
      'Photon momentum p = ΔE/c. Atom recoil velocity v_r = p/M = ΔE/(Mc). Recoil kinetic energy K_r = p²/(2M) = (ΔE)² / (2Mc²).',
    trapAlert:
      'The emitted photon energy is slightly less than the transition energy: hν = ΔE - K_r.',
  },
  {
    title: 'Archetype 3: Single Atom vs. Gas Ensemble Line Count',
    description:
      'Distinguishing between the number of spectral lines emitted by a single excited atom versus an excited gas sample of 10²⁰ atoms.',
    keyMethod:
      'A gas sample populates all branches: N_sample = n(n - 1) / 2. A single atom takes only ONE cascade path: N_single = n - 1.',
    trapAlert:
      'Never blindly use n(n-1)/2 if the problem explicitly says "a single hydrogen atom"!',
  },
  {
    title: 'Archetype 4: Isotope Shift via Reduced Mass',
    description:
      'Comparing the Rydberg constant and transition wavelengths between Protium (¹H) and Deuterium (²H).',
    keyMethod:
      'R_M = R_∞ / (1 + m_e/M). Since M_D ≈ 2M_H, reduced mass μ_D > μ_H, so R_D is slightly greater than R_H and wavelengths in Deuterium are slightly shorter (Δλ/λ ≈ m_e/(2M_H) ≈ 1/3672).',
    trapAlert:
      'Heavier isotope has larger reduced mass, higher Rydberg constant, and shorter wavelengths!',
  },
];
