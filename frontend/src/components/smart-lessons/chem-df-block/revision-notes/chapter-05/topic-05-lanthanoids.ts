import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_LANTHANOIDS: ChemTopicData = {
  id: 'ch5-topic-05',
  number: 5,
  title: 'The Lanthanoids',
  shortTitle: 'Lanthanoids (4f)',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '4 Modules (5.1–5.4)',
  syllabusCoverage: [
    'Series span (Ce 58 – Lu 71 following La 57), 4f¹⁻¹⁴ 5d⁰⁻¹ 6s² ground states & La/Ce/Gd/Lu 5d¹ exceptions',
    'Universal trivalent Ln³⁺ formula: [Xe] 4f^(Z−57) across all 15 ions',
    'Lanthanoid contraction: poor 4f shielding & smooth shrinkage La³⁺ (103.2 pm) → Lu³⁺ (86.1 pm)',
    'Consequences: hydroxide basicity La(OH)₃ > Lu(OH)₃, 4d ≈ 5d twins & ion-exchange separation',
    'Anomalous +2/+4 states (Ce⁴⁺ oxidant; Eu²⁺, Yb²⁺ reductants), magnetism (spin+orbital), f–f spectra & Mischmetall',
  ],
  overviewSummary:
    'Covers every configuration exception (Ce, Gd, Lu), the exact 4f^(Z−57) rule for Ln³⁺ ions, lanthanoid contraction and its basicity/twinning consequences, and redox behavior of Ce⁴⁺, Eu²⁺, and Yb²⁺.',
  modules: [
    {
      id: 'mod-5-5-1',
      code: '5.1',
      title: 'Ground-State Configurations (4f Exceptions at La, Ce, Gd, Lu) & Trivalent $4f^{Z-57}$ Rule',
      shortTitle: '4f Configurations',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Lanthanoids ($Z=58\\text{–}71$) follow $[\\text{Xe}]\\,4f^{1\\text{–}14} 5d^{0\\text{–}1} 6s^2$: **$\\ce{Pm}(61)$** is the only radioactive member, ONLY four neutral atoms retain a single $5d^1$ (**La, Ce, Gd, Lu** — avoiding $4f^2$ or preserving $4f^0, 4f^7, 4f^{14}$), and **EVERY $\\text{Ln}^{3+}$ ion strictly obeys $[\\text{Xe}]\\,4f^{Z-57}$**.',
      tables: [
        {
          title: 'Key Neutral Lanthanoid Anomalies & Universal $\\text{Ln}^{3+}$ Ions',
          headers: ['Element (Z)', 'Neutral Ground State ($[\\text{Xe}]$ core)', '$\\text{Ln}^{3+}$ Ion ($4f^{Z-57}$)', 'Shannon $r(\\text{Ln}^{3+})$ (CN=6)', 'Exam Signature'],
          rows: [
            { cells: ['$\\text{La}\\;(57)$', '$\\mathbf{5d^1 6s^2}$ ($4f^0$)', '$4f^0$', '$103.2\\text{ pm}$', 'Group 3 anchor; strongest hydroxide base'] },
            { cells: ['$\\text{Ce}\\;(58)$', '$\\mathbf{4f^1 5d^1 6s^2}$', '$4f^1$', '$101.0\\text{ pm}$', 'Keeps $5d^1$; $\\ce{Ce^4+} = 4f^0$ oxidant'] },
            { cells: ['$\\text{Pm}\\;(61)$', '$4f^5 6s^2$', '$4f^4$', '$97.0\\text{ pm}$', '**ONLY synthetic radioactive lanthanoid**'] },
            { cells: ['$\\text{Eu}\\;(63)$', '$4f^7 6s^2$', '$4f^6$', '$94.7\\text{ pm}$', '$\\ce{Eu^2+} = 4f^7$ (strong reductant!)'] },
            { cells: ['$\\text{Gd}\\;(64)$', '$\\mathbf{4f^7 5d^1 6s^2}$', '$4f^7$', '$93.8\\text{ pm}$', '**Half-filled $4f^7$ ($7$ unpaired, $7.94\\text{ BM}$)**'] },
            { cells: ['$\\text{Yb}\\;(70)$', '$4f^{14} 6s^2$', '$4f^{13}$', '$86.8\\text{ pm}$', '$\\ce{Yb^2+} = 4f^{14}$ (diamagnetic $+2$ ion!)'] },
            { cells: ['$\\text{Lu}\\;(71)$', '$\\mathbf{4f^{14} 5d^1 6s^2}$', '$4f^{14}$', '$86.1\\text{ pm}$', 'Closed $4f^{14}$; weakest base $\\text{Lu(OH)}_3$'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-5-1',
          trap: 'Writing neutral Gadolinium ($Z=64$) as $[\\text{Xe}]\\,4f^8 6s^2$, or Cerium ($Z=58$) as $[\\text{Xe}]\\,4f^2 6s^2$.',
          correction: 'Remember the **four $5d^1$ quartet**: **La ($f^0 d^1$), Ce ($f^1 d^1$), Gd ($f^7 d^1$), Lu ($f^{14} d^1$)** — ALL remaining lanthanoids put zero electrons in $5d$ ($4f^n 6s^2$)!',
        },
      ],
      rapidSummary: [
        '5d¹ appears in ONLY four ground states: La (4f⁰), Ce (4f¹), Gd (4f⁷), Lu (4f¹⁴).',
        'Every Ln³⁺ ion simply holds Z − 57 electrons in 4f (Eu³⁺ = 4f⁶, Gd³⁺ = 4f⁷, Lu³⁺ = 4f¹⁴).',
      ],
    },
    {
      id: 'mod-5-5-2',
      code: '5.2',
      title: 'Lanthanoid Contraction: Mechanism & Smooth Ionic Radius Shrinkage',
      shortTitle: 'Contraction Mechanism',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Across $\\text{La}^{3+} \\to \\text{Lu}^{3+}$, atomic number increases by $+1$ per element while the new electron enters the **deep, diffuse, poorly shielding $4f$ subshell** ($\\sigma_{4f} \\ll 1$) $\\implies Z_{\\text{eff}}$ climbs steadily, pulling $5s^2 5p^6$ shells inward monotonically from **$103.2\\text{ pm}$ to $86.1\\text{ pm}$**.',
      diagrams: ['lanthanoid-contraction-curve'],
      interactiveTool: 'lanthanoid-contraction-lab',
      keyPoints: [
        {
          id: 'kp-5-5-2a',
          text: '**Shielding Hierarchy ($s > p > d > f$):** Because $4f$ orbitals possess three angular nodes ($\\ell = 3$) and diffuse outer geometry, mutual $4f\\text{–}4f$ shielding is the weakest of all subshells, failing to cancel successive $+1$ nuclear protons.',
        },
        {
          id: 'kp-5-5-2b',
          text: '**Metallic Radius Jumps vs Ionic Smoothness:** Neutral metallic radii show TWO positive expansion spikes at **$\\text{Eu}$ ($199\\text{ pm}$) and $\\text{Yb}$ ($194\\text{ pm}$)** because both donate only **2 valence $e^-$** into the metallic band ($4f^7 6s^2 / 4f^{14} 6s^2$) vs 3 valence $e^-$ for other lanthanoids — whereas trivalent $\\text{Ln}^{3+}$ ionic radii shrink completely smoothly!',
        },
      ],
      rapidSummary: [
        'Total trivalent shrinkage across all 14 steps (La³⁺ 103.2 → Lu³⁺ 86.1 pm) is ~17 pm (~1.2 pm/element).',
        'Neutral Eu and Yb metals are unexpectedly large/low-melting because their metallic lattices remain divalent (Ln²⁺ + 2 e⁻).',
      ],
    },
    {
      id: 'mod-5-5-3',
      code: '5.3',
      title: 'Chemical Consequences: Basicity Trend & Ion-Exchange Separation',
      shortTitle: 'Basicity & Twins',
      priority: 'High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Shrinking $\\text{Ln}^{3+}$ ionic radius steadily raises polarizing power ($q/r$), transferring covalent character to $\\text{Ln–OH}$ bonds — consequently **hydroxide basicity decreases monotonically from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic)**.',
      workedExamples: [
        {
          id: 'ex-5-5-3',
          title: 'Ranking Lanthanoid Hydroxide Basicity & Explaining Separation',
          prompt:
            'Rank $\\text{La(OH)}_3$, $\\text{Gd(OH)}_3$, $\\text{Eu(OH)}_3$, and $\\text{Lu(OH)}_3$ in decreasing order of basic strength, and state why lanthanoids co-occur tightly in monazite sands.',
          steps: [
            'By Lanthanoid Contraction, $\\text{Ln}^{3+}$ ionic radius shrinks steadily: $r(\\text{La}^{3+}) > r(\\text{Eu}^{3+}) > r(\\text{Gd}^{3+}) > r(\\text{Lu}^{3+})$.',
            'Smallest $\\text{Lu}^{3+}$ ($86.1\\text{ pm}$) polarizes $\\text{OH}^-$ most strongly (Fajans Rule) $\\implies$ highest $\\text{M–OH}$ covalency $\\implies$ lowest $\\text{OH}^-$ dissociation.',
            'Because neighbouring $\\text{Ln}^{3+}$ ions differ by barely $\\sim 1\\text{ pm}$ in size with identical $+3$ charge, they fractionally crystallize or elute together; **modern cation-exchange chromatography** (citrate / EDTA eluent) exploits these slight hydrated-radius differences to separate them cleanly!',
          ],
          finalAnswerLatex: '\\text{Basicity}: \\ce{La(OH)3} > \\ce{Eu(OH)3} > \\ce{Gd(OH)3} > \\ce{Lu(OH)3}',
          takeaway: 'Notice **Yttrium ($\\text{Y}^{3+}$, $90.0\\text{ pm}$)** shares almost the exact ionic size of $\\text{Ho}^{3+}$ ($90.1\\text{ pm}$), explaining why Yttrium is always extracted alongside heavy lanthanoids!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Smaller Ln³⁺ → greater Fajans polarization → weaker hydroxide basicity: La(OH)₃ > Ce(OH)₃ > ... > Lu(OH)₃.',
        'Tiny 4f radii steps allow separation via ion-exchange resins; Zr≈Hf, Nb≈Ta, Mo≈W Size Twins follow identically.',
      ],
    },
    {
      id: 'mod-5-5-4',
      code: '5.4',
      title: 'Lanthanoid Oxidation States ($\\text{Ce}^{4+}, \\text{Eu}^{2+}, \\text{Yb}^{2+}$), Magnetism & Spectra',
      shortTitle: 'Ce⁴⁺ / Eu²⁺ & Magnetism',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Almost all lanthanoid chemistry centres on **$+3$** (high $IE_1+IE_2+IE_3$ offset cleanly by hydration/lattice energies); occasional **$+2$ or $+4$** states stabilize ONLY when approaching empty (**$4f^0$**), half-filled (**$4f^7$**), or closed (**$4f^{14}$**) shells — yet aqueous solutions STILL push them strongly back toward $+3$!',
      keyPoints: [
        {
          id: 'kp-5-5-4a',
          text: '**Anomalous Redox Champions:** **$\\ce{Ce^4+}$ ($4f^0$)** is an intense **1-electron oxidizing agent** ($E^\\circ(\\ce{Ce^4+/Ce^3+}) = +1.74\\text{ V}$ — slowly oxidizes water, analytically prized in cerimetry!). Conversely, **$\\ce{Eu^2+}$ ($4f^7$)** and **$\\ce{Yb^2+}$ ($4f^{14}$)** (plus $\\text{Sm}^{2+}$) are powerful **reducing agents** eager to oxidize to $\\text{Ln}^{3+}$!',
        },
        {
          id: 'kp-5-5-4b',
          text: '**Magnetic Moment Trap ($\\mu_{\\text{eff}} = g\\sqrt{J(J+1)}$):** Unlike $3d$ ions where ligands quench orbital angular momentum $L$, deeply shielded $4f$ orbitals stay **unquenched** $\\implies$ simple $\\sqrt{n(n+2)}$ **FAILS** for most lanthanoids EXCEPT **$f^0$ ($\\ce{La^3+/Ce^4+}$), $f^7$ ($\\ce{Gd^3+/Eu^2+}$, $L=0 \\implies \\mu = 7.94\\text{ BM}$), and $f^{14}$ ($\\ce{Lu^3+/Yb^2+}$)**!',
        },
        {
          id: 'kp-5-5-4c',
          text: '**General Reactions & Mischmetall:** Lanthanoids burn as $\\ce{Ln2O3}$, react with acids liberating $\\ce{H2}$, form carbides $\\ce{LnC2}$ / nitrides $\\ce{LnN}$ / halides $\\ce{LnX3}$. Alloyed as **Mischmetall (~95% Ln + ~5% Fe)** for pyrophoric lighter flints and magnesium aerospace bullets.',
        },
      ],
      traps: [
        {
          id: 't-5-5-4',
          trap: 'Calling $\\ce{Eu^2+}$ an oxidizing agent (just because it resembles $\\ce{Ce^4+}$) OR claiming $\\ce{La^3+}$ and $\\ce{Lu^3+}$ are coloured.',
          correction: '$\\text{Ce}^{4+}$ wants an electron to become stable $\\text{Ce}^{3+} \\implies$ **oxidant** ($\\text{Tb}^{4+}$ too!). $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ shed an electron to return to aqueous $\\text{Ln}^{3+} \\implies$ **reductants**! Meanwhile **$\\ce{La^3+}\\;(f^0)$, $\\ce{Ce^4+}\\;(f^0)$, $\\ce{Gd^3+}\\;(f^7\\text{ UV})$, $\\ce{Yb^2+}/\\ce{Lu^3+}\\;(f^{14})$** are colourless in visible light.',
        },
      ],
      rapidSummary: [
        'Redox polarity rule: Ce⁴⁺ & Tb⁴⁺ are strong OXIDANTS (back to +3); Eu²⁺, Yb²⁺ & Sm²⁺ are strong REDUCTANTS (back to +3).',
        'Spin-only μ matches experiment in 4f ONLY at f⁰ (0), f⁷ (Gd³⁺ = 7.94 BM since L = 0), and f¹⁴ (0).',
      ],
    },
  ],
  masterSummary: [
    'Ground state 5d¹ appears ONLY in La, Ce, Gd, Lu; every Ln³⁺ obeys [Xe] 4f^(Z−57).',
    'Poor 4f shielding drives monotonic Ln³⁺ contraction (103.2 → 86.1 pm), lowering hydroxide basicity La(OH)₃ → Lu(OH)₃ and cloning Zr ≈ Hf.',
    'Only Ce⁴⁺/Tb⁴⁺ (strong oxidants) and Eu²⁺/Yb²⁺/Sm²⁺ (strong reductants) compete significantly alongside dominant +3.',
  ],
  revisionChecklist: [
    'Identify ground states of La, Ce, Pm, Eu, Gd, Yb, Lu and Ln³⁺ ions instantly.',
    'Explain why Eu and Yb deviate in metallic atomic radius yet follow smooth contraction as Ln³⁺.',
    'Compare basicity of La(OH)₃ vs Lu(OH)₃ and justify redox behaviour of Ce⁴⁺ vs Eu²⁺.',
  ],
};
