import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_QUANTUM_MODEL: ChemTopicData = {
  id: 'ch2-t6-quantum',
  number: 6,
  title: 'Quantum Mechanical Model of Atom',
  shortTitle: 'Quantum Mechanical Model',
  priority: 'Very High',
  estimatedMinutes: 85,
  recommendedModulesLabel: '12 Structured Modules',
  syllabusCoverage: [
    'Introduction to quantum mechanics & Orbit vs. Orbital distinctions',
    'Schrödinger wave equation Ĥψ = Eψ, |ψ|² density & normalization ∫|ψ|² dτ = 1',
    'Principal quantum number n (shells, n², 2n² capacities)',
    'Azimuthal quantum number l (subshells s,p,d,f, 2l+1, L = √[l(l+1)]ℏ)',
    'Magnetic (m_l, L_z = m_l ℏ) & intrinsic Spin (m_s = ±1/2) quantum numbers',
    'Complete quantum-number rules, validity & Σ(2l+1) = n² derivation',
    'Shapes, phase lobes & nodal surfaces of s, p, d, f atomic orbitals',
    'Radial & angular nodes (n−l−1, l) + Radial probability P(r) = 4πr²|ψ|² vs |ψ|²',
    'Orbital energies, penetration (s > p > d > f), shielding Z_eff & degeneracy',
    'Aufbau principle & Madelung (n + l) orbital filling order',
    'Pauli exclusion, Hund rule, electronic configs (H–Kr), Cr/Cu & ns-first ionization',
    'Paramagnetism, diamagnetism, spin-only magnetic moment μ = √[u(u+2)] BM & numericals',
  ],
  overviewSummary:
    'Modern wave-mechanical picture of atomic structure: orbitals as spatial quantum states ($\\hat{H}\\psi = E\\psi$), the four quantum numbers $(n, l, m_l, m_s)$, analytic shapes and phase signs of $s, p, d, f$ orbitals, radial vs. probability density distributions, penetration/shielding, Aufbau/Pauli/Hund filling, transition-metal configurations ($\\text{Cr}, \\text{Cu}, \\text{Fe}^{3+}, \\text{Cu}^+$), and magnetic moments.',
  modules: [
    {
      id: 'ch2-mod-6-1',
      code: '6.1',
      title: 'Quantum Mechanics Overview: Orbit vs. Orbital',
      shortTitle: 'Orbit vs. Orbital',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Classical Newtonian mechanics breaks down at subatomic scales where electron wave wavelengths match atomic radii; quantum mechanics replaces definite 2D circular Bohr "orbits" with 3D spatial wave-function states called "atomic orbitals" describing probability distributions.',
      tables: [
        {
          title: 'Historical Bohr Orbit vs. Quantum-Mechanical Orbital',
          headers: ['Feature', 'Bohr Orbit (Historical)', 'Quantum-Mechanical Orbital'],
          rows: [
            { cells: ['Meaning', 'Well-defined 2D circular trajectory around nucleus', 'Quantum state ψ(r,θ,φ) giving 3D probability density |ψ|²'] },
            { cells: ['Heisenberg Compatibility', 'Violates ΔxΔp ≥ ℏ/2 (simultaneous r & v)', 'Fully consistent with uncertainty principle'] },
            { cells: ['Spatial Geometry', 'All orbits planar circular (n fixed)', 'Spherical (s), dumbbell (p), cloverleaf (d), multi-lobed (f)'] },
            { cells: ['Quantum Characterization', 'Single number n', 'Three spatial quantum numbers (n, l, m_l); + m_s for spin state'] },
            { cells: ['Max Electrons', 'Assumed 2n² per circular shell', 'Strictly ≤ 2 electrons with opposite spins per orbital'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-1-1',
          text: 'Boundary caveat: An orbital is a mathematical quantum state, NOT a physical hollow shell or hard wall — textbook orbital shapes display chosen 90% boundary probability surfaces or wave-function contours.',
        },
      ],
      traps: [
        {
          id: 'trap-6-1',
          trap: 'Calling an orbital a circular ring or saying electrons travel along dumbbell outlines.',
          correction: 'Boundary surfaces merely enclose ~90% of total probability $\\int |\\psi|^2 d\\tau$; electrons do NOT follow classical looping tracks along the lobes.',
        },
      ],
      rapidSummary: [
        'Orbit = historical planar ring (violates ΔxΔp); Orbital = 3D quantum wave state ψ(n, l, m_l).',
      ],
    },
    {
      id: 'ch2-mod-6-2',
      code: '6.2',
      title: 'Schrödinger Equation, |ψ|² & Wave-Function Phase',
      shortTitle: 'Schrödinger Eq & |ψ|²',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Erwin Schrödinger (1926) formulated the fundamental eigenvalue equation $\\hat{H}\\psi = E\\psi$, whose standing-wave solutions $\\psi_{nlm}(r,\\theta,\\phi)$ quantize atomic energies $E_n$ automatically while $|\\psi|^2$ specifies local electron probability density.',
      formulas: [
        {
          id: 'form-6-2-1',
          title: 'Time-Independent Schrödinger Equation & Normalization',
          latex: String.raw`\hat{H}\psi = E\psi \iff -\frac{\hbar^2}{2m}\nabla^2\psi + V\psi = E\psi, \qquad \int_{\text{all space}} |\psi|^2\,d\tau = 1`,
          symbols: 'Ĥ: total energy Hamiltonian operator, ψ: spatial wave function, V: potential energy, |ψ|²: probability density',
          units: 'E in J or eV; |ψ|² in m⁻³ (probability per unit volume)',
          condition: 'Allowed bound-state solutions ψ must be finite, single-valued, continuous, and normalizable to 1.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-2-1',
          text: 'Probability density $|\\psi(x,y,z)|^2$ is probability PER UNIT VOLUME (dimension $[L^{-3}]$), so probability of finding the electron inside tiny volume $d\\tau$ is $|\\psi|^2 d\\tau$ (always $\\ge 0$).',
        },
        {
          id: 'kp-6-2-2',
          text: 'WAVE-FUNCTION PHASE SIGN ($+$ vs $-$): $\\psi$ itself can be positive or negative across different lobes (essential for constructive vs antibonding orbital overlap!), and this **phase sign has NOTHING to do with electric charge** ($e^-$ charge is always $-e$) or negative probability ($|\\psi|^2 \\ge 0$)!',
        },
      ],
      traps: [
        {
          id: 'trap-6-2-sign',
          trap: 'Assuming a negative (−) lobe of a 2p orbital carries negative charge while the (+) lobe is positively charged, or represents negative probability.',
          correction: 'Sign of $\\psi$ is purely mathematical wave phase; electric charge is everywhere $-e$, and probability density $|\\psi|^2$ is always $\\ge 0$ (zero on nodes).',
        },
      ],
      rapidSummary: [
        '$\\hat{H}\\psi = E\\psi$; $\\psi$ carries phase sign ($\\pm$), $|\\psi|^2 \\ge 0$ gives probability density, and $\\int|\\psi|^2\\,d\\tau = 1$.',
      ],
    },
    {
      id: 'ch2-mod-6-3',
      code: '6.3',
      title: 'Principal Quantum Number (n)',
      shortTitle: 'Principal Number n',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Solving the radial Schrödinger equation introduces the principal quantum number $n \\in \\{1, 2, 3, \\dots\\}$ determining shell designation (K, L, M, N…), characteristic orbital size, hydrogenic energy $E_n = -13.6 Z^2/n^2$, total subshells ($n$), orbitals ($n^2$), and electron ceiling ($2n^2$).',
      formulas: [
        {
          id: 'form-6-3-1',
          title: 'Shell Subshell, Orbital & Electron Capacities',
          latex: String.raw`\text{Subshells in shell } n = n, \qquad \text{Orbitals in shell } n = n^2, \qquad \text{Max } e^- = 2n^2`,
          symbols: 'n = 1 (K), 2 (L), 3 (M), 4 (N), ...',
          units: 'Integer state counts',
          condition: 'In multi-electron atoms, orbital energy depends on BOTH n and l (subshells within a shell split!).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-3-1',
          title: 'Orbitals & Electron Capacity in Fourth (N) Shell',
          prompt: 'How many subshells, atomic orbitals, and maximum electrons can exist in the $n = 4$ (N) shell?',
          steps: [
            String.raw`\text{Subshells } = n = 4\ (4s,\ 4p,\ 4d,\ 4f).`,
            String.raw`\text{Total orbitals } = n^2 = 4^2 = 16\ (1 + 3 + 5 + 7 = 16).`,
            String.raw`\text{Maximum electrons } = 2n^2 = 2(16) = 32\text{ electrons.}`,
          ],
          finalAnswerLatex: String.raw`4\text{ subshells},\quad 16\text{ orbitals},\quad 32\text{ max electrons}`,
          takeaway: 'Every shell n has exactly n subshells, n² orbitals, and 2n² total electron capacity!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '$n \\ge 1$: Shell $K, L, M, N$; subshells $= n$, orbitals $= n^2$, max electrons $= 2n^2$.',
      ],
    },
    {
      id: 'ch2-mod-6-4',
      code: '6.4',
      title: 'Azimuthal Quantum Number (l)',
      shortTitle: 'Azimuthal Number l',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The azimuthal (orbital angular momentum) quantum number $l$ runs from $0$ to $n - 1$, specifying subshell letter ($s, p, d, f$), 3D angular shape, angular nodes ($l$), orbital count ($2l+1$), and quantum angular momentum magnitude $L = \\sqrt{l(l+1)}\\,\\hbar$.',
      tables: [
        {
          title: 'Subshell Designations & Capacities by Azimuthal l',
          headers: ['Value of l', 'Subshell Symbol', 'Allowed in Shells', 'Orbitals (2l+1)', 'Max e⁻ 2(2l+1)', 'Quantum |L| = √[l(l+1)]ℏ'],
          rows: [
            { cells: ['0', 's (sharp)', 'n ≥ 1 (1s, 2s, ...)', '1', '2', '0 (NOT 1ℏ!)'] },
            { cells: ['1', 'p (principal)', 'n ≥ 2 (2p, 3p, ...)', '3', '6', '√2 ℏ'] },
            { cells: ['2', 'd (diffuse)', 'n ≥ 3 (3d, 4d, ...)', '5', '10', '√6 ℏ'] },
            { cells: ['3', 'f (fundamental)', 'n ≥ 4 (4f, 5f, ...)', '7', '14', '√12 ℏ = 2√3 ℏ'] },
          ],
        },
      ],
      formulas: [
        {
          id: 'form-6-4-1',
          title: 'Quantum Orbital Angular Momentum & Subshell Capacities',
          latex: String.raw`l \in \{0, 1, \dots, n - 1\}, \qquad L = \sqrt{l(l + 1)}\,\hbar, \qquad N_{\text{orb}} = 2l + 1`,
          symbols: 'L: orbital angular momentum magnitude, 2l+1: number of degenerate orbitals in a free atom subshell',
          units: 'L in J·s (ℏ units)',
          condition: 'Notice for ANY s electron (1s, 2s, 3s), l = 0 gives ZERO true orbital angular momentum L = 0!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-4-1',
          title: 'Orbital Angular Momentum & Electron Capacity of 3d Subshell',
          prompt: 'Calculate the quantum orbital angular momentum magnitude $L$ and maximum electron occupancy of a $3d$ subshell.',
          steps: [
            String.raw`\text{For } 3d:\ n = 3,\ l = 2.`,
            String.raw`L = \sqrt{2(2+1)}\,\hbar = \sqrt{6}\,\hbar.`,
            String.raw`\text{Orbitals } = 2(2)+1 = 5 \implies \text{max electrons } = 2(5) = 10.`,
          ],
          finalAnswerLatex: String.raw`L = \sqrt{6}\,\hbar,\quad 5\text{ orbitals (10 electrons max)}`,
          takeaway: 'Never confuse subshell capacity (10 e⁻ for d) with orbital count (5 orbitals for d)!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-6-4-bohr',
          trap: 'Computing orbital angular momentum of a 2s or 3p electron via Bohr’s L = nℏ instead of √[l(l+1)]ℏ.',
          correction: 'True quantum orbital angular momentum uses **$l$**, NOT $n$: for $2s$ ($l=0$), $L = 0$; for $3p$ ($l=1$), $L = \\sqrt{2}\\hbar$.',
        },
        {
          id: 'trap-6-4-d',
          trap: 'Saying a d subshell contains 10 orbitals.',
          correction: 'A $d$ subshell contains **$5$ orbitals** ($2l+1 = 5$) holding up to **$10$ electrons**.',
        },
      ],
      rapidSummary: [
        '$0 \\le l \\le n-1$; orbitals $= 2l+1$; max electrons $= 2(2l+1)$; $|L| = \\sqrt{l(l+1)}\\hbar$.',
      ],
    },
    {
      id: 'ch2-mod-6-5',
      code: '6.5',
      title: 'Magnetic (mₗ) & Electron Spin (mₛ) Quantum Numbers',
      shortTitle: 'Magnetic & Spin Numbers',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Magnetic quantum number $m_l \\in \\{-l, \\dots, 0, \\dots, +l\\}$ quantizes spatial orientation and z-axis angular momentum projection $L_z = m_l \\hbar$; spin projection $m_s \\in \\{+1/2, -1/2\\}$ describes intrinsic electron spin angular momentum ($s = 1/2$, two internal states per orbital).',
      formulas: [
        {
          id: 'form-6-5-1',
          title: 'Z-Component Projection & Spin Magnitude',
          latex: String.raw`m_l \in \{-l, \dots, 0, \dots, +l\}, \qquad L_z = m_l\hbar, \qquad m_s = \pm\frac{1}{2}`,
          symbols: 'L_z: z-projection of orbital angular momentum; spin magnitude S = √[s(s+1)]ℏ = (√3/2)ℏ with s=1/2',
          units: 'ℏ',
          condition: 'Real Cartesian orbitals (e.g., p_x, p_y) are real linear combinations of m_l = ±1 eigenstates; p_z corresponds cleanly to m_l = 0.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-5-1',
          text: 'INTRINSIC SPIN CAVEAT: Electron spin ($m_s = \\pm 1/2$) is purely quantum relativistic angular momentum, NOT literal classical spinning of a charged marble around its axis (which would require equatorial surface speed > $100c$!).',
        },
        {
          id: 'kp-6-5-2',
          text: 'Basis convention: While $p_z$ ($m_l=0$) and $d_{z^2}$ ($m_l=0$) are unique $m_l$ eigenstates, $(p_x, p_y)$, $(d_{xz}, d_{yz})$, and $(d_{xy}, d_{x^2-y^2})$ are real linear combinations $\\frac{1}{\\sqrt{2}}(|+m\\rangle \\pm |-m\\rangle)$, so do NOT assign $p_x$ rigidly to $+1$ and $p_y$ to $-1$ without noting convention.',
        },
      ],
      interactiveTool: 'quantum-number-validator',
      workedExamples: [
        {
          id: 'ex-6-5-1',
          title: 'Screening Valid vs. Forbidden Quantum Sets (2d, 3f, etc.)',
          prompt:
            'Test validity of: (A) $(2, 2, 0, +\\frac{1}{2})$, (B) $(3, 3, -1, -\\frac{1}{2})$, (C) $(4, 2, -2, +\\frac{1}{2})$, (D) $(3, 1, +2, +\\frac{1}{2})$, and (E) $(2, 0, 0, 0)$.',
          steps: [
            String.raw`\text{(A) Invalid: } n=2 \implies l \le 1;\ l=2 \text{ would be } 2d \text{ (forbidden).}`,
            String.raw`\text{(B) Invalid: } n=3 \implies l \le 2;\ l=3 \text{ would be } 3f \text{ (forbidden).}`,
            String.raw`\text{(C) Valid: } 4d \text{ orbital } (n=4, l=2, |m_l|\le 2, m_s=+1/2).`,
            String.raw`\text{(D) Invalid: } l=1 \implies m_l \in \{-1,0,+1\},\text{ so } m_l=+2 \text{ is impossible.}`,
            String.raw`\text{(E) Invalid: } m_s \text{ for an electron can ONLY be } \pm 1/2, \text{ never } 0.`,
          ],
          finalAnswerLatex: String.raw`\text{Only (C) } (4, 2, -2, +1/2)\text{ is valid}`,
          takeaway: 'Always verify all 4 rules sequentially: n ≥ 1 integer, 0 ≤ l ≤ n−1, |m_l| ≤ l, m_s ∈ {+1/2, −1/2}.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-6-5',
          trap: 'Saying electron spin arises from a microscopic sphere spinning clockwise vs counterclockwise.',
          correction: 'Spin is an **intrinsic quantum degree of freedom** ($s = 1/2$, two Hilbert projections $+1/2$ and $-1/2$), NOT classical surface rotation.',
        },
      ],
      rapidSummary: [
        '$m_l \\in [-l, +l]$ gives $2l+1$ orientations; $m_s = \\pm 1/2$ gives at most 2 spin states per spatial orbital.',
      ],
    },
    {
      id: 'ch2-mod-6-6',
      code: '6.6',
      title: 'Complete Quantum-Number Relationships & Σ(2l+1) = n²',
      shortTitle: 'Quantum-Number Relationships',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Master lookup summarizing allowed ranges, physical interpretations, state counting identities ($\\sum_{l=0}^{n-1}(2l+1) = n^2$), and distinguishing **possible quantum states** in a shell from **actual ground-state occupancy** in a specific element.',
      derivations: [
        {
          id: 'deriv-6-6',
          title: 'Proof that Total Orbitals in Shell n Equals n²',
          steps: [
            String.raw`\text{Shell } n \text{ allows } l = 0, 1, 2, \dots, n - 1.`,
            String.raw`\text{Subshell } l \text{ provides } (2l + 1) \text{ orbitals.}`,
            String.raw`\text{Sum the arithmetic progression: } \sum_{l=0}^{n-1} (2l+1) = 1 + 3 + 5 + \dots + (2n-1).`,
            String.raw`\text{Using } S = \frac{\text{terms}}{2}(\text{first} + \text{last}) = \frac{n}{2}(1 + 2n - 1) = n^2.`,
          ],
          conclusionLatex: String.raw`\sum_{l=0}^{n-1} (2l + 1) = n^2, \qquad \text{Max } e^- = 2n^2`,
        },
      ],
      tables: [
        {
          title: 'Master Summary of the Four Quantum Numbers',
          headers: ['Symbol & Name', 'Allowed Values', 'Comes From', 'Determines Primarily', 'Key Restriction / Trap'],
          rows: [
            { cells: ['n (Principal)', '1, 2, 3, ...', 'Schrödinger radial eq.', 'Shell, size, H-atom E_n', 'n ≠ 0; multi-e⁻ E depends on (n, l)'] },
            { cells: ['l (Azimuthal)', '0, 1, ..., n−1', 'Schrödinger angular eq.', 'Subshell s/p/d/f, |L|, ang. nodes', 'l < n strictly (no 1p, 2d, 3f)'] },
            { cells: ['m_l (Magnetic)', '−l, ..., 0, ..., +l', 'Schrödinger φ eq.', 'Spatial orientation & L_z = m_l ℏ', '|m_l| ≤ l; 2l+1 orbitals per subshell'] },
            { cells: ['m_s (Spin)', '+1/2, −1/2', 'Relativistic Dirac eq.', 'Intrinsic spin projection S_z', 'No 4th number restriction on (n,l,m_l)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-6-1',
          title: 'Filtered Electron Counts by Subsets of Quantum Numbers',
          prompt: 'How many electrons in a neutral atom can simultaneously satisfy: (a) $n = 4, m_s = +\\frac{1}{2}$ and (b) $n = 3, l = 2, m_l = 0$?',
          steps: [
            String.raw`\text{(a) Shell } n=4 \text{ holds } n^2 = 16\text{ orbitals. Each orbital holds 1 electron with } m_s = +1/2 \implies 16\text{ electrons.}`,
            String.raw`\text{(b) } (n=3, l=2, m_l=0) \text{ specifies ONE single } 3d_{z^2} \text{ orbital} \implies \text{max } 2\text{ electrons } (m_s = \pm 1/2).`,
          ],
          finalAnswerLatex: String.raw`\text{(a) } 16\text{ electrons};\quad \text{(b) } 2\text{ electrons}`,
          takeaway: 'Specifying (n, l, m_l) locks in a single orbital (max 2 e⁻); adding m_s locks in a single electron (max 1 e⁻)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Total shell states vs occupied states differ: Ca ($Z=20$) has $n=4$ possible capacity 32 $e^-$, but only 2 $e^-$ occupy $4s$ in its ground state.',
      ],
    },
    {
      id: 'ch2-mod-6-7',
      code: '6.7',
      title: 'Shapes & Phase Surfaces of s, p, d & f Atomic Orbitals',
      shortTitle: 'Atomic Orbital Shapes',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each subshell displays distinct angular symmetry: $s$ orbitals are spherically symmetric; $p$ orbitals ($p_x, p_y, p_z$) are orthogonal dumbbells separated by one nodal plane; four $3d$ orbitals ($d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}$) have four cloverleaf lobes while $d_{z^2}$ has two axial lobes + an opposite-phase equatorial torus and two nodal cones.',
      keyPoints: [
        {
          id: 'kp-6-7-1',
          text: '$s$ Orbitals ($l=0$): Spherically symmetric around all directions; $1s < 2s < 3s$ grow in size and insert nested spherical radial nodes ($0, 1, 2$).',
        },
        {
          id: 'kp-6-7-2',
          text: '$p$ Orbitals ($l=1$): Three mutually perpendicular dumbbells aligned along $x, y, z$ axes ($p_x, p_y, p_z$) with opposite $\\pm\\psi$ phases across the origin separated by nodal planes $x=0$ ($yz$), $y=0$ ($xz$), and $z=0$ ($xy$).',
        },
        {
          id: 'kp-6-7-3',
          text: '$d$ Orbitals ($l=2$): Three $t_{2g}$ orbitals ($d_{xy}, d_{xz}, d_{yz}$) lie BETWEEN coordinate axes (lobes along $\\pm 45^\\circ$, nodal planes = coordinate planes); two $e_g$ orbitals point ALONG axes: $d_{x^2-y^2}$ along $\\pm x, \\pm y$ (nodal planes $x=\\pm y$), and $d_{z^2} \\propto (3\\cos^2\\theta - 1)$ along $\\pm z$ with a negative donut ring in $xy$-plane and two nodal CONES at $\\theta \\approx 54.7^\\circ, 125.3^\\circ$.',
        },
        {
          id: 'kp-6-7-4',
          text: 'Supporting Extension — $f$ Orbitals ($l=3$): Seven complex multi-lobed orbitals ($n\\ge 4$) featuring $l = 3$ angular nodal surfaces (planes/cones), selectable in the explorer below.',
        },
      ],
      diagrams: ['orbital-shapes-and-aufbau'],
      diagramCaptions: {
        'orbital-shapes-and-aufbau':
          'Phase-signed cross sections for 1s (spherical), 2p_z (1 nodal plane), and 3d_z² (2 lobes + equatorial ring + 2 nodal cones).',
      },
      interactiveTool: 'atomic-orbital-explorer',
      traps: [
        {
          id: 'trap-6-7-torus',
          trap: 'Describing the equatorial ring of 3dz² as an "electron belt" or thinking 3dz² has NO angular nodes because its nodes aren’t flat planes.',
          correction: 'Every $3d$ orbital has **$2$ angular nodes**: $3d_{z^2}$ has TWO **nodal cones** ($3\\cos^2\\theta - 1 = 0$), separating its $+\\psi$ z-lobes from its $-\\psi$ equatorial collar.',
        },
      ],
      rapidSummary: [
        '$p$: 3 orthogonal dumbbells ($1$ nodal plane each). $d$: 4 cloverleaves ($xy, xz, yz, x^2-y^2$) + $d_{z^2}$ ($z$-lobes + torus + 2 cones).',
      ],
    },
    {
      id: 'ch2-mod-6-8',
      code: '6.8',
      title: 'Radial/Angular Nodes & Radial Probability Distribution',
      shortTitle: 'Nodes & Radial P(r)',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For any hydrogenic orbital $\\psi_{nlm} = R_{nl}(r)Y_{lm}(\\theta,\\phi)$: total nodes $= n - 1$, angular nodes $= l$, and radial (spherical) nodes $= n - l - 1$. Crucially, probability density $|\\psi_{1s}|^2$ peaks AT the nucleus ($r=0$), whereas shell-integrated radial probability $P(r) = 4\\pi r^2 |\\psi_{1s}|^2$ vanishes at $r=0$ and peaks at $r = a_0$!',
      formulas: [
        {
          id: 'form-6-8-1',
          title: 'Node Counting Laws & Radial Probability Conventions',
          latex: String.raw`\text{Total nodes} = n - 1, \quad \text{Angular nodes} = l, \quad \text{Radial nodes} = n - l - 1`,
          symbols: 'Radial nodes = spherical zero-amplitude shells at specific r > 0; Angular nodes = nodal planes/cones passing through nucleus',
          units: 'Nonnegative integers (excluding r → ∞)',
          condition: 'Radial probability: P(r) = r²|R_{nl}(r)|² (for normalized radial part ∫r²|R|²dr = 1), equal to 4πr²|ψ(r)|² for normalized full s-wave ψ.',
        },
      ],
      tables: [
        {
          title: 'Complete Hydrogenic Orbital Node Matrix (1s through 4f)',
          headers: ['Orbital', 'n', 'l', 'Radial Nodes (n−l−1)', 'Angular Nodes (l)', 'Total Nodes (n−1)'],
          rows: [
            { cells: ['1s', '1', '0', '0', '0', '0'] },
            { cells: ['2s', '2', '0', '1', '0', '1'] },
            { cells: ['2p', '2', '1', '0', '1', '1'] },
            { cells: ['3s', '3', '0', '2', '0', '2'] },
            { cells: ['3p', '3', '1', '1', '1', '2'] },
            { cells: ['3d', '3', '2', '0', '2', '2'] },
            { cells: ['4s', '4', '0', '3', '0', '3'] },
            { cells: ['4p', '4', '1', '2', '1', '3'] },
            { cells: ['4d', '4', '2', '1', '2', '3'] },
            { cells: ['4f', '4', '3', '0', '3', '3'] },
          ],
        },
      ],
      diagrams: ['probability-density-vs-radial'],
      diagramCaptions: {
        'probability-density-vs-radial':
          'Analytical curves: |ψ₁ₛ(r)|² peaks at r=0 while spherical shell volume 4πr² forces P₁ₛ(r) = 0 at r=0 and peak at r = a₀; 2s has radial node at r = 2a₀.',
      },
      interactiveTool: 'radial-probability-explorer',
      workedExamples: [
        {
          id: 'ex-6-8-1',
          title: 'Node Counts & Finding Exact 1s Most Probable Radius',
          prompt:
            '(a) Determine radial, angular, and total nodes for $3p$ and $4f$ orbitals. (b) Using $R_{10}(r) = 2 a_0^{-3/2} e^{-r/a_0}$, prove that the radial probability $P_{1s}(r) = r^2 |R_{10}(r)|^2$ peaks at $r = a_0$.',
          steps: [
            String.raw`\text{(a) } 3p\ (n=3, l=1):\ \text{Radial} = 3 - 1 - 1 = 1,\ \text{Angular} = 1,\ \text{Total} = 2.`,
            String.raw`4f\ (n=4, l=3):\ \text{Radial} = 4 - 3 - 1 = 0,\ \text{Angular} = 3,\ \text{Total} = 3.`,
            String.raw`\text{(b) } P_{1s}(r) = \frac{4}{a_0^3} r^2 e^{-2r/a_0}. \text{ Maximize: } \frac{dP}{dr} = \frac{4}{a_0^3}e^{-2r/a_0}\left(2r - \frac{2r^2}{a_0}\right) = 0 \implies r = a_0.`,
          ],
          finalAnswerLatex: String.raw`3p: (1,1,2);\quad 4f: (0,3,3);\quad r_{\text{most probable}}(1s) = a_0`,
          takeaway: 'Notice the sharp distinction: |ψ₁ₛ|² is MAXIMUM at r = 0, while spherical shell volume 4πr² vanishes at r = 0 making P₁ₛ(r) peak at r = a₀!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-6-8-1s',
          trap: 'Saying probability of finding a 1s electron is zero at r = 0 in terms of density |ψ|², OR saying |ψ₁ₛ|² peaks at a₀.',
          correction: 'At $r=0$, density $|\\psi_{1s}(0)|^2$ is **MAXIMUM**, whereas radial probability **density per radial shell** $4\\pi r^2|\\psi_{1s}|^2$ is **ZERO** because shell volume $4\\pi r^2\\,dr \\to 0$!',
        },
      ],
      rapidSummary: [
        'Nodes: Radial $= n-l-1$, Angular $= l$, Total $= n-1$.',
        'For $1s$: $|\\psi|^2$ peaks at $r=0$; $P(r) = 4\\pi r^2|\\psi|^2$ peaks at $r = a_0$.',
      ],
    },
    {
      id: 'ch2-mod-6-9',
      code: '6.9',
      title: 'Orbital Energies, Penetration & Shielding',
      shortTitle: 'Penetration & Shielding',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In 1-electron H atoms ($V = -e^2/4\\pi\\varepsilon_0 r$), all subshells of the same $n$ are degenerate ($2s = 2p$, $3s = 3p = 3d$). In multi-electron atoms, inner electrons shield nuclear charge ($Z_{\\text{eff}} \\approx Z - S$) and subshells split because orbitals with greater inner nuclear **penetration** ($s > p > d > f$ within shell $n$) experience larger $Z_{\\text{eff}}$ and lower energy!',
      formulas: [
        {
          id: 'form-6-9-1',
          title: 'Effective Nuclear Charge & Same-Shell Penetration Trend',
          latex: String.raw`Z_{\text{eff}} \approx Z - S, \qquad \text{Penetration (fixed } n\text{): } ns > np > nd > nf \implies E_{ns} < E_{np} < E_{nd} < E_{nf}`,
          symbols: 'Z_eff: effective nuclear charge felt by electron, S: shielding/screening constant',
          units: 'Dimensionless elementary charge units',
          condition: 'One-electron H/He⁺/Li²⁺ have Z_eff = Z (exact n-degeneracy: 2s = 2p); multi-electron atoms break degeneracy strongly.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-9-1',
          text: 'Why $2s$ has lower energy than $2p$ in $\\text{Li}$–$\\text{Ne}$: Even though $2s$ has a slightly larger average radius than $2p$, its inner radial peak penetrates close to the $+Ze$ nucleus (less shielded by $1s^2$), lowering $E_{2s} < E_{2p}$.',
        },
        {
          id: 'kp-6-9-2',
          text: 'Optional Advanced Extension: Quantitative estimates of screening $S$ can be computed via empirical **Slater’s rules** grouped by $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)\\dots$',
        },
      ],
      traps: [
        {
          id: 'trap-6-9',
          trap: 'Ordering Hydrogen atom subshells as E(2s) < E(2p) or E(3s) < E(3p) < E(3d).',
          correction: 'In **Hydrogen (1-electron atoms)**, $E$ depends ONLY on $n$: $E(2s) = E(2p)$ and $E(3s) = E(3p) = E(3d)$ strictly!',
        },
      ],
      rapidSummary: [
        'H (1 e⁻): $E(ns)=E(np)=E(nd)$ strictly by $n$. Multi-e⁻ atoms: penetration $s > p > d > f \\implies E(ns) < E(np) < E(nd) < E(nf)$.',
      ],
    },
    {
      id: 'ch2-mod-6-10',
      code: '6.10',
      title: 'Aufbau Principle & (n + l) Orbital Filling Order',
      shortTitle: 'Aufbau & (n+l) Rule',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In ground-state atoms, electrons fill subshells sequentially from lowest energy upward (Aufbau = "building up"), guided approximately for neutral atoms by Madelung’s $(n+l)$ rule: smaller $(n+l)$ fills first, and when $(n+l)$ ties, smaller $n$ fills first.',
      keyPoints: [
        {
          id: 'kp-6-10-1',
          text: 'Standard approximate neutral-atom filling sequence: $1s \\to 2s \\to 2p \\to 3s \\to 3p \\to 4s \\to 3d \\to 4p \\to 5s \\to 4d \\to 5p \\to 6s \\to 4f \\to 5d \\to 6p \\to 7s \\to 5f \\to 6d \\to 7p$.',
        },
        {
          id: 'kp-6-10-2',
          text: 'IMPORTANT CAVEAT: The $(n+l)$ diagonal chart is a **practical neutral-atom filling guideline**, NOT a frozen universal energy ladder — once $Z \\ge 21$ and $3d$ fills, $E(3d)$ drops BELOW $E(4s)$, which is why $3d$ metals lose $4s$ electrons FIRST upon ionization!',
        },
      ],
      interactiveTool: 'orbital-filling-order-explorer',
      workedExamples: [
        {
          id: 'ex-6-10-1',
          title: 'Comparing (3d vs 4s), (4d vs 5p), and (4f vs 5d) Filling Order',
          prompt: 'Apply the $(n+l)$ filling guideline to predict which subshell fills earlier in neutral ground-state atoms: (a) $4s$ vs $3d$, (b) $4d$ vs $5p$, and (c) $4f$ vs $5d$.',
          steps: [
            String.raw`\text{(a) } 4s: n+l = 4+0 = 4; \quad 3d: n+l = 3+2 = 5 \implies 4s \text{ fills before } 3d\text{ (for K, Ca)}.`,
            String.raw`\text{(b) } 4d: 4+2=6\ (n=4);\quad 5p: 5+1=6\ (n=5) \implies \text{tie at } 6,\text{ smaller } n \text{ wins} \implies 4d \text{ before } 5p.`,
            String.raw`\text{(c) } 4f: 4+3=7\ (n=4);\quad 5d: 5+2=7\ (n=5) \implies \text{tie at } 7,\text{ smaller } n \text{ wins} \implies 4f \text{ before } 5d\text{ (in lanthanoids broadly)}.`,
          ],
          finalAnswerLatex: String.raw`4s < 3d;\quad 4d < 5p;\quad 4f < 5d\text{ (in }(n+l)\text{ filling order)}`,
          takeaway: 'When (n+l) ties (4d/5p at 6; 4f/5d/6p at 7), lower n ALWAYS precedes higher n.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-6-10',
          trap: 'Assuming E(4s) < E(3d) remains permanently true inside Fe or Fe²⁺.',
          correction: 'Once electrons populate $d$-orbitals in $Z \\ge 21$, $4s$ sits higher in energy and further out radially than $3d$, so $4s$ electrons ionize FIRST.',
        },
      ],
      rapidSummary: [
        '$(n+l)$ rule: fill smaller $(n+l)$ first; tie-breaker: smaller $n$ first.',
      ],
    },
    {
      id: 'ch2-mod-6-11',
      code: '6.11',
      title: "Pauli Exclusion, Hund's Rule & Electronic Configurations",
      shortTitle: "Pauli, Hund & Configs",
      priority: 'Very High',
      estimatedMinutes: 10,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Pauli exclusion forbids any two electrons in an atom from sharing identical $(n, l, m_l, m_s)$ ($\\le 2\\,e^-$ with opposite spins per orbital); Hund’s maximum-multiplicity rule populates degenerate orbitals ($p, d, f$) singly with parallel spins before pairing.',
      definitions: [
        {
          term: 'Pauli Exclusion Principle',
          definition: 'No two electrons in the same atom can have the exact same set of all four quantum numbers (maximum 2 opposite-spin electrons per orbital).',
        },
        {
          term: "Hund's Rule of Maximum Multiplicity",
          definition: 'Within degenerate orbitals of a subshell, pairing does not occur until every orbital contains one electron with parallel spins.',
        },
      ],
      tables: [
        {
          title: 'Key Ground-State Atomic & Transition-Ion Configurations',
          headers: ['Species (e⁻)', 'Noble-Gas Shorthand', 'Valence Box Filling / Key Feature', 'Unpaired e⁻'],
          rows: [
            { cells: ['N (7 e⁻)', '[He] 2s² 2p³', '2p: ↑ | ↑ | ↑ (Hund parallel spins!)', '3'] },
            { cells: ['O (8 e⁻)', '[He] 2s² 2p⁴', '2p: ↑↓ | ↑ | ↑', '2'] },
            { cells: ['Cr (24 e⁻)', '[Ar] 3d⁵ 4s¹', '3d⁵ (all ↑) + 4s¹ (↑) — observed exception!', '6'] },
            { cells: ['Cu (29 e⁻)', '[Ar] 3d¹⁰ 4s¹', '3d¹⁰ (paired) + 4s¹ (↑) — observed exception!', '1'] },
            { cells: ['Fe (26 e⁻)', '[Ar] 3d⁶ 4s²', '3d⁶ (↑↓ ↑ ↑ ↑ ↑) + 4s²', '4'] },
            { cells: ['Fe²⁺ (24 e⁻)', '[Ar] 3d⁶', 'Lost both 4s² electrons FIRST!', '4'] },
            { cells: ['Fe³⁺ (23 e⁻)', '[Ar] 3d⁵', 'Lost 4s² + one 3d electron → half-filled d⁵', '5'] },
            { cells: ['Cu⁺ / Cu²⁺', '[Ar] 3d¹⁰ / [Ar] 3d⁹', 'Cu⁺ removes 4s¹ (diamagnetic); Cu²⁺ loses 4s¹ + 3d¹', '0 / 1'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-11-1',
          text: 'WHY $\\text{Cr}$ ($3d^5 4s^1$) and $\\text{Cu}$ ($3d^{10} 4s^1$) DIFFER FROM NAIVE DIAGONAL ORDER: Observed configurations reflect a delicate quantitative balance of total electron-electron repulsion, lower pairing penalty in compact $3d$ vs $4s$, exchange energy, and close $3d$–$4s$ orbital energies — do NOT treat a slogan like "half-filled/full always wins everywhere" as predictive for every heavy element!',
        },
        {
          id: 'kp-6-11-2',
          text: 'Transition-metal ionization rule: Always remove outer highest-$n$ ($ns$) electrons BEFORE $(n-1)d$ electrons ($\\text{Fe} \\to \\text{Fe}^{2+}$ loses $4s^2$, NOT $3d^2$!).',
        },
      ],
      interactiveTool: 'electronic-configuration-builder',
      traps: [
        {
          id: 'trap-6-11-cr-cu',
          trap: 'Writing Cr as [Ar] 3d⁴ 4s² or removing 3d electrons before 4s to get Fe²⁺ = [Ar] 3d⁴ 4s².',
          correction: 'Actual observed ground states are **Cr: $[\\text{Ar}]\\,3d^5 4s^1$**, **Cu: $[\\text{Ar}]\\,3d^{10} 4s^1$**, **Fe²⁺: $[\\text{Ar}]\\,3d^6$**, **Fe³⁺: $[\\text{Ar}]\\,3d^5$**, and **Cu⁺: $[\\text{Ar}]\\,3d^{10}$**.',
        },
      ],
      rapidSummary: [
        'Pauli: max 2 $e^-$ per orbital ($m_s = \\pm 1/2$). Hund: single parallel fills first in degenerate subshells.',
        'Cr = $[\\text{Ar}]3d^5 4s^1$, Cu = $[\\text{Ar}]3d^{10} 4s^1$; transition cations always drop $ns$ electrons before $(n-1)d$.',
      ],
    },
    {
      id: 'ch2-mod-6-12',
      code: '6.12',
      title: 'Magnetic Behavior & Comprehensive Quantum Numericals',
      shortTitle: 'Magnetism & Quantum Numericals',
      priority: 'Very High',
      estimatedMinutes: 10,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Isolated atoms or ions containing one or more unpaired electrons ($u \\ge 1$) exhibit **paramagnetism** (attracted weakly into a magnetic field) with supporting spin-only magnetic moment estimate $\\mu \\approx \\sqrt{u(u+2)}\\text{ BM}$, whereas completely paired-spin configurations ($u = 0$) are **diamagnetic** ($\\mu = 0$).',
      formulas: [
        {
          id: 'form-6-12-1',
          title: 'Spin-Only Magnetic Moment Approximation (Bohr Magnetons)',
          latex: String.raw`\mu_{\text{spin-only}} \approx \sqrt{u(u + 2)}\text{ BM}`,
          symbols: 'u: number of unpaired electrons, BM: Bohr magneton (eℏ / 2m_e ≈ 9.274 × 10⁻²⁴ J T⁻¹)',
          units: 'BM',
          condition: 'Supporting IISER estimate omitting unquenched orbital angular momentum and collective solid-state coupling.',
          isExtension: true,
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-12-1',
          title: 'Magnetic Moments & Paramagnetism Across Atoms & Ions',
          prompt:
            'Determine unpaired electron count $u$, magnetic classification, and spin-only magnetic moment $\\mu$ for: $\\text{N}$, $\\text{O}$, $\\text{Na}^+$, $\\text{Mg}^{2+}$, $\\text{Cr}$, $\\text{Fe}^{2+}$, $\\text{Fe}^{3+}$, $\\text{Cu}^+$, $\\text{Cu}^{2+}$, and $\\text{Zn}^{2+}$.',
          steps: [
            String.raw`\text{N ([He] }2s^2 2p^3\text{): } u=3 \implies \mu = \sqrt{3(5)} = \sqrt{15} \approx 3.87\text{ BM (Paramagnetic)}.`,
            String.raw`\text{O ([He] }2s^2 2p^4\text{): } u=2 \implies \mu = \sqrt{2(4)} = \sqrt{8} \approx 2.83\text{ BM (Paramagnetic)}.`,
            String.raw`\text{Na}^+, \text{Mg}^{2+}\ (1s^2 2s^2 2p^6);\ \text{Cu}^+, \text{Zn}^{2+}\ ([\text{Ar}]\,3d^{10}): u=0 \implies \mu = 0\text{ BM (Diamagnetic)}.`,
            String.raw`\text{Cr (}[\text{Ar}]\,3d^5 4s^1\text{): } u = 5 + 1 = 6 \implies \mu = \sqrt{6(8)} = \sqrt{48} \approx 6.93\text{ BM (highest in 3d series!)}.`,
            String.raw`\text{Fe}^{2+}\ (3d^6):\ u=4 \implies \sqrt{24}\approx 4.90\text{ BM};\quad \text{Fe}^{3+}\ (3d^5):\ u=5 \implies \sqrt{35}\approx 5.92\text{ BM};\quad \text{Cu}^{2+}\ (3d^9):\ u=1 \implies \sqrt{3}\approx 1.73\text{ BM}.`,
          ],
          finalAnswerLatex: String.raw`\text{Paramagnetic: N(3), O(2), Cr(6), Fe}^{2+}(4), \text{Fe}^{3+}(5), \text{Cu}^{2+}(1);\quad \text{Diamagnetic: Na}^+, \text{Mg}^{2+}, \text{Cu}^+, \text{Zn}^{2+}`,
          takeaway: 'Remember integer part of √[u(u+2)] ALWAYS equals u itself! E.g. μ = 3.87 BM instantly tells you u = 3!',
          isQuickCore: true,
          isExtension: true,
        },
        {
          id: 'ex-6-12-2',
          title: 'Identifying Ion Charge from Observed Magnetic Moment',
          prompt: 'A first-row transition metal ion $M^{n+}$ with $Z = 25$ (Mn) exhibits $\\mu_{\\text{spin-only}} \\approx 5.92\\text{ BM}$. Identify its valence configuration and charge $n+$.',
          steps: [
            String.raw`\mu \approx 5.92\text{ BM} \implies \sqrt{u(u+2)} = \sqrt{35} \implies u = 5\text{ unpaired } e^-.`,
            String.raw`\text{Neutral Mn (Z=25) is } [\text{Ar}]\,3d^5 4s^2. \text{ Removing } 4s^2 \text{ gives Mn}^{2+} = [\text{Ar}]\,3d^5 \text{ with } u = 5!`,
          ],
          finalAnswerLatex: String.raw`\text{Mn}^{2+},\quad [\text{Ar}]\,3d^5`,
          takeaway: 'Notice how both Fe³⁺ and Mn²⁺ are d⁵ ions sharing u = 5 and μ ≈ 5.92 BM!',
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 'trap-6-12',
          trap: 'Computing Cr unpaired electrons as u = 4 (from naive 3d⁴ 4s²) instead of u = 6 (from actual 3d⁵ 4s¹), or calling Cu⁺ paramagnetic.',
          correction: 'Cr ($3d^5 4s^1$) has **$u = 6$** unpaired electrons ($\\mu \\approx 6.93\\text{ BM}$); Cu⁺ ($3d^{10}$) has **$u = 0$** (diamagnetic)!',
        },
      ],
      rapidSummary: [
        'Unpaired $u \\ge 1 \\implies$ Paramagnetic with $\\mu \\approx \\sqrt{u(u+2)}\\text{ BM}$ (integer part of $\\mu$ is $u$).',
        'All spins paired ($u=0$) $\\implies$ Diamagnetic (e.g., $\\text{Na}^+, \\text{Mg}^{2+}, \\text{Cu}^+, \\text{Zn}^{2+}$).',
      ],
    },
  ],
  masterSummary: [
    'Wave mechanics: $\\hat{H}\\psi = E\\psi$; $\\int|\\psi|^2 d\\tau = 1$; negative lobe sign is wave phase, never charge or negative probability.',
    'Four quantum numbers: $n\\ge 1$, $0\\le l\\le n-1$, $|m_l|\\le l$, $m_s=\\pm 1/2$; shell $n$ has $n^2$ orbitals ($2n^2$ max $e^-$); subshell $l$ has $2l+1$ orbitals and $|L|=\\sqrt{l(l+1)}\\hbar$.',
    'Nodes & Probability: radial $= n-l-1$, angular $= l$, total $= n-1$. Density $|\\psi_{1s}|^2$ peaks at $r=0$, while radial probability $P_{1s}(r)=4\\pi r^2|\\psi|^2$ peaks at $r=a_0$.',
    'Aufbau $(n+l)$, Pauli, Hund, exceptions $\\text{Cr}$ ($3d^5 4s^1$) & $\\text{Cu}$ ($3d^{10} 4s^1$), $ns$-first transition ionization, and spin moment $\\mu \\approx \\sqrt{u(u+2)}\\text{ BM}$.',
  ],
  revisionChecklist: [
    'Distinguish classical Bohr orbit from 3D wave-function orbital and phase sign vs electric charge.',
    'Validate any quantum set (n, l, m_l, m_s) and derive Σ(2l+1) = n² cleanly.',
    'Sketch and recognize s, p_x/p_y/p_z, all five 3d shapes, nodal planes/cones, and 1s/2s radial curves.',
    'Count radial, angular, and total nodes from 1s through 4f instantaneously.',
    'Write ground-state configs for H–Kr, Cr, Cu, Fe²⁺, Fe³⁺, Cu⁺, Cu²⁺ and compute u & spin moment μ.',
  ],
};
