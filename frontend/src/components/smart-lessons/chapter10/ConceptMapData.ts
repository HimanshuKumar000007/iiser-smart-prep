/**
 * IISER SmartPrep — Chapter 10 Thermal Properties of Matter
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 9 Core Syllabus Modules covering:
 * 1. Temperature and heat (kinetic definition ⟨E_k⟩ = 3/2 k_B T, Zeroth Law, thermal equilibrium)
 * 2. Measurement of temperature (thermometric properties, two-point linear scales, triple point standard)
 * 3. Ideal-gas equation and absolute temperature (Boyle, Charles, Gay-Lussac, PV = nRT, absolute zero)
 * 4. Thermal expansion (anharmonic well, α, β ≈ 2α, γ ≈ 3α, clamped stress σ = YαΔT, water anomaly)
 * 5. Specific heat capacity (C, c, C_m, Mayer's relation C_p - C_v = R, Dulong-Petit law 3R)
 * 6. Calorimetry (conservation ΣQ = 0, water equivalent W = m_cal(c_cal/c_w), method of mixtures)
 * 7. Change of state (latent heats L_f & L_v, 5-stage heating curve, regelation, phase diagrams)
 * 8. Heat transfer (Fourier conduction H = kAΔT/L, thermal resistance R_th, convection, Stefan-Boltzmann P = εσAT⁴, Wien's law)
 * 9. Newton’s law of cooling (dT/dt = -k(T - T_s), derivation from radiation, exact exponential decay, NCERT average approx)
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
    | 'Thermometry & Gas Laws'
    | 'Thermal Expansion & Stress'
    | 'Calorimetry & Phase Change'
    | 'Heat Transfer & Newton Cooling';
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
    | 'thermometric_scales'
    | 'expansion_stress'
    | 'calorimetry_heating'
    | 'heat_transfer'
    | 'newtons_cooling'
    | 'interactive_expansion'
    | 'interactive_cooling';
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
  title: 'Thermometry, Gas Laws & Thermal Expansion',
  subtitle: 'Microscopic Foundations, State Equations & Structural Deformation',
  description:
    'Establishes molecular kinetic temperature definitions, absolute zero, two-point scale calibration, the ideal gas equation of state PV = nRT, and linear, area, and cubical thermal expansion with clamped thermal stress.',
  accentColor: '#F59E0B',
  pedagogicalRole: 'Foundational Scales, Ideal Gases & Structural Expansion',
  moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Calorimetry, Phase Transitions & Heat Transport Dynamics',
  subtitle: 'Energy Balances, Latent Heats, Radiation & Cooling Laws',
  description:
    'Explores calorimetry mixtures ΣQ = 0, water equivalent, 5-stage heating curves with latent heat plateaus, conduction Fourier thermal resistance, Stefan-Boltzmann radiation, and Newton’s law of cooling.',
  accentColor: '#10B981',
  pedagogicalRole: 'Thermal Energy Conservation, Transitions & Dissipative Transport',
  moduleIds: ['m6', 'm7', 'm8', 'm9']
};

/* ── 9 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Temperature and Heat ─────────────────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Temperature and Heat — Thermal Equilibrium and the Zeroth Law',
    shortTitle: 'Temp & Heat',
    conceptCue: 'Statistical kinetic origin ⟨E_k⟩ = 3/2 k_B T, Zeroth Law equivalence, and empirical temperature definition',
    color: 'amber',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Measurement Transition',
      description: 'Once temperature is recognized as an empirical state variable, standard thermometric scales are constructed'
    },
    concepts: [
      {
        id: 'c_kinetic_temp',
        code: 'TH.01',
        title: 'Microscopic Origin & Heat vs Temperature',
        shortCue: '⟨E_k⟩ = (3/2)k_B T; Heat in transit',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Temperature is an intensive scalar state variable measuring the mean translational kinetic energy per molecule: ⟨E_k⟩ = (3/2) k_B T. In contrast, total internal energy U is extensive and depends on the total number of molecules. Heat Q is energy in transit exclusively driven by a temperature difference ΔT across a boundary.',
          formula: '\\langle E_k \\rangle = \\frac{3}{2} k_B T, \\quad U = N \\langle E_k \\rangle',
          formulaLabel: 'Translational Molecular Kinetic Energy',
          example:
            'A burning match has a much higher temperature (~800°C) than a lukewarm swimming pool (~30°C), but the pool possesses vastly more total internal thermal energy due to its enormous mass.',
          examTrap:
            'Never say "a body contains heat". Bodies contain internal thermal energy U. Heat Q only exists while crossing a thermal boundary.',
          recallQuestion:
            'What is the fundamental physical distinction between internal energy U and heat Q?',
          recallAnswer:
            'Internal energy U is a state function representing the total microscopic kinetic and potential energy of all particles in a system. Heat Q is not a state function; it is transient energy in transit across a boundary driven solely by a temperature gradient.',
          isHighYield: true
        },
        children: [
          {
            id: 'c_kinetic_temp_sub1',
            name: 'Boltzmann Kinetic Formulation',
            symbol: '⟨E_k⟩',
            formulaLatex: '\\langle E_k \\rangle = \\frac{3}{2} k_B T',
            baseUnitExpression: 'J (per molecule)',
            memoryCue: 'Temperature directly maps to translational agitation',
            hasTrap: true,
            trapNote: 'Only translational degrees of freedom define absolute kinetic temperature.'
          },
          {
            id: 'c_kinetic_temp_sub2',
            name: 'Intensive vs Extensive Duality',
            symbol: 'T vs U',
            memoryCue: 'T is intensive (independent of system size); U is extensive (scales with mass)',
            hasTrap: false
          }
        ]
      },
      {
        id: 'c_zeroth_law',
        code: 'TH.02',
        title: 'Zeroth Law & Thermal Equilibrium',
        shortCue: 'If A ~ C and B ~ C, then A ~ B',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Zeroth Law of Thermodynamics: If systems A and B are each in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other. This transitive relationship justifies the concept of temperature and makes thermometers scientifically valid measuring instruments.',
          formulaLabel: 'Thermal Equilibrium Condition',
          formula: 'T_A = T_C \\;\\text{and}\\; T_B = T_C \\implies T_A = T_B',
          example:
            'When a calibrated clinical thermometer C reaches equilibrium with a patient A and registers 37.0°C, and later with standard water bath B registering 37.0°C, systems A and B would exchange zero net heat if placed in contact.',
          examTrap:
            'The Zeroth Law is not mathematically trivial; it establishes that thermal equilibrium is an equivalence relation (reflexive, symmetric, transitive), enabling temperature to be an empirical scalar indicator.',
          recallQuestion:
            'Why was the Zeroth Law formulated after the First and Second Laws but numbered zero?',
          recallAnswer:
            'Because Ralph Fowler realized that defining temperature and establishing the physical validity of thermometers is more foundational than the First and Second Laws; without it, temperature cannot be rigorously defined.',
          isHighYield: true
        }
      },
      {
        id: 'c_equilibrium_temp',
        code: 'TH.03',
        title: 'Thermal Mixing & Equilibrium State',
        shortCue: 'T_eq = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When two thermally isolated bodies of masses m₁, m₂ and specific heats c₁, c₂ at initial temperatures T₁ > T₂ are brought into thermal contact without phase transition, heat flows spontaneously from hot to cold until a common equilibrium temperature T_eq is reached.',
          formula: 'T_{\\text{eq}} = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}',
          formulaLabel: 'Two-Body Thermal Equilibrium Equation',
          example:
            'Mixing 1 kg of water at 80°C with 2 kg of water at 20°C: T_eq = (1·80 + 2·20)/(1 + 2) = 120/3 = 40°C.',
          recallQuestion:
            'What determines whether the equilibrium temperature T_eq lies closer to T₁ or T₂?',
          recallAnswer:
            'T_eq lies closer to the initial temperature of the system with the larger thermal heat capacity (m · c).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Measurement of Temperature ───────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Measurement of Temperature — Thermometry and Standard Scales',
    shortTitle: 'Thermometry',
    conceptCue: 'Thermometric property calibration, two-point linear scales, and the triple point of water standard',
    color: 'amber',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Gas Law Genesis',
      description: 'Constant-volume gas thermometry establishes the ideal gas temperature scale and absolute zero'
    },
    concepts: [
      {
        id: 'c_thermometric_properties',
        code: 'TM.01',
        title: 'Thermometric Properties & Gauge Types',
        shortCue: 'L(T), P_v(T), R(T), Emf(T)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Any measurable physical property X that varies monotonically and reproducibly with temperature can serve as a thermometric property. Examples: mercury thread length L, constant-volume gas pressure P, platinum resistance R, and thermocouple thermoelectric emf ε.',
          formula: 'T(X) = \\text{LFP} + \\frac{X - X_{\\text{LFP}}}{X_{\\text{UFP}} - X_{\\text{LFP}}} \\times (\\text{UFP} - \\text{LFP})',
          formulaLabel: 'General Thermometric Calibration Formula',
          example:
            'A platinum resistance thermometer with R₀ = 10.0 Ω at 0°C and R₁₀₀ = 13.8 Ω at 100°C reads R = 11.9 Ω at T = ((11.9 - 10)/(13.8 - 10)) × 100 = 50°C.',
          examTrap:
            'Different thermometers calibrated to agree at 0°C and 100°C will read slightly different values at intermediate temperatures (e.g. 50°C) due to slight non-linearities in their respective physical properties. Only constant-volume ideal-gas thermometers are absolute.',
          recallQuestion:
            'Why are constant-volume gas thermometers preferred as primary calibration standards over liquid-in-glass thermometers?',
          recallAnswer:
            'Because in the limit of low pressure, all gases behave identically according to the ideal gas law, making the gas temperature scale independent of the specific working substance.',
          isHighYield: false
        }
      },
      {
        id: 'c_linear_calibration',
        code: 'TM.02',
        title: 'Two-Point Linear Calibration & Scale Conversion',
        shortCue: 'C/100 = (F - 32)/180 = (K - 273.15)/100',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Standard temperature scales divide the fundamental interval between the ice point (Lower Fixed Point, LFP) and the steam point (Upper Fixed Point, UFP) into equal segments: Celsius (0 to 100), Fahrenheit (32 to 212), and Kelvin (273.15 to 373.15).',
          formula: '\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100} = \\frac{R}{80}',
          formulaLabel: 'Universal Scale Conversion Equation',
          example:
            'Finding the coincidence temperature: Set C = F = x: x/100 = (x - 32)/180 => 1.8x = x - 32 => 0.8x = -32 => x = -40. Thus -40°C = -40°F.',
          examTrap:
            'A temperature of 20°C corresponds to 68°F, but a temperature CHANGE of ΔT = 20°C corresponds to ΔT = 36°F (since ΔF = 1.8 ΔC). Never add 32 when converting temperature differences!',
          recallQuestion:
            'If a faulty thermometer reads 5°C in melting ice and 95°C in steam, what is the true temperature when it reads 50°C?',
          recallAnswer:
            'True temperature C = ((50 - 5) / (95 - 5)) × 100 = (45 / 90) × 100 = 50.0°C.',
          isHighYield: true,
          specialType: 'thermometric_scales'
        },
        children: [
          {
            id: 'c_linear_calibration_sub1',
            name: 'Fundamental Temperature Interval',
            symbol: 'UFP - LFP',
            formulaLatex: '\\Delta T_{\\text{scale}} = \\text{UFP} - \\text{LFP}',
            memoryCue: 'Celsius: 100; Fahrenheit: 180; Kelvin: 100',
            hasTrap: true,
            trapNote: 'ΔC = ΔK = (5/9) ΔF. 1 K change is equal in magnitude to 1°C change.'
          },
          {
            id: 'c_linear_calibration_sub2',
            name: 'Numerical Coincidence Point',
            symbol: 'C = F = -40°',
            memoryCue: '-40° is the unique intersection of Celsius and Fahrenheit',
            hasTrap: false
          }
        ]
      },
      {
        id: 'c_triple_point',
        code: 'TM.03',
        title: 'Modern Standard: Triple Point of Water',
        shortCue: 'T_tr = 273.16 K at 611.65 Pa (0.01°C)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The modern kelvin scale requires only one single fixed calibration point: the triple point of water, where pure ice, liquid water, and water vapor coexist in thermodynamic equilibrium at T_tr = 273.16 K (0.01°C) and P_tr = 611.65 Pa (4.58 mmHg). An absolute temperature is defined by T = 273.16 (P / P_tr).',
          formula: 'T = 273.16 \\lim_{P_{\\text{tr}} \\to 0} \\left( \\frac{P}{P_{\\text{tr}}} \\right)',
          formulaLabel: 'Single-Point Gas Thermometry Definition',
          example:
            'At constant volume, if hydrogen gas pressure at the triple point is 80 kPa and in an unknown oven is 160 kPa, the oven temperature is T = 273.16 × (160 / 80) = 546.32 K.',
          examTrap:
            'Do not confuse the ice point (273.15 K at 1 atm) with the triple point of water (273.16 K at 611.65 Pa). They differ by exactly 0.01 K.',
          recallQuestion:
            'Why did the international scientific community adopt the triple point over the melting point of ice as the primary standard?',
          recallAnswer:
            'The triple point occurs at a unique, invariant temperature and pressure that depends solely on nature without requiring arbitrary external atmospheric pressure adjustments.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Ideal-Gas Equation and Absolute Temperature ─────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Ideal-Gas Equation and Absolute Temperature',
    shortTitle: 'Ideal Gas',
    conceptCue: 'Synthesizing empirical gas laws, the state equation PV = nRT, and absolute zero extrapolation',
    color: 'cyan',
    iconName: 'Wind',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Bulk Expansion Transition',
      description: 'While gases expand uniformly to fill containers, solid and liquid structures expand with temperature via potential anharmonicity'
    },
    concepts: [
      {
        id: 'c_gas_laws_synthesis',
        code: 'IG.01',
        title: 'Empirical Gas Laws & Ideal State Equation',
        shortCue: 'PV = nRT = N k_B T; ρ = PM / (RT)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Combining Boyle's law (P ∝ 1/V at const T), Charles's law (V ∝ T at const P), and Avogadro's law (V ∝ n at const P, T) produces the ideal gas equation of state: PV = nRT = N k_B T. The universal gas constant is R = 8.314 J/(mol·K) and Boltzmann constant k_B = R/N_A = 1.38 × 10⁻²³ J/K.",
          formula: 'P V = n R T = N k_B T, \\quad \\rho = \\frac{P M}{R T}',
          formulaLabel: 'Ideal Gas Equation of State',
          example:
            '1 mole of an ideal gas at STP (P = 1.013 × 10⁵ Pa, T = 273.15 K) occupies V = nRT/P = (1 · 8.314 · 273.15)/(1.013 × 10⁵) = 22.4 × 10⁻³ m³ = 22.4 L.',
          examTrap:
            'In PV = nRT, temperature T must ALWAYS be in Kelvin! Inserting Celsius directly is the single most common numerical calculation error.',
          recallQuestion:
            'How does gas density ρ scale with pressure P, molar mass M, and absolute temperature T?',
          recallAnswer:
            'Density is directly proportional to pressure and molar mass, and inversely proportional to absolute temperature: ρ = (P · M) / (R · T).',
          isHighYield: true
        },
        children: [
          {
            id: 'c_gas_laws_sub1',
            name: "Boyle's Law (Isothermal)",
            symbol: 'P ∝ 1/V',
            formulaLatex: 'P_1 V_1 = P_2 V_2 \\quad (T = \\text{const})',
            memoryCue: 'PV is constant along an isotherm hyperbola',
            hasTrap: false
          },
          {
            id: 'c_gas_laws_sub2',
            name: "Charles's Law (Isobaric)",
            symbol: 'V ∝ T',
            formulaLatex: '\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\quad (P = \\text{const})',
            memoryCue: 'Volume expands linearly with absolute Kelvin temperature',
            hasTrap: true,
            trapNote: 'V is proportional to T in Kelvin, not Celsius.'
          }
        ]
      },
      {
        id: 'c_absolute_temperature',
        code: 'IG.02',
        title: 'Absolute Zero & Thermodynamic Kelvin Scale',
        shortCue: '0 K = -273.15°C; Zero molecular agitation',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Plotting pressure vs temperature for various low-density gases at constant volume yields straight lines that, when extrapolated backwards to zero pressure (P = 0), all converge on exactly the same temperature: -273.15°C. This defines absolute zero (0 K), the lower thermodynamic temperature limit.',
          formula: 'T(\\text{K}) = T(^\\circ\\text{C}) + 273.15',
          formulaLabel: 'Kelvin-Celsius Conversion Relation',
          example:
            'If a sealed rigid bulb containing air at 27°C (300 K) is heated to 327°C (600 K), its absolute temperature doubles, so its pressure doubles: P₂ = 2 P₁.',
          recallQuestion:
            'What happens to classical ideal gas molecules at absolute zero (0 K)?',
          recallAnswer:
            'In classical kinetic theory, molecular translational kinetic energy ceases completely (⟨E_k⟩ = 0) and the gas exerts zero pressure.',
          isHighYield: true
        }
      },
      {
        id: 'c_real_gas_limits',
        code: 'IG.03',
        title: 'Real Gas Deviations & Ideal Behavior Limits',
        shortCue: 'Low P (P ≪ P_c) and High T (T ≫ T_c)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Real gases approach ideal gas behavior only under conditions of low pressure (where molecular volume is negligible compared to container volume) and high temperature (where intermolecular attractive forces are negligible compared to thermal kinetic agitation).',
          formula: '\\left( P + \\frac{a n^2}{V^2} \\right) (V - n b) = n R T',
          formulaLabel: 'Van der Waals Real Gas Equation',
          example:
            'Helium and hydrogen at atmospheric pressure and room temperature behave almost identically to an ideal gas because of their tiny atomic size and exceptionally weak van der Waals forces.',
          examTrap:
            'At high pressures or low temperatures near liquefaction, intermolecular attractions decrease the measured pressure while finite molecular volume increases the effective volume.',
          recallQuestion:
            'Under what thermodynamic conditions does a real gas obey the ideal gas equation PV = nRT most accurately?',
          recallAnswer:
            'At low pressure (P → 0) and high temperature (T ≫ T_c), where molecules are far apart and moving rapidly.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Thermal Expansion ─────────────────────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Thermal Expansion — Linear, Superficial, Cubical and Anomalous Expansion',
    shortTitle: 'Thermal Expansion',
    conceptCue: 'Anharmonic potential wells, α : β : γ = 1 : 2 : 3, clamped thermal stress σ = YαΔT, and water density peak at 4°C',
    color: 'amber',
    iconName: 'Maximize2',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Caloric Absorption Transition',
      description: 'The amount of heat required to raise a body’s temperature by ΔT depends on its specific heat capacity'
    },
    concepts: [
      {
        id: 'c_potential_well_expansion',
        code: 'TE.01',
        title: 'Microscopic Origin: Anharmonic Potential Well',
        shortCue: 'Asymmetric U(r) well forces ⟨r⟩ to increase with T',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Thermal expansion arises from the asymmetry (anharmonicity) of the interatomic potential energy curve U(r). If the potential well were a purely symmetric harmonic parabola, atoms would oscillate symmetrically about their equilibrium position r₀ and mean separation ⟨r⟩ would never increase with temperature. The repulsive branch is steeper than the attractive branch, shifting the midpoint outward as vibrational energy increases.',
          formulaLabel: 'Anharmonic Expansion Mechanism',
          example:
            'At T₁, atoms vibrate between r_min and r_max with mean separation r₀. At T₂ > T₁, the wider asymmetric well shifts the mean position to ⟨r⟩₂ > r₀, producing macroscopic expansion.',
          examTrap:
            'A purely harmonic oscillator potential U(x) = ½ kx² has zero thermal expansion coefficient. Anharmonicity is the sole physical cause of thermal expansion in solids.',
          recallQuestion:
            'Why would a hypothetical crystal with a perfectly parabolic (symmetric) potential well exhibit zero thermal expansion?',
          recallAnswer:
            'Because the mean position of atomic oscillation would remain identical to the minimum energy position r₀ regardless of vibrational amplitude or temperature.',
          isHighYield: true,
          specialType: 'expansion_stress'
        }
      },
      {
        id: 'c_expansion_coefficients',
        code: 'TE.02',
        title: 'Linear, Superficial & Cubical Expansion',
        shortCue: 'ΔL = L₀αΔT; β ≈ 2α; γ ≈ 3α; ρ = ρ₀(1 - γΔT)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For isotropic solids, fractional expansion is proportional to temperature rise: linear expansion ΔL = L₀ α ΔT, superficial expansion ΔA = A₀ β ΔT with β ≈ 2α, and cubical expansion ΔV = V₀ γ ΔT with γ ≈ 3α. Mass conservation causes density to decrease as temperature rises: ρ(T) ≈ ρ₀(1 - γ ΔT).',
          formula: '\\alpha = \\frac{\\Delta L}{L_0 \\Delta T}, \\quad \\beta \\approx 2\\alpha, \\quad \\gamma \\approx 3\\alpha, \\quad \\rho \\approx \\rho_0 (1 - \\gamma \\Delta T)',
          formulaLabel: 'Thermal Expansion & Density Relations',
          example:
            'A steel bridge span of 100 m (α = 1.2 × 10⁻⁵ K⁻¹) subjected to a seasonal swing from -10°C to +40°C (ΔT = 50 K) expands by ΔL = 100 × (1.2 × 10⁻⁵) × 50 = 0.06 m = 6.0 cm.',
          examTrap:
            'When a metal sheet with a central hole is heated, the hole EXPANDS at exactly the same rate as a solid disk of that material. The perimeter expands outward.',
          recallQuestion:
            'What happens to the radius of a circular hole in a metal plate when the plate is heated uniformly?',
          recallAnswer:
            'The radius of the hole increases with fractional change Δr/r = α ΔT, behaving exactly like a solid circle of the same metal.',
          isHighYield: true
        },
        children: [
          {
            id: 'c_exp_sub1',
            name: 'Linear Coefficient (α)',
            symbol: 'α',
            formulaLatex: '\\Delta L = L_0 \\alpha \\Delta T',
            baseUnitExpression: 'K⁻¹ or °C⁻¹',
            memoryCue: 'Fractional change in length per Kelvin',
            hasTrap: false
          },
          {
            id: 'c_exp_sub2',
            name: 'Isotropic Ratio α : β : γ',
            symbol: '1 : 2 : 3',
            formulaLatex: '\\alpha = \\frac{\\beta}{2} = \\frac{\\gamma}{3}',
            memoryCue: 'Dimension scaling: 1D length, 2D area, 3D volume',
            hasTrap: true,
            trapNote: 'Applies strictly to isotropic materials where α is identical in all directions.'
          }
        ]
      },
      {
        id: 'c_thermal_stress',
        code: 'TE.03',
        title: 'Rigidly Clamped Thermal Stress & Force',
        shortCue: 'σ = Y α ΔT; F = Y A α ΔT',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'If a rod of Young’s modulus Y and cross-sectional area A is clamped between rigid, unyielding supports and heated by ΔT, its free expansion ΔL = L₀ α ΔT is completely suppressed. This produces a compressive thermal strain ε = ΔL/L₀ = α ΔT, generating enormous thermal stress σ = Y α ΔT and a compressive axial force F = Y A α ΔT.',
          formula: '\\sigma = Y \\alpha \\Delta T, \\quad F = Y A \\alpha \\Delta T',
          formulaLabel: 'Thermal Stress & Axial Clamping Force',
          example:
            'A steel rail (Y = 2.0 × 10¹¹ Pa, α = 1.2 × 10⁻⁵ K⁻¹, A = 50 cm² = 5 × 10⁻³ m²) heated by 30°C develops stress σ = (2.0 × 10¹¹) · (1.2 × 10⁻⁵) · 30 = 7.2 × 10⁷ Pa = 72 MPa, and force F = 7.2 × 10⁷ · (5 × 10⁻³) = 360 kN (~36 tons)!',
          examTrap:
            'Thermal stress σ = Y α ΔT is completely independent of the original rod length L₀! Longer rods do not experience higher thermal stress if both ends are rigidly clamped.',
          recallQuestion:
            'Does the thermal stress in a rigidly clamped heated rod depend on its initial length L₀?',
          recallAnswer:
            'No. Thermal stress σ = Y α ΔT is independent of initial length L₀ because both free thermal expansion and elastic strain scale proportionally with length.',
          isHighYield: true,
          specialType: 'interactive_expansion'
        }
      },
      {
        id: 'c_anomalous_water',
        code: 'TE.04',
        title: 'Anomalous Expansion of Water (0°C to 4°C)',
        shortCue: 'Contracts on heating 0°C → 4°C; Max density at 4°C',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Between 0°C and 4°C, liquid water contracts upon heating (negative expansion coefficient γ < 0) and expands upon cooling. Water reaches its maximum density of ρ_max = 1000 kg/m³ at 4°C. When water freezes into ice at 0°C, its open hexagonal hydrogen-bonded crystal lattice expands, giving ice a lower density (~917 kg/m³) that causes it to float.',
          formulaLabel: 'Water Density Anomaly Behavior',
          example:
            'In cold winters, surface water cools toward 4°C and sinks to the bottom. Once the entire water body reaches 4°C, further cooling produces lighter water (< 4°C) that remains at the surface and freezes into ice at 0°C, insulating the 4°C liquid water beneath and preserving aquatic life.',
          examTrap:
            'A beaker full of water at 4°C will overflow whether it is heated OR cooled! At 4°C, water is at minimum volume and maximum density.',
          recallQuestion:
            'What happens to the water level in a container filled to the brim at 4°C if it is cooled to 2°C?',
          recallAnswer:
            'The water expands and overflows, because between 4°C and 0°C water has a negative thermal expansion coefficient (volume increases as temperature falls).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: Specific Heat Capacity ───────────────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Specific Heat Capacity — Heat Capacity, Molar Heat and Dulong-Petit Law',
    shortTitle: 'Specific Heat',
    conceptCue: 'Definitions of C, c, C_m, Mayer’s relation C_p - C_v = R, and Dulong-Petit 3R lattice limit',
    color: 'amber',
    iconName: 'Sparkles',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Mixtures Transition',
      description: 'Specific heats quantify the heat exchanges that govern calorimetry balances and temperature equilibria'
    },
    concepts: [
      {
        id: 'c_heat_capacities',
        code: 'SH.01',
        title: 'Heat Capacity, Specific Heat & Molar Capacity',
        shortCue: 'C = ΔQ/ΔT; c = C/m; C_m = C/n',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Heat capacity C = ΔQ/ΔT is the heat required to raise a body’s temperature by 1 K (J/K). Specific heat capacity c = C/m = ΔQ/(m ΔT) is normalized per unit mass (J/(kg·K)). Molar heat capacity C_m = C/n = ΔQ/(n ΔT) is normalized per mole (J/(mol·K)). Specific heat depends on the thermodynamic process path (constant volume vs constant pressure).',
          formula: 'C = \\frac{\\Delta Q}{\\Delta T}, \\quad c = \\frac{\\Delta Q}{m \\Delta T}, \\quad C_m = \\frac{\\Delta Q}{n \\Delta T}',
          formulaLabel: 'Heat Capacity Definitions',
          example:
            'Water has an exceptionally high specific heat: c_w ≈ 4184 J/(kg·K) ≈ 1 cal/(g·°C). Raising 2 kg of water by 10°C requires Q = 2 × 4184 × 10 = 83.68 kJ.',
          examTrap:
            'Specific heat is NOT a unique property of a gas unless the process is specified! For an isothermal process (ΔT = 0), c = ∞. For an adiabatic process (ΔQ = 0), c = 0.',
          recallQuestion:
            'What is the specific heat capacity of an ideal gas undergoing an isothermal expansion?',
          recallAnswer:
            'Infinite (c = ∞), because heat is absorbed (ΔQ > 0) with zero temperature change (ΔT = 0): c = ΔQ / (m · 0) = ∞.',
          isHighYield: true
        }
      },
      {
        id: 'c_mayers_relation',
        code: 'SH.02',
        title: "Principal Gas Heats & Mayer's Relation",
        shortCue: 'C_p - C_v = R; c_p - c_v = R/M; γ = C_p / C_v',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For an ideal gas, molar heat capacity at constant pressure C_p is always greater than at constant volume C_v: C_p - C_v = R. At constant volume, all absorbed heat increases internal energy (ΔQ_v = ΔU). At constant pressure, heat must both raise internal energy AND perform boundary expansion work (ΔQ_p = ΔU + PΔV). The ratio γ = C_p / C_v is the adiabatic index.',
          formula: 'C_p - C_v = R, \\quad c_p - c_v = \\frac{R}{M}, \\quad \\gamma = \\frac{C_p}{C_v}',
          formulaLabel: "Mayer's Relation for Ideal Gases",
          example:
            'For a monoatomic gas (degrees of freedom f = 3): C_v = 3/2 R, C_p = 5/2 R, and γ = 5/3 ≈ 1.67.',
          examTrap:
            'Watch units! If c_p and c_v are specific heats (per gram or kg), then c_p - c_v = R/M or r, NOT R! Only molar heat capacities satisfy C_p - C_v = R.',
          recallQuestion:
            'Physically, why is C_p always strictly greater than C_v for any gas?',
          recallAnswer:
            'Because when heated at constant pressure, a gas expands and performs mechanical work on its surroundings (PΔV), requiring extra heat energy beyond that needed to raise its internal energy.',
          isHighYield: true
        },
        children: [
          {
            id: 'c_mayer_sub1',
            name: 'Molar Mayer Equation',
            symbol: 'C_p - C_v = R',
            formulaLatex: 'C_p - C_v = R',
            memoryCue: 'Molar universal gas constant difference',
            hasTrap: false
          },
          {
            id: 'c_mayer_sub2',
            name: 'Specific Heat Form',
            symbol: 'c_p - c_v = R/M',
            formulaLatex: 'c_p - c_v = \\frac{R}{M}',
            memoryCue: 'Divided by molecular molar mass M',
            hasTrap: true,
            trapNote: 'Exams test whether the formula uses specific heat or molar heat.'
          }
        ]
      },
      {
        id: 'c_dulong_petit',
        code: 'SH.03',
        title: 'Dulong-Petit Law & Water Thermal Inertia',
        shortCue: 'C_m ≈ 3R ≈ 24.9 J/(mol·K); c_w ≈ 4184 J/(kg·K)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'The empirical Dulong-Petit law states that for most elemental solids at room temperature and above, the molar heat capacity approaches a constant value C_m ≈ 3R ≈ 24.9 J/(mol·K) (~6 cal/(mol·K)). Each atom behaves as a 3D harmonic oscillator with 6 degrees of freedom (3 kinetic + 3 potential), contributing (f/2) R = (6/2) R = 3R. Water’s exceptionally high specific heat (4184 J/(kg·K)) gives it massive thermal inertia, moderating coastal climates.',
          formula: 'C_m \\approx 3 R \\approx 24.94 \\;\\text{J/(mol}\\cdot\\text{K)}',
          formulaLabel: 'Dulong-Petit Molar Heat Law',
          example:
            'Lead (M = 207 g/mol) has specific heat c ≈ 3R/M = 24.9 / 0.207 ≈ 128 J/(kg·K), while Aluminum (M = 27 g/mol) has c ≈ 24.9 / 0.027 ≈ 900 J/(kg·K). Both have almost identical molar heat capacities.',
          recallQuestion:
            'Why does coastal weather remain temperate compared to interior deserts?',
          recallAnswer:
            'Because seawater has a massive specific heat capacity (~4184 J/(kg·K)) compared to dry sand/rock (~800 J/(kg·K)), absorbing vast amounts of solar radiation with minimal temperature rise by day and releasing it slowly by night.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 06: Calorimetry ───────────────────────────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Calorimetry — Method of Mixtures and Water Equivalent',
    shortTitle: 'Calorimetry',
    conceptCue: 'Energy conservation ΣQ = 0, water equivalent W = m_cal(c_cal/c_w), and method of mixtures equations',
    color: 'cyan',
    iconName: 'Droplets',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Latent Heat Transition',
      description: 'When mixing involves substances crossing melting or boiling points, latent heat plateaus must be included'
    },
    concepts: [
      {
        id: 'c_energy_conservation_mix',
        code: 'CA.01',
        title: 'Principle of Calorimetry: Conservation of Heat',
        shortCue: 'ΣQ = 0 ⟹ Q_lost = Q_gained',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Calorimetry is the quantitative measurement of heat transfer based on the First Law of Thermodynamics (energy conservation). In an isolated (adiabatic) calorimeter system, the total thermal energy lost by hot bodies must equal the total thermal energy gained by cold bodies: ΣQ = 0 or Q_lost = Q_gained.',
          formula: '\\sum Q = 0 \\iff Q_{\\text{lost}} = Q_{\\text{gained}}',
          formulaLabel: 'Principle of Calorimetry Conservation',
          example:
            'A 100 g copper block at 100°C dropped into 200 g of water at 20°C: m_c c_c (100 - T_eq) = m_w c_w (T_eq - 20).',
          examTrap:
            'Before setting up mixture equations, ALWAYS check whether a phase change occurs (e.g. ice melting or steam condensing). If latent heat is not satisfied, the final equilibrium temperature remains pegged at 0°C or 100°C with an incomplete phase mixture!',
          recallQuestion:
            'What happens if 100 g of ice at 0°C is added to 100 g of water at 40°C?',
          recallAnswer:
            'The water cooling to 0°C releases Q_avail = 100 · 1 · 40 = 4000 cal. To melt all ice requires Q_req = 100 · 80 = 8000 cal. Since Q_avail < Q_req, only 50 g of ice melts, leaving a 50 g ice + 150 g water mixture at exactly 0°C.',
          isHighYield: true
        }
      },
      {
        id: 'c_water_equivalent',
        code: 'CA.02',
        title: 'Water Equivalent of a Calorimeter',
        shortCue: 'W = m_cal (c_cal / c_w); Thermal Mass',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'The water equivalent W of a body (calorimeter cup and stirrer) is the mass of water that would absorb or release the exact same amount of heat as the body for a 1 K change in temperature. Mathematically, W · c_w = m_cal · c_cal, so W = m_cal (c_cal / c_w). It behaves as an extra mass W of water in mixture equations.',
          formula: 'W = m_{\\text{cal}} \\left( \\frac{c_{\\text{cal}}}{c_w} \\right), \\quad C_{\\text{cal}} = W c_w',
          formulaLabel: 'Water Equivalent Definition',
          example:
            'A copper calorimeter of mass 200 g (c = 0.1 cal/(g·°C)) has water equivalent W = 200 × (0.1 / 1.0) = 20 g of water.',
          recallQuestion:
            'What are the SI units of water equivalent W vs heat capacity C?',
          recallAnswer:
            'Water equivalent W has units of mass (kg or g). Heat capacity C has units of energy per temperature (J/K or cal/°C).',
          isHighYield: true
        }
      },
      {
        id: 'c_method_of_mixtures',
        code: 'CA.03',
        title: 'Method of Mixtures Equation & Unknown Specific Heat',
        shortCue: 'c_x = (m_w + W)c_w(T_eq - T_w) / [m_x(T_x - T_eq)]',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'In the classic method of mixtures, an unknown specimen of mass m_x at high temperature T_x is introduced into water of mass m_w inside a calorimeter of water equivalent W at initial temperature T_w. After stirring, the mixture reaches equilibrium at T_eq. Equating heat lost by specimen to heat gained by water and calorimeter yields unknown c_x.',
          formula: 'c_x = \\frac{(m_w + W) c_w (T_{\\text{eq}} - T_w)}{m_x (T_x - T_{\\text{eq}})}',
          formulaLabel: 'Method of Mixtures Specific Heat Formula',
          example:
            'Neglecting calorimeter losses leads to an underestimate of c_x. Radiation losses are experimentally corrected using Rumford’s method or Newton’s cooling curve.',
          examTrap:
            'Forgetting the water equivalent of the calorimeter vessel and stirrer W is the most frequent exam slip in calorimetry numericals.',
          recallQuestion:
            'Why is continuous gentle stirring essential during a calorimetry experiment?',
          recallAnswer:
            'To ensure uniform temperature distribution throughout the liquid so that the measured equilibrium temperature accurately reflects the entire thermal mass.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 07: Change of State ───────────────────────────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Change of State — Latent Heat, Phase Transitions and Phase Diagrams',
    shortTitle: 'Change of State',
    conceptCue: 'Isothermal phase transitions Q = mL, 5-stage heating curve, regelation, and pressure dependence',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Transport Transition',
      description: 'Whenever thermal imbalances exist, heat energy flows via conduction, convection, and radiation'
    },
    concepts: [
      {
        id: 'c_phase_transitions',
        code: 'CS.01',
        title: 'Isothermal Phase Transitions & Latent Heat',
        shortCue: 'Q = mL; L_f = 334 kJ/kg; L_v = 2260 kJ/kg',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A first-order phase transition occurs isothermally: absorbed heat breaks intermolecular cohesive bonds and alters potential energy without increasing molecular kinetic energy (temperature remains strictly constant). The heat absorbed per unit mass is the latent heat: Q = m L. For water: Latent heat of fusion L_f ≈ 3.34 × 10⁵ J/kg (80 cal/g); Latent heat of vaporization L_v ≈ 2.26 × 10⁶ J/kg (540 cal/g).',
          formula: 'Q = m L, \\quad L_f = 3.34 \\times 10^5 \\;\\text{J/kg}, \\quad L_v = 2.26 \\times 10^6 \\;\\text{J/kg}',
          formulaLabel: 'Latent Heat Phase Transition Equation',
          example:
            'Burns caused by 100°C steam are far more severe than those from 100°C liquid water because condensing 1 g of steam releases an additional 2260 J of latent heat before cooling!',
          examTrap:
            'During melting or boiling, specific heat is formally infinite: c = ΔQ / (m · 0) = ∞. Do not use Q = mcΔT during phase change plateaus!',
          recallQuestion:
            'Why is latent heat of vaporization L_v (~2260 kJ/kg) nearly 6.8 times greater than latent heat of fusion L_f (~334 kJ/kg) for water?',
          recallAnswer:
            'Because melting only loosens the solid crystal lattice with a minor change in volume, whereas boiling completely separates molecules against intermolecular attractive forces and performs significant work against atmospheric pressure.',
          isHighYield: true,
          specialType: 'calorimetry_heating'
        },
        children: [
          {
            id: 'c_phase_sub1',
            name: 'Latent Heat of Fusion (L_f)',
            symbol: 'L_f',
            formulaLatex: 'Q = m L_f \\quad (L_f = 80\\;\\text{cal/g})',
            memoryCue: 'Solid to liquid transition energy at melting point',
            hasTrap: false
          },
          {
            id: 'c_phase_sub2',
            name: 'Latent Heat of Vaporization (L_v)',
            symbol: 'L_v',
            formulaLatex: 'Q = m L_v \\quad (L_v = 540\\;\\text{cal/g})',
            memoryCue: 'Liquid to gas transition energy (~6.8× larger than L_f)',
            hasTrap: true,
            trapNote: 'Steam burns carry 540 cal/g of extra latent heat.'
          }
        ]
      },
      {
        id: 'c_heating_curve_5stage',
        code: 'CS.02',
        title: 'The 5-Stage Heating Curve & Plateau Slopes',
        shortCue: 'Ice warm → Melt → Water warm → Boil → Steam warm',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Heating subzero ice to superheated steam traces five stages: (1) Ice warming dT/dt = P/(m c_ice); (2) Isothermal melting plateau at 0°C; (3) Water warming dT/dt = P/(m c_w); (4) Isothermal boiling plateau at 100°C (6.8× wider than melting); (5) Steam warming dT/dt = P/(m c_steam). Slopes are inversely proportional to specific heats: slope_water < slope_ice because c_w > c_ice.',
          formula: '\\frac{dT}{dt} = \\frac{P}{m c} \\implies \\text{Slope} \\propto \\frac{1}{c}',
          formulaLabel: 'Heating Curve Temperature Slope Formula',
          example:
            'Since c_ice ≈ 2100 J/(kg·K) is roughly half of c_w ≈ 4184 J/(kg·K), the heating line for ice is twice as steep as that for liquid water.',
          examTrap:
            'In temperature-time graphs under constant power heating, steeper slope means SMALLER specific heat capacity! A shallow slope indicates a large heat capacity.',
          recallQuestion:
            'Which stage in the water heating curve has the gentlest positive temperature slope?',
          recallAnswer:
            'Stage 3 (liquid water warming), because liquid water has the highest specific heat capacity (4184 J/(kg·K)) among ice, water, and steam.',
          isHighYield: true
        }
      },
      {
        id: 'c_regelation_phase_diagram',
        code: 'CS.03',
        title: 'Pressure Effects, Regelation & Phase Diagrams',
        shortCue: 'For ice: P ↑ ⟹ Melting Point ↓ (Regelation)',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'For substances that expand upon freezing (like water), increasing external pressure LOWERS the melting point (Clapeyron equation dP/dT < 0). Regelation is the phenomenon where ice melts under pressure and refreezes when pressure is relieved. Conversely, boiling point ALWAYS increases with pressure: pressure cookers elevate boiling point to ~120°C, speeding up cooking, while at high altitudes water boils below 100°C.',
          formulaLabel: 'Phase Boundary Pressure Dependence',
          example:
            'A weighted wire placed over an ice block melts through the ice due to high localized pressure beneath the wire, but the melted water immediately refreezes above the wire, leaving the block intact.',
          examTrap:
            'Most substances expand upon melting (dP/dT > 0), so their melting point INCREASES with pressure. Water, bismuth, and antimony are rare exceptions because they contract on melting.',
          recallQuestion:
            'Why does a pressure cooker cook food much faster than an open boiling pot?',
          recallAnswer:
            'Because the trapped steam raises the internal chamber pressure to ~2 atm, elevating the boiling point of water to ~120°C, transferring heat to food at a substantially higher temperature.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Heat Transfer ─────────────────────────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Heat Transfer — Conduction, Convection and Radiation',
    shortTitle: 'Heat Transfer',
    conceptCue: 'Fourier conduction H = kAΔT/L, thermal resistance analogy, convection currents, and Stefan-Boltzmann P = εσAT⁴',
    color: 'rose',
    iconName: 'Sun',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Cooling Transition',
      description: 'Applying radiation heat transfer to small temperature differences derives Newton’s law of cooling'
    },
    concepts: [
      {
        id: 'c_conduction_fourier',
        code: 'HT.01',
        title: "Conduction & Fourier's Law of Heat Flow",
        shortCue: 'H = dQ/dt = kA(T₁ - T₂)/L; Thermal gradient dT/dx',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Fourier's law describes steady-state 1D heat conduction through a uniform slab of cross-sectional area A and length L: heat current H = dQ/dt is directly proportional to area and thermal gradient: H = k A (T₁ - T₂)/L. Here k is thermal conductivity (W/(m·K)). Metals have high k due to free conduction electrons; insulators have low k.",
          formula: 'H = \\frac{dQ}{dt} = -k A \\frac{dT}{dx} = \\frac{k A (T_1 - T_2)}{L}',
          formulaLabel: "Fourier's Law of 1D Heat Conduction",
          example:
            'Silver (k ≈ 406 W/(m·K)) and Copper (k ≈ 385 W/(m·K)) conduct heat rapidly, while fiberglass (k ≈ 0.04 W/(m·K)) acts as home insulation.',
          examTrap:
            'In steady state, the heat current H is CONSTANT along every cross-section of the rod, but temperature T decreases linearly from the hot end to the cold end: dT/dx = const.',
          recallQuestion:
            'What is the difference between steady state and thermal equilibrium in a conducting bar?',
          recallAnswer:
            'In thermal equilibrium, temperature is uniform everywhere and H = 0. In steady state, temperature varies with position (dT/dx ≠ 0) but remains constant in time at each point, and a constant heat current H flows through the bar.',
          isHighYield: true,
          specialType: 'heat_transfer'
        }
      },
      {
        id: 'c_thermal_resistance',
        code: 'HT.02',
        title: 'Thermal Resistance Analogy & Composite Slabs',
        shortCue: 'R_th = L/(kA); Series R_eq = R₁ + R₂; T_interface',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Heat conduction is mathematically analogous to Ohm’s law: Heat current H corresponds to electric current I, temperature difference ΔT corresponds to voltage ΔV, and thermal resistance is R_th = L / (k A). For composite slabs in series: R_eq = R₁ + R₂ = L₁/(k₁A) + L₂/(k₂A). The interface temperature T_int is found by equating current: (T₁ - T_int)/R₁ = (T_int - T₂)/R₂.',
          formula: 'R_{\\text{th}} = \\frac{L}{k A}, \\quad H = \\frac{\\Delta T}{R_{\\text{th}}}, \\quad T_{\\text{int}} = \\frac{T_1 R_2 + T_2 R_1}{R_1 + R_2}',
          formulaLabel: 'Thermal Resistance & Interface Temperature Formula',
          example:
            'Two equal slabs of conductivities k₁ and k₂ in series have equivalent conductivity k_eq = 2 k₁ k₂ / (k₁ + k₂) (harmonic mean).',
          examTrap:
            'For composite slabs in parallel, the equivalent conductivity is the arithmetic mean: k_eq = (k₁ + k₂)/2, whereas in series it is the harmonic mean!',
          recallQuestion:
            'What is the equivalent thermal conductivity k_eq of two identical slabs of thickness L and area A placed in series with conductivities k₁ and k₂?',
          recallAnswer:
            'k_eq = (2 k₁ k₂) / (k₁ + k₂). It is the harmonic mean of the two individual conductivities.',
          isHighYield: true
        },
        children: [
          {
            id: 'c_res_sub1',
            name: 'Series Composite Slabs',
            symbol: 'R_eq = R₁ + R₂',
            formulaLatex: 'R_{\\text{eq}} = \\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A}',
            memoryCue: 'Current H is constant; temperature drops add up',
            hasTrap: false
          },
          {
            id: 'c_res_sub2',
            name: 'Parallel Composite Slabs',
            symbol: '1/R_eq = 1/R₁ + 1/R₂',
            formulaLatex: '\\frac{1}{R_{\\text{eq}}} = \\frac{k_1 A_1}{L} + \\frac{k_2 A_2}{L}',
            memoryCue: 'Temperature drop is common; heat currents add up',
            hasTrap: true,
            trapNote: 'Ensure identical length L before applying parallel formula.'
          }
        ]
      },
      {
        id: 'c_convection_buoyancy',
        code: 'HT.03',
        title: 'Convection & Buoyancy Currents',
        shortCue: 'Natural buoyancy (Rayleigh-Bénard) vs Forced convection',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'Convection is heat transfer by the actual macroscopic bodily movement of fluid matter. In natural (free) convection, heated fluid expands, becomes less dense (anomalous water excepted), and rises buoyantly due to Archimedes’ principle, while cooler denser fluid sinks. Examples: atmospheric trade winds, sea breezes (day: sea to land; night: land to sea), and domestic hot water heating.',
          formulaLabel: 'Convective Transport Mechanism',
          example:
            'During daytime, land heats up faster than the sea (lower specific heat of soil). Warm air rises over land, drawing in a cool sea breeze.',
          recallQuestion:
            'Can natural convection occur inside an orbiting spacecraft under weightless conditions?',
          recallAnswer:
            'No. Natural convection requires an effective gravitational acceleration (g > 0) to produce buoyant density differentials. In free-fall weightlessness, only conduction and radiation operate unless forced convection (fans) is used.',
          isHighYield: false
        }
      },
      {
        id: 'c_radiation_stefan_wien',
        code: 'HT.04',
        title: "Radiation, Stefan-Boltzmann & Wien's Law",
        shortCue: 'P = εσA(T⁴ - T_s⁴); λ_max T = b = 2.898 × 10⁻³ m·K',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Thermal radiation requires no material medium and propagates at the speed of light as electromagnetic waves. The Stefan-Boltzmann law states that total radiated power is P = ε σ A T⁴. In an enclosure at ambient temperature T_s, net radiated power is P_net = ε σ A (T⁴ - T_s⁴), where σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and ε is emissivity (ε = 1 for a blackbody). Wien’s displacement law states that peak emission wavelength scales inversely with absolute temperature: λ_max T = b = 2.898 × 10⁻³ m·K.',
          formula: 'P_{\\text{net}} = \\varepsilon \\sigma A (T^4 - T_s^4), \\quad \\lambda_{\\max} T = b',
          formulaLabel: 'Stefan-Boltzmann & Wien Displacement Laws',
          example:
            'The Sun’s surface at T ≈ 5800 K peaks in the visible green spectrum (λ_max ≈ 500 nm), whereas Earth at ~300 K radiates in the far infrared (λ_max ≈ 10 μm).',
          examTrap:
            'In Stefan-Boltzmann’s law, temperatures MUST be in Kelvin and raised to the FOURTH power! Doubling the absolute temperature increases radiated power by 2⁴ = 16 times!',
          recallQuestion:
            'If the absolute temperature of a blackbody is tripled, by what factor does its total emissive power increase?',
          recallAnswer:
            'By a factor of 3⁴ = 81.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Newton’s Law of Cooling ───────────────────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: "Newton's Law of Cooling — Analytical Decay and Experimental Verification",
    shortTitle: "Newton's Cooling",
    conceptCue: 'dT/dt = -k(T - T_s), derivation from Stefan radiation, exponential decay, and NCERT average approximation',
    color: 'emerald',
    iconName: 'TrendingDown',
    concepts: [
      {
        id: 'c_newtons_cooling_law',
        code: 'NC.01',
        title: "Newton's Law Formulation & Radiation Derivation",
        shortCue: 'dT/dt = -k(T - T_s) for small (T - T_s) ≪ T_s',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Newton's law of cooling states that the rate of loss of heat of a body is directly proportional to the temperature difference between the body and its surroundings: dQ/dt = -K(T - T_s). Since dQ = mc dT, the rate of temperature drop is dT/dt = -k(T - T_s), where k = K/(mc). It is derived from Stefan's law: for small ΔT = T - T_s ≪ T_s, Taylor expansion yields (T⁴ - T_s⁴) = (T_s + ΔT)⁴ - T_s⁴ ≈ 4 T_s³ ΔT.",
          formula: '\\frac{dT}{dt} = -k (T - T_s), \\quad k = \\frac{4 \\varepsilon \\sigma A T_s^3}{m c}',
          formulaLabel: "Newton's Differential Cooling Law",
          example:
            'A cup of hot coffee cools rapidly when freshly poured (large ΔT), but its cooling rate slows down asymptotically as it approaches room temperature.',
          examTrap:
            "Newton's law of cooling is an approximation valid only for small temperature differences (typically ΔT < 30 K above ambient). For large temperature differences, the full T⁴ radiation law must be applied.",
          recallQuestion:
            'How does the cooling constant k depend on the surrounding temperature T_s in Kelvin?',
          recallAnswer:
            'Under radiative cooling, k is proportional to T_s³ (the cube of absolute surrounding temperature): k = (4 ε σ A T_s³) / (m · c).',
          isHighYield: true,
          specialType: 'newtons_cooling'
        }
      },
      {
        id: 'c_analytical_exponential',
        code: 'NC.02',
        title: 'Analytical Exponential Solution & Cooling Half-Life',
        shortCue: 'T(t) = T_s + (T₀ - T_s)e^(-kt); t_1/2 = ln(2)/k',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Integrating dT / (T - T_s) = -k dt from t = 0 (T = T₀) to time t yields the exact exponential solution: ln[(T - T_s) / (T₀ - T_s)] = -kt, which gives T(t) = T_s + (T₀ - T_s) e^(-kt). The cooling half-life is t_1/2 = ln(2) / k ≈ 0.693 / k.',
          formula: 'T(t) = T_s + (T_0 - T_s) e^{-kt}, \\quad t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}',
          formulaLabel: 'Exact Exponential Temperature Solution',
          example:
            'If body temperature drops from 80°C to 60°C in 5 minutes in a 20°C room (ΔT drops from 60 to 40, ratio 2/3), in the next 5 minutes ΔT will drop by another factor of 2/3, reaching T = 20 + 40 × (2/3) = 46.7°C.',
          recallQuestion:
            'What is the physical meaning of the time constant τ = 1/k in Newton cooling?',
          recallAnswer:
            'It is the time required for the excess temperature (T - T_s) to drop to 1/e (~36.8%) of its initial value.',
          isHighYield: true,
          specialType: 'interactive_cooling'
        },
        children: [
          {
            id: 'c_cool_sub1',
            name: 'Exponential Excess Decay',
            symbol: 'ΔT(t) = ΔT₀ e^(-kt)',
            formulaLatex: 'T(t) - T_s = (T_0 - T_s) e^{-kt}',
            memoryCue: 'Temperature difference decays exponentially toward zero',
            hasTrap: false
          },
          {
            id: 'c_cool_sub2',
            name: 'Cooling Half-Life',
            symbol: 't_1/2',
            formulaLatex: 't_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}',
            memoryCue: 'Time for excess temperature (T - T_s) to halve',
            hasTrap: true,
            trapNote: 'It is the excess temperature above ambient that halves, not the raw temperature.'
          }
        ]
      },
      {
        id: 'c_ncert_average_approx',
        code: 'NC.03',
        title: 'NCERT Average Rate Method & Common Exam Traps',
        shortCue: '(T₁ - T₂)/Δt = k[(T₁ + T₂)/2 - T_s]',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For small temperature changes from T₁ to T₂ in time interval Δt, NCERT and entrance exams use the arithmetic mean approximation: (T₁ - T₂) / Δt = k [ (T₁ + T₂)/2 - T_s ]. This converts differential equations into straightforward linear algebraic problems.',
          formula: '\\frac{T_1 - T_2}{\\Delta t} = k \\left( \\frac{T_1 + T_2}{2} - T_s \\right)',
          formulaLabel: 'NCERT Average Approximation Formula',
          example:
            'A body cools from 80°C to 60°C in 5 min in a 20°C ambient room: (80 - 60)/5 = 4 = k[(80 + 60)/2 - 20] = k[70 - 20] = 50k => k = 4/50 = 0.08 min⁻¹. To cool from 60°C to 50°C in time t: (60 - 50)/t = 0.08[(60 + 50)/2 - 20] = 0.08[55 - 20] = 0.08 × 35 = 2.8 => t = 10 / 2.8 ≈ 3.57 min.',
          examTrap:
            'Never assume cooling rate is constant! It takes longer to cool from 60°C to 40°C than from 80°C to 60°C because the temperature difference with the surroundings is smaller.',
          recallQuestion:
            'Why does taking the arithmetic average [(T₁ + T₂)/2] introduce a slight systematic error?',
          recallAnswer:
            'Because the true cooling curve is concave upward (exponential), so the arithmetic mean temperature is slightly higher than the true time-averaged temperature.',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Translational Kinetic Temperature',
    formulaLatex: '\\langle E_k \\rangle = \\frac{3}{2} k_B T',
    condition: 'Ideal gas molecule, 3 translational degrees of freedom',
    notes: 'kB = 1.38 × 10⁻²³ J/K; T in Kelvin',
    category: 'Thermometry & Gas Laws'
  },
  {
    name: 'Universal Linear Scale Calibration',
    formulaLatex: '\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100}',
    condition: 'Linear thermometric properties between LFP and UFP',
    notes: 'Coincidence at -40°C = -40°F; ΔC = ΔK = (5/9)ΔF',
    category: 'Thermometry & Gas Laws'
  },
  {
    name: 'Triple Point Gas Temperature',
    formulaLatex: 'T = 273.16 \\lim_{P_{\\text{tr}} \\to 0} \\left( \\frac{P}{P_{\\text{tr}}} \\right)',
    condition: 'Constant-volume gas thermometer calibration',
    notes: 'T_tr = 273.16 K (0.01°C) at 611.65 Pa',
    category: 'Thermometry & Gas Laws'
  },
  {
    name: 'Ideal Gas Equation of State',
    formulaLatex: 'P V = n R T = N k_B T, \\quad \\rho = \\frac{P M}{R T}',
    condition: 'Low pressure P → 0, high temperature T ≫ T_c',
    notes: 'R = 8.314 J/(mol·K); T must strictly be in Kelvin',
    category: 'Thermometry & Gas Laws'
  },
  {
    name: 'Linear Thermal Expansion',
    formulaLatex: '\\Delta L = L_0 \\alpha \\Delta T',
    condition: 'Small temperature changes in isotropic solids',
    notes: 'α in K⁻¹ or °C⁻¹; holes expand with the same α',
    category: 'Thermal Expansion & Stress'
  },
  {
    name: 'Area & Volume Expansion Ratios',
    formulaLatex: '\\beta \\approx 2\\alpha, \\quad \\gamma \\approx 3\\alpha',
    condition: 'Isotropic solids (equal α in all directions)',
    notes: 'Ratio α : β : γ = 1 : 2 : 3',
    category: 'Thermal Expansion & Stress'
  },
  {
    name: 'Density Thermal Variation',
    formulaLatex: '\\rho(T) \\approx \\rho_0 (1 - \\gamma \\Delta T)',
    condition: 'Constant mass expanding cubically with γ',
    notes: 'For water 0°C to 4°C, γ < 0 (density increases)',
    category: 'Thermal Expansion & Stress'
  },
  {
    name: 'Rigidly Clamped Thermal Stress',
    formulaLatex: '\\sigma = Y \\alpha \\Delta T, \\quad F = Y A \\alpha \\Delta T',
    condition: 'Completely unyielding end clamps preventing expansion',
    notes: 'Independent of initial rod length L₀',
    category: 'Thermal Expansion & Stress'
  },
  {
    name: "Mayer's Specific Heat Relation",
    formulaLatex: 'C_p - C_v = R, \\quad c_p - c_v = \\frac{R}{M}',
    condition: 'Ideal gas undergoing isobaric vs isochoric heating',
    notes: 'C_p > C_v due to boundary expansion work PΔV',
    category: 'Calorimetry & Phase Change'
  },
  {
    name: 'Dulong-Petit Molar Heat Law',
    formulaLatex: 'C_m \\approx 3 R \\approx 24.94 \\;\\text{J/(mol}\\cdot\\text{K)}',
    condition: 'Elemental solid crystals at room temperature and above',
    notes: '6 lattice vibration degrees of freedom (3 kinetic + 3 potential)',
    category: 'Calorimetry & Phase Change'
  },
  {
    name: 'Principle of Calorimetry',
    formulaLatex: '\\sum Q = 0 \\iff Q_{\\text{lost}} = Q_{\\text{gained}}',
    condition: 'Thermally isolated adiabatic container',
    notes: 'Include water equivalent W = m_cal(c_cal/c_w)',
    category: 'Calorimetry & Phase Change'
  },
  {
    name: 'Latent Heat Phase Transition',
    formulaLatex: 'Q = m L, \\quad L_f = 334\\;\\text{kJ/kg}, \\quad L_v = 2260\\;\\text{kJ/kg}',
    condition: 'Isothermal first-order melting or boiling',
    notes: 'L_v is ~6.8× larger than L_f for water',
    category: 'Calorimetry & Phase Change'
  },
  {
    name: "Fourier's Conduction Heat Current",
    formulaLatex: 'H = \\frac{dQ}{dt} = \\frac{k A (T_1 - T_2)}{L}',
    condition: 'Steady-state 1D heat conduction through a uniform slab',
    notes: 'Thermal resistance R_th = L / (kA)',
    category: 'Heat Transfer & Newton Cooling'
  },
  {
    name: 'Stefan-Boltzmann Radiation Law',
    formulaLatex: 'P_{\\text{net}} = \\varepsilon \\sigma A (T^4 - T_s^4)',
    condition: 'Radiating body in enclosure at ambient temperature Ts',
    notes: 'σ = 5.67 × 10⁻⁸ W/(m²·K⁴); T strictly in Kelvin',
    category: 'Heat Transfer & Newton Cooling'
  },
  {
    name: "Wien's Displacement Law",
    formulaLatex: '\\lambda_{\\max} T = b = 2.898 \\times 10^{-3} \\;\\text{m}\\cdot\\text{K}',
    condition: 'Blackbody thermal spectral distribution',
    notes: 'Higher T shifts spectral peak to shorter wavelengths',
    category: 'Heat Transfer & Newton Cooling'
  },
  {
    name: "Newton's Law of Cooling",
    formulaLatex: 'T(t) = T_s + (T_0 - T_s) e^{-kt}, \\quad \\frac{T_1 - T_2}{\\Delta t} = k \\left( \\frac{T_1 + T_2}{2} - T_s \\right)',
    condition: 'Small temperature excess (T - Ts) ≪ Ts',
    notes: 'Half-life t_1/2 = ln(2)/k ≈ 0.693/k',
    category: 'Heat Transfer & Newton Cooling'
  }
];

/* ── 6 Cross-Concept Scientific Links ─────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_thermal_stress_young',
    sourceId: 'c_thermal_stress',
    targetId: 'c_hookes_law',
    sourceModuleId: 'm4',
    targetModuleId: 'chapter8_m2',
    label: "Hooke's Law & Elastic Modulus",
    relationship: 'Thermal strain ε = αΔT converted to stress via Young’s modulus σ = Yε',
    significance: 'Bridges Chapter 10 thermal expansion with Chapter 8 mechanical properties of solids.'
  },
  {
    id: 'link_ideal_gas_kinetic_theory',
    sourceId: 'c_gas_laws_synthesis',
    targetId: 'c_kinetic_gas_pressure',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter13_m1',
    label: 'Kinetic Theory of Gases',
    relationship: 'PV = nRT derived microscopically from molecular momentum changes P = ⅓ ρ v_rms²',
    significance: 'Connects macroscopic gas thermodynamics to statistical mechanics in Chapter 13.'
  },
  {
    id: 'link_mayer_first_law',
    sourceId: 'c_mayers_relation',
    targetId: 'c_first_law_thermodynamics',
    sourceModuleId: 'm5',
    targetModuleId: 'chapter11_m2',
    label: 'First Law of Thermodynamics',
    relationship: 'C_p - C_v = R originates from ΔQ = ΔU + PΔV at constant pressure',
    significance: 'Direct physical foundation for Chapter 11 thermodynamics engine cycles.'
  },
  {
    id: 'link_convection_archimedes',
    sourceId: 'c_convection_buoyancy',
    targetId: 'c_buoyancy_archimedes',
    sourceModuleId: 'm8',
    targetModuleId: 'chapter9_m1',
    label: "Archimedes' Buoyancy Principle",
    relationship: 'Thermal expansion decreases fluid density, driving Archimedes buoyant upthrust',
    significance: 'Direct application of Chapter 9 fluid statics to natural convection circulation.'
  },
  {
    id: 'link_anharmonic_interatomic',
    sourceId: 'c_potential_well_expansion',
    targetId: 'c_interatomic_forces',
    sourceModuleId: 'm4',
    targetModuleId: 'chapter8_m1',
    label: 'Interatomic Potential Curves',
    relationship: 'Anharmonicity of Lennard-Jones style wells explains both solids elasticity and expansion',
    significance: 'Unifies solid state lattice mechanics with macroscopic thermal expansion.'
  },
  {
    id: 'link_stefan_cooling_derivation',
    sourceId: 'c_radiation_stefan_wien',
    targetId: 'c_newtons_cooling_law',
    sourceModuleId: 'm8',
    targetModuleId: 'm9',
    label: 'Taylor Radiation Approximation',
    relationship: 'First-order Taylor expansion of (T⁴ - Ts⁴) gives linear excess cooling dT/dt = -kΔT',
    significance: 'Connects modern nonlinear radiation mechanics to classical empirical cooling laws.'
  }
];

/* ── 5 Micro-Challenge Questions (Exam Traps) ─────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Scale Coincidence Trap',
    topic: 'Thermometry Scale Conversions',
    prompt:
      'At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?',
    hint: 'Set C = F = x in the conversion formula C/100 = (F - 32)/180 and solve for x.',
    solution:
      'x / 100 = (x - 32) / 180 ⟹ 1.8 x = x - 32 ⟹ 0.8 x = -32 ⟹ x = -40. Thus -40°C = -40°F.',
    conceptRef: 'c_linear_calibration'
  },
  {
    id: 2,
    title: 'Thermal Stress Length Invariance',
    topic: 'Rigidly Clamped Thermal Stress',
    prompt:
      'Two steel rods of identical material and cross-sectional area, but with lengths 1 m and 4 m, are rigidly clamped at their ends and heated by 50°C. Which rod experiences greater thermal stress?',
    hint: 'Recall that thermal strain is ΔL / L₀ = α ΔT. Does length cancel out when computing stress σ = Y ε?',
    solution:
      'Both experience the EXACT same thermal stress! σ = Y α ΔT. Because both free expansion and elastic compression scale linearly with L₀, the initial length completely cancels out.',
    conceptRef: 'c_thermal_stress'
  },
  {
    id: 3,
    title: 'Ice-Water Mixture Equilibrium',
    topic: 'Calorimetry & Latent Heat Balance',
    prompt:
      '100 g of ice at 0°C is added to 100 g of water at 40°C in an adiabatic calorimeter. What is the final equilibrium temperature of the mixture?',
    hint: 'Compare the heat released by water cooling to 0°C (Q = m c ΔT) with the heat needed to melt all ice (Q = m L_f).',
    solution:
      'Water cooling from 40°C to 0°C releases Q_avail = 100 · 1 · 40 = 4000 cal. To melt all 100 g of ice requires Q_req = 100 · 80 = 8000 cal. Since Q_avail < Q_req, only 4000/80 = 50 g of ice melts. The system reaches equilibrium as a 50 g ice + 150 g water mixture at exactly 0°C!',
    conceptRef: 'c_energy_conservation_mix'
  },
  {
    id: 4,
    title: 'Composite Slabs Interface Temperature',
    topic: 'Heat Conduction & Thermal Resistance',
    prompt:
      'Two slabs of identical thickness L and area A, but with thermal conductivities k₁ = 200 W/(m·K) and k₂ = 100 W/(m·K), are placed in series. The outer faces are maintained at 100°C and 0°C. Find the interface temperature.',
    hint: 'Use the thermal resistance analogy: R_th = L / (kA). Equate the heat currents through both slabs.',
    solution:
      'R₁ = L / (200 A) and R₂ = L / (100 A) = 2 R₁. Current H is equal: (100 - T_int)/R₁ = (T_int - 0)/(2 R₁) ⟹ 2(100 - T_int) = T_int ⟹ 200 - 2 T_int = T_int ⟹ 3 T_int = 200 ⟹ T_int = 200/3 ≈ 66.7°C.',
    conceptRef: 'c_thermal_resistance'
  },
  {
    id: 5,
    title: 'Newton Cooling Successive Intervals',
    topic: 'Newton’s Law of Cooling',
    prompt:
      'A liquid cools from 70°C to 60°C in 5 minutes in a room at 30°C. Will it take more, less, or equal time to cool from 60°C to 50°C?',
    hint: 'Cooling rate is proportional to excess temperature (T - T_s). In the second interval, is (T - T_s) larger or smaller?',
    solution:
      'It takes MORE than 5 minutes. The average excess temperature during 70°C → 60°C is 65 - 30 = 35°C. During 60°C → 50°C, the average excess is 55 - 30 = 25°C. Since the driving temperature gradient is smaller, heat is lost more slowly, requiring t = 5 × (35 / 25) = 7.0 minutes.',
    conceptRef: 'c_ncert_average_approx'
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
