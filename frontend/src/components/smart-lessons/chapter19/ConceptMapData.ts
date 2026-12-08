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
      | 'bar_magnet_dipole'
      | 'gauss_law_magnetism'
      | 'magnetisation_permeability'
      | 'magnetic_materials_comparison'
      | 'hysteresis_loop';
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
  title: 'Stream A: The Macroscopic Bar Magnet, Dipole Fields & Gauss’s Law (M1 - M3)',
  description:
    'Continuous magnetic lines, pole cutting laws, axial vs equatorial 2:1 field ratios, torque τ = M x B, magnetic potential energy, and Gauss’s law ∮ B · dA = 0.',
  color: 'violet',
  accentHex: '#A855F7'
};

export const STREAM_B = {
  id: 'stream_b',
  title: 'Stream B: Magnetic Media, Susceptibility, Domains & Hysteresis (M4 - M6)',
  description:
    'Magnetisation M, magnetic intensity H, permeability B = μ₀(H+M), diamagnetism, paramagnetism (Curie law), ferromagnetism, Curie temperature, and B-H hysteresis loss.',
  color: 'amber',
  accentHex: '#F59E0B'
};

/* ── 6 Core Modules ───────────────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: The Bar Magnet and Magnetic Dipole ───────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'The Bar Magnet and Magnetic Dipole',
    shortTitle: 'Bar Magnet & Dipole',
    conceptCue: 'Magnetic dipole moment M = m · 2l, continuous closed loop field lines, cutting magnets along vs across length, and solenoid equivalence.',
    color: 'violet',
    iconName: 'Magnet',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'Field and Torque',
      description: 'The magnetic dipole moment governs the field produced and the mechanical torque experienced in external fields.'
    },
    concepts: [
      {
        id: 'c1-1',
        code: '19.1.1',
        title: 'Magnetic Dipole Moment & Magnet Cutting Transformations',
        shortCue: 'M = m · 2l; cutting perpendicular halves length; cutting parallel halves pole strength.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c1-1-a',
            name: 'Dipole Moment Definition',
            formulaLatex: '\\vec{M} = m(2\\vec{l})',
            memoryCue: 'm is pole strength (A·m); 2l is magnetic length (~0.84 × geometric length).'
          },
          {
            id: 'c1-1-b',
            name: 'Cutting Perpendicular to Length',
            formulaLatex: 'M_{\\text{new}} = m \\left(\\frac{2l}{2}\\right) = \\frac{M}{2}',
            memoryCue: 'Pole strength m unchanged; length is halved.'
          },
          {
            id: 'c1-1-c',
            name: 'Cutting Parallel to Length',
            formulaLatex: 'M_{\\text{new}} = \\left(\\frac{m}{2}\\right)(2l) = \\frac{M}{2}',
            memoryCue: 'Length unchanged; cross-sectional area and pole strength are halved.'
          }
        ],
        detail: {
          keyIdea:
            'A bar magnet behaves as a magnetic dipole with equal and opposite magnetic poles +m (North) and -m (South) separated by magnetic length 2l. Unlike electric field lines, magnetic field lines are continuous closed loops: directed from North to South outside the magnet, and from South to North inside the magnet.',
          formula: '\\vec{M} = m(2\\vec{l}) \\quad [\\text{A}\\cdot\\text{m}^2 \\text{ or J/T}], \\quad M_{\\text{cut}} = \\frac{M}{n}',
          formulaLabel: 'Magnetic Dipole Moment & Cutting Transformations',
          example:
            'A bar magnet of moment M is bent into a semicircle of radius R: original length L = 2l = π R. New distance between poles is 2R = 2L/π, so new magnetic moment is M_new = m(2R) = m(2L/π) = 2M/π ≈ 0.637 M.',
          examTrap:
            'Magnetic field lines NEVER cross, and they do NOT originate at poles! They pass continuously through the interior of the magnet from South to North. If broken, each piece spontaneously generates both a North and a South pole.',
          recallQuestion: 'If a bar magnet of magnetic moment M is cut into 4 identical pieces by slicing it both along its length and perpendicular to its length, what is the magnetic moment of each piece?',
          recallAnswer:
            'Each piece has half the length (l/2) and half the pole strength (m/2), so M_piece = (m/2)(2l/2) = M/4.',
          isHighYield: true,
          specialType: 'bar_magnet_dipole'
        }
      }
    ]
  },

  /* ── Module 02: Magnetic Field and Behaviour of a Bar Magnet ─────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Magnetic Field and Behaviour of a Bar Magnet',
    shortTitle: 'Dipole Field & Torque',
    conceptCue: 'Axial B = (μ₀/4π)(2M/r³), equatorial B = (μ₀/4π)(M/r³), torque τ = M x B, potential energy U = -M · B, and oscillation magnetometer.',
    color: 'violet',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'Zero Flux Principle',
      description: 'Integrating these dipole field lines over any closed surface leads to Gauss’s law for magnetism.'
    },
    concepts: [
      {
        id: 'c2-1',
        code: '19.2.1',
        title: 'Far-Field Dipole Formulas & 2:1 Axial/Equatorial Ratio',
        shortCue: 'B_axial = 2 B_eq = (μ₀/4π)(2M/r³); general field B(r, θ) = (μ₀/4π)(M/r³)√(1 + 3cos²θ).',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c2-1-a',
            name: 'Axial (End-on) Field',
            formulaLatex: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3}',
            memoryCue: 'Directed along the direction of vector M.'
          },
          {
            id: 'c2-1-b',
            name: 'Equatorial (Broadside-on) Field',
            formulaLatex: 'B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3}',
            memoryCue: 'Directed antiparallel to vector M; exactly half of axial field.'
          },
          {
            id: 'c2-1-c',
            name: 'General Arbitrary Point (r, θ)',
            formulaLatex: 'B(r, \\theta) = \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3}\\sqrt{1 + 3\\cos^2\\theta}, \\quad \\tan\\alpha = \\frac{1}{2}\\tan\\theta',
            memoryCue: 'θ is angle from dipole axis; α is angle between field vector and radial vector.'
          }
        ],
        detail: {
          keyIdea:
            'At distances large compared to the magnet’s length (r ≫ 2l), the field drops inversely with the cube of distance (1/r³). The axial field is exactly twice the equatorial field at the same distance, and points parallel to M, while the equatorial field points antiparallel to M.',
          formula: 'B_{\\text{axial}} = 2 B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3}, \\quad \\vec{\\tau} = \\vec{M} \\times \\vec{B}, \\quad U = -\\vec{M} \\cdot \\vec{B}',
          formulaLabel: 'Dipole Field, Torque and Potential Energy Equations',
          example:
            'At distance r = 10 cm, if B_axial = 40 μT, then B_eq at the same distance is exactly 20 μT.',
          examTrap:
            'Do NOT confuse dipole field dependence (B ∝ 1/r³) with straight wire field dependence (B ∝ 1/r) or point charge Coulomb field (E ∝ 1/r²)! Dipoles always fall off as 1/r³.',
          recallQuestion: 'What is the period of small angular oscillations T of a magnetic needle of moment of inertia I and dipole moment M in a uniform field B?',
          recallAnswer:
            'T = 2π √(I / (MB)). If B is quadrupled, frequency doubles.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Magnetism and Gauss’s Law ────────────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Magnetism and Gauss’s Law',
    shortTitle: 'Gauss’s Law (Magnetism)',
    conceptCue: '∮ B · dA = 0 identically, continuous magnetic loops, Maxwell’s ∇ · B = 0 equation, and non-existence of isolated magnetic monopoles.',
    color: 'violet',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'Media Response',
      description: 'Applying external magnetic fields to matter induces atomic alignment, leading to macroscopic magnetisation.'
    },
    concepts: [
      {
        id: 'c3-1',
        code: '19.3.1',
        title: 'Gauss’s Law for Magnetism & Monopole Absence',
        shortCue: '∮ B · dA = 0; ∇ · B = 0; every entering field line must leave the surface.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c3-1-a',
            name: 'Integral Statement',
            formulaLatex: '\\oint_S \\vec{B} \\cdot d\\vec{A} = 0',
            memoryCue: 'Net magnetic flux through ANY closed Gaussian surface is identically zero.'
          },
          {
            id: 'c3-1-b',
            name: 'Differential Maxwell Form',
            formulaLatex: '\\nabla \\cdot \\vec{B} = 0',
            memoryCue: 'The divergence of the magnetic B-field vanishes everywhere in the universe.'
          }
        ],
        detail: {
          keyIdea:
            'Gauss’s law for magnetism affirms that magnetic field lines have neither starting points (sources) nor ending points (sinks); they form continuous, unbroken closed loops. As a direct physical consequence, isolated magnetic poles (magnetic monopoles) do not exist in classical physics.',
          formula: '\\Phi_B = \\oint_S \\vec{B} \\cdot d\\vec{A} = 0 \\iff \\nabla \\cdot \\vec{B} = 0',
          formulaLabel: 'Gauss’s Law for Magnetism',
          example:
            'A sphere enclosing the North pole of a bar magnet has zero net magnetic flux: the flux leaving through the North pole in space is precisely balanced by the flux entering the sphere through the body of the magnet.',
          examTrap:
            'Net magnetic flux through a CLOSED surface is always zero, but magnetic flux through an OPEN surface (such as a loop coil, Φ = B · A) is generally NON-ZERO and produces electromagnetic induction (Faraday’s law)!',
          recallQuestion: 'What fundamental physical property of magnetism is expressed by Gauss’s law ∮ B · dA = 0?',
          recallAnswer:
            'It states that isolated magnetic monopoles do not exist and that magnetic field lines form continuous closed loops.',
          isHighYield: true,
          specialType: 'gauss_law_magnetism'
        }
      }
    ]
  },

  /* ── Module 04: Magnetisation and Magnetic Intensity ─────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: 'Magnetisation and Magnetic Intensity',
    shortTitle: 'Magnetisation & Intensity',
    conceptCue: 'Magnetisation M = m_net/V, auxiliary intensity H = B/μ₀ - M, total field B = μ₀(H + M) = μ_r μ₀ H, and susceptibility χ_m = μ_r - 1.',
    color: 'amber',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'Material Classification',
      description: 'The sign and magnitude of magnetic susceptibility χ_m uniquely classify all materials into dia, para, or ferro.'
    },
    concepts: [
      {
        id: 'c4-1',
        code: '19.4.1',
        title: 'Field Vectors B, H, M & Magnetic Susceptibility',
        shortCue: 'B = μ₀(H + M); M = χ_m H; μ_r = 1 + χ_m; B = μ_r μ₀ H.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c4-1-a',
            name: 'Magnetisation Vector M',
            formulaLatex: '\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V}',
            memoryCue: 'Net magnetic dipole moment per unit volume of material; unit A/m.'
          },
          {
            id: 'c4-1-b',
            name: 'Magnetic Intensity H',
            formulaLatex: '\\vec{H} = \\frac{\\vec{B}}{\\mu_0} - \\vec{M} = n I',
            memoryCue: 'External driving field due solely to external macro currents; unit A/m.'
          },
          {
            id: 'c4-1-c',
            name: 'Constitutive Relations',
            formulaLatex: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_r \\mu_0 \\vec{H}, \\quad \\mu_r = 1 + \\chi_m',
            memoryCue: 'χ_m is dimensionless magnetic susceptibility; μ_r is relative permeability.'
          }
        ],
        detail: {
          keyIdea:
            'When a magnetic material is placed inside a magnetising field H, its atomic dipoles align, creating a net dipole moment per unit volume called Magnetisation M. The total internal magnetic field B is the vector sum of the external field (μ₀ H) and the material’s internal response (μ₀ M).',
          formula: '\\vec{M} = \\chi_m \\vec{H}, \\quad \\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = (1 + \\chi_m)\\mu_0 \\vec{H} = \\mu_r \\mu_0 \\vec{H}',
          formulaLabel: 'Fundamental Magnetisation and Permeability Equations',
          example:
            'If an iron core has susceptibility χ_m = 599, its relative permeability is μ_r = 1 + 599 = 600. The magnetic field inside the core is 600 times stronger than in vacuum for the same current.',
          examTrap:
            'Notice the units! Both H and M have units of Amperes per meter (A/m). But B has units of Tesla (T). Do not confuse H with B! B = μ₀ H in vacuum.',
          recallQuestion: 'What is the relation between relative permeability μ_r and magnetic susceptibility χ_m?',
          recallAnswer: 'μ_r = 1 + χ_m.',
          isHighYield: true,
          specialType: 'magnetisation_permeability'
        }
      }
    ]
  },

  /* ── Module 05: Magnetic Properties of Materials ─────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Magnetic Properties of Materials',
    shortTitle: 'Magnetic Materials',
    conceptCue: 'Classification into Diamagnetic (χ < 0), Paramagnetic (χ > 0 small, Curie’s Law χ = C/T), and Ferromagnetic (χ ≫ 1, Curie-Weiss law).',
    color: 'amber',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'Hysteresis & Memory',
      description: 'Ferromagnets exhibit domain memory leading to multi-valued B-H hysteresis loops.'
    },
    concepts: [
      {
        id: 'c5-1',
        code: '19.5.1',
        title: 'Dia, Para & Ferromagnetism & Curie’s Law',
        shortCue: 'Dia: χ < 0, repelled; Para: χ = C/T > 0, feebly attracted; Ferro: χ ≫ 1, strongly attracted.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c5-1-a',
            name: 'Diamagnetism (Paired Electrons)',
            formulaLatex: '\\chi_m < 0 \\quad (-10^{-5} \\le \\chi_m < 0), \\quad \\mu_r < 1',
            memoryCue: 'Induced dipoles oppose applied field by Lenz’s law; independent of temperature!'
          },
          {
            id: 'c5-1-b',
            name: 'Paramagnetism (Curie’s Law)',
            formulaLatex: '\\chi_m = \\frac{C}{T} > 0, \\quad M = \\frac{C B_0}{T}',
            memoryCue: 'Permanent atomic dipoles aligned against thermal agitation; χ inversely proportional to T.'
          },
          {
            id: 'c5-1-c',
            name: 'Ferromagnetism (Curie-Weiss Law above T_c)',
            formulaLatex: '\\chi_m = \\frac{C}{T - T_c} \\quad (T > T_c)',
            memoryCue: 'Above Curie temperature T_c, ferromagnetic domain coupling breaks down into a paramagnet.'
          }
        ],
        detail: {
          keyIdea:
            'Materials respond differently to magnetic fields: (1) Diamagnets (bismuth, copper, water) have zero permanent atomic dipole moment; applied fields induce opposing dipoles, so they move from stronger to weaker fields. (2) Paramagnets (aluminum, oxygen) have permanent dipoles aligned weakly by B, moving toward stronger fields. (3) Ferromagnets (iron, cobalt, nickel) possess spontaneous exchange-coupled domains.',
          formula: '\\chi_{\\text{para}} = \\frac{C}{T}, \\quad \\chi_{\\text{ferro}} = \\frac{C}{T - T_c} \\quad (T > T_c), \\quad \\chi_{\\text{dia}} = \\text{const } (< 0)',
          formulaLabel: 'Curie and Curie-Weiss Temperature Laws',
          example:
            'For iron, T_c = 1043 K (770 °C). At 1100 K, iron is paramagnetic with susceptibility χ = C / (1100 - 1043).',
          examTrap:
            'Diamagnetic susceptibility is STRICTLY INDEPENDENT OF TEMPERATURE! Only paramagnetic (χ ∝ 1/T) and ferromagnetic (χ ∝ 1/(T - T_c)) susceptibilities vary with temperature.',
          recallQuestion: 'What happens to a ferromagnetic material when it is heated above its Curie temperature T_c?',
          recallAnswer:
            'It loses its spontaneous domain alignment and undergoes a phase transition to become a simple paramagnetic material.',
          isHighYield: true,
          specialType: 'magnetic_materials_comparison'
        }
      }
    ]
  },

  /* ── Module 06: Magnetic Domains, Hysteresis and Applications ────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Magnetic Domains, Hysteresis and Applications',
    shortTitle: 'Domains & Hysteresis',
    conceptCue: 'B–H hysteresis loop, retentivity (remanence B_r), coercivity H_c, loop area energy loss, soft iron vs hard steel core selection.',
    color: 'amber',
    iconName: 'Flame',
    concepts: [
      {
        id: 'c6-1',
        code: '19.6.1',
        title: 'Hysteresis Loop & Material Selection: Soft Iron vs Steel',
        shortCue: 'Retentivity B_r; Coercivity H_c; loop area = cycle energy loss; soft iron for transformers, steel for permanent magnets.',
        hasFormula: true,
        hasTrap: true,
        children: [
          {
            id: 'c6-1-a',
            name: 'Retentivity (Remanence B_r)',
            formulaLatex: 'B_r = B \\big|_{H = 0}',
            memoryCue: 'Residual magnetic field remaining inside material when external field is removed.'
          },
          {
            id: 'c6-1-b',
            name: 'Coercivity (Coercive Force H_c)',
            formulaLatex: 'H_c = |H| \\big|_{B = 0}',
            memoryCue: 'Reverse magnetising field required to completely demagnetize the material.'
          },
          {
            id: 'c6-1-c',
            name: 'Hysteresis Energy Loss per Cycle',
            formulaLatex: '\\frac{W_{\\text{loss}}}{\\text{Volume}} = \\oint H\\,dB = \\text{Area of } B\\text{--}H \\text{ Loop}',
            memoryCue: 'Thermal energy dissipated per unit volume in one full cycle of AC magnetisation.'
          }
        ],
        detail: {
          keyIdea:
            'Hysteresis represents the lagging of magnetic induction B behind magnetic intensity H. When H cycles, B traces a closed loop. Soft iron has high permeability, high retentivity, low coercivity, and a very small loop area, making it ideal for transformer cores and electromagnets. Steel / Alnico has high coercivity and a broad loop, making it ideal for permanent magnets.',
          formula: 'W_{\\text{loss}} = V \\cdot f \\cdot t \\cdot (\\text{Loop Area}) \\quad [\\text{Joules}]',
          formulaLabel: 'Hysteresis Loop Energy Dissipation',
          example:
            'Transformer cores operate at 50 Hz. If loop area is 200 J/m³, a 0.01 m³ core dissipates P = 200 × 50 × 0.01 = 100 Watts as heat.',
          examTrap:
            'Soft iron actually has HIGHER retentivity than steel! But steel is preferred for permanent magnets because of its much HIGHER COERCIVITY (H_c), which prevents accidental demagnetization by stray fields or heat.',
          recallQuestion: 'Why is soft iron preferred for transformer cores over steel even though both are ferromagnetic?',
          recallAnswer:
            'Soft iron has a very narrow B–H hysteresis loop with low coercivity, minimizing AC cycle heat dissipation, and high permeability to channel flux efficiently.',
          isHighYield: true,
          specialType: 'hysteresis_loop'
        }
      }
    ]
  }
];

/* ── 12 Master Formulas for Magnetism and Matter ──────────────────────────── */

export const MASTER_FORMULAS: MasterFormulaItem[] = [
  {
    name: 'Magnetic Dipole Moment of Bar Magnet',
    formulaLatex: '\\vec{M} = m(2\\vec{l})',
    condition: 'Bar magnet of pole strength m and magnetic separation 2l',
    notes: 'Magnetic length is approximately 0.84 times geometric length; unit A·m² or J/T.',
    category: 'Dipole'
  },
  {
    name: 'Axial Magnetic Field of Short Dipole',
    formulaLatex: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3}',
    condition: 'Axial distance r ≫ 2l from center of dipole',
    notes: 'Points along vector M; exactly twice the equatorial field at the same distance.',
    category: 'Dipole'
  },
  {
    name: 'Equatorial Magnetic Field of Short Dipole',
    formulaLatex: 'B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3}',
    condition: 'Equatorial distance r ≫ 2l from center of dipole',
    notes: 'Points antiparallel to vector M; B_axial = 2 B_eq.',
    category: 'Dipole'
  },
  {
    name: 'General Point Dipole Field',
    formulaLatex: 'B(r, \\theta) = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}\\sqrt{1 + 3\\cos^2\\theta}, \\quad \\tan\\alpha = \\frac{1}{2}\\tan\\theta',
    condition: 'Arbitrary point at coordinates (r, θ) from dipole center',
    notes: 'θ is angle with dipole axis; α is angle between field vector and radial vector.',
    category: 'Dipole'
  },
  {
    name: 'Torque and Potential Energy on Magnetic Dipole',
    formulaLatex: '\\vec{\\tau} = \\vec{M} \\times \\vec{B}, \\quad U = -\\vec{M} \\cdot \\vec{B} = -M B \\cos\\theta',
    condition: 'Dipole M in uniform external magnetic field B',
    notes: 'Stable equilibrium at θ = 0° (U = -MB); unstable equilibrium at θ = 180° (U = +MB).',
    category: 'Dipole'
  },
  {
    name: 'Oscillation Magnetometer Time Period',
    formulaLatex: 'T = 2\\pi \\sqrt{\\frac{I}{M B_H}}',
    condition: 'Small angular oscillations in horizontal Earth field B_H',
    notes: 'I is moment of inertia; M is magnetic dipole moment.',
    category: 'Dipole'
  },
  {
    name: 'Gauss’s Law for Magnetism',
    formulaLatex: '\\oint_S \\vec{B} \\cdot d\\vec{A} = 0 \\iff \\nabla \\cdot \\vec{B} = 0',
    condition: 'Any closed Gaussian surface S',
    notes: 'Net magnetic flux is identically zero; isolated magnetic monopoles do not exist.',
    category: 'Gauss'
  },
  {
    name: 'Constitutive Relations in Magnetic Media',
    formulaLatex: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_r \\mu_0 \\vec{H}, \\quad \\vec{M} = \\chi_m \\vec{H}',
    condition: 'Isotropic, homogeneous magnetic medium',
    notes: 'H is magnetic intensity (A/m); M is magnetisation (A/m); B is in Tesla.',
    category: 'Media'
  },
  {
    name: 'Relative Permeability & Susceptibility',
    formulaLatex: '\\mu_r = 1 + \\chi_m, \\quad \\mu = \\mu_r \\mu_0',
    condition: 'Linear magnetic response regime',
    notes: 'χ_m is dimensionless; μ_r < 1 for diamagnets; μ_r > 1 for paramagnets; μ_r ≫ 1 for ferromagnets.',
    category: 'Media'
  },
  {
    name: 'Curie’s Law for Paramagnetic Materials',
    formulaLatex: '\\chi_m = \\frac{C}{T}, \\quad M = \\frac{C B_0}{T}',
    condition: 'Paramagnetic material below saturation threshold',
    notes: 'C is Curie constant; T is absolute temperature in Kelvin.',
    category: 'Materials'
  },
  {
    name: 'Curie–Weiss Law for Ferromagnetic Materials',
    formulaLatex: '\\chi_m = \\frac{C}{T - T_c} \\quad (T > T_c)',
    condition: 'Ferromagnetic substance heated above Curie temperature T_c',
    notes: 'Material behaves as a paramagnet when thermal agitation overcomes domain coupling.',
    category: 'Materials'
  },
  {
    name: 'Hysteresis Energy Loss per Unit Volume',
    formulaLatex: '\\frac{W_{\\text{loss}}}{\\text{Volume}} = \\oint H\\,dB = \\text{Area of } B\\text{--}H \\text{ Loop}',
    condition: 'One complete cycle of AC magnetisation',
    notes: 'Total power loss P = V · f · (Loop Area); small loop for soft iron minimizes heat.',
    category: 'Hysteresis'
  }
];

/* ── 6 Cross-Concept Scientific Bridges ──────────────────────────────────── */

export const CROSS_CONCEPT_LINKS: CrossConceptLink[] = [
  {
    id: 'link-1',
    sourceId: 'c1-1',
    targetId: 'c4-1',
    sourceModuleId: 'm1',
    targetModuleId: 'm4',
    label: 'Macroscopic Magnet ⟹ Microscopic Domain Sum',
    relationship: 'Dipole Superposition ⟹ Magnetisation Vector',
    significance:
      'The macroscopic dipole moment M of a bar magnet is the volume integral of local atomic magnetisation M_net = ∫ M dV throughout all aligned Weiss domains.'
  },
  {
    id: 'link-2',
    sourceId: 'c2-1',
    targetId: 'c1-1',
    sourceModuleId: 'm2',
    targetModuleId: 'm1',
    label: 'Axial/Equatorial Ratio ⟹ Dipole Singularity',
    relationship: 'Far-Field Invariance ⟹ Universal 2:1 Ratio',
    significance:
      'The 2:1 ratio between axial and equatorial fields B_axial / B_eq = 2 is an exact mathematical signature shared by all electric and magnetic dipoles.'
  },
  {
    id: 'link-3',
    sourceId: 'c3-1',
    targetId: 'c1-1',
    sourceModuleId: 'm3',
    targetModuleId: 'm1',
    label: 'Gauss’s Law ⟹ Continuous Field Lines',
    relationship: 'Zero Divergence ⟹ Closed Trajectories',
    significance:
      'Because ∮ B · dA = 0, magnetic field lines cannot terminate on magnetic charges; they pass continuously through the interior of the bar magnet from South to North.'
  },
  {
    id: 'link-4',
    sourceId: 'c4-1',
    targetId: 'c5-1',
    sourceModuleId: 'm4',
    targetModuleId: 'm5',
    label: 'Susceptibility χ_m ⟹ Material Classification',
    relationship: 'Sign of Response ⟹ Quantum Material Class',
    significance:
      'The sign of susceptibility χ_m differentiates materials: Lenz-orbital induction makes χ < 0 (Diamagnetism), while uncompensated spin dipoles make χ > 0 (Paramagnetism).'
  },
  {
    id: 'link-5',
    sourceId: 'c5-1',
    targetId: 'c6-1',
    sourceModuleId: 'm5',
    targetModuleId: 'm6',
    label: 'Curie Transition ⟹ Domain Thermodynamics',
    relationship: 'Thermal Energy ⟹ Domain Boundary Disruption',
    significance:
      'At temperatures below T_c, quantum exchange energy stabilizes magnetic domains; at T > T_c, thermal agitation destroys domain order, reducing ferromagnets to paramagnets.'
  },
  {
    id: 'link-6',
    sourceId: 'c6-1',
    targetId: 'c4-1',
    sourceModuleId: 'm6',
    targetModuleId: 'm4',
    label: 'Hysteresis Loop Area ⟹ Non-Conservative Work',
    relationship: 'Domain Wall Pinning ⟹ Heat Dissipation',
    significance:
      'Irreversible Barkhausen domain wall jumps during cyclic magnetisation dissipate mechanical work into thermal heat equal to ∮ H dB per unit volume.'
  }
];

/* ── 5 Micro-Challenges for Exam Prep ────────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Bending a Bar Magnet into a Semicircle',
    topic: 'Geometric Transformations of Dipole Moment',
    prompt:
      'A uniform bar magnet of length L and magnetic dipole moment M is bent into a semicircle of radius R. What is the new magnetic dipole moment of the bent magnet in terms of M?',
    hint: 'Original length L = π R. The magnetic dipole moment depends on the straight-line distance between the poles. What is the distance between the ends of a semicircle?',
    solution:
      'Step 1: Original magnetic moment is M = m L, where m is the pole strength and L = π R. Step 2: When bent into a semicircle of radius R, the straight-line distance between the North and South poles is the diameter 2R. Step 3: New magnetic moment is M_new = m (2R). Since L = π R, R = L / π, so 2R = 2L / π. Step 4: M_new = m (2L / π) = (2/π) (m L) = 2M / π ≈ 0.637 M.',
    conceptRef: '19.1.1'
  },
  {
    id: 2,
    title: 'Oscillation Magnetometer Frequency Shift',
    topic: 'Dipole Oscillation in Magnetic Fields',
    prompt:
      'A magnetic needle oscillates with a frequency of 30 oscillations per minute at a place where the horizontal magnetic field is B_H = 24 μT. When an additional magnetic field is applied in the same direction, its frequency increases to 60 oscillations per minute. What is the magnitude of the added field?',
    hint: 'Frequency f ∝ √B_total. Time period T = 2π √(I / MB) ⟹ f = (1/2π) √(MB / I).',
    solution:
      'Step 1: f₁ / f₂ = √(B₁ / B₂). Here f₁ = 30 and f₂ = 60, so f₂ / f₁ = 2. Step 2: (f₂ / f₁)² = B₂ / B₁ ⟹ 2² = 4 = B₂ / 24 μT. Step 3: Total field B₂ = 4 × 24 = 96 μT. Step 4: Added field is B_added = B₂ - B₁ = 96 - 24 = 72 μT.',
    conceptRef: '19.2.1'
  },
  {
    id: 3,
    title: 'Curie’s Law Temperature Calculation',
    topic: 'Paramagnetic Susceptibility vs Temperature',
    prompt:
      'A paramagnetic sample shows a net magnetisation of 8 A/m when placed in an external magnetic field of 0.6 T at a temperature of 4 K. When the same sample is placed in an external field of 0.2 T at a temperature of 16 K, what will be its magnetisation (assuming well below saturation)?',
    hint: 'According to Curie’s law, magnetisation is proportional to applied field and inversely proportional to temperature: M ∝ B / T.',
    solution:
      'M₁ / M₂ = (B₁ / T₁) / (B₂ / T₂) = (B₁ × T₂) / (B₂ × T₁). Substituting values: 8 / M₂ = (0.6 × 16) / (0.2 × 4) = 9.6 / 0.8 = 12. Therefore, M₂ = 8 / 12 = 2/3 A/m ≈ 0.67 A/m.',
    conceptRef: '19.5.1'
  },
  {
    id: 4,
    title: 'Relative Permeability from Susceptibility',
    topic: 'B, H, and M Relations in Materials',
    prompt:
      'An iron rod of cross-sectional area 0.2 cm² is subjected to a magnetising field of H = 1200 A/m. If the magnetic susceptibility of iron is χ_m = 599, calculate the relative permeability μ_r, the magnetisation M, and the total magnetic flux Φ through the rod.',
    hint: 'μ_r = 1 + χ_m; M = χ_m H; B = μ_r μ₀ H; flux Φ = B × Area.',
    solution:
      'Step 1: μ_r = 1 + 599 = 600. Step 2: M = χ_m H = 599 × 1200 = 7.188 × 10⁵ A/m. Step 3: B = μ_r μ₀ H = 600 × (4π × 10⁻⁷) × 1200 ≈ 0.905 T. Step 4: Area A = 0.2 × 10⁻⁴ m² = 2 × 10⁻⁵ m². Magnetic flux Φ = B × A = 0.905 × (2 × 10⁻⁵) = 1.81 × 10⁻⁵ Wb (18.1 μWb).',
    conceptRef: '19.4.1'
  },
  {
    id: 5,
    title: 'Transformer Core Hysteresis Power Loss',
    topic: 'Hysteresis Loop Energy Dissipation',
    prompt:
      'A transformer core of volume V = 0.02 m³ is subjected to an alternating magnetic field of frequency 50 Hz. If the area of the B–H hysteresis loop is 150 J/m³, calculate the heat energy dissipated in the core per second (power loss).',
    hint: 'Power loss P = Volume × Frequency × Loop Area.',
    solution:
      'P = V × f × (Loop Area) = 0.02 m³ × 50 s⁻¹ × 150 J/m³ = 150 Watts (150 J/s). This illustrates why transformer cores must be constructed from soft iron with minimal hysteresis loop area.',
    conceptRef: '19.6.1'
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
