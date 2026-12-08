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
      | 'interactive_coulomb'
      | 'dipole_geometry'
      | 'dipole_torque_energy'
      | 'interactive_gauss_flux'
      | 'gauss_surfaces';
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
  title: 'Stream A: Charges, Coulomb Forces & Field Foundations (M1 - M6)',
  description:
    'Charge quantization and conservation, conductor shielding, Coulomb’s law in vacuum and dielectrics, vector superposition, field intensity, and field line topological geometry.',
  color: 'cyan',
  accentHex: '#06B6D4'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Flux, Dipoles & Gauss’s Law Applications (M7 - M12)',
  description:
    'Electric flux surface integrals, electric dipole fields and couples, continuous charge distributions, Gauss’s law enclosure invariance, and canonical cylindrical, planar, and spherical applications.',
  color: 'emerald',
  accentHex: '#10B981'
};

/* ── 12 Core Modules ──────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Electric Charge & Its Basic Properties ─────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Electric Charge & Its Basic Properties',
    shortTitle: 'Charge Properties',
    conceptCue: 'Intrinsic scalar property, polarity, quantization q = ne, additivity, and conservation in isolated systems',
    color: 'amber',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Carrier Mobility',
      description: 'Charges redistribute rapidly across conducting materials or remain locked in dielectric insulators'
    },
    concepts: [
      {
        id: 'c_charge_quantization',
        code: 'CHG.01',
        title: 'Quantization & Conservation of Electric Charge',
        shortCue: 'Charge exists as discrete multiples q = ne (e = 1.602 × 10⁻¹⁹ C); net charge of an isolated system is strictly invariant',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_quantization_granularity',
            name: 'Granularity Limit',
            symbol: 'q = ne',
            formulaLatex: 'q = \\pm n e, \\quad n \\in \\mathbb{Z}^+',
            memoryCue: 'At macroscopic scales (microcoulombs), granular discreteness averages out into continuous flow; at subatomic scales, quantization governs all transitions.',
            trapNote: 'Quarks possess fractional charges (±1/3 e, ±2/3 e), but cannot exist in isolated states due to color confinement; observable free charge is ALWAYS quantized in units of e.'
          },
          {
            id: 'b_charge_invariance',
            name: 'Relativistic Invariance',
            symbol: 'q(v) = q_0',
            formulaLatex: 'q_{\\text{moving}} = q_{\\text{rest}}',
            memoryCue: 'Unlike mass or time which depend on frame velocity, electric charge is a Lorentz scalar: strictly invariant under relativistic boosts!',
            trapNote: 'Charge density changes with velocity due to length contraction, but total charge remains identically constant.'
          }
        ],
        detail: {
          keyIdea:
            'Electric charge is a fundamental intrinsic property of matter that gives rise to electromagnetic interactions. Benjamin Franklin established the convention of positive (vitreous) and negative (resinous) charges. Charge satisfies three core properties: (1) Additivity — algebraic scalar summation q = Σ q_i; (2) Quantization — any isolated charge is an integral multiple of the elementary charge e = 1.602 × 10⁻¹⁹ C (q = ne); (3) Conservation — the total algebraic charge of an isolated system remains strictly constant across all nuclear, chemical, and physical transformations (e.g., pair production γ → e⁻ + e⁺).',
          formula: 'q = n e \\quad (e = 1.602 \\times 10^{-19}\\text{ C})',
          formulaLabel: 'Charge Quantization Condition',
          example:
            'A polythene rod rubbed with wool acquires a negative charge of 3.2 × 10⁻⁷ C. The number of electrons transferred to the rod is n = q/e = 3.2×10⁻⁷ / 1.6×10⁻¹⁹ = 2 × 10¹² electrons (accompanied by a negligible mass gain Δm = n·m_e ≈ 1.82 × 10⁻¹⁸ kg).',
          examTrap:
            'Do not confuse conservation of charge with conservation of charged particles! In beta decay (n → p + e⁻ + ν̄_e) or annihilation (e⁻ + e⁺ → 2γ), particle numbers change, but net electric charge is rigorously zero before and after.',
          recallQuestion:
            'Can an isolated object possess a net electric charge of 2.4 × 10⁻¹⁹ C in nature?',
          recallAnswer:
            'No. Dividing q by elementary charge gives n = 2.4×10⁻¹⁹ / 1.602×10⁻¹⁹ = 1.5, which is not an integer. By charge quantization, fractional elementary charges cannot exist freely.',
          isHighYield: true
        }
      },
      {
        id: 'c_charging_mechanisms',
        code: 'CHG.02',
        title: 'Charging by Friction, Conduction & Induction',
        shortCue: 'Triboelectric electron transfer, direct contact charge sharing, and non-contact electrostatic induction with grounding',
        hasFormula: false,
        hasTrap: true,
        children: [
          {
            id: 'b_induction_steps',
            name: 'Induction Four-Step Cycle',
            symbol: 'Induction',
            memoryCue: 'Step 1: Bring charged rod near. Step 2: Ground far side. Step 3: Remove ground wire. Step 4: Remove inducing rod. Object acquires OPPOSITE charge!',
            trapNote: 'If you remove the inducing rod before disconnecting the ground wire, induced charges escape to ground and the conductor remains neutral!'
          }
        ],
        detail: {
          keyIdea:
            'Bodies are electrified through three principal pathways: (1) Friction (triboelectric charging), where work against surface adhesion transfers electrons between dissimilar insulators; (2) Conduction, where a charged conductor touches an uncharged conductor, sharing charge until electrostatic potentials equalize; (3) Induction, where the proximity of an external charge separates free mobile electrons in a neutral conductor, allowing the conductor to acquire an equal and opposite net charge when temporarily grounded without physical contact.',
          formulaLabel: 'Electrostatic Induction Principle',
          example:
            'A positively charged glass rod brought near two touching metal spheres draws free electrons to the nearer sphere, leaving the far sphere positively charged. Separating the spheres before removing the rod yields permanently charged opposite spheres.',
          examTrap:
            'Induction can ONLY produce permanent charging on conductors; on insulators, external fields produce dielectric polarization (alignment of atomic dipoles) but mobile electrons cannot flow to ground.',
          recallQuestion:
            'In charging an isolated metal sphere positively by induction, what charge must the inducing rod carry, and which side of the sphere is grounded?',
          recallAnswer:
            'The inducing rod must be negatively charged (to repel electrons to the far side), and the far side is grounded so electrons drain to Earth. Disconnecting ground before removing the rod leaves the sphere positively charged.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Conductors, Insulators & Induction ──────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Conductors, Insulators & Induction',
    shortTitle: 'Conductors & Shielding',
    conceptCue: 'Free electron sea, zero internal field E_in = 0, surface charge concentration σ ∝ 1/R, and Faraday cage electrostatic shielding',
    color: 'cyan',
    iconName: 'Shield',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Point Interactions',
      description: 'Localized charges interact across space governed by Coulomb’s inverse-square force law'
    },
    concepts: [
      {
        id: 'c_conductor_equilibrium',
        code: 'CND.01',
        title: 'Five Electrostatic Equilibrium Laws of Conductors',
        shortCue: 'E_inside = 0, all excess charge resides strictly on outer boundary, E_surface ⟂ surface, V = const throughout body',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_internal_field_cancellation',
            name: 'Zero Internal Field',
            symbol: 'E_in = 0',
            formulaLatex: '\\vec{E}_{\\text{in}} = 0',
            memoryCue: 'If E were non-zero inside a conductor, free electrons would experience F = -eE and drift until their induced surface field cancels the applied field completely.',
            trapNote: 'E_in = 0 applies strictly in ELECTROSTATIC equilibrium; when an external battery drives a continuous DC current, E_in is non-zero.'
          },
          {
            id: 'b_surface_perpendicularity',
            name: 'Normal Field Boundary Condition',
            symbol: 'E_surface',
            formulaLatex: '\\vec{E}_{\\text{surface}} = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n}',
            memoryCue: 'Surface field is strictly perpendicular to the conducting boundary (tangential component E_t = 0), otherwise surface currents would flow indefinitely.',
            trapNote: 'Notice the factor of 1/ε₀ for a conductor surface vs 1/(2ε₀) for an infinite non-conducting sheet!'
          }
        ],
        detail: {
          keyIdea:
            'In electrostatic equilibrium, an isolated conductor satisfies five rigorous theorems: (1) The electric field is identically zero everywhere inside the conducting material (E_in = 0); (2) Any excess charge resides entirely on the outer surface; (3) The electric field immediately outside a charged conductor is normal to the surface with magnitude E = σ/ε_0; (4) The electrostatic potential is completely uniform throughout the entire volume and surface of the conductor (V = constant); (5) Surface charge density concentrates most densely at regions of sharpest convex curvature (σ ∝ 1/R_curvature, powering corona discharge).',
          formula: 'E_{\\text{surface}} = \\frac{\\sigma}{\\varepsilon_0}',
          formulaLabel: 'Surface Electric Field of Conductor',
          example:
            'A hollow uncharged metal shell enclosing an arbitrary cavity with no internal charge has E = 0 inside the cavity even when immersed in an intense external 10⁶ V/m electric field — this is electrostatic shielding (Faraday cage).',
          examTrap:
            'If a charge +q is placed INSIDE the cavity of an uncharged conductor, an induced charge -q appears on the cavity inner wall, and +q is pushed to the outer surface! E inside the metal wall is zero, but E inside the cavity is NOT zero.',
          recallQuestion:
            'Why is it safe to remain inside a closed metal car during a lightning strike?',
          recallAnswer:
            'The metal car body forms a closed conducting Faraday cage: lightning charge flows around the outer shell to ground, maintaining E_inside = 0 throughout the passenger cabin.',
          isHighYield: true
        }
      },
      {
        id: 'c_electrostatic_shielding',
        code: 'CND.02',
        title: 'Curvature Dependence & Electrostatic Shielding',
        shortCue: 'Action of points: σ ∝ 1/R produces lightning rods; closed metal enclosures eliminate external field penetration',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'On an irregularly shaped conductor, charge distributes such that the entire body remains equipotential. Because potential scales as V ~ q/R, smaller radius of curvature requires higher surface charge density (σ ∝ 1/R). At needle points, extreme local fields exceed the dielectric breakdown of air (3 × 10⁶ V/m), ionizing air molecules and creating a corona discharge ("electric wind"). Electrostatic shielding utilizes hollow closed conductors to protect sensitive electronic instruments from external fields.',
          formulaLabel: 'Curvature Density Relation',
          example:
            'Coaxial cables use a braided cylindrical metal shield grounded at one end to prevent stray electromagnetic interference from corrupting high-frequency data signals.',
          examTrap:
            'A Faraday cage shields its interior from EXTERNAL charges, but does NOT prevent fields produced by an INTERNAL charge from reaching the outside unless the cage is grounded!',
          recallQuestion:
            'At which point on a pear-shaped conductor is the electric field strongest?',
          recallAnswer:
            'At the narrowest tip (sharpest curve), because surface charge density σ is inversely proportional to local radius of curvature R.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 03: Coulomb’s Law of Electrostatics ─────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Coulomb’s Law of Electrostatics',
    shortTitle: 'Coulomb’s Law',
    conceptCue: 'Inverse-square force, vector form F₁₂ = -F₂₁, dielectric permittivity ε = Kε₀, and comparison with gravity',
    color: 'cyan',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Vector Assembly',
      description: 'Pairwise Coulomb forces sum vectorially for systems of multiple charges via the superposition principle'
    },
    concepts: [
      {
        id: 'c_coulombs_law_vector',
        code: 'COU.01',
        title: 'Coulomb’s Law in Vector & Scalar Formulation',
        shortCue: 'F = (1/4πε₀)(|q₁q₂|/r²) along the line of centers; Newton’s 3rd law pair F₁₂ = -F₂₁',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_vector_unit_vector',
            name: 'Unit Vector Convention',
            symbol: 'F_12 Vector',
            formulaLatex: '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\,\\hat{r}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_1 - \\vec{r}_2|^3}(\\vec{r}_1 - \\vec{r}_2)',
            memoryCue: 'Keep the sign of q₁ and q₂ in the vector equation! If product is positive (+), force is along r̂₂₁ (repulsive); if negative (-), force is along -r̂₂₁ (attractive).',
            trapNote: 'Watch the denominator power: with unit vector r̂ it is r²; with displacement vector r⃗ it is r³!'
          },
          {
            id: 'b_dielectric_screening',
            name: 'Dielectric Attenuation Factor',
            symbol: 'K = ε_r',
            formulaLatex: 'F_{\\text{med}} = \\frac{F_{\\text{vac}}}{K} = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q_1 q_2}{r^2}',
            memoryCue: 'Dielectric medium K > 1 ALWAYS reduces the net electrostatic attraction/repulsion between two given charges by screening.',
            trapNote: 'Dielectric constant K of a metal (conductor) is INFINITE (K = ∞), reducing the force inside a conducting medium to zero!'
          }
        ],
        detail: {
          keyIdea:
            'Coulomb’s law states that the electrostatic force between two stationary point charges is directly proportional to the product of their charges and inversely proportional to the square of their separation, acting along the line connecting their centers. In SI units: k_e = 1/(4πε_0) ≈ 8.988 × 10⁹ N·m²/C², where ε_0 = 8.854 × 10⁻¹² C²/(N·m²) is the electric permittivity of free space. In a dielectric medium of relative permittivity K = ε/ε_0, the force is attenuated to F_med = F_vac / K. Coulomb’s law satisfies Newton’s third law identically (F₁₂ = -F₂₁) and represents a conservative central force.',
          formula:
            '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\,\\hat{r}_{21}',
          formulaLabel: 'Coulomb’s Law Vector Form',
          example:
            'Two charges of +1 μC and +4 μC separated by 10 cm in vacuum repel with F = (9×10⁹)(10⁻⁶)(4×10⁻⁶)/(0.1)² = 3.6 N. If placed in water (K = 80), the force drops to F_water = 3.6 / 80 = 0.045 N.',
          examTrap:
            'Coulomb’s law applies strictly to STATIONARY POINT charges. For extended spherical charges, it holds only outside their surfaces (by Newton’s shell theorem); for nearby irregular charged bodies, induction redistributes charge and Coulomb’s point formula fails.',
          recallQuestion:
            'If the distance between two charges is doubled and the medium is replaced by oil (K = 4), by what factor does the electrostatic force change?',
          recallAnswer:
            'Force scales as 1/(K · r²). Doubling r reduces force by 4; inserting K = 4 reduces force by 4. Total force decreases by a factor of 4 × 4 = 16 (new force is F₀/16).',
          isHighYield: true,
          specialType: 'interactive_coulomb'
        }
      },
      {
        id: 'c_coulomb_vs_gravity',
        code: 'COU.02',
        title: 'Comparison Between Electrostatic & Gravitational Forces',
        shortCue: 'Both inverse-square central conservative forces; electrostatics is 10³⁹ times stronger for electrons and can be repulsive',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Electrostatics and Newtonian gravitation share mathematical inverse-square central force structures: F_e ∝ 1/r² and F_g ∝ 1/r². However, three fundamental differences exist: (1) Electrostatic force can be attractive or repulsive, whereas gravity is strictly attractive; (2) Electrostatic force depends strongly on the intervening medium (screened by K), whereas gravity is completely independent of intervening matter; (3) Electrostatic force is unimaginably stronger: for two electrons, F_e / F_g = (k e²) / (G m_e²) ≈ 4.17 × 10⁴².',
          formula:
            '\\frac{F_e}{F_g} = \\frac{k_e e^2}{G m_p m_e} \\approx 2.27 \\times 10^{39}',
          formulaLabel: 'Electrostatic-to-Gravitational Ratio (e⁻ - p⁺)',
          example:
            'In a hydrogen atom, the gravitational attraction between the electron and proton is completely negligible (10⁻³⁹ of the Coulomb force), so atomic structure is purely electrostatically bound.',
          examTrap:
            'Despite its weakness, gravity dominates large-scale astronomical structure because macroscopic celestial bodies are electrically neutral (net charge ≈ 0), causing Coulomb forces to cancel out.',
          recallQuestion:
            'Why does gravitation govern planetary orbits while electrostatics governs chemical bonding?',
          recallAnswer:
            'Planets contain equal numbers of positive and negative charges, making them electrically neutral (net Coulomb force ≈ 0). At atomic scales, local charge separations are unneutralized and Coulomb forces are ~10³⁹ times stronger than gravity.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Forces Between Multiple Charges ─────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Forces Between Multiple Charges',
    shortTitle: 'Multiple Charges',
    conceptCue: 'Vector superposition principle F_net = Σ F_i, 2D equilibrium, Earnshaw’s theorem, and null points',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Field Abstraction',
      description: 'Abstracting the test charge out of the multi-source Coulomb force defines the local electric field vector E'
    },
    concepts: [
      {
        id: 'c_superposition_principle',
        code: 'MUL.01',
        title: 'Superposition Principle & Vector Force Addition',
        shortCue: 'Net force on any charge equals the vector sum of individual pairwise Coulomb forces, unaffected by other charges',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_superposition_independence',
            name: 'Pairwise Independence',
            symbol: 'F_net = Σ F_1i',
            formulaLatex: '\\vec{F}_1 = \\sum_{i=2}^{N} \\vec{F}_{1i} = \\frac{q_1}{4\\pi\\varepsilon_0}\\sum_{i=2}^{N}\\frac{q_i}{r_{1i}^2}\\,\\hat{r}_{i1}',
            memoryCue: 'The presence of a third charge q₃ DOES NOT alter the direct pairwise Coulomb interaction between q₁ and q₂.',
            trapNote: 'Never sum scalar magnitudes! Always decompose into orthogonal Cartesian components (F_x = Σ F_{ix}, F_y = Σ F_{iy}) before finding F_net = √(F_x² + F_y²).'
          }
        ],
        detail: {
          keyIdea:
            'The principle of superposition states that the total electrostatic force exerted on any single charge by a system of other stationary charges is equal to the vector sum of the individual pairwise forces exerted on it by each charge independently. The pairwise force between any two charges is completely unaltered by the presence or movement of surrounding charges. Superposition holds universally across classical electrostatics and enables the analysis of discrete lattices, crystal structures, and continuous distributions.',
          formula: '\\vec{F}_{1} = \\sum_{i=2}^{N} \\vec{F}_{1i}',
          formulaLabel: 'Superposition of Electrostatic Forces',
          example:
            'Three identical charges +q sit at the vertices of an equilateral triangle of side a. The net force on any vertex charge is F_net = 2 F_0 cos(30°) = √3 F_0, where F_0 = kq²/a², directed outward along the angle bisector.',
          examTrap:
            'In symmetric charge configurations (e.g. four equal charges at corners of a square), the net force on a central charge is zero by symmetry. However, moving the central charge off-axis destroys this cancellation!',
          recallQuestion:
            'Two charges +q and +4q are fixed a distance L apart. Where must a third charge Q be placed along the line between them to remain in equilibrium?',
          recallAnswer:
            'At distance x from +q such that kqQ/x² = k(4q)Q/(L - x)², giving (L - x)² = 4x² ⇒ L - x = 2x ⇒ x = L/3. The null point lies at L/3 from the smaller charge +q.',
          isHighYield: true
        }
      },
      {
        id: 'c_earnshaws_theorem',
        code: 'MUL.02',
        title: 'Equilibrium of Charge Configurations & Earnshaw’s Theorem',
        shortCue: 'Stable equilibrium for all degrees of freedom cannot be achieved using purely electrostatic inverse-square forces alone',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'Earnshaw’s theorem proves that a collection of point charges cannot be maintained in a stable stationary equilibrium solely by electrostatic interactions. If a charge is in stable equilibrium, any small displacement must produce a restoring force pointing back toward the origin, meaning electric field lines must converge onto that point from all directions (∇ · E < 0). However, in empty space with no local charge, Gauss’s law requires ∇ · E = 0 (Laplace’s equation ∇²V = 0), precluding a local potential minimum. At least one direction must be an unstable saddle point.',
          formulaLabel: 'Earnshaw’s Theorem Criterion',
          example:
            'A test charge +q placed midway between two fixed +Q charges is in stable equilibrium for axial displacements along the line of charges, but unstable for transverse displacements perpendicular to the axis!',
          examTrap:
            'Students often claim the midpoint between two like charges is "stable." It is ONLY stable in 1D along the axis; in 3D space, it is a saddle point and fundamentally unstable.',
          recallQuestion:
            'Why cannot an electron be stably trapped at rest in 3D empty space using only electrostatic fields?',
          recallAnswer:
            'By Earnshaw’s theorem (derived from ∇·E = 0 in charge-free space), the electrostatic potential cannot have a local 3D minimum. Any saddle point that restores along one axis will destabilize along another.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 05: Electric Field & Field Intensity ────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Electric Field & Field Intensity',
    shortTitle: 'Electric Field',
    conceptCue: 'Force per unit test charge E = F/q₀, point charge field E = kq/r², superposition of fields, and parabolic trajectory kinematics',
    color: 'cyan',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Geometric Visualization',
      description: 'The vector field E(r) is mapped continuously through space as electric field lines and flux tubes'
    },
    concepts: [
      {
        id: 'c_field_intensity_definition',
        code: 'FLD.01',
        title: 'Definition of Electric Field & Point Charge Field',
        shortCue: 'E = lim(q₀→0) F/q₀ (N/C or V/m); radially outward from +q, radially inward toward -q with 1/r² decay',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_test_charge_limit',
            name: 'Vanishing Test Charge',
            symbol: 'E = F/q_0',
            formulaLatex: '\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0}',
            memoryCue: 'The test charge q₀ must be infinitesimal so its own field does not disturb or redistribute the source charges producing E!',
            trapNote: 'Electric field is a property of the source charge configuration and position; it exists at a point even if NO test charge is present.'
          },
          {
            id: 'b_point_charge_field_formula',
            name: 'Point Charge Field',
            symbol: 'E = kq/r²',
            formulaLatex: '\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\,\\hat{r}',
            memoryCue: 'E falls off strictly as 1/r² for a point charge. Units are N/C or equivalently V/m.',
            trapNote: 'Do not forget the unit vector r̂! E is a true vector possessing magnitude and direction.'
          }
        ],
        detail: {
          keyIdea:
            'The electric field E at any point in space is defined as the electrostatic force experienced by a vanishingly small positive test charge q_0 placed at that point, divided by q_0: E = lim(q_0 → 0) F/q_0. For an isolated point charge Q, Coulomb’s law gives E = (1/4πε_0)(Q/r²) r̂. By the superposition principle, the net electric field of an ensemble of charges is the vector sum: E_net = Σ E_i. The SI units of electric field are Newtons per Coulomb (N/C) or Volts per meter (V/m), with dimensions [M L T⁻³ A⁻¹].',
          formula: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i \\frac{q_i}{|\\vec{r} - \\vec{r}_i|^3}(\\vec{r} - \\vec{r}_i)',
          formulaLabel: 'Superposition of Electric Fields',
          example:
            'An electron (q = -1.6×10⁻¹⁹ C, m = 9.11×10⁻³¹ kg) in a uniform downward field of E = 2.0 × 10⁴ N/C experiences an upward acceleration of a = eE/m = (1.6×10⁻¹⁹)(2×10⁴)/(9.11×10⁻³¹) = 3.51 × 10¹⁵ m/s² (completely overwhelming gravity g = 9.8 m/s²).',
          examTrap:
            'A negative charge experiences an electrostatic force in the direction OPPOSITE to the electric field vector (F = -q E). A positive charge experiences a force parallel to E.',
          recallQuestion:
            'What are the SI units of electric field, and what is its dimensional formula?',
          recallAnswer:
            'N/C (Newtons per Coulomb) or V/m (Volts per meter). Dimensional formula: [M L T⁻³ A⁻¹].',
          isHighYield: true
        }
      },
      {
        id: 'c_charged_particle_trajectory',
        code: 'FLD.02',
        title: 'Kinematics & Parabolic Trajectory in Uniform Field',
        shortCue: 'Constant acceleration a = qE/m produces parabolic projectile trajectory y = (qE / 2mv₀²) x² in transverse fields',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a charged particle enters a region of uniform electric field E (such as between two parallel capacitor plates) with an initial horizontal velocity v_0 perpendicular to E, it undergoes uniform motion along x (x = v_0 t) and constant acceleration along y (a_y = qE/m). Eliminating time t yields the equation of a parabola: y = (1/2) a_y t² = (qE / 2 m v_0²) x². The transverse deflection y is directly proportional to the specific charge (charge-to-mass ratio q/m).',
          formula: 'y = \\frac{q E}{2 m v_0^2}\\,x^2',
          formulaLabel: 'Parabolic Deflection Equation',
          example:
            'Cathode ray tubes (CRTs) and Thomson’s e/m experiment utilize electrostatic deflection plates to steer electron beams with sub-nanosecond precision.',
          examTrap:
            'For equal kinetic energies K = (1/2) m v_0², deflection y = (qE x²) / (4 K) depends ONLY on charge q, independent of mass m!',
          recallQuestion:
            'An electron and a proton enter a transverse uniform field with the same kinetic energy. Which undergoes greater transverse deflection?',
          recallAnswer:
            'Both undergo identical transverse deflection because y ∝ q/K; both particles carry the same magnitude of charge e and have equal kinetic energy K.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Electric Field Lines & Geometry ─────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_a',
    title: 'Electric Field Lines & Geometry',
    shortTitle: 'Field Lines',
    conceptCue: 'Continuous curves, tangent gives direction, line density ∝ |E|, no closed loops, and no crossing points',
    color: 'amber',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'Quantitative Surface Crossing',
      description: 'Counting the net number of field lines piercing a 2D surface mathematically defines electric flux'
    },
    concepts: [
      {
        id: 'c_field_line_properties',
        code: 'LIN.01',
        title: 'Core Topological Properties of Electric Field Lines',
        shortCue: 'Originate on +, terminate on -; tangents indicate field direction; lines never intersect; density reflects |E|',
        hasFormula: false,
        hasTrap: true,
        children: [
          {
            id: 'b_no_intersection_rule',
            name: 'No Intersection Proof',
            symbol: 'No Crossing',
            memoryCue: 'If two field lines crossed at a point, the tangent at that point would yield two distinct directions for the electric field, which is physically impossible (E is a unique vector).',
            trapNote: 'Field lines can converge to a single point charge, but they never cross each other in free space.'
          },
          {
            id: 'b_no_closed_loops',
            name: 'Absence of Closed Loops',
            symbol: '∮ E · dr = 0',
            formulaLatex: '\\oint \\vec{E}_{\\text{electrostatic}} \\cdot d\\vec{r} = 0',
            memoryCue: 'Electrostatic fields are conservative! A closed field loop would allow a charge moving around the loop to gain net work indefinitely, violating conservation of energy.',
            trapNote: 'Induced electric fields produced by time-varying magnetic fields (Faraday’s law) CAN form closed loops, but electrostatic fields NEVER do.'
          }
        ],
        detail: {
          keyIdea:
            'Electric field lines (lines of force), introduced by Michael Faraday, are imaginary continuous curves in space whose tangent at any point indicates the direction of the electric field vector E at that point. Key properties include: (1) Lines originate on positive charges (or at infinity) and terminate on negative charges (or at infinity); (2) The tangent at any point gives the unique direction of E; (3) Two field lines never intersect; (4) Electrostatic field lines never form closed loops (consequence of conservative curl-free nature ∇ × E = 0); (5) The spatial number density of lines passing perpendicular through unit area is proportional to the local field magnitude |E|; (6) Field lines always meet conducting surfaces at right angles.',
          formulaLabel: 'Field Line Density Proportionality',
          example:
            'For an isolated charge +2q and another -q, exactly twice as many field lines emerge from +2q as enter -q; the remaining half of the lines from +2q extend outward to infinity.',
          examTrap:
            'Field lines are NOT trajectories of moving charged particles! A particle’s acceleration is tangent to the field line, but its velocity will diverge from the line if the line is curved.',
          recallQuestion:
            'Why cannot electrostatic field lines form closed loops?',
          recallAnswer:
            'Electrostatic fields are conservative (∮ E · dr = 0). If a field line formed a closed loop, the line integral along the loop would be non-zero, allowing perpetual energy creation and violating the work-energy theorem.',
          isHighYield: true
        }
      },
      {
        id: 'c_canonical_field_patterns',
        code: 'LIN.02',
        title: 'Canonical Field Patterns & Neutral Points',
        shortCue: 'Dipole fields (curved loops), like pairs (repulsive flaring with central neutral null point), and uniform plate fields',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'The geometry of field lines visually conveys electrostatic behavior. For two equal like positive charges (+q and +q), field lines flare laterally outward, exerting mutual lateral pressure that manifests physically as repulsion, leaving a neutral null point (E = 0) at the geometric center. For an electric dipole (+q and -q), lines curve directly from +q to -q, exhibiting longitudinal tension that manifests physically as attraction. Between two oppositely charged infinite parallel conducting plates, field lines are straight, equally spaced, and parallel (uniform field E = σ/ε_0).',
          formulaLabel: 'Lateral Pressure & Longitudinal Tension',
          example:
            'Faraday pictured electric lines of force as elastic strings under longitudinal tension (attracting opposite poles) while exerting mutual lateral repulsive pressure on neighboring lines.',
          examTrap:
            'At a neutral point where E = 0, no field lines can pass through. The field line density at a neutral point is exactly zero.',
          recallQuestion:
            'What happens to electric field lines in the region between two equal positive point charges?',
          recallAnswer:
            'They bend away from each other (flaring outward laterally) and avoid the central midpoint, creating a neutral point where E = 0 and no field lines pass.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 07: Electric Flux & Surface Integrals ───────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Electric Flux & Surface Integrals',
    shortTitle: 'Electric Flux',
    conceptCue: 'Area vector dA, planar flux Φ = EA cos θ, surface integral Φ = ∫ E · dA, and closed surface inward/outward conventions',
    color: 'emerald',
    iconName: 'Maximize2',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'Dipole Multi-pole Field',
      description: 'Integrating flux across closed surfaces prepares the foundation for analyzing dipole fields and Gauss’s law'
    },
    concepts: [
      {
        id: 'c_electric_flux_integral',
        code: 'FLX.01',
        title: 'Electric Flux Definition & Area Vector',
        shortCue: 'Φ_E = ∫ E · dA = ∫ E dA cos θ; scalar product measuring field lines penetrating an oriented surface area',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_area_vector_direction',
            name: 'Area Vector Orientation',
            symbol: 'dA = n̂ dA',
            formulaLatex: 'd\\vec{A} = \\hat{n}\\,dA',
            memoryCue: 'For open surfaces, either normal direction can be chosen consistently. For CLOSED 3D surfaces, the area vector n̂ is rigidly defined to point OUTWARD everywhere.',
            trapNote: 'Angle θ in Φ = EA cos θ is the angle between E and the AREA VECTOR (normal to surface), NOT the angle between E and the surface plane itself!'
          },
          {
            id: 'b_flux_sign_convention',
            name: 'Closed Surface Sign Rule',
            symbol: 'Φ_net',
            formulaLatex: '\\Phi_{\\text{out}} > 0, \\quad \\Phi_{\\text{in}} < 0',
            memoryCue: 'Field lines emerging outward from a closed volume contribute positive flux (+); field lines entering inward contribute negative flux (-).',
            trapNote: 'If equal numbers of field lines enter and exit a closed box, the net flux is strictly zero, even if E inside is huge.'
          }
        ],
        detail: {
          keyIdea:
            'Electric flux Φ_E quantifies the total number of electric field lines crossing a specified surface. For a flat planar area A in a uniform field E, Φ_E = E · A = E A cos θ, where θ is the angle between the electric field vector and the area vector (the surface normal n̂). For an arbitrary curved surface in a non-uniform field, flux is defined by the surface integral: Φ_E = ∫ E · dA. Electric flux is a scalar quantity with SI units of N·m²/C or Volt·meters (V·m) and dimensions [M L³ T⁻³ A⁻¹]. For closed surfaces, the outward normal is taken as positive.',
          formula: '\\Phi_E = \\iint_S \\vec{E} \\cdot d\\vec{A} = \\iint_S E \\cos\\theta\\,dA',
          formulaLabel: 'General Electric Flux Surface Integral',
          example:
            'A flat circular disc of radius r = 10 cm sits in a uniform field E = 5 × 10³ N/C with its plane making an angle of 30° with the field. The angle between E and the normal n̂ is θ = 90° - 30° = 60°. Thus Φ = EA cos(60°) = (5000)(π × 0.1²)(0.5) ≈ 78.5 N·m²/C.',
          examTrap:
            'Watch out for question phrasing! "The field is inclined at 30° to the surface" means θ = 60° (use cos 60° = 0.5). "The field is at 30° to the normal" means θ = 30° (use cos 30° = √3/2).',
          recallQuestion:
            'What is the net electric flux through a closed cylinder placed in a uniform electric field parallel to its axis?',
          recallAnswer:
            'Zero. The flux entering the flat left cap is -EA, the flux exiting the flat right cap is +EA, and the flux through the curved side is zero (E ⟂ dA). Net flux = -EA + EA + 0 = 0.',
          isHighYield: true
        }
      },
      {
        id: 'c_flux_cube_corner_traps',
        code: 'FLX.02',
        title: 'Symmetric Flux Calculations & Cube Corner Problems',
        shortCue: 'Charge q at center of cube: q/ε₀ total, q/(6ε₀) per face; charge at corner: q/(8ε₀) through entire cube, q/(24ε₀) per non-adjacent face',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'By assembling symmetric arrays of imaginary cubes, flux through individual faces can be computed cleanly without performing complex surface integrals. (1) Charge q at center of cube: total flux is q/ε_0, so flux through each of the 6 symmetric faces is q/(6ε_0). (2) Charge q at the center of one face: surround it with 2 identical cubes (total flux q/ε_0), so flux through the original cube is q/(2ε_0). (3) Charge q at a corner of a cube: 8 identical cubes sharing that corner are required to enclose the charge completely. Total flux through one cube is q/(8ε_0). The three faces intersecting that corner have E parallel to their surfaces (E · dA = 0), so the remaining 3 opposite faces each receive exactly (1/3) × [q/(8ε_0)] = q/(24ε_0).',
          formula: '\\Phi_{\\text{face, corner}} = \\frac{q}{24\\,\\varepsilon_0}',
          formulaLabel: 'Corner Charge Flux per Non-Adjacent Face',
          example:
            'A point charge q is placed at one vertex of a cube of side a. The flux passing through each of the three faces meeting at that vertex is exactly ZERO, while the flux through each of the three distant opposite faces is q/(24ε_0).',
          examTrap:
            'Never divide by 6 when the charge is at a corner! The three faces touching the corner have zero flux because field lines skim along them without piercing them.',
          recallQuestion:
            'A point charge +q is located at the center of a cubical Gaussian surface. What is the flux through one of its six faces?',
          recallAnswer:
            'Φ_face = q / (6ε_0), by 6-fold cubic symmetry.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Electric Dipole & Dipole Fields ─────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Electric Dipole & Dipole Fields',
    shortTitle: 'Electric Dipole',
    conceptCue: 'Dipole moment p = q(2a), axial field E_ax ≈ 2kp/r³, equatorial field E_eq ≈ -kp/r³, 2:1 ratio, and 1/r³ falloff',
    color: 'violet',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'Field Interaction',
      description: 'Placing this dipole in an external field generates a mechanical couple and electrostatic potential energy'
    },
    concepts: [
      {
        id: 'c_dipole_field_derivations',
        code: 'DIP.01',
        title: 'Axial & Equatorial Dipole Field Derivations',
        shortCue: 'Far field (r >> a): E_axial ≈ 2kp/r³ (along p); E_equatorial ≈ -kp/r³ (anti-parallel to p); ratio is exactly 2:1',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_axial_field_derivation',
            name: 'Axial Field Formula',
            symbol: 'E_axial',
            formulaLatex: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2} \\xrightarrow{r \\gg a} \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}',
            memoryCue: 'E_axial points in the SAME direction as the dipole moment vector p (from -q to +q).',
            trapNote: 'Notice the distance dependence: dipole fields decay as 1/r³ (much faster than a point charge 1/r²) because opposite charges cancel from afar.'
          },
          {
            id: 'b_equatorial_field_derivation',
            name: 'Equatorial Field Formula',
            symbol: 'E_eq',
            formulaLatex: '\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{(r^2 + a^2)^{3/2}}\\,\\hat{p} \\xrightarrow{r \\gg a} -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}\\,\\hat{p}',
            memoryCue: 'E_eq points OPPOSITE to dipole moment vector p (antiparallel). Its magnitude is exactly HALF of the axial field at the same distance.',
            trapNote: 'Always remember the negative sign in vector form: E⃗_eq = -kp/r³ p̂.'
          }
        ],
        detail: {
          keyIdea:
            'An electric dipole consists of a pair of equal and opposite point charges (+q and -q) separated by a small distance 2a. The electric dipole moment vector is defined as p = q(2a), pointing by convention from negative charge -q to positive charge +q (SI units: C·m). For far-field points (r >> a): (1) On the axial line: E_axial = (1/4πε_0)(2p/r³) p̂, pointing parallel to p; (2) On the equatorial line (perpendicular bisector): E_eq = -(1/4πε_0)(p/r³) p̂, pointing antiparallel to p. At any arbitrary point (r, θ): E = (kp/r³) √(1 + 3 cos² θ), inclined at angle α where tan α = (1/2) tan θ. Both fields decay as 1/r³.',
          formula: 'E_{\\text{gen}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}\\sqrt{1 + 3\\cos^2\\theta}',
          formulaLabel: 'General Dipole Field at Point (r, θ)',
          example:
            'At distance r = 10 cm from a short dipole of moment p = 4 × 10⁻¹⁰ C·m, E_axial = (9×10⁹)(2 × 4×10⁻¹⁰)/(0.1)³ = 7200 N/C. At the same distance on the equatorial line, E_eq = 3600 N/C (exactly half).',
          examTrap:
            'Do not use the short dipole approximation (1/r³) if r is comparable to a! If r = 2a, you MUST use the exact formula E_axial = 2kpr / (r² - a²)².',
          recallQuestion:
            'What is the ratio of electric field intensity at an axial point to that at an equatorial point at the same large distance from a short dipole?',
          recallAnswer:
            '2 : 1 (E_axial = 2 E_eq in magnitude; vectors point in opposite directions relative to p).',
          isHighYield: true,
          specialType: 'dipole_geometry'
        }
      },
      {
        id: 'c_dipole_molecular_types',
        code: 'DIP.02',
        title: 'Polar vs Non-Polar Molecules & Induced Dipoles',
        shortCue: 'Polar molecules (H₂O, HCl) have permanent dipoles; non-polar molecules (CO₂, CH₄) develop induced dipoles in external E',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea:
            'In non-polar molecules (e.g. H₂, N₂, O₂, CO₂, CH₄), the centers of positive charge and negative charge coincide in the absence of an external field, so their permanent dipole moment is zero (p = 0). When subjected to an external electric field E, charges displace oppositely, inducing a dipole moment p_ind = α E (where α is molecular polarizability). In polar molecules (e.g. H₂O, HCl, NH₃), asymmetric molecular geometry produces a permanent intrinsic dipole moment (water has p ≈ 6.2 × 10⁻³⁰ C·m).',
          formulaLabel: 'Induced Dipole Relation',
          example:
            'Microwave ovens operate at 2.45 GHz, rapidly flipping the external electric field to exert oscillating torque on polar water molecules in food, generating thermal heat via friction.',
          examTrap:
            'CO₂ has two polar C=O bonds, but because the molecule is linear (O=C=O), the two bond dipole vectors cancel vectorially (p_net = 0), making CO₂ completely non-polar.',
          recallQuestion:
            'Why is carbon dioxide (CO₂) non-polar while water (H₂O) is strongly polar?',
          recallAnswer:
            'CO₂ is linear (O=C=O) with bond dipoles pointing in exactly opposite directions and cancelling to zero. H₂O has a bent V-shape (angle 104.5°), so its two O-H bond dipoles add vectorially to a strong net dipole moment.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 09: Dipole in a Uniform External Field ──────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Dipole in a Uniform External Field',
    shortTitle: 'Dipole in Field',
    conceptCue: 'Zero net force F_net = 0, restoring torque τ = p × E, potential energy U = -p · E, and stable/unstable equilibrium',
    color: 'amber',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm10',
      label: 'Continuum Generalization',
      description: 'Summing dipole and point charge fields continuously across volume, surface, or line elements yields continuous distributions'
    },
    concepts: [
      {
        id: 'c_dipole_torque_energy',
        code: 'TOR.01',
        title: 'Torque, Couple & Electrostatic Potential Energy',
        shortCue: 'F_net = 0, τ = p × E = pE sin θ; U = -p · E = -pE cos θ; stable at θ = 0°, unstable at θ = 180°',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_torque_couple_formula',
            name: 'Restoring Torque',
            symbol: 'τ = p × E',
            formulaLatex: '\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\quad \\tau = pE\\sin\\theta',
            memoryCue: 'The torque always acts to rotate the dipole moment vector p into alignment with the external field vector E.',
            trapNote: 'In a UNIFORM field, F_net = 0 (no translational acceleration). In a NON-UNIFORM field, both net force F = (p · ∇)E and net torque act simultaneously!'
          },
          {
            id: 'b_potential_energy_well',
            name: 'Potential Energy States',
            symbol: 'U = -p · E',
            formulaLatex: 'U(\\theta) = -\\vec{p} \\cdot \\vec{E} = -pE\\cos\\theta',
            memoryCue: 'θ = 0° (aligned with E): U = -pE (minimum, STABLE). θ = 180° (opposed to E): U = +pE (maximum, UNSTABLE). θ = 90°: U = 0, τ = pE (maximum torque).',
            trapNote: 'Work done by external agent to rotate dipole from θ₁ to θ₂ is W = U(θ₂) - U(θ₁) = pE(cos θ₁ - cos θ₂).'
          }
        ],
        detail: {
          keyIdea:
            'When an electric dipole is placed in a uniform electric field E: (1) The force on +q is +qE and on -q is -qE; because they are equal and opposite, the net translational force is identically zero: F_net = 0. (2) Because the two equal forces do not share the same line of action, they form a couple that produces a mechanical torque: τ = p × E, of magnitude τ = p E sin θ. (3) The electrostatic potential energy stored in the dipole orientation is U = -p · E = -pE cos θ. At θ = 0°, the dipole is in stable equilibrium (minimum energy -pE, torque zero). At θ = 180°, it is in unstable equilibrium (maximum energy +pE, torque zero).',
          formula: 'W_{\\theta_1 \\to \\theta_2} = pE(\\cos\\theta_1 - \\cos\\theta_2)',
          formulaLabel: 'Work Done Rotating Dipole',
          example:
            'An electric dipole of moment p = 5 × 10⁻³⁰ C·m is placed in a uniform field E = 10⁵ N/C at 30° to the field. The torque is τ = pE sin 30° = (5×10⁻³⁰)(10⁵)(0.5) = 2.5 × 10⁻²⁵ N·m. The work required to rotate it from θ = 0° to θ = 180° is W = 2pE = 1.0 × 10⁻²⁴ J.',
          examTrap:
            'A combed plastic rod attracts uncharged bits of paper. Why? The non-uniform field induces dipoles in paper molecules, and because the near side is closer to the comb, the attractive force exceeds the repulsive force, giving a net attractive force (F_net ≠ 0 in non-uniform E)!',
          recallQuestion:
            'How much work must an external agent perform to turn an electric dipole from its stable equilibrium orientation to its unstable equilibrium orientation in a uniform field?',
          recallAnswer:
            'W = U(180°) - U(0°) = (+pE) - (-pE) = 2pE.',
          isHighYield: true,
          specialType: 'dipole_torque_energy'
        }
      },
      {
        id: 'c_dipole_shm_oscillations',
        code: 'TOR.02',
        title: 'Small-Angle Dipole Oscillations & Angular SHM',
        shortCue: 'For small perturbations θ << 1, restoring torque τ = -pE θ produces angular SHM with period T = 2π √(I / pE)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When a dipole of moment of inertia I is displaced by a small angle θ from its stable equilibrium position (θ = 0°), the restoring torque is τ = -pE sin θ ≈ -pE θ. Setting τ = I α = I (d²θ/dt²) yields the standard differential equation for angular simple harmonic motion: d²θ/dt² + (pE / I) θ = 0. The angular frequency of oscillation is ω = √(pE / I), and the period of oscillation is T = 2π √(I / pE). Measuring this oscillation frequency provides an experimental technique to determine dipole moments.',
          formula: 'T = 2\\pi \\sqrt{\\frac{I}{pE}}',
          formulaLabel: 'Period of Small-Angle Dipole Oscillation',
          example:
            'If an electric field E is quadrupled, the oscillation frequency of the dipole doubles (f ∝ √E).',
          examTrap:
            'This simple harmonic motion occurs ONLY for small angular displacements (sin θ ≈ θ). For large amplitudes, the motion is periodic but non-harmonic.',
          recallQuestion:
            'What happens to the period of oscillation of an electric dipole in a uniform field if the field strength is increased by a factor of 4?',
          recallAnswer:
            'The period is halved: T ∝ 1/√E, so quadrupling E multiplies T by 1/√4 = 1/2.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 10: Continuous Charge Distributions ─────────────────────────── */
  {
    id: 'm10',
    moduleIndex: 9,
    moduleNumber: 10,
    streamId: 'stream_b',
    title: 'Continuous Charge Distributions',
    shortTitle: 'Continuous Charges',
    conceptCue: 'Linear λ, surface σ, and volume ρ charge densities; superposition integral E = ∫ (kdq/r²) r̂; and axial ring field',
    color: 'emerald',
    iconName: 'Globe',
    outgoingProposition: {
      targetModuleId: 'm11',
      label: 'Symmetry Simplification',
      description: 'Direct continuous integration is computationally tedious; Gauss’s law bypasses integration using geometric symmetry'
    },
    concepts: [
      {
        id: 'c_charge_density_definitions',
        code: 'CNT.01',
        title: 'Linear, Surface & Volume Charge Densities',
        shortCue: 'λ = dq/dL (C/m), σ = dq/dA (C/m²), ρ = dq/dV (C/m³); differential source elements for electrostatic integration',
        hasFormula: true,
        hasTrap: false,
        children: [
          {
            id: 'b_linear_density',
            name: 'Linear Charge Density',
            symbol: 'λ',
            formulaLatex: '\\lambda = \\frac{dq}{dL} \\quad [\\text{C/m}]',
            memoryCue: 'Applies to thin wires, charged rings, and straight filaments: dq = λ dL.',
            trapNote: 'If charge is non-uniform, λ(x) must be integrated: Q = ∫ λ(x) dx.'
          },
          {
            id: 'b_surface_density',
            name: 'Surface Charge Density',
            symbol: 'σ',
            formulaLatex: '\\sigma = \\frac{dq}{dA} \\quad [\\text{C/m}^2]',
            memoryCue: 'Applies to conducting sheets, capacitor plates, and spherical shells: dq = σ dA.',
            trapNote: 'For a conducting plate, charge resides on both surfaces (top and bottom).'
          },
          {
            id: 'b_volume_density',
            name: 'Volume Charge Density',
            symbol: 'ρ',
            formulaLatex: '\\rho = \\frac{dq}{dV} \\quad [\\text{C/m}^3]',
            memoryCue: 'Applies to solid dielectric non-conducting spheres and spatial charge clouds: dq = ρ dV.',
            trapNote: 'Inside a conductor in electrostatic equilibrium, ρ is always zero!'
          }
        ],
        detail: {
          keyIdea:
            'When macroscopic numbers of microscopic charges are spaced much closer than observational scales, charge is modeled as a continuous fluid. The three densities are: (1) Linear charge density: λ = dq/dL (SI units: C/m); (2) Surface charge density: σ = dq/dA (SI units: C/m²); (3) Volume charge density: ρ = dq/dV (SI units: C/m³). To compute the electric field of an arbitrary continuous distribution, divide the body into infinitesimal elements dq, write the Coulomb field dE = (1/4πε_0)(dq/r²) r̂, and integrate over the entire source domain: E = (1/4πε_0) ∫ (r̂/r²) dq.',
          formula: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\int \\frac{\\hat{r}_{\\text{sep}}}{r_{\\text{sep}}^2}\\,dq',
          formulaLabel: 'General Continuous Superposition Integral',
          example:
            'A uniformly charged circular wire of radius R and total charge Q has linear charge density λ = Q / (2πR).',
          examTrap:
            'Do not integrate vector dE components directly without decomposing into Cartesian axes (dE_x, dE_y, dE_z)! Perpendicular components often cancel by symmetry, drastically simplifying calculations.',
          recallQuestion:
            'What are the SI units of linear, surface, and volume charge density, respectively?',
          recallAnswer:
            'C/m (linear), C/m² (surface), and C/m³ (volume).',
          isHighYield: false
        }
      },
      {
        id: 'c_charged_ring_field',
        code: 'CNT.02',
        title: 'Electric Field of a Uniformly Charged Circular Ring',
        shortCue: 'On-axis field: E(x) = kQx / (x² + R²)^(3/2); zero at center x = 0; maximum at x = ±R / √2',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a circular ring of radius R carrying uniform charge Q, symmetry dictates that transverse field components perpendicular to the axis sum to zero in pairs. The axial field at distance x from the ring center is E_x = (1/4πε_0) [Q x / (x² + R²)^(3/2)]. Key properties: (1) At the center of the ring (x = 0), E = 0 by symmetry; (2) In the far field (x >> R), the expression reduces to E ≈ kQ/x², behaving identically to a point charge; (3) By setting dE/dx = 0, the electric field reaches its maximum magnitude at x = ± R / √2, where E_max = (1/4πε_0) [2Q / (3√3 R²)].',
          formula: 'E_x = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q\\,x}{(x^2 + R^2)^{3/2}}',
          formulaLabel: 'Axial Electric Field of Charged Ring',
          example:
            'A ring of radius R = 10 cm with charge Q = +2 μC produces zero field at its center. Its field reaches a maximum at x = 10 / √2 ≈ 7.07 cm along the axis.',
          examTrap:
            'A negative test charge -q placed at the center of a positively charged ring experiences an axial restoring force for small displacements x << R: F ≈ - (kQq / R³) x, executing SHM with frequency ω = √(kQq / mR³)!',
          recallQuestion:
            'At what axial distance from the center of a uniformly charged thin circular ring of radius R is the electric field intensity maximum?',
          recallAnswer:
            'x = ± R / √2 (or x = R / 1.414).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 11: Gauss’s Law of Electrostatics ───────────────────────────── */
  {
    id: 'm11',
    moduleIndex: 10,
    moduleNumber: 11,
    streamId: 'stream_b',
    title: 'Gauss’s Law of Electrostatics',
    shortTitle: 'Gauss’s Law',
    conceptCue: '∮ E · dA = q_enc / ε₀; proof from Coulomb’s law, shape/size independence, and external charge net zero flux',
    color: 'emerald',
    iconName: 'Maximize2',
    outgoingProposition: {
      targetModuleId: 'm12',
      label: 'Practical Calculation',
      description: 'Applying Gauss’s law across symmetric surfaces derives the canonical fields of lines, sheets, and spheres'
    },
    concepts: [
      {
        id: 'c_gauss_law_statement',
        code: 'GAU.01',
        title: 'Rigorous Statement & Derivation of Gauss’s Law',
        shortCue: 'Total electric flux through any closed surface equals net enclosed charge divided by ε₀: ∮ E · dA = q_enc / ε₀',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_spherical_proof',
            name: 'Concentric Sphere Derivation',
            symbol: '∮ E · dA',
            formulaLatex: '\\oint \\vec{E} \\cdot d\\vec{A} = E (4\\pi r^2) = \\left(\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\right)(4\\pi r^2) = \\frac{q}{\\varepsilon_0}',
            memoryCue: 'The 1/r² in Coulomb’s law cancels the r² in spherical surface area 4πr² exactly, making flux independent of radius!',
            trapNote: 'If Coulomb’s law were an inverse-cube law (1/r³), Gauss’s law would NOT hold. Gauss’s law is a direct mathematical consequence of the inverse-square law.'
          },
          {
            id: 'b_external_charge_invariance',
            name: 'External Charge Invariant',
            symbol: 'q_ext',
            formulaLatex: '\\Phi_{\\text{ext}} = 0',
            memoryCue: 'Any field line entering a closed volume from an outside charge MUST exit through the opposite side, contributing net zero flux.',
            trapNote: 'Crucial exam trap: In ∮ E · dA = q_enc / ε₀, the field E on the left side is the NET field produced by ALL charges (both inside and outside); only q_enc on the right side is restricted to internal charges!'
          }
        ],
        detail: {
          keyIdea:
            'Gauss’s law states that the net outward electric flux through any closed Gaussian surface in free space is equal to the net electric charge enclosed by the surface divided by ε_0: ∮ E · dA = Q_enc / ε_0. Key universal features: (1) Shape and Size Independence — whether the Gaussian surface is a sphere, cube, or irregular potato shape, the total flux depends solely on Q_enc; (2) Invariance Under Internal Position — moving the charge around inside the surface changes local E but leaves total flux unchanged; (3) External Charges — charges outside the surface create local electric fields on the surface, but contribute identically zero to the closed surface integral (net flux = 0). Gauss’s law is equivalent to Coulomb’s law plus superposition.',
          formula: '\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enclosed}}}{\\varepsilon_0}',
          formulaLabel: 'Gauss’s Law (Integral Form)',
          example:
            'A closed sphere encloses a +5 nC charge. The total flux is Φ = (5 × 10⁻⁹) / (8.854 × 10⁻¹²) ≈ 565 N·m²/C. If the sphere’s radius is doubled, the flux remains precisely 565 N·m²/C.',
          examTrap:
            'Students often think "E = 0 everywhere on the surface because net flux = 0." False! If a dipole is enclosed (q_enc = 0), net flux is zero, but E is non-zero at every point on the surface!',
          recallQuestion:
            'If the electric field at all points on a closed surface is zero, does the surface necessarily enclose zero net charge? What about the converse?',
          recallAnswer:
            'If E = 0 everywhere on the surface, then ∮ E · dA = 0, so q_enc is definitely zero. But the converse is FALSE: if q_enc = 0 (e.g. an enclosed dipole), E on the surface is generally NOT zero.',
          isHighYield: true,
          specialType: 'interactive_gauss_flux'
        }
      },
      {
        id: 'c_symmetry_requirements',
        code: 'GAU.02',
        title: 'Choosing Gaussian Surfaces: The Three Golden Symmetries',
        shortCue: 'Gauss’s law is always true, but only USEFUL for calculating E when spherical, cylindrical, or planar symmetry exists',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea:
            'While Gauss’s law is universally true for any closed surface, it can only be solved algebraically for E when the charge distribution possesses high geometric symmetry such that a Gaussian surface can be chosen satisfying: (1) E is constant in magnitude over all or parts of the surface where flux is non-zero (so E pulls outside the integral); (2) At every point, E is either strictly parallel to dA (E · dA = E dA) or strictly perpendicular to dA (E · dA = 0). The three canonical symmetries are: (1) Spherical symmetry (concentric sphere); (2) Cylindrical / Axial symmetry (coaxial cylinder); (3) Planar symmetry (Gaussian pillbox).',
          formulaLabel: 'Symmetry Condition for Solving E',
          example:
            'You cannot use Gauss’s law to easily calculate the electric field of an electric dipole, because a dipole lacks spherical or cylindrical symmetry, making |E| non-uniform across any simple closed surface.',
          examTrap:
            'Do not confuse "Gauss’s law is not valid" with "Gauss’s law cannot easily find E." Gauss’s law is ALWAYS 100% valid, but without symmetry, ∮ E · dA cannot be factored as E × Area.',
          recallQuestion:
            'Can Gauss’s law be used to calculate the electric field near a charged cube? Why or why not?',
          recallAnswer:
            'No. A cube lacks spherical, cylindrical, or planar symmetry, so no Gaussian surface exists over which |E| is constant and everywhere parallel or perpendicular to the normal.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 12: Applications of Gauss’s Law ─────────────────────────────── */
  {
    id: 'm12',
    moduleIndex: 11,
    moduleNumber: 12,
    streamId: 'stream_b',
    title: 'Applications of Gauss’s Law',
    shortTitle: 'Gauss Applications',
    conceptCue: 'Infinite wire E = λ/(2πε₀r), non-conducting sheet E = σ/(2ε₀), conducting boundary E = σ/ε₀, and spherical shell (E_in = 0, E_out = kq/r²)',
    color: 'emerald',
    iconName: 'Shield',
    concepts: [
      {
        id: 'c_gauss_canonical_applications',
        code: 'APP.01',
        title: 'Infinite Wire, Infinite Sheet & Conducting Boundary Fields',
        shortCue: 'Wire: E = λ/(2πε₀r) (1/r decay); Sheet: E = σ/(2ε₀) (independent of distance); Conductor: E = σ/ε₀',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'b_infinite_wire',
            name: 'Infinite Line Charge',
            symbol: 'E_line',
            formulaLatex: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
            memoryCue: 'Cylindrical Gaussian surface of radius r, length L: flux through curved area is E(2πrL) = λL/ε₀ ⇒ E = λ / (2πε₀r).',
            trapNote: 'Field falls off as 1/r, NOT 1/r²!'
          },
          {
            id: 'b_infinite_sheet',
            name: 'Infinite Planar Sheet',
            symbol: 'E_sheet',
            formulaLatex: 'E = \\frac{\\sigma}{2\\varepsilon_0}',
            memoryCue: 'Pillbox with two end caps of area A: flux through ends is 2EA = σA/ε₀ ⇒ E = σ / (2ε₀).',
            trapNote: 'Electric field is completely UNIFORM and independent of distance r from the sheet! True for non-conducting thin sheets.'
          },
          {
            id: 'b_conductor_boundary',
            name: 'Conducting Surface Boundary',
            symbol: 'E_cond',
            formulaLatex: 'E = \\frac{\\sigma}{\\varepsilon_0}',
            memoryCue: 'Pillbox with inner cap inside conductor (E = 0): flux through outer cap is EA = σA/ε₀ ⇒ E = σ / ε₀.',
            trapNote: 'Double the field of a non-conducting sheet because charge resides entirely on the outer surface with zero internal field!'
          }
        ],
        detail: {
          keyIdea:
            'By applying Gauss’s law to canonical symmetric geometries: (1) Infinitely long straight wire with uniform linear charge density λ: using a coaxial cylinder of radius r and length L, flux through flat ends is zero (E ⟂ dA), and flux through the curved mantle is E(2πrL) = λL/ε_0 ⇒ E = λ / (2πε_0 r) (falls as 1/r); (2) Infinite thin non-conducting plane sheet with surface charge density σ: using a cylindrical pillbox piercing the sheet with end caps of area A, flux through curved side is zero, and flux through both flat caps is 2EA = σA/ε_0 ⇒ E = σ / (2ε_0) (completely independent of distance); (3) Conducting surface: E_in = 0, so pillbox has only one active end cap: EA = σA/ε_0 ⇒ E = σ / ε_0.',
          formula: 'E_{\\text{wire}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\quad E_{\\text{cond}} = \\frac{\\sigma}{\\varepsilon_0}',
          formulaLabel: 'The Three Canonical Gauss Formulas',
          example:
            'Between two oppositely charged parallel conducting plates (densities +σ and -σ), the fields add constructively in the gap: E_gap = σ/(2ε_0) + σ/(2ε_0) = σ/ε_0, and cancel to zero outside the plates.',
          examTrap:
            'A charged metallic plate has TWO surfaces, each with charge density σ. Its external field is E = σ/ε_0. A thin plastic sheet has charge embedded through its thickness with a single density σ, giving E = σ/(2ε_0)!',
          recallQuestion:
            'How does the electric field intensity of an infinite plane sheet of charge vary with distance from the sheet?',
          recallAnswer:
            'It does not vary with distance at all: E = σ / (2ε_0) is completely uniform and distance-independent everywhere in front of the infinite sheet.',
          isHighYield: true,
          specialType: 'gauss_surfaces'
        }
      },
      {
        id: 'c_spherical_shell_solid_sphere',
        code: 'APP.02',
        title: 'Spherical Shell & Solid Uniform Sphere Fields',
        shortCue: 'Shell: E_in = 0, E_out = kq/r²; Solid dielectric sphere: E_in = (kQ/R³) r (linear growth), E_out = kQ/r²',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a thin spherical shell of radius R carrying total charge Q: (1) Outside (r ≥ R): Gaussian sphere of radius r encloses total charge Q, so E(4πr²) = Q/ε_0 ⇒ E = Q / (4πε_0 r²) = (1/4πε_0)(Q/r²), behaving as if all charge were concentrated at the center; (2) Inside (r < R): Gaussian sphere encloses zero charge (q_enc = 0), so E = 0 everywhere inside! For a uniformly charged non-conducting solid dielectric sphere of radius R with charge Q: (1) Outside (r ≥ R): E = kQ / r²; (2) Inside (r ≤ R): q_enc = Q(r/R)³, so E(4πr²) = [Q(r/R)³]/ε_0 ⇒ E = (kQ / R³) r. The field grows linearly from zero at center to maximum kQ/R² at surface, then decays as 1/r² outside.',
          formula: 'E_{\\text{solid, in}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q\\,r}{R^3} = \\frac{\\rho\\,r}{3\\,\\varepsilon_0}',
          formulaLabel: 'Internal Field of Uniform Solid Dielectric Sphere',
          example:
            'Inside a uniformly charged solid sphere of radius R = 10 cm, the electric field at r = 5 cm (halfway to surface) is exactly half of its surface field: E(r) = (1/2) E_surface.',
          examTrap:
            'For a conducting sphere, excess charge ALWAYS flows to the outer surface, making it behave identically to a spherical shell: E_inside is ALWAYS zero for any conductor!',
          recallQuestion:
            'Sketch the variation of electric field E with distance r from the center of a uniformly charged thin spherical shell of radius R.',
          recallAnswer:
            'E = 0 for r < R (flat zero line inside); jumps discontinuously to E = σ/ε_0 at r = R; then drops monotonically as 1/r² for r > R.',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── 16 Master Formulas ───────────────────────────────────────────────────── */

export const MASTER_FORMULAS: MasterFormulaItem[] = [
  {
    name: 'Quantization of Electric Charge',
    formulaLatex: 'q = \\pm n e \\quad (e = 1.602 \\times 10^{-19}\\text{ C})',
    condition: 'Any isolated free microscopic or macroscopic charge',
    notes: 'n is an integer; e is the invariant elementary charge.',
    category: 'Basic Properties'
  },
  {
    name: 'Coulomb’s Law (Scalar in Vacuum)',
    formulaLatex: 'F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2} = k_e\\frac{|q_1 q_2|}{r^2}',
    condition: 'Stationary point charges in vacuum or air',
    notes: 'k_e ≈ 8.988 × 10⁹ N·m²/C²; ε_0 = 8.854 × 10⁻¹² C²/(N·m²).',
    category: 'Coulomb Force'
  },
  {
    name: 'Coulomb’s Law (Vector Notation)',
    formulaLatex: '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\,\\hat{r}_{21} = -\\vec{F}_{21}',
    condition: 'Point charges with algebraic signs included',
    notes: 'Satisfies Newton’s third law; central conservative force.',
    category: 'Coulomb Force'
  },
  {
    name: 'Coulomb Force in Dielectric Medium',
    formulaLatex: 'F_{\\text{med}} = \\frac{F_{\\text{vac}}}{K} = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{|q_1 q_2|}{r^2}',
    condition: 'Homogeneous isotropic dielectric with relative permittivity K',
    notes: 'K ≥ 1 (Vacuum K = 1, Water K ≈ 80, Metal K = ∞).',
    category: 'Coulomb Force'
  },
  {
    name: 'Electric Field of Point Charge',
    formulaLatex: '\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\,\\hat{r}',
    condition: 'Isolated point charge Q in vacuum',
    notes: 'Radially outward for +q; radially inward for -q.',
    category: 'Electric Field'
  },
  {
    name: 'Force on Charge in Electric Field',
    formulaLatex: '\\vec{F} = q\\vec{E}, \\quad \\vec{a} = \\frac{q\\vec{E}}{m}',
    condition: 'Any point charge q placed in local field E',
    notes: 'Force is parallel to E for +q, antiparallel for -q.',
    category: 'Electric Field'
  },
  {
    name: 'Parabolic Deflection in Transverse Field',
    formulaLatex: 'y = \\frac{q E}{2 m v_0^2}\\,x^2',
    condition: 'Uniform transverse electric field, initial velocity v_0 along x',
    notes: 'Deflection y ∝ q/m (specific charge) for fixed v_0.',
    category: 'Electric Field'
  },
  {
    name: 'Electric Flux Surface Integral',
    formulaLatex: '\\Phi_E = \\iint_S \\vec{E} \\cdot d\\vec{A} = \\iint_S E\\cos\\theta\\,dA',
    condition: 'Any oriented surface S in electric field E',
    notes: 'SI unit: N·m²/C or V·m. For closed surfaces, dA points outward.',
    category: 'Electric Flux'
  },
  {
    name: 'Electric Dipole Moment Vector',
    formulaLatex: '\\vec{p} = q(2\\vec{a})',
    condition: 'Two equal and opposite charges ±q separated by distance 2a',
    notes: 'Direction is strictly from negative charge -q to positive charge +q.',
    category: 'Dipole'
  },
  {
    name: 'Dipole Field on Axial Line (Far-Field)',
    formulaLatex: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}',
    condition: 'Far field along dipole axis (r >> a)',
    notes: 'Points parallel to dipole moment vector p.',
    category: 'Dipole'
  },
  {
    name: 'Dipole Field on Equatorial Line (Far-Field)',
    formulaLatex: 'E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{(r^2 + a^2)^{3/2}} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}',
    condition: 'Far field along perpendicular bisector (r >> a)',
    notes: 'Vector points antiparallel to p. Magnitude is exactly half of axial.',
    category: 'Dipole'
  },
  {
    name: 'Torque on Dipole in Uniform Field',
    formulaLatex: '\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\quad \\tau = pE\\sin\\theta',
    condition: 'Dipole inclined at angle θ in uniform electric field E',
    notes: 'Net translational force is zero; couple tends to align p with E.',
    category: 'Dipole'
  },
  {
    name: 'Electrostatic Potential Energy of Dipole',
    formulaLatex: 'U = -\\vec{p} \\cdot \\vec{E} = -pE\\cos\\theta',
    condition: 'Dipole at angle θ with uniform electric field',
    notes: 'Stable minimum at θ = 0° (U = -pE); unstable maximum at θ = 180° (U = +pE).',
    category: 'Dipole'
  },
  {
    name: 'Gauss’s Law (Integral Form)',
    formulaLatex: '\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enclosed}}}{\\varepsilon_0}',
    condition: 'Any closed Gaussian surface S in free space',
    notes: 'Shape and size independent; external charges yield zero net flux.',
    category: 'Gauss’s Law'
  },
  {
    name: 'Field of Infinitely Long Straight Wire',
    formulaLatex: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
    condition: 'Uniform linear charge density λ, distance r from wire',
    notes: 'Decays as 1/r; cylindrical Gaussian surface.',
    category: 'Gauss Applications'
  },
  {
    name: 'Field of Infinite Non-conducting Sheet',
    formulaLatex: 'E = \\frac{\\sigma}{2\\varepsilon_0}',
    condition: 'Uniform surface charge density σ on infinite thin non-conducting plane',
    notes: 'Completely uniform and distance-independent; pillbox Gaussian surface.',
    category: 'Gauss Applications'
  }
];

/* ── 6 Scientific Cross-Concept Links ─────────────────────────────────────── */

export const CROSS_CONCEPT_LINKS: CrossConceptLink[] = [
  {
    id: 'link_coulomb_gravitation',
    sourceId: 'c_coulombs_law_vector',
    targetId: 'c_universal_gravitation',
    sourceModuleId: 'm3',
    targetModuleId: 'm0_gravitation',
    label: 'Inverse-Square Central Forces',
    relationship: 'Mathematical Iso-morphism & Force Ratio',
    significance:
      'Coulomb’s law F_e = kq₁q₂/r² mirrors Newton’s universal gravitation F_g = Gm₁m₂/r². However, for two protons, F_e / F_g ≈ 10³⁶. Electrostatics can repel; gravity is purely attractive.'
  },
  {
    id: 'link_field_projectile_kinematics',
    sourceId: 'c_charged_particle_trajectory',
    targetId: 'c_projectile_motion',
    sourceModuleId: 'm5',
    targetModuleId: 'm0_kinematics_2d',
    label: 'Parabolic Trajectory Mapping',
    relationship: 'Exact Kinematic Equivalence',
    significance:
      'A charged particle traversing a transverse uniform field experiences constant acceleration a_y = qE/m, tracing a parabolic path y = (qE/2mv₀²)x² identical to a projectile under gravity.'
  },
  {
    id: 'link_dipole_harmonic_oscillator',
    sourceId: 'c_dipole_shm_oscillations',
    targetId: 'c_shm_angular',
    sourceModuleId: 'm9',
    targetModuleId: 'm0_oscillations',
    label: 'Angular Restoring Harmonic Motion',
    relationship: 'Small-Angle Linearization',
    significance:
      'For small angular perturbations θ << 1, the restoring torque τ = -pE sin θ ≈ -pE θ produces angular SHM with period T = 2π √(I / pE), matching a physical pendulum.'
  },
  {
    id: 'link_conservative_field_work',
    sourceId: 'c_field_line_properties',
    targetId: 'c_work_energy_power',
    sourceModuleId: 'm6',
    targetModuleId: 'm0_work_energy',
    label: 'Curl-Free Conservative Work',
    relationship: 'Path Independence & ∮ E · dr = 0',
    significance:
      'Electrostatic field lines cannot form closed loops because electrostatics is conservative (∇ × E = 0), ensuring the work done moving between two points depends solely on endpoints.'
  },
  {
    id: 'link_gauss_to_potential_capacitance',
    sourceId: 'c_gauss_canonical_applications',
    targetId: 'c_potential_capacitance',
    sourceModuleId: 'm12',
    targetModuleId: 'm0_potential_cap',
    label: 'Direct Foundation of Capacitance',
    relationship: 'Field-to-Potential Integration',
    significance:
      'Gauss’s law gives the uniform gap field E = σ/ε₀ = Q/(ε₀A), directly yielding the potential difference V = Ed and standard parallel-plate capacitance C = Q/V = ε₀A/d.'
  },
  {
    id: 'link_gauss_electrostatics_vs_magnetism',
    sourceId: 'c_gauss_law_statement',
    targetId: 'c_gauss_magnetism',
    sourceModuleId: 'm11',
    targetModuleId: 'm0_magnetism',
    label: 'Monopole vs Monopole-Free Divergence',
    relationship: 'Maxwell’s Equations Comparison',
    significance:
      'Gauss’s law for electrostatics yields ∮ E · dA = q_enc / ε₀ because isolated electric charges exist. In contrast, Gauss’s law for magnetism states ∮ B · dA = 0 due to the absence of magnetic monopoles.'
  }
];

/* ── 5 Micro-Challenge Recall Items ───────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Coulomb Force Dielectric & Distance Scaling',
    topic: 'Coulomb’s Law Parametric Scaling',
    prompt:
      'Two point charges in vacuum experience a mutual electrostatic force F₀. If the separation distance r is halved (r/2) and the entire system is immersed in a dielectric medium of relative permittivity K = 4, what is the new electrostatic force in terms of F₀?',
    hint: 'Apply Coulomb’s law scaling: F ∝ 1 / (K · r²).',
    solution:
      'Using F = (1/K) · (k q₁q₂ / r²): when r becomes r/2, 1/r² increases by a factor of 4. Inserting dielectric K = 4 attenuates the force by a factor of 4. Therefore, F_new = (4 / 4) · F₀ = F₀. The new force is exactly equal to the initial force F₀!',
    conceptRef: 'c_coulombs_law_vector'
  },
  {
    id: 2,
    title: 'Dipole Axial vs Equatorial Field Ratio',
    topic: 'Electric Dipole Far-Field Geometry',
    prompt:
      'A short electric dipole has dipole moment p. At distance d along its axial line, the electric field magnitude is E₁. At the same distance d along its equatorial line, the electric field magnitude is E₂. What is the numerical ratio E₁ / E₂, and what is the angle between the two field vectors?',
    hint: 'Recall the far-field formulas E_axial = 2kp/r³ and E_eq = kp/r³.',
    solution:
      'Ratio of magnitudes: E₁ / E₂ = (2kp/d³) / (kp/d³) = 2 : 1. Vector directions: E_axial points in the same direction as p (angle 0° with p), while E_eq points antiparallel to p (angle 180° with p). Therefore, the angle between vector E₁ and vector E₂ is 180°!',
    conceptRef: 'c_dipole_field_derivations'
  },
  {
    id: 3,
    title: 'Electric Flux Through Cube with Corner Charge',
    topic: 'Gauss’s Law Cubic Symmetry',
    prompt:
      'A point charge +q is located at one of the eight corners of a cube of edge length a. What is the total electric flux escaping through the six faces of this specific cube, and what is the flux passing through each of the three faces that do not touch the charge?',
    hint: 'How many identical cubes sharing that corner are needed to enclose charge q symmetrically?',
    solution:
      'It takes 8 identical cubes sharing the corner to enclose charge q completely. By 8-fold symmetry, total flux through the cube is Φ_total = q / (8ε₀). For the 3 faces meeting at the corner, the electric field lines lie in the planes of the faces (E ⟂ n̂ ⇒ E · dA = 0), so their flux is 0. The remaining flux q/(8ε₀) passes symmetrically through the other 3 opposite faces. Thus, each non-adjacent face receives Φ_face = (1/3) · [q / (8ε₀)] = q / (24ε₀).',
    conceptRef: 'c_flux_cube_corner_traps'
  },
  {
    id: 4,
    title: 'Work Done Rotating a Dipole in Uniform Field',
    topic: 'Dipole Potential Energy & Equilibrium',
    prompt:
      'An electric dipole of moment p is placed in a uniform electric field E in its stable equilibrium orientation. How much external work is required to rotate the dipole by 180° into its unstable equilibrium position?',
    hint: 'Use work-energy relation W_ext = ΔU = U(180°) - U(0°).',
    solution:
      'Potential energy of dipole is U(θ) = -pE cos θ. In stable equilibrium (θ = 0°): U₁ = -pE cos 0° = -pE. In unstable equilibrium (θ = 180°): U₂ = -pE cos 180° = +pE. Work required by external agent is W_ext = U₂ - U₁ = (+pE) - (-pE) = 2pE.',
    conceptRef: 'c_dipole_torque_energy'
  },
  {
    id: 5,
    title: 'Electric Field of a Charged Spherical Shell',
    topic: 'Applications of Gauss’s Law',
    prompt:
      'A thin spherical shell of radius R carries a uniform positive charge Q. Compare the electric field at an internal point at distance r = R/2 with an external point at distance r = 2R.',
    hint: 'How much charge is enclosed inside the shell vs outside?',
    solution:
      'Inside the shell (r = R/2 < R): any concentric Gaussian surface of radius r < R encloses zero charge (q_enc = 0). By Gauss’s law, E_inside = 0! Outside the shell (r = 2R > R): a Gaussian surface encloses the entire charge Q. By Gauss’s law, E_outside = Q / (4πε₀ r²) = Q / [4πε₀ (2R)²] = (1/4) · (kQ / R²).',
    conceptRef: 'c_spherical_shell_solid_sphere'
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
