import { RevisionModuleData } from '../types';

export const ATOMS_MODULES: RevisionModuleData[] = [
  // ── Module 01: Alpha-Particle Scattering & Rutherford’s Nuclear Model ────────
  {
    id: 'atoms-mod-01',
    number: 1,
    title: 'Alpha-Particle Scattering and Rutherford’s Nuclear Model',
    shortTitle: 'Rutherford & Scattering',
    priority: 'Very High',
    category: 'Nuclear Atom Foundations',
    estimatedMinutes: 14,
    conceptSnapshot:
      'The Geiger-Marsden gold foil experiment overturned Thomson’s plum-pudding model by demonstrating that positive charge and nearly all mass are concentrated in an ultra-dense central nucleus (radius ~10⁻¹⁵ to 10⁻¹⁴ m), surrounded by vast empty space (radius ~10⁻¹⁰ m). Classical Coulomb repulsion governs the hyperbolic trajectory of alpha particles. The distance of closest approach r_min sets an upper bound on nuclear size, while the impact parameter b controls the deflection angle θ via cot(θ/2). The failure of classical electrodynamics—where accelerating electrons would radiate via Larmor’s formula and spiral into the nucleus within ~10⁻¹¹ s—directly prompted Bohr’s quantum postulates.',
    definitions: [
      {
        term: 'Geiger-Marsden Experiment',
        definition:
          'Experimental arrangement where a collimated beam of 5.5 MeV alpha particles (q = +2e, m = 4m_p) from a bismuth-214 source strikes a 2.1 × 10⁻⁷ m thin gold foil (Z = 79), and scattered particles are detected via zinc sulfide (ZnS) scintillation screen under a microscope.',
      },
      {
        term: 'Distance of Closest Approach',
        symbol: 'r_{\\min} \\text{ or } r_0',
        definition:
          'The minimum distance between the center of the target nucleus and the incoming alpha particle during a head-on collision (impact parameter b = 0, deflection angle θ = 180°), where all initial kinetic energy converts momentarily into electrostatic potential energy.',
        condition: 'b = 0, \\; \\theta = 180^\\circ',
      },
      {
        term: 'Impact Parameter',
        symbol: 'b',
        definition:
          'The perpendicular distance of the initial velocity vector of the incoming alpha particle from the center of the target nucleus. Controls the scattering angle θ: large b gives grazing undeflected trajectories; b = 0 gives direct backscattering.',
      },
      {
        term: 'Scattering Angle',
        symbol: '\\theta',
        definition:
          'The angle between the initial direction of incidence and the final asymptotic direction of deflection of the scattered alpha particle.',
      },
      {
        term: 'Larmor Radiation Catastrophe',
        symbol: 'P = \\frac{e^2 a^2}{6\\pi\\varepsilon_0 c^3}',
        definition:
          'The classical electrodynamic paradox whereby an orbiting electron, experiencing centripetal acceleration a = v²/r, continuously radiates electromagnetic energy, rapidly decaying along a death spiral into the nucleus in ~10⁻¹¹ s.',
      },
    ],
    formulas: [
      {
        id: 'rutherford-closest-approach',
        title: 'Distance of Closest Approach (Head-On Collision)',
        latex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{K_\\alpha} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{\\frac{1}{2}m_\\alpha v_0^2}',
        condition: 'b = 0, \\; \\theta = 180^\\circ',
        meaning:
          'At turning point, initial kinetic energy equals electrostatic potential energy: K_α = (1/4πε₀)(2e)(Ze)/r_min.',
        commonMistake:
          'Using charge +e for alpha particle instead of +2e, omitting a factor of 2 in numerator.',
      },
      {
        id: 'rutherford-impact-parameter',
        title: 'Impact Parameter Relation',
        latex: 'b = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Ze^2 \\cot(\\theta/2)}{K_\\alpha} = \\frac{r_{\\min}}{2} \\cot\\left(\\frac{\\theta}{2}\\right)',
        meaning:
          'Direct algebraic bridge between impact parameter b and observed scattering angle θ. Demonstrates cot(θ/2) dependence.',
        commonMistake:
          'Confusing cot(θ/2) with tan(θ/2). As b increases, cot(θ/2) increases, so θ decreases.',
      },
      {
        id: 'rutherford-scattering-law',
        title: 'Rutherford Differential Scattering Law',
        latex: 'N(\\theta) = \\frac{N_i n t Z^2 e^4}{(8\\pi\\varepsilon_0 r)^2 K_\\alpha^2 \\sin^4(\\theta/2)} \\implies N(\\theta) \\propto \\frac{Z^2}{K_\\alpha^2 \\sin^4(\\theta/2)}',
        condition: 'Single Coulomb scattering; nuclear radius < r_min',
        meaning:
          'Number of alpha particles scattered per unit area at angle θ is inversely proportional to sin⁴(θ/2) and directly proportional to foil thickness t and target Z².',
        commonMistake:
          'Using sin²(θ/2) or sin(θ) instead of sin⁴(θ/2). Also forgetting that N(θ) varies inversely with K_α².',
      },
      {
        id: 'rutherford-foil-thickness',
        title: 'Foil Thickness & Fraction Scattered',
        latex: 'f = \\pi n t b^2 \\implies \\frac{N_1}{N_2} = \\frac{t_1}{t_2}',
        condition: 'Thin foil (single scattering assumption)',
        meaning:
          'Fraction of particles scattered is directly proportional to number density n and foil thickness t.',
      },
    ],
    visualKey: 'alpha-scattering-impact-lab',
    visualCaption:
      'Interactive Rutherford scattering lab: adjust impact parameter b and kinetic energy K_α to observe hyperbolic Coulomb trajectories, deflection angle θ, and distance of closest approach r_min across different target elements.',
    propertiesAndPatterns: [
      'Over 99.86% of alpha particles pass through the foil with deflections θ < 1°; only ~1 in 8000 particles is deflected by θ > 90° (backscattered).',
      'The nuclear model requires that nuclear radius R_n < r_min. For 5.5 MeV alpha particles on gold, r_min ≈ 41.4 fm, setting the upper limit on gold nuclear size to ~10⁻¹⁴ m.',
      'Trajectory is a classical branch of a hyperbola with the target nucleus at the exterior focus.',
      'The atomic radius (~10⁻¹⁰ m) is ~10⁴ to 10⁵ times larger than the nuclear radius (~10⁻¹⁴ m); hence volume ratio V_atom / V_nucleus ≈ 10¹² to 10¹⁵.',
      'Rutherford’s formula breaks down at very high kinetic energies (K_α > 25 MeV) or very small b, where alpha particles penetrate the nucleus and short-range attractive strong nuclear forces overcome electrostatic repulsion.',
    ],
    comparisonTables: [
      {
        title: 'Thomson Plum Pudding vs. Rutherford Nuclear Model',
        headers: ['Property', 'Thomson Model (1898)', 'Rutherford Model (1911)'],
        rows: [
          {
            cells: ['Positive Charge', 'Uniformly distributed over sphere of radius ~10⁻¹⁰ m', 'Concentrated in dense core of radius ~10⁻¹⁵ m'],
          },
          {
            cells: ['Mass Distribution', 'Uniform across entire atomic volume', '99.95%+ concentrated inside tiny nucleus'],
          },
          {
            cells: ['Scattering Mechanism', 'Multiple small-angle deflections (< 1°)', 'Single catastrophic Coulomb collision producing θ > 90°'],
          },
          {
            cells: ['Electron Arrangement', 'Embedded statically like seeds in a watermelon', 'Orbiting dynamically in empty space around nucleus'],
          },
          {
            cells: ['Stability Paradox', 'Electrostatic equilibrium violated (Earnshaw theorem)', 'Larmor radiation spiral collapse in ~10⁻¹¹ s'],
          },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Instant r_min Calculation Formula',
        technique:
          'Since (1/4πε₀) e² ≈ 1.44 MeV·fm, distance of closest approach simplifies to: r_min = (2.88 × Z) / K_α (in MeV) femtometers.',
        latex: 'r_{\\min} \\text{ (fm)} = \\frac{2.88 \\times Z}{K_\\alpha \\text{ (MeV)}}',
      },
      {
        title: 'Two-Angle Scattering Ratio Shortcut',
        technique:
          'To compare counts at angles θ₁ and θ₂ under identical beam conditions: N(θ₁) / N(θ₂) = sin⁴(θ₂/2) / sin⁴(θ₁/2).',
        latex: '\\frac{N(\\theta_1)}{N(\\theta_2)} = \\left[ \\frac{\\sin(\\theta_2/2)}{\\sin(\\theta_1/2)} \\right]^4',
      },
      {
        title: 'Energy Doubling Impact on r_min and N(θ)',
        technique:
          'If alpha particle speed v is doubled: kinetic energy K increases 4-fold; closest approach r_min decreases 4-fold; scattering count N(θ) drops by a factor of 16 (since N ∝ 1/K² ∝ 1/v⁴)!',
      },
    ],
    microExamples: [
      {
        prompt:
          'An alpha particle of 5.5 MeV collides head-on with a gold nucleus (Z = 79). Calculate the distance of closest approach.',
        steps: [
          'For head-on collision, b = 0 and θ = 180°.',
          'Using the shortcut: r_min = (2.88 × 79) / 5.5 = 227.52 / 5.5 ≈ 41.37 fm = 4.14 × 10⁻¹⁴ m.',
          'Compare with atomic size ~10⁻¹⁰ m: nucleus is over 2400 times smaller than the atom.',
        ],
        takeaway: 'Gold nucleus radius is definitively less than 4.14 × 10⁻¹⁴ m.',
      },
      {
        prompt:
          'In a scattering experiment, 100 particles/min are detected at θ = 60°. How many particles/min are detected at θ = 90° for the same foil and beam?',
        steps: [
          'Use Rutherford ratio: N(90°) / N(60°) = sin⁴(60°/2) / sin⁴(90°/2) = sin⁴(30°) / sin⁴(45°).',
          'sin(30°) = 1/2 => sin⁴(30°) = 1/16.',
          'sin(45°) = 1/√2 => sin⁴(45°) = 1/4.',
          'Ratio = (1/16) / (1/4) = 4/16 = 1/4.',
          'N(90°) = 100 × (1/4) = 25 particles/min.',
        ],
        takeaway: 'Scattering falls off steeply as angle increases: only 25% remain at 90° compared to 60°.',
      },
    ],
    traps: [
      {
        id: 'trap-atoms-1',
        trap: 'Assuming impact parameter b = 0 means the alpha particle misses the nucleus completely.',
        whyWrong: 'b = 0 is a direct central head-on collision with maximum Coulomb repulsion, causing θ = 180° backscattering!',
        correction: 'b = 0 produces maximum deflection (θ = 180°); b = ∞ produces zero deflection (θ = 0°).',
        latex: 'b = 0 \\iff \\theta = 180^\\circ',
      },
      {
        id: 'trap-atoms-2',
        trap: 'Assuming Rutherford scattering formula holds at all incident kinetic energies.',
        whyWrong: 'At high energy (e.g. K_α > 25 MeV), alpha particles reach within nuclear dimensions (~10⁻¹⁵ m), where attractive strong nuclear forces violate Coulomb’s inverse-square law.',
        correction: 'Rutherford scattering is valid strictly when r_min > R_nucleus (pure Coulomb domain).',
      },
      {
        id: 'trap-atoms-3',
        trap: 'Believing electrons remain statically at rest in Rutherford’s model.',
        whyWrong: 'Earnshaw’s theorem proves a collection of point charges cannot maintain stable electrostatic equilibrium; dynamic orbital motion is mandatory.',
        correction: 'Electrons must orbit to provide centripetal balance against Coulomb attraction.',
      },
    ],
    rapidRecall: [
      'Alpha particle: He²⁺ ion, charge q = +2e, mass m = 4 a.m.u. ≈ 6.64 × 10⁻²⁷ kg.',
      'Distance of closest approach: r_min = 2Ze² / (4πε₀ K_α) ∝ Z / K_α ∝ Z / v².',
      'Impact parameter: b = (r_min / 2) cot(θ/2) ∝ cot(θ/2).',
      'Rutherford scattering law: N(θ) ∝ 1 / sin⁴(θ/2) ∝ Z² / K_α².',
      'Scattering count vs foil thickness: N ∝ t (for thin foil, single scattering).',
      'Classical catastrophe: Orbiting electron accelerates (a = v²/r), radiates via Larmor formula, spirals into nucleus in ~10⁻¹¹ s.',
    ],
  },

  // ── Module 02: Atomic Spectra & Quantum Radiation ────────────────────────────
  {
    id: 'atoms-mod-02',
    number: 2,
    title: 'Atomic Spectra, Emission, Absorption & Optical Fingerprints',
    shortTitle: 'Atomic Spectra',
    priority: 'Very High',
    category: 'Optical Spectroscopy',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Unlike incandescent solids which radiate continuous blackbody spectra, rarefied atomic gases emit and absorb light at sharp, discrete quantum frequencies. Emission line spectra arise from spontaneous radiative de-excitation of bound electrons from higher to lower quantum orbits (ΔE = hν = hc/λ). Absorption line spectra occur when continuous white light passes through cooler gas, leaving dark Fraunhofer resonance notches at precisely the frequencies matching permissible atomic transitions. Crucially, cold unexcited hydrogen gas at room temperature absorbs strictly in the ultraviolet Lyman series, because all electrons reside in the n = 1 ground state.',
    definitions: [
      {
        term: 'Continuous Spectrum',
        definition:
          'A spectrum containing an unbroken continuity of all wavelengths over a wide spectral range, emitted by hot, dense solids, liquids, or highly compressed gases obeying Planck’s blackbody radiation law.',
      },
      {
        term: 'Line Emission Spectrum',
        definition:
          'A discontinuous spectrum consisting of isolated bright lines against a dark background, produced by radiative decay of excited electrons in a low-pressure atomic gas: hν = E_i - E_f.',
      },
      {
        term: 'Line Absorption Spectrum',
        definition:
          'A continuous rainbow spectrum interrupted by dark gaps at precise resonant frequencies, produced when white light traverses a cool, low-pressure gas whose atoms absorb specific photons matching E_f - E_i.',
      },
      {
        term: 'Fraunhofer Lines',
        definition:
          'Prominent dark absorption lines in the solar spectrum, produced when continuous light from the sun’s dense photosphere passes through cooler absorbing gases in the solar chromosphere. Led to the discovery of Helium by Lockyer and Janssen in 1868.',
      },
      {
        term: 'Optical Fingerprint',
        definition:
          'The unique set of spectral emission and absorption lines characteristic of an element, determined by its specific quantized atomic energy levels.',
      },
    ],
    formulas: [
      {
        id: 'spectra-photon-energy',
        title: 'Planck-Einstein Photon Transition Relation',
        latex: '\\Delta E = E_i - E_f = h\\nu = \\frac{hc}{\\lambda}',
        condition: 'E_i > E_f \\text{ (Emission)}; \\; E_f > E_i \\text{ (Absorption)}',
        meaning:
          'Energy difference between stationary states dictates the frequency and wavelength of emitted or absorbed photon.',
      },
      {
        id: 'spectra-practical-conversion',
        title: 'High-Speed Wavelength-Energy Conversion',
        latex: '\\lambda \\text{ (nm)} = \\frac{1240}{\\Delta E \\text{ (eV)}} \\quad \\iff \\quad \\lambda \\text{ (\\AA)} = \\frac{12400}{\\Delta E \\text{ (eV)}}',
        meaning:
          'Enables instant conversion between transition energy in electron-volts and photon wavelength in nanometers or Angstroms.',
      },
      {
        id: 'spectra-wavenumber',
        title: 'Spectroscopic Wave Number',
        latex: '\\bar{\\nu} = \\frac{1}{\\lambda} = \\frac{\\Delta E}{hc} = \\frac{\\nu}{c}',
        meaning:
          'Number of complete waves per unit length (typically expressed in cm⁻¹ or m⁻¹).',
      },
    ],
    visualKey: 'atomic-spectra-emission-lab',
    visualCaption:
      'Interactive optical spectroscope: toggle between continuous blackbody, hydrogen line emission, and line absorption spectra, and test the room-temperature gas absorption trap.',
    propertiesAndPatterns: [
      'Line spectra provide direct experimental proof of the existence of discrete, quantized energy states in isolated atoms.',
      'Emission and absorption lines of a given element occur at identical wavelengths (Kirchhoff’s law of spectroscopy).',
      'Molecules produce band spectra (closely spaced lines due to coupled electronic, vibrational, and rotational transitions), whereas atoms produce discrete line spectra.',
      'Cold Hydrogen Gas Trap: At room temperature (300 K), thermal energy kT ≈ 0.026 eV is far too small to excite electrons from n = 1 to n = 2 (requires 10.2 eV). Hence, cold hydrogen gas shows absorption ONLY in the ultraviolet Lyman series!',
      'To observe Balmer absorption lines, hydrogen gas must be heated to T > 10,000 K or electrically excited so a significant fraction of atoms populate the n = 2 state.',
    ],
    comparisonTables: [
      {
        title: 'Spectroscopy Taxonomy: Continuous vs. Line vs. Band',
        headers: ['Feature', 'Continuous Spectrum', 'Line Spectrum', 'Band Spectrum'],
        rows: [
          {
            cells: ['Source', 'Incandescent solids, liquids, dense stars', 'Low-pressure atomic gas/vapour', 'Molecular gas/vapour'],
          },
          {
            cells: ['Appearance', 'Continuous rainbow without gaps', 'Discrete sharp bright/dark lines', 'Broad fluted bands with sharp heads'],
          },
          {
            cells: ['Origin', 'Thermal vibrations of lattice / free-free transitions', 'Electronic jumps between quantized atomic levels', 'Simultaneous electronic, vibrational, and rotational transitions'],
          },
          {
            cells: ['Example', 'Tungsten bulb, solar photosphere', 'Hydrogen discharge tube, sodium D-lines', 'Nitrogen molecule glow, carbon monoxide flame'],
          },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'hc Value in Exam Shortcuts',
        technique:
          'Always use hc ≈ 1240 eV·nm or 1242 eV·nm. For instance, ΔE = 2.55 eV gives λ = 1240 / 2.55 ≈ 486.3 nm (H_β line).',
        latex: 'hc \\approx 1240 \\text{ eV}\\cdot\\text{nm} = 1.24 \\times 10^{-6} \\text{ eV}\\cdot\\text{m}',
      },
      {
        title: 'Visible Balmer Identification',
        technique:
          'Only transitions ending on n = 2 fall in the visible region (380 to 750 nm). Transitions to n = 1 are strictly UV; transitions to n ≥ 3 are strictly Infrared.',
      },
    ],
    microExamples: [
      {
        prompt:
          'A hydrogen atom drops from n = 3 to n = 2. Calculate the emitted photon energy and wavelength.',
        steps: [
          'E_3 = -13.6 / 3² = -1.51 eV; E_2 = -13.6 / 2² = -3.40 eV.',
          'ΔE = E_3 - E_2 = -1.51 - (-3.40) = +1.89 eV.',
          'λ = 1240 / ΔE = 1240 / 1.89 ≈ 656.1 nm (Red H_α line).',
        ],
        takeaway: 'This is the prominent crimson red H_α line of the Balmer series in stellar spectra.',
      },
    ],
    traps: [
      {
        id: 'trap-atoms-4',
        trap: 'Assuming cold hydrogen gas at room temperature can produce visible Balmer absorption lines.',
        whyWrong: 'Balmer absorption requires initial electrons in n = 2. In cold gas, kT ≈ 0.026 eV, so 99.9999% of electrons are in n = 1. It only absorbs Lyman UV photons!',
        correction: 'Only hot plasma (T > 10,000 K) with populated n = 2 state exhibits visible Balmer absorption.',
      },
      {
        id: 'trap-atoms-5',
        trap: 'Confusing emission lines with absorption lines in terms of photon direction.',
        whyWrong: 'In absorption, atoms absorb beam photons and re-emit them isotropically in all 4π directions, resulting in dramatic depletion along the forward viewing path.',
        correction: 'Fraunhofer lines appear dark because forward transmitted intensity is severely attenuated.',
      },
    ],
    rapidRecall: [
      'Planck relation: ΔE = hν = hc/λ.',
      'Shortcut: λ (in nm) = 1240 / ΔE (in eV).',
      'Cold hydrogen gas absorbs ONLY Lyman series (UV).',
      'Kirchhoff’s law: A substance absorbs precisely the same wavelengths that it emits at the same temperature.',
      'Helium was discovered in the sun (1868) via solar Fraunhofer absorption line D₃ (587.6 nm) before being found on Earth.',
    ],
  },

  // ── Module 03: Bohr Model of the Hydrogen Atom ───────────────────────────────
  {
    id: 'atoms-mod-03',
    number: 3,
    title: 'Bohr Model of the Hydrogen Atom & Hydrogenic Ions',
    shortTitle: 'Bohr Model & Scaling',
    priority: 'Very High',
    category: 'Quantum Atom Mechanics',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Niels Bohr resolved the classical stability crisis by postulating non-radiating stationary orbits where orbital angular momentum is quantized in integer multiples of ℏ (L = nh/2π = nℏ). Balances Coulomb attraction with centripetal force to derive orbit radius (r_n ∝ n²/Z), orbital speed (v_n ∝ Z/n), and total energy (E_n ∝ -Z²/n²). For hydrogen ground state: r₁ = 0.529 Å, v₁ = c/137 ≈ 2.18 × 10⁶ m/s, and E₁ = -13.6 eV. Crucially, the Virial Theorem dictates that total energy equals negative kinetic energy and half the potential energy: E_n = -K_n = U_n / 2.',
    definitions: [
      {
        term: 'Postulate 1: Stationary Orbits',
        definition:
          'Electrons revolve around the central positive nucleus only in certain stable, non-radiating circular orbits called stationary states. While in these orbits, the electron does not radiate electromagnetic energy despite centripetal acceleration.',
      },
      {
        term: 'Postulate 2: Quantisation of Angular Momentum',
        symbol: 'L = m v r = \\frac{n h}{2\\pi} = n \\hbar',
        definition:
          'The orbital angular momentum of an orbiting electron is an integral multiple of h/(2π) = ℏ, where n = 1, 2, 3... is the principal quantum number.',
        condition: 'n \\in \\{1, 2, 3, \\dots\\}',
      },
      {
        term: 'Postulate 3: Frequency Condition',
        symbol: 'h\\nu = E_i - E_f',
        definition:
          'Radiation is emitted or absorbed only when an electron jumps from one non-radiating stationary state to another. The frequency of the emitted/absorbed photon is governed by the energy difference between the two states.',
      },
      {
        term: 'Bohr Radius',
        symbol: 'a_0 \\approx 0.529\\text{ \\AA} = 52.9\\text{ pm}',
        definition:
          'The radius of the ground state (n = 1) circular orbit of the neutral hydrogen atom (Z = 1): a_0 = ε₀h² / (π m e²).',
      },
      {
        term: 'Fine Structure Constant',
        symbol: '\\alpha = \\frac{e^2}{2\\varepsilon_0 h c} = \\frac{1}{137.036}',
        definition:
          'Dimensionless coupling constant characterizing the strength of the electromagnetic interaction between charged elementary particles. Ratio of ground state electron speed in hydrogen to speed of light: v₁/c = α.',
      },
      {
        term: 'Virial Theorem in Electrostatics',
        symbol: 'E = -K = \\frac{U}{2} \\iff U = 2E, \\; K = |E|',
        definition:
          'For any bound system governed by an inverse-square force law (Coulomb potential U ∝ 1/r), the kinetic energy is equal in magnitude to the total energy, and potential energy is twice the total energy.',
      },
      {
        term: 'Hydrogenic Single-Electron System',
        definition:
          'Any atom or ion stripped of all but one atomic electron, such that Bohr’s model applies exactly: H (Z=1), He⁺ (Z=2), Li²⁺ (Z=3), Be³⁺ (Z=4).',
      },
    ],
    formulas: [
      {
        id: 'bohr-radius',
        title: 'Bohr Orbit Radius Formula',
        latex: 'r_n = \\frac{\\varepsilon_0 h^2}{\\pi m e^2} \\frac{n^2}{Z} = a_0 \\frac{n^2}{Z} \\approx 0.529 \\frac{n^2}{Z} \\text{ \\AA}',
        meaning:
          'Radius of n-th orbit is directly proportional to n² and inversely proportional to atomic number Z.',
        commonMistake: 'Forgetting that r_n scales with 1/Z, writing r_n ∝ Z n² instead.',
      },
      {
        id: 'bohr-velocity',
        title: 'Electron Orbital Velocity Formula',
        latex: 'v_n = \\frac{e^2}{2\\varepsilon_0 h} \\frac{Z}{n} = c\\alpha \\frac{Z}{n} \\approx 2.18 \\times 10^6 \\frac{Z}{n} \\text{ m/s}',
        meaning:
          'Velocity scales directly with Z and inversely with principal quantum number n.',
        commonMistake: 'Thinking electron speed increases in outer orbits; outer electrons travel much slower!',
      },
      {
        id: 'bohr-energies',
        title: 'Energies & Virial Balance',
        latex: 'E_n = -13.6 \\frac{Z^2}{n^2} \\text{ eV}, \\quad K_n = +13.6 \\frac{Z^2}{n^2} \\text{ eV}, \\quad U_n = -27.2 \\frac{Z^2}{n^2} \\text{ eV}',
        meaning:
          'Total mechanical energy E is negative (bound state). Potential energy U is negative and double E. Kinetic energy K is positive and equal to |E|.',
        commonMistake: 'Writing U_n = -13.6/n² instead of -27.2/n² eV.',
      },
      {
        id: 'bohr-time-period',
        title: 'Orbital Time Period & Frequency',
        latex: 'T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^3}{Z^2}, \\qquad f_n = \\frac{1}{T_n} \\propto \\frac{Z^2}{n^3}',
        meaning:
          'Orbital period scales with n³ / Z². For H ground state, T₁ ≈ 1.52 × 10⁻¹⁶ s.',
      },
      {
        id: 'bohr-magnetic-field',
        title: 'Magnetic Field at Nucleus & Dipole Moment',
        latex: 'I_n = e f_n \\propto \\frac{Z^2}{n^3}, \\qquad B_n = \\frac{\\mu_0 I_n}{2r_n} \\propto \\frac{Z^3}{n^5}, \\qquad \\mu_l = n\\mu_B = n\\frac{e\\hbar}{2m}',
        meaning:
          'Center magnetic field scales as Z³ / n⁵! Orbital magnetic dipole moment is quantized in integer units of Bohr magneton μ_B.',
      },
    ],
    visualKey: 'bohr-orbits-quantization-lab',
    visualCaption:
      'Interactive Bohr model lab: select hydrogenic ions (H, He⁺, Li²⁺, Be³⁺) and quantum level n to inspect real-time radius, velocity, kinetic/potential/total energy, and central magnetic field.',
    propertiesAndPatterns: [
      'Scaling Laws Master Summary: Radius r ∝ n²/Z; Velocity v ∝ Z/n; Kinetic Energy K ∝ Z²/n²; Potential Energy U ∝ -Z²/n²; Total Energy E ∝ -Z²/n²; Angular Momentum L ∝ n (independent of Z!); Time Period T ∝ n³/Z²; Frequency f ∝ Z²/n³; Current I ∝ Z²/n³; Center Magnetic Field B ∝ Z³/n⁵; Magnetic Dipole Moment μ_l ∝ n.',
      'Virial Theorem: Always verify E = -K = U/2. If total energy is -3.4 eV: K = +3.4 eV, U = -6.8 eV.',
      'Excitation Energy: Energy required to excite electron from ground state (n = 1) to excited state n: ΔE = E_n - E₁.',
      'Ionisation Energy: Minimum energy required to free electron from its current bound state to infinity (n = ∞): IE = E_∞ - E_n = 0 - E_n = +13.6 Z²/n² eV.',
      'Reduced Mass Effect: If nuclear mass M is taken into account, electron mass m is replaced by reduced mass μ = mM / (m + M). For hydrogen, μ ≈ 0.99945 m_e.',
    ],
    comparisonTables: [
      {
        title: 'Bohr Hydrogen Energy Levels & Transitions (Z = 1)',
        headers: ['State', 'Level n', 'Radius r_n (Å)', 'Energy E_n (eV)', 'Excitation Energy (eV)', 'Ionisation Energy (eV)'],
        rows: [
          { cells: ['Ground State', 'n = 1', '0.529', '-13.60', '0.00', '+13.60'] },
          { cells: ['1st Excited State', 'n = 2', '2.116', '-3.40', '+10.20', '+3.40'] },
          { cells: ['2nd Excited State', 'n = 3', '4.761', '-1.51', '+12.09', '+1.51'] },
          { cells: ['3rd Excited State', 'n = 4', '8.464', '-0.85', '+12.75', '+0.85'] },
          { cells: ['4th Excited State', 'n = 5', '13.225', '-0.54', '+13.06', '+0.54'] },
          { cells: ['Continuum Edge', 'n = ∞', '∞', '0.00', '+13.60', '0.00'] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Hydrogenic Energy Scaling Shortcut',
        technique:
          'Energy of any hydrogenic level is: E(Z, n) = -13.6 × (Z² / n²) eV. For He⁺ (Z=2) in n = 1: E = -13.6 × 4 = -54.4 eV. For Li²⁺ (Z=3) in n = 1: E = -13.6 × 9 = -122.4 eV.',
        latex: 'E(Z, n) = E_1(H) \\times \\frac{Z^2}{n^2}',
      },
      {
        title: 'Radius Scaling Shortcut',
        technique:
          'r(Z, n) = 0.529 × (n² / Z) Å. For He⁺ (Z=2) in n = 2: r = 0.529 × (4 / 2) = 1.058 Å (exactly twice a₀).',
      },
      {
        title: 'Angular Momentum Trap Buster',
        technique:
          'Bohr’s angular momentum L = nℏ depends ONLY on principal quantum number n, and NEVER on atomic number Z! The angular momentum of an electron in n = 2 of H, He⁺, and Li²⁺ is identically 2ℏ for all three.',
        latex: 'L_n(H) = L_n(He^+) = L_n(Li^{2+}) = n\\hbar',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find the ratio of the magnetic field produced at the nucleus in the ground state to that in the first excited state of a hydrogen atom.',
        steps: [
          'Magnetic field at nucleus scales as B ∝ Z³ / n⁵.',
          'For hydrogen, Z = 1. Ground state has n = 1; first excited state has n = 2.',
          'Ratio B₁ / B₂ = (2 / 1)⁵ = 32.',
        ],
        takeaway: 'Magnetic field in ground state is 32 times stronger than in n = 2.',
      },
      {
        prompt:
          'If the total energy of an electron in a hydrogenic atom is -6.8 eV, find its kinetic energy and potential energy.',
        steps: [
          'By the Virial Theorem: E = -K = U / 2.',
          'Kinetic energy K = -E = -(-6.8 eV) = +6.8 eV.',
          'Potential energy U = 2E = 2 × (-6.8 eV) = -13.6 eV.',
        ],
        takeaway: 'Kinetic energy is always positive; potential energy is always negative and double the total energy.',
      },
    ],
    traps: [
      {
        id: 'trap-atoms-6',
        trap: 'Assuming 1st excited state corresponds to n = 1.',
        whyWrong: 'Ground state is n = 1. The 1st excited state is n = 2; 2nd excited state is n = 3; m-th excited state is n = m + 1.',
        correction: 'm-th excited state corresponds to n = m + 1.',
        latex: 'n = m + 1',
      },
      {
        id: 'trap-atoms-7',
        trap: 'Applying Bohr model directly to Helium (neutral He with 2 electrons).',
        whyWrong: 'Bohr’s model accounts only for two-body electron-nucleus Coulomb attraction and neglects electron-electron repulsion. It applies ONLY to single-electron species (H, He⁺, Li²⁺, Be³⁺).',
        correction: 'Bohr model fails for multi-electron atoms.',
      },
      {
        id: 'trap-atoms-8',
        trap: 'Confusing potential energy with total energy.',
        whyWrong: 'Potential energy is U = -27.2 Z²/n² eV, whereas total energy is E = -13.6 Z²/n² eV. Omitting the factor of 2 leads to a 50% error!',
        correction: 'U = 2E; K = -E.',
      },
    ],
    rapidRecall: [
      'Bohr angular momentum: L = mvr = nh/(2π) = nℏ (strictly independent of Z).',
      'Radius: r_n = 0.529 (n²/Z) Å ∝ n²/Z.',
      'Speed: v_n = 2.18 × 10⁶ (Z/n) m/s ∝ Z/n; v₁/c = α ≈ 1/137.',
      'Energy: E_n = -13.6 (Z²/n²) eV; K_n = +13.6 (Z²/n²) eV; U_n = -27.2 (Z²/n²) eV.',
      'Virial balance: E = -K = U/2.',
      'Center magnetic field: B_n ∝ Z³/n⁵.',
      'Orbital time period: T_n ∝ n³/Z².',
      'Ionisation energy from ground state: H = 13.6 eV; He⁺ = 54.4 eV; Li²⁺ = 122.4 eV.',
    ],
  },

  // ── Module 04: The Line Spectra of Hydrogen & Spectral Series ────────────────
  {
    id: 'atoms-mod-04',
    number: 4,
    title: 'The Line Spectra of Hydrogen & Spectral Series Transitions',
    shortTitle: 'Hydrogen Line Series',
    priority: 'Very High',
    category: 'Spectral Series & Rydberg',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The generalized Rydberg formula 1/λ = R Z² (1/n₁² - 1/n₂²) quantitatively predicts every line of single-electron spectra. Transitions are grouped into five canonical series named after their discoverers: Lyman (n₁=1, UV), Balmer (n₁=2, visible + near UV), Paschen (n₁=3, IR), Brackett (n₁=4, IR), and Pfund (n₁=5, far-IR). In each series, the first line (n₂ = n₁+1) has the longest wavelength λ_max and lowest photon energy, while the series limit (n₂ = ∞) has the shortest wavelength λ_min and highest photon energy. The maximum number of emitted spectral lines for a sample excited to level n is N = n(n-1)/2, while a single isolated atom emits at most n-1 photons.',
    definitions: [
      {
        term: 'Rydberg Constant',
        symbol: 'R = \\frac{m e^4}{8\\varepsilon_0^2 c h^3} \\approx 1.097373 \\times 10^7 \\text{ m}^{-1}',
        definition:
          'Universal spectroscopic constant. Its inverse 1/R ≈ 911.6 Å ≈ 91.2 nm equals the series limit wavelength of the Lyman series in hydrogen.',
      },
      {
        term: 'Lyman Series',
        definition:
          'Spectral series produced by electronic transitions ending at ground state n₁ = 1 (n₂ = 2, 3, 4...). Lies entirely in the Ultraviolet (UV) spectrum: 91.2 nm ≤ λ ≤ 121.6 nm.',
        condition: 'n_1 = 1, \\; n_2 \\ge 2',
      },
      {
        term: 'Balmer Series',
        definition:
          'Spectral series produced by transitions ending at n₁ = 2 (n₂ = 3, 4, 5...). Spans the Visible spectrum (first 4 lines: H_α crimson 656.3 nm, H_β aqua 486.1 nm, H_γ blue 434.0 nm, H_δ violet 410.2 nm) and near UV: 364.6 nm ≤ λ ≤ 656.3 nm.',
        condition: 'n_1 = 2, \\; n_2 \\ge 3',
      },
      {
        term: 'Paschen, Brackett, Pfund Series',
        definition:
          'Infrared spectral series of hydrogen ending on n₁ = 3 (Paschen, near-IR), n₁ = 4 (Brackett, mid-IR), and n₁ = 5 (Pfund, far-IR).',
      },
      {
        term: 'Series Limit (Continuum Edge)',
        symbol: '\\lambda_{\\min}',
        definition:
          'The shortest wavelength line in a spectral series, corresponding to an electron transition from the free ionized state (n₂ = ∞) down to the series base level n₁.',
        condition: 'n_2 = \\infty',
      },
      {
        term: 'Atomic Recoil during Emission',
        symbol: 'K_{\\text{recoil}} = \\frac{p^2}{2M} = \\frac{(h\\nu)^2}{2Mc^2}',
        definition:
          'By conservation of linear momentum, when a hydrogen atom emits a photon of momentum p = hν/c, the atom recoils with equal and opposite momentum, consuming a tiny fraction of the transition energy.',
      },
    ],
    formulas: [
      {
        id: 'rydberg-formula',
        title: 'Generalized Rydberg Formula',
        latex: '\\bar{\\nu} = \\frac{1}{\\lambda} = R Z^2 \\left( \\frac{1}{n_1^2} - \\frac{1}{n_2^2} \\right)',
        condition: 'n_2 > n_1',
        meaning:
          'Wave number and wavelength of emitted photon for single-electron species of atomic number Z.',
        commonMistake: 'Writing 1/n₂² - 1/n₁² which yields negative wavelength.',
      },
      {
        id: 'series-wavelength-limits',
        title: 'First Line & Series Limit Wavelengths',
        latex: '\\lambda_{\\max} = \\frac{n_1^2(n_1+1)^2}{R Z^2(2n_1+1)}, \\qquad \\lambda_{\\min} = \\frac{n_1^2}{R Z^2}',
        meaning:
          'Longest wavelength λ_max occurs at n₂ = n₁+1 (minimum ΔE); shortest wavelength λ_min occurs at n₂ = ∞ (maximum ΔE).',
      },
      {
        id: 'series-wavelength-ratio',
        title: 'Ratio of Max to Min Wavelength',
        latex: '\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{(n_1+1)^2}{(n_1+1)^2 - n_1^2} = \\frac{(n_1+1)^2}{2n_1+1}',
        meaning:
          'Fixed universal ratio for each spectral series, independent of both R and Z.',
      },
      {
        id: 'number-of-spectral-lines',
        title: 'Maximum Number of Emitted Lines',
        latex: 'N_{\\text{sample}} = \\frac{n(n-1)}{2}, \\qquad N_{\\text{between } n_2, n_1} = \\frac{\\Delta n(\\Delta n + 1)}{2} \\quad (\\Delta n = n_2 - n_1)',
        meaning:
          'In a large gas sample containing millions of atoms excited to level n, all possible cascade pathways are populated simultaneously.',
        commonMistake:
          'Using this formula for a single isolated atom! A single atom can emit at most n - 1 photons in a single cascade.',
      },
    ],
    visualKey: 'hydrogen-line-series-lab',
    visualCaption:
      'Interactive hydrogen line series lab: select Lyman, Balmer, Paschen, Brackett, or Pfund series, choose upper transition level n₂, and inspect exact photon wavelengths, energy changes, and multi-atom sample line counts.',
    propertiesAndPatterns: [
      'The Balmer series is the ONLY spectral series of hydrogen containing lines in the human visible range (380 to 750 nm).',
      'The series limit of Balmer is λ_min = 4/R ≈ 364.6 nm, which falls in the near-ultraviolet. Hence, Balmer is NOT entirely visible!',
      'Absorption Spectrum Line Count: If cold hydrogen gas in ground state (n = 1) is irradiated by continuous white light and excited to level n, it shows only (n - 1) absorption lines, and ALL of them belong to the Lyman series!',
      'Photon momentum p = h/λ = ΔE/c. Atom recoil velocity v_r = p/M = ΔE/(Mc). Recoil energy K_r = p²/(2M) ≈ 10⁻⁸ eV, which is negligible compared to optical transition energies (~eV) but measurable via Mössbauer-type techniques.',
    ],
    comparisonTables: [
      {
        title: 'The Five Hydrogen Spectral Series Reference Table',
        headers: ['Series', 'n₁', 'n₂ Values', 'Spectral Region', 'First Line λ_max', 'Series Limit λ_min', 'Ratio λ_max/λ_min'],
        rows: [
          { cells: ['Lyman', '1', '2, 3, 4...', 'Ultraviolet (UV)', '121.6 nm (4/3R)', '91.2 nm (1/R)', '4/3 = 1.33'] },
          { cells: ['Balmer', '2', '3, 4, 5...', 'Visible & Near UV', '656.3 nm (36/5R)', '364.6 nm (4/R)', '9/5 = 1.80'] },
          { cells: ['Paschen', '3', '4, 5, 6...', 'Infrared (Near IR)', '1875.1 nm (144/7R)', '820.4 nm (9/R)', '16/7 = 2.29'] },
          { cells: ['Brackett', '4', '5, 6, 7...', 'Infrared (Mid IR)', '4051.2 nm (400/9R)', '1458.4 nm (16/R)', '25/9 = 2.78'] },
          { cells: ['Pfund', '5', '6, 7, 8...', 'Far Infrared', '7457.8 nm (900/11R)', '2278.9 nm (25/R)', '36/11 = 3.27'] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Universal Series Ratio Shortcut',
        technique:
          'Memorize the λ_max / λ_min ratios: Lyman = 4/3; Balmer = 9/5; Paschen = 16/7; Brackett = 25/9; Pfund = 36/11. Directly answers frequent IAT ratio questions without computing wavelengths!',
      },
      {
        title: 'Lyman-α to Balmer-α Wavelength Ratio',
        technique:
          'λ(Lyman-α) = 4/(3R); λ(Balmer-α) = 36/(5R). Ratio λ(Balmer-α) / λ(Lyman-α) = (36/5) / (4/3) = (36/5) × (3/4) = 27/5 = 5.4.',
        latex: '\\frac{\\lambda(H_\\alpha)}{\\lambda(\\text{Ly}_\\alpha)} = \\frac{27}{5} = 5.4',
      },
      {
        title: 'He⁺ Transition Matching Hydrogen',
        technique:
          'He⁺ (Z=2) produces the identical wavelength as Hydrogen (Z=1) whenever: Z_He² (1/n₁² - 1/n₂²) = Z_H² (1/m₁² - 1/m₂²), which means the quantum numbers in He⁺ must be exactly double those of H: n₁ = 2m₁, n₂ = 2m₂!',
      },
    ],
    microExamples: [
      {
        prompt:
          'A gas of hydrogen atoms in the ground state is excited by radiation of wavelength such that atoms reach n = 5. How many spectral lines can be emitted in the emission spectrum?',
        steps: [
          'The sample has atoms excited to n = 5.',
          'Total number of emitted spectral lines: N = n(n - 1) / 2 = 5(4) / 2 = 10 lines.',
          'Breakdown: 4 lines in Lyman (5→1, 4→1, 3→1, 2→1); 3 in Balmer (5→2, 4→2, 3→2); 2 in Paschen (5→3, 4→3); 1 in Brackett (5→4).',
        ],
        takeaway: 'Total 10 lines across 4 distinct spectral series.',
      },
      {
        prompt:
          'Find the shortest wavelength present in the Paschen series of hydrogen.',
        steps: [
          'Paschen series has n₁ = 3. Shortest wavelength occurs at series limit n₂ = ∞.',
          '1/λ_min = R(1/3² - 1/∞) = R/9.',
          'λ_min = 9/R ≈ 9 × 91.2 nm = 820.8 nm = 8208 Å.',
        ],
        takeaway: 'Series limit of Paschen lies at 820.8 nm in the near infrared.',
      },
    ],
    traps: [
      {
        id: 'trap-atoms-9',
        trap: 'Assuming all lines of the Balmer series are in the visible region.',
        whyWrong: 'Only the first four lines (H_α, H_β, H_γ, H_δ) are in the visible range (380-750 nm). Higher lines converge to the series limit at 364.6 nm, which is in the ultraviolet!',
        correction: 'Balmer series is partially visible and partially near-UV.',
      },
      {
        id: 'trap-atoms-10',
        trap: 'Confusing emission line count in an atomic gas sample with that of a single isolated atom.',
        whyWrong: 'In a gas sample with millions of atoms, N = n(n-1)/2 lines are observed. A single isolated atom can only take one cascade pathway, emitting at most n - 1 photons!',
        correction: 'Single atom: max (n - 1) lines; Ensemble gas sample: n(n - 1)/2 lines.',
      },
    ],
    rapidRecall: [
      'Rydberg equation: 1/λ = R Z² (1/n₁² - 1/n₂²); 1/R ≈ 91.2 nm = 912 Å.',
      'Lyman: n₁ = 1, UV; First line = 121.6 nm; Series limit = 91.2 nm.',
      'Balmer: n₁ = 2, Visible + near UV; H_α = 656.3 nm; Limit = 364.6 nm.',
      'Paschen: n₁ = 3, IR; Limit = 820.4 nm.',
      'Brackett: n₁ = 4, IR; Limit = 1458.4 nm.',
      'Pfund: n₁ = 5, Far IR; Limit = 2278.9 nm.',
      'Max lines in excited sample: N = n(n-1)/2.',
      'Max lines in single isolated atom: n - 1.',
      'Universal ratio: λ_max / λ_min = (n₁+1)² / (2n₁+1).',
    ],
  },

  // ── Module 05: De Broglie’s Explanation of Bohr’s Second Postulate ───────────
  {
    id: 'atoms-mod-05',
    number: 5,
    title: 'De Broglie’s Wave Mechanical Explanation & Model Limitations',
    shortTitle: 'De Broglie & Limitations',
    priority: 'Very High',
    category: 'Wave Mechanics & Limits',
    estimatedMinutes: 13,
    conceptSnapshot:
      'In 1924, Louis de Broglie provided the deep physical rationale for Bohr’s ad-hoc quantisation postulate by treating the orbiting electron as a matter wave (λ = h/p). To avoid self-destructive interference, the circular orbit circumference must accommodate an exact integer number of de Broglie wavelengths: 2π r_n = n λ_n. Substituting λ = h/(mv) instantly derives Bohr’s angular momentum rule: m v r = nh/(2π) = nℏ. If n is non-integer, phase mismatch causes complete destructive extinction upon successive laps. Despite its triumph, Bohr’s semiclassical model has profound limitations: it fails for multi-electron atoms, violates Heisenberg’s uncertainty principle, and cannot explain fine structure, spectral line intensities, or Zeeman/Stark line splitting.',
    definitions: [
      {
        term: 'De Broglie Matter Wave',
        symbol: '\\lambda = \\frac{h}{p} = \\frac{h}{m v}',
        definition:
          'Hypothesis that every moving material particle exhibits wave-like properties with a wavelength inversely proportional to its linear momentum.',
      },
      {
        term: 'Circular Standing Wave Condition',
        symbol: '2\\pi r_n = n \\lambda_n',
        definition:
          'The boundary condition for resonance in a closed circular loop: the orbit circumference must be an integral multiple of the matter wavelength so that the wave reinvents itself in phase after each revolution.',
        condition: 'n = 1, 2, 3, \\dots',
      },
      {
        term: 'Nodes and Antinodes on Orbit',
        definition:
          'In the n-th Bohr orbit, the stationary matter wave contains exactly n complete wavelengths, 2n nodes (points of zero wave amplitude), and 2n antinodes (points of maximum probability amplitude).',
      },
      {
        term: 'Fine Structure Splitting',
        definition:
          'The splitting of spectral lines into closely spaced doublets/multiplets when inspected under high resolution, caused by relativistic mass increase of the electron and spin-orbit coupling (interaction between electron spin and orbital magnetic field). Unaccounted for by Bohr.',
      },
      {
        term: 'Zeeman Effect',
        definition:
          'The splitting of atomic spectral lines into multiple polarized components in the presence of an external static magnetic field. Requires space quantisation and electron spin to explain.',
      },
      {
        term: 'Stark Effect',
        definition:
          'The splitting and shifting of atomic spectral lines in the presence of an external static electric field, fundamentally unexplainable by simple circular Bohr orbits.',
      },
    ],
    formulas: [
      {
        id: 'debroglie-standing-wave',
        title: 'Standing Wave Quantisation Condition',
        latex: '2\\pi r_n = n \\lambda_n = n \\left( \\frac{h}{m v_n} \\right) \\implies m v_n r_n = \\frac{n h}{2\\pi} = n \\hbar',
        meaning:
          'Demonstrates that Bohr’s angular momentum quantisation is a direct consequence of wave resonance in a closed loop.',
      },
      {
        id: 'debroglie-orbit-wavelength',
        title: 'De Broglie Wavelength in n-th Bohr Orbit',
        latex: '\\lambda_n = \\frac{2\\pi r_n}{n} = \\frac{2\\pi a_0 n^2}{n Z} = \\frac{2\\pi a_0}{Z} n \\propto \\frac{n}{Z}',
        meaning:
          'The electron’s de Broglie wavelength increases linearly with principal quantum number n!',
        commonMistake: 'Thinking de Broglie wavelength decreases in outer orbits; λ_n ∝ n.',
      },
      {
        id: 'reduced-mass-correction',
        title: 'Nuclear Finite Mass Correction (Reduced Mass)',
        latex: '\\mu = \\frac{m_e M}{m_e + M} = m_e \\left( 1 - \\frac{m_e}{M} \\right) \\implies R_M = R_\\infty \\left( \\frac{M}{m_e + M} \\right)',
        meaning:
          'Accounting for motion of the nucleus around the shared center of mass replaces electron mass m_e with reduced mass μ.',
      },
      {
        id: 'isotope-wavelength-shift',
        title: 'Isotope Shift Equation',
        latex: '\\frac{\\Delta \\lambda}{\\lambda} = \\frac{\\Delta \\mu}{\\mu} \\approx \\frac{m_e(M_2 - M_1)}{M_1 M_2}',
        meaning:
          'Small spectral line shift between isotopes (e.g. Deuterium vs Protium), which led to Urey’s Nobel-winning discovery of Deuterium in 1931.',
      },
    ],
    visualKey: 'de-broglie-standing-wave-lab',
    visualCaption:
      'Interactive de Broglie standing wave lab: inspect circular electron matter waves with integer n (resonant standing waves) versus fractional n (destructive interference and phase extinction).',
    propertiesAndPatterns: [
      'In the n-th Bohr orbit, the number of complete de Broglie wavelengths is n, and the number of nodes is 2n.',
      'For the ground state of Hydrogen (n = 1): λ₁ = 2π a₀ ≈ 2 × 3.1416 × 0.529 Å ≈ 3.32 Å. Exactly one wave wraps around the circumference!',
      'Heisenberg Uncertainty Violation: Bohr’s model specifies both precise orbit radius r and precise momentum p = mv simultaneously, violating Δx · Δp ≥ ℏ/2. True quantum mechanics replaces orbits with 3D probability clouds (|ψ|²).',
      'Intensity Inability: Bohr’s model successfully predicts line frequencies, but cannot explain why certain spectral lines are significantly brighter (higher transition probability) than others.',
    ],
    comparisonTables: [
      {
        title: 'Bohr Semiclassical Model vs. Modern Quantum Mechanics',
        headers: ['Aspect', 'Bohr Model (1913)', 'Schrödinger Quantum Mechanics (1926)'],
        rows: [
          { cells: ['Electron Concept', 'Point particle with deterministic circular trajectory', 'Wavefunction ψ(r, θ, φ); probability density |ψ|²'] },
          { cells: ['Orbit vs. Orbital', 'Definite 2D circular path with fixed radius r_n', '3D spatial region with 90%+ probability of finding electron'] },
          { cells: ['Angular Momentum', 'L = nℏ (gives L = 1ℏ for ground state)', 'L = √[l(l+1)] ℏ (gives L = 0 for 1s ground state!)'] },
          { cells: ['Heisenberg Principle', 'Directly violates uncertainty principle', 'Fully incorporates uncertainty relation Δx·Δp ≥ ℏ/2'] },
          { cells: ['Zeeman & Stark Effects', 'Fails completely', 'Naturally explained via magnetic quantum number m_l and spin m_s'] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Node-to-Wavelength Rule',
        technique:
          'For any n-th orbit: Number of wavelengths = n; Number of nodes = 2n; Number of antinodes = 2n.',
      },
      {
        title: 'Ground State de Broglie Wavelength Shortcut',
        technique:
          'λ₁ = 2π a₀ ≈ 3.32 Å. For any level n: λ_n = n × 3.32 Å. In the 4th orbit, λ₄ = 4 × 3.32 ≈ 13.28 Å!',
        latex: '\\lambda_n = n \\lambda_1 = 3.32 n \\text{ \\AA}',
      },
      {
        title: 'Modern Ground State Angular Momentum Alert',
        technique:
          'In Bohr’s model, ground state angular momentum is L = 1ℏ. In real Schrödinger quantum mechanics, ground state (1s) has orbital angular momentum quantum number l = 0, so L = 0! This is a classic IISER IAT conceptual test question.',
        latex: 'L_{\\text{Bohr}} = 1\\hbar \\quad \\text{vs.} \\quad L_{\\text{Schr\\\"odinger}} = 0',
      },
    ],
    microExamples: [
      {
        prompt:
          'Calculate the de Broglie wavelength of an electron in the 3rd Bohr orbit of hydrogen.',
        steps: [
          'In the 3rd orbit, n = 3.',
          'Using the shortcut: λ₃ = n × 2π a₀ = 3 × (2 × π × 0.529 Å) = 3 × 3.324 Å ≈ 9.97 Å = 0.997 nm.',
          'Check circumference: 2π r₃ = 2π (a₀ × 3²) = 2π a₀ × 9 = 9 × 3.324 Å ≈ 29.9 Å = 3 × λ₃. Perfect fit!',
        ],
        takeaway: 'Circumference fits exactly 3 full wavelengths.',
      },
      {
        prompt:
          'How many nodes and antinodes exist in the electron standing wave of the 5th Bohr orbit?',
        steps: [
          'Principal quantum number n = 5.',
          'Number of complete wavelengths = 5.',
          'Number of nodes = 2 × 5 = 10 nodes.',
          'Number of antinodes = 2 × 5 = 10 antinodes.',
        ],
        takeaway: 'Every complete wave cycle contains 2 nodes and 2 antinodes.',
      },
    ],
    traps: [
      {
        id: 'trap-atoms-11',
        trap: 'Stating that the ground state of hydrogen has zero angular momentum in Bohr’s model.',
        whyWrong: 'In Bohr’s model, L = nℏ, so for n = 1, L = 1ℏ ≠ 0! It is only in modern wave mechanics that L = √[l(l+1)]ℏ = 0 for the 1s state (l = 0).',
        correction: 'In Bohr: L₁ = ℏ. In Schrödinger: L₁ = 0.',
      },
      {
        id: 'trap-atoms-12',
        trap: 'Assuming de Broglie wavelength decreases as the electron moves to higher orbits.',
        whyWrong: 'In higher orbits, the electron moves slower (v ∝ 1/n). Since λ = h/(mv), a smaller velocity produces a LONGER de Broglie wavelength: λ_n ∝ n!',
        correction: 'λ_n increases linearly with n (λ_n ∝ n).',
      },
    ],
    rapidRecall: [
      'De Broglie relation: λ = h/p = h/(mv).',
      'Standing wave quantisation: 2π r_n = n λ_n ⟹ mvr = nℏ.',
      'Wavelength in n-th orbit: λ_n = (2π a₀/Z) n ∝ n/Z.',
      'Number of nodes in n-th orbit: 2n nodes.',
      'Bohr model limitations: Multi-electron atoms, line intensities, fine structure, Zeeman effect, Stark effect, uncertainty principle violation.',
      'Reduced mass correction: μ = mM/(m+M) explains isotope shifts (Deuterium discovery).',
    ],
  },
];
