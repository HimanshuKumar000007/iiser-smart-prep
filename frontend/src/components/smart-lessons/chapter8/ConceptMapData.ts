/**
 * IISER SmartPrep — Chapter 08 Mechanical Properties of Solids
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 6 Core Syllabus Modules covering:
 * 1. Stress and strain (normal tensile/compressive, shearing/tangential, volumetric, strain tensors)
 * 2. Hooke's law (proportionality limit, microscopic interatomic potential curve, axial wire stiffness k = YA/L)
 * 3. Stress-strain curve (proportional limit, yield point, UTS, fracture, ductile vs brittle, elastomer hysteresis)
 * 4. Young's modulus & Strain energy (Y = FL/(AΔL), wire elongation, strain energy U = ½FΔL, energy density u = ½σε)
 * 5. Bulk & Shear moduli and Poisson's ratio (K = -V dP/dV, G = τ/γ, Poisson ν = -ε_lat/ε_long, isotropic relations)
 * 6. Applications of elastic behaviour (crane cables, beam bending sag δ = WL³/(4Ybd³), I-girders, mountain height limit)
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
  category: 'Stress, Strain & Hooke' | 'Stress-Strain Curve & Energy' | 'Elastic Moduli & Poisson' | 'Engineering Applications';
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
    | 'stress_strain_modes'
    | 'interatomic_curve'
    | 'stress_strain_curve'
    | 'strain_energy_triad'
    | 'beam_bending'
    | 'interactive_stress_strain'
    | 'interactive_beam_bending';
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
  title: 'Fundamentals of Deformation, Hooke’s Law & Stress–Strain Dynamics',
  subtitle: 'From Restoring Force Tensors to Experimental Tensile Curves',
  description:
    'Establishes normal, shear, and volumetric stress/strain tensors, the microscopic potential well origin of Hooke’s law, and the complete engineering stress-strain curve from proportional limit to fracture.',
  accentColor: '#38BDF8',
  pedagogicalRole: 'Constitutive Foundations & Material Tensile Response',
  moduleIds: ['m1', 'm2', 'm3']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Elastic Moduli, Strain Energy & Engineering Applications',
  subtitle: 'Longitudinal, Bulk and Shear Stiffness to Structural Girder Design',
  description:
    'Quantifies Young’s modulus Y, elastic strain energy U = ½FΔL, Bulk modulus K, Shear modulus G, Poisson’s ratio ν, isotropic relations, and structural applications like beam sag δ = WL³/(4Ybd³), I-beams, and mountain heights.',
  accentColor: '#A78BFA',
  pedagogicalRole: 'Quantitative Moduli, Energetics & Structural Mechanics',
  moduleIds: ['m4', 'm5', 'm6']
};

/* ── 6 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Stress and Strain — Types of Deformation ─────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Stress and Strain — Understanding Deformation in Solids',
    shortTitle: 'Stress & Strain',
    conceptCue: 'Normal, shearing, and volumetric restoring force per area and fractional dimension changes',
    color: 'amber',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Constitutive Law',
      description: 'Within proportional limit, stress connects linearly to strain via Hooke’s law'
    },
    concepts: [
      {
        id: 'c_normal_stress',
        code: 'SS.01',
        title: 'Normal Stress (Tensile & Compressive)',
        shortCue: 'σ = F_⊥ / A ([M L⁻¹ T⁻²])',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Normal stress is the internal restoring force developed per unit area perpendicular to the cross-section when an external deforming force acts normal to the surface. It is tensile when lengthening and compressive when shortening.',
          formula: '\\sigma = \\frac{F_\\perp}{A}',
          formulaLabel: 'Normal Tensile / Compressive Stress',
          example:
            'A steel wire of radius 1 mm pulled by a 314 N weight experiences normal stress σ = 314 / [π(10⁻³)²] = 1.0 × 10⁸ Pa = 100 MPa.',
          examTrap:
            'Stress is NOT external force divided by area; it is the INTERNAL RESTORING FORCE per unit area. At static equilibrium they are equal in magnitude, but during rapid dynamic shock they diverge.',
          recallQuestion: 'What are the SI dimensions and units of mechanical stress?',
          recallAnswer: 'Dimensions [M L⁻¹ T⁻²], SI unit Pascal (Pa) or N/m².',
          isHighYield: true,
          specialType: 'stress_strain_modes'
        },
        children: [
          {
            id: 'c_normal_stress_1',
            name: 'Tensile Stress',
            symbol: 'σ_t',
            formulaLatex: '\\sigma_t = \\frac{F}{A}',
            memoryCue: 'Causes elongation along axial length'
          },
          {
            id: 'c_normal_stress_2',
            name: 'Compressive Stress',
            symbol: 'σ_c',
            formulaLatex: '\\sigma_c = \\frac{F}{A}',
            memoryCue: 'Causes axial contraction / shortening'
          }
        ]
      },
      {
        id: 'c_shear_stress',
        code: 'SS.02',
        title: 'Shearing / Tangential Stress & Strain',
        shortCue: 'τ = F_∥ / A; γ = tan θ ≈ Δx / h',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When a deforming force acts parallel to the cross-sectional face while the opposite face is fixed, a tangential restoring force per unit area is produced (shear stress τ). The resulting angular distortion θ (in radians) is shear strain γ = Δx / h.',
          formula: '\\tau = \\frac{F_\\parallel}{A}, \\quad \\gamma = \\tan\\theta \\approx \\frac{\\Delta x}{h}',
          formulaLabel: 'Shear Stress & Strain Equations',
          example:
            'Pushing the top cover of a thick book of thickness 4 cm horizontally by 2 mm produces shear strain γ = 0.2 cm / 4 cm = 0.05 rad.',
          recallQuestion: 'Does pure shear stress change the volume of a solid body?',
          recallAnswer: 'No! Pure shear changes only the geometric shape (angular distortion) at strictly constant volume.',
          isHighYield: true,
          specialType: 'stress_strain_modes'
        },
        children: [
          {
            id: 'c_shear_stress_1',
            name: 'Shear Angle',
            symbol: 'θ',
            formulaLatex: '\\theta \\approx \\frac{\\Delta x}{h}',
            memoryCue: 'Angular displacement of lateral face in radians'
          }
        ]
      },
      {
        id: 'c_volumetric_strain',
        code: 'SS.03',
        title: 'Hydraulic Stress & Volumetric Strain',
        shortCue: 'σ_v = -P; ε_v = -ΔV / V₀',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When an object is submerged in fluid, uniform inward pressure P acts on every surface element. The hydraulic stress is σ_v = -P and the volumetric strain is the fractional change in volume ε_v = -ΔV / V₀.',
          formula: '\\sigma_v = -P, \\quad \\varepsilon_v = -\\frac{\\Delta V}{V_0}',
          formulaLabel: 'Hydraulic Stress & Volumetric Strain',
          example:
            'A lead sphere dropped 1000 m deep in the ocean experiences hydraulic pressure P = ρgh ≈ 10⁷ Pa, causing a fractional volume compression ΔV/V₀.',
          examTrap:
            'Volumetric strain is fractional change in volume (ΔV/V₀), NOT fractional change in radius or diameter. For a sphere, since V ∝ r³, ΔV/V₀ ≈ 3(Δr/r₀).',
          recallQuestion: 'Why is a negative sign included in volumetric strain and Bulk modulus definitions?',
          recallAnswer: 'Because an increase in compressive pressure (+ΔP) always causes a decrease in volume (-ΔV), keeping the modulus positive.',
          isHighYield: false
        }
      },
      {
        id: 'c_lateral_strain',
        code: 'SS.04',
        title: 'Longitudinal vs Lateral Strain',
        shortCue: 'ε_long = ΔL/L; ε_lat = -Δd/d',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a wire is axially stretched, it elongates longitudinally (ε_long = ΔL/L > 0) but simultaneously contracts laterally in diameter (ε_lat = Δd/d < 0). Strain is a pure dimensionless tensor quantity.',
          formula: '\\varepsilon_{\\text{long}} = \\frac{\\Delta L}{L_0}, \\quad \\varepsilon_{\\text{lat}} = \\frac{\\Delta d}{d_0}',
          formulaLabel: 'Axial & Transverse Strain Ratios',
          example:
            'A wire of length 2 m stretched by 1 mm has longitudinal strain ε = 10⁻³ / 2 = 5 × 10⁻⁴ (no units).',
          examTrap:
            'Strain has NO units and NO dimensions ([M⁰ L⁰ T⁰]). Never write units like "m/m" in an IAT final numerical answer.',
          recallQuestion: 'Is mechanical strain a scalar, vector, or tensor?',
          recallAnswer: 'Strain (and stress) is a second-rank tensor; for simple 1D uniaxial cases, it is treated as a signed scalar.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Hooke's Law — Linear Constitutive Elasticity ────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: "Hooke's Law — The Linear Constitutive Elastic Response",
    shortTitle: "Hooke's Law",
    conceptCue: 'Stress directly proportional to strain within proportional limit and interatomic spring origins',
    color: 'cyan',
    iconName: 'Sliders',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Beyond Linearity',
      description: 'Exceeding the proportional limit enters the yield and plastic regimes of the stress-strain curve'
    },
    concepts: [
      {
        id: 'c_hookes_statement',
        code: 'HL.01',
        title: "Hooke's Law Statement & Proportional Limit",
        shortCue: 'σ ∝ ε  ⇒  σ = E · ε',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Hooke's law states that for small deformations within the proportional limit, mechanical stress is directly proportional to strain: σ = E·ε, where E is the modulus of elasticity of the material.",
          formula: '\\sigma = E \\cdot \\varepsilon \\implies \\frac{\\sigma}{\\varepsilon} = \\text{Constant} = E',
          formulaLabel: "Hooke's Law Constitutive Equation",
          example:
            'If a tensile stress of 50 MPa produces a strain of 2.5 × 10⁻⁴, the modulus E = (50 × 10⁶) / (2.5 × 10⁻⁴) = 2.0 × 10¹¹ Pa (Steel).',
          examTrap:
            'Hooke’s law is valid strictly up to the PROPORTIONAL LIMIT (Point A), NOT up to the elastic limit (Point B). Between A and B, the material is elastic but non-linear (σ is not proportional to ε).',
          recallQuestion: 'What is the fundamental difference between the proportional limit and the elastic limit?',
          recallAnswer: 'At proportional limit, stress ∝ strain. Between proportional and elastic limits, deformation remains fully recoverable upon unloading, but stress is no longer linearly proportional to strain.',
          isHighYield: true,
          specialType: 'interatomic_curve'
        },
        children: [
          {
            id: 'c_hookes_1',
            name: 'Modulus of Elasticity',
            symbol: 'E',
            formulaLatex: 'E = \\frac{\\text{Stress}}{\\text{Strain}}',
            memoryCue: 'Slope of linear stress-strain curve'
          }
        ]
      },
      {
        id: 'c_interatomic_origin',
        code: 'HL.02',
        title: 'Microscopic Origin: Interatomic Potential Well',
        shortCue: 'U(r) minimum at r₀; F = -k_a(r - r₀)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'At equilibrium spacing r₀, interatomic attractive and repulsive forces balance (F = -dU/dr = 0). For small displacement x = r - r₀, Taylor expansion of the potential well gives U(x) ≈ -U₀ + ½k_a x², producing linear restoring force F = -k_a x.',
          formula: 'U(r) \\approx -U_0 + \\frac{1}{2} k_a (r - r_0)^2 \\implies F = -\\frac{dU}{dr} = -k_a x',
          formulaLabel: 'Harmonic Approximation of Interatomic Well',
          example:
            'For typical metals, interatomic stiffness k_a ≈ Y · r₀ ≈ (2 × 10¹¹ Pa)(2.5 × 10⁻¹⁰ m) ≈ 50 N/m per atomic bond.',
          recallQuestion: 'How is macroscopic Young’s modulus related to microscopic interatomic spring constant k_a?',
          recallAnswer: 'Y ≈ k_a / r₀, where r₀ is the equilibrium interatomic bond distance.',
          isHighYield: true,
          specialType: 'interatomic_curve'
        }
      },
      {
        id: 'c_wire_spring_stiffness',
        code: 'HL.03',
        title: 'Axial Wire Spring Stiffness (k = YA/L)',
        shortCue: 'F = (YA/L) · ΔL  ⇒  k_wire = YA / L',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A wire of length L, cross-sectional area A, and Young’s modulus Y acts under axial tensile load exactly like a linear spring with effective stiffness constant k = YA / L. Cutting a wire in half doubles its stiffness.',
          formula: 'k_{\\text{eff}} = \\frac{Y A}{L}, \\quad F = k_{\\text{eff}} \\Delta L',
          formulaLabel: 'Effective Axial Wire Spring Constant',
          example:
            'Cutting a wire of stiffness k = 2000 N/m into two equal halves produces two wires, each of spring constant k’ = 4000 N/m.',
          examTrap:
            'Spring constant k depends on geometry (A and L), but Young\'s modulus Y is an intrinsic material constant independent of wire length or cross-section.',
          recallQuestion: 'If a wire is stretched to double its length by drawing, how does its spring stiffness k change?',
          recallAnswer: 'Since volume V = AL is constant, doubling L halves A (A’ = A/2). Hence k’ = Y(A/2)/(2L) = k / 4 (reduces to one-fourth).',
          isHighYield: true
        }
      },
      {
        id: 'c_thermal_stress',
        code: 'HL.04',
        title: 'Thermal Stress in Clamped Rigid Bars',
        shortCue: 'σ_th = Y α ΔT; F_th = Y A α ΔT',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a rod of length L is rigidly clamped between unyielding supports and heated by ΔT, its natural thermal expansion (ΔL = LαΔT) is completely prevented, generating thermal compressive stress σ_th = Y α ΔT.',
          formula: '\\sigma_{\\text{th}} = Y \\alpha \\Delta T, \\quad F_{\\text{th}} = Y A \\alpha \\Delta T',
          formulaLabel: 'Thermal Stress and Clamping Force',
          example:
            'A steel rod (Y = 200 GPa, α = 1.2 × 10⁻⁵ /°C) heated by 50°C develops thermal stress σ = 200 × 10⁹ × 1.2 × 10⁻⁵ × 50 = 120 MPa.',
          examTrap:
            'If the rod is FREE to expand (not clamped), thermal strain is αΔT but thermal stress is ZERO because there is no external constraint or restoring force.',
          recallQuestion: 'Under what condition does a heated metal rod experience zero thermal stress?',
          recallAnswer: 'When the rod is completely unconstrained and free to expand without rigid barriers.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Stress–Strain Curve — From Elasticity to Fracture ────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Stress–Strain Curve — From Elastic Deformation to Fracture',
    shortTitle: 'Stress–Strain Curve',
    conceptCue: 'Proportional limit, yield strength, UTS, necking, ductile vs brittle and elastomer hysteresis',
    color: 'emerald',
    iconName: 'TrendingUp',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Quantitative Moduli',
      description: 'The initial linear slope defines Young’s modulus Y and stored elastic energy density'
    },
    concepts: [
      {
        id: 'c_milestone_points',
        code: 'SC.01',
        title: 'Critical Milestones: Points A, B, D & E',
        shortCue: 'Prop limit (A) → Yield (B) → UTS (D) → Fracture (E)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Tensile testing tracks nominal engineering stress σ vs strain ε. Key landmarks: Point A (proportional limit, slope = Y), Point B (yield point / elastic limit, stress σ_y), Point D (ultimate tensile strength UTS), Point E (fracture/rupture).',
          formula: '\\sigma_y = \\text{Yield Strength}, \\quad \\sigma_{\\text{uts}} = \\text{Peak Tensile Strength}',
          formulaLabel: 'Characteristic Stress Markers',
          example:
            'Mild steel has proportional limit ~200 MPa, yield point ~250 MPa, UTS ~400 MPa, and breaks at Point E with noticeable necking.',
          examTrap:
            'Beyond yield point B, unloading does not follow the original curve back to origin; it retreats along a parallel dashed line leaving a "permanent set" (residual plastic strain).',
          recallQuestion: 'What is "necking" in a tensile test, and where does it occur on the stress-strain curve?',
          recallAnswer: 'Necking is localized cross-sectional thinning that begins after the ultimate tensile strength (Point D) up to fracture (Point E).',
          isHighYield: true,
          specialType: 'stress_strain_curve'
        },
        children: [
          {
            id: 'c_milestone_1',
            name: 'Proportional Limit (A)',
            symbol: 'σ_p',
            formulaLatex: '\\sigma \\propto \\varepsilon',
            memoryCue: 'Strict linear validity of Hooke’s law'
          },
          {
            id: 'c_milestone_2',
            name: 'Yield Point (B)',
            symbol: 'σ_y',
            formulaLatex: '\\sigma_y = \\text{Elastic limit}',
            memoryCue: 'Threshold for onset of plastic deformation'
          }
        ]
      },
      {
        id: 'c_ductile_vs_brittle',
        code: 'SC.02',
        title: 'Ductile vs Brittle Materials',
        shortCue: 'Ductile: large D–E range; Brittle: D and E coincide',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Ductile materials (copper, aluminium, mild steel) have a large plastic deformation zone between yield (B) and fracture (E), allowing them to be drawn into wires. Brittle materials (glass, cast iron) have fracture point E very close to elastic limit B with virtually no plastic flow.',
          example:
            'Glass and chalk shatter abruptly when loaded past their elastic threshold because their fracture point coincides almost immediately with yield.',
          examTrap:
            'A higher Young’s modulus does NOT mean a material is ductile. Diamond and glass have high Y (very stiff) but are exceptionally brittle.',
          recallQuestion: 'Which property of the stress-strain curve determines whether a material can be drawn into wires?',
          recallAnswer: 'A wide plastic deformation range between the yield point (B) and breaking point (E) signifies high ductility.',
          isHighYield: true
        }
      },
      {
        id: 'c_elastomers_hysteresis',
        code: 'SC.03',
        title: 'Elastomers & Elastic Hysteresis Loop',
        shortCue: 'Rubber & aorta: non-linear ε up to 700%; loop area = heat loss',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Elastomers (vulcanized rubber, tissue of aorta) withstand enormous recoverable strains (~600-700%) without plastic yield, but their stress-strain relationship is non-linear. The unloading curve lies below the loading curve; the enclosed hysteresis loop area represents energy dissipated as heat.',
          formula: 'Q_{\\text{dissipated}} = \\oint \\sigma \\, d\\varepsilon = \\text{Area of Hysteresis Loop per unit volume}',
          formulaLabel: 'Elastic Hysteresis Energy Dissipation',
          example:
            'Car tires heat up during driving because cyclical loading and unloading along the hysteresis curve continuously dissipates mechanical work as internal thermal energy.',
          recallQuestion: 'Why is vulcanized rubber used as vibration dampeners in heavy industrial machinery?',
          recallAnswer: 'Because its large elastic hysteresis loop absorbs mechanical kinetic shock and converts it directly into dissipated heat.',
          isHighYield: true,
          specialType: 'stress_strain_curve'
        }
      },
      {
        id: 'c_curve_area_energy',
        code: 'SC.04',
        title: 'Area Under the Stress–Strain Curve (Toughness)',
        shortCue: 'Area under elastic curve = Resilience; Total area = Toughness',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The area under the stress-strain curve has units of (N/m²) × (m/m) = J/m³, representing mechanical energy absorbed per unit volume. The area up to elastic limit B is Modulus of Resilience; total area up to fracture E is Modulus of Toughness.',
          formula: 'u_{\\text{total}} = \\int_0^{\\varepsilon_f} \\sigma \\, d\\varepsilon = \\text{Work done per unit volume to fracture}',
          formulaLabel: 'Strain Energy Density Integral',
          example:
            'Structural steel has high toughness because it absorbs enormous energy in its broad plastic zone before finally fracturing.',
          examTrap:
            'Do NOT confuse Strength (peak stress σ_uts) with Toughness (total energy absorbed before fracture). A material can be strong but brittle (low toughness).',
          recallQuestion: 'What physical quantity is represented by the total area under the stress-strain curve up to fracture?',
          recallAnswer: 'Material toughness (total mechanical energy absorbed per unit volume prior to fracture, in J/m³).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Young's Modulus & Elastic Strain Energy ─────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: "Young's Modulus & Elastic Strain Energy in Stretched Wires",
    shortTitle: "Young's Modulus",
    conceptCue: 'Y = FL/(AΔL), wire elongation ΔL = 4FL/(πd²Y), stored energy U = ½FΔL, and 50% heat loss',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: '3D Elasticity',
      description: 'Extending uniaxial elongation to 3D hydrostatic bulk compression and shear deformation'
    },
    concepts: [
      {
        id: 'c_youngs_definition',
        code: 'YM.01',
        title: "Young's Modulus Definition & Wire Extension",
        shortCue: 'Y = FL / (A ΔL); ΔL = 4FL / (π d² Y)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Young's modulus Y is the ratio of normal tensile stress to longitudinal strain within the proportional limit. For a cylindrical wire of diameter d and length L under load F = Mg, extension is ΔL = 4FL / (π d² Y).",
          formula: 'Y = \\frac{F / A}{\\Delta L / L} = \\frac{F L}{A \\Delta L} = \\frac{4 F L}{\\pi d^2 \\Delta L}',
          formulaLabel: "Young's Modulus & Circular Wire Extension",
          example:
            'Doubling the diameter d of a wire while keeping load and length unchanged reduces elongation ΔL by a factor of 4 (since ΔL ∝ 1/d²).',
          examTrap:
            'Steel is MORE elastic than rubber, NOT less! In physics, elasticity is measured by modulus Y (resistance to deformation). Steel requires far greater stress than rubber for the same strain, so Y_steel ≫ Y_rubber.',
          recallQuestion: 'Which material is more elastic in physics: steel or rubber? Why?',
          recallAnswer: 'Steel is more elastic because its Young’s modulus is vastly higher (~200 GPa vs ~0.01 GPa), requiring much larger restoring force per unit strain.',
          isHighYield: true,
          specialType: 'interactive_stress_strain'
        },
        children: [
          {
            id: 'c_youngs_1',
            name: 'Scaling Law for Diameter',
            symbol: 'ΔL ∝ 1/d²',
            formulaLatex: '\\Delta L = \\frac{4FL}{\\pi d^2 Y}',
            memoryCue: 'Elongation scales inversely with diameter squared'
          }
        ]
      },
      {
        id: 'c_strain_energy_triad',
        code: 'YM.02',
        title: 'Elastic Strain Energy (U = ½ F ΔL) & 50% Heat Principle',
        shortCue: 'U = ½ F ΔL = ½ (YA/L) (ΔL)²; W_gravity = F ΔL',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Work done by the variable internal restoring force in stretching a wire from 0 to ΔL is stored as elastic strain energy: U = ½ F ΔL. When a constant weight mg stretches a wire by ΔL, gravity does work W_g = mg ΔL, so exactly 50% is stored as U and 50% is lost as heat Q!',
          formula: 'U = \\frac{1}{2} F \\Delta L = \\frac{1}{2} \\frac{Y A}{L} (\\Delta L)^2 = \\frac{F^2 L}{2 A Y}',
          formulaLabel: 'Stored Elastic Potential Energy',
          example:
            'A hanging mass of 10 kg extends a wire by 2 mm. Work done by gravity is W_g = 10 × 9.8 × 0.002 = 0.196 J. Stored elastic energy is U = ½ × (98) × 0.002 = 0.098 J; exactly 0.098 J is dissipated as heat.',
          examTrap:
            'Many students erroneously write U = mg ΔL. The correct stored energy is U = ½ mg ΔL because restoring force starts at 0 and rises linearly to mg (average force = mg/2).',
          recallQuestion: 'When a mass m suspended from a wire stretches it by ΔL, why is stored energy ½mgΔL instead of mgΔL?',
          recallAnswer: 'Because the restoring force increases linearly from 0 to mg, so average force during stretching is mg/2. The remaining ½mgΔL dissipates as heat.',
          isHighYield: true,
          specialType: 'strain_energy_triad'
        }
      },
      {
        id: 'c_energy_density',
        code: 'YM.03',
        title: 'Elastic Strain Energy Density (u = ½ σ ε)',
        shortCue: 'u = U / V = ½ σ ε = σ² / (2Y) = ½ Y ε²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Energy density u is the elastic potential energy per unit volume of the deformed solid. It is expressed in terms of stress σ, strain ε, or Young’s modulus Y as u = ½ σ ε = σ² / (2Y) = ½ Y ε².',
          formula: 'u = \\frac{U}{V} = \\frac{1}{2} \\sigma \\varepsilon = \\frac{\\sigma^2}{2Y} = \\frac{1}{2} Y \\varepsilon^2',
          formulaLabel: 'Strain Energy Density Equation',
          example:
            'A steel rod with Y = 2 × 10¹¹ Pa subjected to stress σ = 100 MPa has energy density u = (10⁸)² / [2(2 × 10¹¹)] = 2.5 × 10⁴ J/m³.',
          recallQuestion: 'What are the SI dimensions of energy density u, and to which other physical quantity are they identical?',
          recallAnswer: 'Dimensions [M L⁻¹ T⁻²], identical to mechanical stress and pressure (Pa = J/m³).',
          isHighYield: true
        }
      },
      {
        id: 'c_composite_wires',
        code: 'YM.04',
        title: 'Composite Wire Systems (Series & Parallel)',
        shortCue: 'Series: ΔL = ΔL₁ + ΔL₂; Parallel: ΔL₁ = ΔL₂',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When two wires of different materials are connected in series under load F, both carry the same tension F and total extension is ΔL_total = ΔL₁ + ΔL₂ (1/k_eq = 1/k₁ + 1/k₂). In parallel, both undergo identical extension (k_eq = k₁ + k₂).',
          formula: '\\Delta L_{\\text{series}} = F \\left( \\frac{L_1}{A_1 Y_1} + \\frac{L_2}{A_2 Y_2} \\right), \\quad k_{\\text{parallel}} = \\frac{Y_1 A_1}{L_1} + \\frac{Y_2 A_2}{L_2}',
          formulaLabel: 'Effective Compliance & Stiffness',
          example:
            'A composite wire made of steel and copper of equal length and cross-section under tension F has total extension ΔL = (FL/A)(1/Y_s + 1/Y_c).',
          examTrap:
            'In series, tension F is identical in both segments, but stress σ = F/A is equal ONLY if their cross-sectional areas A are identical.',
          recallQuestion: 'If two wires of equal length and area are connected in parallel, what is the effective Young’s modulus Y_eff?',
          recallAnswer: 'Y_eff = (Y₁ + Y₂) / 2.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 05: Bulk & Shear Moduli, Compressibility and Poisson's Ratio ─── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Bulk and Shear Elasticity — Moduli, Compressibility & Poisson’s Ratio',
    shortTitle: 'Bulk & Shear Moduli',
    conceptCue: 'Bulk K = -V(dP/dV), shear G = τ/γ, Poisson ν = -ε_lat/ε_long, and isotropic relations',
    color: 'rose',
    iconName: 'Box',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Engineering Realization',
      description: 'Material elastic constants govern real-world structural bending, crane cables, and mountain heights'
    },
    concepts: [
      {
        id: 'c_bulk_modulus',
        code: 'BM.01',
        title: 'Bulk Modulus (B or K) & Compressibility',
        shortCue: 'B = -ΔP / (ΔV/V₀); Compressibility k = 1 / B',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Bulk modulus B (or K) measures resistance of a substance to hydrostatic volumetric compression: B = -V(dP/dV). Compressibility k = 1/B measures ease of fractional volume reduction under pressure. Solids have high B (incompressible), gases have low B.',
          formula: 'B = -\\frac{\\Delta P}{\\Delta V / V_0} = -V_0 \\frac{dP}{dV}, \\quad k = \\frac{1}{B}',
          formulaLabel: 'Bulk Modulus & Compressibility Equations',
          example:
            'Water has B ≈ 2.2 × 10⁹ Pa, so raising pressure by 10⁷ Pa (100 atm) causes a volume compression of only ΔV/V₀ = 10⁷ / (2.2 × 10⁹) ≈ 0.45%.',
          examTrap:
            'Gases have two distinct bulk moduli: Isothermal bulk modulus B_T = P, and Adiabatic bulk modulus B_S = γP (where γ = C_p/C_v). Solids and liquids have virtually identical isothermal and adiabatic moduli.',
          recallQuestion: 'What is the isothermal bulk modulus of an ideal gas at pressure P?',
          recallAnswer: 'B_T = P (equal to the gas pressure itself).',
          isHighYield: true
        },
        children: [
          {
            id: 'c_bulk_1',
            name: 'Compressibility',
            symbol: 'k',
            formulaLatex: 'k = \\frac{1}{B}',
            memoryCue: 'Reciprocal of Bulk Modulus, units Pa⁻¹'
          }
        ]
      },
      {
        id: 'c_shear_modulus',
        code: 'BM.02',
        title: 'Shear Modulus / Modulus of Rigidity (G or η)',
        shortCue: 'η = G = τ / γ = (F/A) / (Δx / h)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Shear modulus G (or η) quantifies rigidity against angular distortion: G = τ/γ. For most isotropic materials, shear modulus is roughly one-third of Young’s modulus (G ≈ Y/3). Liquids and gases have G = 0 because they cannot sustain static shear.',
          formula: 'G = \\eta = \\frac{\\tau}{\\gamma} = \\frac{F / A}{\\tan\\theta} \\approx \\frac{F h}{A \\Delta x}',
          formulaLabel: 'Modulus of Rigidity Constitutive Formula',
          example:
            'A rubber cube of side 10 cm sheared by a tangential force of 100 N shifts its top face by Δx = 2 mm; G = (100 / 0.01) / (0.002 / 0.1) = 5 × 10⁵ Pa.',
          examTrap:
            'Fluids (liquids and gases) have ZERO shear modulus (G = 0) at static equilibrium because they flow when subjected to any tangential shear force.',
          recallQuestion: 'What is the numerical value of shear modulus G for an ideal liquid at rest?',
          recallAnswer: 'Zero (G = 0). Liquids cannot sustain static shearing stress.',
          isHighYield: true
        }
      },
      {
        id: 'c_poisson_ratio',
        code: 'BM.03',
        title: "Poisson's Ratio (ν or σ) & Theoretical Limits",
        shortCue: 'ν = -ε_lateral / ε_longitudinal; Theoretical bounds: -1 ≤ ν ≤ 0.5',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Poisson's ratio ν is the negative ratio of transverse (lateral) strain to axial (longitudinal) strain: ν = -(Δd/d₀) / (ΔL/L₀). For isotropic solids, thermodynamic stability requires -1 ≤ ν ≤ 0.5; practical engineering metals have ν ≈ 0.25 to 0.35; cork has ν ≈ 0; perfectly incompressible rubber has ν = 0.5.",
          formula: '\\nu = -\\frac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{longitudinal}}} = -\\frac{\\Delta d / d_0}{\\Delta L / L_0}',
          formulaLabel: "Poisson's Ratio Definition",
          example:
            'A steel bar with ν = 0.30 stretched to longitudinal strain 1.0 × 10⁻³ contracts transversely with lateral strain ε_lat = -0.30 × 10⁻³.',
          examTrap:
            'Theoretical limits for isotropic solids are -1 to 0.5, but PRACTICAL engineering materials have 0 < ν < 0.5. If ν = 0.5, volume is strictly constant during elongation (ΔV/V₀ = 0).',
          recallQuestion: 'What is Poisson’s ratio for a material whose volume remains strictly constant upon stretching?',
          recallAnswer: 'ν = 0.5 (since ΔV/V = ε_long(1 - 2ν) = 0).',
          isHighYield: true
        }
      },
      {
        id: 'c_isotropic_relations',
        code: 'BM.04',
        title: 'Relations Between Elastic Constants (Y, B, G, ν)',
        shortCue: 'Y = 3B(1 - 2ν) = 2G(1 + ν); 9/Y = 3/G + 1/B',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'For an isotropic homogeneous solid, only TWO of the four elastic constants (Y, B, G, ν) are independent. Standard inter-relations connect them harmonically.',
          formula: 'Y = 3B(1 - 2\\nu) = 2G(1 + \\nu), \\quad \\frac{9}{Y} = \\frac{3}{G} + \\frac{1}{B}, \\quad \\nu = \\frac{3B - 2G}{6B + 2G}',
          formulaLabel: 'Isotropic Elastic Moduli Inter-Relations',
          example:
            'If Y = 200 GPa and ν = 0.25, then G = Y / [2(1 + ν)] = 200 / [2(1.25)] = 80 GPa, and B = Y / [3(1 - 2ν)] = 200 / [3(0.5)] = 133.3 GPa.',
          recallQuestion: 'Write the relation connecting Young’s modulus Y, Bulk modulus B, and Shear modulus G.',
          recallAnswer: '9/Y = 3/G + 1/B (or Y = 9BG / (3B + G)).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Applications of Elastic Behaviour of Materials ───────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Applications of Elastic Behaviour — Structural Design & Mountain Height',
    shortTitle: 'Applications',
    conceptCue: 'Metallic crane cables, beam bending sag δ = WL³/(4Ybd³), I-girders, and mountain height limits',
    color: 'amber',
    iconName: 'Anchor',
    concepts: [
      {
        id: 'c_crane_cables',
        code: 'AP.01',
        title: 'Design of Crane Cables & Factor of Safety',
        shortCue: 'A_min = F / σ_allowable; Braided multi-wire strands',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Crane cables must support heavy dynamic loads without exceeding permissible working stress. To maintain a safety factor N = σ_yield / σ_allowable ≥ 5 to 10, the required cross-sectional area is A_min = Mg / σ_allowable. Ropes are woven from dozens of fine braided strands to maximize flexibility and eliminate brittle single-crack propagation.',
          formula: 'A_{\\text{min}} = \\frac{M g}{\\sigma_{\\text{allowable}}} = \\frac{N \\cdot M g}{\\sigma_y}, \\quad r_{\\text{min}} = \\sqrt{\\frac{A_{\\text{min}}}{\\pi}}',
          formulaLabel: 'Crane Rope Minimum Cross-Section',
          example:
            'A crane lifting 10 metric tons (10⁵ N) using steel with allowable stress 100 MPa requires area A = 10⁵ / 10⁸ = 10⁻³ m² = 10 cm², giving minimum radius r ≈ 1.8 cm.',
          examTrap:
            'A single thick solid rod of area A is too stiff to spool around a drum. Braiding N thin wires of radius r gives the same total area Nπr² but bending stiffness is vastly reduced by a factor of N!',
          recallQuestion: 'Why are crane cables made of many braided thin wires rather than one thick solid rod?',
          recallAnswer: 'Braided cables provide high tensile load-bearing capacity while drastically reducing bending stiffness for easy winding around winches, and preventing catastrophic single-crack failure.',
          isHighYield: true
        }
      },
      {
        id: 'c_beam_bending',
        code: 'AP.02',
        title: 'Bending of Beams: Sag Deflection Formula',
        shortCue: 'δ = W L³ / (4 Y b d³) (Central load on knife edges)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A rectangular beam of length L, breadth b, and depth d supported at ends and centrally loaded by weight W experiences a downward sag deflection δ = W L³ / (4 Y b d³). Deflection is inversely proportional to depth cubed (d³), proving depth is far more potent than breadth.',
          formula: '\\delta = \\frac{W L^3}{4 Y b d^3}',
          formulaLabel: 'Beam Central Sag Deflection Equation',
          example:
            'Doubling the depth d reduces beam sag by 8 times (2³ = 8), whereas doubling breadth b only reduces sag by 2 times.',
          examTrap:
            'Be careful: if the beam is made TOO deep and thin (excessive d, very small b), it suffers catastrophic lateral BUCKLING (sideways bending).',
          recallQuestion: 'In beam bending sag δ = WL³ / (4Y b d³), which parameter has the strongest influence on reducing sag?',
          recallAnswer: 'Depth d (due to the inverse cubic relationship δ ∝ 1/d³).',
          isHighYield: true,
          specialType: 'beam_bending'
        },
        children: [
          {
            id: 'c_beam_1',
            name: 'Cubic Depth Law',
            symbol: 'δ ∝ 1/d³',
            formulaLatex: '\\delta = \\frac{W L^3}{4 Y b d^3}',
            memoryCue: 'Doubling depth reduces sag 8-fold'
          }
        ]
      },
      {
        id: 'c_i_beam_girders',
        code: 'AP.03',
        title: 'I-Shaped Girders (Flanges & Web Mechanics)',
        shortCue: 'Flanges resist bending tension/compression; Web resists shear',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'When a beam bends, top fibers undergo maximum compression, bottom fibers undergo maximum tension, and the central neutral axis carries zero stress. An I-beam concentrates steel in wide upper and lower flanges (where stresses are peak) and connects them with a thin vertical web, minimizing weight while maximizing bending resistance and preventing buckling.',
          example:
            'Railway tracks and bridge trusses worldwide use I-shaped girders because they carry immense wheel loads with minimum steel mass.',
          recallQuestion: 'Why does an I-beam place most material in its top and bottom flanges?',
          recallAnswer: 'Because bending stresses (tension and compression) are maximized at the top and bottom surfaces, while the neutral center carries zero stress.',
          isHighYield: true,
          specialType: 'beam_bending'
        }
      },
      {
        id: 'c_mountain_height',
        code: 'AP.04',
        title: 'Maximum Height of Mountains on Earth (~10 km)',
        shortCue: 'h_max ≈ σ_yield / (ρ g) ≈ 10 km',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A mountain exerts a downward pressure at its base P = hρg. If this pressure exceeds the elastic shearing yield strength of rock (σ_rock ≈ 3 × 10⁸ Pa), the base rock undergoes plastic shear flow and sinks. Setting hρg = σ_rock gives h_max ≈ 3 × 10⁸ / (3000 × 9.8) ≈ 10.2 km, perfectly explaining why Mt. Everest (~8.85 km) cannot grow much taller.',
          formula: 'h_{\\text{max}} \\approx \\frac{\\sigma_{\\text{rock}}}{\\rho g} \\approx \\frac{3 \\times 10^8 \\text{ Pa}}{(3000 \\text{ kg/m}^3)(9.8 \\text{ m/s}^2)} \\approx 10.2 \\text{ km}',
          formulaLabel: 'Maximum Theoretical Mountain Height',
          example:
            'On Mars, where surface gravity g_Mars ≈ 3.7 m/s² (lower than Earth), maximum mountain height is h_max ∝ 1/g, allowing Olympus Mons to reach an incredible height of ~22 km!',
          examTrap:
            'The limiting factor for mountain height is the SHEARING YIELD STRENGTH of rocks, not their compressive bulk modulus.',
          recallQuestion: 'Why can mountains on Mars (like Olympus Mons, ~22 km) reach more than double the height of Mt. Everest?',
          recallAnswer: 'Because Martian surface gravity is much lower (g_Mars ≈ 0.38 g_Earth), allowing height h_max ∝ 1/g to be ~2.6 times greater for the same rock strength.',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── Cross-Concept Physical Bridges ───────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'xl1',
    sourceId: 'c_interatomic_origin',
    targetId: 'c_youngs_definition',
    sourceModuleId: 'm2',
    targetModuleId: 'm4',
    label: 'Microscopic to Macroscopic Y',
    relationship: 'Taylor expansion curvature of interatomic potential U(r) yields macroscopic Young’s modulus Y ≈ k_a / r₀.',
    significance: 'Explains why stiff covalent and ionic solids possess much higher Y than weak van der Waals crystals.'
  },
  {
    id: 'xl2',
    sourceId: 'c_hookes_statement',
    targetId: 'c_milestone_points',
    sourceModuleId: 'm2',
    targetModuleId: 'm3',
    label: 'Proportional vs Elastic Limit',
    relationship: 'Hooke’s law strictly terminates at Point A (proportional limit), whereas elastic recovery survives up to Point B (yield point).',
    significance: 'Critical IISER IAT conceptual discriminator; non-linear elasticity operates between A and B.'
  },
  {
    id: 'xl3',
    sourceId: 'c_strain_energy_triad',
    targetId: 'c_elastomers_hysteresis',
    sourceModuleId: 'm4',
    targetModuleId: 'm3',
    label: 'Energy Conservation vs Hysteresis',
    relationship: 'Linear elasticity stores 100% of internal work as recoverable strain energy; elastomers dissipate an enclosed loop area as cyclical heat.',
    significance: 'Governs vibration dampers, seismic building isolators, and car tire heat generation.'
  },
  {
    id: 'xl4',
    sourceId: 'c_poisson_ratio',
    targetId: 'c_bulk_modulus',
    sourceModuleId: 'm5',
    targetModuleId: 'm5',
    label: 'Incompressibility Limit ν → 0.5',
    relationship: 'Fractional volume change ΔV/V = ε_long(1 - 2ν). As ν → 0.5, ΔV → 0 and Bulk modulus B → ∞.',
    significance: 'Explains why ideal incompressible liquids and vulcanized rubbers have Poisson ratio ν = 0.5.'
  },
  {
    id: 'xl5',
    sourceId: 'c_youngs_definition',
    targetId: 'c_beam_bending',
    sourceModuleId: 'm4',
    targetModuleId: 'm6',
    label: 'Modulus to Beam Deflection',
    relationship: 'Longitudinal fiber stiffness Y governs resisting moment M = Y I / R, directly fixing sag δ = WL³/(4Ybd³).',
    significance: 'Connects basic 1D wire stretching to complex 2D structural architectural load bearing.'
  },
  {
    id: 'xl6',
    sourceId: 'c_shear_stress',
    targetId: 'c_mountain_height',
    sourceModuleId: 'm1',
    targetModuleId: 'm6',
    label: 'Shear Failure & Mountain Limits',
    relationship: 'The base pressure of a mountain hρg produces lateral shear stress that exceeds rock yield limits if h > 10 km.',
    significance: 'Planetary geology application linking basic shear stress to planetary topographic limits.'
  }
];

/* ── 5 Micro-Recall Challenges ────────────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'The Steel vs Rubber Elasticity Paradox',
    topic: "Young's Modulus Definition",
    prompt:
      'In everyday language, rubber is called "elastic" because it stretches easily. In physics, why is structural steel classified as far MORE elastic than rubber?',
    hint: 'Think about how elasticity is defined in physics: is it the ease of deformation, or the magnitude of the restoring force per unit strain?',
    solution:
      "In physics, elasticity is defined by the modulus of elasticity (Young's modulus Y = Stress / Strain). For a given strain (say 0.1%), steel develops an internal restoring stress of ~200 MPa, whereas rubber develops less than 0.01 MPa. Because steel opposes deformation with vastly greater restoring stress and recovers with tremendous force, steel is scientifically far more elastic than rubber (Y_steel ≈ 2 × 10¹¹ Pa ≫ Y_rubber ≈ 10⁷ Pa).",
    conceptRef: 'Module 04: Young\'s Modulus'
  },
  {
    id: 2,
    title: 'The Missing 50% Work Gravitational Trap',
    topic: 'Elastic Strain Energy',
    prompt:
      'A mass m is attached to the bottom of a vertical wire and gently allowed to stretch it to equilibrium extension ΔL. The gravitational potential energy lost by the mass is mgΔL. Why is the stored elastic potential energy in the wire only ½mgΔL? What happened to the other ½mgΔL?',
    hint: 'Consider the restoring force as the wire elongates: does it equal mg right from the beginning?',
    solution:
      'As the wire stretches, the internal restoring force starts from zero and increases linearly to mg: F(x) = kx. The average restoring force during stretching is therefore (0 + mg)/2 = ½mg, so stored elastic strain energy is U = ∫ F dx = ½mgΔL. The remaining ½mgΔL of gravitational work is converted into kinetic energy during the downward motion and subsequently dissipated as thermal internal energy (heat) into the surroundings through damped internal molecular friction.',
    conceptRef: 'Module 04: Elastic Strain Energy'
  },
  {
    id: 3,
    title: 'Why Depth Matters Cubed in Beam Bending',
    topic: 'Beam Sag Deflection',
    prompt:
      'A wooden plank of rectangular cross-section (breadth b = 10 cm, depth d = 2 cm) sags by 16 mm when placed flat. If the same plank is turned on its edge so that b = 2 cm and d = 10 cm, what will be its new sag deflection under the same central load?',
    hint: 'Use the sag formula δ = W L³ / (4 Y b d³) and compare the product b · d³ in both orientations.',
    solution:
      'In the first orientation: b₁ d₁³ = (10) × (2)³ = 10 × 8 = 80 cm⁴. In the second edge-on orientation: b₂ d₂³ = (2) × (10)³ = 2 × 1000 = 2000 cm⁴. Since δ ∝ 1/(b d³), the ratio of deflections is δ₂ / δ₁ = (b₁ d₁³) / (b₂ d₂³) = 80 / 2000 = 1/25 = 0.04. Therefore, the new sag is δ₂ = 16 mm × 0.04 = 0.64 mm! Turning the beam on edge reduces deflection by 25 times.',
    conceptRef: 'Module 06: Applications'
  },
  {
    id: 4,
    title: 'Poisson Ratio Limits for Incompressible Bodies',
    topic: "Poisson's Ratio",
    prompt:
      'Prove mathematically that if the volume of a cylindrical wire remains strictly constant during tensile stretching, its Poisson’s ratio must be exactly 0.5.',
    hint: 'Express volume V = πr²L, differentiate logarithmically, and set dV = 0.',
    solution:
      'The volume of a cylindrical wire is V = π r² L. Taking the natural logarithm on both sides: ln V = ln π + 2 ln r + ln L. Differentiating gives: dV / V = 2(dr / r) + (dL / L). For constant volume, dV = 0, which yields: 2(dr / r) + (dL / L) = 0  ⇒  -(dr / r) / (dL / L) = ½. By definition, Poisson’s ratio is ν = -(lateral strain) / (longitudinal strain) = -(dr / r) / (dL / L) = ½ = 0.5. Hence, for any perfectly incompressible solid, ν = 0.5.',
    conceptRef: 'Module 05: Bulk & Shear Moduli'
  },
  {
    id: 5,
    title: 'Why Mountains on Mars Dwarf Earth’s Mt. Everest',
    topic: 'Planetary Mountain Height Limits',
    prompt:
      'The highest mountain on Earth is Mt. Everest (~8.85 km). On Mars, Olympus Mons stands at an astonishing height of ~22 km. Using the elastic limit of rock, explain why Mars can support much taller mountains than Earth.',
    hint: 'The maximum base pressure a rock can withstand before plastic shear collapse is hρg ≈ σ_yield.',
    solution:
      'A mountain collapses under its own weight when the pressure at its base hρg exceeds the shearing yield strength of crustal rock (σ_rock). Therefore, maximum height is h_max ≈ σ_rock / (ρ g). Assuming rock density ρ and rock strength σ_rock are roughly comparable on rocky terrestrial planets, h_max is inversely proportional to surface gravity: h_max ∝ 1/g. Since Mars has surface gravity g_Mars ≈ 3.7 m/s² compared to Earth’s g_Earth ≈ 9.8 m/s² (g_Mars ≈ 0.38 g_Earth), maximum mountain height on Mars is ~1/0.38 ≈ 2.6 times greater, allowing peaks to exceed 22 km without base shear failure.',
    conceptRef: 'Module 06: Applications'
  }
];

/* ── 16 Master Formulas Snapshot ──────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Normal Tensile / Compressive Stress',
    formulaLatex: "\\sigma = \\frac{F_\\perp}{A}",
    condition: "Perpendicular restoring force distributed over area A",
    notes: "SI unit Pascal (Pa = N/m²); Dimensions [M L⁻¹ T⁻²].",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: 'Shearing / Tangential Stress',
    formulaLatex: "\\tau = \\frac{F_\\parallel}{A}",
    condition: "Tangential force acting parallel to cross-sectional surface",
    notes: "Changes geometric shape at strictly constant volume.",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: 'Shear Strain',
    formulaLatex: "\\gamma = \\tan\\theta \\approx \\frac{\\Delta x}{h}",
    condition: "Small angular deformation θ in radians",
    notes: "Pure dimensionless ratio [M⁰ L⁰ T⁰].",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: "Hooke's Law (Uniaxial)",
    formulaLatex: "\\sigma = E \\cdot \\varepsilon",
    condition: "Valid strictly within the proportional limit",
    notes: "E is the modulus of elasticity (Young's modulus Y in 1D).",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: 'Effective Axial Wire Spring Stiffness',
    formulaLatex: "k_{\\text{wire}} = \\frac{Y A}{L}",
    condition: "Uniform axial elongation of cylindrical wire",
    notes: "Cutting wire in half doubles its stiffness k.",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: 'Thermal Stress in Clamped Bar',
    formulaLatex: "\\sigma_{\\text{th}} = Y \\alpha \\Delta T",
    condition: "Rigid unyielding clamping preventing natural thermal expansion",
    notes: "Zero stress if bar is unconstrained and free to expand.",
    category: 'Stress, Strain & Hooke'
  },
  {
    name: "Young's Modulus",
    formulaLatex: "Y = \\frac{F L}{A \\Delta L} = \\frac{4 F L}{\\pi d^2 \\Delta L}",
    condition: "Circular cylindrical wire under axial load F = Mg",
    notes: "Intrinsic material property; steel Y ≈ 200 GPa ≫ rubber Y ≈ 0.01 GPa.",
    category: 'Stress-Strain Curve & Energy'
  },
  {
    name: 'Elastic Potential Strain Energy',
    formulaLatex: "U = \\frac{1}{2} F \\Delta L = \\frac{1}{2} k (\\Delta L)^2 = \\frac{F^2 L}{2 A Y}",
    condition: "Linear Hookean elasticity from 0 to ΔL",
    notes: "Area under force-extension curve; equals ½ of gravity work mgΔL.",
    category: 'Stress-Strain Curve & Energy'
  },
  {
    name: 'Elastic Strain Energy Density',
    formulaLatex: "u = \\frac{U}{V} = \\frac{1}{2} \\sigma \\varepsilon = \\frac{\\sigma^2}{2 Y} = \\frac{1}{2} Y \\varepsilon^2",
    condition: "Uniform stress and strain throughout solid volume",
    notes: "Energy stored per unit volume (J/m³ = Pa).",
    category: 'Stress-Strain Curve & Energy'
  },
  {
    name: 'Elastic Hysteresis Energy Dissipation',
    formulaLatex: "Q = \\oint \\sigma \\, d\\varepsilon",
    condition: "Cyclical loading and unloading of elastomers (rubber/aorta)",
    notes: "Loop area represents mechanical energy converted to heat.",
    category: 'Stress-Strain Curve & Energy'
  },
  {
    name: 'Hydrostatic Bulk Modulus',
    formulaLatex: "B = -\\frac{\\Delta P}{\\Delta V / V_0} = -V_0 \\frac{dP}{dV}",
    condition: "Uniform hydrostatic pressure applied to all faces",
    notes: "Negative sign ensures B > 0 since pressure increase decreases volume.",
    category: 'Elastic Moduli & Poisson'
  },
  {
    name: 'Compressibility',
    formulaLatex: "k = \\frac{1}{B} = -\\frac{1}{V_0} \\frac{dV}{dP}",
    condition: "Reciprocal of Bulk Modulus",
    notes: "SI unit Pa⁻¹ = m²/N; Dimensions [M⁻¹ L T²].",
    category: 'Elastic Moduli & Poisson'
  },
  {
    name: 'Modulus of Rigidity (Shear Modulus)',
    formulaLatex: "G = \\eta = \\frac{\\tau}{\\gamma} = \\frac{F / A}{\\Delta x / h}",
    condition: "Shear deformation of solids",
    notes: "G = 0 for ideal liquids and gases at rest.",
    category: 'Elastic Moduli & Poisson'
  },
  {
    name: "Poisson's Ratio",
    formulaLatex: "\\nu = -\\frac{\\Delta d / d_0}{\\Delta L / L_0}",
    condition: "Uniaxial axial elongation of isotropic material",
    notes: "Theoretical bounds: -1 ≤ ν ≤ 0.5; incompressible rubber ν = 0.5.",
    category: 'Elastic Moduli & Poisson'
  },
  {
    name: 'Harmonic Moduli Inter-Relations',
    formulaLatex: "Y = 3B(1 - 2\\nu) = 2G(1 + \\nu), \\quad \\frac{9}{Y} = \\frac{3}{G} + \\frac{1}{B}",
    condition: "Homogeneous isotropic elastic solids",
    notes: "Only 2 of the 4 constants (Y, B, G, ν) are independent.",
    category: 'Elastic Moduli & Poisson'
  },
  {
    name: 'Beam Central Sag Deflection',
    formulaLatex: "\\delta = \\frac{W L^3}{4 Y b d^3}",
    condition: "Rectangular beam on two knife edges with central point load W",
    notes: "Inverse cubic dependence on depth d (δ ∝ 1/d³) justifies I-beam girders.",
    category: 'Engineering Applications'
  },
  {
    name: 'Maximum Mountain Height on a Planet',
    formulaLatex: "h_{\\text{max}} \\approx \\frac{\\sigma_{\\text{yield}}}{\\rho g}",
    condition: "Limit imposed by plastic shear flow of base rock under hydrostatic pressure",
    notes: "Earth h_max ≈ 10 km (Mt. Everest 8.85 km); Mars h_max ≈ 22 km (Olympus Mons).",
    category: 'Engineering Applications'
  }
];
