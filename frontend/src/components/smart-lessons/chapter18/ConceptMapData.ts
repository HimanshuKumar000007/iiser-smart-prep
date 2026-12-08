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
      | 'charged_particle_motion'
      | 'biot_savart_loop'
      | 'parallel_currents_force'
      | 'moving_coil_galvanometer';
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
  title: 'Stream A: Lorentz Dynamics, Force Laws & Field Integrations (M1 - M6)',
  description:
    'Lorentz force vector mechanics, zero work theorem, cyclotron orbits, Biot–Savart differential integration, Ampere’s circuital law, and solenoid fields.',
  color: 'cyan',
  accentHex: '#06B6D4'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Current Interactions, Dipole Torques & Galvanometers (M7 - M10)',
  description:
    'Parallel current forces, Ampere definition, loop torque τ = m x B, Bohr magneton gyromagnetic ratio, and moving coil galvanometer meter conversions.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 10 Core Modules ──────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Magnetic Force and the Lorentz Force ─────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Magnetic Force and the Lorentz Force',
    shortTitle: 'Lorentz Force',
    conceptCue: 'F = q(E + v x B), zero-work theorem (F_B ⊥ v), right-hand rule, and force on current-carrying conductors F = I(L x B).',
    color: 'cyan',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Trajectory Dynamics',
      description: 'The perpendicular magnetic force acts as a centripetal force causing circular or helical motion.'
    },
    concepts: [
      {
        id: 'c1-1',
        code: '18.1.1',
        title: 'Lorentz Force & The Zero-Work Theorem',
        shortCue: 'F_B = q(v x B); power P = F_B · v = 0, so kinetic energy is strictly conserved.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c1-1-a',
            name: 'Lorentz Force Equation',
            formulaLatex: '\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})',
            memoryCue: 'Superposition of electrostatic force and magnetic velocity cross-product.'
          },
          {
            id: 'c1-1-b',
            name: 'Zero-Work Theorem',
            formulaLatex: 'P = \\vec{F}_B \\cdot \\vec{v} = q(\\vec{v} \\times \\vec{B}) \\cdot \\vec{v} = 0',
            memoryCue: 'Magnetic force alters velocity direction only, never kinetic energy or speed.'
          }
        ],
        detail: {
          keyIdea:
            'A static magnetic field exerts a force perpendicular to both particle velocity and the magnetic field. Because F_B is perpendicular to displacement (F_B ⊥ v), magnetic forces do zero mechanical work on free charges (W = ∫ F_B · dr = 0), keeping speed and kinetic energy strictly constant.',
          formula: '\\vec{F}_B = q(\\vec{v} \\times \\vec{B}) = q v B \\sin\\theta \\,\\hat{n}, \\quad \\Delta K = W_{\\text{mag}} = 0',
          formulaLabel: 'Magnetic Force on a Moving Charge',
          example:
            'A proton moving with speed 3 × 10⁶ m/s enters a 0.5 T field at 30°: F_B = 1.6×10⁻¹⁹ × 3×10⁶ × 0.5 × sin 30° = 1.2 × 10⁻¹³ N.',
          examTrap:
            'A magnetic field can CAN ACCELERATE a charge (since velocity direction changes, a = F_B/m ≠ 0), but it NEVER changes the particle’s speed or kinetic energy! Do not confuse acceleration with change in speed.',
          recallQuestion: 'Can a pure magnetic field change the kinetic energy of an isolated electron?',
          recallAnswer:
            'No. Because F_B is perpendicular to velocity at all instants, instantaneous power P = F_B · v = 0 and work W = 0, so kinetic energy is invariant.',
          isHighYield: true
        }
      },
      {
        id: 'c1-2',
        code: '18.1.2',
        title: 'Magnetic Force on a Current-Carrying Conductor',
        shortCue: 'F = I(L x B); integration for curved wires in uniform field depends only on endpoint vector.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c1-2-a',
            name: 'Straight Wire Force',
            formulaLatex: '\\vec{F} = I(\\vec{L} \\times \\vec{B}) = I L B \\sin\\theta \\,\\hat{n}',
            memoryCue: 'Macroscopic sum of individual electron Lorentz forces: F = N q (v_d x B).'
          },
          {
            id: 'c1-2-b',
            name: 'Arbitrary Curved Conductor',
            formulaLatex: '\\vec{F} = I \\left(\\int d\\vec{l}\\right) \\times \\vec{B} = I(\\vec{L}_{\\text{net}} \\times \\vec{B})',
            memoryCue: 'In a uniform field B, force on any curved wire equals force on straight vector connecting endpoints.'
          }
        ],
        detail: {
          keyIdea:
            'In a current-carrying wire of length L and cross-section A, drifting electrons experience microscopic magnetic forces that transfer to the lattice ions. For a closed current loop in a uniform magnetic field, ∮ dl = 0, so the net magnetic force is always ZERO.',
          formula: '\\vec{F} = I(\\vec{L} \\times \\vec{B}), \\quad \\oint_{\\text{closed}} d\\vec{l} = 0 \\implies \\vec{F}_{\\text{net, loop}} = 0',
          formulaLabel: 'Current-Carrying Conductor Force',
          example:
            'A semicircular wire of radius R carrying current I in a uniform field B perpendicular to its plane experiences net force F = I (2R) B.',
          examTrap:
            'Net force on any closed current loop in a UNIFORM field is zero, but net force in a NON-UNIFORM magnetic field is generally non-zero! Also, net torque in a uniform field can be non-zero.',
          recallQuestion: 'What is the net magnetic force on an arbitrarily shaped closed current loop in a uniform magnetic field?',
          recallAnswer: 'Zero, because ∮ dl = 0 in a uniform field B.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Motion of Charged Particles in a Magnetic Field ──────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Motion of Charged Particles in a Magnetic Field',
    shortTitle: 'Charged Particle Motion',
    conceptCue: 'Dynamics of circular orbits r = mv/qB, cyclotron frequency invariance f_c = qB/2πm, and 3D helical trajectories with pitch p = v_parallel T.',
    color: 'cyan',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Sources of Field',
      description: 'Moving charges not only experience magnetic forces, but also generate magnetic fields described by Biot–Savart.'
    },
    concepts: [
      {
        id: 'c2-1',
        code: '18.2.1',
        title: 'Circular & Helical Trajectories',
        shortCue: 'r = mv_perp / (qB); period T and frequency f_c are independent of speed and radius.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c2-1-a',
            name: 'Orbital Radius & Momentum',
            formulaLatex: 'r = \\frac{m v_\\perp}{q B} = \\frac{p_\\perp}{q B} = \\frac{\\sqrt{2mK}}{q B}',
            memoryCue: 'Centripetal force m v_perp² / r provided entirely by Lorentz force q v_perp B.'
          },
          {
            id: 'c2-1-b',
            name: 'Cyclotron Frequency Invariance',
            formulaLatex: 'T = \\frac{2\\pi m}{q B}, \\quad f_c = \\frac{q B}{2\\pi m}, \\quad \\omega_c = \\frac{q B}{m}',
            memoryCue: 'Independent of particle speed v and radius r!'
          },
          {
            id: 'c2-1-c',
            name: 'Helical Pitch',
            formulaLatex: 'p = v_\\parallel T = (v\\cos\\theta)\\left(\\frac{2\\pi m}{q B}\\right)',
            memoryCue: 'Linear displacement along field lines per orbital revolution.'
          }
        ],
        detail: {
          keyIdea:
            'When a charged particle enters a uniform magnetic field at angle θ to B, the perpendicular velocity component v_perp = v sin θ causes uniform circular motion, while the parallel component v_parallel = v cos θ remains unaltered (since F_parallel = 0), producing a regular helix along B.',
          formula: 'r = \\frac{m v\\sin\\theta}{q B}, \\quad T = \\frac{2\\pi m}{q B}, \\quad p = v_\\parallel T = \\frac{2\\pi m v\\cos\\theta}{q B}',
          formulaLabel: 'Helical Motion & Cyclotron Period Equations',
          example:
            'An electron (m = 9.1×10⁻³¹ kg, q = 1.6×10⁻¹⁹ C) in a 0.01 T field has cyclotron frequency f_c = (1.6×10⁻¹⁹ × 0.01)/(2π × 9.1×10⁻³¹) ≈ 2.8 × 10⁸ Hz (280 MHz).',
          examTrap:
            'Cyclotron frequency f_c is strictly independent of speed ONLY in the non-relativistic regime (v ≪ c). At relativistic speeds, mass increases (m = γ m₀), causing resonance failure in classical cyclotrons!',
          recallQuestion: 'Two particles of masses m and 2m with identical charge q enter a magnetic field with the same kinetic energy. What is the ratio of their orbital radii r₁/r₂?',
          recallAnswer:
            'Since r = √(2mK) / (qB), r ∝ √m for equal K. Therefore, r₁/r₂ = √(m / 2m) = 1/√2.',
          isHighYield: true,
          specialType: 'charged_particle_motion'
        }
      }
    ]
  },

  /* ── Module 03: Magnetic Field Due to a Current Element: Biot–Savart Law ─── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Magnetic Field Due to a Current Element: Biot–Savart Law',
    shortTitle: 'Biot–Savart Law',
    conceptCue: 'dB = (μ₀/4π) [I(dl x r) / r³], inverse-square law, right-hand grip rule, and finite/infinite straight wire integrations.',
    color: 'cyan',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Circular Loop Geometry',
      description: 'Integrating Biot–Savart over a circular loop yields the fundamental axial field formula.'
    },
    concepts: [
      {
        id: 'c3-1',
        code: '18.3.1',
        title: 'Biot–Savart Differential Formulation & Straight Wire',
        shortCue: 'dB = (μ₀/4π) I dl sinθ / r²; infinite wire B = μ₀I / (2πd).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c3-1-a',
            name: 'Differential Vector Law',
            formulaLatex: 'd\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I(d\\vec{l} \\times \\hat{r})}{r^2} = \\frac{\\mu_0}{4\\pi} \\frac{I(d\\vec{l} \\times \\vec{r})}{r^3}',
            memoryCue: 'μ₀/4π = 10⁻⁷ T·m/A; field direction given by right-hand palm/curl rule.'
          },
          {
            id: 'c3-1-b',
            name: 'Finite Straight Conductor',
            formulaLatex: 'B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)',
            memoryCue: 'θ₁ and θ₂ are angles subtended by wire ends to perpendicular distance d.'
          },
          {
            id: 'c3-1-c',
            name: 'Infinitely Long Straight Wire',
            formulaLatex: 'B = \\frac{\\mu_0 I}{2\\pi d}',
            memoryCue: 'θ₁ = θ₂ = 90°, so sin 90° + sin 90° = 2.'
          }
        ],
        detail: {
          keyIdea:
            'The Biot–Savart law is the magnetic analog of Coulomb’s law. An infinitesimal current element I dl creates a magnetic field proportional to current and element length, inversely proportional to the square of distance, directed perpendicular to the plane containing dl and r.',
          formula: 'd\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}, \\quad B_{\\text{infinite}} = \\frac{\\mu_0 I}{2\\pi d}',
          formulaLabel: 'Biot–Savart Differential Law & Straight Conductor',
          example:
            'A long straight wire carries 10 A. At distance d = 5 cm (0.05 m), B = (4π×10⁻⁷ × 10) / (2π × 0.05) = 4 × 10⁻⁵ T (40 μT).',
          examTrap:
            'The magnetic field on the AXIS of a straight current element is ZERO because dl × r = 0 (since angle θ = 0° or 180°)!',
          recallQuestion: 'What is the magnetic field created by a straight current element at any point along its line of extension?',
          recallAnswer: 'Zero, because the angle between dl and r is 0° or 180°, making dl × r = 0.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: Magnetic Field on the Axis of a Circular Current Loop ────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Magnetic Field on the Axis of a Circular Current Loop',
    shortTitle: 'Circular Loop Axial Field',
    conceptCue: 'Exact Biot–Savart axial integration B = μ₀IR² / [2(x²+R²)^(3/2)], center field B_0 = μ₀I/2R, and dipole limit.',
    color: 'cyan',
    iconName: 'Radio',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Circuital Simplification',
      description: 'Ampere’s circuital law bypasses complex integration for highly symmetric geometries.'
    },
    concepts: [
      {
        id: 'c4-1',
        code: '18.4.1',
        title: 'Axial Field & Helmholtz Inflection Points',
        shortCue: 'B(x) = μ₀IR² / [2(x²+R²)^(3/2)]; dipole limit B = μ₀m / (2πx³); uniform Helmholtz at x = R/2.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c4-1-a',
            name: 'Exact Axial Formula',
            formulaLatex: 'B(x) = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}',
            memoryCue: 'Transverse dB_perp cancels diametrically; axial dB_parallel integrates around loop.'
          },
          {
            id: 'c4-1-b',
            name: 'Center of Circular Coil (x = 0)',
            formulaLatex: 'B(0) = \\frac{\\mu_0 I}{2R} = \\frac{\\mu_0 N I}{2R}',
            memoryCue: 'Maximum field value along the coil axis.'
          },
          {
            id: 'c4-1-c',
            name: 'Far Axial Dipole Limit (x ≫ R)',
            formulaLatex: 'B(x) \\approx \\frac{\\mu_0 I R^2}{2x^3} = \\frac{\\mu_0 (I \\pi R^2)}{2\\pi x^3} = \\frac{\\mu_0 m}{2\\pi x^3}',
            memoryCue: 'Inverse-cube magnetic dipole drop-off.'
          }
        ],
        detail: {
          keyIdea:
            'Due to circular symmetry, perpendicular components of field from opposite current elements cancel, leaving only axial components pointing along the axis according to the right-hand curl rule. At large distances (x ≫ R), the circular loop behaves identically to a magnetic dipole of moment m = I A = I(π R²).',
          formula: 'B(x) = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}, \\quad B(0) = \\frac{\\mu_0 I}{2R}, \\quad B_{\\text{dipole}} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{x^3}',
          formulaLabel: 'Circular Loop Axial Magnetic Field',
          example:
            'At x = R, B(R) = B(0) / (1 + 1)^(3/2) = B(0) / 2^(3/2) ≈ 0.354 B(0).',
          examTrap:
            'Do NOT confuse circular coil center field B = μ₀I/(2R) with long wire field B = μ₀I/(2πR)! Notice the missing π in the denominator of the circular coil center formula.',
          recallQuestion: 'At what axial distance x from the center of a circular loop of radius R does the magnetic field drop to 1/8 of its center value?',
          recallAnswer:
            'B(x)/B(0) = [1 + (x/R)²]^(-3/2) = 1/8. Taking the (-2/3) power: 1 + (x/R)² = 4 ⟹ (x/R)² = 3 ⟹ x = √3 R.',
          isHighYield: true,
          specialType: 'biot_savart_loop'
        }
      }
    ]
  },

  /* ── Module 05: Ampere’s Circuital Law ───────────────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Ampere’s Circuital Law',
    shortTitle: 'Ampere’s Law',
    conceptCue: '∮ B · dl = μ₀ I_enclosed, Amperian loop symmetry, interior vs exterior thick wire field distributions.',
    color: 'cyan',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Solenoid Application',
      description: 'Using Ampere’s law with a rectangular loop derives the uniform interior solenoid field.'
    },
    concepts: [
      {
        id: 'c5-1',
        code: '18.5.1',
        title: 'Circuital Circulation & Cylindrical Wire Distributions',
        shortCue: '∮ B · dl = μ₀ I_enc; inside solid wire B ∝ r; outside B ∝ 1/r.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c5-1-a',
            name: 'Ampere’s Circuital Statement',
            formulaLatex: '\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}',
            memoryCue: 'Line integral of magnetic field around any closed loop equals μ₀ times enclosed current.'
          },
          {
            id: 'c5-1-b',
            name: 'Thick Wire: Interior (r ≤ R)',
            formulaLatex: 'B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r',
            memoryCue: 'Current enclosed scales with area fraction: I_enc = I(r²/R²).'
          },
          {
            id: 'c5-1-c',
            name: 'Thick Wire: Exterior (r ≥ R)',
            formulaLatex: 'B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}',
            memoryCue: 'Behaves as if all current were concentrated along central axis.'
          }
        ],
        detail: {
          keyIdea:
            'Ampere’s circuital law states that the closed line integral of B along any closed path equals μ₀ times the algebraic sum of currents penetrating the area bounded by the loop. For a uniform solid wire of radius R, field increases linearly from zero at the center (r = 0) to maximum at surface (r = R), then falls off as 1/r outside.',
          formula: '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}, \\quad B(r) = \\begin{cases} \\frac{\\mu_0 I r}{2\\pi R^2} & r \\le R \\\\ \\frac{\\mu_0 I}{2\\pi r} & r \\ge R \\end{cases}',
          formulaLabel: 'Ampere’s Law & Thick Wire Field Equations',
          example:
            'At r = R/2 inside a wire of radius R carrying current I, B = (1/2) B_surface. At r = 2R outside, B = (1/2) B_surface.',
          examTrap:
            'Ampere’s law is always true for steady currents, but it is USEFUL for calculating B only when the field configuration has high symmetry (cylindrical, planar, or helical) so B is tangential and constant along the Amperian loop!',
          recallQuestion: 'Where does the magnetic field of a long solid cylindrical wire carrying uniform steady current reach its maximum value?',
          recallAnswer: 'At the surface of the wire (r = R), where B_max = μ₀I / (2πR).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: The Solenoid and Its Magnetic Field ──────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_a',
    title: 'The Solenoid and Its Magnetic Field',
    shortTitle: 'The Solenoid',
    conceptCue: 'Long solenoid B = μ₀ n I, turn density n = N/L, finite end fields B_end = (1/2)μ₀ n I, and toroid B = μ₀ N I / (2π r).',
    color: 'cyan',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Mutual Interactions',
      description: 'Current-carrying elements produce fields that exert mutual forces on neighboring currents.'
    },
    concepts: [
      {
        id: 'c6-1',
        code: '18.6.1',
        title: 'Solenoid Uniform Field & End Half-Field',
        shortCue: 'B = μ₀ n I inside ideal solenoid; B_end = (1/2)μ₀ n I at extremities; zero exterior field.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c6-1-a',
            name: 'Ideal Infinite Solenoid',
            formulaLatex: 'B = \\mu_0 n I = \\mu_0 \\left(\\frac{N}{L}\\right) I',
            memoryCue: 'Uniform and purely axial everywhere inside; n is number of turns per unit length.'
          },
          {
            id: 'c6-1-b',
            name: 'Finite Solenoid Ends',
            formulaLatex: 'B_{\\text{end}} = \\frac{1}{2} \\mu_0 n I',
            memoryCue: 'Solid angle at end subtends 2π instead of 4π, halving the field.'
          },
          {
            id: 'c6-1-c',
            name: 'Toroid (Endless Solenoid)',
            formulaLatex: 'B = \\frac{\\mu_0 N I}{2\\pi r} = \\mu_0 n I',
            memoryCue: 'Zero field in open center (r < r₁) and exterior (r > r₂).'
          }
        ],
        detail: {
          keyIdea:
            'A solenoid is a long wire wound into a tight helical coil. Inside a closely wound long solenoid, field lines are dense, parallel, and uniform. Outside, the field is practically zero. At the very ends of a finite long solenoid, the field drops to exactly half of the central value: B_end = (1/2)μ₀ n I.',
          formula: 'B_{\\text{center}} = \\mu_0 n I = \\mu_0 \\frac{N}{L} I, \\quad B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I',
          formulaLabel: 'Solenoid Field Equations',
          example:
            'A 50 cm long solenoid with 500 turns carries 2 A: n = 500/0.5 = 1000 turns/m. B = (4π×10⁻⁷) × 1000 × 2 ≈ 2.51 × 10⁻³ T (2.51 mT).',
          examTrap:
            'n in B = μ₀ n I is the NUMBER OF TURNS PER UNIT LENGTH (n = N/L), NOT total turns N! Always convert length L to meters.',
          recallQuestion: 'What is the ratio of the magnetic field at the end of a long solenoid to that deep inside its center?',
          recallAnswer: 'Exactly 1:2 (B_end = 0.5 B_center).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: Force Between Parallel Currents and the Ampere ───────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Force Between Parallel Currents and the Ampere',
    shortTitle: 'Parallel Currents Force',
    conceptCue: 'Mutual Lorentz interaction f/L = (μ₀ I₁ I₂) / (2π d), parallel currents attract, antiparallel currents repel, and 2019 SI Ampere definition.',
    color: 'emerald',
    iconName: 'Sliders',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Torque on Closed Circuits',
      description: 'Opposite forces on opposite sides of a loop form a couple, generating pure rotational torque.'
    },
    concepts: [
      {
        id: 'c7-1',
        code: '18.7.1',
        title: 'Mutual Parallel Force & The Ampere Definition',
        shortCue: 'f/L = μ₀I₁I₂ / (2πd); parallel attract, antiparallel repel; 2 × 10⁻⁷ N/m at 1 m.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c7-1-a',
            name: 'Force per Unit Length',
            formulaLatex: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
            memoryCue: 'Action-reaction pair obeying Newton’s third law: F₁₂ = -F₂₁.'
          },
          {
            id: 'c7-1-b',
            name: 'Direction Rule (Opposite to Electrostatics!)',
            formulaLatex: '\\text{Like currents attract} \\quad \\Longleftrightarrow \\quad \\text{Unlike currents repel}',
            memoryCue: 'Contrast with electric charges where like charges repel!'
          }
        ],
        detail: {
          keyIdea:
            'Wire 1 produces a magnetic field B₁ = μ₀I₁/(2πd) at the position of Wire 2. Wire 2 carrying current I₂ experiences Lorentz force F₂ = I₂ L B₁ = (μ₀ I₁ I₂ L)/(2πd). Applying the right-hand rule shows that parallel currents attract each other, whereas antiparallel currents repel.',
          formula: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\left(2 \\times 10^{-7}\\right)\\frac{I_1 I_2}{d} \\quad [\\text{N/m}]',
          formulaLabel: 'Force per Unit Length Between Parallel Wires',
          example:
            'Two parallel wires 10 cm apart carry 5 A each: F/L = (2×10⁻⁷ × 5 × 5) / 0.1 = 5 × 10⁻⁵ N/m.',
          examTrap:
            'Two BEAMS OF PROTONS moving parallel in vacuum experience BOTH electrostatic repulsion (F_e) and magnetic attraction (F_m). Because v < c, electrostatic repulsion always dominates (F_m/F_e = v²/c² < 1), so proton beams repel!',
          recallQuestion: 'Why do two parallel electron beams moving at non-relativistic speed in vacuum repel each other even though parallel currents attract?',
          recallAnswer:
            'Because the electrostatic repulsion F_e = q²/(4πε₀r²) exceeds the magnetic attraction F_m = μ₀q²v²/(4πr²) by factor c²/v².',
          isHighYield: true,
          specialType: 'parallel_currents_force'
        }
      }
    ]
  },

  /* ── Module 08: Torque on a Current Loop in a Magnetic Field ─────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Torque on a Current Loop in a Magnetic Field',
    shortTitle: 'Torque on Current Loop',
    conceptCue: 'Force couple on loop arms, torque vector τ = m x B = NI(A x B), magnetic potential energy U = -m · B, and motor principle.',
    color: 'emerald',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Atomic Dipole Moment',
      description: 'Extending macroscopic current loop torque to atomic orbital electrons reveals intrinsic magnetic dipoles.'
    },
    concepts: [
      {
        id: 'c8-1',
        code: '18.8.1',
        title: 'Magnetic Torque & Potential Energy Landscape',
        shortCue: 'τ = m x B = NIAB sinθ; U = -m · B = -mB cosθ; stable at θ = 0°, unstable at θ = 180°.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c8-1-a',
            name: 'Torque on Planar Loop',
            formulaLatex: '\\vec{\\tau} = \\vec{m} \\times \\vec{B} = N I (\\vec{A} \\times \\vec{B})',
            memoryCue: 'Magnitude τ = N I A B sinθ, where θ is angle between area normal A and B.'
          },
          {
            id: 'c8-1-b',
            name: 'Magnetic Potential Energy',
            formulaLatex: 'U = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta',
            memoryCue: 'Work done in rotating dipole from θ₁ to θ₂ is W = mB(cosθ₁ - cosθ₂).'
          }
        ],
        detail: {
          keyIdea:
            'A planar current loop placed in a uniform magnetic field experiences zero net translational force (F_net = 0), but the forces on opposite arms form a couple that exerts a pure torque. The torque tends to rotate the loop until its magnetic dipole moment m aligns parallel to B (minimum energy state θ = 0°).',
          formula: '\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\quad U(\\theta) = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta, \\quad \\tau_{\\max} = m B \\quad (\\theta = 90^\\circ)',
          formulaLabel: 'Torque and Potential Energy of Magnetic Dipole',
          example:
            'A 100-turn coil of area 50 cm² (5×10⁻³ m²) carrying 2 A has m = 100 × 2 × 5×10⁻³ = 1 A·m². In B = 0.5 T, τ_max = 1 × 0.5 = 0.5 N·m.',
          examTrap:
            'Be careful with the angle definition! If the problem specifies angle φ between the PLANE of the coil and field B, then θ = 90° - φ, so τ = m B cos φ. Always check whether the angle is given to the normal or to the plane!',
          recallQuestion: 'Under what orientation is a magnetic dipole in stable equilibrium in a uniform magnetic field?',
          recallAnswer:
            'When its magnetic moment vector m is aligned parallel to the field (θ = 0°), giving minimum potential energy U = -mB and zero torque.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Magnetic Dipole and Magnetic Dipole Moment ───────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Magnetic Dipole and Magnetic Dipole Moment',
    shortTitle: 'Magnetic Dipole Moment',
    conceptCue: 'Planar loop dipole m = NIA, orbital electron gyromagnetic ratio μ_l / L = e / (2m_e), and Bohr magneton μ_B = eℏ / (2m_e).',
    color: 'emerald',
    iconName: 'Magnet',
    outgoingProposition: {
      targetModuleId: 'm10',
      label: 'Detection & Measurement',
      description: 'The torque on a current loop is the foundational operational principle of the moving coil galvanometer.'
    },
    concepts: [
      {
        id: 'c9-1',
        code: '18.9.1',
        title: 'Bohr Magneton & Gyromagnetic Ratio',
        shortCue: 'm = I A; orbital electron μ_l = -(e / 2m_e) L; Bohr magneton μ_B = 9.27 × 10⁻²⁴ J/T.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c9-1-a',
            name: 'Orbital Dipole Moment',
            formulaLatex: '\\mu_l = I A = \\left(\\frac{e}{T}\\right)(\\pi r^2) = \\frac{e v r}{2} = \\frac{e}{2m_e} L',
            memoryCue: 'Current I = e/T = e v / (2πr); orbital area A = π r².'
          },
          {
            id: 'c9-1-b',
            name: 'Universal Gyromagnetic Ratio',
            formulaLatex: '\\frac{\\mu_l}{L} = \\frac{e}{2m_e} = 8.8 \\times 10^{10}\\text{ C/kg}',
            memoryCue: 'Constant ratio of magnetic moment to angular momentum for orbital electrons.'
          },
          {
            id: 'c9-1-c',
            name: 'Bohr Magneton Definition',
            formulaLatex: '\\mu_B = \\frac{e \\hbar}{2m_e} = \\frac{e h}{4\\pi m_e} = 9.274 \\times 10^{-24}\\text{ A}\\cdot\\text{m}^2 \\text{ (or J/T)}',
            memoryCue: 'Fundamental quantum unit of atomic magnetic dipole moment.'
          }
        ],
        detail: {
          keyIdea:
            'An electron of charge -e in a circular orbit of radius r with speed v constitutes an electric current loop. Because the electron has negative charge, its magnetic dipole moment vector μ_l points antiparallel to its orbital angular momentum vector L. By Bohr quantization (L = n ℏ), the minimum non-zero orbital magnetic moment is the Bohr magneton μ_B.',
          formula: '\\vec{\\mu}_l = -\\frac{e}{2m_e} \\vec{L}, \\quad \\mu_B = \\frac{e \\hbar}{2m_e} \\approx 9.27 \\times 10^{-24}\\text{ J/T}',
          formulaLabel: 'Gyromagnetic Ratio and Bohr Magneton',
          example:
            'For ground state hydrogen (n = 1), L = ℏ = 1.054×10⁻³⁴ J·s, so orbital magnetic moment is exactly 1 μ_B = 9.27 × 10⁻²⁴ J/T.',
          examTrap:
            'Vector μ_l and L point in OPPOSITE directions because of the negative sign of electron charge! Remember: μ_l = -(e/2m_e) L.',
          recallQuestion: 'What is the physical meaning and value of the Bohr magneton μ_B?',
          recallAnswer:
            'It is the natural quantum unit of atomic magnetic dipole moment associated with an orbital electron in the ground state of hydrogen, equal to eℏ/(2m_e) ≈ 9.27 × 10⁻²⁴ J/T.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 10: Moving Coil Galvanometer ─────────────────────────────────── */
  {
    id: 'm10',
    moduleIndex: 9,
    moduleNumber: 10,
    streamId: 'stream_b',
    title: 'Moving Coil Galvanometer',
    shortTitle: 'Galvanometer & Meters',
    conceptCue: 'Radial field pole pieces, torsional equilibrium NIAB = kθ, current/voltage sensitivity, ammeter shunt S, and voltmeter multiplier R.',
    color: 'emerald',
    iconName: 'Gauge',
    concepts: [
      {
        id: 'c10-1',
        code: '18.10.1',
        title: 'Radial Field Equilibrium & Meter Conversions',
        shortCue: 'NIAB = kθ ⟹ θ = (NAB/k)I; Ammeter shunt S = Ig·G / (I - Ig); Voltmeter R = V/Ig - G.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c10-1-a',
            name: 'Linear Deflection Equation',
            formulaLatex: '\\tau = N I A B = k \\theta \\implies \\theta = \\left(\\frac{N A B}{k}\\right) I',
            memoryCue: 'Radial magnetic field ensures sin φ = 1 at all deflection angles.'
          },
          {
            id: 'c10-1-b',
            name: 'Current & Voltage Sensitivities',
            formulaLatex: 'I_s = \\frac{\\theta}{I} = \\frac{N A B}{k}, \\quad V_s = \\frac{\\theta}{V} = \\frac{I_s}{R} = \\frac{N A B}{k R}',
            memoryCue: 'Doubling N doubles I_s, but also doubles resistance R, leaving V_s unchanged!'
          },
          {
            id: 'c10-1-c',
            name: 'Ammeter Conversion (Parallel Shunt S)',
            formulaLatex: 'S = \\frac{I_g G}{I - I_g} \\approx \\frac{I_g}{I} G \\quad (S \\ll G)',
            memoryCue: 'Tiny shunt in parallel creates a low-resistance current meter.'
          },
          {
            id: 'c10-1-d',
            name: 'Voltmeter Conversion (Series Multiplier R)',
            formulaLatex: 'R = \\frac{V}{I_g} - G \\approx \\frac{V}{I_g} \\quad (R \\gg G)',
            memoryCue: 'Huge multiplier in series creates a high-resistance voltage meter.'
          }
        ],
        detail: {
          keyIdea:
            'A moving coil galvanometer utilizes concave pole pieces and a soft iron core to establish a radial magnetic field, making torque independent of rotation angle (sin φ = 1). The deflecting torque NIAB is balanced by restoring torsional torque kθ of a phosphor-bronze suspension strip, producing a linear scale where deflection θ is directly proportional to current I.',
          formula: '\\theta = \\left(\\frac{N A B}{k}\\right) I, \\quad S = \\frac{I_g G}{I - I_g}, \\quad R = \\frac{V}{I_g} - G',
          formulaLabel: 'Galvanometer Deflection & Meter Conversion Formulas',
          example:
            'A galvanometer with G = 50 Ω has full-scale deflection at Ig = 2 mA. To convert to a 10 A ammeter: S = (2×10⁻³ × 50)/(10 - 0.002) ≈ 0.0100 Ω (connected in parallel).',
          examTrap:
            'Increasing the number of turns N increases Current Sensitivity I_s, but DOES NOT necessarily increase Voltage Sensitivity V_s! Because increasing turns increases the wire resistance R proportionally (V_s = I_s / R = const).',
          recallQuestion: 'Why does increasing current sensitivity of a galvanometer not necessarily increase its voltage sensitivity?',
          recallAnswer:
            'Because adding more turns N increases the coil resistance R proportionally; since V_s = I_s / R, the ratio remains constant.',
          isHighYield: true,
          specialType: 'moving_coil_galvanometer'
        }
      }
    ]
  }
];

/* ── 16 Master Formulas for Moving Charges & Magnetism ───────────────────── */

export const MASTER_FORMULAS: MasterFormulaItem[] = [
  {
    name: 'Lorentz Force Equation',
    formulaLatex: '\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})',
    condition: 'Point charge q moving with velocity v in combined fields',
    notes: 'Magnetic component F_B = q(v x B) is always perpendicular to v, doing zero work.',
    category: 'Forces'
  },
  {
    name: 'Magnetic Force on Straight Conductor',
    formulaLatex: '\\vec{F} = I(\\vec{L} \\times \\vec{B}) = I L B \\sin\\theta \\,\\hat{n}',
    condition: 'Uniform magnetic field B over straight length L',
    notes: 'For curved wire in uniform field, L is the vector displacement between endpoints.',
    category: 'Forces'
  },
  {
    name: 'Cyclotron Orbital Radius',
    formulaLatex: 'r = \\frac{m v_\\perp}{q B} = \\frac{p_\\perp}{q B} = \\frac{\\sqrt{2mK}}{q B}',
    condition: 'Charge q moving with perpendicular velocity component in uniform B',
    notes: 'Relativistic speeds increase effective mass, expanding radius.',
    category: 'Motion'
  },
  {
    name: 'Cyclotron Frequency & Period',
    formulaLatex: 'T = \\frac{2\\pi m}{q B}, \\quad f_c = \\frac{q B}{2\\pi m}, \\quad \\omega_c = \\frac{q B}{m}',
    condition: 'Non-relativistic uniform magnetic orbit',
    notes: 'Completely independent of speed v and orbit radius r.',
    category: 'Motion'
  },
  {
    name: 'Helical Pitch',
    formulaLatex: 'p = v_\\parallel T = (v\\cos\\theta)\\left(\\frac{2\\pi m}{q B}\\right)',
    condition: 'Charged particle entering B at angle θ ≠ 90°',
    notes: 'Distance traveled parallel to B in one complete gyration period.',
    category: 'Motion'
  },
  {
    name: 'Biot–Savart Differential Law',
    formulaLatex: 'd\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l} \\times \\hat{r})}{r^2} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l} \\times \\vec{r})}{r^3}',
    condition: 'Infinitesimal steady current element I dl',
    notes: 'μ₀/4π = 10⁻⁷ T·m/A; inverse-square distance dependence.',
    category: 'Biot-Savart'
  },
  {
    name: 'Finite & Infinite Straight Wire Field',
    formulaLatex: 'B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2) \\quad \\Longrightarrow \\quad B_{\\infty} = \\frac{\\mu_0 I}{2\\pi d}',
    condition: 'Straight conductor carrying steady current I at perpendicular distance d',
    notes: 'Right-hand grip rule determines concentric circular field lines.',
    category: 'Biot-Savart'
  },
  {
    name: 'Circular Loop Axial Magnetic Field',
    formulaLatex: 'B(x) = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}',
    condition: 'Circular loop of radius R at axial distance x from center',
    notes: 'Center field B(0) = μ₀I / (2R); dipole limit B ≈ μ₀m / (2πx³).',
    category: 'Biot-Savart'
  },
  {
    name: 'Ampere’s Circuital Law',
    formulaLatex: '\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}',
    condition: 'Closed loop in steady magnetostatic field',
    notes: 'Useful for finding B only in highly symmetric geometries.',
    category: 'Ampere'
  },
  {
    name: 'Field of Long Solenoid',
    formulaLatex: 'B_{\\text{center}} = \\mu_0 n I = \\mu_0 \\left(\\frac{N}{L}\\right) I, \\quad B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I',
    condition: 'Long tightly wound helical coil with turn density n',
    notes: 'Field outside an ideal long solenoid is zero.',
    category: 'Ampere'
  },
  {
    name: 'Field of a Toroid',
    formulaLatex: 'B = \\frac{\\mu_0 N I}{2\\pi r} = \\mu_0 n I',
    condition: 'Endless doughnut-shaped solenoid of mean radius r',
    notes: 'B is zero everywhere outside the toroidal core.',
    category: 'Ampere'
  },
  {
    name: 'Force Between Parallel Currents',
    formulaLatex: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\left(2 \\times 10^{-7}\\right)\\frac{I_1 I_2}{d}',
    condition: 'Two infinitely long parallel conductors separated by distance d',
    notes: 'Parallel currents attract; antiparallel currents repel.',
    category: 'Forces'
  },
  {
    name: 'Torque on Magnetic Dipole Loop',
    formulaLatex: '\\vec{\\tau} = \\vec{m} \\times \\vec{B} = N I (\\vec{A} \\times \\vec{B}), \\quad \\tau = N I A B \\sin\\theta',
    condition: 'Planar loop in uniform magnetic field',
    notes: 'θ is angle between area normal vector and field B.',
    category: 'Dipole'
  },
  {
    name: 'Bohr Magneton & Gyromagnetic Ratio',
    formulaLatex: '\\vec{\\mu}_l = -\\frac{e}{2m_e}\\vec{L}, \\quad \\mu_B = \\frac{e \\hbar}{2m_e} = 9.274 \\times 10^{-24}\\text{ J/T}',
    condition: 'Orbital electron in atom',
    notes: 'μ_l and L point antiparallel due to negative electron charge.',
    category: 'Dipole'
  },
  {
    name: 'Moving Coil Galvanometer Deflection',
    formulaLatex: '\\theta = \\left(\\frac{N A B}{k}\\right) I, \\quad I_s = \\frac{N A B}{k}, \\quad V_s = \\frac{N A B}{k R}',
    condition: 'Radial magnetic field with torsional constant k',
    notes: 'Deflection scale is perfectly linear because sin φ = 1.',
    category: 'Galvanometer'
  },
  {
    name: 'Galvanometer Shunt & Multiplier Conversions',
    formulaLatex: 'S = \\frac{I_g G}{I - I_g} \\quad [\\text{Ammeter}], \\qquad R = \\frac{V}{I_g} - G \\quad [\\text{Voltmeter}]',
    condition: 'Full-scale current I_g and coil resistance G',
    notes: 'Ammeter shunt is small and parallel; Voltmeter multiplier is large and series.',
    category: 'Galvanometer'
  }
];

/* ── 6 Cross-Concept Scientific Bridges ──────────────────────────────────── */

export const CROSS_CONCEPT_LINKS: CrossConceptLink[] = [
  {
    id: 'link-1',
    sourceId: 'c1-1',
    targetId: 'c2-1',
    sourceModuleId: 'm1',
    targetModuleId: 'm2',
    label: 'Lorentz Force ⟹ Centripetal Acceleration',
    relationship: 'Magnetic Force ⟹ Orbital Dynamics',
    significance:
      'Because the Lorentz force F_B = q(v x B) is strictly orthogonal to velocity, it supplies a pure centripetal force m v²/r without performing work, resulting in stable circular cyclotron orbits.'
  },
  {
    id: 'link-2',
    sourceId: 'c3-1',
    targetId: 'c5-1',
    sourceModuleId: 'm3',
    targetModuleId: 'm5',
    label: 'Biot–Savart ⟹ Ampere’s Circuital Law',
    relationship: 'Differential Integration ⟹ Integral Law',
    significance:
      'Integrating the Biot–Savart field of an infinite straight conductor along a concentric circular path confirms ∮ B · dl = (μ₀I/2πr)(2πr) = μ₀I, verifying Ampere’s circuital law.'
  },
  {
    id: 'link-3',
    sourceId: 'c4-1',
    targetId: 'c8-1',
    sourceModuleId: 'm4',
    targetModuleId: 'm8',
    label: 'Loop Axial Field ⟹ Dipole Equivalence',
    relationship: 'Far-Field Asymptote ⟹ Magnetic Dipole',
    significance:
      'At far axial distances x ≫ R, a circular loop field B = μ₀(IA)/(2πx³) matches the field of a fictitious magnetic dipole of moment m = IA, proving current loops are magnetic dipoles.'
  },
  {
    id: 'link-4',
    sourceId: 'c7-1',
    targetId: 'c1-2',
    sourceModuleId: 'm7',
    targetModuleId: 'm1',
    label: 'Wire-on-Wire Force ⟹ Third Law Symmetry',
    relationship: 'Mutual Field Action ⟹ Action-Reaction Pair',
    significance:
      'The mutual force between two straight parallel currents satisfies F₁₂ = -F₂₁ exactly, upholding Newton’s third law of motion through the mediation of the magnetic field.'
  },
  {
    id: 'link-5',
    sourceId: 'c8-1',
    targetId: 'c10-1',
    sourceModuleId: 'm8',
    targetModuleId: 'm10',
    label: 'Loop Torque ⟹ Galvanometer Scale',
    relationship: 'Magnetic Deflection ⟹ Torsional Meter Equilibrium',
    significance:
      'The deflecting torque τ = NIAB acting on a current loop balanced by an elastic restoring torque τ_r = kθ forms the operational physics of every moving coil galvanometer.'
  },
  {
    id: 'link-6',
    sourceId: 'c9-1',
    targetId: 'c8-1',
    sourceModuleId: 'm9',
    targetModuleId: 'm8',
    label: 'Atomic Orbital Motion ⟹ Macroscopic Magnetism',
    relationship: 'Microscopic Current ⟹ Macroscopic Dipole',
    significance:
      'Atomic electrons orbiting nuclei behave as microscopic planar loops with magnetic moment m = (e/2m_e)L, providing the quantum physical basis for all macroscopic magnetic phenomena.'
  }
];

/* ── 5 Micro-Challenges for Exam Prep ────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Helical Motion Pitch Calculation',
    topic: 'Helical Particle Trajectory in B-field',
    prompt:
      'A proton of mass m = 1.67 × 10⁻²⁷ kg and charge q = 1.6 × 10⁻¹⁹ C enters a uniform magnetic field B = 0.5 T with speed v = 2 × 10⁶ m/s at an angle of 60° to the field lines. Calculate the pitch of the resulting helical path.',
    hint: 'Decompose velocity into parallel and perpendicular components: v_parallel = v cos 60°. Pitch is p = v_parallel × T, where T = 2πm / (qB).',
    solution:
      'Step 1: v_parallel = 2 × 10⁶ × cos 60° = 10⁶ m/s. Step 2: Time period T = (2π × 1.67 × 10⁻²⁷) / (1.6 × 10⁻¹⁹ × 0.5) ≈ 1.31 × 10⁻⁷ s. Step 3: Pitch p = v_parallel × T = 10⁶ × 1.31 × 10⁻⁷ = 0.131 m = 13.1 cm.',
    conceptRef: '18.2.1'
  },
  {
    id: 2,
    title: 'Axial Field Distance for 1/8 Fraction',
    topic: 'Circular Loop Axial Biot-Savart Field',
    prompt:
      'At what distance along the axis of a circular current-carrying loop of radius R does the magnetic field drop to exactly 1/8 of its value at the center of the loop?',
    hint: 'Use the axial formula B(x) = B(0) / [1 + (x/R)²]^(3/2) and set the ratio equal to 1/8.',
    solution:
      '[1 + (x/R)²]^(3/2) = 8. Raising both sides to the power of 2/3 gives: 1 + (x/R)² = 8^(2/3) = (2³)^(2/3) = 4. Therefore, (x/R)² = 3 ⟹ x = √3 R ≈ 1.732 R.',
    conceptRef: '18.4.1'
  },
  {
    id: 3,
    title: 'Thick Wire Ampere’s Law Comparison',
    topic: 'Magnetic Field Inside and Outside a Wire',
    prompt:
      'A long solid cylindrical copper conductor of radius R = 4 mm carries a uniform current of 12 A. What is the magnetic field at distance r₁ = 2 mm (inside) and at distance r₂ = 8 mm (outside)?',
    hint: 'Inside: B_in = (μ₀ I r) / (2π R²). Outside: B_out = (μ₀ I) / (2π r).',
    solution:
      'Inside (r₁ = R/2): B_in = (4π×10⁻⁷ × 12 × 0.002) / (2π × (0.004)²) = (2×10⁻⁷ × 12 × 0.002) / (1.6×10⁻⁵) = 3 × 10⁻⁴ T (300 μT). Outside (r₂ = 2R): B_out = (4π×10⁻⁷ × 12) / (2π × 0.008) = 3 × 10⁻⁴ T (300 μT). Notice that both points are equidistant from the surface and produce equal fields!',
    conceptRef: '18.5.1'
  },
  {
    id: 4,
    title: 'Galvanometer Ammeter Shunt Calculation',
    topic: 'Meter Conversions: Shunt Resistance',
    prompt:
      'A moving coil galvanometer has a coil resistance of G = 60 Ω and gives full-scale deflection for a current of Ig = 5 mA. How can it be converted into an ammeter of range 0 to 10 A?',
    hint: 'A shunt resistor S must be connected in parallel: S = (Ig × G) / (I - Ig).',
    solution:
      'S = (0.005 × 60) / (10 - 0.005) = 0.30 / 9.995 ≈ 0.030015 Ω. A shunt resistor of approximately 0.03 Ω must be connected in parallel with the galvanometer coil.',
    conceptRef: '18.10.1'
  },
  {
    id: 5,
    title: 'Voltmeter Multiplier Resistance Calculation',
    topic: 'Meter Conversions: Series Multiplier',
    prompt:
      'The same galvanometer (G = 60 Ω, Ig = 5 mA) is now to be converted into a voltmeter reading up to 50 V. What series resistance R is required, and what will be the total resistance of the voltmeter?',
    hint: 'Connect a series multiplier R = (V / Ig) - G. Total voltmeter resistance is R_V = R + G.',
    solution:
      'R = (50 / 0.005) - 60 = 10,000 - 60 = 9,940 Ω. Total voltmeter resistance is R_V = R + G = 9,940 + 60 = 10,000 Ω (10 kΩ).',
    conceptRef: '18.10.1'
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
