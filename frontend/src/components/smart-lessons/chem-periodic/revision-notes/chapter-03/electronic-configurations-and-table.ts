import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_CONFIG_TABLE: ChemTopicData = {
  id: 'ch3-topic-03',
  number: 3,
  title: 'Electronic Configurations of Elements and the Periodic Table',
  shortTitle: 'Configs & Periodic Table',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '7 Modules (3.1–3.7)',
  syllabusCoverage: [
    'Aufbau (n + l) order & derivation of period capacities 2, 8, 8, 18, 18, 32, 32',
    'Group-wise outer valence shell electronic configurations',
    'Predicting Period, Block, and Group from electronic configuration',
    'Predicting position directly from atomic number Z via noble-gas anchors',
    'Half/full-filled subshell anomalies (Cr, Cu, Mo, Pd, Ag, Pt, Au) & ion ionization rule',
    'Lanthanoid (4f) & Actinoid (5f) electronic configurations & exceptions',
  ],
  overviewSummary:
    'Bridges Chapter 2 orbital energy ordering directly into the geometry of the periodic table, giving fast algorithms to determine Period, Group, and Block from any Z or orbital configuration — plus all NCERT/IAT anomalies.',
  modules: [
    {
      id: 'mod-3-3-1',
      code: '3.1',
      title: 'Orbital Energy Filling (n + l) & Period Capacity Origin',
      shortTitle: '(n+l) & Period Size',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each period begins when a new principal shell $ns$ becomes lowest-available in $(n + l)$ energy order and closes immediately after filling $np^6$ (since $(n+1)s$ sits slightly lower in energy than $nd$!).',
      formulas: [
        {
          id: 'f-3-3-1',
          title: 'Period Electron Capacity Rule',
          latex: 'N_{\\text{period}}(n) = 2 \\left\\lfloor \\frac{n + 2}{2} \\right\\rfloor^2',
          symbols: '$n$: period number ($1..7$)',
          units: 'number of elements ($2, 8, 8, 18, 18, 32, 32$)',
          condition: 'Valid cleanly for Periods 1–7',
        },
      ],
      diagrams: ['subshell-filling-order'],
      derivations: [
        {
          id: 'd-3-3-1',
          title: 'Why Period 4 Has 18 Elements Instead of 32 (4f Delay)',
          steps: [
            'Check $(n+l)$ values in Period 4: $4s \\; (4+0=4) \\to 3d \\; (3+2=5) \\to 4p \\; (4+1=5)$.',
            'Where is $4f$? $(4+3=7) > 5s\\;(5), 5p\\;(6), 6s\\;(6)$, so $4f$ waits all the way until Period 6!',
            'Thus Period 4 holds only $4s(2) + 3d(10) + 4p(6) = 18$ elements.',
          ],
          conclusionLatex: '4s < 3d < 4p < 5s \\implies \\text{Period 4 capacity} = 2 + 10 + 6 = 18',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-3-1',
          title: 'Finding Closing Electron Shell of Any Period',
          prompt: 'Which subshell receives the final electron in Period 6, and why does Period 6 hold 32 elements?',
          steps: [
            'Period 6 spans Cs ($6s^1$) to Rn ($6p^6$).',
            'Between $6s$ and $6p$, $(n+l)$ fills $4f$ ($4+3=7$, 14 $e^-$) and $5d$ ($5+2=7$, 10 $e^-$), giving $2 + 14 + 10 + 6 = 32$.',
          ],
          finalAnswerLatex: '6s \\to 4f \\to 5d \\to 6p \\quad (\\text{Total } = 32)',
          takeaway: 'Every period from 2 to 7 ends strictly at $np^6$; only inner $(n-1)d$ and $(n-2)f$ enter between $ns$ and $np$.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Each period starts with ns¹ and ends at np⁶ (Period 1 ends at 1s²).',
        'Available subshells in Period n: ns, optionally (n−2)f (for n ≥ 6), optionally (n−1)d (for n ≥ 4), and np.',
      ],
    },
    {
      id: 'mod-3-3-2',
      code: '3.2',
      title: 'Period-Wise & Group-Wise Valence Shell Patterns',
      shortTitle: 'Valence Patterns',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Vertical chemical similarity inside a group occurs purely because members possess identical outermost valence shell orbital occupancy ($ns^1$, $ns^2 np^5$, etc.), differing only in shell size $n$.',
      tables: [
        {
          title: 'Outer Valence Electronic Configuration by Block',
          headers: ['Block', 'General Outer Configuration', 'Group Span', 'Key Caveat'],
          rows: [
            { cells: ['s-block', '$ns^{1\\text{–}2}$', '1, 2', 'H ($1s^1$) separate; He ($1s^2$) placed in Group 18'], isLatexCell: [false, true, false, false] },
            { cells: ['p-block', '$ns^2\\, np^{1\\text{–}6}$', '13 – 18', 'Preceded by $(n-1)d^{10}$ from Period 4 onward and $(n-2)f^{14}$ from Period 6'], isLatexCell: [false, true, false, false] },
            { cells: ['d-block', '$(n-1)d^{1\\text{–}10}\\, ns^{0\\text{–}2}$', '3 – 12', 'Pd has $ns^0$ ($[\\text{Kr}]\\, 4d^{10}$)!'], isLatexCell: [false, true, false, false] },
            { cells: ['f-block', '$(n-2)f^{1\\text{–}14}\\, (n-1)d^{0\\text{–}1}\\, ns^2$', 'Lanthanoids & Actinoids', 'Th ($Z=90$) is $[\\text{Rn}]\\, 6d^2\\, 7s^2$ ($f^0$ ground state)!'], isLatexCell: [false, true, false, false] },
          ],
        },
      ],
      rapidSummary: [
        'Elements in the same group have identical valence electron counts and similar chemistry.',
        'Valence orbitals expand in radius down a group while keeping angular shape constant.',
      ],
    },
    {
      id: 'mod-3-3-3',
      code: '3.3',
      title: 'Algorithm: Configuration → Period, Block & Group',
      shortTitle: 'Config → Position',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Given any ground-state electronic configuration, extract Period from $n_{\\max}$, Block from the differentiating (last-entering) subshell, and Group using simple valence-electron addition.',
      shortcuts: [
        {
          id: 'sc-3-3-3',
          title: '3-Step Position Formula from Configuration',
          technique:
            '1) **Period** $= n_{\\max}$ (highest principal quantum number $n$).\n2) **Block** = subshell of differentiating electron (check He $1s^2 \\to$ Grp 18, Pd $4d^{10} \\to d$-block Grp 10, La/Ac/Th $\\to$ f-series convention).\n3) **Group**: $s$-block $= n_s\\; e^-$ ($1$ or $2$); $p$-block $= 12 + n_p\\; e^-$ ($13..18$); $d$-block $= (n-1)d\\; e^- + ns\\; e^-$ ($3..12$); $f$-block $=$ detached series (Group 3 slot).',
          latex: '\\text{Group}_{p} = 10 + n_s + n_p, \\qquad \\text{Group}_{d} = n_{(n-1)d} + n_{ns}',
        },
      ],
      interactiveTool: 'config-to-position-lab',
      workedExamples: [
        {
          id: 'ex-3-3-3a',
          title: 'Main Group & d-Block Position Checks',
          prompt:
            'Find Period, Block, and Group for: (a) $[\\text{Ne}]\\, 3s^2\\, 3p^3$, (b) $[\\text{Ar}]\\, 3d^5\\, 4s^1$, (c) $[\\text{Xe}]\\, 4f^{14}\\, 5d^2\\, 6s^2$.',
          steps: [
            '(a) $n_{\\max} = 3 \\implies$ Period 3; differentiating electron in $3p \\implies p$-block; Group $= 10 + 2 + 3 = 15$ (Phosphorus).',
            '(b) $n_{\\max} = 4 \\implies$ Period 4; differentiating in $3d \\implies d$-block; Group $= 5 + 1 = 6$ (Chromium).',
            '(c) $4f$ is completely filled ($4f^{14}$), so last electron entered $5d^2 \\implies$ Period 6, $d$-block, Group $= 2 + 2 = 4$ (Hafnium — NOT f-block!).',
          ],
          finalAnswerLatex: '(a)\\; \\text{P3, p, Grp 15} \\quad (b)\\; \\text{P4, d, Grp 6} \\quad (c)\\; \\text{P6, d, Grp 4}',
          takeaway: 'CRITICAL TRAP: When $4f^{14}$ or $5f^{14}$ is ALREADY full, the differentiating electron is in $(n-1)d$ or $np$ — NOT $f$-block!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-3-3',
          trap: 'Calling Bi ($[\\text{Xe}]\\, 4f^{14}\\, 5d^{10}\\, 6s^2\\, 6p^3$) an f-block element because $4f^{14}$ appears in its formula.',
          correction: 'Only a PARTIALLY filling $(n-2)f$ shell makes an element f-block (plus $Lu/Lr$ series endpoints). Filled $4f^{14}$ is core for $Z \\ge 72$.',
        },
      ],
      rapidSummary: [
        'Period = highest n present; Block = subshell currently being filled; Group = valence + d count.',
        'Pd ([Kr] 4d¹⁰ 5s⁰): Period 5, d-block, Group 10 + 0 = 10.',
      ],
    },
    {
      id: 'mod-3-3-4',
      code: '3.4',
      title: 'Atomic Number Z → Period, Block & Group (Noble-Gas Anchor)',
      shortTitle: 'Z → Position',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using the seven noble-gas atomic numbers ($2, 10, 18, 36, 54, 86, 118$) lets you locate ANY element $Z \\in [1, 118]$ cleanly in 10 seconds without writing out full orbital notation.',
      shortcuts: [
        {
          id: 'sc-3-3-4',
          title: 'Next-Noble-Gas Subtraction Shortcut',
          technique:
            'Let $Z_{\\text{prev}}$ be the largest noble gas $< Z$ and $Z_{\\text{next}}$ be the noble gas closing that period.\n- **Period** = Period of $Z_{\\text{next}}$.\n- **Offset from $Z_{\\text{prev}}$:** $\\Delta = Z - Z_{\\text{prev}}$ (1 or 2 → $s$-block Group 1/2).\n- **Or Count back from $Z_{\\text{next}}$:** $\\text{Group} = 18 - (Z_{\\text{next}} - Z)$ when $Z_{\\text{next}} - Z \\le 15$ (covers ALL Groups 3–18 in Periods 4/5, and Groups 4–18 in Periods 6/7!).',
          latex: '\\text{Group} = 18 - (Z_{\\text{next noble}} - Z) \\quad \\text{or} \\quad \\text{check } 4f/5f\\text{ spans } (58\\text{–}71,\\; 90\\text{–}103)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-3-4',
          title: 'Locating Z = 114, Z = 74, and Z = 65 Instantly',
          prompt: 'Find Period, Group, and Block for $Z = 114$, $Z = 74$, and $Z = 65$ without writing all inner shells.',
          steps: [
            '$Z = 114$: Bounded by Rn ($86$) and Og ($118$, Period 7). $\\text{Group} = 18 - (118 - 114) = 14$ → Period 7, Group 14, $p$-block (Flerovium, Fl).',
            '$Z = 74$: Bounded by Xe ($54$) and Rn ($86$, Period 6). $\\text{Group} = 18 - (86 - 74) = 6$ → Period 6, Group 6, $d$-block (Tungsten, W).',
            '$Z = 65$: Lies inside $58 \\le Z \\le 71$ → Period 6, Group 3 / Lanthanoid strip, $f$-block (Terbium, Tb).',
          ],
          finalAnswerLatex: 'Z=114: (\\text{P7, G14, p}),\\; Z=74: (\\text{P6, G6, d}),\\; Z=65: (\\text{P6, Ln/f})',
          takeaway: 'Memorize noble-gas closing anchors: **2 (P1), 10 (P2), 18 (P3), 36 (P4), 54 (P5), 86 (P6), 118 (P7)**.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Anchor pairs: P2 ends 10, P3 18, P4 36, P5 54, P6 86, P7 118.',
        'Check Lanthanoid range (57–71) and Actinoid range (89–103) first when Z > 56 or Z > 88.',
      ],
    },
    {
      id: 'mod-3-3-5',
      code: '3.5',
      title: 'Exchange Energy Anomalies & Cation Electron Removal Rule',
      shortTitle: 'd-Block Exceptions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Extra exchange-energy stabilization ($K\\binom{n_\\uparrow}{2}$) and narrow $nd/(n+1)s$ energy spacing invert occupancy in several transition metals — while ion formation ALWAYS removes outermost $ns$ electrons FIRST.',
      tables: [
        {
          title: 'Verified Ground-State d-Block Configuration Exceptions',
          headers: ['Series', 'Element (Z)', 'Expected Aufbau', 'Observed Ground State', 'Exchange / Pairing Reason'],
          rows: [
            { cells: ['3d', 'Cr (24)', '$[\\text{Ar}]\\, 3d^4\\, 4s^2$', '$[\\text{Ar}]\\, 3d^5\\, 4s^1$', 'Half-filled $d^5$ ($10$ vs $6$ pairs) + low $4s$ pairing cost'], isLatexCell: [false, false, true, true, false] },
            { cells: ['3d', 'Cu (29)', '$[\\text{Ar}]\\, 3d^9\\, 4s^2$', '$[\\text{Ar}]\\, 3d^{10}\\, 4s^1$', 'Symmetric completely filled $3d^{10}$'], isLatexCell: [false, false, true, true, false] },
            { cells: ['4d', 'Mo (42) / Ag (47)', '$4d^4\\,5s^2$ / $4d^9\\,5s^2$', '$4d^5\\,5s^1$ / $4d^{10}\\,5s^1$', 'Also **Nb (41)** $4d^4\\,5s^1$, **Ru (44)** $4d^7\\,5s^1$, **Rh (45)** $4d^8\\,5s^1$'], isLatexCell: [false, false, true, true, false] },
            { cells: ['4d', 'Pd (46)', '$[\\text{Kr}]\\, 4d^8\\, 5s^2$', '$[\\text{Kr}]\\, 4d^{10}\\, 5s^0$', 'UNIQUE neutral atom with $ns^0$ outside Period 1!'], isLatexCell: [false, false, true, true, false] },
            { cells: ['5d', 'Pt (78) / Au (79)', '$5d^8\\,6s^2$ / $5d^9\\,6s^2$', '$5d^9\\,6s^1$ / $5d^{10}\\,6s^1$', 'Relativistic $6s$ stabilization + $5d^{10}$'], isLatexCell: [false, false, true, true, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-3-5',
          title: 'Generating Ion Configurations ($\\ce{Fe^2+}$, $\\ce{Cr^3+}$, $\\ce{Cu^2+}$)',
          prompt: 'Write ground-state configurations for $\\ce{Cr+}$ ($Z=24$), $\\ce{Fe^3+}$ ($Z=26$), and $\\ce{Cu^2+}$ ($Z=29$).',
          steps: [
            'Always fill the neutral atom FIRST, then strip electrons from the highest-$n$ orbital ($ns$) before $(n-1)d$!',
            '$\\text{Cr } ([\\text{Ar}]\\,3d^5\\,4s^1) \\to \\ce{Cr+} = [\\text{Ar}]\\, 3d^5$.',
            '$\\text{Fe } ([\\text{Ar}]\\,3d^6\\,4s^2) \\to \\ce{Fe^3+} = [\\text{Ar}]\\, 3d^5$ (2 from $4s$, 1 from $3d$).',
            '$\\text{Cu } ([\\text{Ar}]\\,3d^{10}\\,4s^1) \\to \\ce{Cu^2+} = [\\text{Ar}]\\, 3d^9$ (why Cu is a true transition metal!).',
          ],
          finalAnswerLatex: '\\ce{Cr+}: [\\text{Ar}]\\,3d^5,\\quad \\ce{Fe^3+}: [\\text{Ar}]\\,3d^5,\\quad \\ce{Cu^2+}: [\\text{Ar}]\\,3d^9',
          takeaway: 'In cations, $Z_{\\text{eff}}$ pulls $(n-1)d$ strictly BELOW $ns$ in energy, so $4s$ ALWAYS empties before $3d$.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-3-5',
          trap: 'Writing $\\ce{Fe^2+}$ as $[\\text{Ar}]\\, 3d^4\\, 4s^2$ by subtracting from the last term in Aufbau order.',
          correction: 'Outer $4s$ electrons are spatially farther out and ionized first: $\\ce{Fe^2+} = [\\text{Ar}]\\, 3d^6$.',
        },
      ],
      rapidSummary: [
        'Notable 4d/5d extras beyond Cr/Cu: Nb, Mo, Ru, Rh, Pd (4d¹⁰ 5s⁰), Ag, Pt, Au.',
        'Cation removal priority: always remove ns before (n−1)d.',
      ],
    },
    {
      id: 'mod-3-3-6',
      code: '3.6',
      title: 'Lanthanoid (4f) & Actinoid (5f) Electronic Configurations',
      shortTitle: '4f & 5f Configs',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because $4f/5d$ (in Period 6) and $5f/6d$ (in Period 7) have nearly identical energies, several Lanthanoids and early Actinoids place one or two electrons in $(n-1)d$ rather than occupying $f$ purely.',
      tables: [
        {
          title: 'Key NCERT/IAT 4f & 5f Configuration Checkpoints',
          headers: ['Series', 'Element (Z)', 'Observed Configuration', 'Exam Note'],
          rows: [
            { cells: ['La–Lu Anchor', 'La (57) / Ce (58)', '$[\\text{Xe}]\\,5d^1\\,6s^2$ / $[\\text{Xe}]\\,4f^1\\,5d^1\\,6s^2$', 'Pr (59) jumps straight to $4f^3\\,6s^2$ ($5d^0$)!'], isLatexCell: [false, false, true, false] },
            { cells: ['Half / Full 4f', 'Eu (63) / Gd (64)', '$[\\text{Xe}]\\,4f^7\\,6s^2$ / $[\\text{Xe}]\\,4f^7\\,5d^1\\,6s^2$', 'Gd keeps $4f^7$ half-filled stability by putting 64th $e^-$ in $5d^1$'], isLatexCell: [false, false, true, false] },
            { cells: ['End 4f', 'Yb (70) / Lu (71)', '$[\\text{Xe}]\\,4f^{14}\\,6s^2$ / $[\\text{Xe}]\\,4f^{14}\\,5d^1\\,6s^2$', 'All $+3$ lanthanoids simplify cleanly to $[\\text{Xe}]\\,4f^n$!'], isLatexCell: [false, false, true, false] },
            { cells: ['Early 5f', 'Ac (89) / Th (90)', '$[\\text{Rn}]\\,6d^1\\,7s^2$ / $[\\text{Rn}]\\,6d^2\\,7s^2$', 'Th has ZERO $5f$ electrons in ground state!'], isLatexCell: [false, false, true, false] },
            { cells: ['Mid / End 5f', 'Cm (96) / Lr (103)', '$[\\text{Rn}]\\,5f^7\\,6d^1\\,7s^2$ / $[\\text{Rn}]\\,5f^{14}\\,7s^2\\,7p^1$', 'Cm mirrors Gd ($5f^7\\,6d^1$); Lr shows $7p^1$ relativistic shift'], isLatexCell: [false, false, true, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-3-6',
          title: 'Identifying Gd and Lu Magnetic / f-Electron Count',
          prompt: 'How many unpaired $f$-electrons exist in neutral $\\text{Gd}$ ($Z=64$) vs $\\ce{Gd^3+}$?',
          steps: [
            'Neutral Gd is $[\\text{Xe}]\\, 4f^7\\, 5d^1\\, 6s^2 \\implies$ 7 unpaired in $4f$ + 1 in $5d$ $= 8$ unpaired total.',
            'Forming $\\ce{Gd^3+}$ strips $6s^2$ and $5d^1$, leaving $[\\text{Xe}]\\, 4f^7$ (7 unpaired $4f$ electrons, extra stable $f^7$!).',
          ],
          finalAnswerLatex: '\\text{Gd}: 4f^7\\,5d^1\\,6s^2 \\; (8\\text{ unpaired}) \\longrightarrow \\ce{Gd^3+}: 4f^7 \\; (7\\text{ unpaired})',
          takeaway: 'Notice the parallel pair: **Gd (64) and Cm (96)** both choose $f^7 d^1 s^2$ over $f^8 s^2$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Atoms storing a single d¹ with half/full f: La, Ce, Gd, Lu (4f) and Ac, Pa, U, Np, Cm (5f); Th uses 6d².',
        'For Ln³⁺ ions, configurations cleanly collapse to [Xe] 4f^n (e.g. Ce³⁺ 4f¹, Gd³⁺ 4f⁷, Lu³⁺ 4f¹⁴).',
      ],
    },
    {
      id: 'mod-3-3-7',
      code: '3.7',
      title: 'Physical Cause of Chemical Periodicity',
      shortTitle: 'Cause of Periodicity',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chemical properties repeat at intervals of $2, 8, 8, 18, 18, 32$ purely because identical valence shell electron configurations recur after fixed closed-core completions.',
      keyPoints: [
        {
          id: 'kp-3-3-7a',
          text: 'Alkali metals repeat $[\\text{Core}]\\, ns^1$ at $Z = 3, 11, 19, 37, 55, 87$ (gaps $+8, +8, +18, +18, +32$).',
        },
        {
          id: 'kp-3-3-7b',
          text: 'Group 13 elements repeat $[\\text{Core}]\\, ns^2\\, np^1$ at $Z = 5, 13, 31, 49, 81, 113$ (gaps $+8, +18, +18, +32, +32$).',
        },
        {
          id: 'kp-3-3-7c',
          text: '**Exam Trap on Group Magic Gaps:** Group 1/2 wait until Period 4 to feel the $+18$ jump from Period 3 ($11 \\to 19$ is $+8$, $19 \\to 37$ is $+18$), whereas **Group 13–18 jump $+18$ earlier** between Period 3 and Period 4 ($13 \\to 31$ is $+18$, because $3d^{10}$ intervenes!).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-3-7',
          title: 'Finding Lower Homologues via Magic Number Increments',
          prompt: 'An element has $Z = 15$ (P, Group 15, Period 3). Predict the atomic numbers of its next two heavier congeners.',
          steps: [
            'From Period 3 to Period 4 in Group 13–18, $3d^{10}$ intervenes, so add **+18**: $15 + 18 = 33$ (As).',
            'From Period 4 to Period 5, $4d^{10}$ intervenes, so add **+18**: $33 + 18 = 51$ (Sb). (From P5 to P6, $4f^{14} + 5d^{10} \\implies$ add **+32**: $51 + 32 = 83$ Bi!)',
          ],
          finalAnswerLatex: '15 \\;(\\text{P}) \\xrightarrow{+18} 33 \\;(\\text{As}) \\xrightarrow{+18} 51 \\;(\\text{Sb}) \\xrightarrow{+32} 83 \\;(\\text{Bi})',
          takeaway: 'Check block before adding magic gaps: Groups 1–2 go $+2, 8, 8, 18, 18, 32$; Groups 13–17 go $+8, 18, 18, 32, 32$; Groups 4–12 start in P4 and go $+18, 32, 32$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Cause of periodicity = periodic repetition of identical valence electronic configurations.',
        'Watch the +18 offset between Group 1–2 vs Group 13–18 when jumping Period 3 → 4!',
      ],
    },
  ],
  masterSummary: [
    'Period capacity magic sequence (2, 8, 8, 18, 18, 32, 32) arises from ns → (n−2)f → (n−1)d → np.',
    'Differentiating electron defines block; n_max defines Period; valence count defines Group.',
    'Pd is [Kr] 4d¹⁰ 5s⁰; cation ionization strips ns BEFORE (n−1)d.',
  ],
  revisionChecklist: [
    'Convert between any Z ∈ [1, 118] and its Period, Block, and Group in under 15 seconds.',
    'Write without hesitation ground states of Cr, Cu, Nb, Mo, Pd, Ag, Pt, Au, La, Ce, Gd, Lu, Th, Lr.',
    'Distinguish neutral metal configuration from M²⁺ / M³⁺ configuration.',
  ],
};
