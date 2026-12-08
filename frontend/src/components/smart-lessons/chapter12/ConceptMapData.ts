/**
 * IISER SmartPrep — Chapter 12 Kinetic Theory
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 7 Core Syllabus Modules covering:
 * 1. Molecular nature of matter (atoms, molecules, Avogadro, number density, intermolecular separation, Brownian motion)
 * 2. Behaviour of gases & gas laws (Boyle, Charles, Gay-Lussac, Avogadro, PV = nRT = N kB T, real gas limits)
 * 3. Kinetic theory of an ideal gas (KTG postulates, wall collision impulse, P = (1/3)ρ v_rms² = (2/3)E_V, kinetic temperature)
 * 4. Molecular speeds & kinetic energy (v_mp, v_avg, v_rms triad, Maxwell-Boltzmann distribution, atmospheric retention)
 * 5. Law of equipartition of energy (degrees of freedom f, (1/2)kB T per quadratic mode, internal energy U = (f/2)nRT)
 * 6. Specific heat capacities of gases (Cv = (f/2)R, Cp = (f/2+1)R, Mayer's Cp - Cv = R, adiabatic index γ, gas mixtures)
 * 7. Mean free path & collisions (collision cylinder, Clausius √2 correction, λ = 1/(√2 n π d²), collision frequency ν, relaxation time)
 * 
 * High-yield formulas, physical derivations, exam traps, active recall, and micro-numericals.
 */

/* ── Type Definitions ─────────────────────────────────────────────────────── */

export type Difficulty = 'foundation' | 'application' | 'challenge';

export interface RecallItem {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: Difficulty;
  conceptId?: string;
}

export interface NumericalExample {
  id: string;
  moduleId: string;
  title: string;
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
  insight: string;
}

export interface ExamTrapItem {
  id: number;
  misconception: string;
  correction: string;
  example?: string;
  reason: string;
}

export interface MasterFormulaItem {
  name: string;
  formulaLatex: string;
  condition: string;
  notes: string;
  category:
    | 'Molecular Foundations & Gas Laws'
    | 'Kinetic Pressure & Temperature'
    | 'Maxwell Speeds & Equipartition'
    | 'Specific Heats & Mean Free Path';
}

export interface MicroDetail {
  keyIdea: string;
  formula?: string;
  formulaLabel?: string;
  example?: string;
  examTrap?: string;
  recallQuestion: string;
  recallAnswer: string;
  isHighYield?: boolean;
  specialType?:
    | 'kinetic_pressure'
    | 'maxwell_speeds'
    | 'mean_free_path'
    | 'interactive_maxwell'
    | 'interactive_mean_free_path';
}

export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  baseUnitExpression?: string;
  memoryCue: string;
  hasTrap?: boolean;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  detail: MicroDetail;
  children?: ConceptChildBranch[];
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface StreamData {
  id: 'stream_a' | 'stream_b';
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  pedagogicalRole: string;
  moduleIds: string[];
}

export interface CrossConceptLink {
  id: string;
  sourceId: string;
  targetId: string;
  sourceModuleId: string;
  targetModuleId: string;
  label: string;
  relationship: string;
  significance: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  topic: string;
  prompt: string;
  hint: string;
  solution: string;
  conceptRef: string;
}

/* ── Two Learning Streams ─────────────────────────────────────────────────── */

export const STREAM_A: StreamData = {
  id: 'stream_a',
  title: 'Molecular Foundations, Gas Laws & Kinetic Pressure',
  subtitle: 'Microscopic Constitution, Equation of State & Container-Wall Collisions',
  description:
    'Establishes the atomic constitution of matter, empirical gas laws, the ideal gas equation of state PV = nRT, and the rigorous momentum impulse derivation of gas pressure P = ⅓ ρ v_rms².',
  accentColor: '#06B6D4',
  pedagogicalRole: 'Foundational Molecular Mechanics & Pressure Derivations',
  moduleIds: ['m1', 'm2', 'm3']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Molecular Speeds, Equipartition & Transport Phenomena',
  subtitle: 'Maxwell Distribution, Thermal Energy Partition & Mean Free Path Collisions',
  description:
    'Analyzes molecular velocity distributions (v_mp, v_avg, v_rms), the equipartition theorem, specific heats of gases and mixtures, and collision dynamics with mean free path λ.',
  accentColor: '#10B981',
  pedagogicalRole: 'Statistical Distributions, Molecular Energetics & Collisions',
  moduleIds: ['m4', 'm5', 'm6', 'm7']
};

/* ── 7 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Molecular Nature of Matter ────────────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Molecular Nature of Matter — Atomic Scales and Intermolecular Forces',
    shortTitle: 'Molecular Nature',
    conceptCue: 'Atoms, Avogadro constant, number density n = N/V, intermolecular separation, and Brownian motion',
    color: 'cyan',
    iconName: 'Sparkles',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Gas Expansion Transition',
      description: 'When intermolecular separations exceed molecular diameters by an order of magnitude, matter behaves as an ideal gas'
    },
    concepts: [
      {
        id: 'c_molecular_constitution',
        code: 'MN.01',
        title: 'Molecular Scales, Avogadro & Number Density',
        shortCue: 'n = N/V = ρN_A / M; d_sep = n^(-1/3) ≈ 3 nm',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'All matter is composed of discrete atoms and molecules with sizes on the order of 1 Å to 3 Å (0.1–0.3 nm). The Avogadro constant N_A = 6.022 × 10²³ mol⁻¹ connects macroscopic mass to atomic quantities. Number density n = N/V = (ρ N_A)/M. In gases at STP, n ≈ 2.7 × 10²⁵ m⁻³ (Loschmidt constant), giving an average intermolecular separation of d_sep = n^(-1/3) ≈ 3.3 nm (~10× the molecular diameter).',
          formula: 'n = \\frac{N}{V} = \\frac{\\rho N_A}{M} = \\frac{P}{k_B T}, \\quad d_{\\text{sep}} = n^{-1/3}',
          formulaLabel: 'Molecular Number Density & Separation',
          example:
            'In liquids and solids, d_sep ≈ 0.3 nm (molecules touch). In gases at STP, d_sep ≈ 3.3 nm, so gas molecules spend >99.9% of the volume as empty space!',
          examTrap:
            'Do not confuse molecular diameter d (~0.3 nm) with mean intermolecular separation d_sep (~3.3 nm). In gases, d_sep is an order of magnitude larger than d.',
          recallQuestion:
            'By what factor does the average intermolecular distance in a gas at STP exceed the molecular diameter?',
          recallAnswer:
            'By approximately a factor of 10 (mean separation ~3.3 nm vs molecular diameter ~0.3 nm).',
          isHighYield: true
        }
      },
      {
        id: 'c_intermolecular_forces',
        code: 'MN.02',
        title: 'Intermolecular Potential & Brownian Motion',
        shortCue: 'Repulsion at r < r₀; Attraction at r > r₀; Brownian collisions',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'Intermolecular potential energy U(r) exhibits a steep repulsive wall for r < r₀ (Pauli exclusion) and attractive van der Waals tail for r > r₀ (dipole-dipole interactions), with equilibrium minimum at r₀ ≈ 2–3 Å. Brownian motion is the continuous, erratic random motion of microscopic suspended pollen/smoke particles caused by unbalanced, asymmetric molecular bombardment from surrounding fluid molecules, providing direct experimental evidence of thermal molecular agitation.',
          formulaLabel: 'Molecular Force Balance',
          example:
            'Robert Brown observed pollen grains jiggling randomly in water; Jean Perrin used Einstein’s Brownian motion equation to measure Avogadro’s constant experimentally.',
          recallQuestion:
            'What physical phenomenon provided the first direct, visual experimental confirmation of molecular kinetic agitation?',
          recallAnswer:
            'Brownian motion: the perpetual irregular random jiggling of microscopic suspended particles driven by thermal collisions with fluid molecules.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Behaviour of Gases & Gas Laws ─────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Behaviour of Gases — Gas Laws and Equation of State',
    shortTitle: 'Gas Behaviour',
    conceptCue: 'Boyle, Charles, Gay-Lussac, Avogadro, PV = nRT = N kB T, and real gas limits',
    color: 'amber',
    iconName: 'Wind',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Kinetic Synthesis',
      description: 'Macroscopic gas laws are explained microscopically by deriving pressure from molecular collisions'
    },
    concepts: [
      {
        id: 'c_gas_laws_deduction',
        code: 'BG.01',
        title: 'Macroscopic Gas Laws & Ideal Equation of State',
        shortCue: 'PV = nRT = N k_B T; Universal Gas Constant R = 8.314 J/(mol·K)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Combining Boyle's law (P ∝ 1/V at const T), Charles's law (V ∝ T at const P), Gay-Lussac's law (P ∝ T at const V), and Avogadro's hypothesis (V ∝ n at const P, T) yields the universal ideal gas state equation: PV = nRT = N k_B T. Here R = 8.314 J/(mol·K) and Boltzmann constant k_B = R/N_A = 1.381 × 10⁻²³ J/K.",
          formula: 'P V = n R T = N k_B T, \\quad \\rho = \\frac{P M}{R T}',
          formulaLabel: 'Universal Ideal Gas Equation of State',
          example:
            'At STP (P = 1.013 × 10⁵ Pa, T = 273.15 K), 1 mole of any ideal gas occupies V = nRT/P = 22.414 L.',
          examTrap:
            'In all thermodynamic gas law calculations, temperature T must ALWAYS be in Kelvin! Using Celsius directly is the most common numerical calculation error.',
          recallQuestion:
            'What is the physical connection between the universal gas constant R and the Boltzmann constant k_B?',
          recallAnswer:
            'The Boltzmann constant k_B is simply the gas constant per molecule: k_B = R / N_A.',
          isHighYield: true
        }
      },
      {
        id: 'c_real_gas_deviations',
        code: 'BG.02',
        title: 'Real Gas Deviations & Compressibility Factor Z',
        shortCue: 'Z = PV / (nRT); Ideal limit at P → 0 and T ≫ T_c',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Real gases deviate from ideal behavior because real molecules have finite non-zero volume (excluded volume b) and exert attractive forces on one another (intermolecular attraction a). The compressibility factor is Z = PV / (nRT). For an ideal gas, Z = 1 at all pressures. For real gases, at low pressure Z < 1 (attraction dominates), while at very high pressure Z > 1 (molecular repulsion/volume dominates). Real gases approach Z = 1 as P → 0 and T ≫ T_c.',
          formula: 'Z = \\frac{P V}{n R T}, \\quad \\lim_{P \\to 0} Z = 1',
          formulaLabel: 'Compressibility Factor Equation',
          example:
            'At the Boyle temperature T_B = a / (R b), attractive and repulsive effects balance, and the real gas obeys the ideal gas law over a wide pressure range.',
          examTrap:
            'Do not assume high pressure makes a gas more ideal. High pressure forces molecules closer together, magnifying finite volume and van der Waals attraction.',
          recallQuestion:
            'Under what thermodynamic conditions does a real gas obey the ideal gas equation PV = nRT most accurately?',
          recallAnswer:
            'At low pressure (P → 0) and high temperature (T ≫ T_c), where molecular volume is negligible and rapid kinetic speeds overcome intermolecular attraction.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 03: Kinetic Theory of an Ideal Gas ────────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Kinetic Theory of an Ideal Gas — Microscopic Pressure Derivation',
    shortTitle: 'Kinetic Pressure',
    conceptCue: 'KTG postulates, momentum impulse Δp = 2mv_x, P = ⅓ ρ v_rms², and kinetic temperature link ⟨E_k⟩ = 3/2 k_B T',
    color: 'cyan',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Statistical Distribution Transition',
      description: 'Because individual molecular speeds vary across a statistical ensemble, Maxwell-Boltzmann velocity distributions describe the population'
    },
    concepts: [
      {
        id: 'c_ktg_postulates_impulse',
        code: 'KP.01',
        title: 'Postulates of KTG & Elastic Wall Collisions',
        shortCue: 'Point masses, elastic collisions, zero potential energy',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Postulates of the Kinetic Theory of Gases: (1) A gas consists of an enormous number of identical, point-like molecules in continuous random chaotic motion; (2) Molecular size is negligible compared to intermolecular distance; (3) Molecules exert zero force except during collisions; (4) Collisions with container walls and each other are perfectly elastic (kinetic energy and momentum conserved); (5) Collision duration is negligible compared to time between collisions; (6) Velocity distribution is isotropic: ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = ⅓ v_rms².',
          formula: '\\langle v_x^2 \\rangle = \\langle v_y^2 \\rangle = \\langle v_z^2 \\rangle = \\frac{1}{3} v_{\\text{rms}}^2',
          formulaLabel: 'Isotropic Velocity Equipartition',
          example:
            'When a molecule of mass m moving with velocity +v_x strikes a perpendicular wall elastically, it rebounds with -v_x. The momentum imparted to the wall is Δp = m v_x - (-m v_x) = 2 m v_x.',
          examTrap:
            'The momentum transferred to the wall per collision is 2 m v_x, NOT m v_x! Forgetting the factor of 2 in elastic rebounds is a chronic derivation error.',
          recallQuestion:
            'Why is the mean square velocity in any single direction equal to one-third of the total mean square speed?',
          recallAnswer:
            'Because molecular motion in 3D space is completely isotropic (unbiased in x, y, and z): v² = v_x² + v_y² + v_z² and ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = ⅓ v_rms².',
          isHighYield: true
        }
      },
      {
        id: 'c_kinetic_pressure_temp',
        code: 'KP.02',
        title: 'Master Kinetic Pressure Equation & Temperature Link',
        shortCue: 'P = ⅓ ρ v_rms² = ⅔ E_V; ⟨E_k⟩ = 3/2 k_B T',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Summing the momentum impulses of all molecules striking wall area A per unit time yields the master kinetic pressure equation: P = ⅓ n m v_rms² = ⅓ ρ v_rms². Multiplying by volume V gives PV = ⅔ N (½ m v_rms²) = ⅔ E_k. Comparing with PV = N k_B T reveals the kinetic definition of temperature: average translational kinetic energy per molecule is ⟨E_k⟩ = ½ m v_rms² = 3/2 k_B T.',
          formula: 'P = \\frac{1}{3} \\rho v_{\\text{rms}}^2 = \\frac{2}{3} E_V, \\quad \\langle E_k \\rangle = \\frac{1}{2} m v_{\\text{rms}}^2 = \\frac{3}{2} k_B T',
          formulaLabel: 'Master Kinetic Pressure & Temperature Equations',
          example:
            'At T = 300 K, the average translational kinetic energy of ANY ideal gas molecule (whether light Hydrogen or heavy Xenon) is identically ⟨E_k⟩ = (3/2)(1.38 × 10⁻²³)(300) = 6.21 × 10⁻²¹ J ≈ 0.039 eV.',
          examTrap:
            'Average kinetic energy ⟨E_k⟩ = (3/2) k_B T depends EXCLUSIVELY on temperature T! It is completely independent of molecular mass, chemical identity, or pressure.',
          recallQuestion:
            'If a container holds a mixture of helium and oxygen in thermal equilibrium at 300 K, which molecules have higher average translational kinetic energy?',
          recallAnswer:
            'Both have the EXACT same average translational kinetic energy: ⟨E_k⟩ = (3/2) k_B T, independent of mass (though Helium molecules move much faster).',
          isHighYield: true,
          specialType: 'kinetic_pressure'
        }
      }
    ]
  },

  /* ── Module 04: Molecular Speeds & Kinetic Energy ─────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: 'Molecular Speeds — RMS, Average, Most Probable & Maxwell Distribution',
    shortTitle: 'Molecular Speeds',
    conceptCue: 'v_mp < v_avg < v_rms triad, Maxwell-Boltzmann velocity distribution, and atmospheric retention',
    color: 'amber',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Energy Partition Transition',
      description: 'Translational speeds represent only 3 degrees of freedom; rotational and vibrational motions store additional internal energy'
    },
    concepts: [
      {
        id: 'c_speed_hierarchy_triad',
        code: 'MS.01',
        title: 'The Molecular Speed Triad: v_mp, v_avg, and v_rms',
        shortCue: 'v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.128 : 1.225',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Three characteristic molecular speeds characterize the Maxwell-Boltzmann distribution: (1) Most probable speed v_mp = √(2RT/M) = √(2k_B T/m) (the peak of f(v)); (2) Average speed v_avg = √(8RT/(πM)) = √(8k_B T/(πm)); (3) Root-mean-square speed v_rms = √(3RT/M) = √(3k_B T/m) (governs kinetic energy and pressure). The universal speed hierarchy is always: v_mp < v_avg < v_rms in the exact ratio √2 : √(8/π) : √3 ≈ 1.414 : 1.596 : 1.732.',
          formula: 'v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}',
          formulaLabel: 'Molecular Speed Triad Formulas',
          example:
            'For Nitrogen gas (N₂, M = 28 g/mol) at 300 K: v_mp = 422 m/s, v_avg = 476 m/s, and v_rms = 517 m/s.',
          examTrap:
            'All three speeds scale proportionally with √(T / M). At a given temperature, lighter molecules move faster (e.g. v_H₂ = 4 × v_O₂). Never forget to convert molar mass M to kg/mol!',
          recallQuestion:
            'What is the exact numerical ratio between most probable speed, average speed, and RMS speed in an ideal gas?',
          recallAnswer:
            'v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1.000 : 1.128 : 1.225.',
          isHighYield: true,
          specialType: 'maxwell_speeds'
        }
      },
      {
        id: 'c_maxwell_distribution',
        code: 'MS.02',
        title: 'Maxwell-Boltzmann Speed Distribution & Planetary Escape',
        shortCue: 'f(v) ∝ v² e^(-Mv²/(2RT)); Peak shifts right & flattens as T ↑',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The Maxwell-Boltzmann distribution gives the probability density of molecules having speed v: f(v) = 4π (m/(2π k_B T))^(3/2) v² exp(-m v² / (2 k_B T)). As temperature increases, the peak shifts to higher speeds (v_mp ∝ √T) and flattens out, keeping the total area ∫ f(v) dv = 1 normalized. In planetary atmospheres, if a gas’s v_rms exceeds ~15–20% of the planetary escape velocity v_e, the high-speed Maxwellian tail escapes into space over geological time. This explains why Earth retained N₂ and O₂ but lost H₂ and He, and why the Moon has no atmosphere.',
          formula: 'f(v) = 4\\pi \\left( \\frac{M}{2\\pi R T} \\right)^{3/2} v^2 \\exp\\left( -\\frac{M v^2}{2 R T} \\right)',
          formulaLabel: 'Maxwell-Boltzmann Distribution Function',
          example:
            'The Moon’s escape velocity is v_e ≈ 2.38 km/s. At daytime temperatures (~400 K), v_rms for gases exceeds (1/6) v_e, allowing all gases to escape into space.',
          examTrap:
            'Increasing temperature broadens and lowers the peak of f(v), but the total area under the curve ALWAYS equals 1 (conservation of probability).',
          recallQuestion:
            'Why does Earth’s atmosphere contain virtually no free hydrogen or helium gas, despite being the most abundant elements in the universe?',
          recallAnswer:
            'Because light gases (H₂, He) have small molar masses, so their v_rms is high enough that molecules in the high-speed tail of the Maxwell distribution continually exceed Earth’s escape velocity (~11.2 km/s) and escape into space.',
          isHighYield: true,
          specialType: 'interactive_maxwell'
        }
      }
    ]
  },

  /* ── Module 05: Law of Equipartition of Energy ────────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Law of Equipartition of Energy — Degrees of Freedom and Internal Energy',
    shortTitle: 'Equipartition Law',
    conceptCue: 'Degrees of freedom f, (1/2)kB T per quadratic term, total internal energy U = (f/2)nRT, and quantum freezing',
    color: 'emerald',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Caloric Capacity Link',
      description: 'Differentiating internal energy with respect to temperature gives the molar specific heats C_v and C_p'
    },
    concepts: [
      {
        id: 'c_degrees_of_freedom',
        code: 'EQ.01',
        title: 'Degrees of Freedom: Translational, Rotational & Vibrational',
        shortCue: 'Mono: f=3; Diatomic rigid: f=5; Polyatomic: f=6',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Degrees of freedom f is the number of independent coordinates or quadratic terms required to completely specify the position and energy state of a molecule: (1) Monoatomic gas (He, Ne, Ar): 3 translational modes (f = 3); (2) Diatomic gas at room temperature (O₂, N₂, HCl): 3 translational + 2 rotational modes (f = 5, rotation about the internuclear axis has negligible moment of inertia); (3) Polyatomic non-linear gas (H₂O, NH₃, CH₄): 3 translational + 3 rotational modes (f = 6); (4) At elevated temperatures, vibrational modes unfreeze, contributing 2 additional degrees of freedom (1 kinetic + 1 potential) per vibrational mode.',
          formulaLabel: 'Degrees of Freedom Breakdown',
          example:
            'A diatomic molecule at room temperature: f = 3 (trans) + 2 (rot) = 5. At high temperature (>1000 K), 1 vibrational mode unfreezes, giving f = 5 + 2 = 7.',
          examTrap:
            'Each vibrational mode contributes TWO degrees of freedom (one kinetic energy term ½mv² and one potential energy term ½kx²), adding a total of 2 × (½ k_B T) = k_B T to molecular energy!',
          recallQuestion:
            'Why does a diatomic molecule have only 2 rotational degrees of freedom instead of 3?',
          recallAnswer:
            'Because the moment of inertia about the internuclear bond axis is negligibly small (atomic nuclei are point-like), requiring quantum energies far too high to excite rotation about that axis at ordinary temperatures.',
          isHighYield: true
        }
      },
      {
        id: 'c_equipartition_internal_energy',
        code: 'EQ.02',
        title: 'Equipartition Theorem & Total Internal Energy',
        shortCue: 'E = ½ k_B T per quadratic mode; U = (f/2) n R T',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The Law of Equipartition of Energy states that in thermal equilibrium at temperature T, the total internal energy is shared equally among all active quadratic degrees of freedom, each possessing an average energy of ½ k_B T per molecule, or ½ R T per mole. For a gas with f degrees of freedom, total internal energy is U = (f/2) N k_B T = (f/2) n R T.',
          formula: 'U = \\frac{f}{2} n R T = \\frac{f}{2} N k_B T',
          formulaLabel: 'Total Internal Energy from Equipartition',
          example:
            'For 2 moles of nitrogen (f = 5) at 300 K: U = (5/2) · 2 · 8.314 · 300 ≈ 12,471 J.',
          examTrap:
            'Equipartition is a classical theorem. Quantum mechanics "freezes out" rotational and vibrational modes at lower temperatures when thermal energy k_B T is smaller than the quantum level spacing ℏω.',
          recallQuestion:
            'What is the average thermal energy associated with ONE mole of a gas with f degrees of freedom at temperature T?',
          recallAnswer:
            'U_molar = (f / 2) R T.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Specific Heat Capacities of Gases ─────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Specific Heat Capacities of Gases — C_v, C_p, Gamma and Mixtures',
    shortTitle: 'Specific Heats',
    conceptCue: 'C_v = (f/2)R, C_p = (f/2+1)R, Mayer’s relation C_p - C_v = R, and Dulong-Petit solid law',
    color: 'amber',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Collision Kinetics Transition',
      description: 'Energy transfer and thermal transport within a gas occur through molecular collisions characterized by the mean free path'
    },
    concepts: [
      {
        id: 'c_molar_capacities_mayer',
        code: 'SC.01',
        title: 'Molar Heat Capacities C_v, C_p & Adiabatic Ratio γ',
        shortCue: 'C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'From internal energy U = (f/2)nRT, molar heat capacity at constant volume is C_v = dU/dT = (f/2) R. Molar heat capacity at constant pressure is C_p = C_v + R = (f/2 + 1) R. The adiabatic ratio is γ = C_p / C_v = 1 + 2/f. Values: Monoatomic (f=3, C_v=1.5R, C_p=2.5R, γ=1.67); Diatomic rigid (f=5, C_v=2.5R, C_p=3.5R, γ=1.40); Polyatomic non-linear (f=6, C_v=3R, C_p=4R, γ=1.33).',
          formula: 'C_v = \\frac{f}{2} R, \\quad C_p = \\left( \\frac{f}{2} + 1 \\right) R, \\quad \\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f}',
          formulaLabel: 'Molar Heat Capacities & Gamma Equations',
          example:
            'For monoatomic argon (γ = 5/3), adiabatic expansions cool the gas much more sharply than for polyatomic methane (γ = 4/3).',
          examTrap:
            'For a gas of unknown atomicity, if γ is given, the degrees of freedom can be directly calculated: f = 2 / (γ - 1).',
          recallQuestion:
            'If a gas has an adiabatic index γ = 1.40, what are its degrees of freedom f and atomicity?',
          recallAnswer:
            'f = 2 / (1.40 - 1) = 2 / 0.4 = 5, which corresponds to a rigid diatomic gas.',
          isHighYield: true
        }
      },
      {
        id: 'c_mixtures_dulong_petit',
        code: 'SC.02',
        title: 'Gas Mixtures & Dulong-Petit Law for Solids',
        shortCue: 'C_v,mix = Σn_i C_vi / Σn_i; C_m,solid ≈ 3R',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a non-reacting mixture of n₁ moles of gas 1 (C_v1, γ₁) and n₂ moles of gas 2 (C_v2, γ₂): total internal energy is U_mix = n₁ C_v1 T + n₂ C_v2 T, giving C_v,mix = (n₁ C_v1 + n₂ C_v2) / (n₁ + n₂) and C_p,mix = C_v,mix + R. The mixture adiabatic ratio is γ_mix = C_p,mix / C_v,mix. For elemental solids, each atom in the 3D crystal lattice vibrates with 3 kinetic + 3 potential modes (f = 6), giving the Dulong-Petit law: molar heat capacity C_m ≈ 3R ≈ 24.9 J/(mol·K).',
          formula: 'C_{v,\\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\gamma_{\\text{mix}} = \\frac{C_{p,\\text{mix}}}{C_{v,\\text{mix}}}, \\quad C_{m,\\text{solid}} \\approx 3 R',
          formulaLabel: 'Gas Mixtures & Dulong-Petit Solid Law',
          example:
            'Mixing 1 mole of monoatomic He (C_v = 1.5R) with 1 mole of diatomic N₂ (C_v = 2.5R): C_v,mix = (1.5R + 2.5R)/2 = 2.0R, and γ_mix = 3.0R / 2.0R = 1.50.',
          examTrap:
            'γ_mix is NOT the simple average of γ₁ and γ₂! Always compute C_v,mix and C_p,mix first, then take the ratio γ_mix = C_p,mix / C_v,mix.',
          recallQuestion:
            'Why does the Dulong-Petit law predict that 1 mole of solid lead and 1 mole of solid aluminum have nearly identical heat capacities (~3R), despite aluminum being far lighter?',
          recallAnswer:
            'Because heat capacity in solids depends on the number of vibrating lattice atoms (N_A atoms per mole), not on atomic mass: each atom has 6 quadratic energy terms, giving (6/2)R = 3R.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: Mean Free Path & Molecular Collisions ─────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Mean Free Path & Molecular Collisions — Transport Dynamics',
    shortTitle: 'Mean Free Path',
    conceptCue: 'Collision cylinder, Clausius factor √2, λ = 1/(√2 n π d²), collision frequency ν, and pressure/temperature scaling',
    color: 'emerald',
    iconName: 'Compass',
    concepts: [
      {
        id: 'c_mean_free_path_derivation',
        code: 'MF.01',
        title: 'Mean Free Path & The Clausius √2 Factor',
        shortCue: 'λ = 1 / (√2 n π d²) = k_B T / (√2 π d² P)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Mean free path λ is the average distance traversed by a molecule between two successive collisions. A molecule of diameter d sweeping out volume π d² v Δt would have λ_0 = 1 / (n π d²) if all other molecules were stationary. Accounting for the Maxwellian relative velocity of collision partners (v_rel = √2 v_avg) introduces the Clausius correction factor of √2: λ = 1 / (√2 n π d²) = k_B T / (√2 π d² P).',
          formula: '\\lambda = \\frac{1}{\\sqrt{2} n \\pi d^2} = \\frac{k_B T}{\\sqrt{2} \\pi d^2 P}',
          formulaLabel: 'Mean Free Path Master Formula',
          example:
            'For air at STP (P = 1 atm, T = 300 K, d ≈ 0.3 nm): λ ≈ 70 nm, which is ~200 times the molecular diameter.',
          examTrap:
            'In a sealed rigid container of constant volume (isochoric heating), as temperature T increases, pressure P increases proportionally (P ∝ T), so n = N/V = const and mean free path λ remains STRICTLY CONSTANT!',
          recallQuestion:
            'What happens to the mean free path λ of an ideal gas when it is heated at constant volume?',
          recallAnswer:
            'It remains completely constant (λ = const), because number density n = N/V is fixed, and λ depends exclusively on number density and molecular diameter.',
          isHighYield: true,
          specialType: 'mean_free_path'
        }
      },
      {
        id: 'c_collision_frequency_scaling',
        code: 'MF.02',
        title: 'Collision Frequency, Relaxation Time & Transport Phenomena',
        shortCue: 'ν = v_avg / λ = √2 π d² n v_avg; τ = 1/ν; Viscosity η ∝ √T',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Collision frequency ν is the number of collisions experienced by a single molecule per unit time: ν = v_avg / λ = √2 π d² n v_avg. The mean collision time (relaxation time) is τ = 1/ν. Molecular transport phenomena (viscosity η, thermal conductivity κ, diffusion D) arise from mean free path collisions: gas viscosity η = ⅓ ρ v_avg λ is INDEPENDENT of pressure at ordinary pressures, and increases with temperature as η ∝ √T (unlike liquids, where viscosity decreases with temperature!).',
          formula: '\\nu = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2} \\pi d^2 n v_{\\text{avg}}, \\quad \\tau = \\frac{1}{\\nu}, \\quad \\eta \\approx \\frac{1}{3} \\rho v_{\\text{avg}} \\lambda \\propto \\sqrt{T}',
          formulaLabel: 'Collision Frequency & Gas Viscosity Scaling',
          example:
            'Doubling the absolute temperature at constant volume increases v_avg by √2, so collision frequency increases by √2.',
          examTrap:
            'Gas viscosity η is independent of gas pressure! Higher pressure increases density ρ, but decreases mean free path λ by the exact same factor, cancelling out in η = ⅓ ρ v_avg λ.',
          recallQuestion:
            'Why does the viscosity of a gas increase with temperature, whereas the viscosity of a liquid decreases?',
          recallAnswer:
            'In gases, viscosity arises from momentum transport via thermal molecular velocity (v_avg ∝ √T); in liquids, viscosity is governed by cohesive intermolecular bonds that weaken as temperature rises.',
          isHighYield: true,
          specialType: 'interactive_mean_free_path'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Molecular Number Density',
    formulaLatex: 'n = \\frac{N}{V} = \\frac{\\rho N_A}{M} = \\frac{P}{k_B T}',
    condition: 'Uniform homogeneous fluid in thermodynamic equilibrium',
    notes: 'kB = 1.38 × 10⁻²³ J/K; M in kg/mol',
    category: 'Molecular Foundations & Gas Laws'
  },
  {
    name: 'Average Intermolecular Separation',
    formulaLatex: 'd_{\\text{sep}} = n^{-1/3} = \\left( \\frac{V}{N} \\right)^{1/3}',
    condition: 'Uniform spatial molecular distribution',
    notes: 'In air at STP, d_sep ≈ 3.3 nm (~10× molecular diameter)',
    category: 'Molecular Foundations & Gas Laws'
  },
  {
    name: 'Universal Ideal Gas Equation',
    formulaLatex: 'P V = n R T = N k_B T, \\quad \\rho = \\frac{P M}{R T}',
    condition: 'Low pressure P → 0, high temperature T ≫ T_c',
    notes: 'R = 8.314 J/(mol·K); T must strictly be in Kelvin',
    category: 'Molecular Foundations & Gas Laws'
  },
  {
    name: 'Master Kinetic Gas Pressure',
    formulaLatex: 'P = \\frac{1}{3} \\rho v_{\\text{rms}}^2 = \\frac{1}{3} n m v_{\\text{rms}}^2',
    condition: 'Ideal gas undergoing isotropic elastic wall collisions',
    notes: 'Derived from momentum impulse Δp = 2mv_x',
    category: 'Kinetic Pressure & Temperature'
  },
  {
    name: 'Pressure-Energy Density Relation',
    formulaLatex: 'P = \\frac{2}{3} E_V = \\frac{2}{3} \\left( \\frac{E_k}{V} \\right)',
    condition: 'Ideal gas (all energy is translational kinetic)',
    notes: 'Pressure equals ⅔ of translational kinetic energy density',
    category: 'Kinetic Pressure & Temperature'
  },
  {
    name: 'Molecular Translational Kinetic Energy',
    formulaLatex: '\\langle E_k \\rangle = \\frac{1}{2} m v_{\\text{rms}}^2 = \\frac{3}{2} k_B T',
    condition: 'Any ideal gas molecule at absolute temperature T',
    notes: 'Completely independent of molecular mass or pressure',
    category: 'Kinetic Pressure & Temperature'
  },
  {
    name: 'Molar Total Translational Energy',
    formulaLatex: 'E_{k,\\text{molar}} = \\frac{3}{2} R T',
    condition: 'One mole of any ideal gas',
    notes: 'At 300 K, E_k,molar ≈ 3741 J/mol',
    category: 'Kinetic Pressure & Temperature'
  },
  {
    name: 'Most Probable Molecular Speed',
    formulaLatex: 'v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}} = \\sqrt{\\frac{2k_B T}{m}}',
    condition: 'Peak of the Maxwell-Boltzmann distribution curve',
    notes: 'v_mp ≈ 1.414 √(RT/M)',
    category: 'Maxwell Speeds & Equipartition'
  },
  {
    name: 'Average Molecular Speed',
    formulaLatex: 'v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}} = \\sqrt{\\frac{8k_B T}{\\pi m}}',
    condition: 'Arithmetic mean of Maxwell distribution speeds',
    notes: 'v_avg ≈ 1.596 √(RT/M)',
    category: 'Maxwell Speeds & Equipartition'
  },
  {
    name: 'Root-Mean-Square Speed',
    formulaLatex: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m}}',
    condition: 'Governs gas pressure and kinetic energy',
    notes: 'v_rms ≈ 1.732 √(RT/M); Ratio v_mp : v_avg : v_rms = √2 : √(8/π) : √3',
    category: 'Maxwell Speeds & Equipartition'
  },
  {
    name: 'Total Internal Energy from Equipartition',
    formulaLatex: 'U = \\frac{f}{2} n R T = \\frac{f}{2} N k_B T',
    condition: 'Gas with f active quadratic degrees of freedom',
    notes: '½ kB T per quadratic term per molecule',
    category: 'Maxwell Speeds & Equipartition'
  },
  {
    name: 'Molar Heat Capacities Cv and Cp',
    formulaLatex: 'C_v = \\frac{f}{2} R, \\quad C_p = \\left( \\frac{f}{2} + 1 \\right) R, \\quad C_p - C_v = R',
    condition: 'Ideal gas with f active degrees of freedom',
    notes: 'Mayer relation C_p - C_v = R holds universally',
    category: 'Specific Heats & Mean Free Path'
  },
  {
    name: 'Adiabatic Ratio Gamma Formula',
    formulaLatex: '\\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f}',
    condition: 'Equipartition thermal equilibrium',
    notes: 'Mono: γ = 1.67; Diatomic: γ = 1.40; Polyatomic: γ = 1.33',
    category: 'Specific Heats & Mean Free Path'
  },
  {
    name: 'Gas Mixture Heat Capacity and Gamma',
    formulaLatex: 'C_{v,\\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\gamma_{\\text{mix}} = \\frac{C_{p,\\text{mix}}}{C_{v,\\text{mix}}}',
    condition: 'Non-reacting ideal gas mixture',
    notes: 'Never average γ directly; compute Cv,mix and Cp,mix first',
    category: 'Specific Heats & Mean Free Path'
  },
  {
    name: 'Mean Free Path Master Formula',
    formulaLatex: '\\lambda = \\frac{1}{\\sqrt{2} n \\pi d^2} = \\frac{k_B T}{\\sqrt{2} \\pi d^2 P}',
    condition: 'Hard spherical molecules of collision diameter d',
    notes: 'Factor √2 accounts for relative motion of collision targets',
    category: 'Specific Heats & Mean Free Path'
  },
  {
    name: 'Molecular Collision Frequency',
    formulaLatex: '\\nu = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2} \\pi d^2 n v_{\\text{avg}}, \\quad \\tau = \\frac{1}{\\nu}',
    condition: 'Collisions per molecule per unit time',
    notes: 'In air at STP, ν ≈ 7 × 10⁹ collisions per second',
    category: 'Specific Heats & Mean Free Path'
  }
];

/* ── 6 Cross-Concept Scientific Links ─────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_ktg_thermo_first_law',
    sourceId: 'c_equipartition_internal_energy',
    targetId: 'c_first_law_conservation',
    sourceModuleId: 'm5',
    targetModuleId: 'chapter11_m3',
    label: 'First Law of Thermodynamics (Ch 11)',
    relationship: 'Equipartition U = (f/2)nRT provides the microscopic molecular origin for state function internal energy ΔU',
    significance: 'Bridges Chapter 12 microscopic kinetic theory with Chapter 11 macroscopic First Law energy accounting.'
  },
  {
    id: 'link_rms_planetary_escape',
    sourceId: 'c_maxwell_distribution',
    targetId: 'c_escape_speed',
    sourceModuleId: 'm4',
    targetModuleId: 'chapter7_m7',
    label: 'Gravitational Escape Speed (Ch 7)',
    relationship: 'Atmospheric gas retention depends on the ratio of escape speed v_e = √(2GM/R) to thermal speed v_rms = √(3RT/M)',
    significance: 'Explains planetary atmosphere retention and evaporation using Chapter 7 gravitation and Chapter 12 kinetic theory.'
  },
  {
    id: 'link_mayer_gas_capacity',
    sourceId: 'c_molar_capacities_mayer',
    targetId: 'c_mayers_relation',
    sourceModuleId: 'm6',
    targetModuleId: 'chapter10_m5',
    label: 'Mayer Relation in Thermal Physics (Ch 10)',
    relationship: 'C_p - C_v = R derived from translational and rotational degrees of freedom f',
    significance: 'Unifies Chapter 10 empirical specific heat measurements with Chapter 12 molecular equipartition.'
  },
  {
    id: 'link_sound_speed_ktg',
    sourceId: 'c_speed_hierarchy_triad',
    targetId: 'c_speed_of_sound_laplace',
    sourceModuleId: 'm4',
    targetModuleId: 'chapter14_m1',
    label: 'Laplace Speed of Sound (Ch 14)',
    relationship: 'Speed of sound v_sound = √(γRT/M) is directly proportional to RMS molecular speed: v_sound = √(γ/3) v_rms',
    significance: 'Reveals that acoustic pressure waves cannot travel faster than the constituent gas molecules themselves.'
  },
  {
    id: 'link_pressure_fluid_momentum',
    sourceId: 'c_kinetic_pressure_temp',
    targetId: 'c_hydrostatic_pressure',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter9_m1',
    label: 'Fluid Statics Pressure (Ch 9)',
    relationship: 'Continuous hydrostatic pressure P = F/A in Chapter 9 emerges from discrete molecular collision momentum impulses',
    significance: 'Connects continuum fluid dynamics in Chapter 9 with particulate statistical physics in Chapter 12.'
  },
  {
    id: 'link_mean_free_path_viscosity',
    sourceId: 'c_collision_frequency_scaling',
    targetId: 'c_viscosity_shear_law',
    sourceModuleId: 'm7',
    targetModuleId: 'chapter9_m4',
    label: 'Newtonian Viscous Shear (Ch 9)',
    relationship: 'Gas shear viscosity η = ⅓ ρ v_avg λ explains momentum diffusion across fluid layers via molecular mean free paths',
    significance: 'Provides the fundamental microscopic mechanism for Chapter 9 macroscopic fluid viscosity.'
  }
];

/* ── 5 Micro-Challenge Questions (Exam Traps) ─────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Kinetic Energy vs Molecular Mass',
    topic: 'Translational Kinetic Energy',
    prompt:
      'A sealed flask contains equal masses of hydrogen (H₂, M = 2 g/mol) and oxygen (O₂, M = 32 g/mol) in thermal equilibrium at 300 K. What is the ratio of the average translational kinetic energy of a hydrogen molecule to that of an oxygen molecule?',
    hint: 'Does average translational kinetic energy per molecule depend on mass or strictly on temperature?',
    solution:
      'The ratio is exactly 1 : 1! ⟨E_k⟩ = (3/2) k_B T. Average translational kinetic energy per molecule depends EXCLUSIVELY on absolute temperature T. At 300 K, both H₂ and O₂ molecules have identical average translational kinetic energy (though H₂ moves 4× faster).',
    conceptRef: 'c_kinetic_pressure_temp'
  },
  {
    id: 2,
    title: 'Isochoric Heating Mean Free Path Trap',
    topic: 'Mean Free Path Scaling',
    prompt:
      'An ideal gas inside a rigid closed container of fixed volume is heated from 300 K to 600 K. What happens to the mean free path λ of the gas molecules?',
    hint: 'Examine λ = 1 / (√2 n π d²). In a sealed rigid vessel, does number density n = N/V change when heated?',
    solution:
      'Mean free path remains COMPLETELY UNCHANGED! In a fixed volume vessel, number density n = N/V is constant. Although pressure doubles (P ∝ T), the ratio T/P in λ = k_B T / (√2 π d² P) remains constant, so λ is invariant.',
    conceptRef: 'c_mean_free_path_derivation'
  },
  {
    id: 3,
    title: 'Gas Mixture Adiabatic Index Fallacy',
    topic: 'Mixture Adiabatic Index γ',
    prompt:
      '1 mole of helium (monoatomic, γ = 5/3) is mixed with 1 mole of nitrogen (diatomic, γ = 7/5). A student calculates the mixture γ as (5/3 + 7/5)/2 = 23/15 ≈ 1.533. Is this calculation correct?',
    hint: 'Can adiabatic indices be directly averaged, or must you average C_v and C_p first?',
    solution:
      'INCORRECT! Never average γ directly. C_v1 = 1.5R and C_v2 = 2.5R ⟹ C_v,mix = (1.5R + 2.5R)/2 = 2.0R. C_p,mix = C_v,mix + R = 3.0R. Therefore, correct γ_mix = C_p,mix / C_v,mix = 3.0R / 2.0R = 1.500 (not 1.533)!',
    conceptRef: 'c_mixtures_dulong_petit'
  },
  {
    id: 4,
    title: 'Speed Triad Ordering',
    topic: 'Molecular Speed Distribution',
    prompt:
      'Rank the most probable speed (v_mp), average speed (v_avg), and root-mean-square speed (v_rms) of an ideal gas in increasing order of magnitude.',
    hint: 'Recall the numerical coefficients: √2 ≈ 1.414, √(8/π) ≈ 1.596, and √3 ≈ 1.732.',
    solution:
      'v_mp < v_avg < v_rms. Specifically: v_mp = √(2RT/M) (1.414), v_avg = √(8RT/πM) (1.596), and v_rms = √(3RT/M) (1.732). In a Maxwell distribution, the tail towards higher speeds pulls v_avg and v_rms to the right of the peak v_mp.',
    conceptRef: 'c_speed_hierarchy_triad'
  },
  {
    id: 5,
    title: 'Gas Viscosity Pressure Invariance',
    topic: 'Transport Phenomena & Viscosity',
    prompt:
      'If the pressure of a gas inside a chamber is doubled at constant temperature, how does its coefficient of viscosity η change?',
    hint: 'Recall η ≈ ⅓ ρ v_avg λ. How do density ρ and mean free path λ vary when pressure doubles at constant T?',
    solution:
      'Viscosity remains UNCHANGED! Gas viscosity is independent of pressure at ordinary pressures: density ρ doubles (ρ ∝ P), but mean free path λ halves (λ ∝ 1/P). The two changes exactly cancel out: η = ⅓ (2ρ) v_avg (λ/2) = ⅓ ρ v_avg λ.',
    conceptRef: 'c_collision_frequency_scaling'
  }
];

export default {
  STREAM_A,
  STREAM_B,
  CONCEPT_MODULES,
  FORMULA_SNAPSHOT,
  CROSS_LINKS,
  MICRO_CHALLENGES
};
