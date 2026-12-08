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
      | 'interactive_potential_dipole'
      | 'equipotential_geometry'
      | 'dielectric_polarization'
      | 'battery_connected_vs_disconnected'
      | 'interactive_capacitor_network';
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
  title: 'Stream A: Electrostatic Potential, Equipotentials & Work (M1 - M7)',
  description:
    'Conservative line integrals, point charge scaling V = kq/r, dipole potential, multi-charge superposition, equipotential orthogonality, and internal/external potential energy.',
  color: 'cyan',
  accentHex: '#06B6D4'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Conductors, Dielectrics & Capacitance Networks (M8 - M14)',
  description:
    'Equipotential conductor bodies, molecular dielectric polarization P = χe ε0 E, capacitance geometry, parallel plate fields, series/parallel combinations, and electrostatic energy density.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 14 Core Modules ──────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Electrostatic Potential & Conservative Work ─────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Electrostatic Potential & Conservative Work',
    shortTitle: 'Potential & Work',
    conceptCue: 'V = W_ext / q0, path independence, line integral V = -∫ E · dr, and gradient relation E = -grad V',
    color: 'cyan',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Single Source Evaluation',
      description: 'Evaluating the line integral for an isolated spherical charge yields the 1/r point potential'
    },
    concepts: [
      {
        id: 'c_potential_definition_integral',
        code: 'POT.01',
        title: 'Definition of Electric Potential & Conservative Line Integral',
        shortCue: 'V(r) = -∫_∞^r E · dr; work done per unit positive test charge by external agent without acceleration',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_reference_at_infinity',
            name: 'Zero Potential Reference',
            symbol: 'V(∞) = 0',
            formulaLatex: 'V(\\infty) = 0',
            memoryCue: 'Potential is defined relative to an arbitrary reference point, conventionally chosen as zero at infinite separation for localized charge distributions.',
            trapNote: 'For infinite charge distributions (e.g., infinite wire or sheet), V(∞) is undefined and a finite reference point must be selected!'
          },
          {
            id: 'b_path_independence',
            name: 'Path Independence & Closed Loop',
            symbol: '∮ E · dr = 0',
            formulaLatex: '\\oint \\vec{E} \\cdot d\\vec{r} = 0 \\iff \\vec{\\nabla} \\times \\vec{E} = 0',
            memoryCue: 'Work done between any two points A and B depends solely on endpoints: W_AB = q(V_B - V_A).',
            trapNote: 'Conservative work rules apply strictly in electrostatics; induced time-varying electric fields have non-zero curl and cannot be described by a scalar potential.'
          }
        ],
        detail: {
          keyIdea:
            'Electrostatic potential V at any point in an electric field is defined as the work done by an external agent in bringing a unit positive test charge from infinity to that point slowly without acceleration: V = W_ext / q_0 = -∫_∞^r E · dr. Potential is a scalar physical quantity possessing magnitude and sign (positive near positive source charges, negative near negative source charges). The potential difference between two points A and B is V_B - V_A = -∫_A^B E · dr. The SI unit of potential is the Volt (1 V = 1 J/C) with dimensional formula [M L² T⁻³ A⁻¹].',
          formula: 'V_B - V_A = -\\int_A^B \\vec{E} \\cdot d\\vec{r} = \\frac{W_{\\text{ext}}(A \\to B)}{q_0}',
          formulaLabel: 'Potential Difference Line Integral',
          example:
            'Moving a charge of +2 μC from point A (V_A = 10 V) to point B (V_B = 50 V) requires external work W_ext = q(V_B - V_A) = (2 × 10⁻⁶)(50 - 10) = 8 × 10⁻⁵ J.',
          examTrap:
            'Notice the negative sign! Work done BY the electric field is W_field = -q(V_B - V_A). Work done BY the external agent against the field is W_ext = +q(V_B - V_A). Keep agent and field work distinct in exam questions.',
          recallQuestion:
            'What is the work done by the electrostatic field in moving a 5 C charge around a closed circular path of radius R in a non-uniform electrostatic field?',
          recallAnswer:
            'Zero. Electrostatic fields are strictly conservative, so ∮ E · dr = 0 over any arbitrary closed path.',
          isHighYield: true
        }
      },
      {
        id: 'c_potential_gradient_relation',
        code: 'POT.02',
        title: 'Potential Gradient & Field Relationship (E = -grad V)',
        shortCue: 'E = -dV/dr; electric field vector points in the direction of steepest potential decrease; magnitude is spatial slope',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The electric field is the negative spatial gradient of the electrostatic potential: E = -∇V = - (∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂). In one dimension: E_x = -dV/dx. This fundamental differential equation establishes that: (1) Electric field lines always point from higher potential regions toward lower potential regions; (2) The magnitude of the electric field equals the rate of change of potential with distance along the normal to the equipotential surface.',
          formula: '\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\,\\hat{i} + \\frac{\\partial V}{\\partial y}\\,\\hat{j} + \\frac{\\partial V}{\\partial z}\\,\\hat{k}\\right)',
          formulaLabel: 'Field as Negative Potential Gradient',
          example:
            'If the potential in space is V(x, y) = 3x²y - y³, the x-component of the electric field is E_x = -∂V/∂x = -6xy, and the y-component is E_y = -∂V/∂y = -(3x² - 3y²) = 3y² - 3x².',
          examTrap:
            'Do not forget the minus sign! If potential increases toward the right (+x), the electric field points toward the left (-x).',
          recallQuestion:
            'If the electrostatic potential is uniform (V = constant) throughout a given 3D region of space, what is the electric field in that region?',
          recallAnswer:
            'E = 0 everywhere in that region, because E = -∇V and the derivative of a constant is identically zero.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Potential Due to a Point Charge ─────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Potential Due to a Point Charge',
    shortTitle: 'Point Charge Potential',
    conceptCue: 'V = kq/r inverse-distance scaling (1/r), algebraic sign preservation, and medium screening V_med = V_vac / K',
    color: 'cyan',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Opposite Pair Addition',
      description: 'Summing potentials of equal and opposite separated charges derives the electric dipole potential'
    },
    concepts: [
      {
        id: 'c_point_charge_potential_derivation',
        code: 'PNT.01',
        title: 'Derivation & Scaling of Point Charge Potential (V = kq/r)',
        shortCue: 'V(r) = (1/4πε₀)(q/r); falls as 1/r (slower than 1/r² field); positive for +q, negative for -q',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_comparison_1_over_r_vs_r2',
            name: '1/r vs 1/r² Comparison',
            symbol: 'V vs E',
            formulaLatex: 'V \\propto \\frac{1}{r}, \\quad E \\propto \\frac{1}{r^2}',
            memoryCue: 'At r = 1, V and E graphs intersect (in normalized units). For r < 1, E > V; for r > 1, V > E.',
            trapNote: 'Electric field is a vector (requires direction resolution); potential is a scalar (sums algebraically with signs).'
          },
          {
            id: 'b_dielectric_screening_potential',
            name: 'Dielectric Attenuation of Potential',
            symbol: 'V_med',
            formulaLatex: 'V_{\\text{med}} = \\frac{V_{\\text{vac}}}{K} = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q}{r}',
            memoryCue: 'In a dielectric medium with relative permittivity K, potential is weakened by a factor of K.',
            trapNote: 'Dielectric screening applies to potential identically to Coulomb force.'
          }
        ],
        detail: {
          keyIdea:
            'By evaluating the line integral of the Coulomb field E = (kq/r²) r̂ from infinity to distance r: V(r) = -∫_∞^r (kq/r′²) dr′ = kq [1/r′]_∞^r = (1/4πε_0)(q/r). Crucial characteristics: (1) Potential falls inversely with distance (V ∝ 1/r), decaying much more gradually than electric field (E ∝ 1/r²); (2) Because potential is a scalar, the algebraic sign of charge q is strictly retained: positive charges create positive potential hills, while negative charges create negative potential wells; (3) In a dielectric medium of constant K, V_med = V_vac / K.',
          formula: 'V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}',
          formulaLabel: 'Electrostatic Potential of a Point Charge',
          example:
            'A point charge q = +4 μC produces a potential at r = 20 cm of V = (9 × 10⁹)(4 × 10⁻⁶) / 0.20 = +1.8 × 10⁵ V (+180 kV). If q = -4 μC, the potential is exactly -180 kV.',
          examTrap:
            'Students frequently take absolute values of charge! Unlike Coulomb’s law magnitude formula, NEVER discard the minus sign in potential: V for negative charge is genuinely negative.',
          recallQuestion:
            'By what factor does the electrostatic potential change if the distance from a point charge is tripled and the medium is replaced by oil (K = 2)?',
          recallAnswer:
            'Potential scales as 1 / (K · r). Tripling r reduces V by 3; inserting K = 2 reduces V by 2. Total potential decreases by a factor of 3 × 2 = 6 (new potential is V₀/6).',
          isHighYield: true
        }
      },
      {
        id: 'c_potential_boundary_radial_work',
        code: 'PNT.02',
        title: 'Work Moving Charges Between Concentric Radial Boundaries',
        shortCue: 'W_ext = q · kq_source (1/r_B - 1/r_A); independent of radial or zigzag trajectory',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When moving a test charge q_0 from radial distance r_A to r_B around a source charge Q, the work required by an external agent is W_ext = q_0 [V(r_B) - V(r_A)] = (q_0 Q / 4πε_0) [1/r_B - 1/r_A]. If the particle moves along an arc of constant radius r, dr is perpendicular to E (E · dr = 0), so zero work is performed along any circular arc concentric with Q.',
          formula: 'W_{\\text{ext}} = \\frac{Q\\,q_0}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_B} - \\frac{1}{r_A}\\right)',
          formulaLabel: 'Radial Displacement Work',
          example:
            'Moving an electron from r = 1 Å to r = 2 Å away from a proton requires positive external work to pull it out of the attractive potential well: W_ext = -e [V(2Å) - V(1Å)] > 0.',
          examTrap:
            'Moving along any azimuthal or circular path around a central point charge requires exactly zero work because concentric spheres are equipotential surfaces.',
          recallQuestion:
            'How much work is required to carry a charge q around a circle of radius R centered on a fixed charge Q?',
          recallAnswer:
            'Zero work, because the trajectory lies entirely on an equipotential surface where V(R) = constant.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 03: Potential Due to an Electric Dipole ─────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Potential Due to an Electric Dipole',
    shortTitle: 'Dipole Potential',
    conceptCue: 'V = (kp cos θ)/r² far-field decay (1/r²), axial extrema ±kp/r², and strictly zero potential on equatorial plane',
    color: 'violet',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Multi-Charge Generalization',
      description: 'Extending dipole scalar addition to arbitrary discrete and continuous charge configurations'
    },
    concepts: [
      {
        id: 'c_dipole_potential_derivation',
        code: 'DIP.01',
        title: 'Far-Field Dipole Potential & Angular Dependence',
        shortCue: 'V(r, θ) = (1/4πε₀)(p cos θ / r²) = (1/4πε₀)(p · r̂ / r²); decays as 1/r²; zero on equatorial plane θ = 90°',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_axial_equatorial_potentials',
            name: 'Axial vs Equatorial Limits',
            symbol: 'V_ax vs V_eq',
            formulaLatex: 'V_{\\text{axial}} = \\pm \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}, \\quad V_{\\text{equatorial}} = 0',
            memoryCue: 'θ = 0° (near +q): V = +kp/r². θ = 180° (near -q): V = -kp/r². θ = 90° (broadside-on): V = 0 identically everywhere!',
            trapNote: 'At equatorial points, V = 0 but electric field is NON-ZERO (E_eq = kp/r³). This is the canonical counter-example to "V = 0 implies E = 0".'
          },
          {
            id: 'b_dipole_potential_falloff',
            name: '1/r² Dipole Falloff Rate',
            symbol: 'V ∝ 1/r²',
            formulaLatex: 'V_{\\text{point}} \\propto \\frac{1}{r}, \\quad V_{\\text{dipole}} \\propto \\frac{1}{r^2}, \\quad V_{\\text{quadrupole}} \\propto \\frac{1}{r^3}',
            memoryCue: 'Each higher multipole power decays by one additional factor of 1/r due to opposing charge cancellations.',
            trapNote: 'Do not use the far-field 1/r² formula when distance r is comparable to dipole separation 2a; you must sum the two point potentials directly: V = kq(1/r₁ - 1/r₂).'
          }
        ],
        detail: {
          keyIdea:
            'For an electric dipole of moment p = q(2a) with center at origin, the exact potential at position r is V = (q/4πε_0)(1/r₁ - 1/r₂). In the far-field limit where r >> a, the path difference is r₂ - r₁ ≈ 2a cos θ, yielding V(r, θ) = (1/4πε_0)(p cos θ / r²) = (1/4πε_0)(p · r̂ / r²). Key consequences: (1) Dipole potential drops off as 1/r² (faster than a point charge 1/r); (2) Potential exhibits axial symmetry about dipole axis p; (3) On the equatorial plane (θ = 90°), cos 90° = 0, so the potential is identically zero everywhere on the entire equatorial bisecting plane.',
          formula: 'V(r, \\theta) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p} \\cdot \\hat{r}}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}',
          formulaLabel: 'Electric Dipole Far-Field Potential',
          example:
            'A dipole of moment p = 2 × 10⁻¹⁰ C·m has potential at r = 10 cm on its axial line (θ = 0°) of V = (9 × 10⁹)(2 × 10⁻¹⁰)(1) / (0.1)² = 180 V. On the equatorial plane at the same distance, V = 0 V.',
          examTrap:
            'Work done in moving a test charge across the equatorial plane from infinity or between any two points on the equatorial plane is strictly ZERO, because the entire plane is an equipotential surface with V = 0.',
          recallQuestion:
            'Is the electric field necessarily zero at a point where the electrostatic potential is zero? Give an example.',
          recallAnswer:
            'No! On the equatorial plane of an electric dipole, the potential is strictly zero everywhere (V = 0), but the electric field is non-zero (E = kp/r³ antiparallel to p).',
          isHighYield: true,
          specialType: 'interactive_potential_dipole'
        }
      },
      {
        id: 'c_dipole_field_from_gradient',
        code: 'DIP.02',
        title: 'Derivation of Dipole Field Components from Potential Gradient',
        shortCue: 'E_r = -∂V/∂r = 2kp cos θ / r³; E_θ = -(1/r)∂V/∂θ = kp sin θ / r³; yields total field E = (kp/r³)√(1 + 3 cos² θ)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Taking the spherical gradient of dipole potential V = (kp cos θ)/r² produces the radial and transverse electric field components: E_r = -∂V/∂r = (2kp cos θ)/r³, and E_θ = -(1/r)(∂V/∂θ) = (kp sin θ)/r³. The total field magnitude is E = √(E_r² + E_θ²) = (kp/r³) √(4 cos² θ + sin² θ) = (kp/r³) √(1 + 3 cos² θ). The field inclination angle α relative to r̂ is given by tan α = E_θ / E_r = (1/2) tan θ. This demonstrates the power of scalar potentials over vector addition.',
          formula: 'E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}\\sqrt{1 + 3\\cos^2\\theta}, \\quad \\tan\\alpha = \\frac{1}{2}\\tan\\theta',
          formulaLabel: 'Dipole Field via Spherical Gradient',
          example:
            'At θ = 0° (axial line), E = 2kp/r³ (along p). At θ = 90° (equatorial line), E = kp/r³ (transverse, opposing p).',
          examTrap:
            'Angle α in tan α = (1/2) tan θ is the angle with the RADIAL line r⃗, NOT the angle with the dipole axis p⃗! The angle with the dipole axis is θ + α.',
          recallQuestion:
            'At what polar angle θ from the dipole axis does the electric field vector point perpendicular to the dipole moment vector p?',
          recallAnswer:
            'When θ + α = 90°, which implies tan θ · tan α = 1 ⇒ tan θ · (1/2 tan θ) = 1 ⇒ tan² θ = 2 ⇒ θ = arctan(√2) ≈ 54.74°.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Potential Due to a System of Charges ─────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Potential Due to a System of Charges',
    shortTitle: 'System Potential',
    conceptCue: 'Scalar algebraic summation V_net = Σ Vi, Apollonian sphere of zero potential, and continuous distributions',
    color: 'emerald',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Geometric Locus',
      description: 'Connecting spatial points of identical potential constructs equipotential surfaces'
    },
    concepts: [
      {
        id: 'c_scalar_superposition_charges',
        code: 'SYS.01',
        title: 'Scalar Superposition Principle for Multi-Charge Assemblies',
        shortCue: 'V_net = Σ (k qi / ri); simple scalar addition without vector components, with algebraic signs preserved',
        hasFormula: true,
        hasTrap: false,
        children: [
          {
            id: 'b_apollonian_zero_potential',
            name: 'Apollonian Sphere of Zero Potential',
            symbol: 'V = 0 Locus',
            formulaLatex: '\\frac{q_1}{r_1} + \\frac{q_2}{r_2} = 0 \\implies \\frac{r_1}{r_2} = \\frac{q_1}{|q_2|} = \\text{const}',
            memoryCue: 'For two opposite charges +q₁ and -q₂, the locus of all zero-potential points in 3D space forms a closed Apollonian sphere!',
            trapNote: 'If the charges are equal in magnitude (+q and -q), the Apollonian sphere expands to infinite radius, becoming the flat equatorial plane.'
          }
        ],
        detail: {
          keyIdea:
            'By the principle of superposition, the net electrostatic potential at any point in space due to a collection of discrete point charges q₁, q₂, ..., q_N located at distances r₁, r₂, ..., r_N is the algebraic scalar sum: V = (1/4πε_0) Σ (q_i / r_i). Unlike electric fields where vector components must be resolved and summed along orthogonal axes, potentials sum as ordinary signed real numbers, making potential calculations vastly simpler and less error-prone.',
          formula: 'V(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{i=1}^N \\frac{q_i}{|\\vec{r} - \\vec{r}_i|}',
          formulaLabel: 'Scalar Superposition of Potentials',
          example:
            'Four charges +q, -q, +q, -q are arranged consecutively at the corners of a square of side a. At the center of the square, all four charges sit at the same distance r = a/√2. Net potential is V = k/r [(+q) + (-q) + (+q) + (-q)] = 0 V.',
          examTrap:
            'Zero net potential does NOT imply zero electric field! In the square corner example above, V_center = 0, but by symmetry, the fields of opposite charges add constructively to produce a non-zero net field.',
          recallQuestion:
            'Four charges +2 μC, -3 μC, +5 μC, and -4 μC are placed at the vertices of a rectangle. What is the potential at the center if the diagonal is 20 cm?',
          recallAnswer:
            'Distance from center to any vertex is r = 10 cm = 0.1 m. Net charge Q_net = (+2 - 3 + 5 - 4) μC = 0 μC. Therefore, V_center = k Q_net / r = 0 V.',
          isHighYield: true
        }
      },
      {
        id: 'c_continuous_charge_potentials',
        code: 'SYS.02',
        title: 'Potentials of Continuous Charge Configurations (Ring, Shell, Sphere)',
        shortCue: 'Ring on axis: V = kQ/√(x² + R²); Shell: V_in = V_surface = kQ/R; Solid sphere: V_in = (kQ/2R³)(3R² - r²)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For continuous charge distributions: (1) Thin circular ring of radius R with charge Q: axial potential is V(x) = kQ / √(x² + R²), because every element dq is equidistant from the axial point; (2) Spherical shell of radius R with charge Q: outside (r ≥ R), V = kQ/r; inside (r ≤ R), because E_in = 0, potential is constant throughout: V_in = V_surface = kQ/R; (3) Solid dielectric sphere of radius R with uniform charge Q: outside (r ≥ R), V = kQ/r; inside (r ≤ R), integrating from surface inward yields V(r) = (kQ / 2R³) (3R² - r²). At the center (r = 0), V_center = 1.5 V_surface.',
          formula: 'V_{\\text{shell, in}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}, \\quad V_{\\text{solid, center}} = 1.5\\,V_{\\text{surface}}',
          formulaLabel: 'Spherical Shell and Solid Sphere Potentials',
          example:
            'Inside a charged hollow spherical shell of radius 10 cm with charge +5 μC, the potential at r = 3 cm is identical to the potential at the surface: V = (9 × 10⁹)(5 × 10⁻⁶) / 0.10 = 450 kV.',
          examTrap:
            'Inside a conducting spherical shell, E = 0, but V is NOT zero! Potential is constant and equal to its surface value. Work done moving a charge inside the shell is zero because ΔV = 0.',
          recallQuestion:
            'What is the ratio of electrostatic potential at the center of a uniformly charged solid dielectric sphere to that at its surface?',
          recallAnswer:
            'V_center / V_surface = 1.5 (or 3/2).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: Equipotential Surfaces & Field Geometry ─────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Equipotential Surfaces & Field Geometry',
    shortTitle: 'Equipotential Surfaces',
    conceptCue: 'Surface of constant V, zero tangential work, field lines orthogonal to surface (E ⟂ equipotential), and density |E| = |ΔV/Δr|',
    color: 'cyan',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Assembly Energy',
      description: 'Moving charges against potential differences builds the electrostatic potential energy of a system'
    },
    concepts: [
      {
        id: 'c_equipotential_properties',
        code: 'EQP.01',
        title: 'Core Theorems & Properties of Equipotential Surfaces',
        shortCue: 'V = const; W_AB = q(V_B - V_A) = 0; E is everywhere normal to surface; two equipotential surfaces NEVER intersect',
        hasFormula: false,
        hasTrap: true,
        children: [
          {
            id: 'b_no_equipotential_intersection',
            name: 'No Intersection Proof',
            symbol: 'No Crossing',
            memoryCue: 'If two equipotential surfaces of different potentials intersected, the line of intersection would have two conflicting values of potential, which is mathematically impossible.',
            trapNote: 'Equipotential lines never cross each other, identical to electric field lines.'
          },
          {
            id: 'b_conductor_surface_equipotential',
            name: 'Conducting Body Equipotential',
            symbol: 'V_cond = const',
            memoryCue: 'The surface and interior volume of ANY conductor in electrostatic equilibrium form a single continuous equipotential region.',
            trapNote: 'Because a conductor is an equipotential, electric field lines must terminate or emerge strictly normal to its surface.'
          }
        ],
        detail: {
          keyIdea:
            'An equipotential surface is a locus of all points in an electric field that possess identical electrostatic potential (V = constant). Fundamental properties: (1) Potential difference between any two points on an equipotential surface is zero (ΔV = 0); (2) Work done in moving a test charge between any two points along an equipotential surface is strictly zero: W = q ΔV = 0; (3) The electric field vector E is everywhere perpendicular to the equipotential surface at every point; (4) Two equipotential surfaces of different potentials never intersect; (5) The spatial spacing between successive equipotential surfaces of constant potential difference ΔV is inversely proportional to field strength: Δr = ΔV / |E| (surfaces crowd closer in regions of intense field).',
          formulaLabel: 'Equipotential Spacing Inverse Law',
          example:
            'For an isolated point charge, equipotential surfaces are concentric spheres centered on the charge. For a uniform electric field, equipotential surfaces are equally spaced parallel planes perpendicular to field lines.',
          examTrap:
            'Do not confuse electric field lines with equipotential lines! Field lines point along E; equipotential surfaces are perpendicular to E. No work is done moving ALONG an equipotential, but maximum work is done moving ALONG a field line.',
          recallQuestion:
            'Why must electric field lines be perpendicular to equipotential surfaces at every point?',
          recallAnswer:
            'If E had any tangential component along the equipotential surface, moving a charge along the surface would require work against that tangential component, violating the definition that V is constant everywhere on the surface.',
          isHighYield: true,
          specialType: 'equipotential_geometry'
        }
      },
      {
        id: 'c_canonical_equipotential_geometries',
        code: 'EQP.02',
        title: 'Equipotential Geometries for Canonical Configurations',
        shortCue: 'Point charge: concentric spheres; Linear wire: coaxial cylinders; Uniform field: parallel planes; Dipole: peanut-shaped dumbbells',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'Visual mapping of equipotentials across classical sources: (1) Point charge: concentric spherical shells whose radial spacing expands outward (r_n ∝ n); (2) Infinite line charge: coaxial cylindrical surfaces around the wire; (3) Uniform electric field: parallel flat planes normal to field lines with uniform spacing Δx = ΔV / E; (4) Electric dipole: dumbbell/peanut-shaped closed surfaces surrounding each charge, flattening into the planar equatorial plane where V = 0.',
          formulaLabel: 'Equipotential Topography Mapping',
          example:
            'Topographic contour maps in geography are the exact gravitational analog of electrostatic equipotentials: closely spaced contour lines represent steep cliffs (intense field).',
          examTrap:
            'Equipotential surfaces for a pair of equal positive charges do NOT have a V = 0 plane; they balloon around both charges, merging into a single peanut-shaped surface at large distances.',
          recallQuestion:
            'What is the shape of equipotential surfaces for an infinitely long uniform line charge?',
          recallAnswer:
            'Coaxial circular cylinders having the line charge as their common longitudinal axis.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 06: Potential Energy of a System of Charges ─────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_a',
    title: 'Potential Energy of a System of Charges',
    shortTitle: 'System Potential Energy',
    conceptCue: 'Mutual pair interaction U = kq₁q₂/r₁₂, N(N-1)/2 pairwise summation, and work done assembling configurations from infinity',
    color: 'violet',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'External Embedding',
      description: 'Placing this multi-charge assembly into an external applied field adds external potential energy terms'
    },
    concepts: [
      {
        id: 'c_pair_interaction_energy',
        code: 'NRG.01',
        title: 'Two-Charge & Multi-Charge Assembly Potential Energy',
        shortCue: 'U = (1/4πε₀)(q₁q₂/r₁₂); total energy sums over all N(N-1)/2 distinct pairs: U_total = Σ_{i<j} (k qi qj / rij)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_assembly_work_definition',
            name: 'Assembly from Infinity',
            symbol: 'W_ext = U',
            formulaLatex: 'W_{\\text{ext}}(\\infty \\to \\text{configuration}) = U',
            memoryCue: 'Bringing the first charge q₁ costs zero work (no field). Bringing q₂ costs q₂V₁(r₁₂). Bringing q₃ costs q₃[V₁(r₁₃) + V₂(r₂₃)]. Sum equals U.',
            trapNote: 'Potential energy is a property of the SYSTEM as a whole, not of any individual charge alone.'
          },
          {
            id: 'b_sign_of_potential_energy',
            name: 'Sign of Potential Energy',
            symbol: 'U > 0 vs U < 0',
            formulaLatex: 'U_{\\text{like}} > 0, \\quad U_{\\text{unlike}} < 0',
            memoryCue: 'Like charges repel: U > 0 (system stores energy, wants to fly apart). Unlike charges attract: U < 0 (bound system, requires work to dissociate).',
            trapNote: 'Binding energy is defined as the negative of potential energy: E_bind = -U.'
          }
        ],
        detail: {
          keyIdea:
            'The electrostatic potential energy U of a system of stationary point charges is defined as the total work performed by an external agent in assembling the charges from an initial state of infinite mutual separation to their specified spatial configuration without acceleration. For two charges q₁ and q₂: U = (1/4πε_0)(q₁q₂ / r₁₂). For an N-charge assembly, potential energy is the sum of pairwise interactions over all distinct pairs: U_total = (1/4πε_0) Σ_{1 ≤ i < j ≤ N} (q_i q_j / r_{ij}). There are exactly N(N - 1)/2 pair terms in the summation.',
          formula: 'U = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{1 \\le i < j \\le N}\\frac{q_i q_j}{r_{ij}}',
          formulaLabel: 'Electrostatic Potential Energy of N Charges',
          example:
            'Three identical charges +q sit at the corners of an equilateral triangle of side a. There are 3(2)/2 = 3 pairs, all identical: U_total = 3 × (kq² / a).',
          examTrap:
            'Do not double count pairs! Students often sum over all i and j and forget to divide by 2, doubling the true potential energy.',
          recallQuestion:
            'Four identical charges +q are placed at the vertices of a square of side a. What is the total electrostatic potential energy of the system?',
          recallAnswer:
            'There are 4(3)/2 = 6 pairs: 4 side pairs at distance a, and 2 diagonal pairs at distance a√2. Total energy: U = 4(kq²/a) + 2(kq² / a√2) = (kq²/a) [4 + √2].',
          isHighYield: true
        }
      },
      {
        id: 'c_disassembly_work_ionization',
        code: 'NRG.02',
        title: 'Work of Disassembly & Ionization Energy',
        shortCue: 'Work required to dissociate a system to infinity is W_diss = -U_initial; positive work required for bound states (U < 0)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'To completely dismantle or dissociate a collection of charges and disperse them to infinite mutual separation, the external work required is W_diss = U_final - U_initial = 0 - U_initial = -U_initial. If the system is electrostatically bound (such as an ionic crystal lattice or hydrogen atom where U < 0), external work must be positive (W_diss > 0) to overcome mutual attraction.',
          formula: 'W_{\\text{dissociation}} = -U_{\\text{system}}',
          formulaLabel: 'Work Required to Dissociate Charge System',
          example:
            'In an NaCl crystal lattice, the Madelung electrostatic potential energy is negative (attractive binding), requiring substantial lattice energy to dissociate solid salt into free gaseous ions.',
          examTrap:
            'If like charges are held at rest, U > 0. Releasing them converts potential energy spontaneously into kinetic energy of repulsion, so disassembly occurs freely without positive external work.',
          recallQuestion:
            'How much work must be done by an external agent to separate a proton and an electron from distance r to infinity?',
          recallAnswer:
            'Initial energy is U = -k e²/r. Work required to separate to infinity is W = -U = +k e²/r.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 07: Potential Energy in an External Field ───────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_a',
    title: 'Potential Energy in an External Field',
    shortTitle: 'External Field Energy',
    conceptCue: 'Single charge U = qV(r), two-charge system U = q₁V₁ + q₂V₂ + kq₁q₂/r₁₂, and dipole orientation U = -p · E',
    color: 'amber',
    iconName: 'Maximize2',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Macroscopic Material Response',
      description: 'Applying external potential to bulk macroscopic media initiates conductor redistribution and dielectric polarization'
    },
    concepts: [
      {
        id: 'c_external_field_system_energy',
        code: 'EXT.01',
        title: 'Charges in an External Applied Potential V(r)',
        shortCue: 'Single charge: U = qV(r); Two charges: U = q₁V(r₁) + q₂V(r₂) + (1/4πε₀)(q₁q₂/r₁₂); combines external and mutual energies',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_external_vs_mutual_energy',
            name: 'External vs Mutual Energy',
            symbol: 'U_ext + U_mutual',
            formulaLatex: 'U_{\\text{total}} = \\sum_{i} q_i V(\\vec{r}_i) + \\sum_{i < j} \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_i q_j}{r_{ij}}',
            memoryCue: 'Never omit the mutual interaction term kq₁q₂/r₁₂ when placing multiple charges in an external field! Both external and internal energies exist.',
            trapNote: 'The external potential V(r) is produced by outside source charges not included in the system.'
          }
        ],
        detail: {
          keyIdea:
            'When charges are placed in an externally maintained electrostatic potential V(r) produced by external sources: (1) A single charge q has potential energy U = q V(r); (2) A system of two charges q₁ and q₂ at positions r₁ and r₂ has total potential energy consisting of external interaction work plus internal mutual interaction work: U = q₁ V(r₁) + q₂ V(r₂) + (1/4πε_0)(q₁q₂ / r₁₂). Total work to assemble the system in the field equals this total energy.',
          formula: 'U = q_1 V(\\vec{r}_1) + q_2 V(\\vec{r}_2) + \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}}',
          formulaLabel: 'Total Potential Energy in External Field',
          example:
            'Two charges +2 μC and -1 μC are placed at points where an external field has potentials V₁ = 100 V and V₂ = 40 V, separated by 10 cm. External energy is (2×10⁻⁶)(100) + (-1×10⁻⁶)(40) = 1.6 × 10⁻⁴ J. Mutual energy is (9×10⁹)(2×10⁻⁶)(-1×10⁻⁶)/0.1 = -1.8 × 10⁻¹ J.',
          examTrap:
            'In calculating work done to rotate or translate a configuration in an external field, only the changing terms matter: if internal spacing r₁₂ remains rigid, mutual energy ΔU_mutual is zero.',
          recallQuestion:
            'A charge +3 μC moves from point A (V_ext = 20 V) to point B (V_ext = 80 V) in an external field. What is the change in its electrostatic potential energy?',
          recallAnswer:
            'ΔU = q(V_B - V_A) = (3 × 10⁻⁶ C)(80 - 20 V) = +1.8 × 10⁻⁴ J (+0.18 mJ).',
          isHighYield: true
        }
      },
      {
        id: 'c_dipole_external_field_energy_states',
        code: 'EXT.02',
        title: 'Dipole Orientation Potential Energy & Equilibrium States',
        shortCue: 'U = -p · E = -pE cos θ; stable minimum at θ = 0° (U = -pE); unstable maximum at θ = 180° (U = +pE); work to rotate W = pE(cos θ₁ - cos θ₂)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When an electric dipole of moment p is oriented at angle θ relative to a uniform external field E: (1) Potential energy is U = -p · E = -p E cos θ; (2) At θ = 0° (dipole aligned parallel to E), U = -pE is at a global minimum, representing stable equilibrium (restoring torque opposes displacement); (3) At θ = 180° (antiparallel to E), U = +pE is at a maximum, representing unstable equilibrium; (4) At θ = 90°, U = 0, and torque is maximized (τ = pE); (5) External work required to rotate the dipole from orientation θ₁ to θ₂ is W_ext = U(θ₂) - U(θ₁) = pE (cos θ₁ - cos θ₂).',
          formula: 'U(\\theta) = -\\vec{p} \\cdot \\vec{E} = -pE\\cos\\theta, \\quad W_{\\theta_1 \\to \\theta_2} = pE(\\cos\\theta_1 - \\cos\\theta_2)',
          formulaLabel: 'Dipole External Potential Energy and Rotation Work',
          example:
            'Work to rotate a dipole from stable equilibrium (0°) to unstable equilibrium (180°) is W = pE [cos 0° - cos 180°] = pE [1 - (-1)] = 2pE.',
          examTrap:
            'Work done BY THE ELECTRIC FIELD is W_field = -ΔU = pE(cos θ₂ - cos θ₁). Work done BY EXTERNAL AGENT is W_ext = +ΔU = pE(cos θ₁ - cos θ₂). Be alert to the order of cosines!',
          recallQuestion:
            'What is the work done by an external agent to turn an electric dipole from θ = 90° to θ = 0° in a uniform electric field E?',
          recallAnswer:
            'W_ext = U(0°) - U(90°) = (-pE) - (0) = -pE (the field pulls the dipole into alignment spontaneously, doing positive work +pE).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Electrostatics of Conductors ─────────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Electrostatics of Conductors',
    shortTitle: 'Conductor Electrostatics',
    conceptCue: 'E_inside = 0, V = const throughout body, excess charge on surface, surface field E = (σ/ε₀) n̂, and cavity shielding',
    color: 'emerald',
    iconName: 'Shield',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Insulating Contrast',
      description: 'Unlike free conductors, bound charges in dielectric insulators cannot move freely but undergo atomic polarization'
    },
    concepts: [
      {
        id: 'c_conductor_electrostatic_theorems',
        code: 'CND.01',
        title: 'Six Golden Theorems of Conductors in Electrostatic Equilibrium',
        shortCue: 'E_inside = 0; V = const throughout volume; charge on outer surface; E_surface ⟂ surface with magnitude σ/ε₀; electrostatic shielding',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_equipotential_conductor_volume',
            name: 'Equipotential Conductor Body',
            symbol: 'V_inside = V_surface',
            formulaLatex: '\\vec{E}_{\\text{in}} = -\\vec{\\nabla} V = 0 \\implies V = \\text{constant}',
            memoryCue: 'Because E is zero everywhere inside the conducting material, no work is done moving a test charge anywhere inside or on the surface of the conductor.',
            trapNote: 'Potential inside a conductor is NOT zero; it is CONSTANT and strictly equal to the potential at its outer surface.'
          },
          {
            id: 'b_electrostatic_pressure_conductor',
            name: 'Electrostatic Surface Pressure',
            symbol: 'P_es',
            formulaLatex: 'P = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{\\sigma^2}{2\\varepsilon_0}',
            memoryCue: 'Mutual repulsion between like surface charges exerts an outward mechanical tensile pressure on the conductor surface.',
            trapNote: 'This pressure explains why a charged soap bubble expands!'
          }
        ],
        detail: {
          keyIdea:
            'In electrostatic equilibrium, isolated conductors satisfy six core physical laws: (1) The electric field is identically zero everywhere inside the conducting material (E_in = 0); (2) At the surface of a charged conductor, the electric field is strictly normal to the surface: E = (σ/ε_0) n̂; (3) The interior of a conductor contains zero net excess charge (ρ = 0); any excess charge resides entirely on the outer surface; (4) The electrostatic potential is completely constant throughout the entire volume and surface of the conductor (V = constant); (5) Electric charge density concentrates most densely at regions of sharpest convex curvature (σ ∝ 1/R_curvature); (6) Electrostatic shielding: inside a hollow metallic cavity with no internal charges, E = 0 regardless of external fields.',
          formula: '\\vec{E}_{\\text{surface}} = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n}, \\quad P_{\\text{outward}} = \\frac{\\sigma^2}{2\\varepsilon_0}',
          formulaLabel: 'Surface Electric Field and Electrostatic Pressure',
          example:
            'A hollow metallic spherical shell of radius R carrying charge Q has potential V = kQ/R at its surface, and this exact same potential V = kQ/R exists at every internal point all the way to its center.',
          examTrap:
            'If a charge +q is placed INSIDE a cavity within an uncharged conductor, an induced charge -q appears on the cavity wall, and +q is pushed to the outer surface. E inside the metal wall remains zero, but E inside the cavity is NOT zero!',
          recallQuestion:
            'Why does a charged soap bubble expand in size when charge is placed on it?',
          recallAnswer:
            'Like charges on the bubble surface repel each other, producing an outward electrostatic pressure P = σ² / (2ε_0) that expands the bubble until balanced by surface tension.',
          isHighYield: true
        }
      },
      {
        id: 'c_faraday_cage_cavity_shielding',
        code: 'CND.02',
        title: 'Faraday Cage & Electrostatic Cavity Shielding',
        shortCue: 'Cavity with no charge has E = 0; external fields completely excluded; grounding shields outside from internal charges',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'Electrostatic shielding (Faraday cage principle): by enclosing any sensitive electronic instrument inside a hollow closed conducting container, the interior remains completely free of external electric fields (E = 0 inside cavity) regardless of how intense the external charge configuration may be. Conversely, if a charge is placed inside the cavity, grounding the outer surface drains induced exterior charges to Earth, shielding the outside world from internal fields as well.',
          formulaLabel: 'Electrostatic Shielding Principle',
          example:
            'Coaxial audio/RF cables enclose the central signal wire inside a braided metallic mesh shield to prevent electromagnetic noise from distorting transmitted data.',
          examTrap:
            'An ungrounded Faraday cage shields its interior from EXTERNAL fields, but does NOT shield the exterior from an INTERNAL charge unless the outer wall is grounded!',
          recallQuestion:
            'A point charge +q is placed inside a cavity in a neutral solid conducting block. What is the net charge on the inner cavity wall and the outer surface of the block?',
          recallAnswer:
            'Inner cavity wall: -q (induced). Outer surface of block: +q.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 09: Dielectrics and Polarisation ─────────────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Dielectrics and Polarisation',
    shortTitle: 'Dielectrics & Polarisation',
    conceptCue: 'Polar/nonpolar molecules, polarisation vector P = χe ε0 E, bound charges σp = P, and dielectric constant κ = 1 + χe',
    color: 'violet',
    iconName: 'Sparkles',
    outgoingProposition: {
      targetModuleId: 'm10',
      label: 'Energy Storage Foundation',
      description: 'Dielectric materials enhance the capacity of conducting configurations to store electrostatic charge and energy'
    },
    concepts: [
      {
        id: 'c_dielectric_polarization_mechanisms',
        code: 'DIE.01',
        title: 'Molecular Polarization & Polarization Vector P',
        shortCue: 'Nonpolar molecules undergo electronic displacement; polar molecules undergo dipole orientation; P = N p_avg (C/m²)',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_electric_susceptibility',
            name: 'Electric Susceptibility & Permittivity',
            symbol: 'χ_e & κ',
            formulaLatex: '\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}, \\quad \\kappa = 1 + \\chi_e = \\frac{\\varepsilon}{\\varepsilon_0}',
            memoryCue: 'Susceptibility χ_e is dimensionless; relative permittivity (dielectric constant) κ is always ≥ 1.',
            trapNote: 'E in P = ε₀ χ_e E is the REDUCED NET electric field inside the dielectric, NOT the initial external applied field E₀!'
          },
          {
            id: 'b_bound_charge_densities',
            name: 'Bound Surface & Volume Charges',
            symbol: 'σ_p & ρ_p',
            formulaLatex: '\\sigma_p = \\vec{P} \\cdot \\hat{n}, \\quad \\rho_p = -\\vec{\\nabla} \\cdot \\vec{P}',
            memoryCue: 'For a uniform dielectric in a uniform field, volume bound charge is zero (ρ_p = 0); bound charges appear strictly on the surfaces: σ_p = P.',
            trapNote: 'Bound charges cannot move freely; they cannot be drained away by grounding!'
          }
        ],
        detail: {
          keyIdea:
            'A dielectric is an electrical insulator that can be polarized by an applied electric field. In non-polar molecules (H₂, O₂, CO₂), external E induces an electronic dipole moment by separating nuclear and electron clouds. In polar molecules (H₂O, HCl), permanent dipoles undergo rotational alignment against thermal agitation. The macroscopic polarization vector P is defined as the induced electric dipole moment per unit volume (SI units: C/m²). For linear isotropic dielectrics: P = ε_0 χ_e E, where χ_e is the electric susceptibility. The net internal field is attenuated by opposing polarization bound charges: E = E_0 - E_p = E_0 / κ, where κ = 1 + χ_e is the dielectric constant.',
          formula: '\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}, \\quad \\sigma_p = \\sigma_0\\left(1 - \\frac{1}{\\kappa}\\right)',
          formulaLabel: 'Polarization Vector and Bound Surface Charge',
          example:
            'In pure water (κ ≈ 80), the intense dipole orientation screens electric fields so heavily that ionic compounds like NaCl easily dissociate into free hydrated Na⁺ and Cl⁻ ions.',
          examTrap:
            'The dielectric constant of a perfect conductor is INFINITE (κ = ∞, χ_e = ∞). For a conductor, induced surface charge exactly equals free charge (σ_p = σ_0), reducing internal field to zero.',
          recallQuestion:
            'What is the physical meaning of electric susceptibility χ_e, and what are its SI units?',
          recallAnswer:
            'Electric susceptibility χ_e is a dimensionless measure of how easily a dielectric material polarizes in response to an applied electric field. It has no units (dimensionless).',
          isHighYield: true,
          specialType: 'dielectric_polarization'
        }
      },
      {
        id: 'c_dielectric_strength_breakdown',
        code: 'DIE.02',
        title: 'Dielectric Strength & Corona Discharge Breakdown',
        shortCue: 'Maximum electric field a material withstands before ionizing and conducting; dry air = 3 × 10⁶ V/m (3 kV/mm)',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Dielectric strength is the maximum electric field an insulating material can withstand without undergoing catastrophic electrical breakdown (ionization of atoms leading to spark discharge). For dry air at STP, dielectric strength is approximately 3 × 10⁶ V/m (3 kV/mm). For teflon or mica, it exceeds 60 × 10⁶ V/m. Exceeding dielectric strength strips electrons from molecules, creating an avalanche of mobile charge carriers that turns the insulator into a plasma conductor.',
          formulaLabel: 'Dielectric Breakdown Criterion',
          example:
            'Lightning occurs when electrostatic charge separation in thunderclouds creates an electric field exceeding the dielectric strength of air (3 × 10⁶ V/m), ionizing an air channel to ground.',
          examTrap:
            'Do not confuse dielectric constant κ (polarization ability) with dielectric strength (breakdown field)! Water has an enormous dielectric constant (κ = 80) but a low dielectric strength.',
          recallQuestion:
            'What is the maximum charge that can be placed on an isolated metallic sphere of radius R = 1 m in dry air before dielectric breakdown occurs?',
          recallAnswer:
            'Surface field E = kQ/R² ≤ 3 × 10⁶ V/m ⇒ Q_max = (3 × 10⁶)(1)² / (9 × 10⁹) = 3.33 × 10⁻⁴ C (0.33 mC).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 10: Capacitors and Capacitance Foundations ───────────────────── */
  {
    id: 'm10',
    moduleIndex: 9,
    moduleNumber: 10,
    streamId: 'stream_b',
    title: 'Capacitors and Capacitance Foundations',
    shortTitle: 'Capacitance Foundations',
    conceptCue: 'Definition C = Q/V (Farads), independent of Q and V, isolated sphere C = 4πε₀R, and coaxial/concentric geometries',
    color: 'emerald',
    iconName: 'BatteryCharging',
    outgoingProposition: {
      targetModuleId: 'm11',
      label: 'Planar Specialization',
      description: 'Applying capacitance definition to two parallel conducting plates establishes the parallel plate capacitor'
    },
    concepts: [
      {
        id: 'c_capacitance_definition_geometry',
        code: 'CAP.01',
        title: 'Definition of Capacitance & Isolated Sphere Capacitance',
        shortCue: 'C = Q/V (Farads = C/V); purely geometric parameter independent of Q and V; isolated sphere C = 4πε₀R',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_farad_unit_scale',
            name: 'Scale of One Farad',
            symbol: '1 Farad = 1 C/V',
            formulaLatex: '1\\text{ F} = 1\\text{ C/V}',
            memoryCue: 'One Farad is an immense quantity of capacitance! To have C = 1 F in vacuum, an isolated sphere must have radius R = 9 × 10⁹ m (1400 times Earth’s radius!).',
            trapNote: 'Practical laboratory capacitors are measured in microfarads (μF = 10⁻⁶ F), nanofarads (nF = 10⁻⁹ F), or picofarads (pF = 10⁻¹² F).'
          },
          {
            id: 'b_capacitance_of_earth',
            name: 'Capacitance of Planet Earth',
            symbol: 'C_Earth',
            formulaLatex: 'C_{\\text{Earth}} = 4\\pi\\varepsilon_0 R_{\\text{Earth}} \\approx \\frac{6.4 \\times 10^6}{9 \\times 10^9} \\approx 711\\,\\mu\\text{F}',
            memoryCue: 'Even planet Earth has a capacitance of only ~711 μF! This underscores why two-plate capacitors are necessary to achieve large capacitance in compact volumes.',
            trapNote: 'Grounding an object connects it to Earth’s massive 711 μF reservoir, fixing its potential to zero without significantly altering Earth’s potential.'
          }
        ],
        detail: {
          keyIdea:
            'A capacitor is a system of two conductors separated by an insulator, designed to store electrical charge and electrostatic potential energy. Capacitance C is defined as the ratio of the magnitude of charge Q on either conductor to the potential difference V between them: C = Q / V. Fundamental truth: Capacitance C depends ONLY on the geometric shape, area, and separation of the conductors, and on the permittivity ε of the intervening dielectric medium. C is completely independent of the applied voltage V or the stored charge Q (doubling Q doubles V, leaving the ratio C = Q/V constant).',
          formula: 'C = \\frac{Q}{V}, \\quad C_{\\text{sphere}} = 4\\pi\\varepsilon_0 R',
          formulaLabel: 'Capacitance Definition and Isolated Sphere',
          example:
            'A metal sphere of radius R = 9 cm in vacuum has capacitance C = (9 × 10⁻² m) / (9 × 10⁹ N·m²/C²) = 10⁻¹¹ F = 10 pF.',
          examTrap:
            'Students often think "if Q doubles, C doubles." False! Capacitance is a fixed geometric constant of the device. If Q doubles, the voltage V doubles, while C = Q/V remains unchanged.',
          recallQuestion:
            'What is the capacitance of an isolated conducting sphere of radius R = 6400 km (Earth’s radius) in vacuum?',
          recallAnswer:
            'C = 4πε_0 R = (6.4 × 10⁶ m) / (9 × 10⁹ N·m²/C²) ≈ 7.11 × 10⁻⁴ F ≈ 711 μF.',
          isHighYield: true
        }
      },
      {
        id: 'c_concentric_coaxial_capacitors',
        code: 'CAP.02',
        title: 'Concentric Spherical & Coaxial Cylindrical Capacitors',
        shortCue: 'Concentric spheres: C = 4πε₀ [r₁r₂ / (r₂ - r₁)]; Coaxial cylinders: C/L = 2πε₀ / ln(r₂/r₁)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Two concentric spherical shells of radii r₁ and r₂ (r₂ > r₁) with outer shell grounded have potential difference V = (Q/4πε_0) [1/r₁ - 1/r₂], giving capacitance C = 4πε_0 [r₁ r₂ / (r₂ - r₁)]. If the gap d = r₂ - r₁ is very small (d << r₁), C ≈ 4πε_0 r₁² / d = ε_0 A / d, reducing identically to a parallel plate capacitor. For two coaxial cylindrical conductors of radii r₁ and r₂ of length L, C = 2πε_0 L / ln(r₂/r₁).',
          formula: 'C_{\\text{spherical}} = 4\\pi\\varepsilon_0\\frac{r_1 r_2}{r_2 - r_1}, \\quad \\frac{C}{L} = \\frac{2\\pi\\varepsilon_0}{\\ln(r_2 / r_1)}',
          formulaLabel: 'Spherical and Coaxial Cylindrical Capacitances',
          example:
            'A coaxial transmission cable with inner wire radius 1 mm and outer shield radius 3 mm has capacitance per meter of C/L = 2π(8.85×10⁻¹²) / ln(3) ≈ 50.6 pF/m.',
          examTrap:
            'If the INNER sphere is grounded and charge is placed on the outer sphere, the system acts as two capacitors in parallel: C_inner + C_outer!',
          recallQuestion:
            'Show that the formula for capacitance of a spherical capacitor reduces to that of a parallel plate capacitor when the radii r₁ and r₂ are very large compared to their separation d = r₂ - r₁.',
          recallAnswer:
            'When r₁ ≈ r₂ = R and r₂ - r₁ = d, the product r₁r₂ ≈ R² = A / (4π). Substituting into C = 4πε_0 [r₁r₂ / (r₂ - r₁)] yields C = 4πε_0 [A/(4πd)] = ε_0 A / d.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 11: The Parallel Plate Capacitor ─────────────────────────────── */
  {
    id: 'm11',
    moduleIndex: 10,
    moduleNumber: 11,
    streamId: 'stream_b',
    title: 'The Parallel Plate Capacitor',
    shortTitle: 'Parallel Plate Capacitor',
    conceptCue: 'C₀ = ε₀A/d, uniform gap field E = σ/ε₀, attractive plate force F = Q²/(2ε₀A) = 0.5 QE, and electrostatic pressure',
    color: 'amber',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm12',
      label: 'Dielectric Modification',
      description: 'Inserting a dielectric slab between parallel plates alters capacitance, voltage, and energy'
    },
    concepts: [
      {
        id: 'c_parallel_plate_derivation',
        code: 'PPC.01',
        title: 'Derivation of Parallel Plate Capacitance (C₀ = ε₀A/d)',
        shortCue: 'E = σ/ε₀ = Q/(ε₀A); V = Ed = Qd/(ε₀A); C = Q/V = ε₀A/d; fringe field effects negligible when A >> d²',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_fringe_field_approximation',
            name: 'Fringing Field Approximation',
            symbol: 'Fringing',
            memoryCue: 'At plate edges, field lines bow outward (fringing). For large plates with narrow separation (A >> d²), fringing is negligible and the field is strictly uniform.',
            trapNote: 'Fringing increases true capacitance slightly above the ideal formula ε₀A/d.'
          }
        ],
        detail: {
          keyIdea:
            'A parallel plate capacitor consists of two planar conducting plates of area A separated by a small distance d. When charged with +Q and -Q: (1) The surface charge density on each plate is σ = Q/A; (2) The electric fields from both plates add constructively in the gap: E = σ/(2ε_0) + σ/(2ε_0) = σ/ε_0 = Q / (ε_0 A), and cancel to zero outside the plates; (3) The uniform potential difference between the plates is V = E d = Q d / (ε_0 A); (4) The capacitance is C_0 = Q / V = ε_0 A / d. Capacitance increases directly with plate area A and inversely with plate separation d.',
          formula: 'C_0 = \\frac{\\varepsilon_0 A}{d}, \\quad E = \\frac{V}{d} = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}',
          formulaLabel: 'Ideal Parallel Plate Capacitance',
          example:
            'A parallel plate capacitor with plate area A = 100 cm² (0.01 m²) and spacing d = 1 mm (10⁻³ m) has capacitance C_0 = (8.854 × 10⁻¹²)(0.01) / (10⁻³) ≈ 88.5 pF.',
          examTrap:
            'If the separation d is doubled while the capacitor is connected to a battery, C halves, so charge Q = CV halves (charge drains back into the battery).',
          recallQuestion:
            'How does the capacitance of a parallel plate capacitor change if the plate area is halved and the plate separation is doubled?',
          recallAnswer:
            'C scales as A/d. Halving A divides C by 2; doubling d divides C by 2. Total capacitance becomes C₀ / 4 (reduced by a factor of 4).',
          isHighYield: true
        }
      },
      {
        id: 'c_plate_attractive_force_factor_half',
        code: 'PPC.02',
        title: 'Electrostatic Attractive Force Between Plates & The Factor of 1/2',
        shortCue: 'F = Q² / (2ε₀A) = 0.5 Q E = 0.5 C V² / d; factor of 1/2 arises because each plate feels only the OTHER plate’s field',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The attractive electrostatic force between the plates of a parallel plate capacitor is F = Q² / (2ε_0 A) = (1/2) Q E = (1/2) C V² / d. The factor of 1/2 is a famous conceptual test: the net gap field E = σ/ε_0 is produced by BOTH plates combined. A charged plate cannot exert a force on itself! The force on the positive plate is due solely to the electric field produced by the negative plate alone, which is E_single = σ / (2ε_0) = E/2. Therefore, F = Q E_single = (1/2) Q E.',
          formula: 'F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{1}{2}\\frac{C V^2}{d}',
          formulaLabel: 'Attractive Force Between Capacitor Plates',
          example:
            'A capacitor charged to Q = 10 μC with plate area A = 0.05 m² experiences an attractive force F = (10⁻⁵)² / [2(8.854×10⁻¹²)(0.05)] ≈ 0.113 N.',
          examTrap:
            'The single most common mistake in IISER IAT is writing F = QE! The correct force is ALWAYS (1/2) QE. For an isolated capacitor (fixed Q), this attractive force is strictly independent of plate spacing d.',
          recallQuestion:
            'Why is the electrostatic attractive force between capacitor plates F = (1/2)QE rather than F = QE?',
          recallAnswer:
            'Because the total gap field E is created by both plates together. Each plate experiences the force exerted only by the field of the opposite plate, which has magnitude E/2 (one plate does not exert force on itself).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 12: Effect of Dielectric on Capacitance ─────────────────────── */
  {
    id: 'm12',
    moduleIndex: 11,
    moduleNumber: 12,
    streamId: 'stream_b',
    title: 'Effect of Dielectric on Capacitance',
    shortTitle: 'Dielectric Effects',
    conceptCue: 'Battery disconnected (fixed Q) vs battery connected (fixed V), partial slab C = ε₀A/[d - t(1 - 1/κ)], and conducting slab t',
    color: 'emerald',
    iconName: 'Maximize2',
    outgoingProposition: {
      targetModuleId: 'm13',
      label: 'Circuit Network Assembly',
      description: 'Connecting multiple capacitors together in series and parallel networks'
    },
    concepts: [
      {
        id: 'c_battery_connected_vs_disconnected',
        code: 'DFF.01',
        title: 'Master Comparison: Battery Connected vs Battery Disconnected',
        shortCue: 'Disconnected: Q const, V drops by κ, E drops by κ, U drops by κ; Connected: V const, Q rises by κ, E const, U rises by κ',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_battery_disconnected_rules',
            name: 'Battery Disconnected (Isolated)',
            symbol: 'Q = const',
            formulaLatex: 'Q = Q_0, \\quad C = \\kappa C_0, \\quad V = \\frac{V_0}{\\kappa}, \\quad E = \\frac{E_0}{\\kappa}, \\quad U = \\frac{U_0}{\\kappa}',
            memoryCue: 'Charge has nowhere to go: Q is trapped constant. Energy decreases because the dielectric is drawn in by attractive fringe fields.',
            trapNote: 'Work done by external agent in pulling the dielectric OUT of an isolated capacitor is positive: W_ext = U_0 - U = U_0(1 - 1/κ).'
          },
          {
            id: 'b_battery_connected_rules',
            name: 'Battery Kept Connected',
            symbol: 'V = const',
            formulaLatex: 'V = V_0, \\quad C = \\kappa C_0, \\quad Q = \\kappa Q_0, \\quad E = E_0, \\quad U = \\kappa U_0',
            memoryCue: 'Battery enforces constant voltage V. Stored energy increases by factor of κ because battery supplies extra charge ΔQ = (κ - 1)Q_0.',
            trapNote: 'Battery performs work W_batt = ΔQ · V_0 = (κ - 1)C_0 V_0² = 2 ΔU. Exactly half is stored; half is dissipated or converted to mechanical work.'
          }
        ],
        detail: {
          keyIdea:
            'When a dielectric slab of constant κ completely fills the gap of a parallel plate capacitor: (1) In all cases, capacitance increases to C = κ C_0; (2) Case A (Battery Disconnected): Charge is trapped (Q = Q_0). Voltage drops to V = V_0 / κ. Electric field drops to E = E_0 / κ. Stored energy drops to U = Q²/(2C) = U_0 / κ; (3) Case B (Battery Remains Connected): Potential difference is fixed (V = V_0). Charge increases to Q = κ Q_0. Electric field remains constant E = V_0 / d = E_0. Stored energy increases to U = (1/2)CV² = κ U_0. This comparison accounts for a major fraction of competitive exam capacitor questions.',
          formula: 'U_{\\text{disconn}} = \\frac{U_0}{\\kappa}, \\quad U_{\\text{conn}} = \\kappa U_0',
          formulaLabel: 'Stored Energy Scaling upon Dielectric Insertion',
          example:
            'A capacitor charged to 100 V storing 2 mJ is isolated and filled with dielectric κ = 5. Its new voltage is 20 V, and stored energy drops to 2/5 = 0.4 mJ. If the battery remained connected, voltage would stay 100 V, and energy would soar to 10 mJ.',
          examTrap:
            'Always check the battery status FIRST before solving! Answering with the battery-connected formula when the question says "battery was disconnected" is the top scoring trap.',
          recallQuestion:
            'A parallel plate capacitor is charged by a battery and then disconnected. A dielectric slab (κ = 3) is inserted. Does the electric field increase, decrease, or remain unchanged?',
          recallAnswer:
            'The electric field decreases by a factor of 3: E = E₀ / κ = E₀ / 3, because charge Q is fixed and polarization reduces net field.',
          isHighYield: true,
          specialType: 'battery_connected_vs_disconnected'
        }
      },
      {
        id: 'c_partial_dielectric_slab_formula',
        code: 'DFF.02',
        title: 'Capacitance with a Partial Dielectric or Metallic Slab',
        shortCue: 'Dielectric slab t: C = ε₀A / [d - t(1 - 1/κ)]; Conducting slab t: C = ε₀A / (d - t)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a dielectric slab of thickness t (t < d) and constant κ is inserted into a capacitor of plate spacing d: (1) The electric field in the vacuum gap (d - t) is E_0 = σ/ε_0; (2) The electric field inside the slab is E = E_0 / κ; (3) The total potential difference is V = E_0(d - t) + E t = E_0 [d - t + t/κ] = (Q / ε_0 A) [d - t(1 - 1/κ)]; (4) The capacitance becomes C = ε_0 A / [d - t(1 - 1/κ)]. For a conducting metallic slab (κ = ∞), the field inside the metal is zero, reducing the effective gap to (d - t), giving C = ε_0 A / (d - t).',
          formula: 'C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{\\kappa}\\right)}, \\quad C_{\\text{metal slab}} = \\frac{\\varepsilon_0 A}{d - t}',
          formulaLabel: 'Partial Dielectric and Conducting Slab Capacitance',
          example:
            'Inserting a copper slab of thickness t = d/2 between capacitor plates doubles the capacitance: C = ε_0 A / (d - d/2) = 2 C_0.',
          examTrap:
            'Notice that the position of the slab inside the gap DOES NOT MATTER! Whether the slab touches the left plate, right plate, or floats in the center, the capacitance is identical.',
          recallQuestion:
            'A metallic sheet of thickness t = d/3 is introduced between plates of separation d. By what factor does capacitance increase?',
          recallAnswer:
            'New capacitance C = ε₀A / (d - d/3) = ε₀A / (2d/3) = 1.5 C₀. It increases by a factor of 1.5 (or 3/2).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 13: Combination of Capacitors & Charge Sharing ───────────────── */
  {
    id: 'm13',
    moduleIndex: 12,
    moduleNumber: 13,
    streamId: 'stream_b',
    title: 'Combination of Capacitors & Charge Sharing',
    shortTitle: 'Capacitor Combinations',
    conceptCue: 'Series 1/Cs = Σ 1/Ci (same Q), parallel Cp = Σ Ci (same V), common potential Vc = ΣQ/ΣC, and energy loss ΔU = 0.5 [C₁C₂/(C₁+C₂)](V₁-V₂)²',
    color: 'cyan',
    iconName: 'Workflow',
    outgoingProposition: {
      targetModuleId: 'm14',
      label: 'Energy Integration',
      description: 'Analyzing the total electrostatic energy stored in capacitor networks and field energy density'
    },
    concepts: [
      {
        id: 'c_series_parallel_combinations',
        code: 'NET.01',
        title: 'Series & Parallel Capacitor Networks & Voltage/Charge Division',
        shortCue: 'Series: same Q, V divides inversely (V₁ = V C₂/(C₁+C₂)), 1/C_s = Σ 1/C_i; Parallel: same V, Q divides directly (Q₁ = Q C₁/(C₁+C₂)), C_p = Σ C_i',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_opposite_to_resistors',
            name: 'Opposite Rules to Resistors',
            symbol: 'Series vs Parallel',
            formulaLatex: 'C_p = \\sum C_i, \\quad \\frac{1}{C_s} = \\sum \\frac{1}{C_i}',
            memoryCue: 'Capacitors combine opposite to resistors! Parallel capacitors add directly (like series resistors); series capacitors add inversely (like parallel resistors).',
            trapNote: 'For two series capacitors, always use the product-over-sum shortcut: C_s = (C₁ C₂) / (C₁ + C₂).'
          }
        ],
        detail: {
          keyIdea:
            'Capacitor networking theorems: (1) Series Combination: When capacitors are connected in series end-to-end, the charge Q on each capacitor is strictly identical (by charge conservation on isolated central nodes). The applied voltage divides inversely with capacitance: V = V₁ + V₂ + ..., so 1/C_s = 1/C₁ + 1/C₂ + ... The equivalent series capacitance is always smaller than the smallest individual capacitor; (2) Parallel Combination: When capacitors are connected across common nodes, the potential difference V across each capacitor is identical. Total charge divides directly with capacitance: Q = Q₁ + Q₂ + ..., so C_p = C₁ + C₂ + ... The equivalent parallel capacitance is larger than the largest individual capacitor.',
          formula: '\\frac{1}{C_s} = \\sum_{i=1}^n \\frac{1}{C_i}, \\quad C_p = \\sum_{i=1}^n C_i',
          formulaLabel: 'Series and Parallel Equivalent Capacitances',
          example:
            'Two capacitors C₁ = 3 μF and C₂ = 6 μF connected in series have C_s = (3 × 6)/(3 + 6) = 2 μF. Connected in parallel, C_p = 3 + 6 = 9 μF.',
          examTrap:
            'In a series string, the capacitor with the SMALLEST capacitance drops the LARGEST voltage (V_i = Q / C_i). This is the capacitor most vulnerable to dielectric breakdown!',
          recallQuestion:
            'If you have n identical capacitors each of capacitance C, what is the ratio of their maximum equivalent capacitance (parallel) to their minimum equivalent capacitance (series)?',
          recallAnswer:
            'C_max / C_min = C_parallel / C_series = (n C) / (C / n) = n².',
          isHighYield: true,
          specialType: 'interactive_capacitor_network'
        }
      },
      {
        id: 'c_charge_sharing_energy_loss',
        code: 'NET.02',
        title: 'Charge Sharing, Common Potential & Inevitable Energy Loss',
        shortCue: 'Common potential V_c = (C₁V₁ + C₂V₂) / (C₁ + C₂); energy lost as heat: ΔU_loss = 0.5 [C₁C₂/(C₁+C₂)](V₁ - V₂)²',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When two isolated charged capacitors (C₁ at potential V₁ and C₂ at potential V₂) are connected in parallel by conducting wires: (1) Charge redistributes until both reach an identical common potential: V_c = Q_total / C_total = (C₁ V₁ + C₂ V₂) / (C₁ + C₂); (2) Total charge is rigorously conserved: Q_total = Q₁ + Q₂; (3) However, the final electrostatic energy is strictly less than initial energy! The energy loss is dissipated as Joule heat in connecting wires and electromagnetic radiation: ΔU_loss = U_initial - U_final = (1/2) [C₁ C₂ / (C₁ + C₂)] (V₁ - V₂)². This loss occurs even if wire resistance is zero (transferred via spark/radiation).',
          formula: 'V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}, \\quad \\Delta U_{\\text{loss}} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2',
          formulaLabel: 'Common Potential and Charge Sharing Energy Loss',
          example:
            'A 2 μF capacitor charged to 100 V is connected in parallel with an uncharged 2 μF capacitor (V₂ = 0). Common potential is V_c = (2×100)/(2+2) = 50 V. Energy lost: ΔU = (1/2)[(2×2)/4](100 - 0)² × 10⁻⁶ = 5 mJ (exactly 50% of the initial 10 mJ energy is lost!).',
          examTrap:
            'If the capacitors are connected with OPPOSITE polarities (positive plate of C₁ connected to negative plate of C₂), use V_c = (C₁V₁ - C₂V₂) / (C₁ + C₂) and ΔU_loss = (1/2)[C₁C₂/(C₁+C₂)](V₁ + V₂)²!',
          recallQuestion:
            'A capacitor charged to voltage V is disconnected from the battery and connected in parallel to an identical uncharged capacitor. What percentage of the initial stored energy is lost as heat?',
          recallAnswer:
            'Exactly 50% of the initial energy is lost, regardless of the value of capacitance C.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 14: Energy Stored in a Capacitor & Field Energy Density ──────── */
  {
    id: 'm14',
    moduleIndex: 13,
    moduleNumber: 14,
    streamId: 'stream_b',
    title: 'Energy Stored in a Capacitor & Field Energy Density',
    shortTitle: 'Energy & Energy Density',
    conceptCue: 'Three energy forms U = 0.5 CV² = Q²/(2C) = 0.5 QV, electric field energy density uE = 0.5 ε₀E², and battery 50% work theorem',
    color: 'emerald',
    iconName: 'Zap',
    concepts: [
      {
        id: 'c_stored_energy_derivations',
        code: 'ENR.01',
        title: 'Derivation of Stored Electrostatic Energy & Three Equivalent Forms',
        shortCue: 'U = ∫ (q/C) dq = Q²/(2C) = 0.5 C V² = 0.5 Q V; work done charging capacitor against accumulated potential',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_integral_derivation',
            name: 'Integral Charging Derivation',
            symbol: 'U = ∫ V dq',
            formulaLatex: 'U = \\int_0^Q \\frac{q}{C}\\,dq = \\frac{Q^2}{2C}',
            memoryCue: 'As charge builds up, potential increases linearly from 0 to V; the average voltage during charging is V/2, giving U = Q × (V/2) = (1/2)QV.',
            trapNote: 'Notice the factor of 1/2! The work done by a battery is W_batt = QV, but the energy stored in the capacitor is only (1/2)QV.'
          },
          {
            id: 'b_battery_50_percent_theorem',
            name: 'Battery 50% Energy Loss Theorem',
            symbol: '50% Loss',
            formulaLatex: 'W_{\\text{battery}} = Q V = C V^2, \\quad U_{\\text{capacitor}} = \\frac{1}{2} C V^2 \\implies \\text{Loss} = 50\\%',
            memoryCue: 'In charging any capacitor from a constant voltage source, exactly 50% of the energy supplied by the battery is ALWAYS dissipated as Joule heat in the circuit resistance, independent of R.',
            trapNote: 'Even if the circuit wire has zero resistance (superconductor), 50% is radiated as electromagnetic waves during the sudden current surge.'
          }
        ],
        detail: {
          keyIdea:
            'Charging a capacitor involves transferring incremental charge elements dq from one plate to the other against the opposing potential difference v = q/C. The total work performed is U = ∫_0^Q (q/C) dq = Q² / (2C). Substituting Q = CV yields three interchangeable mathematical expressions for stored energy: (1) U = (1/2) C V² (convenient when voltage V is constant); (2) U = Q² / (2C) (convenient when charge Q is constant); (3) U = (1/2) Q V. The energy is physically stored in the electric field occupying the space between the plates.',
          formula: 'U = \\frac{1}{2} C V^2 = \\frac{Q^2}{2C} = \\frac{1}{2} Q V',
          formulaLabel: 'Three Equivalent Formulas for Capacitor Energy',
          example:
            'A defibrillator capacitor of C = 32 μF charged to 5000 V stores U = (1/2)(32 × 10⁻⁶)(5000)² = 400 J of energy, delivered in a millisecond pulse to restore cardiac rhythm.',
          examTrap:
            'Do not confuse battery work with capacitor energy! When a battery of voltage V delivers charge Q to a capacitor, W_battery = QV, but the capacitor stores only U = (1/2)QV. The other (1/2)QV is dissipated as heat.',
          recallQuestion:
            'A battery supplies a total of 100 J of electrical energy to charge a capacitor. How much electrostatic potential energy is stored in the capacitor?',
          recallAnswer:
            'Exactly 50 J. By the 50% energy theorem, U = (1/2) W_battery = 50 J; the remaining 50 J is dissipated as Joule heat.',
          isHighYield: true
        }
      },
      {
        id: 'c_field_energy_density',
        code: 'ENR.02',
        title: 'Electric Field Energy Density (u_E = 0.5 ε₀ E²)',
        shortCue: 'Energy per unit volume of space: u_E = U / Volume = 0.5 ε₀ E² (in vacuum) or 0.5 κ ε₀ E² (in dielectric); universal field law',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'By expressing the energy of a parallel plate capacitor in terms of its field: U = (1/2) C V² = (1/2) (ε_0 A / d) (E d)² = (1/2) ε_0 E² (A d). Because A d is the physical volume of space enclosed between the plates, dividing by volume yields the electrostatic energy density u_E: u_E = U / (A d) = (1/2) ε_0 E² (in free space) or u_E = (1/2) ε E² = (1/2) κ ε_0 E² (in a dielectric). Although derived for parallel plates, this equation is a universal law of electrodynamics: energy resides in the electric field itself across all regions of space.',
          formula: 'u_E = \\frac{1}{2}\\varepsilon_0 E^2 \\quad [\\text{J/m}^3]',
          formulaLabel: 'Electrostatic Energy Density of Electric Field',
          example:
            'In a region where the electric field is E = 10⁶ V/m in air, the energy stored per cubic meter of space is u_E = (0.5)(8.854 × 10⁻¹²)(10⁶)² ≈ 4.43 J/m³.',
          examTrap:
            'The dimensional formula of energy density [M L⁻¹ T⁻²] is identical to that of pressure! This confirms the deep physical equivalence between electrostatic energy density u_E and electrostatic pressure P = (1/2)ε₀E².',
          recallQuestion:
            'What are the SI units and dimensional formula of electric field energy density u_E?',
          recallAnswer:
            'SI units: J/m³ (Joules per cubic meter) or N/m² (Pascals). Dimensional formula: [M L⁻¹ T⁻²] (identical to pressure and stress).',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const MASTER_FORMULAS: MasterFormulaItem[] = [
  {
    name: 'Electrostatic Potential from Conservative Work',
    formulaLatex: 'V(\\vec{r}) = -\\int_\\infty^r \\vec{E} \\cdot d\\vec{r} = \\frac{W_{\\text{ext}}}{q_0}',
    condition: 'Static electric field, reference V(∞) = 0',
    notes: 'Scalar quantity, SI unit: Volt (1 V = 1 J/C); dimensions: [M L² T⁻³ A⁻¹].',
    category: 'Potential'
  },
  {
    name: 'Potential Gradient Vector Relation',
    formulaLatex: '\\vec{E} = -\\vec{\\nabla} V = -\\left(\\frac{\\partial V}{\\partial x}\\,\\hat{i} + \\frac{\\partial V}{\\partial y}\\,\\hat{j} + \\frac{\\partial V}{\\partial z}\\,\\hat{k}\\right)',
    condition: 'Continuous potential function V(x, y, z)',
    notes: 'E points in direction of steepest decrease of V; magnitude |E| = |dV/dr|.',
    category: 'Potential'
  },
  {
    name: 'Potential of an Isolated Point Charge',
    formulaLatex: 'V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}',
    condition: 'Point charge q at distance r in vacuum',
    notes: 'Scales as 1/r; algebraic sign of q is strictly preserved.',
    category: 'Potential'
  },
  {
    name: 'Far-Field Electric Dipole Potential',
    formulaLatex: 'V(r, \\theta) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p} \\cdot \\hat{r}}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}',
    condition: 'Far field (r >> a) around electric dipole moment p',
    notes: 'Axial V = ±kp/r²; equatorial V = 0 identically (θ = 90°).',
    category: 'Dipole'
  },
  {
    name: 'Axial Potential of a Uniformly Charged Ring',
    formulaLatex: 'V(x) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{\\sqrt{x^2 + R^2}}',
    condition: 'Thin circular ring of radius R, total charge Q, axial distance x',
    notes: 'Center potential V(0) = kQ/R; reduces to point charge kQ/x as x >> R.',
    category: 'Potential'
  },
  {
    name: 'Potential of a Charged Spherical Shell',
    formulaLatex: 'V(r) = \\begin{cases} \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} & (r \\le R) \\\\[4pt] \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r} & (r \\ge R) \\end{cases}',
    condition: 'Thin spherical shell of radius R and charge Q',
    notes: 'Constant potential throughout interior (E_in = 0); no work done moving inside.',
    category: 'Conductors'
  },
  {
    name: 'Potential Energy of Two Point Charges',
    formulaLatex: 'U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}}',
    condition: 'Two point charges q₁, q₂ separated by distance r₁₂ in vacuum',
    notes: 'U > 0 for like charges (repulsive); U < 0 for unlike charges (bound).',
    category: 'Potential Energy'
  },
  {
    name: 'Multi-Charge System Potential Energy',
    formulaLatex: 'U = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{1 \\le i < j \\le N}\\frac{q_i q_j}{r_{ij}}',
    condition: 'N stationary point charges with N(N-1)/2 unique pairs',
    notes: 'Sums over distinct pairs once; work to assemble from infinite mutual separation.',
    category: 'Potential Energy'
  },
  {
    name: 'Dipole Orientation Potential Energy in Uniform Field',
    formulaLatex: 'U = -\\vec{p} \\cdot \\vec{E} = -pE\\cos\\theta',
    condition: 'Electric dipole moment p in uniform field E at angle θ',
    notes: 'Stable minimum at θ = 0° (U = -pE); unstable maximum at θ = 180° (U = +pE).',
    category: 'Dipole'
  },
  {
    name: 'Polarization Vector and Susceptibility',
    formulaLatex: '\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}, \\quad \\sigma_p = \\vec{P} \\cdot \\hat{n} = \\sigma_0\\left(1 - \\frac{1}{\\kappa}\\right)',
    condition: 'Linear isotropic dielectric in net internal electric field E',
    notes: 'Relative permittivity κ = 1 + χ_e; bound surface charge density σ_p = P.',
    category: 'Dielectrics'
  },
  {
    name: 'Parallel Plate Capacitance in Vacuum',
    formulaLatex: 'C_0 = \\frac{\\varepsilon_0 A}{d}',
    condition: 'Ideal parallel plate capacitor with plate area A and separation d (A >> d²)',
    notes: 'Purely geometric; ε_0 = 8.854 × 10⁻¹² F/m.',
    category: 'Capacitance'
  },
  {
    name: 'Capacitance with a Partial Dielectric Slab',
    formulaLatex: 'C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{\\kappa}\\right)}',
    condition: 'Dielectric slab of thickness t and dielectric constant κ in gap d',
    notes: 'For conducting slab (κ = ∞), formula reduces to C = ε_0 A / (d - t).',
    category: 'Capacitance'
  },
  {
    name: 'Attractive Force Between Capacitor Plates',
    formulaLatex: 'F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{1}{2}\\frac{C V^2}{d}',
    condition: 'Parallel plate capacitor with charge Q and voltage V',
    notes: 'Factor of 1/2 arises because each plate feels only the other plate’s field.',
    category: 'Capacitance'
  },
  {
    name: 'Series and Parallel Equivalent Capacitances',
    formulaLatex: '\\frac{1}{C_s} = \\sum_{i=1}^n \\frac{1}{C_i}, \\quad C_p = \\sum_{i=1}^n C_i',
    condition: 'Arbitrary network of n capacitors',
    notes: 'Series has identical Q; parallel has identical V.',
    category: 'Capacitor Networks'
  },
  {
    name: 'Charge-Sharing Common Potential & Energy Loss',
    formulaLatex: 'V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}, \\quad \\Delta U_{\\text{loss}} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2',
    condition: 'Two isolated capacitors connected in parallel with like polarities',
    notes: 'Charge is strictly conserved; energy is inevitably lost as heat and radiation.',
    category: 'Capacitor Networks'
  },
  {
    name: 'Energy Stored & Field Energy Density',
    formulaLatex: 'U = \\frac{1}{2} C V^2 = \\frac{Q^2}{2C} = \\frac{1}{2} Q V, \\quad u_E = \\frac{1}{2}\\varepsilon_0 E^2',
    condition: 'Capacitor storing charge Q at voltage V; field E in vacuum',
    notes: 'u_E has dimensions of pressure [M L⁻¹ T⁻²]; battery supplies 2U during charging.',
    category: 'Energy'
  }
];

/* ── 6 Scientific Cross-Concept Links ─────────────────────────────────────── */

export const CROSS_CONCEPT_LINKS: CrossConceptLink[] = [
  {
    id: 'link_potential_to_field_gradient',
    sourceId: 'c_potential_gradient_relation',
    targetId: 'c_electric_field_intensity',
    sourceModuleId: 'm1',
    targetModuleId: 'm0_field_ch15',
    label: 'Conservative Line Integrals & Gradient',
    relationship: 'Exact Vector-to-Scalar Calculus Duality',
    significance:
      'Electrostatic potential V is the line integral of electric field E (V = -∫ E · dr), and E is the negative gradient of V (E = -∇V). Knowing scalar V everywhere yields all 3 vector components of E via differentiation.'
  },
  {
    id: 'link_system_energy_conservative_work',
    sourceId: 'c_pair_interaction_energy',
    targetId: 'c_work_energy_theorem',
    sourceModuleId: 'm6',
    targetModuleId: 'm0_work_energy_ch6',
    label: 'Potential Energy Wells & Conservation',
    relationship: 'Work-Energy Theorem & ΔK = -ΔU',
    significance:
      'As charges move freely in an electrostatic field, internal potential energy converts conservatively into kinetic energy without dissipation: ΔK + ΔU = 0.'
  },
  {
    id: 'link_dipole_potential_shm',
    sourceId: 'c_dipole_external_field_energy_states',
    targetId: 'c_angular_shm',
    sourceModuleId: 'm7',
    targetModuleId: 'm0_oscillations_ch13',
    label: 'Small-Angle Dipole Oscillations',
    relationship: 'Harmonic Well Approximation',
    significance:
      'Near stable equilibrium (θ = 0°), potential energy approximates a parabolic well U(θ) ≈ -pE(1 - θ²/2) = -pE + (1/2)(pE)θ², yielding angular SHM with period T = 2π √(I / pE).'
  },
  {
    id: 'link_capacitance_rc_transients',
    sourceId: 'c_capacitance_definition_geometry',
    targetId: 'c_current_electricity_rc',
    sourceModuleId: 'm10',
    targetModuleId: 'm0_current_ch17',
    label: 'RC Charging & Displacement Current',
    relationship: 'Time-Dependent Circuit Transients',
    significance:
      'Capacitance C directly dictates the transient time constant τ = RC for charge buildup q(t) = Q_max [1 - exp(-t/RC)], feeding into Maxwell’s displacement current I_d = ε₀(dΦ_E/dt).'
  },
  {
    id: 'link_plate_force_stress_strain',
    sourceId: 'c_plate_attractive_force_factor_half',
    targetId: 'c_elastic_moduli',
    sourceModuleId: 'm11',
    targetModuleId: 'm0_solids_ch8',
    label: 'Electrostatic Stress vs Mechanical Strain',
    relationship: 'Field-Induced Mechanical Deformation',
    significance:
      'The electrostatic pressure P = (1/2)ε₀E² on capacitor plates acts as a mechanical tensile stress, compressing dielectric spacers and piezoelectrically deforming crystal lattices according to Hooke’s law.'
  },
  {
    id: 'link_energy_density_electromagnetism',
    sourceId: 'c_field_energy_density',
    targetId: 'c_magnetic_energy_density',
    sourceModuleId: 'm14',
    targetModuleId: 'm0_emi_ch20',
    label: 'Poynting Energy Symmetry in Maxwell’s Equations',
    relationship: 'Electric vs Magnetic Energy Partition',
    significance:
      'Electrostatic energy density u_E = (1/2)ε₀E² mirrors magnetic energy density u_B = B² / (2μ₀). In electromagnetic waves, energy is partitioned equally between electric and magnetic fields (u_E = u_B).'
  }
];

/* ── 5 Micro-Challenge Recall Items ───────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Battery Disconnected vs Connected Dielectric Insertion',
    topic: 'Dielectric Effects & Thermodynamics',
    prompt:
      'A parallel plate capacitor is charged by a battery of voltage V₀ and then disconnected. A dielectric slab (κ = 4) is inserted, completely filling the gap. What happens to: (a) Charge Q, (b) Capacitance C, (c) Voltage V, and (d) Stored Energy U?',
    hint: 'Because the battery is disconnected, free charge is trapped and conserved (Q = const). Use U = Q²/(2C).',
    solution:
      '(a) Charge Q remains Q₀ (conserved, nowhere to go); (b) Capacitance increases to C = 4 C₀; (c) Voltage decreases to V = Q/C = V₀ / 4; (d) Stored energy decreases to U = Q²/(2C) = U₀ / 4. The lost 75% of energy is converted into kinetic energy/work as the slab is sucked in by fringe field attraction.',
    conceptRef: 'c_battery_connected_vs_disconnected'
  },
  {
    id: 2,
    title: 'Electrostatic Attractive Force Between Capacitor Plates',
    topic: 'Capacitor Force & Factor of 1/2',
    prompt:
      'A parallel plate capacitor in vacuum has plate area A, separation d, and carries charge Q. Why is the mutual attractive force between plates F = Q² / (2ε₀A) rather than F = Q² / (ε₀A), and how does this force change if the plate separation is doubled at constant Q?',
    hint: 'Does a plate experience force from its own field or only from the other plate’s field?',
    solution:
      'The total gap field E = σ/ε₀ is produced by both plates together. A charged plate cannot exert force on itself; it experiences only the field of the opposite plate: E_single = σ / (2ε₀) = E/2. Hence F = Q E_single = Q² / (2ε₀A). Because E_single is uniform, the force is strictly INDEPENDENT of separation d! Doubling d does not change the force at all.',
    conceptRef: 'c_plate_attractive_force_factor_half'
  },
  {
    id: 3,
    title: 'Potential vs Field on Dipole Equatorial Plane',
    topic: 'Dipole Potential & Equipotential Planes',
    prompt:
      'A short electric dipole has dipole moment p. Explain why the electrostatic potential is strictly zero everywhere on its equatorial plane, while the electric field on this plane is non-zero. What is the work done to move a 10 μC charge between any two points on this plane?',
    hint: 'Recall V = (kp cos θ)/r² and W = q ΔV.',
    solution:
      'On the equatorial plane, θ = 90°, so cos 90° = 0 ⇒ V_eq = 0 identically (every point is equidistant from +q and -q, so scalar potentials cancel). However, the electric fields from +q and -q have transverse components that add constructively, giving non-zero field E_eq = kp/r³. The entire equatorial plane is an equipotential surface (V = 0), so work done moving any charge between any two points on it is W = q(0 - 0) = 0 J.',
    conceptRef: 'c_dipole_potential_derivation'
  },
  {
    id: 4,
    title: 'Charge Sharing Energy Dissipation Loss',
    topic: 'Capacitor Combinations & Energy Loss',
    prompt:
      'A capacitor C₁ = 2 μF charged to 60 V is disconnected from the power supply and connected in parallel with an uncharged capacitor C₂ = 4 μF. What is the common final potential V_c, and how much energy is dissipated as heat during redistribution?',
    hint: 'Use V_c = (C₁V₁) / (C₁ + C₂) and ΔU_loss = 0.5 [C₁C₂/(C₁ + C₂)] V₁².',
    solution:
      'Common potential: V_c = (2 μF × 60 V) / (2 + 4 μF) = 120 / 6 = 20 V. Initial energy: U_i = 0.5 C₁ V₁² = 0.5(2×10⁻⁶)(60)² = 3.6 mJ. Final energy: U_f = 0.5 (C₁ + C₂) V_c² = 0.5(6×10⁻⁶)(20)² = 1.2 mJ. Energy dissipated as heat/radiation: ΔU_loss = 3.6 - 1.2 = 2.4 mJ. (Using direct formula: ΔU = 0.5 [(2×4)/6] (60)² × 10⁻⁶ = 2.4 mJ).',
    conceptRef: 'c_charge_sharing_energy_loss'
  },
  {
    id: 5,
    title: 'Potential Inside vs Outside a Charged Conducting Shell',
    topic: 'Conductor Electrostatics & Shell Theorem',
    prompt:
      'A spherical conducting shell of radius R carries charge +Q. Compare the electric field E and potential V at an internal point r = R/3 with an external point r = 3R.',
    hint: 'Inside a conductor, E = 0. What does that imply for potential V?',
    solution:
      'Inside the shell (r = R/3 < R): E_inside = 0 (no enclosed charge). Because E = -dV/dr = 0, the potential is constant and strictly equal to its surface value: V_inside = kQ / R. Outside the shell (r = 3R > R): E_outside = kQ / (3R)² = kQ / (9R²), and V_outside = kQ / (3R). Notice that inside, E is zero while V is non-zero and flat!',
    conceptRef: 'c_continuous_charge_potentials'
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
