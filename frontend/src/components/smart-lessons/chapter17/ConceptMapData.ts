export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  memoryCue: string;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  children?: ConceptChildBranch[];
  detail: {
    keyIdea: string;
    formula?: string;
    formulaLabel?: string;
    example?: string;
    examTrap?: string;
    recallQuestion: string;
    recallAnswer: string;
    isHighYield: boolean;
    specialType?:
      | 'interactive_drift_velocity'
      | 'temperature_dependence'
      | 'cell_emf_internal_resistance'
      | 'interactive_kirchhoff_loop'
      | 'interactive_wheatstone_bridge';
  };
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'violet' | 'amber' | 'emerald' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface MasterFormulaItem {
  name: string;
  formulaLatex: string;
  condition: string;
  notes: string;
  category: string;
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

/* ── 2 Learning Streams ───────────────────────────────────────────────────── */

export const STREAM_A = {
  id: 'stream_a',
  title: 'Stream A: Microscopic Transport, Conduction Physics & Ohm’s Regimes (M1 - M7)',
  description:
    'Charge flow rates, thermal velocity vs electron drift, microscopic vector Ohm’s law J = σE, relaxation times, non-Ohmic devices, wire geometry, and phonon-driven temperature coefficients.',
  color: 'amber',
  accentHex: '#F59E0B'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Macroscopic Energy, Cells, Circuit Networks & Bridge Theorems (M8 - M12)',
  description:
    'Joule heating H = I²Rt, non-electrostatic cell EMF, terminal voltage discharging/charging, maximum power transfer, multi-loop Kirchhoff analysis, and null-deflection Wheatstone bridges.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 12 Core Modules ──────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Electric Current: Foundations & Physical Meaning ────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Electric Current: Foundations & Physical Meaning',
    shortTitle: 'Electric Current',
    conceptCue: 'Instantaneous charge flow rate I = dq/dt, scalar character, conventional direction, and current density vector J.',
    color: 'amber',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Carrier Mechanics',
      description: 'Charge transport arises from microscopic carrier motion within conductor lattices.'
    },
    concepts: [
      {
        id: 'c1-1',
        code: '17.1.1',
        title: 'Instantaneous & Average Current',
        shortCue: 'I = dq/dt and scalar nature despite directional arrow.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c1-1-a',
            name: 'Instantaneous Rate',
            formulaLatex: 'I = \\frac{dq}{dt}',
            memoryCue: 'First time-derivative of net charge passing a cross-section.'
          },
          {
            id: 'c1-1-b',
            name: 'Total Transported Charge',
            formulaLatex: 'q = \\int_{t_1}^{t_2} I(t)\\,dt',
            memoryCue: 'Area under the I–t curve yields accumulated charge.'
          }
        ],
        detail: {
          keyIdea:
            'Electric current is the scalar rate of charge flow through a cross-section. Although depicted with arrows along circuit branches, current obeys scalar algebraic addition at junctions (not vector addition), proving it is a tensor of rank 0 (scalar).',
          formula: 'I = \\lim_{\\Delta t \\to 0} \\frac{\\Delta q}{\\Delta t} = \\frac{dq}{dt}',
          formulaLabel: 'Instantaneous Current Definition',
          example:
            'If q(t) = 3t² + 5t + 2 Coulombs, the instantaneous current at t = 2 s is I = dq/dt = 6(2) + 5 = 17 A.',
          examTrap:
            'Do NOT add branch currents as vectors! At a junction of two 3 A currents at 90°, the total current is 3 + 3 = 6 A, NOT 3√2 A.',
          recallQuestion: 'Why is electric current a scalar quantity even though it possesses direction?',
          recallAnswer:
            'It does not follow vector addition laws (triangle or parallelogram laws). Branch currents sum algebraically at junctions.',
          isHighYield: true
        }
      },
      {
        id: 'c1-2',
        code: '17.1.2',
        title: 'Current Density Vector J',
        shortCue: 'Local vector J = dI/dA_perp and surface flux I = ∫ J · dA.',
        hasFormula: true,
        hasTrap: false,
        children: [
          {
            id: 'c1-2-a',
            name: 'Microscopic Vector Definition',
            formulaLatex: '\\vec{J} = n q \\vec{v}_d',
            memoryCue: 'Direction of J is aligned with positive charge carrier velocity.'
          },
          {
            id: 'c1-2-b',
            name: 'Surface Flux Relation',
            formulaLatex: 'I = \\iint \\vec{J} \\cdot d\\vec{A}',
            memoryCue: 'Current is the dot-product flux of current density through cross-section.'
          }
        ],
        detail: {
          keyIdea:
            'Unlike current I (a scalar), current density J is a vector defined at each point inside a conductor, pointing along the direction of positive charge flow with magnitude equal to current per unit normal area.',
          formula: 'I = \\iint_S \\vec{J} \\cdot d\\vec{A} \\quad \\implies \\quad J = \\frac{I}{A\\cos\\theta}',
          formulaLabel: 'Current Density Flux Formula',
          example:
            'For a wire of radius r = 1 mm carrying 3.14 A, J = 3.14 / (π × 10⁻⁶) = 10⁶ A/m².',
          examTrap:
            'When area dA is inclined at angle θ to J, I = J A cos θ. Always use the perpendicular projected area!',
          recallQuestion: 'What is the relationship between current I and current density vector J?',
          recallAnswer: 'Current is the surface integral (flux) of current density: I = ∬ J · dA.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Electric Currents in Conductors ─────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Electric Currents in Conductors',
    shortTitle: 'Currents in Conductors',
    conceptCue: 'Fermi electron gas, random thermal agitation (~10⁵ m/s), collision scattering, and zero net thermal flux.',
    color: 'amber',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Applied Field Response',
      description: 'Superimposing an electric field across thermal motion generates directional drift and Ohm’s law.'
    },
    concepts: [
      {
        id: 'c2-1',
        code: '17.2.1',
        title: 'Thermal Velocity vs Drift Velocity',
        shortCue: 'Random thermal root-mean-square speed (~10⁵ m/s) vs sluggish drift (~10⁻⁴ m/s).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c2-1-a',
            name: 'Thermal Agitation',
            formulaLatex: 'v_{\\text{th}} = \\sqrt{\\frac{3k_BT}{m_e}} \\sim 10^5\\text{ m/s}',
            memoryCue: 'Isotropic random scattering produces zero average vector velocity.'
          },
          {
            id: 'c2-1-b',
            name: 'Net Drift Velocity',
            formulaLatex: '\\vec{v}_d = -\\frac{e\\vec{E}\\tau}{m_e} \\sim 10^{-4}\\text{ m/s}',
            memoryCue: 'Small systematic bias imposed by applied electric field.'
          }
        ],
        detail: {
          keyIdea:
            'Free electrons undergo violent random collisions with heavy lattice ions at ~10⁵ m/s. In the absence of an external electric field, the vector average of thermal velocities is zero (∑ v_i = 0), so net current is zero.',
          formula: '\\langle \\vec{u} \\rangle = \\frac{1}{N}\\sum_{i=1}^N \\vec{u}_i = 0 \\implies I_{\\text{thermal}} = 0',
          formulaLabel: 'Zero Equilibrium Thermal Flux',
          example:
            'At T = 300 K, v_th ≈ 1.1 × 10⁵ m/s, but directional drift v_d is only ~ 0.1 mm/s.',
          examTrap:
            'Do NOT confuse drift velocity (~10⁻⁴ m/s) with the speed of electrical signal propagation (~3 × 10⁸ m/s, electromagnetic wave speed along transmission lines). Light turns on instantly because the electric field establishes at ~c!',
          recallQuestion: 'Why does a bulb light up instantaneously when a switch is flipped if electrons drift at only ~0.1 mm/s?',
          recallAnswer:
            'The electric field propagates through the wire at nearly the speed of light (~c), initiating drift of electrons everywhere in the circuit almost simultaneously.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Ohm’s Law & V–I Characteristics ─────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Ohm’s Law & V–I Characteristics',
    shortTitle: 'Ohm’s Law',
    conceptCue: 'Macroscopic V = IR, microscopic J = σE, Ohmic vs non-Ohmic regimes, and conductance G = 1/R.',
    color: 'amber',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Microscopic Derivation',
      description: 'Ohm’s law conductivity σ is directly derived from electron scattering relaxation time τ.'
    },
    concepts: [
      {
        id: 'c3-1',
        code: '17.3.1',
        title: 'Macroscopic & Vector Ohm’s Law',
        shortCue: 'V = IR and its microscopic equivalent J = σE = E/ρ.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c3-1-a',
            name: 'Macroscopic Ohm’s Law',
            formulaLatex: 'V = I R',
            memoryCue: 'Linear relationship valid at constant temperature and strain.'
          },
          {
            id: 'c3-1-b',
            name: 'Microscopic Vector Form',
            formulaLatex: '\\vec{J} = \\sigma \\vec{E} = \\frac{\\vec{E}}{\\rho}',
            memoryCue: 'Local relation linking current density to internal electric field.'
          }
        ],
        detail: {
          keyIdea:
            'Ohm’s law states that current through a conductor between two points is directly proportional to voltage across it, provided temperature and other physical conditions remain strictly constant. Microscopically, the local current density is proportional to the local electric field.',
          formula: '\\vec{J} = \\sigma \\vec{E} \\quad \\Longleftrightarrow \\quad V = I R \\quad \\left(R = \\frac{\\rho L}{A}\\right)',
          formulaLabel: 'Microscopic and Macroscopic Ohm’s Law',
          example:
            'If an electric field of 50 V/m inside a copper wire creates J = 3 × 10⁸ A/m², conductivity is σ = J/E = 6 × 10⁷ S/m.',
          examTrap:
            'Ohm’s law is NOT a fundamental law of nature like Newton’s laws or Gauss’s law! It is an empirical constitutive relation obeyed only by certain materials (Ohmic conductors) under constant temperature.',
          recallQuestion: 'What is the microscopic vector statement of Ohm’s law?',
          recallAnswer: 'J = σE (Current density equals electrical conductivity times electric field).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: Drift of Electrons & Origin of Resistivity ──────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Drift of Electrons & Origin of Resistivity',
    shortTitle: 'Drift Velocity & Resistivity',
    conceptCue: 'Derivation of vd = eEτ/m, current relation I = neAvd, conductivity σ = ne²τ/m, and mobility μ = vd/E.',
    color: 'amber',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Deviations & Limits',
      description: 'Carrier heating and saturation at high fields cause breakdown of linear drift velocity.'
    },
    concepts: [
      {
        id: 'c4-1',
        code: '17.4.1',
        title: 'Electron Drift & Relaxation Time τ',
        shortCue: 'vd = (eEτ)/m and current equation I = neAvd.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c4-1-a',
            name: 'Drift Speed Derivation',
            formulaLatex: 'v_d = \\frac{e E \\tau}{m_e}',
            memoryCue: 'Average acceleration eE/m accumulated over mean free time τ.'
          },
          {
            id: 'c4-1-b',
            name: 'Fundamental Current Formula',
            formulaLatex: 'I = n e A v_d = \\frac{n e^2 A \\tau}{m_e} E',
            memoryCue: 'Charge volume dQ = n e A (v_d dt) passing cross-section.'
          }
        ],
        detail: {
          keyIdea:
            'Between collisions, electrons accelerate under electric field E with a = eE/m. Collisions randomize electron momentum, resetting average velocity to zero. The steady drift velocity is the product of acceleration and mean relaxation time τ.',
          formula: 'v_d = \\frac{e E \\tau}{m_e}, \\quad I = n e A v_d, \\quad \\sigma = \\frac{n e^2 \\tau}{m_e}, \\quad \\rho = \\frac{m_e}{n e^2 \\tau}',
          formulaLabel: 'Drift Velocity & Microscopic Conductivity',
          example:
            'For copper with n = 8.5 × 10²⁸ m⁻³, E = 10 V/m, τ = 2.5 × 10⁻¹⁴ s: v_d = (1.6×10⁻¹⁹ × 10 × 2.5×10⁻¹⁴)/(9.1×10⁻³¹) ≈ 4.4 × 10⁻² m/s.',
          examTrap:
            'In a non-uniform wire with varying cross-section A, I is CONSTANT everywhere along the wire (charge conservation). Therefore, v_d ∝ 1/A and E ∝ 1/A! Drift speed and electric field are largest where the wire is thinnest.',
          recallQuestion: 'How does drift velocity v_d vary along a wire with tapering cross-sectional area A carrying steady current I?',
          recallAnswer:
            'v_d is inversely proportional to cross-sectional area: v_d = I / (neA) ∝ 1/A.',
          isHighYield: true,
          specialType: 'interactive_drift_velocity'
        }
      },
      {
        id: 'c4-2',
        code: '17.4.2',
        title: 'Electron Mobility μ',
        shortCue: 'μ = vd/E = eτ/m, always positive, SI unit m²/(V·s).',
        hasFormula: true,
        hasTrap: false,
        children: [
          {
            id: 'c4-2-a',
            name: 'Mobility Definition',
            formulaLatex: '\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m_e}',
            memoryCue: 'Ease with which carriers drift per unit applied electric field.'
          },
          {
            id: 'c4-2-b',
            name: 'Total Conductivity with Multiple Carriers',
            formulaLatex: '\\sigma = e(n_e\\mu_e + n_h\\mu_h)',
            memoryCue: 'Applicable to semiconductors with electrons and holes.'
          }
        ],
        detail: {
          keyIdea:
            'Mobility μ is the magnitude of drift velocity per unit electric field. In semiconductors, both electrons and holes contribute to conduction: σ = e(n μ_e + p μ_h).',
          formula: '\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m_e} \\quad [\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}]',
          formulaLabel: 'Carrier Mobility Definition',
          example:
            'Electrons in silicon have μ_e ≈ 0.14 m²/(V·s), while holes have lower mobility μ_h ≈ 0.045 m²/(V·s) due to heavier effective mass.',
          examTrap:
            'Mobility is defined as a POSITIVE scalar quantity regardless of the charge of the carrier!',
          recallQuestion: 'What are the SI units of mobility μ?',
          recallAnswer: 'm²/(V·s) or m²·V⁻¹·s⁻¹.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 05: Limitations of Ohm’s Law & Non-Ohmic Devices ────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Limitations of Ohm’s Law & Non-Ohmic Devices',
    shortTitle: 'Limitations of Ohm’s Law',
    conceptCue: 'Dynamic resistance r_dyn = dV/dI, p-n junction diodes, negative differential resistance in GaAs/tunnel diodes.',
    color: 'amber',
    iconName: 'Sliders',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Material Constants',
      description: 'Linear Ohmic materials are characterized by constant resistivity independent of voltage.'
    },
    concepts: [
      {
        id: 'c5-1',
        code: '17.5.1',
        title: 'Non-Ohmic V–I Characteristics & Dynamic Resistance',
        shortCue: 'Static R = V/I vs differential dynamic resistance r = dV/dI.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c5-1-a',
            name: 'Dynamic Resistance',
            formulaLatex: 'r_{\\text{dyn}} = \\frac{dV}{dI} = \\lim_{\\Delta I \\to 0}\\frac{\\Delta V}{\\Delta I}',
            memoryCue: 'Reciprocal of slope on the I–V curve at operating point.'
          },
          {
            id: 'c5-1-b',
            name: 'Negative Resistance Regime',
            formulaLatex: '\\frac{dV}{dI} < 0',
            memoryCue: 'Current decreases as voltage increases (Gunn diode, tunnel diode).'
          }
        ],
        detail: {
          keyIdea:
            'Ohm’s law fails when: (1) V ceases to be proportional to I (filament lamp heating), (2) relation depends on sign of V (p-n junction diode forward vs reverse bias), or (3) relation is non-unique / has negative differential resistance (GaAs, tunnel diodes).',
          formula: 'R_{\\text{static}} = \\frac{V}{I}, \\quad r_{\\text{dynamic}} = \\left(\\frac{dI}{dV}\\right)^{-1} = \\frac{dV}{dI}',
          formulaLabel: 'Static vs Dynamic Resistance',
          example:
            'For a diode with I = I₀(e^(eV/kT) - 1), dynamic resistance in forward bias is r_dyn = kT/(e I) ≈ 26 mV / I at room temperature.',
          examTrap:
            'For non-linear devices, static resistance V/I and dynamic resistance dV/dI are completely different! In negative resistance regions, dV/dI < 0 while V/I is strictly positive.',
          recallQuestion: 'What is the dynamic resistance of a device, and how is it obtained from its I–V graph?',
          recallAnswer:
            'Dynamic resistance is r_dyn = dV/dI, which is the reciprocal of the slope of the I–V graph (or the direct slope of the V–I graph).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Resistivity of Various Materials ────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_a',
    title: 'Resistivity of Various Materials',
    shortTitle: 'Resistivity of Materials',
    conceptCue: 'R = ρL/A, wire stretching R ∝ L² ∝ 1/r⁴, conductors, semiconductors, insulators, and nichrome wiring.',
    color: 'amber',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Thermal Sensitivity',
      description: 'Material resistivities depend heavily on temperature via carrier density and lattice vibrations.'
    },
    concepts: [
      {
        id: 'c6-1',
        code: '17.6.1',
        title: 'Geometric Resistance & Wire Stretching Transformations',
        shortCue: 'R = ρL/A; when volume is conserved, stretching doubles length and quadruples resistance.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c6-1-a',
            name: 'Geometric Scaling',
            formulaLatex: 'R = \\rho \\frac{L}{A} = \\frac{4\\rho L}{\\pi d^2}',
            memoryCue: 'Resistance is extrinsic (depends on geometry); resistivity is intrinsic.'
          },
          {
            id: 'c6-1-b',
            name: 'Volume-Conserving Stretching',
            formulaLatex: 'R = \\rho \\frac{L^2}{\\text{Vol}} = \\frac{\\rho\\,\\text{Vol}}{A^2} \\implies R \\propto L^2 \\propto \\frac{1}{r^4}',
            memoryCue: 'Elongation by factor n multiplies resistance by n².'
          }
        ],
        detail: {
          keyIdea:
            'Resistivity ρ is an intrinsic property of the material (in Ω·m), while resistance R depends on length L and area A. If a wire is stretched while preserving total volume (Vol = A·L = const), stretching increases length L and simultaneously thins cross-section A.',
          formula: 'R_2 = R_1 \\left(\\frac{L_2}{L_1}\\right)^2 = R_1 \\left(\\frac{r_1}{r_2}\\right)^4 = n^2 R_1 \\quad (\\text{if } L_2 = n L_1)',
          formulaLabel: 'Volume-Conserving Wire Stretching Law',
          example:
            'A wire of resistance 10 Ω is stretched to double its length (n = 2). New resistance is R_new = 2² × 10 = 40 Ω.',
          examTrap:
            'If a wire is stretched by x% (where x < 5%), fractional resistance change is ΔR/R ≈ 2(ΔL/L) = +2x%! But if length is simply doubled by adding material, R only doubles.',
          recallQuestion: 'If a wire of resistance R is drawn through a die such that its radius is halved, what is its new resistance?',
          recallAnswer: 'R_new = R × (r₁/r₂)⁴ = R × (2)⁴ = 16R.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: Temperature Dependence of Resistivity ───────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_a',
    title: 'Temperature Dependence of Resistivity',
    shortTitle: 'Temperature Dependence',
    conceptCue: 'Temperature coefficient α, lattice phonons in metals (α > 0), semiconductor bandgap activation (α < 0), and nichrome.',
    color: 'amber',
    iconName: 'Thermometer',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Joule Dissipation',
      description: 'Current through resistive conductors dissipates electrical energy into thermal heat.'
    },
    concepts: [
      {
        id: 'c7-1',
        code: '17.7.1',
        title: 'Temperature Coefficient of Resistivity α',
        shortCue: 'ρ(T) = ρ₀[1 + α(T - T₀)]; positive for metals, negative for semiconductors, ~0 for alloys.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c7-1-a',
            name: 'Linear Approximation',
            formulaLatex: '\\rho(T) = \\rho_0[1 + \\alpha(T - T_0)]',
            memoryCue: 'Valid for metals over modest temperature intervals.'
          },
          {
            id: 'c7-1-b',
            name: 'Semiconductor Exponential Decay',
            formulaLatex: '\\rho(T) = \\rho_0 e^{E_g / (2k_BT)} \\implies \\alpha < 0',
            memoryCue: 'Carrier density n surges exponentially, dropping resistivity.'
          }
        ],
        detail: {
          keyIdea:
            'In metals, carrier density n is fixed; rising temperature increases lattice vibrations, shortening relaxation time τ, so α > 0. In semiconductors, thermal excitation across the bandgap exponentially multiplies n, completely overwhelming τ decrease, so α < 0.',
          formula: '\\alpha = \\frac{1}{\\rho_0}\\frac{d\\rho}{dT} = \\frac{R_2 - R_1}{R_1(T_2 - T_1)} \\quad [\\text{K}^{-1} \\text{ or } ^\\circ\\text{C}^{-1}]',
          formulaLabel: 'Temperature Coefficient Definition',
          example:
            'A platinum resistance thermometer has R = 5.0 Ω at 0 °C and 5.23 Ω at 100 °C. α = (5.23 - 5.0)/(5.0 × 100) = 4.6 × 10⁻⁴ /°C.',
          examTrap:
            'Alloys like Manganin and Constantan are used for standard resistors NOT because their resistivity is high, but because their temperature coefficient α is nearly zero!',
          recallQuestion: 'Why does the resistance of an intrinsic semiconductor decrease as temperature increases?',
          recallAnswer:
            'Thermal energy breaks covalent bonds, causing an exponential surge in free electron and hole carrier concentrations n(T) that outweighs increased collision frequency.',
          isHighYield: true,
          specialType: 'temperature_dependence'
        }
      }
    ]
  },

  /* ── Module 08: Electrical Energy, Work & Power ─────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Electrical Energy, Work & Power',
    shortTitle: 'Energy & Power',
    conceptCue: 'Joule’s heating law H = I²Rt, power relations P = VI = I²R = V²/R, series vs parallel dissipation, and kilowatt-hours.',
    color: 'emerald',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Source of Electrical Energy',
      description: 'Chemical cells provide non-electrostatic work to replenish dissipated power.'
    },
    concepts: [
      {
        id: 'c8-1',
        code: '17.8.1',
        title: 'Joule Heating & Power Formulas',
        shortCue: 'P = VI = I²R = V²/R; series bulbs glow dimmer at high rating; parallel bulbs glow brighter.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c8-1-a',
            name: 'Joule Dissipation Law',
            formulaLatex: 'H = I^2 R t = \\frac{V^2}{R}t = V I t',
            memoryCue: 'Thermal energy generated by inelastic collisions of drifting electrons.'
          },
          {
            id: 'c8-1-b',
            name: 'Commercial Energy Unit',
            formulaLatex: '1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}',
            memoryCue: 'One Board of Trade (BOT) unit of electrical energy.'
          }
        ],
        detail: {
          keyIdea:
            'When current passes through a resistor, electron kinetic energy gained from the electric field is transferred to lattice ions via inelastic collisions, manifesting as Joule heat. Power rated at V_0 is P_0 = V_0²/R, giving filament resistance R = V_0²/P_0.',
          formula: 'P = V I = I^2 R = \\frac{V^2}{R}, \\quad R_{\\text{bulb}} = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}',
          formulaLabel: 'Electrical Power & Bulb Resistance Law',
          example:
            'A 220 V, 100 W bulb has R₁ = 220²/100 = 484 Ω. A 220 V, 40 W bulb has R₂ = 220²/40 = 1210 Ω (higher resistance).',
          examTrap:
            'In SERIES connection, I is identical, so P ∝ R (since P = I²R). The 40 W bulb (higher R) glows BRIGHTER than the 100 W bulb! In PARALLEL, V is identical, so P ∝ 1/R (P = V²/R), and the 100 W bulb glows brighter.',
          recallQuestion: 'Two bulbs rated 220 V, 40 W and 220 V, 100 W are connected in series across 220 V. Which bulb glows brighter?',
          recallAnswer:
            'The 40 W bulb glows brighter, because it has higher resistance (R = V²/P) and in series P_actual = I²R.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Cells, EMF & Internal Resistance ────────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Cells, EMF & Internal Resistance',
    shortTitle: 'Cells, EMF & r',
    conceptCue: 'Chemical non-electrostatic EMF E, discharging V = E - Ir, charging V = E + Ir, and Maximum Power Transfer Theorem.',
    color: 'emerald',
    iconName: 'BatteryCharging',
    outgoingProposition: {
      targetModuleId: 'm10',
      label: 'Multi-Cell Combinations',
      description: 'Individual cells combine in series and parallel networks to drive higher currents and voltages.'
    },
    concepts: [
      {
        id: 'c9-1',
        code: '17.9.1',
        title: 'EMF, Terminal Voltage & Maximum Power Transfer',
        shortCue: 'V = E - Ir (discharging); V = E + Ir (charging); P_max when R = r.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c9-1-a',
            name: 'Discharging Terminal Voltage',
            formulaLatex: 'V = \\mathcal{E} - I r = \\frac{\\mathcal{E} R}{R + r}',
            memoryCue: 'Terminal voltage is strictly less than EMF due to internal lost volts Ir.'
          },
          {
            id: 'c9-1-b',
            name: 'Charging Terminal Voltage',
            formulaLatex: 'V = \\mathcal{E} + I r',
            memoryCue: 'External charger must exceed EMF to force reverse current.'
          },
          {
            id: 'c9-1-c',
            name: 'Max Power Transfer Condition',
            formulaLatex: 'P_{\\max} = \\frac{\\mathcal{E}^2}{4r} \\quad (\\text{when } R = r)',
            memoryCue: 'External load matches source internal resistance at 50% efficiency.'
          }
        ],
        detail: {
          keyIdea:
            'Electromotive force (EMF) is the work done by non-electrostatic chemical forces per unit charge in driving it completely around a closed circuit. Terminal voltage V is the potential difference between cell terminals. During discharge, V = E - Ir; during recharge, current enters positive terminal, so V = E + Ir.',
          formula: 'I = \\frac{\\mathcal{E}}{R + r}, \\quad V = \\mathcal{E} - I r, \\quad P_L(R) = \\frac{\\mathcal{E}^2 R}{(R+r)^2}',
          formulaLabel: 'Cell Terminal Voltage & Load Power Equations',
          example:
            'A 12 V battery with r = 2 Ω connected to R = 4 Ω draws I = 12/(4+2) = 2 A. Terminal voltage is V = 12 - (2)(2) = 8 V.',
          examTrap:
            'Do NOT assume terminal voltage V is always ≤ EMF E! When a battery is being RECHARGED by an external generator, current flows into the positive terminal and V = E + Ir > E.',
          recallQuestion: 'Under what condition is the power delivered by a battery of internal resistance r to an external load R maximized?',
          recallAnswer:
            'When load resistance equals internal resistance (R = r). The maximum power is P_max = E²/(4r) at 50% efficiency.',
          isHighYield: true,
          specialType: 'cell_emf_internal_resistance'
        }
      }
    ]
  },

  /* ── Module 10: Resistors & Cells in Series and Parallel ────────────────── */
  {
    id: 'm10',
    moduleIndex: 9,
    moduleNumber: 10,
    streamId: 'stream_b',
    title: 'Resistors & Cells in Series and Parallel',
    shortTitle: 'Series & Parallel Combinations',
    conceptCue: 'Equivalent resistances, voltage/current dividers, series cell aiding/opposing, and parallel unequal EMF mixing formula.',
    color: 'emerald',
    iconName: 'Network',
    outgoingProposition: {
      targetModuleId: 'm11',
      label: 'Generalized Arbitrary Networks',
      description: 'Complex bridges and multi-loop circuits require Kirchhoff’s fundamental topological rules.'
    },
    concepts: [
      {
        id: 'c10-1',
        code: '17.10.1',
        title: 'Combinations of Resistors & Cells',
        shortCue: 'R_eq series/parallel; parallel unequal cells: E_eq = (∑E_i/r_i) / (∑1/r_i).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c10-1-a',
            name: 'Parallel Resistors Formula',
            formulaLatex: '\\frac{1}{R_{\\text{eq}}} = \\sum_{i} \\frac{1}{R_i} \\implies R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}',
            memoryCue: 'Equivalent parallel resistance is always smaller than the smallest branch.'
          },
          {
            id: 'c10-1-b',
            name: 'Parallel Cells with Unequal EMFs',
            formulaLatex: '\\mathcal{E}_{\\text{eq}} = \\frac{\\frac{\\mathcal{E}_1}{r_1} + \\frac{\\mathcal{E}_2}{r_2}}{\\frac{1}{r_1} + \\frac{1}{r_2}}, \\quad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}',
            memoryCue: 'Weighted harmonic average of EMFs weighted by internal conductances.'
          }
        ],
        detail: {
          keyIdea:
            'For m identical cells in parallel, E_eq = E and r_eq = r/m. For unequal parallel cells, the equivalent EMF is determined by Millman’s theorem: E_eq = (∑ E_i/r_i) / (∑ 1/r_i). If one cell is connected with reversed polarity, its E_i enters with a minus sign.',
          formula: '\\mathcal{E}_{\\text{eq}} = \\frac{\\mathcal{E}_1 r_2 \\pm \\mathcal{E}_2 r_1}{r_1 + r_2}, \\quad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}',
          formulaLabel: 'Equivalent EMF for Two Parallel Cells',
          example:
            'Two cells E₁ = 4V (r₁ = 1Ω) and E₂ = 2V (r₂ = 1Ω) in parallel: E_eq = (4/1 + 2/1)/(1/1 + 1/1) = 6/2 = 3V, r_eq = 0.5Ω.',
          examTrap:
            'If one cell is reversed in a parallel combination, its term becomes NEGATIVE in E_eq: E_eq = (E₁/r₁ - E₂/r₂) / (1/r₁ + 1/r₂). But internal resistances ALWAYS add in parallel (r_eq is never negative)!',
          recallQuestion: 'What is the equivalent EMF of n identical cells each of EMF E and internal resistance r connected in parallel?',
          recallAnswer: 'E_eq = E (unaltered), while equivalent internal resistance is r_eq = r/n.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 11: Kirchhoff’s Rules: Junctions, Loops & Network Analysis ──── */
  {
    id: 'm11',
    moduleIndex: 10,
    moduleNumber: 11,
    streamId: 'stream_b',
    title: 'Kirchhoff’s Rules: Junctions, Loops & Network Analysis',
    shortTitle: 'Kirchhoff’s Rules',
    conceptCue: 'KCL charge conservation ∑I = 0, KVL energy conservation ∑ΔV = 0, traversal sign rules, and loop matrices.',
    color: 'emerald',
    iconName: 'GitBranch',
    outgoingProposition: {
      targetModuleId: 'm12',
      label: 'Balanced Bridge Application',
      description: 'Applying Kirchhoff’s rules to a 4-arm bridge yields the balanced null condition.'
    },
    concepts: [
      {
        id: 'c11-1',
        code: '17.11.1',
        title: 'Kirchhoff’s Current Law (KCL) & Voltage Law (KVL)',
        shortCue: 'KCL: ∑I = 0 (charge conservation); KVL: ∑ΔV = 0 (electrostatic energy conservation).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c11-1-a',
            name: 'KCL (Junction Rule)',
            formulaLatex: '\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\iff \\sum_{k=1}^N I_k = 0',
            memoryCue: 'Conservation of electric charge (no accumulation at junction nodes).'
          },
          {
            id: 'c11-1-b',
            name: 'KVL (Loop Rule)',
            formulaLatex: '\\oint \\vec{E} \\cdot d\\vec{l} = 0 \\iff \\sum_{\\text{closed loop}} \\Delta V = 0',
            memoryCue: 'Conservation of energy in conservative electrostatic fields.'
          }
        ],
        detail: {
          keyIdea:
            'KCL states that net current entering any node is zero (consequence of charge conservation). KVL states that the algebraic sum of potential differences around any closed circuit loop is zero (consequence of electrostatic energy conservation). Traversal sign convention: traversing across a resistor in current direction is -IR; traversing battery from - to + terminal is +E.',
          formula: '\\sum_{\\text{junction}} I = 0 \\quad [\\text{KCL}], \\qquad \\sum_{\\text{loop}} \\Delta V = \\sum \\mathcal{E} - \\sum I R = 0 \\quad [\\text{KVL}]',
          formulaLabel: 'Kirchhoff’s First and Second Laws',
          example:
            'Loop traversal in direction of I₁ through R₁ gives drop -I₁R₁. Traversal across battery from negative to positive terminal gives +E₁.',
          examTrap:
            'KVL is strictly valid ONLY for static magnetic fields (curl E = 0). When time-varying magnetic flux is present (Faraday’s law ∮ E · dl = -dΦ_B/dt), KVL in this simple form fails!',
          recallQuestion: 'On which physical conservation laws are Kirchhoff’s First and Second Rules founded?',
          recallAnswer:
            'Kirchhoff’s First Rule (KCL) is based on Conservation of Charge; Kirchhoff’s Second Rule (KVL) is based on Conservation of Energy.',
          isHighYield: true,
          specialType: 'interactive_kirchhoff_loop'
        }
      }
    ]
  },

  /* ── Module 12: Wheatstone Bridge & Metre Bridge ────────────────────────── */
  {
    id: 'm12',
    moduleIndex: 11,
    moduleNumber: 12,
    streamId: 'stream_b',
    title: 'Wheatstone Bridge & Metre Bridge',
    shortTitle: 'Wheatstone Bridge',
    conceptCue: 'Balanced condition P/Q = R/S, galvanometer null I_G = 0, conjugate arm interchangeability, and metre bridge R = S·l/(100-l).',
    color: 'emerald',
    iconName: 'Cpu',
    concepts: [
      {
        id: 'c12-1',
        code: '17.12.1',
        title: 'Wheatstone Bridge Balance & Metre Bridge Null',
        shortCue: 'P/Q = R/S ⟹ I_G = 0; metre bridge unknown R = S·l/(100-l).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c12-1-a',
            name: 'Balanced Bridge Condition',
            formulaLatex: '\\frac{P}{Q} = \\frac{R}{S} \\iff P S = Q R',
            memoryCue: 'Potentials at galvanometer terminals are equal (V_B = V_D), so I_G = 0.'
          },
          {
            id: 'c12-1-b',
            name: 'Metre Bridge Resistance Formula',
            formulaLatex: 'R = S \\left(\\frac{l_1}{100 - l_1}\\right)',
            memoryCue: 'Slide wire balance length l_1 measured from zero end in cm.'
          },
          {
            id: 'c12-1-c',
            name: 'Conjugate Arms Theorem',
            formulaLatex: '\\text{Interchanging Battery } \\longleftrightarrow \\text{ Galvanometer preserves balance}',
            memoryCue: 'Condition P·S = Q·R remains completely invariant.'
          }
        ],
        detail: {
          keyIdea:
            'A Wheatstone bridge consists of four resistance arms P, Q, R, S arranged in a rhombus. When P/Q = R/S, potentials at opposite nodes B and D are equal (V_B = V_D), so no current flows through the central galvanometer branch (I_G = 0). In a metre bridge, a 1 m uniform resistance wire is used to measure unknown resistance with null deflection.',
          formula: '\\frac{P}{Q} = \\frac{R}{S} \\implies I_G = 0, \\qquad R = S \\left(\\frac{l_1}{100 - l_1}\\right)',
          formulaLabel: 'Wheatstone Balance & Metre Bridge Equations',
          example:
            'In a metre bridge with standard resistance S = 10 Ω in right gap, balance is found at l₁ = 40 cm. Unknown resistance is R = 10 × (40 / 60) = 6.67 Ω.',
          examTrap:
            'Metre bridge is MOST SENSITIVE and accurate when the null point lies near the middle of the wire (~50 cm). End-resistance errors occur due to non-zero contact resistance at copper connecting strips.',
          recallQuestion: 'What happens to the balance condition of a Wheatstone bridge if the positions of the battery and galvanometer are interchanged?',
          recallAnswer:
            'The balance condition remains completely unaffected and preserved (P/Q = R/S remains true) due to the conjugate arms theorem.',
          isHighYield: true,
          specialType: 'interactive_wheatstone_bridge'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas for Current Electricity ──────────────────────────── */

export const MASTER_FORMULAS: MasterFormulaItem[] = [
  {
    name: 'Electric Current Definition',
    formulaLatex: 'I = \\frac{dq}{dt} = \\iint_S \\vec{J} \\cdot d\\vec{A}',
    condition: 'General charge transport through cross-section',
    notes: 'Scalar quantity; direction indicates positive carrier flux.',
    category: 'Current'
  },
  {
    name: 'Current Density Vector',
    formulaLatex: '\\vec{J} = n q \\vec{v}_d = \\sigma \\vec{E}',
    condition: 'Local point within conductor',
    notes: 'Vector quantity parallel to E for positive carriers; SI unit A/m².',
    category: 'Current'
  },
  {
    name: 'Electron Drift Velocity',
    formulaLatex: 'v_d = \\frac{e E \\tau}{m_e} = \\frac{e V \\tau}{m_e L}',
    condition: 'Uniform electric field E in conductor',
    notes: 'Typical magnitude ~ 10⁻⁴ m/s (fraction of mm/s); τ ~ 10⁻¹⁴ s.',
    category: 'Drift'
  },
  {
    name: 'Fundamental Drift Current Relation',
    formulaLatex: 'I = n e A v_d = \\frac{n e^2 A \\tau}{m_e} E',
    condition: 'Uniform wire with carrier density n',
    notes: 'In non-uniform wire with varying A, I is constant so v_d ∝ 1/A.',
    category: 'Drift'
  },
  {
    name: 'Microscopic Conductivity & Resistivity',
    formulaLatex: '\\sigma = \\frac{n e^2 \\tau}{m_e}, \\quad \\rho = \\frac{m_e}{n e^2 \\tau}',
    condition: 'Free electron Fermi gas approximation',
    notes: 'For copper at 300 K, ρ ≈ 1.7 × 10⁻⁸ Ω·m; depends on n and relaxation time τ.',
    category: 'Resistance'
  },
  {
    name: 'Electron Mobility',
    formulaLatex: '\\mu = \\frac{v_d}{E} = \\frac{e \\tau}{m_e}',
    condition: 'Low electric field (linear regime)',
    notes: 'Always defined as positive; SI unit m²/(V·s); σ = n e μ.',
    category: 'Drift'
  },
  {
    name: 'Macroscopic Resistance Formula',
    formulaLatex: 'R = \\rho \\frac{L}{A} = \\frac{4\\rho L}{\\pi d^2}',
    condition: 'Uniform cross-section A and homogeneous material',
    notes: 'Extrinsic geometric property; wire stretching gives R ∝ L² ∝ 1/r⁴.',
    category: 'Resistance'
  },
  {
    name: 'Temperature Dependence of Resistivity',
    formulaLatex: '\\rho(T) = \\rho_0[1 + \\alpha(T - T_0)]',
    condition: 'Linear temperature range around T₀',
    notes: 'α > 0 for pure metals; α < 0 for semiconductors; α ≈ 0 for alloys.',
    category: 'Temperature'
  },
  {
    name: 'Joule’s Heating Law & Dissipated Power',
    formulaLatex: 'P = V I = I^2 R = \\frac{V^2}{R}, \\quad H = I^2 R t',
    condition: 'Pure resistive dissipation (Ohmic resistor)',
    notes: 'In series P ∝ R; in parallel P ∝ 1/R; 1 kWh = 3.6 × 10⁶ J.',
    category: 'Power'
  },
  {
    name: 'Bulb Filament Resistance Rating',
    formulaLatex: 'R_{\\text{rated}} = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}',
    condition: 'Specified nominal voltage V_rated',
    notes: 'Lower rated power bulb has higher filament resistance.',
    category: 'Power'
  },
  {
    name: 'Cell Discharging Terminal Voltage',
    formulaLatex: 'V = \\mathcal{E} - I r = \\frac{\\mathcal{E} R}{R + r}',
    condition: 'Current leaves positive terminal (normal load delivery)',
    notes: 'Terminal voltage V < E due to lost volts Ir across electrolyte.',
    category: 'Cells'
  },
  {
    name: 'Cell Charging Terminal Voltage',
    formulaLatex: 'V = \\mathcal{E} + I r',
    condition: 'Current driven into positive terminal by external source',
    notes: 'Terminal voltage V > E during charging.',
    category: 'Cells'
  },
  {
    name: 'Maximum Power Transfer Theorem',
    formulaLatex: 'P_{\\max} = \\frac{\\mathcal{E}^2}{4r} \\quad \\Longleftrightarrow \\quad R = r',
    condition: 'Variable external load R with fixed internal resistance r',
    notes: 'Efficiency at maximum power transfer is exactly η = 50%.',
    category: 'Cells'
  },
  {
    name: 'Parallel Cells with Unequal EMFs',
    formulaLatex: '\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\frac{\\mathcal{E}_i}{r_i}}{\\sum \\frac{1}{r_i}} = \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2}, \\quad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}',
    condition: 'Two or more arbitrary cells connected in parallel',
    notes: 'Reversed cell polarity flips its numerator sign; r_eq always positive.',
    category: 'Cells'
  },
  {
    name: 'Kirchhoff’s Loop & Junction Rules',
    formulaLatex: '\\sum_{\\text{node}} I = 0, \\quad \\sum_{\\text{loop}} \\Delta V = 0',
    condition: 'Lumped electrical networks with quasi-static fields',
    notes: 'KCL is charge conservation; KVL is energy conservation.',
    category: 'Kirchhoff'
  },
  {
    name: 'Wheatstone Bridge Balance & Metre Bridge',
    formulaLatex: '\\frac{P}{Q} = \\frac{R}{S} \\implies I_G = 0, \\quad R = S\\left(\\frac{l_1}{100 - l_1}\\right)',
    condition: 'Null deflection in galvanometer branch',
    notes: 'Independent of battery and galvanometer internal resistances; most sensitive at l₁ ≈ 50 cm.',
    category: 'Wheatstone'
  }
];

/* ── 6 Cross-Concept Scientific Bridges ──────────────────────────────────── */

export const CROSS_CONCEPT_LINKS: CrossConceptLink[] = [
  {
    id: 'link-1',
    sourceId: 'c1-1',
    targetId: 'c11-1',
    sourceModuleId: 'm1',
    targetModuleId: 'm11',
    label: 'Charge Conservation Continuity',
    relationship: 'Local Continuity ⟹ Kirchhoff Junction Rule',
    significance:
      'The macroscopic Kirchhoff Current Law (∑I = 0) is the integral form of the charge continuity equation ∇ · J + ∂ρ/∂t = 0 in steady state.'
  },
  {
    id: 'link-2',
    sourceId: 'c4-1',
    targetId: 'c3-1',
    sourceModuleId: 'm4',
    targetModuleId: 'm3',
    label: 'Drift Mechanics ⟹ Ohm’s Law',
    relationship: 'Microscopic Scattering ⟹ Macroscopic Linearity',
    significance:
      'Ohm’s law is not an independent axiom; it is derived microscopically from electron acceleration and relaxation time: J = (ne²τ/m)E = σE.'
  },
  {
    id: 'link-3',
    sourceId: 'c7-1',
    targetId: 'c5-1',
    sourceModuleId: 'm7',
    targetModuleId: 'm5',
    label: 'Thermal Phonons ⟹ Non-Ohmic Curvature',
    relationship: 'Joule Heating ⟹ Nonlinear V–I Curve',
    significance:
      'As high current heats a tungsten filament, temperature dependence of resistivity causes resistance to rise, bending the V–I curve away from linearity.'
  },
  {
    id: 'link-4',
    sourceId: 'c8-1',
    targetId: 'c9-1',
    sourceModuleId: 'm8',
    targetModuleId: 'm9',
    label: 'Joule Dissipation ⟹ Max Power Transfer',
    relationship: 'Internal Dissipation ⟹ Impedance Matching',
    significance:
      'The Maximum Power Transfer condition (R = r) balances load dissipation against cell internal heating, demonstrating fundamental efficiency trade-offs.'
  },
  {
    id: 'link-5',
    sourceId: 'c11-1',
    targetId: 'c12-1',
    sourceModuleId: 'm11',
    targetModuleId: 'm12',
    label: 'KVL / KCL ⟹ Wheatstone Balance',
    relationship: 'Nodal Equilibrium ⟹ Null Deflection Condition',
    significance:
      'Applying KCL and KVL to the two internal loops of the diamond bridge proves that galvanometer current I_G vanishes if and only if P/Q = R/S.'
  },
  {
    id: 'link-6',
    sourceId: 'c10-1',
    targetId: 'c12-1',
    sourceModuleId: 'm10',
    targetModuleId: 'm12',
    label: 'Voltage Divider Principle ⟹ Null Detection',
    relationship: 'Equal Potential Ratios ⟹ Zero Gradient',
    significance:
      'A balanced Wheatstone bridge is two parallel voltage dividers producing identical midpoint potentials V_B = V_D, eliminating potential difference across the galvanometer.'
  }
];

/* ── 5 Micro-Challenges for Recall & Exam Prep ───────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Wire Tapering & Drift Velocity',
    topic: 'Drift Velocity in Non-Uniform Conductors',
    prompt:
      'A copper wire of circular cross-section carries a steady current I. The wire tapers smoothly so that its radius at cross-section B is half of that at cross-section A (r_B = r_A / 2). What is the ratio of drift velocity at B to that at A (v_B / v_A)?',
    hint: 'Apply steady-state electric current continuity I = n e A v_d. What is conserved throughout the wire?',
    solution:
      'Because the current I is steady and charge cannot accumulate, current I is identical through all cross-sections: I = n e A_A v_A = n e A_B v_B. Therefore, v_B / v_A = A_A / A_B = (π r_A²) / (π r_B²) = (r_A / (r_A / 2))² = 4. The drift velocity at B is 4 times that at A.',
    conceptRef: '17.4.1'
  },
  {
    id: 2,
    title: 'Wire Elongation Resistance Shift',
    topic: 'Volume-Conserving Stretching',
    prompt:
      'A cylindrical metallic wire of resistance R = 12 Ω is stretched uniformly until its length increases by 10%. Assuming density and volume remain strictly constant, what is the new resistance of the wire?',
    hint: 'When length increases by factor (1 + 0.1) = 1.1, how must cross-sectional area A change to keep volume constant? Use R = ρ L / A.',
    solution:
      'Volume Vol = A · L = constant, so A = Vol / L. Resistance R = ρ L / A = ρ L² / Vol ∝ L². Since L_new = 1.1 L_old, R_new = (1.1)² R_old = 1.21 × 12 Ω = 14.52 Ω. (Note: using the small-percentage approximation 2ΔL/L = +20% gives 14.4 Ω, but exact formula (1.1)² gives 14.52 Ω).',
    conceptRef: '17.6.1'
  },
  {
    id: 3,
    title: 'Series Bulb Brightness Paradox',
    topic: 'Joule Power Dissipation in Bulbs',
    prompt:
      'Two incandescent light bulbs are labeled (220 V, 40 W) and (220 V, 100 W). If they are connected in series across a 220 V mains supply, which bulb consumes more power and glows brighter?',
    hint: 'First find the filament resistance of each bulb using rated values R = V_rated² / P_rated. In a series circuit, what quantity is common to both bulbs?',
    solution:
      'Filament resistances are: R_40 = 220² / 40 = 1210 Ω, and R_100 = 220² / 100 = 484 Ω. In series, the current I is identical through both bulbs. Actual power consumed is P_actual = I² R. Since R_40 > R_100, the 40 W bulb consumes more power and glows brighter than the 100 W bulb!',
    conceptRef: '17.8.1'
  },
  {
    id: 4,
    title: 'Reversed Cell in Parallel Network',
    topic: 'Parallel Cells with Opposing Polarity',
    prompt:
      'Two cells of EMFs E₁ = 6 V and E₂ = 4 V have internal resistances r₁ = 1 Ω and r₂ = 2 Ω respectively. They are connected in parallel with their positive terminal of E₁ connected to the negative terminal of E₂ (opposing polarity). Find the equivalent EMF and internal resistance of the combination.',
    hint: 'Use the parallel cell formula E_eq = (E₁/r₁ - E₂/r₂) / (1/r₁ + 1/r₂) accounting for the reversed sign.',
    solution:
      'Because polarities oppose: E_eq = (E₁/r₁ - E₂/r₂) / (1/r₁ + 1/r₂) = (6/1 - 4/2) / (1/1 + 1/2) = (6 - 2) / (1.5) = 4 / 1.5 = 8/3 V ≈ 2.67 V (with polarity matching E₁). Equivalent internal resistance is r_eq = (r₁ r₂) / (r₁ + r₂) = (1 × 2) / (1 + 2) = 2/3 Ω ≈ 0.67 Ω.',
    conceptRef: '17.10.1'
  },
  {
    id: 5,
    title: 'Metre Bridge Resistance Determination',
    topic: 'Null Deflection & Balance Length',
    prompt:
      'In a metre bridge experiment, an unknown resistance R is in the left gap and a standard resistance of S = 15 Ω is in the right gap. The null point is obtained at l₁ = 37.5 cm from the left end. What is the value of R? If the standard resistance S is shunted with a 15 Ω resistor, where will the new balance point shift?',
    hint: 'Use R / S = l₁ / (100 - l₁). When S is shunted with 15 Ω in parallel, what is S_new?',
    solution:
      'Step 1: R / 15 = 37.5 / (100 - 37.5) = 37.5 / 62.5 = 3/5. Hence R = 15 × (3/5) = 9 Ω. Step 2: Shunting S = 15 Ω with another 15 Ω in parallel gives S_new = 15/2 = 7.5 Ω. Then R / S_new = 9 / 7.5 = 1.2. Balance length satisfies l₂ / (100 - l₂) = 1.2 ⟹ l₂ = 120 - 1.2 l₂ ⟹ 2.2 l₂ = 120 ⟹ l₂ = 120 / 2.2 ≈ 54.55 cm. The balance point shifts to the right by ~17.05 cm.',
    conceptRef: '17.12.1'
  }
];

export default {
  STREAM_A,
  STREAM_B,
  CONCEPT_MODULES,
  MASTER_FORMULAS,
  CROSS_CONCEPT_LINKS,
  MICRO_CHALLENGES
};
