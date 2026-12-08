import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_ELECTRONIC_CONFIG: ChemTopicData = {
  id: 'ch5-topic-02',
  number: 2,
  title: 'Electronic Configurations of the d-Block Elements',
  shortTitle: 'd-Block Configurations',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'General valence electronic configuration (n−1)d¹⁻¹⁰ ns⁰⁻² and narrow energy gap',
    'Complete 3d, 4d, and 5d ground-state configurations & anomalous Cr, Cu, Pd, Pt, Au deviations',
    'Quantum mechanical stabilization of half-filled (d⁵) & full-filled (d¹⁰) subshells (exchange energy + symmetry)',
    'Mandatory ns-before-(n−1)d ionization order for all transition-metal cations',
    'Instant formal d-electron count shortcut (Group Number − Oxidation State)',
  ],
  overviewSummary:
    'Explains ground-state anomalies across the 3d, 4d, and 5d transition rows, why neutral atoms fill 4s first yet lose 4s before 3d on ionization, and how to read formal d-electron counts instantaneously.',
  modules: [
    {
      id: 'mod-5-2-1',
      code: '2.1',
      title: 'General Configuration $(n-1)d^{1\\text{–}10} ns^{0\\text{–}2}$ & 3d Row Lineup',
      shortTitle: '3d Ground States',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition metals share the general outer configuration **$(n-1)d^{1\\text{–}10} ns^{0\\text{–}2}$** (zero $ns$ occurs uniquely in **Palladium, $\\ce{Pd}: [\\text{Kr}]\\,4d^{10}5s^0$**) because $(n-1)d$ and $ns$ subshells lie almost degenerate in neutral atoms.',
      tables: [
        {
          title: 'Complete First Transition Series (3d) Ground States & Cations',
          headers: ['Element (Z)', 'Neutral Atom ($[\\text{Ar}]$ core)', '$\\text{M}^{2+}$ Ion', '$\\text{M}^{3+}$ Ion', 'Anomaly Note'],
          rows: [
            { cells: ['$\\text{Sc}\\;(21)$', '$3d^1 4s^2$', 'Unstable', '$3d^0$', 'Diamagnetic $+3$ ($\\text{Ar}$ core)'] },
            { cells: ['$\\text{Ti}\\;(22)$', '$3d^2 4s^2$', '$3d^2$', '$3d^1$', '$\\text{Ti}^{4+}$ is $3d^0$'] },
            { cells: ['$\\text{V}\\;(23)$', '$3d^3 4s^2$', '$3d^3$', '$3d^2$', '$\\text{VO}_2^+$ is $V(+5),\\; d^0$'] },
            { cells: ['$\\mathbf{Cr\\;(24)}$', '$\\mathbf{3d^5 4s^1}$', '$3d^4$', '$3d^3$', '**Half-filled $3d^5$ anomaly**'] },
            { cells: ['$\\text{Mn}\\;(25)$', '$3d^5 4s^2$', '$3d^5$', '$3d^4$', '$\\text{Mn}^{2+}$ half-filled $3d^5$ ($5$ unpaired)'] },
            { cells: ['$\\text{Fe}\\;(26)$', '$3d^6 4s^2$', '$3d^6$', '$3d^5$', '$\\text{Fe}^{3+}$ gains stable $3d^5$'] },
            { cells: ['$\\text{Co}\\;(27)$', '$3d^7 4s^2$', '$3d^7$', '$3d^6$', '$\\text{Co}^{3+}$ stabilizes with strong ligands'] },
            { cells: ['$\\text{Ni}\\;(28)$', '$3d^8 4s^2$', '$3d^8$', '$3d^7$', '$\\text{Ni}^{2+}$ dominant in $\\text{H}_2\\text{O}$'] },
            { cells: ['$\\mathbf{Cu\\;(29)}$', '$\\mathbf{3d^{10} 4s^1}$', '$3d^9$', 'Rare', '**Filled $3d^{10}$ anomaly; $\\ce{Cu+}=3d^{10}$**'] },
            { cells: ['$\\text{Zn}\\;(30)$', '$3d^{10} 4s^2$', '$3d^{10}$', 'None', 'Non-transition $d^{10}$ ion'] },
          ],
        },
      ],
      rapidSummary: [
        'In 3d: ONLY Chromium (3d⁵ 4s¹) and Copper (3d¹⁰ 4s¹) deviate from ns².',
        'Notice V has 3d³ 4s², Mn has 3d⁵ 4s², Fe has 3d⁶ 4s², Ni has 3d⁸ 4s².',
      ],
    },
    {
      id: 'mod-5-2-2',
      code: '2.2',
      title: 'Why Cr ($3d^5 4s^1$) & Cu ($3d^{10} 4s^1$) Deviate: Exchange Energy & Symmetry',
      shortTitle: 'Exchange Stability',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Extra stability of $d^5$ and $d^{10}$ originates NOT from magic numbers, but from maximizing quantum mechanical **exchange energy** among parallel-spin electrons in degenerate orbitals alongside balanced spherical **symmetrical shielding**.',
      diagrams: ['electronic-anomaly-diagram'],
      formulas: [
        {
          id: 'f-5-2-2',
          title: 'Parallel-Spin Exchange Stabilization Pairs',
          latex: 'N_{\\text{ex}} = \\binom{n_\\uparrow}{2} + \\binom{n_\\downarrow}{2} = \\frac{n_\\uparrow(n_\\uparrow - 1)}{2} + \\frac{n_\\downarrow(n_\\downarrow - 1)}{2}',
          symbols: '$n_\\uparrow, n_\\downarrow$: electrons sharing identical spin inside a degenerate $d$ subshell; total stabilization $E_{\\text{ex}} = -N_{\\text{ex}} \\cdot K$',
          units: 'number of pairwise exchanges (dimensionless integer)',
          condition: '$3d^5$ gives $10$ exchanges (vs $6$ in $3d^4$ — gain of $+4K$); $3d^{10}$ gives $20$ exchanges (vs $16$ in $3d^9$ — $+4K$!)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-2-2',
          title: 'Exchange Pair Gain in $\\ce{Cr}$ ($3d^5 4s^1$ vs $3d^4 4s^2$)',
          prompt:
            'Compute the change in exchange pairs and pairing energy penalty when promoting one $4s$ electron into $3d$ in Chromium ($Z=24$).',
          steps: [
            'Hypothetical $3d^4 4s^2$: four parallel $3d$ spins yield $\\binom{4}{2} = 6$ exchange pairs, and $4s^2$ incurs 1 Coulombic spin-pairing penalty $P(4s)$.',
            'Observed $3d^5 4s^1$: five parallel $3d$ spins yield $\\binom{5}{2} = 10$ exchange pairs ($+4$ extra stabilization exchanges!) AND eliminates the $4s^2$ pairing repulsion!',
            'Since the $(4s - 3d)$ promotion gap is tiny in $\\ce{Cr}$, $+4K_{\\text{ex}}$ + reduced repulsion comfortably beats the small $4s \\to 3d$ gap.',
          ],
          finalAnswerLatex: '\\Delta N_{\\text{ex}} = 10 - 6 = +4\\text{ pairs} \\implies 3d^5 4s^1\\text{ wins}',
          takeaway: 'Notice WHY **Tungsten (W, $5d$)** stays $5d^4 6s^2$ unlike $\\ce{Cr}$ ($3d^5 4s^1$) and $\\ce{Mo}$ ($4d^5 5s^1$): relativistic stabilization lowers $6s$ sharply below $5d$ in Period 6!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Exchange energy E_ex ∝ number of parallel-spin pairs inside degenerate orbitals (d⁵ = 10 pairs, d¹⁰ = 20 pairs).',
        'Promoting one 4s electron into 3d in Cr/Cu gains +4 exchange pairs and eliminates 4s² repulsion.',
      ],
    },
    {
      id: 'mod-5-2-3',
      code: '2.3',
      title: '4d & 5d Exceptions: Palladium ($4d^{10} 5s^0$), Mo, Pt & Au',
      shortTitle: '4d/5d Anomalies',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'In Period 5 ($4d$), narrower interelectronic repulsion makes $4d^{10} 5s^0$ uniquely favourable in **Palladium ($Z=46$)**, while **Tungsten (W, $Z=74$)** unusually retains $5d^4 6s^2$ unlike lighter congeners Cr and Mo.',
      tables: [
        {
          title: 'Key 4d and 5d Ground-State Configurations Worth Memorizing',
          headers: ['Element (Z)', 'Expected Aufbau', 'Observed Ground State', 'Physical Driver'],
          rows: [
            { cells: ['$\\text{Nb}\\;(41),\\;\\text{Mo}\\;(42)$', '$4d^3 5s^2,\\;4d^4 5s^2$', '$4d^4 5s^1,\\;4d^5 5s^1$', 'Low $5s\\text{–}4d$ gap + exchange stabilization'] },
            { cells: ['$\\text{Ru}\\;(44),\\;\\text{Rh}\\;(45)$', '$4d^6 5s^2,\\;4d^7 5s^2$', '$4d^7 5s^1,\\;4d^8 5s^1$', 'Minimizes $5s^2$ repulsion'] },
            { cells: ['$\\mathbf{Pd\\;(46)}$', '$4d^8 5s^2$', '$\\mathbf{[\\text{Kr}]\\,4d^{10} 5s^0}$', '**ONLY neutral d-block atom with zero valence $s$ electrons!**'] },
            { cells: ['$\\text{Ag}\\;(47)$', '$4d^9 5s^2$', '$[\\text{Kr}]\\,4d^{10} 5s^1$', 'Closed $4d^{10}$ core (analogous to $\\ce{Cu}$)'] },
            { cells: ['$\\mathbf{W\\;(74)}$', '$5d^5 6s^1$ (vs Cr/Mo)', '$\\mathbf{[\\text{Xe}]\\,4f^{14} 5d^4 6s^2}$', '**Relativistic stabilization lowers $6s$ strongly**'] },
            { cells: ['$\\text{Pt}\\;(78),\\;\\text{Au}\\;(79)$', '$5d^8 6s^2,\\;5d^9 6s^2$', '$5d^9 6s^1,\\;5d^{10} 6s^1$', 'Relativistic $6s$ contraction + $5d$ spin-orbit'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-2-3',
          trap: 'Writing Tungsten ($\\text{W}, Z=74$) as $5d^5 6s^1$ by analogy with $\\text{Cr}$ and $\\text{Mo}$, OR giving $\\text{Pd}(46)$ $4d^9 5s^1$.',
          correction: 'Memorize the twin IAT favorites: **$\\ce{Pd} = [\\text{Kr}]\\,4d^{10} 5s^0$** (0 $5s$ electrons!) and **$\\ce{W} = [\\text{Xe}]\\,4f^{14} 5d^4 6s^2$**!',
        },
      ],
      rapidSummary: [
        'Pd (Z = 46) is the ONLY transition element with an empty valence s subshell (4d¹⁰ 5s⁰).',
        'Group 6 anomaly split: Cr (3d⁵4s¹) and Mo (4d⁵5s¹) have ns¹, whereas W (5d⁴6s²) keeps 6s²!',
      ],
    },
    {
      id: 'mod-5-2-4',
      code: '2.4',
      title: 'Why 4s Fills First Yet Ionizes Before 3d in Transition Cations',
      shortTitle: '4s-First Ionization',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'As nuclear charge increases and $3d$ electrons populate the atom, poor mutual $3d\\text{–}3d$ screening pulls $3d$ orbitals **deeper in energy** below $4s$; hence upon ionization **ALL $ns$ electrons ALWAYS leave BEFORE any $(n-1)d$ electron**.',
      interactiveTool: 'd-ion-config-lab',
      keyPoints: [
        {
          id: 'kp-5-2-4a',
          text: '**Reversal After Sc:** Before $Z=21$, empty $3d$ lies higher than $4s$; once $3d$ occupies, increasing $Z_{\\text{eff}}$ contracts $3d$ radially inside the diffuse $4s$ orbital — leaving $4s$ farthest from the nucleus and weakest bound.',
        },
        {
          id: 'kp-5-2-4b',
          text: '**Zero $4s$ in Solution:** Every hydrated or complexed $3d$ transition cation $\\text{M}^{2+}, \\text{M}^{3+}$ has **zero $4s$ electrons** (configuration strictly $[\\text{Ar}]\\,3d^k$)!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-2-4',
          title: 'Ion Configurations & Unpaired Electrons in $\\ce{Fe^2+}, \\ce{Fe^3+}, \\ce{V^2+}, \\ce{Ni^2+}$',
          prompt:
            'Write the exact $d$-electron configurations and count unpaired electrons $n$ for $\\ce{V^2+}$, $\\ce{Fe^2+}$, $\\ce{Fe^3+}$, and $\\ce{Ni^2+}$.',
          steps: [
            '$\\ce{V}$ ($3d^3 4s^2$) $\\xrightarrow{-2e^-(4s)} \\ce{V^2+} = [\\text{Ar}]\\,3d^3$ ($n=3$).',
            '$\\ce{Fe}$ ($3d^6 4s^2$) $\\xrightarrow{-2e^-(4s)} \\ce{Fe^2+} = [\\text{Ar}]\\,3d^6$ ($n=4$); removing one more $3d$ electron $\\implies \\ce{Fe^3+} = [\\text{Ar}]\\,3d^5$ ($n=5$).',
            '$\\ce{Ni}$ ($3d^8 4s^2$) $\\xrightarrow{-2e^-(4s)} \\ce{Ni^2+} = [\\text{Ar}]\\,3d^8$ (3 paired + 2 singly occupied orbitals $\\implies n=2$).',
          ],
          finalAnswerLatex: '\\ce{V^2+}:3d^3\\;(n=3),\\; \\ce{Fe^2+}:3d^6\\;(n=4),\\; \\ce{Fe^3+}:3d^5\\;(n=5),\\; \\ce{Ni^2+}:3d^8\\;(n=2)',
          takeaway: 'Notice **never** keep a $4s$ electron in a $2+$ or higher $3d$ cation — always subtract from $4s$ completely first!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '4s electrons sit radially outside 3d and always ionize first for any charge ≥ +1.',
        'Every +2 or +3 transition metal ion has strictly pure [NobleGas] (n−1)d^k configuration (0 s-electrons).',
      ],
    },
    {
      id: 'mod-5-2-5',
      code: '2.5',
      title: 'Instant Formal d-Electron Shortcut: Group Number − Oxidation State',
      shortTitle: 'Formal d-Count Rule',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Instead of writing neutral configurations and subtracting step-by-step, any $d$-block ion or oxoanion has formal valence count $d^k$ where **$k = \\text{Group Number (3–12)} - \\text{Oxidation State}$**.',
      formulas: [
        {
          id: 'f-5-2-5',
          title: '5-Second d-Electron Count Identity',
          latex: 'n_d = G - \\text{Oxidation State} \\qquad (3 \\le G \\le 12)',
          symbols: '$G$: IUPAC group ($\\text{Sc}=3, \\text{Ti}=4, \\text{V}=5, \\text{Cr}=6, \\text{Mn}=7, \\text{Fe}=8, \\text{Co}=9, \\text{Ni}=10, \\text{Cu}=11, \\text{Zn}=12$)',
          units: 'integer $0 \\le n_d \\le 10$',
          condition: 'Applies universally to $3d$, $4d$, $5d$ atoms, ions, and coordination/oxo complexes (e.g. $[\\ce{Fe(CN)6}]^{4-}$: $8 - 2 = d^6$!)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-2-5',
          title: 'Rapid Check of $\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$, $[\\ce{Co(NH3)6}]^{3+}$, and $\\ce{PtCl4^2-}$',
          prompt:
            'Apply $n_d = G - \\text{Ox}$ to verify formal $d^k$ counts in $\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$, $[\\ce{Co(NH3)6}]^{3+}$, and $[\\ce{PtCl4}]^{2-}$.',
          steps: [
            '$\\ce{MnO4-}$: Mn is Group 7 in ox state $+7 \\implies 7 - 7 = \\mathbf{d^0}$.',
            '$\\ce{Cr2O7^2-}$: Cr is Group 6 in ox state $+6 \\implies 6 - 6 = \\mathbf{d^0}$.',
            '$[\\ce{Co(NH3)6}]^{3+}$: Co is Group 9 in ox state $+3 \\implies 9 - 3 = \\mathbf{d^6}$.',
            '$[\\ce{PtCl4}]^{2-}$: Pt is Group 10 in ox state $+2 \\implies 10 - 2 = \\mathbf{d^8}$ (square planar!).',
          ],
          finalAnswerLatex: '\\ce{MnO4-}\\;(d^0),\\quad \\ce{Cr2O7^2-}\\;(d^0),\\quad \\ce{Co^{3+}}\\;(d^6),\\quad \\ce{Pt^{2+}}\\;(d^8)',
          takeaway: 'Notice how instantly $G - \\text{Ox}$ flags $\\ce{MnO4-}$ and $\\ce{Cr2O7^2-}$ as formal **$d^0$**, immediately reminding you their intense colours are **LMCT** (not $d\\text{–}d$)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Formal d-electron count = Group (3..12) − Oxidation State.',
        'Works equally fast for first-, second-, and third-row metals (Cr/Mo/W = 6, Fe/Ru/Os = 8, Ni/Pd/Pt = 10).',
      ],
    },
  ],
  masterSummary: [
    'Valence config: (n−1)d¹⁻¹⁰ ns⁰⁻²; Cr/Mo (d⁵ s¹), Cu/Ag/Au (d¹⁰ s¹), and Pd (4d¹⁰ 5s⁰) are key exceptions while W retains 5d⁴ 6s².',
    'Exchange energy + spherical symmetry stabilize half/full d shells; ns ALWAYS ionizes before (n−1)d.',
    'Use Group − Oxidation State to determine formal d^k counts in seconds across 3d/4d/5d species.',
  ],
  revisionChecklist: [
    'Recall all 3d configurations plus Pd (4d¹⁰ 5s⁰) and W (5d⁴ 6s²).',
    'Derive unpaired electron counts in M²⁺ and M³⁺ ions removing 4s first.',
    'Use n_d = Group − OxState to spot formal d⁰ / d¹⁰ / d⁸ species.',
  ],
};
