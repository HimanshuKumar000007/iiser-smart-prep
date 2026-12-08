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
  id: 'phy_atoms',
  chapterNumber: 26,
  ncertChapter: 12,
  title: 'Atoms',
  subject: 'Physics',
  class: 'Class 12 • Chapter 12 / Physics Chapter 26',
  description:
    'Rutherford alpha-particle scattering, nuclear planetary model, emission and absorption spectra, Bohr hydrogen atom model, spectral series (Lyman, Balmer, Paschen), Rydberg formula, and de Broglie standing-wave quantisation.',
  totalEstimatedMinutes: 110,
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'rutherford-scattering',
    title: 'Alpha-Particle Scattering & Rutherford’s Nuclear Model',
    description:
      'The Geiger-Marsden experiment, impact parameter, distance of closest approach, Coulomb scattering, nuclear discovery, and classical electrodynamic limitations.',
    estimatedMinutes: 25,
  },
  {
    id: 'atomic-spectra',
    title: 'Atomic Spectra — Emission and Absorption',
    description:
      'Continuous vs discrete line spectra, emission and absorption processes, spectroscope geometry, atomic energy levels, and elemental spectral fingerprints.',
    estimatedMinutes: 20,
  },
  {
    id: 'bohr-model',
    title: 'Bohr Model of the Hydrogen Atom',
    description:
      'Bohr’s 3 quantum postulates, centripetal Coulomb balance, derivation of orbital radius r_n, speed v_n, kinetic and potential energy, and total energy E_n = -13.6 Z²/n² eV.',
    estimatedMinutes: 25,
  },
  {
    id: 'hydrogen-line-spectra',
    title: 'Hydrogen Line Spectra & Spectral Series',
    description:
      'The Rydberg formula, Lyman, Balmer, Paschen, Brackett, and Pfund series, series limits, visible Balmer lines, and total possible transition combinations N = n(n-1)/2.',
    estimatedMinutes: 20,
  },
  {
    id: 'debroglie-bohr-quantisation',
    title: 'de Broglie’s Explanation of Bohr’s Quantisation',
    description:
      'The standing matter-wave condition 2πr = nλ, wave-particle phase matching, constructive interference around circular orbits, and rigorous derivation of mvr = nℏ.',
    estimatedMinutes: 20,
  },
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'coulomb-repulsion',
    name: 'Coulomb Repulsion on Alpha Particle',
    latex: 'F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r^2}',
    description: 'Electrostatic repulsive force between an alpha particle (+2e) and a target nucleus (+Ze) separated by distance r.',
    category: 'Rutherford Scattering',
    notes: 'Pure inverse-square central force; assumes point-like charges and fixed massive nucleus.',
  },
  {
    id: 'closest-approach',
    name: 'Distance of Closest Approach (Head-On)',
    latex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4Ze^2}{m_\\alpha v^2}',
    description: 'Minimum separation distance in a head-on collision (impact parameter b = 0) where initial kinetic energy K transforms entirely into electrostatic potential energy.',
    category: 'Rutherford Scattering',
    notes: 'Sets an upper bound on the nuclear radius: R_nucleus < r_min (~ 10⁻¹⁴ m).',
  },
  {
    id: 'impact-parameter',
    name: 'Impact Parameter vs Scattering Angle',
    latex: 'b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{K} \\cot\\left(\\frac{\\theta}{2}\\right)',
    description: 'Perpendicular distance of initial alpha velocity vector from nuclear center related to scattering deflection angle θ.',
    category: 'Rutherford Scattering',
    notes: 'b = 0 yields head-on rebound (θ = 180°); large b yields negligible deflection (θ ≈ 0°).',
  },
  {
    id: 'rutherford-cross-section',
    name: 'Rutherford Scattering Formula',
    latex: '\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{2Ze^2}{16\\pi\\varepsilon_0 K}\\right)^2 \\frac{1}{\\sin^4(\\theta/2)}',
    description: 'Classical differential scattering cross-section showing inverse fourth-power dependence on sin(θ/2).',
    category: 'Rutherford Scattering',
    notes: 'Predicts number of particles scattered at angle θ: N(θ) ∝ 1 / sin⁴(θ/2).',
  },
  {
    id: 'photon-energy-frequency',
    name: 'Photon Transition Energy',
    latex: '\\Delta E = hf = \\frac{hc}{\\lambda} = |E_i - E_f|',
    description: 'Planck-Einstein relation governing photon absorption or emission during atomic state transition.',
    category: 'Spectra & Postulates',
    notes: 'hc ≈ 1240 eV·nm = 12400 eV·Å for rapid competitive numerical calculations.',
  },
  {
    id: 'bohr-angular-momentum',
    name: 'Bohr’s Quantisation Condition (Postulate 2)',
    latex: 'L_n = m_e v_n r_n = n \\frac{h}{2\\pi} = n\\hbar, \\quad n = 1, 2, 3, \\dots',
    description: 'Orbital angular momentum of electron in allowed non-radiating stationary state is an integer multiple of ℏ.',
    category: 'Bohr Model',
    notes: 'n is the principal quantum number. Classical orbiting acceleration does not cause radiation in stationary states.',
  },
  {
    id: 'centripetal-coulomb-balance',
    name: 'Centripetal-Coulomb Dynamic Equilibrium',
    latex: '\\frac{m_e v_n^2}{r_n} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r_n^2}',
    description: 'Mechanical centripetal acceleration provided strictly by electrostatic attraction of nucleus.',
    category: 'Bohr Model',
  },
  {
    id: 'bohr-radius-derivation',
    name: 'Allowed Bohr Orbit Radius',
    latex: 'r_n = \\frac{4\\pi\\varepsilon_0 n^2 \\hbar^2}{m_e Z e^2} = a_0 \\frac{n^2}{Z}',
    description: 'Radius of the nth Bohr stationary orbit scaling with n² and inversely with nuclear charge Z.',
    category: 'Bohr Model',
    notes: 'For Hydrogen ground state (n = 1, Z = 1): a_0 = 0.529 Å = 5.29 × 10⁻¹¹ m.',
  },
  {
    id: 'bohr-orbital-velocity',
    name: 'Orbital Speed in nth Bohr State',
    latex: 'v_n = \\frac{Ze^2}{4\\pi\\varepsilon_0 n \\hbar} = \\left(\\frac{c}{137}\\right)\\frac{Z}{n}',
    description: 'Tangential speed of orbiting electron, inversely proportional to n and proportional to Z.',
    category: 'Bohr Model',
    notes: 'Fine structure constant α = e²/(4πε₀ℏc) ≈ 1/137. Non-relativistic approximation valid since v_1/c < 1%.',
  },
  {
    id: 'kinetic-energy-bohr',
    name: 'Electron Kinetic Energy in Bohr Orbit',
    latex: 'K_n = \\frac{1}{2}m_e v_n^2 = \\frac{1}{8\\pi\\varepsilon_0}\\frac{Ze^2}{r_n} = -E_n',
    description: 'Kinetic energy of orbiting electron, strictly positive and equal in magnitude to total binding energy.',
    category: 'Bohr Model',
  },
  {
    id: 'potential-energy-bohr',
    name: 'Electrostatic Potential Energy in Bohr Orbit',
    latex: 'U_n = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r_n} = -2K_n',
    description: 'Negative electrostatic potential energy conforming to the Virial Theorem for inverse-square forces.',
    category: 'Bohr Model',
    notes: 'Virial Theorem: 2⟨K⟩ + ⟨U⟩ = 0 ⟹ U = -2K.',
  },
  {
    id: 'total-energy-bohr',
    name: 'Total Quantized Energy of Hydrogen-Like Ion',
    latex: 'E_n = K_n + U_n = -\\frac{m_e Z^2 e^4}{8 \\varepsilon_0^2 h^2 n^2} = -13.6 \\frac{Z^2}{n^2} \\text{ eV}',
    description: 'Bound-state energy levels of single-electron systems (H, He⁺, Li²⁺, Be³⁺).',
    category: 'Bohr Model',
    notes: 'Negative sign signifies an electrostatically bound system. Zero reference energy E = 0 at n → ∞.',
  },
  {
    id: 'rydberg-formula-general',
    name: 'General Rydberg Transition Formula',
    latex: '\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\quad (n_i > n_f)',
    description: 'Wavenumber (1/λ) of emitted photon during downward transition between energy levels n_i and n_f.',
    category: 'Line Spectra',
    notes: 'Rydberg constant for Hydrogen: R_H ≈ 1.09677 × 10⁷ m⁻¹; 1/R_H ≈ 912 Å = 91.2 nm.',
  },
  {
    id: 'lyman-series',
    name: 'Lyman Spectral Series (Ultraviolet)',
    latex: '\\frac{1}{\\lambda} = R_H \\left(1 - \\frac{1}{n^2}\\right), \\quad n = 2, 3, 4, \\dots',
    description: 'Transitions terminating on ground state n_f = 1. Lies entirely in the Ultraviolet (UV) spectrum.',
    category: 'Line Spectra',
    notes: 'Lyman-alpha (2 → 1): λ = 121.6 nm; Series limit (∞ → 1): λ_limit = 91.2 nm.',
  },
  {
    id: 'balmer-series',
    name: 'Balmer Spectral Series (Visible)',
    latex: '\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{4} - \\frac{1}{n^2}\\right), \\quad n = 3, 4, 5, \\dots',
    description: 'Transitions terminating on n_f = 2. Four lines (H_α, H_β, H_γ, H_δ) lie in the visible spectrum.',
    category: 'Line Spectra',
    notes: 'H_α (3 → 2, Red): λ = 656.3 nm; H_β (4 → 2, Blue-Green): λ = 486.1 nm; Limit: λ = 364.6 nm.',
  },
  {
    id: 'paschen-series',
    name: 'Paschen Spectral Series (Infrared)',
    latex: '\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{9} - \\frac{1}{n^2}\\right), \\quad n = 4, 5, 6, \\dots',
    description: 'Transitions terminating on n_f = 3. Lies entirely in the near-Infrared (IR) spectrum.',
    category: 'Line Spectra',
    notes: 'First line (4 → 3): λ = 1875 nm; Series limit: λ = 820.4 nm.',
  },
  {
    id: 'series-limit',
    name: 'Spectral Series Limit Wavelength',
    latex: '\\lambda_{\\text{limit}} = \\frac{n_f^2}{R_H Z^2}',
    description: 'Shortest wavelength and maximum photon energy in any spectral series corresponding to n_i → ∞.',
    category: 'Line Spectra',
    notes: 'Equals the ionization threshold energy from state n_f: hc / λ_limit = E_ion(n_f).',
  },
  {
    id: 'max-spectral-lines',
    name: 'Maximum Possible Downward Spectral Lines',
    latex: 'N_{\\max} = \\frac{n(n - 1)}{2}',
    description: 'Total number of distinct spectral emission lines emitted by a sample of atoms de-exciting from level n to ground state n = 1.',
    category: 'Line Spectra',
    notes: 'Combinatorial pairs C(n, 2). For n = 4, N_max = (4 × 3)/2 = 6 lines.',
  },
  {
    id: 'debroglie-standing-wave',
    name: 'de Broglie Standing-Wave Orbit Condition',
    latex: '2\\pi r_n = n \\lambda = n \\left(\\frac{h}{m_e v_n}\\right)',
    description: 'Circumference of allowed Bohr orbit must accommodate an exact integer number of electron de Broglie wavelengths.',
    category: 'de Broglie Quantisation',
    notes: 'Self-interfering constructive phase matching prevents destructive wave cancellation.',
  },
  {
    id: 'quantisation-from-debroglie',
    name: 'Derivation of Angular Momentum Quantisation',
    latex: '2\\pi r_n = n \\frac{h}{p_n} \\implies L_n = p_n r_n = n \\frac{h}{2\\pi} = n\\hbar',
    description: 'Shows that Bohr’s postulated angular momentum quantisation is a direct consequence of wave mechanics.',
    category: 'de Broglie Quantisation',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1-closest-approach',
    question: 'An $\\alpha$-particle of kinetic energy $K = 5.0\\text{ MeV}$ is projected head-on toward a gold nucleus ($Z = 79$). If the kinetic energy of the $\\alpha$-particle is doubled to $10.0\\text{ MeV}$, the distance of closest approach $r_{\\min}$ will:',
    options: [
      'Increase by a factor of 2',
      'Decrease by a factor of 2 (become halved)',
      'Decrease by a factor of 4',
      'Remain unchanged because nuclear charge is constant',
    ],
    correctIndex: 1,
    explanation: 'From conservation of energy in a head-on collision, initial kinetic energy converts entirely into electrostatic potential energy at the turning point: $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r_{\\min}} \\implies r_{\\min} \\propto \\frac{1}{K}$. Therefore, doubling the kinetic energy halves the distance of closest approach: $r_{\\min}\' = r_{\\min} / 2$.',
    difficulty: 'Easy',
  },
  {
    id: 'q2-rutherford-deflection',
    question: 'In a Rutherford $\\alpha$-scattering experiment, 28 particles per minute are detected at a scattering angle of $\\theta_1 = 90^\\circ$. How many particles per minute will be detected at $\\theta_2 = 60^\\circ$ under identical beam and target conditions?',
    options: [
      '7 particles/min',
      '56 particles/min',
      '112 particles/min',
      '224 particles/min',
    ],
    correctIndex: 2,
    explanation: 'Rutherford scattering cross-section satisfies $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$. For $\\theta_1 = 90^\\circ$, $\\sin(45^\\circ) = 1/\\sqrt{2} \\implies \\sin^4(45^\\circ) = 1/4$. For $\\theta_2 = 60^\\circ$, $\\sin(30^\\circ) = 1/2 \\implies \\sin^4(30^\\circ) = 1/16$. Therefore, $N(60^\\circ) / N(90^\\circ) = \\frac{\\sin^4(45^\\circ)}{\\sin^4(30^\\circ)} = \\frac{1/4}{1/16} = 4$. The detected rate is $4 \\times 28 = 112\\text{ particles/min}$.',
    difficulty: 'Medium',
  },
  {
    id: 'q3-bohr-radii-ratio',
    question: 'What is the ratio of the radius of the second orbit of $\\text{He}^+$ ion ($Z = 2$) to the radius of the third orbit of $\\text{Li}^{2+}$ ion ($Z = 3$)?',
    options: [
      '2 : 3',
      '4 : 9',
      '2 : 1',
      '3 : 2',
    ],
    correctIndex: 0,
    explanation: 'The Bohr radius formula is $r_n = a_0 \\frac{n^2}{Z}$. For $\\text{He}^+$ ($n = 2, Z = 2$): $r_{\\text{He}^+} = a_0 \\frac{2^2}{2} = 2 a_0$. For $\\text{Li}^{2+}$ ($n = 3, Z = 3$): $r_{\\text{Li}^{2+}} = a_0 \\frac{3^2}{3} = 3 a_0$. The ratio is $r_{\\text{He}^+} / r_{\\text{Li}^{2+}} = 2/3$.',
    difficulty: 'Medium',
  },
  {
    id: 'q4-energy-ratio',
    question: 'An electron in a hydrogen atom makes a transition from $n = 3$ to $n = 1$. The energy of the emitted photon is:',
    options: [
      '1.51 eV',
      '10.20 eV',
      '12.09 eV',
      '13.60 eV',
    ],
    correctIndex: 2,
    explanation: 'The energy levels of hydrogen are $E_n = -13.6 / n^2\\text{ eV}$. Here $E_1 = -13.6\\text{ eV}$ and $E_3 = -13.6 / 9 = -1.511\\text{ eV}$. The emitted photon energy is $\\Delta E = E_3 - E_1 = -1.511 - (-13.60) = 12.09\\text{ eV}$.',
    difficulty: 'Easy',
  },
  {
    id: 'q5-balmer-alpha',
    question: 'The wavelength of the first line of the Balmer series ($H_\\alpha$, $3 \\to 2$) in Hydrogen is $656.3\\text{ nm}$. The wavelength of the first line of the Lyman series ($2 \\to 1$) is:',
    options: [
      '121.5 nm',
      '91.2 nm',
      '486.1 nm',
      '102.6 nm',
    ],
    correctIndex: 0,
    explanation: 'For Balmer $H_\\alpha$ ($3 \\to 2$): $\\frac{1}{\\lambda_B} = R_H\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5}{36}R_H$. For Lyman-alpha ($2 \\to 1$): $\\frac{1}{\\lambda_L} = R_H\\left(1 - \\frac{1}{4}\\right) = \\frac{3}{4}R_H = \\frac{27}{36}R_H$. Taking the ratio: $\\lambda_L / \\lambda_B = \\frac{5/36}{27/36} = \\frac{5}{27}$. Therefore, $\\lambda_L = 656.3 \\times \\frac{5}{27} \\approx 121.5\\text{ nm}$.',
    difficulty: 'Medium',
  },
  {
    id: 'q6-debroglie-wavelength-bohr',
    question: 'According to de Broglie’s standing-wave explanation of Bohr’s second postulate, how many complete matter wavelengths fit into the circumference of the 4th Bohr orbit ($n = 4$)?',
    options: [
      '1 wavelength',
      '2 wavelengths',
      '4 wavelengths',
      '16 wavelengths',
    ],
    correctIndex: 2,
    explanation: 'The standing-wave boundary condition requires $2\\pi r_n = n \\lambda$. For principal quantum number $n = 4$, exactly 4 full wavelengths fit around the closed circular orbit, creating a constructive, phase-matched standing matter wave.',
    difficulty: 'Easy',
  },
  {
    id: 'q7-max-spectral-lines',
    question: 'A gas of hydrogen atoms is in the 5th energy level ($n = 5$). What is the maximum number of distinct spectral emission lines that can be observed as the atoms de-excite to the ground state?',
    options: [
      '4 lines',
      '10 lines',
      '15 lines',
      '20 lines',
    ],
    correctIndex: 1,
    explanation: 'The maximum number of distinct emission transitions among levels $1$ through $n$ is given by $N = \\frac{n(n - 1)}{2}$. For $n = 5$: $N = \\frac{5(4)}{2} = 10\\text{ lines}$ (4 in Lyman, 3 in Balmer, 2 in Paschen, 1 in Brackett).',
    difficulty: 'Easy',
  },
];
