import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_ATOMIC_MODELS: ChemTopicData = {
  id: 'ch2-t2-models',
  number: 2,
  title: 'Atomic Models',
  shortTitle: 'Atomic Models',
  priority: 'High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '6 Structured Modules',
  syllabusCoverage: [
    'Thomson plum-pudding historical model and failure mechanism',
    'Rutherford gold-foil alpha-particle scattering setup',
    'Experimental observations, nuclear conclusions & order-of-magnitude sizes',
    'Rutherford nuclear model of the atom',
    'Classical electromagnetic instability & line-spectra limitations',
    'Closest approach r_min derivations & evolution of atomic models comparison',
  ],
  overviewSummary:
    'Transition from Thomson’s diffuse positive sphere to Rutherford’s dense nuclear atom (~10⁻¹⁵ m nucleus inside ~10⁻¹⁰ m atom), classical failure under accelerating-charge radiation, and IISER-grade head-on closest approach ($r_{\\min}$) numericals.',
  modules: [
    {
      id: 'ch2-mod-2-1',
      code: '2.1',
      title: "Thomson's Atomic Model (Historical Plum-Pudding Picture)",
      shortTitle: "Thomson's Plum-Pudding Model",
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'J. J. Thomson proposed (1898) an electrically neutral spherical atom (~10⁻¹⁰ m) with positive charge uniformly smeared throughout the entire volume and electrons embedded like raisins in a pudding — a historical milestone disproved by large-angle α-scattering.',
      definitions: [
        {
          term: 'Thomson Plum-Pudding Model',
          definition:
            'Historical atomic model viewing positive charge as distributed uniformly over an atomic sphere (~10⁻¹⁰ m) with discrete electrons embedded to maintain electrical neutrality (NOT a modern atomic description).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-2-1-1',
          text: 'Historical significance: explained electrical neutrality and overall atomic size order (~1 Å) before any nuclear concentration was known.',
        },
        {
          id: 'kp-2-1-2',
          text: 'Why it failed: with positive charge spread across 10⁻¹⁰ m, the maximum electric field inside a gold atom would be far too weak to deflect fast ~5.5 MeV α-particles beyond a fraction of a degree.',
        },
      ],
      diagrams: ['rutherford-vs-thomson'],
      diagramCaptions: {
        'rutherford-vs-thomson':
          'Historical models side by side: diffuse Thomson sphere vs Rutherford dense-nucleus trajectories vs failed classical spiral.',
      },
      traps: [
        {
          id: 'trap-2-1',
          trap: 'Thinking Thomson’s model failed because it lacked electrons.',
          correction:
            'Thomson explicitly included electrons for neutrality; it failed because distributing the POSITIVE charge uniformly made large-angle α-scattering impossible.',
        },
      ],
      rapidSummary: [
        'Diffuse +ve sphere (~10⁻¹⁰ m) + embedded e⁻ → historically neutral, physically unable to backscatter MeV α-particles.',
      ],
    },
    {
      id: 'ch2-mod-2-2',
      code: '2.2',
      title: "Rutherford's α-Particle Scattering Experiment",
      shortTitle: 'Rutherford Scattering Setup',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Geiger and Marsden (under Rutherford, 1911) directed a collimated beam of high-energy ${}^4_2\\text{He}^{2+}$ α-particles from a radioactive source onto an ultrathin (~100 nm) gold foil and counted flashes (scintillations) on a rotatable fluorescent ZnS detector.',
      keyPoints: [
        {
          id: 'kp-2-2-1',
          text: 'Apparatus components: shielded radioactive α-source (e.g., ²¹⁴Bi / ²¹⁰Po), narrow lead slit collimator, thin malleable gold foil (~100 nm = ~few hundred atomic layers), and rotatable ZnS microscope screen in vacuum.',
        },
        {
          id: 'kp-2-2-2',
          text: 'Gold foil was chosen because of high malleability (can be hammered ultrathin to avoid multiple collisions) and large nuclear charge $Z = 79$ producing strong Coulomb repulsion.',
        },
      ],
      interactiveTool: 'rutherford-scattering-sim',
      traps: [
        {
          id: 'trap-2-2',
          trap: 'Confusing α-particles with electrons or neutral atoms.',
          correction: 'Alpha particles are doubly ionized helium nuclei ($^4_2\\text{He}^{2+}$, charge $+2e$, mass $\\approx 4\\text{ u}$).',
        },
      ],
      rapidSummary: [
        'Collimated +2e α-beam → ultrathin Au foil (Z=79) → rotatable ZnS scintillation screen.',
      ],
    },
    {
      id: 'ch2-mod-2-3',
      code: '2.3',
      title: 'Experimental Observations, Conclusions & Nuclear Scale',
      shortTitle: 'Observations & Size Scales',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Nearly all α-particles crossed undeflected (~99.9%), small fractions deflected through small/moderate angles, and ~1 in 20,000 bounced back (>90° to ~180°) — proving virtually the entire atomic mass and all positive charge occupy a tiny central nucleus.',
      tables: [
        {
          title: 'Geiger–Marsden Scattering Observations vs. Deductions',
          headers: ['Experimental Observation', 'Physical Deduction', 'Implied Atomic Property'],
          rows: [
            {
              cells: [
                'Most α-particles pass straight through undeflected',
                'Electric field inside most atomic volume is tiny',
                'Atom is predominantly empty space outside nucleus',
              ],
            },
            {
              cells: [
                'A small fraction deflect through small/moderate angles',
                'Electrostatically repelled when passing close to positive center',
                'Positive charge experiences repulsive Coulomb force ∝ 1/r²',
              ],
            },
            {
              cells: [
                'Very few (~1 in 20,000) deflect >90° or rebound ~180°',
                'Elastic encounter with concentrated heavy +ve target',
                'Almost all mass & +Ze concentrated in ~10⁻¹⁵ m nucleus',
              ],
            },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-2-3-1',
          text: 'Order-of-magnitude dimensions: Atomic radius $\\sim 10^{-10}\\text{ m}$ ($1\\text{ \\AA}$) vs. Nuclear radius $\\sim 10^{-15}\\text{ m}$ ($1\\text{ fm}$). Actual species radii vary smoothly ($R \\approx R_0 A^{1/3}$).',
        },
        {
          id: 'kp-2-3-2',
          text: 'Analogy: a radius ratio of $10^5$ means nuclear volume is $\\sim (10^{-5})^3 = 10^{-15}$ of total atomic volume (like a cricket ball inside a 5 km diameter stadium).',
        },
      ],
      diagrams: ['atomic-nuclear-scale'],
      diagramCaptions: {
        'atomic-nuclear-scale':
          'Five orders of magnitude separate atomic size (~10⁻¹⁰ m) from nuclear core size (~10⁻¹⁵ m), governing head-on closest approach r_min.',
      },
      workedExamples: [
        {
          id: 'ex-2-3-1',
          title: 'Ratio of Atomic Volume to Nuclear Volume',
          prompt: 'Assuming spherical radius estimates $R_{\\text{atom}} \\approx 10^{-10}\\text{ m}$ and $R_{\\text{nuc}} \\approx 2 \\times 10^{-15}\\text{ m}$, estimate $V_{\\text{atom}} / V_{\\text{nuc}}$.',
          steps: [
            String.raw`\frac{R_{\text{atom}}}{R_{\text{nuc}}} = \frac{10^{-10}}{2 \times 10^{-15}} = 5 \times 10^4.`,
            String.raw`\frac{V_{\text{atom}}}{V_{\text{nuc}}} = \left(\frac{R_{\text{atom}}}{R_{\text{nuc}}}\right)^3 = (5 \times 10^4)^3 = 1.25 \times 10^{14}.`,
          ],
          finalAnswerLatex: String.raw`\approx 1.25 \times 10^{14}`,
          takeaway: 'Volume scales with the CUBE of radius, explaining ultra-high nuclear density (~10¹⁷ kg m⁻³).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Atomic radius ~10⁻¹⁰ m; nuclear radius ~10⁻¹⁵ m (10⁵× smaller radius, ~10¹⁵× smaller volume).',
      ],
    },
    {
      id: 'ch2-mod-2-4',
      code: '2.4',
      title: "Rutherford's Nuclear Model",
      shortTitle: "Rutherford's Nuclear Model",
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Rutherford’s historical nuclear model placed all protons (and later neutrons) in a dense, positively charged core at the center while negatively charged electrons revolved in outer circular orbits bound by electrostatic attraction.',
      keyPoints: [
        {
          id: 'kp-2-4-1',
          text: 'Core postulates: (1) Positive charge and nearly all mass reside in the central nucleus; (2) Electrons revolve around the nucleus at high speeds so electrostatic attraction balances centripetal needs; (3) Net nuclear charge $+Ze$ equals total electronic charge $-Ze$ in neutral atoms.',
        },
        {
          id: 'kp-2-4-2',
          text: 'Pedagogical caveat: the planetary circular-orbit imagery was historically crucial for discovering the nucleus, NOT a valid quantum-mechanical picture of electron states in real atoms.',
        },
      ],
      traps: [
        {
          id: 'trap-2-4',
          trap: 'Treating electrons as tiny planets traveling along well-defined Newtonian ellipses/circles.',
          correction: 'Modern quantum mechanics replaces classical orbits with spatial wave-function orbitals $\\psi_{nlm}$.',
        },
      ],
      rapidSummary: [
        'Tiny +Ze heavy nucleus + outer electrons held by Coulomb attraction (historical nuclear picture).',
      ],
    },
    {
      id: 'ch2-mod-2-5',
      code: '2.5',
      title: "Limitations of Rutherford's Classical Model",
      shortTitle: 'Stability & Spectrum Failure',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'According to Maxwell’s classical electrodynamics, any accelerated charged particle radiates electromagnetic waves; an orbiting electron experiences constant centripetal acceleration, so it should radiate energy continuously and spiral into the nucleus within ~10⁻⁸ s emitting a continuous spectrum — contradicting both atomic stability and sharp line spectra.',
      keyPoints: [
        {
          id: 'kp-2-5-1',
          text: 'Failure 1 (Atomic Stability): Classical radiation loss drains mechanical energy continuously, predicting catastrophic nuclear collapse in $\\sim 10^{-8}\\text{ s}$ (which does NOT occur in real stable atoms).',
        },
        {
          id: 'kp-2-5-2',
          text: 'Failure 2 (Discrete Line Spectra): A continuously shrinking orbit would produce a continuous rainbow smear of emitted frequencies, whereas gases actually emit discrete element-specific lines.',
        },
        {
          id: 'kp-2-5-3',
          text: 'Failure 3 (Electronic Structure): Rutherford’s model offered no rule fixing permitted energies or electron arrangements in shells/orbitals.',
        },
      ],
      traps: [
        {
          id: 'trap-2-5',
          trap: 'Saying uniform circular motion has zero acceleration so an orbiting electron wouldn’t radiate classically.',
          correction:
            'Even at constant speed, velocity direction changes continuously ($a_c = v^2/r \\neq 0$), so Maxwell’s classical theory forces continuous radiation.',
        },
      ],
      rapidSummary: [
        'Maxwell electrodynamics + circular acceleration ⇒ classical collapse in ~10⁻⁸ s + continuous smear (both disproved by stable atoms & sharp line spectra).',
      ],
    },
    {
      id: 'ch2-mod-2-6',
      code: '2.6',
      title: 'Distance of Closest Approach & Model Evolution Matrix',
      shortTitle: 'Closest Approach & Comparison',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'In a head-on ($b = 0$) collision, an α-particle momentarily stops at distance $r_{\\min}$ from a stationary $+Ze$ nucleus when its entire initial kinetic energy $K$ converts into electrostatic potential energy: $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r_{\\min}}$.',
      formulas: [
        {
          id: 'form-2-6-1',
          title: 'Distance of Closest Approach (Head-On α Collision)',
          latex: String.raw`K = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}`,
          symbols: 'K: initial α kinetic energy, Z: target atomic number, 1/(4πε₀) ≈ 8.988 × 10⁹ N m² C⁻²',
          units: 'm (often converted to fm = 10⁻¹⁵ m)',
          condition: 'Assumes head-on approach (b=0), stationary heavy nucleus (no recoil), purely Coulomb repulsion (no strong nuclear force overlap).',
          isExtension: true,
        },
      ],
      workedExamples: [
        {
          id: 'ex-2-6-1',
          title: 'Closest Approach to Gold Nucleus for 5.5 MeV α-Particle',
          prompt:
            'A $5.5\\text{ MeV}$ α-particle approaches a stationary gold nucleus ($Z = 79$) head-on. Using $\\frac{e^2}{4\\pi\\varepsilon_0} \\approx 1.44\\text{ MeV}\\cdot\\text{fm}$, calculate $r_{\\min}$ and compare it with gold nuclear radius $R_{\\text{Au}} \\approx 7\\text{ fm}$.',
          assumptions: [
            'Head-on path (b = 0), heavy Au nucleus M ≫ m_α (negligible recoil).',
            'Valid purely Coulomb check since r_min > nuclear touch radius.',
          ],
          steps: [
            String.raw`r_{\min} = \frac{2 Z (e^2 / 4\pi\varepsilon_0)}{K} = \frac{2 \times 79 \times 1.44\text{ MeV}\cdot\text{fm}}{5.5\text{ MeV}}.`,
            String.raw`r_{\min} = \frac{227.52}{5.5} \approx 41.37\text{ fm} = 4.14 \times 10^{-14}\text{ m}.`,
            String.raw`\text{Since } 41.4\text{ fm} \gg 7\text{ fm}, \text{ the } \alpha\text{-particle reflects electrostatically outside strong-force range!}`,
          ],
          finalAnswerLatex: String.raw`r_{\min} \approx 41.4\text{ fm} \ (4.14 \times 10^{-14}\text{ m})`,
          takeaway: 'Using e²/(4πε₀) = 1.44 MeV·fm saves huge exponent arithmetic on exam numericals!',
          isQuickCore: true,
          isExtension: true,
        },
        {
          id: 'ex-2-6-2',
          title: 'Ratio of Closest Approaches for Two Targets at Equal Kinetic Energy',
          prompt:
            'Two identical α-beams of equal kinetic energy $K$ scatter head-on from aluminium ($Z = 13$) and silver ($Z = 47$). Compare $r_{\\min,\\text{Al}} : r_{\\min,\\text{Ag}}$.',
          steps: [
            String.raw`\text{For fixed } K \text{ and projectile charge } (+2e), \quad r_{\min} \propto Z.`,
            String.raw`\frac{r_{\min,\text{Al}}}{r_{\min,\text{Ag}}} = \frac{13}{47} \approx 0.277.`,
          ],
          finalAnswerLatex: String.raw`r_{\min,\text{Al}} : r_{\min,\text{Ag}} = 13 : 47`,
          takeaway: 'Higher target Z halts the same α-particle farther from the nuclear center; higher K penetrates closer (r_min ∝ Z/K).',
          isExtension: true,
        },
      ],
      tables: [
        {
          title: 'Historical Evolution of Atomic Models (Dalton → Quantum Mechanical)',
          headers: ['Model', 'Charge & Mass View', 'Electron Picture', 'Key Triumph', 'Major Limitation'],
          rows: [
            { cells: ['Dalton (1808)', 'Indivisible solid sphere', 'None', 'Combination mass laws', 'Ignored subatomic structure & isotopes'] },
            { cells: ['Thomson (1898)', 'Uniform diffuse +ve sphere', 'Embedded stationary e⁻', 'Electroneutrality', 'Failed large-angle α scattering'] },
            { cells: ['Rutherford (1911)', 'Tiny heavy +Ze nucleus', 'Accelerating classical orbits', 'α scattering & nuclear size', 'Classical collapse + continuous spectra failure'] },
            { cells: ['Bohr (1913)', 'Stationary +Ze nucleus', 'Quantized orbits (mvr=nℏ)', 'H line spectra & R_H', 'Failed multi-electron atoms, Zeeman/Stark & fine lines'] },
            { cells: ['Quantum (1926+)', 'Nucleus + potential V(r)', 'Wave-function orbitals ψ(r,θ,φ)', 'Complete spectra, bonding & periodicity', 'Exact analytical solutions limited to 1-e⁻ atoms'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-2-6',
          trap: 'Forgetting the factor of 2 in 2Ze² for an α-particle (+2e) versus +1e for a proton.',
          correction:
            'Charge product $q_1 q_2$ equals $(+2e)(+Ze) = 2Ze^2$ for $\\alpha$, whereas for a proton it is $(+e)(+Ze) = Ze^2$.',
          isExtension: true,
        },
      ],
      rapidSummary: [
        '$r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K} \\propto \\frac{Z}{K}$ gives upper bound on nuclear radius.',
        'Model evolution: Dalton → Thomson → Rutherford → Bohr → Modern Schrödinger Quantum Model.',
      ],
    },
  ],
  masterSummary: [
    'Thomson’s uniform positive sphere cannot produce strong Coulomb fields required for wide-angle α deflections.',
    'Geiger–Marsden scattering localized mass & +Ze into an ultradense nucleus (~10⁻¹⁵ m inside ~10⁻¹⁰ m atom).',
    'Classical Maxwell radiation causes orbiting electrons to spiral inward (~10⁻⁸ s) and prevents sharp line spectra.',
    'Head-on α closest approach: $r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}$ (outside strong nuclear force range).',
  ],
  revisionChecklist: [
    'Map all 3 Geiger–Marsden observations to nuclear conclusions.',
    'State atomic (~10⁻¹⁰ m) vs nuclear (~10⁻¹⁵ m) scale ratios accurately.',
    'Explain why uniform circular motion still violates classical stability via acceleration radiation.',
    'Solve head-on closest-approach numericals using 1.44 MeV·fm or SI Coulomb constant.',
    'Compare Dalton, Thomson, Rutherford, Bohr, and Quantum Mechanical models clearly.',
  ],
};
