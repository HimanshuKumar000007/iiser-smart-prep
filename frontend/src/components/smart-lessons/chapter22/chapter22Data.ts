export interface ConceptMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: string;
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  keyEquation: string;
  readTime: string;
}

export interface ChapterMeta {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  readTime: string;
  conceptsCount: number;
}

export const CHAPTER_META: ChapterMeta = {
  number: 22,
  title: 'Electromagnetic Waves',
  subtitle: "Maxwell's Equations, Displacement Current, Transverse Wave Propagation & The Complete EM Spectrum",
  description: "An authoritative, mathematically rigorous, and intuitively grounded exploration of electromagnetic waves: from Maxwell's historic introduction of displacement current in charging capacitors to transverse field propagation, Poynting energy flow, and the complete electromagnetic spectrum.",
  readTime: '55 min',
  conceptsCount: 3
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'displacement-current',
    number: '01',
    title: "Displacement Current — Maxwell's Correction to Ampère's Law",
    shortTitle: 'Displacement Current',
    description: "The charging capacitor paradox, Ampère's law limitation, electric flux rate of change, proof that Id = Ic, Ampère-Maxwell law, and continuity of current.",
    duration: '18 min',
    difficulty: 'Core',
    keyEquation: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}, \\quad \\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 (I_c + I_d)',
    readTime: '18 min'
  },
  {
    id: 'em-waves',
    number: '02',
    title: "Electromagnetic Waves — Generation, Propagation, Field Structure and Energy",
    shortTitle: 'EM Waves & Energy',
    description: "Production by accelerating charges, transverse nature, right-hand rule E x B, speed c = 1/√(μ0ε0), wave equation derivation, amplitude relation E0 = cB0, Poynting vector, and energy transport.",
    duration: '22 min',
    difficulty: 'Advanced',
    keyEquation: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\quad E_0 = c B_0, \\quad \\vec{S} = \\frac{1}{\\mu_0}(\\vec{E} \\times \\vec{B}), \\quad I = \\frac{1}{2}\\varepsilon_0 c E_0^2',
    readTime: '22 min'
  },
  {
    id: 'em-spectrum',
    number: '03',
    title: "The Electromagnetic Spectrum — Radio Waves to Gamma Rays",
    shortTitle: 'EM Spectrum',
    description: "The continuous spectrum from radio to gamma rays, wavelength and frequency boundaries, photon energy E = hf = hc/λ, generation mechanisms, and modern technological applications.",
    duration: '15 min',
    difficulty: 'Foundational',
    keyEquation: 'c = f\\lambda, \\quad E = hf = \\frac{hc}{\\lambda}, \\quad \\text{Radio} \\to \\text{Microwave} \\to \\text{IR} \\to \\text{Visible} \\to \\text{UV} \\to \\text{X-ray} \\to \\gamma',
    readTime: '15 min'
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  description: string;
  category: 'Displacement Current' | 'Wave Kinematics' | 'Energy & Momentum' | 'Electromagnetic Spectrum';
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'disp-current',
    name: 'Displacement Current Definition',
    latex: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}',
    description: 'Equivalent current produced by a time-varying electric field flux through an open surface in vacuum.',
    category: 'Displacement Current'
  },
  {
    id: 'ampere-maxwell',
    name: 'Ampère–Maxwell Circuital Law',
    latex: '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\left( I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)',
    description: 'Circulation of magnetic field equals permeability times total current (conduction plus displacement).',
    category: 'Displacement Current'
  },
  {
    id: 'capacitor-disp-current',
    name: 'Parallel Plate Capacitor Current Equality',
    latex: 'I_d = \\varepsilon_0 \\frac{d(EA)}{dt} = \\varepsilon_0 A \\frac{d}{dt}\\left(\\frac{Q}{\\varepsilon_0 A}\\right) = \\frac{dQ}{dt} = I_c',
    description: 'Rigorous proof that displacement current between ideal plates identically equals conduction current in the wire.',
    category: 'Displacement Current'
  },
  {
    id: 'em-speed-vacuum',
    name: 'Speed of Light in Vacuum',
    latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 2.998 \\times 10^8\\text{ m/s}',
    description: "Fundamental vacuum wave speed determined by universal electric and magnetic constants.",
    category: 'Wave Kinematics'
  },
  {
    id: 'em-speed-medium',
    name: 'Speed of EM Wave in Non-Magnetic Dielectric',
    latex: 'v = \\frac{1}{\\sqrt{\\mu \\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}} \\approx \\frac{c}{\\sqrt{\\varepsilon_r}} = \\frac{c}{n}',
    description: 'Wave propagation speed in a linear, isotropic, non-magnetic material with refractive index n.',
    category: 'Wave Kinematics'
  },
  {
    id: 'field-amplitude-ratio',
    name: 'Electric to Magnetic Amplitude Ratio',
    latex: '\\frac{E_0}{B_0} = \\frac{E(x,t)}{B(x,t)} = c',
    description: 'Ratio of instantaneous corresponding electric and magnetic field magnitudes in an ideal plane wave in vacuum.',
    category: 'Wave Kinematics'
  },
  {
    id: 'transverse-cross-product',
    name: 'Poynting Vector & Propagation Direction',
    latex: '\\hat{k} = \\hat{E} \\times \\hat{B}, \\quad \\vec{S} = \\frac{1}{\\mu_0} (\\vec{E} \\times \\vec{B})',
    description: 'Unit propagation direction vector k is given by the cross product of the mutually perpendicular E and B fields.',
    category: 'Wave Kinematics'
  },
  {
    id: 'electric-energy-density',
    name: 'Instantaneous Electric Energy Density',
    latex: 'u_E = \\frac{1}{2} \\varepsilon_0 E^2',
    description: 'Electrostatic potential energy stored per unit volume in the oscillating electric field.',
    category: 'Energy & Momentum'
  },
  {
    id: 'magnetic-energy-density',
    name: 'Instantaneous Magnetic Energy Density',
    latex: 'u_B = \\frac{B^2}{2\\mu_0}',
    description: 'Magnetic energy stored per unit volume in the oscillating magnetic field.',
    category: 'Energy & Momentum'
  },
  {
    id: 'energy-equipartition',
    name: 'EM Wave Energy Equipartition',
    latex: 'u_E = u_B \\implies u_{\\text{total}} = \\varepsilon_0 E^2 = \\frac{B^2}{\\mu_0}',
    description: 'In an electromagnetic wave in vacuum, energy is equally divided between electric and magnetic fields at every point.',
    category: 'Energy & Momentum'
  },
  {
    id: 'average-energy-density',
    name: 'Time-Average Total Energy Density',
    latex: '\\langle u \\rangle = \\frac{1}{2} \\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2',
    description: 'Average energy density over an oscillation cycle expressed in terms of peak or RMS field amplitudes.',
    category: 'Energy & Momentum'
  },
  {
    id: 'average-intensity',
    name: 'Average Wave Intensity (Poynting Flux)',
    latex: 'I = \\langle S \\rangle = c \\langle u \\rangle = \\frac{1}{2} \\varepsilon_0 c E_0^2 = \\frac{c B_0^2}{2\\mu_0} = \\varepsilon_0 c E_{\\text{rms}}^2',
    description: 'Average energy crossing unit area per second normal to the direction of propagation.',
    category: 'Energy & Momentum'
  },
  {
    id: 'radiation-pressure',
    name: 'Radiation Pressure on Surfaces',
    latex: 'P_{\\text{rad}} = \\frac{I}{c}\\text{ (Total Absorption)}, \\quad P_{\\text{rad}} = \\frac{2I}{c}\\text{ (Total Reflection)}',
    description: 'Mechanical pressure exerted by electromagnetic wave momentum transfer on completely absorbing vs reflecting surfaces.',
    category: 'Energy & Momentum'
  },
  {
    id: 'photon-energy',
    name: 'Planck–Einstein Photon Energy Relation',
    latex: 'E = hf = \\frac{hc}{\\lambda} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{\\lambda\\text{ (nm)}}',
    description: 'Quantum energy carried by a single photon of frequency f and wavelength λ.',
    category: 'Electromagnetic Spectrum'
  },
  {
    id: 'wave-relation',
    name: 'Universal Wave Relation in Vacuum',
    latex: 'c = f\\lambda \\iff \\lambda = \\frac{c}{f}',
    description: 'Strict inverse proportionality between wavelength and frequency for all electromagnetic radiation in vacuum.',
    category: 'Electromagnetic Spectrum'
  }
];

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    question: "A parallel plate capacitor with circular plates of radius R is being charged by a steady external conduction current I. What is the magnetic field inside the capacitor gap at a radial distance r < R from the central axis?",
    options: [
      "B = 0",
      "B = (μ₀ I r) / (2π R²)",
      "B = (μ₀ I) / (2π r)",
      "B = (μ₀ I R) / (2π r²)"
    ],
    correctIndex: 1,
    explanation: "Inside the capacitor gap, the total displacement current is Id = I. Through an Amperian loop of radius r < R, the enclosed displacement current is Id,enc = Id · (πr² / πR²) = I (r² / R²). By the Ampère-Maxwell law: ∮ B · dl = B(2πr) = μ₀ Id,enc = μ₀ I (r² / R²), which yields B = (μ₀ I r) / (2π R²). The magnetic field grows linearly from zero at the center to a maximum at r = R.",
    topic: "Displacement Current"
  },
  {
    id: 'q2',
    question: "A plane electromagnetic wave travelling in vacuum along the +x direction has its electric field oscillating along the +y axis: E(x,t) = 90 sin(kx - ωt) ĵ V/m. Which expression correctly describes the associated magnetic field vector?",
    options: [
      "B(x,t) = 3.0 × 10⁻⁷ sin(kx - ωt) k̂ T",
      "B(x,t) = -3.0 × 10⁻⁷ sin(kx - ωt) k̂ T",
      "B(x,t) = 3.0 × 10⁻⁷ cos(kx - ωt) k̂ T",
      "B(x,t) = 2.7 × 10¹⁰ sin(kx - ωt) ĵ T"
    ],
    correctIndex: 0,
    explanation: "The amplitude is B₀ = E₀ / c = (90 V/m) / (3.0 × 10⁸ m/s) = 3.0 × 10⁻⁷ T. Propagation direction is +î, electric field is +ĵ. Since propagation direction is Ê × B̂ = î, and ĵ × k̂ = î, the magnetic field must oscillate along the positive z-axis (+k̂). In vacuum, E and B are strictly in phase, so B(x,t) = 3.0 × 10⁻⁷ sin(kx - ωt) k̂ T.",
    topic: "Electromagnetic Waves"
  },
  {
    id: 'q3',
    question: "An electromagnetic wave in vacuum has an RMS electric field of E_rms = 720 V/m. What is the average intensity (I) of this wave?",
    options: [
      "688 W/m²",
      "1377 W/m²",
      "2754 W/m²",
      "344 W/m²"
    ],
    correctIndex: 1,
    explanation: "Average wave intensity is given by I = ε₀ c E_rms². Substituting ε₀ = 8.854 × 10⁻¹² F/m, c = 3.0 × 10⁸ m/s, and E_rms = 720 V/m: I = (8.854 × 10⁻¹²)(3.0 × 10⁸)(720)² = 2.6562 × 10⁻³ × 518400 ≈ 1377 W/m².",
    topic: "Wave Energy & Poynting Vector"
  },
  {
    id: 'q4',
    question: "Which of the following correctly arranges the given electromagnetic waves in order of INCREASING frequency (and therefore INCREASING photon energy)?",
    options: [
      "Microwaves < Infrared < Yellow Light < Ultraviolet < X-rays",
      "Radio waves < Infrared < Microwaves < Ultraviolet < Gamma rays",
      "X-rays < Ultraviolet < Blue Light < Infrared < Microwaves",
      "Gamma rays < X-rays < Ultraviolet < Visible light < Radio waves"
    ],
    correctIndex: 0,
    explanation: "In order of increasing frequency: Radio waves < Microwaves < Infrared < Visible light (Red to Violet) < Ultraviolet < X-rays < Gamma rays. Thus, Microwaves < Infrared < Yellow Light < Ultraviolet < X-rays is strictly increasing.",
    topic: "Electromagnetic Spectrum"
  },
  {
    id: 'q5',
    question: "A beam of light of power 30 W is incident perpendicularly on a perfectly reflecting mirror surface. What is the total force exerted by radiation pressure on the mirror?",
    options: [
      "1.0 × 10⁻⁷ N",
      "2.0 × 10⁻⁷ N",
      "9.0 × 10⁹ N",
      "0 N"
    ],
    correctIndex: 1,
    explanation: "On a perfectly reflecting surface, photons bounce back with reversed momentum, so Δp = 2E/c per photon. The total radiation force is F = 2P / c, where P = 30 W is the power. Thus F = (2 × 30 W) / (3.0 × 10⁸ m/s) = 60 / (3.0 × 10⁸) = 2.0 × 10⁻⁷ N.",
    topic: "Radiation Pressure"
  }
];
