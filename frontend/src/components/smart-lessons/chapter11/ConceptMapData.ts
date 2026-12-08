/**
 * IISER SmartPrep — Chapter 11 Thermodynamics
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 9 Core Syllabus Modules covering:
 * 1. Thermal equilibrium and Zeroth law (transitive equilibrium, empirical temperature, state indicator)
 * 2. Heat, internal energy and work (state function U = f/2 nRT vs path functions Q and W = ∫P dV)
 * 3. First law of thermodynamics (Q = ΔU + W, cyclic paths ∮dU = 0, differential dQ = dU + P dV)
 * 4. Specific heat capacities of gases (C_v, C_p, Mayer's relation C_p - C_v = R, adiabatic index γ = C_p/C_v)
 * 5. State variables and equation of state (intensive vs extensive, ideal gas PV = nRT, van der Waals)
 * 6. Thermodynamic processes and P-V diagrams (isothermal, adiabatic PV^γ = const, isobaric, isochoric, cyclic area)
 * 7. Second law and heat engines (Kelvin-Planck & Clausius statements, engine η = 1 - Q_C/Q_H, refrigerator COP β)
 * 8. Reversible and irreversible processes (quasi-static non-dissipative, free expansion, entropy increase ΔS ≥ 0)
 * 9. Carnot engine and cycle (4 reversible stages, maximum efficiency η = 1 - T_C/T_H, absolute Kelvin scale)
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
    | 'First Law & Work Integrals'
    | 'Gas Capacities & Mayer Relation'
    | 'Thermodynamic Processes & PV'
    | 'Second Law & Carnot Engine';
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
    | 'first_law_balance'
    | 'processes_pv'
    | 'carnot_cycle'
    | 'interactive_process'
    | 'interactive_carnot';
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
  title: 'Energy Foundations, Gas Capacities & State Variables',
  subtitle: 'Zeroth Law, Boundary Transfers, First Law Balance & Molecular Degrees of Freedom',
  description:
    'Establishes thermal equilibrium, internal energy U, boundary heat Q and work W, First Law conservation Q = ΔU + W, Mayer’s relation C_p - C_v = R, and intensive vs extensive state variables.',
  accentColor: '#F59E0B',
  pedagogicalRole: 'Foundational Energy Conservation & State Formulations',
  moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Processes, Second Law, Irreversibility & The Carnot Engine',
  subtitle: 'P-V Trajectories, Direction of Time, Entropy & Maximum Theoretical Efficiency',
  description:
    'Analyzes isothermal, adiabatic, isobaric, and isochoric paths, the Second Law (Kelvin-Planck & Clausius statements), sources of irreversibility, entropy increase, and the ultimate Carnot efficiency limit.',
  accentColor: '#10B981',
  pedagogicalRole: 'Thermodynamic Paths, Directionality & Conversion Limits',
  moduleIds: ['m6', 'm7', 'm8', 'm9']
};

/* ── 9 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Thermal Equilibrium and Zeroth Law ────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Thermal Equilibrium and the Zeroth Law of Thermodynamics',
    shortTitle: 'Equilibrium & Zeroth',
    conceptCue: 'Thermal contact, diathermic boundaries, transitive equilibrium, and temperature as a scalar indicator',
    color: 'amber',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Energy In Transit Transition',
      description: 'When systems are not in thermal equilibrium, temperature gradients drive boundary energy transfers: heat and work'
    },
    concepts: [
      {
        id: 'c_thermal_equilibrium',
        code: 'TD.01',
        title: 'Thermal Equilibrium & Diathermic Boundaries',
        shortCue: 'Zero net heat flow; Equal empirical temperature',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Two macroscopic systems separated by a heat-conducting (diathermic) wall are in thermal equilibrium when all thermodynamic state variables (P, V, T) remain stationary in time and zero net heat flows between them. An adiabatic wall completely prevents heat exchange.',
          formula: 'T_A = T_B \\iff \\left( \\frac{dQ}{dt} \\right)_{A \\to B} = \\left( \\frac{dQ}{dt} \\right)_{B \\to A}',
          formulaLabel: 'Thermal Equilibrium Condition',
          example:
            'A hot cup of coffee left in a room reaches thermal equilibrium when its temperature equals room temperature and heat exchange rates balance.',
          examTrap:
            'Thermal equilibrium requires only equality of temperature (T_A = T_B). It does NOT require equal pressures, volumes, or total internal energies!',
          recallQuestion:
            'What macroscopic physical condition defines thermal equilibrium between two bodies in contact?',
          recallAnswer:
            'Thermal equilibrium is characterized by zero net heat transfer across a diathermic boundary, which occurs if and only if both bodies possess identical temperatures.',
          isHighYield: true
        }
      },
      {
        id: 'c_zeroth_law_axiom',
        code: 'TD.02',
        title: 'Zeroth Law & Temperature as State Function',
        shortCue: 'If A ~ C and B ~ C, then A ~ B',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Zeroth Law of Thermodynamics: If two thermodynamic systems A and B are each in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other. This establishes thermal equilibrium as an equivalence relation, proving the existence of a single scalar state function called temperature.',
          formula: 'T_A = T_C \\quad \\text{and} \\quad T_B = T_C \\implies T_A = T_B',
          formulaLabel: 'Zeroth Law Mathematical Statement',
          example:
            'A thermometer C reading 37.0°C in patient A and 37.0°C in calibration bath B guarantees A and B would experience zero net heat exchange if placed in thermal contact.',
          examTrap:
            'The Zeroth Law is not a mathematical triviality; it is an experimental fact about the physical world that validates thermometers as universal measuring instruments.',
          recallQuestion:
            'Why does the Zeroth Law prove that temperature is a true thermodynamic state variable?',
          recallAnswer:
            'Because it proves that all systems in mutual thermal equilibrium share an identical numerical scalar parameter (T) that depends solely on their current equilibrium state.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Heat, Internal Energy and Work ────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Heat, Internal Energy and Thermodynamic Work',
    shortTitle: 'Heat, U & Work',
    conceptCue: 'State function U = (f/2)nRT vs path functions Q and W = ∫P dV across system boundaries',
    color: 'cyan',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Conservation Synthesis',
      description: 'Equating boundary transfers Q and W to the internal energy change ΔU establishes the First Law'
    },
    concepts: [
      {
        id: 'c_internal_energy_nature',
        code: 'EW.01',
        title: 'Internal Energy U as a True State Function',
        shortCue: 'U = (f/2) n R T; ΔU = n C_v ΔT; ∮ dU = 0',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Internal energy U is an extensive state function representing the sum of all microscopic kinetic energies (translational, rotational, vibrational) of all molecules in a system. For an ideal gas, intermolecular potential energy is zero, so U depends STRICTLY on temperature: U = (f/2) nRT. For any cyclic process, ∮ dU = 0.',
          formula: 'U = \\frac{f}{2} n R T, \\quad \\Delta U = n C_v \\Delta T',
          formulaLabel: 'Ideal Gas Internal Energy Formula',
          example:
            'When 1 mole of helium (monoatomic, f = 3) is heated from 300 K to 400 K by any process (isobaric, isochoric, or polytropic), its internal energy change is ALWAYS ΔU = (3/2)(1)(8.314)(100) ≈ 1247 J.',
          examTrap:
            'ΔU = n C_v ΔT is universally true for ANY process in an ideal gas, not just constant-volume processes! C_v appears here because dU/dT = n C_v by definition.',
          recallQuestion:
            'Does the internal energy change ΔU of an ideal gas depend on the thermodynamic path taken between state 1 and state 2?',
          recallAnswer:
            'No. U is a state function; ΔU = U₂ - U₁ depends exclusively on the initial and final temperatures (T₁ and T₂), completely independent of the path.',
          isHighYield: true
        }
      },
      {
        id: 'c_thermodynamic_work_pv',
        code: 'EW.02',
        title: 'Thermodynamic Work Integral & Sign Conventions',
        shortCue: 'W = ∫ P dV; Area under P–V trajectory',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Thermodynamic work is energy transferred across a system boundary via macroscopic displacement against external force. In quasi-static volume changes: W = ∫ P dV. On a P–V diagram, work equals the area under the trajectory. Physics sign convention: W > 0 for expansion (work done BY system); W < 0 for compression (work done ON system).',
          formula: 'W = \\int_{V_1}^{V_2} P \\, dV',
          formulaLabel: 'Quasi-Static Work Integral',
          example:
            'In a cycle traversed clockwise on a P–V diagram, expansion occurs at higher pressures than compression, yielding positive net work (engine). Counterclockwise cycles consume net work (refrigerator).',
          examTrap:
            'Chemistry and physics use OPPOSITE signs for work! Physics: First law is Q = ΔU + W (W > 0 for expansion). Chemistry: ΔU = Q + W (W < 0 for expansion). Always use physics conventions in IISER IAT.',
          recallQuestion:
            'What physical quantity does the area enclosed by a closed loop on a P–V indicator diagram represent?',
          recallAnswer:
            'It represents the net thermodynamic work exchanged per cycle: positive work if traced clockwise (heat engine) and negative work if counterclockwise (refrigerator).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: First Law of Thermodynamics ───────────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'First Law of Thermodynamics — Universal Energy Conservation',
    shortTitle: 'First Law',
    conceptCue: 'Universal energy conservation Q = ΔU + W, differential form dQ = dU + P dV, and cyclic path conservation',
    color: 'violet',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Molar Capacities Transition',
      description: 'Applying the First Law to constant-volume and constant-pressure heating derives C_v and C_p'
    },
    concepts: [
      {
        id: 'c_first_law_conservation',
        code: 'FL.01',
        title: 'First Law Formulation: Q = ΔU + W',
        shortCue: 'dQ = dU + dW = dU + P dV',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The First Law of Thermodynamics is the principle of conservation of energy applied to thermodynamic systems: The net heat added to a system Q equals the increase in its internal energy ΔU plus the work done by the system W: Q = ΔU + W. In differential form: dQ = dU + P dV.',
          formula: 'Q = \\Delta U + W, \\quad dQ = dU + P \\, dV',
          formulaLabel: 'First Law of Thermodynamics',
          example:
            'If 500 J of heat is added to a gas and the gas expands doing 200 J of work on a piston, internal energy increases by ΔU = Q - W = 500 - 200 = 300 J (temperature rises).',
          examTrap:
            'In an isothermal expansion of an ideal gas (ΔT = 0 ⟹ ΔU = 0), all absorbed heat is converted directly into work (Q = W). This does NOT violate the Second Law because it is not a closed cycle!',
          recallQuestion:
            'What does the First Law state for a complete cyclic thermodynamic process?',
          recallAnswer:
            'Since the initial and final states are identical, ΔU = 0 for any closed cycle, so net heat absorbed equals net work done: Q_net = W_net (∮ dQ = ∮ dW).',
          isHighYield: true,
          specialType: 'first_law_balance'
        }
      },
      {
        id: 'c_four_constraint_paths',
        code: 'FL.02',
        title: 'First Law on Fundamental Constraint Paths',
        shortCue: 'Isochoric W=0; Adiabatic Q=0; Isothermal ΔU=0',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Applying Q = ΔU + W to standard constraints: (1) Isochoric (dV = 0): W = 0 ⟹ Q_v = ΔU = n C_v ΔT; (2) Isobaric (dP = 0): Q_p = n C_p ΔT, W = PΔV; (3) Isothermal (dT = 0): ΔU = 0 ⟹ Q = W = nRT ln(V₂/V₁); (4) Adiabatic (dQ = 0): Q = 0 ⟹ W = -ΔU = n C_v (T₁ - T₂).',
          formula: 'Q_v = \\Delta U, \\quad Q = W \\; (T = \\text{const}), \\quad W = -\\Delta U \\; (Q = 0)',
          formulaLabel: 'Path Energy Accounting Summary',
          example:
            'In an adiabatic expansion (Q = 0), the gas does positive work (W > 0) strictly at the expense of its own internal energy (ΔU = -W < 0), causing the gas to cool down significantly.',
          examTrap:
            'Free expansion of an ideal gas into a vacuum is adiabatic (Q = 0) and unresisted (W = 0), so ΔU = 0 and temperature does not change, even though it is completely irreversible!',
          recallQuestion:
            'Why does an ideal gas cool down during a reversible adiabatic expansion?',
          recallAnswer:
            'Because zero heat enters the system (Q = 0), so the mechanical work performed by the expanding gas is drawn entirely from its internal energy: W = -ΔU > 0 ⟹ ΔU < 0 (temperature drops).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: Specific Heat Capacities of Gases ─────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Specific Heat Capacities of Gases — C_v, C_p and Mayer’s Relation',
    shortTitle: 'Specific Heats',
    conceptCue: 'Molar capacities C_v = (f/2)R, C_p = (f/2 + 1)R, Mayer’s relation C_p - C_v = R, and adiabatic index γ',
    color: 'amber',
    iconName: 'Sparkles',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Equation of State Link',
      description: 'Specific heats relate temperature changes to pressure-volume coordinates via the equation of state'
    },
    concepts: [
      {
        id: 'c_mayers_relation_derivation',
        code: 'SH.01',
        title: "Mayer's Relation & Physical Origin of C_p > C_v",
        shortCue: 'C_p - C_v = R; Boundary expansion work PΔV',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Mayer's relation states that for 1 mole of an ideal gas, molar heat capacity at constant pressure C_p exceeds that at constant volume C_v by the universal gas constant R: C_p - C_v = R. At constant volume, all heat increases internal energy (dQ_v = dU). At constant pressure, heat must increase internal energy AND perform boundary expansion work: dQ_p = dU + P dV = dU + R dT, yielding C_p = C_v + R.",
          formula: 'C_p - C_v = R, \\quad c_p - c_v = \\frac{R}{M}',
          formulaLabel: "Mayer's Equation for Ideal Gases",
          example:
            'For air (predominantly diatomic N₂ and O₂, f = 5): C_v = 5/2 R ≈ 20.8 J/(mol·K), C_p = 7/2 R ≈ 29.1 J/(mol·K), and C_p - C_v = R = 8.314 J/(mol·K).',
          examTrap:
            'Be vigilant about units! For molar heat capacities, C_p - C_v = R. For specific heat capacities (per unit mass), c_p - c_v = R/M. Dividing by molar mass M is essential.',
          recallQuestion:
            'Physically, why is C_p always strictly greater than C_v for any gas?',
          recallAnswer:
            'Because at constant pressure, the gas expands as it is heated, performing external work (PΔV = nRΔT) against the surroundings, requiring extra heat input beyond the internal energy increase.',
          isHighYield: true
        }
      },
      {
        id: 'c_degrees_of_freedom_gamma',
        code: 'SH.02',
        title: 'Degrees of Freedom & Adiabatic Index γ',
        shortCue: 'γ = C_p / C_v = 1 + 2/f; Equipartition Theorem',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The equipartition theorem states that each quadratic degree of freedom contributes (1/2) k_B T of energy per molecule, or (1/2) R T per mole. A gas with f degrees of freedom has C_v = (f/2) R, C_p = (f/2 + 1) R, and adiabatic index γ = C_p / C_v = 1 + 2/f. Values: Monoatomic (f=3, γ=5/3 ≈ 1.67); Diatomic rigid (f=5, γ=7/5 = 1.40); Polyatomic linear (f=5, γ=1.40); Polyatomic non-linear (f=6, γ=4/3 ≈ 1.33).',
          formula: 'C_v = \\frac{f}{2} R, \\quad C_p = \\left( \\frac{f}{2} + 1 \\right) R, \\quad \\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f}',
          formulaLabel: 'Equipartition Specific Heat Formulations',
          example:
            'For a mixture of n₁ moles of gas with (C_v1, γ₁) and n₂ moles with (C_v2, γ₂): C_v,mix = (n₁ C_v1 + n₂ C_v2) / (n₁ + n₂) and γ_mix = C_p,mix / C_v,mix.',
          examTrap:
            'At high temperatures, vibrational degrees of freedom "unfreeze", adding 2 degrees of freedom (1 kinetic + 1 potential) per vibrational mode, increasing C_v and decreasing γ.',
          recallQuestion:
            'What is the theoretical adiabatic index γ for a rigid non-linear triatomic gas (such as water vapor)?',
          recallAnswer:
            'A non-linear molecule has 3 translational + 3 rotational degrees of freedom (f = 6), so C_v = 3R, C_p = 4R, and γ = 4/3 ≈ 1.33.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: State Variables and Equation of State ─────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Thermodynamic State Variables and Equation of State',
    shortTitle: 'State Variables',
    conceptCue: 'Intensive vs extensive variables, partition test, ideal gas state PV = nRT, and van der Waals parameters',
    color: 'cyan',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Trajectory Transition',
      description: 'Connecting thermodynamic states along continuous equilibrium paths generates process curves on P-V diagrams'
    },
    concepts: [
      {
        id: 'c_intensive_vs_extensive',
        code: 'SV.01',
        title: 'Intensive vs Extensive State Properties',
        shortCue: 'Partition test: Halved (Extensive) vs Unchanged (Intensive)',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Thermodynamic state variables define the macroscopic equilibrium state of a system. Intensive variables are independent of system size/mass (e.g. Pressure P, Temperature T, Density ρ, Molar Volume V_m). Extensive variables scale linearly with system size/mass (e.g. Volume V, Internal Energy U, Enthalpy H, Entropy S, Mass m). The ratio of two extensive variables is always intensive (e.g. ρ = m/V).',
          formulaLabel: 'Variable Classification Axioms',
          example:
            'If an isolated room at 300 K and 1 atm with volume V is divided in half by an imaginary partition, each half still has T = 300 K and P = 1 atm (intensive), but half the volume V/2 and half the internal energy U/2 (extensive).',
          examTrap:
            'Specific heat capacity c (per kg) and molar heat capacity C_m (per mole) are INTENSIVE properties, whereas total heat capacity C (J/K) is EXTENSIVE.',
          recallQuestion:
            'How does the "partition test" distinguish between intensive and extensive thermodynamic variables?',
          recallAnswer:
            'Introduce an imaginary dividing wall cutting the system in half: properties that remain unchanged are intensive; properties that are halved are extensive.',
          isHighYield: false
        }
      },
      {
        id: 'c_equation_of_state_real',
        code: 'SV.02',
        title: 'Equation of State: Ideal & Van der Waals',
        shortCue: 'PV = nRT; [P + a(n/V)²][V - nb] = nRT',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'An equation of state relates state variables P, V, T, and n in thermodynamic equilibrium. For ideal gases: PV = nRT. For real gases, Johannes van der Waals introduced two molecular corrections: (1) Attractive intermolecular forces reduce measured pressure by an internal cohesion term a(n/V)²; (2) Finite molecular volume reduces free volume by an excluded volume nb.',
          formula: 'P V = n R T, \\quad \\left( P + \\frac{a n^2}{V^2} \\right) (V - n b) = n R T',
          formulaLabel: 'Ideal & Van der Waals Equations of State',
          example:
            'At high temperatures and low pressures (P → 0, V → ∞), the terms a/V² and b become negligible, and the van der Waals equation reduces smoothly to PV = nRT.',
          examTrap:
            'The SI units of van der Waals constant a are N·m⁴/mol² or Pa·m⁶/mol² (measures intermolecular attraction). Constant b has units m³/mol (measures 4× the actual molecular volume).',
          recallQuestion:
            'What physical corrections does the van der Waals equation introduce over the ideal gas equation?',
          recallAnswer:
            'It accounts for attractive intermolecular forces (via pressure correction a/V²) and finite non-zero molecular volume (via excluded volume correction b).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Thermodynamic Processes and P-V Diagrams ─────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Thermodynamic Processes and P-V Diagrams',
    shortTitle: 'Processes & PV',
    conceptCue: 'Isothermal, adiabatic PV^γ = const, isobaric, isochoric paths, work integrals, and cyclic loop areas',
    color: 'emerald',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Directionality Transition',
      description: 'While the First Law allows any process conserving energy, the Second Law dictates which processes can naturally proceed'
    },
    concepts: [
      {
        id: 'c_isothermal_process',
        code: 'PR.01',
        title: 'Isothermal Process (T = const, ΔU = 0)',
        shortCue: 'PV = const; W = nRT ln(V₂/V₁); Slope = -P/V',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'An isothermal process occurs at constant temperature (dT = 0). For an ideal gas: ΔU = 0, so Q = W. Work done: W = ∫ P dV = nRT ln(V₂/V₁) = nRT ln(P₁/P₂). The path on a P–V diagram is an equilateral hyperbola with slope (dP/dV)_iso = -P/V. For an expansion (V₂ > V₁), Q = W > 0 (heat is absorbed and fully converted to work).',
          formula: 'W = n R T \\ln\\left( \\frac{V_2}{V_1} \\right) = n R T \\ln\\left( \\frac{P_1}{P_2} \\right), \\quad \\Delta U = 0, \\quad Q = W',
          formulaLabel: 'Isothermal Work & Energy Equations',
          example:
            'Slowly compressing a gas inside a cylinder with conducting walls immersed in a large constant-temperature water bath maintains isothermal conditions.',
          examTrap:
            'An isothermal process requires a conducting (diathermic) container and quasi-statically SLOW execution to allow complete thermal equilibration with the surroundings.',
          recallQuestion:
            'What is the bulk modulus of elasticity of an ideal gas during an isothermal process?',
          recallAnswer:
            'Isothermal bulk modulus B_iso = -V (dP/dV)_iso = P (the pressure of the gas itself).',
          isHighYield: true
        }
      },
      {
        id: 'c_adiabatic_process',
        code: 'PR.02',
        title: 'Adiabatic Process (Q = 0, PV^γ = const)',
        shortCue: 'PV^γ = const; TV^(γ-1) = const; Slope = -γP/V',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'An adiabatic process involves zero heat exchange with the surroundings (Q = 0). It requires a perfectly insulating wall or extremely rapid execution. Governing relations: PV^γ = const, TV^(γ-1) = const, and P^(1-γ) T^γ = const. Work done: W = (P₁V₁ - P₂V₂) / (γ - 1) = nR(T₁ - T₂) / (γ - 1) = -ΔU. The slope on a P–V diagram is (dP/dV)_adiab = -γ(P/V), which is γ times steeper than an isotherm!',
          formula: 'P V^\\gamma = \\text{const}, \\quad W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{n R (T_1 - T_2)}{\\gamma - 1} = -\\Delta U',
          formulaLabel: 'Adiabatic Process & Work Formula',
          example:
            'Bursting of a vehicle tyre or propagation of sound waves through air (Laplace correction) are adiabatic processes because pressure variations occur too rapidly for heat transfer.',
          examTrap:
            'On a P–V diagram starting from the SAME initial point (P₀, V₀), for an EXPANSION to volume V₁, the adiabatic curve falls BELOW the isotherm (W_iso > W_adiab). For a COMPRESSION to volume V₂, the adiabatic curve rises ABOVE the isotherm (|W_adiab| > |W_iso|)!',
          recallQuestion:
            'Why is the slope of an adiabatic curve on a P–V diagram steeper than an isothermal curve by a factor of γ?',
          recallAnswer:
            'Because in an adiabatic expansion, not only does volume increase (which lowers pressure), but temperature also drops due to internal work, further lowering the pressure: |dP/dV|_adiab = γ |dP/dV|_iso.',
          isHighYield: true,
          specialType: 'processes_pv'
        }
      },
      {
        id: 'c_isobaric_isochoric_cyclic',
        code: 'PR.03',
        title: 'Isobaric, Isochoric & Closed Cyclic Work',
        shortCue: 'W_isobaric = PΔV; W_isochoric = 0; W_net = Loop Area',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Isobaric (P = const): W = P(V₂ - V₁) = nR(T₂ - T₁), Q = n C_p ΔT, ΔU = n C_v ΔT; fraction of heat converted to work is W/Q = (C_p - C_v)/C_p = 1 - 1/γ. Isochoric (V = const): W = 0, Q = ΔU = n C_v ΔT. Cyclic: System returns to initial state (ΔU = 0, ΔT = 0), net work W_net = ∮ P dV equals the enclosed area of the loop.',
          formula: 'W_{\\text{isobaric}} = P (V_2 - V_1), \\quad W_{\\text{isochoric}} = 0, \\quad W_{\\text{net}} = \\text{Enclosed Area}',
          formulaLabel: 'Isobaric, Isochoric & Cyclic Work Relations',
          example:
            'For an ideal monoatomic gas (γ = 5/3) heated isobarically, the fraction of heat converted into expansion work is W/Q = 1 - 3/5 = 2/5 (40%), while 60% increases internal energy.',
          examTrap:
            'For a given volume expansion ΔV from a common state, W_isobaric > W_isothermal > W_adiabatic > W_isochoric (0). Memorize this hierarchy!',
          recallQuestion:
            'What fraction of heat supplied to a diatomic gas (γ = 1.4) during an isobaric expansion is converted into work?',
          recallAnswer:
            'W/Q = (C_p - C_v) / C_p = R / ((7/2)R) = 2/7 ≈ 28.6%. The remaining 71.4% increases internal energy.',
          isHighYield: true,
          specialType: 'interactive_process'
        }
      }
    ]
  },

  /* ── Module 07: Second Law of Thermodynamics and Heat Engines ─────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Second Law of Thermodynamics and Heat Engines',
    shortTitle: 'Second Law',
    conceptCue: 'Kelvin-Planck & Clausius statements, engine efficiency η = 1 - Q_C/Q_H, and refrigerator COP β',
    color: 'amber',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Entropy Transition',
      description: 'The Second Law establishes that real physical processes are irreversible and generate entropy'
    },
    concepts: [
      {
        id: 'c_second_law_statements',
        code: 'SL.01',
        title: 'Kelvin-Planck & Clausius Statements',
        shortCue: 'No 100% heat engine; No spontaneous cold-to-hot transfer',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'The Second Law dictates the direction of spontaneous physical processes: (1) Kelvin-Planck Statement: It is impossible to construct a cyclic heat engine whose sole effect is to extract heat from a single reservoir and convert it completely into work (no heat engine can have 100% efficiency, η < 1); (2) Clausius Statement: It is impossible to construct a cyclic refrigerator whose sole effect is to transfer heat from a colder body to a hotter body without requiring external work input. Both statements are logically equivalent.',
          formulaLabel: 'Second Law Axiomatic Statements',
          example:
            'An ocean liner cannot propel itself by absorbing heat from the ocean water and converting it into work without rejecting heat to a colder sink (Kelvin-Planck violation, perpetual motion machine of the second kind).',
          examTrap:
            'The Second Law does NOT state that heat cannot be completely converted into work; an isothermal expansion converts 100% of heat into work (Q = W). It states that this cannot happen in a CONTINUOUS CYCLIC PROCESS without heat rejection.',
          recallQuestion:
            'How can you prove that a violation of the Clausius statement implies a violation of the Kelvin-Planck statement?',
          recallAnswer:
            'Couple a hypothetical work-free Clausius refrigerator (transferring Q_C from cold to hot) with a regular heat engine operating between the same reservoirs. The combined system extracts net heat (Q_H - Q_C) and produces work W without rejecting any heat, violating Kelvin-Planck.',
          isHighYield: true
        }
      },
      {
        id: 'c_heat_engine_refrigerator_cop',
        code: 'SL.02',
        title: 'Heat Engine Efficiency & Refrigerator COP',
        shortCue: 'η = W/Q_H = 1 - Q_C/Q_H; β = Q_C / W',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A heat engine absorbs heat Q_H from a hot source at T_H, performs net work W, and rejects waste heat Q_C to a cold sink at T_C. Thermal efficiency is η = W / Q_H = (Q_H - Q_C) / Q_H = 1 - Q_C/Q_H. A refrigerator extracts heat Q_C from a cold space using external work W, rejecting Q_H = Q_C + W. Coefficient of Performance: COP β = Q_C / W = Q_C / (Q_H - Q_C). For a heat pump, α = Q_H / W = 1 + β.',
          formula: '\\eta = 1 - \\frac{Q_C}{Q_H}, \\quad \\beta = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C}, \\quad \\alpha_{\\text{heat pump}} = 1 + \\beta',
          formulaLabel: 'Engine Efficiency & Refrigerator COP Equations',
          example:
            'An engine absorbs 10 kJ of heat from a furnace and rejects 6 kJ to the atmosphere: efficiency is η = 1 - 6/10 = 0.40 (40%), and useful work is W = 4 kJ.',
          examTrap:
            'COP of a refrigerator can easily exceed 1 (typically 3 to 6 in household refrigerators). Efficiency of a heat engine can NEVER exceed 1 (always η < 1). Do not confuse the two!',
          recallQuestion:
            'What happens to room temperature if a household refrigerator is left running with its door wide open in an insulated room?',
          recallAnswer:
            'The room temperature RISES. The refrigerator extracts heat Q_C from the room but exhausts Q_H = Q_C + W into the same room. The net energy added to the room equals the electrical work input W > 0.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Reversible and Irreversible Processes ─────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Reversible and Irreversible Processes — Dissipation and Entropy',
    shortTitle: 'Reversibility & Entropy',
    conceptCue: 'Quasi-static ideal paths, free expansion dissipation, Clausius inequality, and ΔS_univ ≥ 0',
    color: 'rose',
    iconName: 'Undo2',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Optimal Cycle Transition',
      description: 'Designing an engine composed strictly of reversible processes yields the ultimate theoretical limit: the Carnot engine'
    },
    concepts: [
      {
        id: 'c_quasi_static_reversibility',
        code: 'RI.01',
        title: 'Quasi-Static Paths & Reversibility Conditions',
        shortCue: 'Infinitesimal departure from equilibrium; Zero dissipative losses',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'A thermodynamic process is reversible if it can be reversed in direction such that both the system AND its surroundings return to their exact original states with zero net change in the universe. Conditions for reversibility: (1) The process must be quasi-static (proceeding infinitely slowly through a continuous succession of equilibrium states); (2) Dissipative dissipative forces (friction, viscosity, electrical resistance, inelasticity) must be strictly absent; (3) Thermal contact must involve infinitesimal temperature differences (dT → 0).',
          formulaLabel: 'Reversibility Criteria',
          example:
            'Gradually compressing a gas by adding sand grains one by one to a frictionless piston in a constant-temperature bath closely approximates a reversible process.',
          examTrap:
            'A quasi-static process is NOT necessarily reversible! Moving a piston slowly through a viscous fluid with friction is quasi-static but completely irreversible due to dissipative losses.',
          recallQuestion:
            'Why are all real-world natural thermodynamic processes strictly irreversible?',
          recallAnswer:
            'Because real processes proceed at finite speeds (non-equilibrium gradients exist) and invariably encounter dissipative mechanisms such as mechanical friction, turbulence, and viscous damping.',
          isHighYield: false
        }
      },
      {
        id: 'c_free_expansion_entropy',
        code: 'RI.02',
        title: 'Free Expansion & Principle of Increase of Entropy',
        shortCue: 'ΔU = 0, W = 0, Q = 0; ΔS_univ = nR ln(V₂/V₁) > 0',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Free expansion occurs when a gas expands into an evacuated, thermally insulated vacuum chamber. Since the external pressure is zero, W = 0; since walls are adiabatic, Q = 0. By the First Law, ΔU = 0 (for an ideal gas, initial and final temperatures are identical: T₁ = T₂). However, the process is violently irreversible. The entropy change is calculated along an equivalent reversible isotherm: ΔS = ∫ dQ_rev/T = nR ln(V₂/V₁) > 0. The Principle of Increase of Entropy states that for any natural process, the entropy of the universe never decreases: ΔS_universe ≥ 0.',
          formula: 'W = 0, \\quad Q = 0, \\quad \\Delta U = 0, \\quad \\Delta S_{\\text{sys}} = n R \\ln\\left( \\frac{V_2}{V_1} \\right) > 0',
          formulaLabel: 'Free Expansion & Entropy Equation',
          example:
            'Puncturing a gas partition into a vacuum chamber: the gas expands spontaneously to fill the volume, but will never spontaneously collect itself back into the first compartment.',
          examTrap:
            'During free expansion, temperature remains constant for an ideal gas (T₁ = T₂), but it is NOT an isothermal process because intermediate states are turbulent, non-equilibrium states that cannot be plotted on a P–V diagram!',
          recallQuestion:
            'If an ideal gas undergoes free expansion into a vacuum, what are the values of Q, W, ΔU, and ΔT?',
          recallAnswer:
            'All four equal zero: Q = 0 (adiabatic), W = 0 (unresisted), ΔU = 0 (by First Law), and ΔT = 0 (since U depends solely on T for an ideal gas).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Carnot Engine, Cycle and Maximum Efficiency ───────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Carnot Engine, Cycle and Maximum Theoretical Efficiency',
    shortTitle: 'Carnot Engine',
    conceptCue: '4 reversible stages (2 isothermal + 2 adiabatic), Carnot efficiency η = 1 - T_C/T_H, and absolute thermodynamic scale',
    color: 'amber',
    iconName: 'Crown',
    concepts: [
      {
        id: 'c_carnot_cycle_stages',
        code: 'CE.01',
        title: 'The 4 Stages of the Reversible Carnot Cycle',
        shortCue: 'Iso.Exp (TH) → Adiab.Exp → Iso.Comp (TC) → Adiab.Comp',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The Carnot cycle is an idealized, fully reversible thermodynamic cycle operating between a hot reservoir at T_H and a cold reservoir at T_C. It consists of four successive quasi-static stages: (1) Reversible isothermal expansion at T_H (absorbs Q_H, W₁ = nRT_H ln(V_B/V_A)); (2) Reversible adiabatic expansion (temperature drops T_H → T_C, W₂ = n C_v(T_H - T_C)); (3) Reversible isothermal compression at T_C (rejects Q_C, W₃ = nRT_C ln(V_D/V_C) < 0); (4) Reversible adiabatic compression (temperature rises T_C → T_H, W₄ = -W₂). Net work is the enclosed area W_net = W₁ + W₃.',
          formula: 'W_{\\text{net}} = n R (T_H - T_C) \\ln\\left( \\frac{V_B}{V_A} \\right), \\quad \\frac{V_B}{V_A} = \\frac{V_C}{V_D}',
          formulaLabel: 'Carnot Net Work Formula',
          example:
            'The two adiabatic stages connect the same temperature limits (T_H and T_C), so W_adiabatic,expansion = -W_adiabatic,compression; the adiabatic work steps cancel completely out of the net work!',
          examTrap:
            'The four points on a Carnot P–V diagram must satisfy V_B/V_A = V_C/V_D. The expansion ratio in the isothermal stage must equal the compression ratio in the second isothermal stage.',
          recallQuestion:
            'Why do the work terms from the two adiabatic stages of a Carnot cycle cancel out in the net work expression?',
          recallAnswer:
            'Because both adiabatic processes operate across the exact same temperature bounds (T_H and T_C): W_adiabatic = ±n C_v (T_H - T_C), which are equal in magnitude and opposite in sign.',
          isHighYield: true,
          specialType: 'carnot_cycle'
        }
      },
      {
        id: 'c_carnot_theorem_efficiency',
        code: 'CE.02',
        title: 'Carnot Theorem & Efficiency Limit',
        shortCue: 'η_Carnot = 1 - T_C/T_H; Independent of working substance',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Carnot Theorem: (1) No engine operating between two given heat reservoirs can be more efficient than a reversible Carnot engine operating between the same reservoirs: η_real ≤ η_Carnot; (2) All reversible engines operating between the same two temperatures have the exact same efficiency, completely independent of the working substance. Carnot efficiency is η_Carnot = 1 - T_C/T_H = (T_H - T_C)/T_H. This also defines the absolute Kelvin temperature scale: Q_H / Q_C = T_H / T_C.',
          formula: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} = \\frac{T_H - T_C}{T_H}, \\quad \\frac{Q_H}{Q_C} = \\frac{T_H}{T_C}',
          formulaLabel: 'Carnot Efficiency & Kelvin Scale Formulation',
          example:
            'A Carnot engine operating between steam point (T_H = 373 K) and ice point (T_C = 273 K) has maximum efficiency η = (373 - 273) / 373 = 100 / 373 ≈ 26.8%. Even an ideal lossless engine cannot exceed 26.8%!',
          examTrap:
            'In η = 1 - T_C/T_H, temperatures MUST be in Kelvin! Using Celsius (e.g. 1 - 0/100 = 100%) produces an absurd 100% efficiency, violating the Second Law.',
          recallQuestion:
            'Can any heat engine achieve 100% thermal efficiency (η = 1)?',
          recallAnswer:
            'No. η = 1 requires either T_C = 0 K (unattainable by the Third Law of Thermodynamics) or T_H = ∞, both of which are physically impossible.',
          isHighYield: true,
          specialType: 'interactive_carnot'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Translational Molecular Kinetic Energy',
    formulaLatex: 'U = \\frac{f}{2} n R T, \\quad \\Delta U = n C_v \\Delta T',
    condition: 'Ideal gas with f degrees of freedom (any process)',
    notes: 'State function: depends strictly on temperature T',
    category: 'First Law & Work Integrals'
  },
  {
    name: 'Quasi-Static Boundary Work Integral',
    formulaLatex: 'W = \\int_{V_1}^{V_2} P \\, dV',
    condition: 'Slow quasi-static volume change without turbulence',
    notes: 'W > 0 for expansion; equals area under P–V curve',
    category: 'First Law & Work Integrals'
  },
  {
    name: 'First Law of Thermodynamics',
    formulaLatex: 'Q = \\Delta U + W, \\quad dQ = dU + P \\, dV',
    condition: 'Closed thermodynamic system (conservation of energy)',
    notes: '∮ dU = 0 for any closed cycle ⟹ Q_net = W_net',
    category: 'First Law & Work Integrals'
  },
  {
    name: "Mayer's Specific Heat Relation",
    formulaLatex: 'C_p - C_v = R, \\quad c_p - c_v = \\frac{R}{M}',
    condition: 'Ideal gas undergoing isobaric vs isochoric heating',
    notes: 'C_p > C_v due to boundary expansion work PΔV = RΔT',
    category: 'Gas Capacities & Mayer Relation'
  },
  {
    name: 'Equipartition Specific Heats & Gamma',
    formulaLatex: 'C_v = \\frac{f}{2} R, \\quad C_p = \\left( \\frac{f}{2} + 1 \\right) R, \\quad \\gamma = 1 + \\frac{2}{f}',
    condition: 'Quadratic energy terms at equilibrium temperature',
    notes: 'Mono: γ=5/3 (1.67); Dia: γ=7/5 (1.40); Poly: γ=4/3 (1.33)',
    category: 'Gas Capacities & Mayer Relation'
  },
  {
    name: 'Specific Heat of Gas Mixture',
    formulaLatex: 'C_{v,\\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\gamma_{\\text{mix}} = \\frac{C_{p,\\text{mix}}}{C_{v,\\text{mix}}}',
    condition: 'Non-reacting ideal gas mixture in thermal equilibrium',
    notes: 'Energy conservation weighted by mole numbers',
    category: 'Gas Capacities & Mayer Relation'
  },
  {
    name: 'Isothermal Quasi-Static Work',
    formulaLatex: 'W = n R T \\ln\\left( \\frac{V_2}{V_1} \\right) = n R T \\ln\\left( \\frac{P_1}{P_2} \\right)',
    condition: 'Constant temperature (dT = 0), ideal gas (ΔU = 0)',
    notes: 'All heat absorbed is converted to work: Q = W',
    category: 'Thermodynamic Processes & PV'
  },
  {
    name: 'Adiabatic Governing Relations',
    formulaLatex: 'P V^\\gamma = \\text{const}, \\quad T V^{\\gamma - 1} = \\text{const}, \\quad P^{1-\\gamma} T^\\gamma = \\text{const}',
    condition: 'Thermally isolated reversible process (dQ = 0)',
    notes: 'P-V curve is γ times steeper than isothermal curve',
    category: 'Thermodynamic Processes & PV'
  },
  {
    name: 'Adiabatic Work Done Formula',
    formulaLatex: 'W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{n R (T_1 - T_2)}{\\gamma - 1} = -\\Delta U',
    condition: 'Reversible adiabatic expansion or compression',
    notes: 'Positive work cools the gas (T₂ < T₁)',
    category: 'Thermodynamic Processes & PV'
  },
  {
    name: 'Isobaric Work & Heat Fraction',
    formulaLatex: 'W = P (V_2 - V_1) = n R \\Delta T, \\quad \\frac{W}{Q} = 1 - \\frac{1}{\\gamma}',
    condition: 'Constant pressure heating or expansion',
    notes: 'For monoatomic: W/Q = 40%; For diatomic: W/Q = 28.6%',
    category: 'Thermodynamic Processes & PV'
  },
  {
    name: 'Heat Engine Thermal Efficiency',
    formulaLatex: '\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}',
    condition: 'Any cyclic heat engine operating between two reservoirs',
    notes: 'W = Q_H - Q_C; always strictly η < 1 (Kelvin-Planck)',
    category: 'Second Law & Carnot Engine'
  },
  {
    name: 'Refrigerator Coefficient of Performance',
    formulaLatex: '\\beta = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C}',
    condition: 'Cyclic refrigeration extracting heat QC using work W',
    notes: 'Heat pump COP: α = Q_H / W = 1 + β',
    category: 'Second Law & Carnot Engine'
  },
  {
    name: 'Free Expansion Entropy Change',
    formulaLatex: '\\Delta S_{\\text{sys}} = n R \\ln\\left( \\frac{V_2}{V_1} \\right) > 0, \\quad \\Delta U = 0, \\; W = 0',
    condition: 'Unresisted irreversible expansion into a vacuum',
    notes: 'Temperature remains constant for ideal gas (T₁ = T₂)',
    category: 'Second Law & Carnot Engine'
  },
  {
    name: 'Carnot Reversible Efficiency',
    formulaLatex: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} = \\frac{T_H - T_C}{T_H}',
    condition: 'Ideal 4-stage reversible cycle between TH and TC',
    notes: 'Temperatures strictly in Kelvin; upper efficiency ceiling',
    category: 'Second Law & Carnot Engine'
  },
  {
    name: 'Carnot Refrigerator Maximum COP',
    formulaLatex: '\\beta_{\\text{Carnot}} = \\frac{T_C}{T_H - T_C}',
    condition: 'Reversed Carnot cycle operating as a refrigerator',
    notes: 'As TC drops, COP decreases and cooling requires more work',
    category: 'Second Law & Carnot Engine'
  },
  {
    name: 'Absolute Kelvin Thermodynamic Scale',
    formulaLatex: '\\frac{Q_H}{Q_C} = \\frac{T_H}{T_C}',
    condition: 'Reversible Carnot engine connecting reservoirs TH and TC',
    notes: 'Defines temperature independently of any material substance',
    category: 'Second Law & Carnot Engine'
  }
];

/* ── 6 Cross-Concept Scientific Links ─────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_first_law_work_energy',
    sourceId: 'c_first_law_conservation',
    targetId: 'c_work_energy_theorem',
    sourceModuleId: 'm3',
    targetModuleId: 'chapter5_m1',
    label: 'Work-Energy Theorem (Ch 5)',
    relationship: 'First law expands mechanical work-energy conservation to include internal thermal energy',
    significance: 'Bridges Chapter 5 macroscopic work-energy theorem with microscopic internal energy transformations.'
  },
  {
    id: 'link_internal_energy_kinetic',
    sourceId: 'c_internal_energy_nature',
    targetId: 'c_kinetic_energy_temp',
    sourceModuleId: 'm2',
    targetModuleId: 'chapter13_m2',
    label: 'Kinetic Theory of Gases (Ch 13)',
    relationship: 'U = (f/2)nRT derived from statistical molecular speeds v_rms = √(3k_B T / m)',
    significance: 'Direct physical bridge to statistical mechanics and molecular equipartition in Chapter 13.'
  },
  {
    id: 'link_adiabatic_speed_of_sound',
    sourceId: 'c_adiabatic_process',
    targetId: 'c_speed_of_sound_laplace',
    sourceModuleId: 'm6',
    targetModuleId: 'chapter14_m1',
    label: 'Laplace Speed of Sound (Ch 14)',
    relationship: 'Sound waves propagate adiabatically: B_adiab = γP ⟹ v = √(γP/ρ)',
    significance: 'Explains Newton-Laplace wave speed formula in Chapter 14 using adiabatic bulk modulus.'
  },
  {
    id: 'link_mayer_expansion_calorimetry',
    sourceId: 'c_mayers_relation_derivation',
    targetId: 'c_specific_heat_capacity',
    sourceModuleId: 'm4',
    targetModuleId: 'chapter10_m5',
    label: 'Specific Heat & Calorimetry (Ch 10)',
    relationship: 'C_p - C_v = R explains why gas heat capacities depend on heating constraints while solids differ minimally',
    significance: 'Connects Chapter 10 thermal properties with Chapter 11 gas thermodynamic capacities.'
  },
  {
    id: 'link_carnot_second_law_entropy',
    sourceId: 'c_carnot_theorem_efficiency',
    targetId: 'c_free_expansion_entropy',
    sourceModuleId: 'm9',
    targetModuleId: 'm8',
    label: 'Clausius Entropy & Reversibility',
    relationship: 'Carnot cycle achieves ∮ dQ_rev/T = 0, proving entropy S is a true state function',
    significance: 'Provides the rigorous thermodynamic foundation for entropy and the arrow of time.'
  },
  {
    id: 'link_free_expansion_ideal_gas',
    sourceId: 'c_free_expansion_entropy',
    targetId: 'c_equation_of_state_real',
    sourceModuleId: 'm8',
    targetModuleId: 'm5',
    label: 'Joule-Thomson & Real Gas Cohesion',
    relationship: 'While ideal gas free expansion has ΔT = 0, real gases with van der Waals a > 0 experience cooling',
    significance: 'Differentiates ideal gas behavior from real gas liquefaction and cryogenic cooling.'
  }
];

/* ── 5 Micro-Challenge Questions (Exam Traps) ─────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Work Done in P–V Expansions',
    topic: 'Comparative Process Work',
    prompt:
      'An ideal gas expands from an initial volume V₀ to 2V₀ along three separate paths: Isobaric, Isothermal, and Adiabatic, all starting from the same state (P₀, V₀). In which process is the work done by the gas maximum?',
    hint: 'Compare the areas under the curves on a P–V diagram. Which path maintains the highest pressure throughout expansion?',
    solution:
      'Isobaric work is maximum! On a P–V diagram, the isobaric path stays at pressure P₀ (a horizontal line). The isothermal curve drops as P ∝ 1/V, and the adiabatic curve drops even steeper as P ∝ 1/V^γ. Therefore: W_isobaric > W_isothermal > W_adiabatic.',
    conceptRef: 'c_isobaric_isochoric_cyclic'
  },
  {
    id: 2,
    title: 'Free Expansion Temperature Trap',
    topic: 'Adiabatic Free Expansion into Vacuum',
    prompt:
      'An insulated vessel contains an ideal gas at temperature T. A partition is ruptured and the gas expands into an evacuated second chamber, doubling its volume. Does the gas cool down?',
    hint: 'Apply the First Law: Q = ΔU + W. What is the external work done against a vacuum?',
    solution:
      'NO, the temperature remains unchanged (ΔT = 0)! The walls are insulated (Q = 0) and expansion into vacuum is unresisted (W = 0). By the First Law: ΔU = Q - W = 0 - 0 = 0. For an ideal gas, internal energy depends solely on temperature: ΔU = n C_v ΔT = 0 ⟹ T remains constant.',
    conceptRef: 'c_free_expansion_entropy'
  },
  {
    id: 3,
    title: 'Carnot Efficiency Temperature Scale',
    topic: 'Carnot Engine Efficiency Calculation',
    prompt:
      'A Carnot engine operates between reservoirs at 100°C and 0°C. A student calculates its efficiency as η = 1 - 0/100 = 100%. What is the correct efficiency?',
    hint: 'Temperatures in thermodynamic efficiency formulas MUST strictly be converted to the absolute Kelvin scale!',
    solution:
      'T_H = 100 + 273.15 = 373.15 K, and T_C = 0 + 273.15 = 273.15 K. Correct Carnot efficiency: η = 1 - (273.15 / 373.15) = 100 / 373.15 ≈ 0.268 (26.8%). An efficiency of 100% violates the Second Law of Thermodynamics!',
    conceptRef: 'c_carnot_theorem_efficiency'
  },
  {
    id: 4,
    title: 'Open Refrigerator in Closed Room',
    topic: 'Second Law & Energy Balance',
    prompt:
      'If a domestic refrigerator is left running with its door wide open inside a thermally insulated closed room, what happens to the room temperature over time?',
    hint: 'Consider the entire room as the system. What net energy crosses the room boundary from the wall socket?',
    solution:
      'The room temperature RISES! The refrigerator absorbs heat Q_C from the room and discharges Q_H = Q_C + W into the same room. The net heat released into the room is Q_net = Q_H - Q_C = W > 0 (equal to the electrical power consumed by the compressor motor), heating up the room.',
    conceptRef: 'c_heat_engine_refrigerator_cop'
  },
  {
    id: 5,
    title: 'C_p - C_v for Specific vs Molar Heats',
    topic: "Mayer's Relation Unit Traps",
    prompt:
      'For hydrogen gas (H₂, molar mass M = 2 g/mol), the difference between specific heat at constant pressure c_p and constant volume c_v (measured in J/(g·K)) is:',
    hint: "Recall that Mayer's relation for molar capacities is C_p - C_v = R. How do you convert molar heat to specific heat per gram?",
    solution:
      'c_p - c_v = R / M = 8.314 / 2 = 4.157 J/(g·K). Molar capacities satisfy C_p - C_v = R, but specific heat capacities satisfy c_p - c_v = R/M or r.',
    conceptRef: 'c_mayers_relation_derivation'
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
