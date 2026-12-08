/**
 * IISER SmartPrep — Chapter 09 Mechanical Properties of Fluids
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 5 Core Syllabus Modules covering:
 * 1. Pressure (hydrostatic pressure P = P₀ + ρgh, gauge pressure, Pascal's hydraulic press, Archimedes' buoyancy)
 * 2. Streamline flow (streamlines, steady/laminar/turbulent regimes, equation of continuity A₁v₁ = A₂v₂ = Q)
 * 3. Bernoulli's principle (P + ½ρv² + ρgh = const, Venturi meter, Torricelli's efflux v = √(2gh), dynamic lift)
 * 4. Viscosity (Newton's shear law F = ηA dv/dy, Stokes' drag F = 6πηrv, terminal speed v_t ∝ r², Reynolds number)
 * 5. Surface tension (molecular cohesive origin, γ = F/L = ΔU/ΔA, Laplace drop 2γ/r vs bubble 4γ/r, Jurin's capillary rise)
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
  category: 'Fluid Statics & Pressure' | 'Continuity & Bernoulli' | 'Viscosity & Stokes Drag' | 'Surface Tension & Capillarity';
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
    | 'pascal_lift'
    | 'continuity_venturi'
    | 'torricelli_efflux'
    | 'viscous_terminal'
    | 'surface_tension_capillarity'
    | 'interactive_efflux'
    | 'interactive_terminal';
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
  title: 'Fluid Statics, Streamlines & Bernoulli Energy Conservation',
  subtitle: 'From Hydrostatic Pressure Fields to Non-Viscous Dynamics',
  description:
    'Covers hydrostatic pressure P = P₀ + ρgh, Pascal’s hydraulic transmission, streamline kinematics, continuity mass conservation A₁v₁ = A₂v₂, and Bernoulli energy conservation with Venturi and Torricelli applications.',
  accentColor: '#06B6D4',
  pedagogicalRole: 'Foundational Pressure, Kinematics & Energy Balance',
  moduleIds: ['m1', 'm2', 'm3']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Fluid Friction (Viscosity) & Interfacial Mechanics (Surface Tension)',
  subtitle: 'Internal Shear Losses, Terminal Velocities & Capillarity',
  description:
    'Analyzes internal viscous friction F = ηA dv/dy, Stokes drag F = 6πηrv, terminal velocity v_t ∝ r², and interfacial surface tension forces γ = F/L with Laplace bubbles and Jurin’s capillary rise.',
  accentColor: '#10B981',
  pedagogicalRole: 'Dissipative Mechanics & Surface Energy',
  moduleIds: ['m4', 'm5']
};

/* ── 5 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Pressure and Fluid Statics ───────────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Pressure and Fluid Statics — Understanding Forces Inside Fluids',
    shortTitle: 'Pressure',
    conceptCue: 'Scalar pressure P = F/A, depth variation P = P₀ + ρgh, Pascal’s hydraulic multiplication, and Archimedes buoyancy',
    color: 'cyan',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Motion Transition',
      description: 'When pressure gradients exist along an open path, static fluids begin streamline acceleration'
    },
    concepts: [
      {
        id: 'c_hydrostatic_pressure',
        code: 'PR.01',
        title: 'Hydrostatic Pressure & Depth Variation',
        shortCue: 'P = P₀ + ρgh; P_gauge = ρgh',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'In a static fluid of constant density ρ, pressure increases linearly with vertical depth h due to the weight of overlying fluid: P = P₀ + ρgh. Gauge pressure is P_gauge = P - P₀ = ρgh. Pressure is an isotropic scalar acting equally in all directions.',
          formula: 'P = P_0 + \\rho g h, \\quad P_{\\text{gauge}} = \\rho g h',
          formulaLabel: 'Hydrostatic Pressure Depth Formula',
          example:
            'At a depth of 10 m in fresh water (ρ = 1000 kg/m³), gauge pressure is P_gauge = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa ≈ 1 atm, making absolute pressure ~2 atm.',
          examTrap:
            'The Hydrostatic Paradox: Liquid pressure at a given depth depends ONLY on the vertical height h and liquid density ρ, completely independent of the shape, cross-section, or total volume of the container.',
          recallQuestion: 'Why is pressure in a static fluid classified as a scalar rather than a vector?',
          recallAnswer: 'Because at any point inside a static fluid, pressure exerts an identical compressive force equally in all 360° directions perpendicular to any chosen surface.',
          isHighYield: true,
          specialType: 'pascal_lift'
        },
        children: [
          {
            id: 'c_hydrostatic_1',
            name: 'Absolute vs Gauge',
            symbol: 'P_gauge',
            formulaLatex: 'P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}',
            memoryCue: 'Pressure above atmospheric datum'
          }
        ]
      },
      {
        id: 'c_pascals_principle',
        code: 'PR.02',
        title: "Pascal's Principle & Hydraulic Multiplication",
        shortCue: 'P₁ = P₂  ⇒  F₂ / F₁ = A₂ / A₁; W = F₁d₁ = F₂d₂',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Pascal's law states that pressure applied to an enclosed incompressible fluid at rest is transmitted undiminished to every portion of the fluid and to the walls of the container. In a hydraulic lift, F₂ = F₁(A₂/A₁). Work is strictly conserved (F₁d₁ = F₂d₂).",
          formula: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1 \\left( \\frac{A_2}{A_1} \\right), \\quad A_1 d_1 = A_2 d_2',
          formulaLabel: "Pascal's Hydraulic Force Multiplication",
          example:
            'If the large piston has 50 times the area of the small piston (A₂/A₁ = 50), applying a force of 200 N lifts a 10,000 N car.',
          examTrap:
            'Force is multiplied, but MECHANICAL WORK AND ENERGY ARE NOT MULTIPLIED! The large piston moves up by only a tiny distance d₂ = d₁(A₁/A₂).',
          recallQuestion: 'How does Pascal’s law obey conservation of energy in a hydraulic jack?',
          recallAnswer: 'The work input F₁d₁ exactly equals the work output F₂d₂ because the larger piston moves through an inversely smaller distance d₂ = d₁(A₁/A₂).',
          isHighYield: true,
          specialType: 'pascal_lift'
        }
      },
      {
        id: 'c_atmospheric_barometer',
        code: 'PR.03',
        title: 'Atmospheric Pressure & Barometer Measurement',
        shortCue: 'P_atm = ρ_Hg g h = 76 cm Hg ≈ 1.013 × 10⁵ Pa',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Torricelli’s mercury barometer balances atmospheric pressure against a column of mercury with an upper Torricellian vacuum. Standard sea-level pressure is P_atm = 1.013 × 10⁵ Pa = 1 atm = 760 mm Hg = 760 torr.',
          formula: 'P_{\\text{atm}} = \\rho_{\\text{Hg}} g h = (13600 \\text{ kg/m}^3)(9.8 \\text{ m/s}^2)(0.76 \\text{ m}) \\approx 1.013 \\times 10^5 \\text{ Pa}',
          formulaLabel: 'Torricellian Barometric Pressure',
          example:
            'If water were used instead of mercury in a barometer, the required glass column height would be h = 10⁵ / (1000 × 9.8) ≈ 10.3 meters!',
          recallQuestion: 'Why is mercury preferred over water in constructing laboratory barometers?',
          recallAnswer: 'Because mercury’s high density (13.6 g/cm³) keeps the column height manageable (~76 cm instead of ~10.3 m) and it has negligible vapor pressure.',
          isHighYield: false
        }
      },
      {
        id: 'c_archimedes_buoyancy',
        code: 'PR.04',
        title: "Archimedes' Principle & Buoyancy Balance",
        shortCue: 'F_B = ρ_fluid V_sub g; W_app = W(1 - ρ_f / ρ_s)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a body is wholly or partially submerged in a fluid, it experiences an upward buoyant force F_B equal to the weight of fluid displaced by the submerged volume: F_B = ρ_f V_sub g. The apparent weight is W_app = W - F_B = Vρ_s g(1 - ρ_f/ρ_s).',
          formula: 'F_B = \\rho_f V_{\\text{sub}} g, \\quad W_{\\text{apparent}} = W_{\\text{actual}} \\left( 1 - \\frac{\\rho_f}{\\rho_s} \\right)',
          formulaLabel: "Archimedes' Buoyant Force Equation",
          example:
            'An iceberg of density 900 kg/m³ floating in seawater of density 1025 kg/m³ has submerged fraction V_sub / V = 900 / 1025 ≈ 87.8% (only ~12% is visible above water).',
          examTrap:
            'Buoyant force depends on the density of the FLUID (ρ_f), NOT the density of the submerged solid object!',
          recallQuestion: 'What fraction of a floating body of density ρ_s is submerged in a liquid of density ρ_f?',
          recallAnswer: 'V_sub / V_total = ρ_s / ρ_f.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Streamline Flow & Continuity ─────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Streamline Flow — Fluid Motion, Continuity and Flow Regimes',
    shortTitle: 'Streamline Flow',
    conceptCue: 'Streamline geometry, steady vs turbulent flow, mass conservation, and continuity A₁v₁ = A₂v₂ = Q',
    color: 'amber',
    iconName: 'Wind',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Energy Conservation',
      description: 'Speed changes along a streamtube directly produce pressure variations via Bernoulli’s equation'
    },
    concepts: [
      {
        id: 'c_streamline_geometry',
        code: 'SF.01',
        title: 'Streamlines & Steady (Laminar) Flow',
        shortCue: 'Tangent = velocity vector; streamlines never intersect',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'A streamline is an imaginary curve in a flowing fluid such that the tangent at any point gives the direction of fluid velocity at that instant. In steady flow (∂v/∂t = 0), every fluid particle passing through a given point follows the exact same path, so streamlines never intersect.',
          example:
            'Water gently flowing from a smooth tap forms glistening parallel streamlines without mixing or eddy formation.',
          examTrap:
            'Two streamlines can NEVER intersect in steady flow. If they intersected, a fluid particle at the intersection would have two different velocity directions simultaneously, which is physically impossible.',
          recallQuestion: 'Why can two streamlines never cross each other in steady fluid flow?',
          recallAnswer: 'Because if they crossed, a fluid particle at the intersection would have two different instantaneous velocities, violating unicity of steady velocity.',
          isHighYield: true,
          specialType: 'continuity_venturi'
        }
      },
      {
        id: 'c_equation_continuity',
        code: 'SF.02',
        title: 'Equation of Continuity (Mass Conservation)',
        shortCue: 'A₁ v₁ = A₂ v₂ = Q = dV/dt (Constant)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For steady flow of an incompressible fluid, the mass of fluid entering a streamtube per unit time equals the mass exiting: ρ₁A₁v₁ = ρ₂A₂v₂. For constant density ρ, this reduces to A₁v₁ = A₂v₂ = Q (volume discharge rate in m³/s).',
          formula: 'A_1 v_1 = A_2 v_2 = Q = \\frac{dV}{dt} = \\text{Constant}',
          formulaLabel: 'Equation of Continuity (Incompressible)',
          example:
            'Placing your thumb over half the opening of a garden hose halves the area (A₂ = A₁/2), causing the exit speed to double (v₂ = 2v₁).',
          examTrap:
            'Volume flow rate Q = Av is conserved only for INCOMPRESSIBLE fluids (liquids). For high-speed compressible gas flow, mass flow rate ṁ = ρAv is conserved instead.',
          recallQuestion: 'Why does a vertical stream of water falling smoothly from a tap become narrower as it descends?',
          recallAnswer: 'As water accelerates under gravity (v increases), the cross-sectional area A must contract to keep volume flow rate Q = Av constant.',
          isHighYield: true,
          specialType: 'continuity_venturi'
        },
        children: [
          {
            id: 'c_cont_1',
            name: 'Discharge Rate',
            symbol: 'Q',
            formulaLatex: 'Q = A \\cdot v',
            memoryCue: 'SI units m³/s or L/s (1 m³/s = 1000 L/s)'
          }
        ]
      },
      {
        id: 'c_turbulent_regimes',
        code: 'SF.03',
        title: 'Laminar vs Turbulent Flow & Critical Velocity',
        shortCue: 'Laminar: orderly sheets; Turbulent: chaotic eddies, v > v_c',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Laminar flow occurs at low speeds where fluid slides in orderly parallel layers without cross-mixing. When flow speed exceeds critical velocity v_c, inertial forces overpower viscous forces, creating turbulent flow characterized by chaotic swirls, vortices, and rapid kinetic energy dissipation.',
          formula: 'v_c = \\frac{R_e \\eta}{\\rho D}',
          formulaLabel: 'Critical Flow Velocity Formula',
          example:
            'Smoke rising smoothly in a straight laminar column from an incense stick suddenly breaks up into turbulent swirling eddies after rising a few centimeters.',
          recallQuestion: 'What physical transition marks the shift from laminar to turbulent fluid flow?',
          recallAnswer: 'When flow velocity exceeds critical velocity v_c, orderly parallel layers break down into chaotic swirling eddies.',
          isHighYield: false
        }
      },
      {
        id: 'c_reynolds_number',
        code: 'SF.04',
        title: 'Reynolds Number (Re) Criterion',
        shortCue: 'Re = ρ v D / η; Re < 2000 laminar, Re > 3000 turbulent',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The Reynolds number Re is a dimensionless ratio comparing inertial forces to viscous forces in a flowing fluid. In pipe flow: Re < 2000 is steady laminar; 2000 < Re < 3000 is transitional; Re > 3000 is fully turbulent.',
          formula: 'R_e = \\frac{\\text{Inertial Force}}{\\text{Viscous Force}} = \\frac{\\rho v D}{\\eta}',
          formulaLabel: 'Dimensionless Reynolds Number',
          example:
            'Water (ρ = 1000, η = 10⁻³) flowing at 0.1 m/s in a pipe of diameter 1 cm has Re = (1000 × 0.1 × 0.01) / 10⁻³ = 1000 (strictly laminar).',
          examTrap:
            'Reynolds number has NO dimensions ([M⁰ L⁰ T⁰]). It is a pure similarity parameter used in scaling wind tunnels and ship hulls.',
          recallQuestion: 'What does a very low Reynolds number (Re ≪ 1) signify physically?',
          recallAnswer: 'Viscous forces completely dominate over inertial forces (creeping flow regime, such as bacteria swimming or spheres falling in glycerin).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Bernoulli's Principle & Applications ─────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: "Bernoulli's Principle — Pressure, Speed and Energy in Fluid Flow",
    shortTitle: 'Bernoulli',
    conceptCue: 'P + ½ρv² + ρgh = const, Venturi constriction, Torricelli’s efflux v = √(2gh), and dynamic aerodynamic lift',
    color: 'emerald',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Viscous Losses',
      description: 'Bernoulli assumes non-viscous flow; in real fluids, internal friction introduces viscous dissipation'
    },
    concepts: [
      {
        id: 'c_bernoulli_statement',
        code: 'BE.01',
        title: "Bernoulli's Theorem (Work-Energy Balance)",
        shortCue: 'P + ½ρv² + ρgh = Constant along a streamline',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Bernoulli's theorem represents conservation of mechanical energy per unit volume for an ideal fluid (steady, incompressible, non-viscous, irrotational). The sum of static pressure energy P, kinetic energy density ½ρv², and potential energy density ρgh is constant along any streamline.",
          formula: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{Constant}',
          formulaLabel: "Bernoulli's Master Conservation Equation",
          example:
            'In a horizontal pipe (h₁ = h₂), where speed increases (v₂ > v₁), static pressure must decrease (P₂ < P₁).',
          examTrap:
            'Bernoulli’s principle connects points along the SAME STREAMLINE. It is NOT valid across regions of strong turbulence, viscous friction, or rotational vortices.',
          recallQuestion: 'Express Bernoulli’s equation in terms of heads of fluid (dimension of length).',
          recallAnswer: 'P/(ρg) + v²/(2g) + h = Constant (Pressure head + Velocity head + Elevation head).',
          isHighYield: true,
          specialType: 'continuity_venturi'
        },
        children: [
          {
            id: 'c_bern_1',
            name: 'Pressure Head',
            symbol: 'h_p',
            formulaLatex: '\\frac{P}{\\rho g}',
            memoryCue: 'Static pressure expressed as equivalent liquid column height'
          },
          {
            id: 'c_bern_2',
            name: 'Velocity Head',
            symbol: 'h_v',
            formulaLatex: '\\frac{v^2}{2g}',
            memoryCue: 'Kinetic energy expressed as equivalent height'
          }
        ]
      },
      {
        id: 'c_venturi_meter',
        code: 'BE.02',
        title: 'Venturi Meter & Manometer Discharge Rate',
        shortCue: 'P₁ - P₂ = ½ρ(v₂² - v₁²) = ρ_m g h_manometer',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A Venturi meter measures volumetric discharge in a pipe by creating a constriction of area A₂ < A₁. Speed increases at the throat (v₂ > v₁), producing a pressure drop ΔP measured by a U-tube manometer. Total discharge is Q = A₁A₂√[2ΔP / (ρ(A₁² - A₂²))].',
          formula: 'Q = A_1 A_2 \\sqrt{\\frac{2(P_1 - P_2)}{\\rho (A_1^2 - A_2^2)}} = A_1 A_2 \\sqrt{\\frac{2 \\rho_m g h}{\\rho (A_1^2 - A_2^2)}}',
          formulaLabel: 'Venturi Flow Discharge Equation',
          example:
            'In carburetors and paint sprayers, high air speed through a constriction creates a low-pressure zone that draws fuel or paint into the jet stream.',
          examTrap:
            'Do not confuse the density of the flowing fluid (ρ) with the density of the manometer liquid (ρ_m). They appear in distinct locations in the formula.',
          recallQuestion: 'Why does static pressure drop when an ideal fluid accelerates through a pipe constriction?',
          recallAnswer: 'Because kinetic energy density ½ρv² increases, requiring static pressure energy P to decrease to keep total energy constant.',
          isHighYield: true,
          specialType: 'continuity_venturi'
        }
      },
      {
        id: 'c_torricelli_efflux',
        code: 'BE.03',
        title: "Torricelli's Law of Efflux & Drainage Dynamics",
        shortCue: 'v = √(2gh); R = 2√(h(H - h)); R_max = H at h = H/2',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Speed of liquid exiting a small hole at depth h below the open surface of a wide tank is v = √(2gh), identical to free-fall speed from height h. The jet lands at horizontal distance R = 2√[h(H - h)]. Maximum range R_max = H occurs when the orifice is at mid-depth h = H/2.',
          formula: 'v_{\\text{efflux}} = \\sqrt{2gh}, \\quad R = 2\\sqrt{h(H - h)}, \\quad R_{\\text{max}} = H \\text{ (at } h = H/2\\text{)}',
          formulaLabel: "Torricelli's Efflux Velocity & Projectile Range",
          example:
            'In a tank 4 m high filled to brim, an orifice at depth h = 2 m achieves maximum range R = 2√(2 × 2) = 4 meters.',
          examTrap:
            'Torricelli’s formula assumes the tank surface area is MUCH larger than the orifice area (A ≫ a). If not, v = √[2gh / (1 - a²/A²)].',
          recallQuestion: 'At what two orifice depths h₁ and h₂ does an open tank produce the exact same horizontal range R?',
          recallAnswer: 'At complementary depths h₁ and h₂ such that h₁ + h₂ = H (e.g. h = 1 m and h = 3 m in a 4 m tank).',
          isHighYield: true,
          specialType: 'torricelli_efflux'
        }
      },
      {
        id: 'c_dynamic_lift_magnus',
        code: 'BE.04',
        title: 'Dynamic Aerodynamic Lift & The Magnus Effect',
        shortCue: 'Curved aerofoil camber: v_top > v_bottom ⇒ P_bottom > P_top',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Airplane wings (aerofoils) are shaped with upper camber so air streams faster over the top than underneath (v_top > v_bottom). By Bernoulli, pressure on top is lower than underneath (P_top < P_bottom), generating net upward dynamic lift F_L = ½ρA(v_top² - v_bottom²). The Magnus effect explains curved trajectories of spinning cricket/tennis balls.',
          formula: 'F_{\\text{lift}} = \\Delta P \\cdot A = \\frac{1}{2}\\rho A \\left( v_{\\text{top}}^2 - v_{\\text{bottom}}^2 \\right)',
          formulaLabel: 'Aerodynamic Dynamic Lift Equation',
          example:
            'A spinning baseball drags air layers along its rotation direction, speeding up airflow on one side and slowing it on the other, creating a sideways curveball deflection.',
          recallQuestion: 'How does spinning a ball generate a curved trajectory in air (Magnus effect)?',
          recallAnswer: 'Rotation speeds up air on one side (low P) and slows it on the other (high P), producing a net lateral Bernoulli pressure force.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: Viscosity & Viscous Motion ───────────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: 'Viscosity — Internal Friction and Resistance to Fluid Motion',
    shortTitle: 'Viscosity',
    conceptCue: 'Newton’s shear law F = ηA dv/dy, Stokes drag F = 6πηrv, terminal speed v_t ∝ r², and Poiseuille flow',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Surface Effects',
      description: 'While viscosity governs bulk fluid shearing, surface tension governs boundary interface energy'
    },
    concepts: [
      {
        id: 'c_newton_viscosity',
        code: 'VI.01',
        title: "Newton's Law of Viscosity & Coefficient η",
        shortCue: 'F = η A (dv / dy); SI unit Pa·s = 10 poise',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Newton's law of viscosity states that the tangential viscous drag force between adjacent fluid layers is directly proportional to contact area A and velocity gradient dv/dy: F = ηA(dv/dy), where η is dynamic viscosity coefficient. SI unit is Pa·s = N·s/m²; CGS unit is poise (1 Pa·s = 10 poise).",
          formula: 'F = \\eta A \\frac{dv}{dy}, \\quad \\tau = \\frac{F}{A} = \\eta \\frac{dv}{dy}',
          formulaLabel: "Newton's Viscous Shear Law",
          example:
            'A flat plate of area 0.1 m² pulled at 0.5 m/s over an oil film of thickness 1 mm (η = 0.2 Pa·s) requires force F = 0.2 × 0.1 × (0.5 / 0.001) = 10 N.',
          examTrap:
            'Temperature effect is OPPOSITE in liquids vs gases! In liquids, viscosity DECREASES with heating (cohesive bonds weaken). In gases, viscosity INCREASES with heating (molecular collision frequency rises).',
          recallQuestion: 'How does viscosity vary with temperature in liquids versus gases?',
          recallAnswer: 'Liquid viscosity decreases with temperature; gas viscosity increases with temperature (η_gas ∝ √T).',
          isHighYield: true,
          specialType: 'viscous_terminal'
        },
        children: [
          {
            id: 'c_visc_1',
            name: 'Poise Conversion',
            symbol: '1 Pa·s = 10 P',
            formulaLatex: '1 \\text{ Pa}\\cdot\\text{s} = 10 \\text{ poise} = 1000 \\text{ cP}',
            memoryCue: 'Water at 20°C has viscosity ~ 1 centipoise (10⁻³ Pa·s)'
          }
        ]
      },
      {
        id: 'c_stokes_law',
        code: 'VI.02',
        title: "Stokes' Drag Law for a Creeping Sphere",
        shortCue: 'F_drag = 6 π η r v (Valid for Re ≪ 1)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Stokes' law gives the retarding viscous force on a smooth spherical body of radius r moving at speed v through an infinite, stationary, homogeneous viscous medium: F_drag = 6πηrv. Valid strictly for creeping laminar flow (Re ≪ 1).",
          formula: 'F_{\\text{Stokes}} = 6 \\pi \\eta r v',
          formulaLabel: "Stokes' Drag Law Formula",
          example:
            'A raindrop of radius 1 mm falling through air at 2 m/s experiences Stokes drag F = 6π(1.8 × 10⁻⁵)(10⁻³)(2) ≈ 6.8 × 10⁻⁷ N.',
          examTrap:
            'Stokes’ law holds ONLY for smooth spheres in non-turbulent creeping flow without slip at the boundary. It cannot be applied to high-speed projectiles or irregular rough blocks.',
          recallQuestion: 'State the validity conditions of Stokes’ law.',
          recallAnswer: 'Sphere must be rigid, smooth, and small; fluid must be infinite, homogeneous, and at low Reynolds number (creeping laminar flow, Re ≪ 1).',
          isHighYield: true,
          specialType: 'viscous_terminal'
        }
      },
      {
        id: 'c_terminal_velocity',
        code: 'VI.03',
        title: 'Terminal Velocity of a Falling Sphere (v_t ∝ r²)',
        shortCue: 'v_t = 2 r² (ρ_s - ρ_f) g / (9 η)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A falling sphere accelerates until downward weight mg is balanced by the sum of upward buoyancy F_B and upward viscous drag F_d. At this equilibrium, net force is zero and terminal velocity is reached: v_t = 2r²(ρ_s - ρ_f)g / (9η). Notice v_t ∝ r²!',
          formula: 'v_t = \\frac{2}{9} \\frac{r^2 (\\rho_s - \\rho_f) g}{\\eta}',
          formulaLabel: 'Terminal Velocity Formula for a Sphere',
          example:
            'Doubling the radius of a falling raindrop (2r) increases its terminal speed by a factor of 4 (2² = 4).',
          examTrap:
            'If the body is LESS DENSE than the fluid (ρ_s < ρ_f, like an air bubble in water), (ρ_s - ρ_f) is negative, meaning the bubble reaches an UPWARD terminal velocity!',
          recallQuestion: 'If two raindrops of radii r and 2r coalesce in air, what is the ratio of terminal velocity of the combined drop to the smaller drop?',
          recallAnswer: 'Since volume doubles (R = 2^(1/3)r), terminal velocity v_t ∝ R² = (2^(2/3)) ≈ 1.59 times faster.',
          isHighYield: true,
          specialType: 'interactive_terminal'
        }
      },
      {
        id: 'c_poiseuille_flow',
        code: 'VI.04',
        title: "Poiseuille's Law of Pipe Flow (Q ∝ r⁴)",
        shortCue: 'Q = π P r⁴ / (8 η L) (Extreme radius sensitivity)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Poiseuille's law determines the volume discharge rate Q of a viscous liquid flowing laminarly through a horizontal cylindrical capillary tube of radius r and length L under pressure difference P: Q = π P r⁴ / (8ηL). The r⁴ dependence makes flow exceedingly sensitive to tube radius.",
          formula: 'Q = \\frac{\\pi P r^4}{8 \\eta L}',
          formulaLabel: "Poiseuille's Laminar Pipe Discharge Equation",
          example:
            'If human arteries are narrowed by plaque by just 16% (r reduces to 0.84r₀), flow drops by (0.84)⁴ ≈ 50%, requiring the heart to double its pumping pressure!',
          examTrap:
            'Poiseuille’s law applies ONLY to streamline laminar flow. If pressure P is pushed too high, flow becomes turbulent and Q ceases to be proportional to r⁴.',
          recallQuestion: 'If the radius of a capillary tube is halved (r/2) under identical pressure, how does volume flow rate change?',
          recallAnswer: 'It decreases by a factor of 16 (since Q ∝ r⁴, (1/2)⁴ = 1/16).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 05: Surface Tension & Capillarity ────────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Surface Tension — Molecular Forces, Liquid Surfaces and Capillary Action',
    shortTitle: 'Surface Tension',
    conceptCue: 'Molecular cohesive origin, γ = F/L = ΔU/ΔA, Laplace drop 2γ/r vs bubble 4γ/r, and Jurin’s capillary rise',
    color: 'emerald',
    iconName: 'Droplets',
    concepts: [
      {
        id: 'c_surface_tension_definition',
        code: 'ST.01',
        title: 'Surface Tension (γ or S) & Surface Free Energy',
        shortCue: 'γ = F / L (N/m); W = γ ΔA (J/m²); [M T⁻²]',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Molecules in the bulk experience balanced 360° cohesive attractions, whereas surface molecules experience a net inward pull, minimizing surface area. Surface tension is force per unit length γ = F/L (N/m) or work required to increase surface area per unit area W/ΔA (J/m²). Both have dimensions [M T⁻²].',
          formula: '\\gamma = \\frac{F}{L} = \\frac{\\Delta U}{\\Delta A}, \\quad [\\gamma] = [M T^{-2}]',
          formulaLabel: 'Surface Tension & Free Energy Identity',
          example:
            'Pulling a U-shaped wire frame with a sliding wire of length 5 cm in soap solution (2 interfaces) against surface tension γ = 0.03 N/m requires force F = 2γL = 2(0.03)(0.05) = 3 × 10⁻³ N.',
          examTrap:
            'A liquid FILM (like a soap film) has TWO independent free liquid-air surfaces. When calculating work or force, always multiply by 2 (F = 2γL and ΔA_total = 2ΔA). A liquid drop has only ONE surface.',
          recallQuestion: 'Show that the units of surface tension (N/m) are dimensionally equivalent to surface energy density (J/m²).',
          recallAnswer: 'J/m² = (N·m)/m² = N/m = kg/s², dimensions [M T⁻²].',
          isHighYield: true,
          specialType: 'surface_tension_capillarity'
        },
        children: [
          {
            id: 'c_st_1',
            name: 'Double Surface Rule',
            symbol: '2γL',
            formulaLatex: 'F = 2 \\gamma L \\quad (\\text{Soap Film})',
            memoryCue: 'Always multiply by 2 for films with two air interfaces'
          }
        ]
      },
      {
        id: 'c_laplace_excess_pressure',
        code: 'ST.02',
        title: 'Laplace Excess Pressure (Drop vs Soap Bubble)',
        shortCue: 'Drop: ΔP = 2γ/r; Soap Bubble: ΔP = 4γ/r',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Curved liquid interfaces have higher pressure on the concave side than on the convex side. For a spherical liquid droplet in air (1 interface): ΔP = 2γ/r. For a spherical soap bubble in air (2 interfaces): ΔP = 4γ/r. A smaller bubble has higher internal pressure than a larger bubble!',
          formula: '\\Delta P_{\\text{drop}} = \\frac{2\\gamma}{r}, \\quad \\Delta P_{\\text{soap bubble}} = \\frac{4\\gamma}{r}, \\quad \\Delta P_{\\text{air bubble in liquid}} = \\frac{2\\gamma}{r}',
          formulaLabel: 'Laplace Excess Pressure Equations',
          example:
            'When two soap bubbles of radii r₁ = 2 cm and r₂ = 4 cm are connected by a valve, air flows from the smaller bubble into the larger bubble because ΔP₁ = 4γ/2 > ΔP₂ = 4γ/4!',
          examTrap:
            'An air bubble INSIDE a liquid has only ONE liquid-gas interface (its interior is air, exterior is liquid), so ΔP = 2γ/r, NOT 4γ/r!',
          recallQuestion: 'When a small soap bubble and a large soap bubble are connected by a tube, which bubble expands?',
          recallAnswer: 'The large bubble expands while the small bubble shrinks, because the smaller bubble has higher excess pressure (ΔP ∝ 1/r).',
          isHighYield: true,
          specialType: 'surface_tension_capillarity'
        }
      },
      {
        id: 'c_angle_of_contact',
        code: 'ST.03',
        title: 'Angle of Contact (θ) & Meniscus Curvature',
        shortCue: 'θ < 90° wetting (concave); θ > 90° non-wetting (convex)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The angle of contact θ is the angle between the tangent to the liquid surface at the contact point and the solid surface inside the liquid. If adhesive force > cohesive force, θ < 90° (liquid wets glass, concave meniscus, e.g. pure water-glass θ ≈ 0°). If cohesive > adhesive, θ > 90° (liquid does not wet glass, convex meniscus, e.g. mercury-glass θ ≈ 135°).',
          formula: '\\cos\\theta = \\frac{T_{sa} - T_{sl}}{T_{la}}',
          formulaLabel: "Young-Dupré Contact Angle Relation",
          example:
            'Water spreads on clean glass (θ ≈ 0°), but beads up into spherical droplets on wax or Teflon (θ > 100°).',
          examTrap:
            'Contact angle decreases with addition of detergents/surfactants, allowing water to wet and penetrate fabric fibers.',
          recallQuestion: 'What is the shape of the meniscus for a liquid whose contact angle is obtuse (θ > 90°)?',
          recallAnswer: 'Convex meniscus (e.g. mercury in a glass tube), which causes capillary depression.',
          isHighYield: false
        }
      },
      {
        id: 'c_jurins_capillary_rise',
        code: 'ST.04',
        title: "Capillarity & Jurin's Law (h = 2γ cos θ / ρgr)",
        shortCue: 'h = 2γ cos θ / (ρ g r); Insufficient length: R flattens, no overflow',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a narrow capillary tube of radius r is dipped in a liquid of surface tension γ and contact angle θ, the liquid rises to height h = 2γ cos θ / (ρ g r). For water in clean glass (θ ≈ 0°), h = 2γ / (ρ g r). If the tube is cut shorter than h, the liquid reaches the rim and flattens its meniscus without ever overflowing.',
          formula: 'h = \\frac{2\\gamma \\cos\\theta}{\\rho g r} = \\frac{2\\gamma}{\\rho g R}, \\quad h \\cdot r = \\text{Constant}',
          formulaLabel: "Jurin's Capillary Rise Law",
          example:
            'In a glass capillary of diameter 0.2 mm (r = 0.1 mm) dipped in water (γ = 0.073 N/m), rise is h = 2(0.073) / (1000 × 9.8 × 10⁻⁴) ≈ 0.149 m = 14.9 cm.',
          examTrap:
            'If tube length L < h, the liquid DOES NOT OVERFLOW! Instead, the radius of curvature of the meniscus increases from R to R’ such that h’R’ = hR = 2γ/(ρg).',
          recallQuestion: 'What happens to liquid in a capillary tube if the tube is pushed down into the beaker so its top is below height h?',
          recallAnswer: 'Liquid stays at the top edge and its meniscus flattens (curvature radius R increases); it never overflows.',
          isHighYield: true,
          specialType: 'surface_tension_capillarity'
        }
      }
    ]
  }
];

/* ── Cross-Concept Physical Bridges ───────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'xl1',
    sourceId: 'c_hydrostatic_pressure',
    targetId: 'c_venturi_meter',
    sourceModuleId: 'm1',
    targetModuleId: 'm3',
    label: 'Hydrostatic Manometer in Venturi',
    relationship: 'Hydrostatic pressure difference ΔP = ρ_m g h in manometer tubes directly quantifies the dynamic kinetic acceleration ½ρ(v₂² - v₁²).',
    significance: 'Connects fluid statics depth equation to flowing fluid energy conservation.'
  },
  {
    id: 'xl2',
    sourceId: 'c_equation_continuity',
    targetId: 'c_bernoulli_statement',
    sourceModuleId: 'm2',
    targetModuleId: 'm3',
    label: 'Continuity to Pressure Drop',
    relationship: 'Area constriction forces velocity surge A₁v₁ = A₂v₂, which via Bernoulli forces static pressure drop P₁ - P₂ = ½ρ(v₂² - v₁²).',
    significance: 'The core operational mechanism of carburetors, aspirators, atomizers, and chimney drafts.'
  },
  {
    id: 'xl3',
    sourceId: 'c_bernoulli_statement',
    targetId: 'c_torricelli_efflux',
    sourceModuleId: 'm3',
    targetModuleId: 'm3',
    label: 'Bernoulli Derivation of Efflux',
    relationship: 'Applying Bernoulli between open tank surface and orifice yields v = √(2gh), proving gravitational potential converts to kinetic jet stream.',
    significance: 'Establishes complete identity between projectile kinematics and fluid efflux.'
  },
  {
    id: 'xl4',
    sourceId: 'c_newton_viscosity',
    targetId: 'c_stokes_law',
    sourceModuleId: 'm4',
    targetModuleId: 'm4',
    label: 'Microscopic Shear to Sphere Drag',
    relationship: 'Integrating Newton’s viscous shear stress τ = η(dv/dy) and pressure perturbation over a sphere’s boundary yields Stokes drag F = 6πηrv.',
    significance: 'Fundamental derivation underpinning Millikan oil drop charge quantization.'
  },
  {
    id: 'xl5',
    sourceId: 'c_terminal_velocity',
    targetId: 'c_archimedes_buoyancy',
    sourceModuleId: 'm4',
    targetModuleId: 'm1',
    label: 'Buoyancy in Terminal Equilibrium',
    relationship: 'Terminal velocity represents exact 3-force balance: downward weight mg = upward Archimedes buoyancy ρ_f V g + upward Stokes drag 6πηrv.',
    significance: 'Explains why air bubbles rise with upward terminal speed in viscous liquids.'
  },
  {
    id: 'xl6',
    sourceId: 'c_surface_tension_definition',
    targetId: 'c_jurins_capillary_rise',
    sourceModuleId: 'm5',
    targetModuleId: 'm5',
    label: 'Surface Force to Liquid Column Weight',
    relationship: 'Upward surface tension force around the tube perimeter (2πr γ cos θ) supports the downward weight of the elevated liquid column (πr² h ρ g).',
    significance: 'Provides the fundamental force balance proof for Jurin’s capillary rise law.'
  }
];

/* ── 5 Micro-Recall Challenges ────────────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'The Connected Soap Bubbles Paradox',
    topic: 'Laplace Excess Pressure',
    prompt:
      'Two soap bubbles of unequal radii (r₁ = 2 cm and r₂ = 4 cm) are blown at the two opposite ends of a closed connecting tube. When the valve between them is opened, what happens to the bubbles? Does air flow from the big bubble to the small bubble, or vice versa?',
    hint: 'Calculate the excess pressure inside each soap bubble using Laplace’s formula ΔP = 4γ/r.',
    solution:
      'By Laplace’s law, excess pressure inside a spherical soap bubble in air (having 2 surfaces) is ΔP = 4γ/r. Because excess pressure is inversely proportional to radius (ΔP ∝ 1/r), the smaller bubble has HIGHER internal pressure than the larger bubble: ΔP₁ = 4γ/2 > ΔP₂ = 4γ/4. When the valve is opened, air flows from the higher-pressure region to the lower-pressure region—meaning air rushes from the smaller bubble into the larger bubble! The small bubble shrinks and collapses, while the large bubble grows even larger.',
    conceptRef: 'Module 05: Surface Tension & Capillarity'
  },
  {
    id: 2,
    title: 'The Insufficient Capillary Tube Trap',
    topic: "Jurin's Capillary Rise Law",
    prompt:
      'Water rises to a height h = 10 cm in a vertical capillary tube dipped in a beaker. If the capillary tube is now broken or pushed downward so that only 5 cm of the tube projects above the water surface, will water fountain out of the top, or what will happen?',
    hint: 'Consider what balances the hydrostatic pressure at the top of the tube: can the meniscus adjust its curvature?',
    solution:
      'Water will NOT fountain or overflow from the top of the tube! If water were to overflow continuously, it would constitute a perpetual motion machine generating free gravitational potential energy from nothing. When the tube length L (5 cm) is less than the theoretical rise height h (10 cm), water rises exactly to the upper rim and stops. The meniscus then flattens, increasing its radius of curvature from R to a new value R’ such that h’ R’ = h R = 2γ/(ρg). Since h’ is halved to 5 cm, R’ doubles (meniscus becomes flatter), perfectly balancing the reduced column weight without overflowing.',
    conceptRef: 'Module 05: Capillarity'
  },
  {
    id: 3,
    title: 'Complementary Orifice Depths in Tank Efflux',
    topic: "Torricelli's Law & Projectile Range",
    prompt:
      'A tall cylindrical tank of height H is filled with water. Prove that two small orifices drilled at depths h₁ and h₂ will produce the exact same horizontal landing range on the ground if and only if h₁ + h₂ = H.',
    hint: 'Combine efflux velocity v = √(2gh) with projectile fall time t = √[2(H - h)/g] to find range R.',
    solution:
      'For a hole at depth h, efflux speed is v = √(2gh). The vertical distance from the hole to the ground is y = H - h, so time of flight to hit the ground is t = √(2(H - h)/g). The horizontal range is R = v · t = √(2gh) · √(2(H - h)/g) = 2√[h(H - h)]. Notice that the product h(H - h) is completely symmetric under the substitution h ↔ (H - h). Therefore, if h₂ = H - h₁, we get h₁(H - h₁) = (H - h₂)h₂. Hence, any two holes drilled at complementary depths satisfying h₁ + h₂ = H will throw jets that land at the exact same spot on the ground.',
    conceptRef: 'Module 03: Bernoulli\'s Principle'
  },
  {
    id: 4,
    title: 'Coalescing Raindrops and Terminal Speed Surge',
    topic: 'Stokes Drag & Terminal Velocity',
    prompt:
      'Eight identical spherical raindrops of radius r, each falling through air with terminal speed v₀ = 5 cm/s, coalesce into a single large spherical drop. Assuming viscous air drag obeys Stokes’ law, what is the terminal speed of the newly formed single drop?',
    hint: 'Use mass conservation to find the new radius R in terms of r, then use the terminal velocity scaling law v_t ∝ r².',
    solution:
      'When 8 identical drops of radius r coalesce into a single drop of radius R, total volume is conserved: (4/3)π R³ = 8 × (4/3)π r³  ⇒  R³ = 8r³  ⇒  R = 2r. The new drop has exactly double the radius of the original drops. By Stokes’ law, terminal velocity is given by v_t = 2r²(ρ_s - ρ_f)g / (9η), which scales strictly with the square of the radius: v_t ∝ r². Therefore: v_new / v₀ = (R / r)² = (2)² = 4. The terminal speed of the coalesced drop is v_new = 4 × 5 cm/s = 20 cm/s.',
    conceptRef: 'Module 04: Viscosity'
  },
  {
    id: 5,
    title: 'The Tapering Tap Water Stream',
    topic: 'Equation of Continuity',
    prompt:
      'Water emerges smoothly from a circular tap of diameter d₀ = 1.0 cm with initial speed v₀ = 1.0 m/s. At a distance h = 15 cm below the tap, what is the new diameter d of the falling water stream? (Take g = 10 m/s²)',
    hint: 'Use kinematics to find velocity v at depth h, then apply the continuity equation A₀v₀ = Av.',
    solution:
      'Under free fall with acceleration g = 10 m/s², the speed of the water stream after falling distance h = 0.15 m is given by: v² = v₀² + 2gh = (1.0)² + 2(10)(0.15) = 1.0 + 3.0 = 4.0 m²/s²  ⇒  v = 2.0 m/s. The speed of the water has doubled from 1.0 m/s to 2.0 m/s. By the Equation of Continuity for incompressible water: A₀ v₀ = A v  ⇒  (π d₀² / 4) v₀ = (π d² / 4) v  ⇒  d² = d₀² (v₀ / v) = (1.0 cm)² × (1.0 / 2.0) = 0.5 cm²  ⇒  d = √(0.5) cm ≈ 0.707 cm ≈ 7.1 mm. The water stream narrows from 10 mm to ~7.1 mm.',
    conceptRef: 'Module 02: Streamline Flow'
  }
];

/* ── 16 Master Formulas Snapshot ──────────────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Hydrostatic Pressure Depth Equation',
    formulaLatex: "P = P_0 + \\rho g h",
    condition: "Static, incompressible fluid of uniform density ρ",
    notes: "Gauge pressure P_gauge = ρgh; independent of vessel geometry (Hydrostatic Paradox).",
    category: 'Fluid Statics & Pressure'
  },
  {
    name: "Pascal's Hydraulic Transmission",
    formulaLatex: "\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1 \\left( \\frac{A_2}{A_1} \\right)",
    condition: "Enclosed, incompressible static fluid",
    notes: "Work input equals work output (F₁d₁ = F₂d₂); mechanical force multiplier.",
    category: 'Fluid Statics & Pressure'
  },
  {
    name: "Archimedes' Buoyant Force",
    formulaLatex: "F_B = \\rho_f V_{\\text{sub}} g",
    condition: "Body wholly or partially immersed in fluid of density ρ_f",
    notes: "Depends on fluid density ρ_f, NOT on solid object density ρ_s.",
    category: 'Fluid Statics & Pressure'
  },
  {
    name: 'Apparent Weight of Immersed Body',
    formulaLatex: "W_{\\text{apparent}} = W \\left( 1 - \\frac{\\rho_f}{\\rho_s} \\right)",
    condition: "Completely submerged solid of density ρ_s in liquid ρ_f",
    notes: "If ρ_s < ρ_f, apparent weight is negative and body floats.",
    category: 'Fluid Statics & Pressure'
  },
  {
    name: 'Equation of Continuity',
    formulaLatex: "A_1 v_1 = A_2 v_2 = Q = \\frac{dV}{dt}",
    condition: "Steady, incompressible fluid flow through streamtube",
    notes: "Mass conservation; speed is inversely proportional to cross-sectional area (v ∝ 1/A).",
    category: 'Continuity & Bernoulli'
  },
  {
    name: "Bernoulli's Energy Conservation Law",
    formulaLatex: "P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{Constant}",
    condition: "Steady, incompressible, non-viscous, irrotational flow",
    notes: "Sum of static pressure, kinetic energy density, and potential energy density is invariant.",
    category: 'Continuity & Bernoulli'
  },
  {
    name: 'Venturi Meter Pressure Drop',
    formulaLatex: "P_1 - P_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2) = \\rho_m g h",
    condition: "Horizontal flow through pipe constriction A₂ < A₁",
    notes: "Used to determine pipeline discharge Q from manometer height difference h.",
    category: 'Continuity & Bernoulli'
  },
  {
    name: "Torricelli's Efflux Velocity",
    formulaLatex: "v = \\sqrt{2gh}",
    condition: "Small orifice at depth h below open free surface of wide tank (A ≫ a)",
    notes: "Identical to free-fall speed from height h; ignores viscous losses.",
    category: 'Continuity & Bernoulli'
  },
  {
    name: 'Horizontal Efflux Jet Range',
    formulaLatex: "R = 2\\sqrt{h(H - h)}",
    condition: "Tank of height H on horizontal ground with hole at depth h",
    notes: "Maximum range R_max = H achieved when hole is drilled at mid-depth h = H/2.",
    category: 'Continuity & Bernoulli'
  },
  {
    name: "Newton's Viscous Shear Law",
    formulaLatex: "F = \\eta A \\frac{dv}{dy}",
    condition: "Laminar shear flow between parallel fluid layers",
    notes: "SI unit Pa·s = N·s/m²; CGS unit poise (1 Pa·s = 10 poise).",
    category: 'Viscosity & Stokes Drag'
  },
  {
    name: "Stokes' Drag Law",
    formulaLatex: "F_{\\text{Stokes}} = 6 \\pi \\eta r v",
    condition: "Smooth sphere of radius r moving slowly in infinite viscous fluid (Re ≪ 1)",
    notes: "Valid strictly for creeping laminar flow; ignores boundary slip.",
    category: 'Viscosity & Stokes Drag'
  },
  {
    name: 'Terminal Velocity of a Sphere',
    formulaLatex: "v_t = \\frac{2}{9}\\frac{r^2 (\\rho_s - \\rho_f) g}{\\eta}",
    condition: "Equilibrium between gravity, buoyancy, and Stokes drag",
    notes: "Crucial scaling law: v_t ∝ r²; if ρ_s < ρ_f, sphere ascends with upward terminal speed.",
    category: 'Viscosity & Stokes Drag'
  },
  {
    name: 'Dimensionless Reynolds Number',
    formulaLatex: "R_e = \\frac{\\rho v D}{\\eta}",
    condition: "Pipe or channel flow of characteristic dimension D",
    notes: "Re < 2000 laminar; Re > 3000 turbulent; ratio of inertial force to viscous force.",
    category: 'Viscosity & Stokes Drag'
  },
  {
    name: 'Surface Tension & Free Energy',
    formulaLatex: "\\gamma = \\frac{F}{L} = \\frac{\\Delta U}{\\Delta A}",
    condition: "Liquid-gas boundary interface",
    notes: "SI unit N/m = J/m²; Dimensions [M T⁻²]; soap films have TWO surfaces (ΔA_total = 2ΔA).",
    category: 'Surface Tension & Capillarity'
  },
  {
    name: 'Laplace Excess Pressure',
    formulaLatex: "\\Delta P_{\\text{drop}} = \\frac{2\\gamma}{r}, \\quad \\Delta P_{\\text{bubble}} = \\frac{4\\gamma}{r}",
    condition: "Spherical interfaces: drop (1 surface) vs soap bubble in air (2 surfaces)",
    notes: "Pressure is always greater on concave side; smaller bubble has higher pressure.",
    category: 'Surface Tension & Capillarity'
  },
  {
    name: "Jurin's Capillary Rise Law",
    formulaLatex: "h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}",
    condition: "Narrow circular tube of radius r dipped in wetting liquid (θ < 90°)",
    notes: "If tube length L < h, liquid reaches rim and meniscus flattens without overflowing.",
    category: 'Surface Tension & Capillarity'
  }
];
