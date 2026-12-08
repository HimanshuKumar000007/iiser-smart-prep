import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_POSITION: ChemTopicData = {
  id: 'ch5-topic-01',
  number: 1,
  title: 'Position in the Periodic Table',
  shortTitle: 'Periodic Position',
  priority: 'High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (1.1–1.4)',
  syllabusCoverage: [
    'Location of d-block (Groups 3–12) as structural bridge between electropositive s-block & covalent p-block',
    'The four transition series (3d, 4d, 5d, 6d) and their Period / atomic-number boundaries',
    'Strict IUPAC vs traditional transition-element criterion (Zn, Cd, Hg vs Cu, Ag, Au)',
    'Position of inner-transition 4f Lanthanoids and 5f Actinoids in Group 3 (Periods 6 & 7)',
  ],
  overviewSummary:
    'Places the transition (d-block) and inner-transition (f-block) series accurately inside the Long Form Periodic Table and resolves the classic exam distinction between d-block membership and true transition character.',
  modules: [
    {
      id: 'mod-5-1-1',
      code: '1.1',
      title: 'd-Block Location & The Four Transition Series (3d, 4d, 5d, 6d)',
      shortTitle: 'd-Block Series Map',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Located centrally between electropositive **s-block (Groups 1–2)** and electronegative **p-block (Groups 13–18)**, the **d-block spans Groups 3 to 12** across Periods 4, 5, 6, and 7, corresponding to filling of $3d, 4d, 5d,$ and $6d$ inner penultimate orbitals.',
      diagrams: ['transition-block-map'],
      tables: [
        {
          title: 'The Four Transition Series of the Periodic Table',
          headers: ['Series Name', 'Period', 'Subshell Filled', 'Element Span (Z)', 'Total Elements'],
          rows: [
            { cells: ['1st Transition Series (3d)', 'Period 4', '$3d$ (Groups 3–12)', '$\\text{Sc}(21) \\to \\text{Zn}(30)$', '10'] },
            { cells: ['2nd Transition Series (4d)', 'Period 5', '$4d$ (Groups 3–12)', '$\\text{Y}(39) \\to \\text{Cd}(48)$', '10'] },
            { cells: ['3rd Transition Series (5d)', 'Period 6', '$5d$ (after $4f^{14}$)', '$\\text{La}(57)^*$, $\\text{Hf}(72) \\to \\text{Hg}(80)$', '10'] },
            { cells: ['4th Transition Series (6d)', 'Period 7', '$6d$ (after $5f^{14}$)', '$\\text{Ac}(89)^*$, $\\text{Rf}(104) \\to \\text{Cn}(112)$', '10'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-5-1-1a',
          text: '**Why Named "Transition":** Moving across a Period, properties shift smoothly from ionic metallic reactivity ($s$-block) toward covalent/network chemistry ($p$-block), giving the central Groups 3–12 bridge its name.',
        },
        {
          id: 'kp-5-1-1b',
          text: '**Continuity Break at Group 3:** In Periods 6 and 7, right after $\\text{La}(57)$ and $\\text{Ac}(89)$, 14 $f$-electrons enter deep $(n-2)f$ shells before the $5d$ ($\\text{Hf}, 72$) and $6d$ ($\\text{Rf}, 104$) rows resume.',
        },
      ],
      rapidSummary: [
        'd-block = Groups 3–12 across Periods 4, 5, 6, 7 (5 d-orbitals hold up to 10 electrons).',
        '3d = Sc(21)–Zn(30); 4d = Y(39)–Cd(48); 5d = La(57), Hf(72)–Hg(80); 6d = Ac(89), Rf(104)–Cn(112).',
      ],
    },
    {
      id: 'mod-5-1-2',
      code: '1.2',
      title: 'True Transition Element Criterion: Zn, Cd, Hg vs Cu, Ag, Au',
      shortTitle: 'Transition Criterion',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **transition element** is formally defined as an element that possesses an **incompletely filled $d$ subshell ($d^1\\text{–}d^9$) either in its neutral ground state OR in at least one of its common stable cations** — consequently Group 12 elements (**Zn, Cd, Hg**) are **d-block** metals but **NOT** true transition elements.',
      interactiveTool: 'd-block-classifier-lab',
      definitions: [
        {
          term: 'Transition vs Non-Transition d-Block',
          definition:
            'Coinage metals (**Cu, Ag, Au**) qualify because $\\ce{Cu^2+}$ ($3d^9$), $\\ce{Ag^2+}$ ($4d^9$), and $\\ce{Au^3+}$ ($5d^8$) have partially filled $d$-orbitals; **Zn, Cd, Hg** maintain $(n-1)d^{10}$ in both atom and $+2$ ion ($\\ce{Zn^2+} = 3d^{10}$), failing the test.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-1-2',
          title: 'Testing Transition Character of $\\ce{Cu}$, $\\ce{Ag}$, $\\ce{Zn}$, and $\\ce{Sc}$',
          prompt:
            'On the basis of incompletely filled $d$ orbitals, classify $\\ce{Cu}(Z=29)$, $\\ce{Ag}(Z=47)$, $\\ce{Zn}(Z=30)$, and $\\ce{Sc}(Z=21)$ as transition or non-transition.',
          steps: [
            '$\\ce{Cu}$ ($3d^{10}4s^1$) has full $3d^{10}$ as an atom, yet forms common $\\ce{Cu^2+}$ ($3d^9$, incomplete $d$) $\\implies$ **Transition element**.',
            '$\\ce{Ag}$ ($4d^{10}5s^1$) forms paramagnetic $\\ce{Ag^2+}$ ($4d^9$) and $\\ce{AgF2}$ $\\implies$ **Transition element**.',
            '$\\ce{Zn}$ ($3d^{10}4s^2$) exhibits ONLY $+2$ ($\\ce{Zn^2+} = 3d^{10}$) $\\implies$ **d-block, NOT transition**.',
            '$\\ce{Sc}$ ($3d^1 4s^2$) has $3d^0$ in $\\ce{Sc^3+}$, BUT possesses an incomplete $3d^1$ subshell in its neutral ground-state atom $\\implies$ **Transition element**!',
          ],
          finalAnswerLatex: '\\text{Transition}: \\ce{Cu, Ag, Sc}; \\qquad \\text{Non-Transition } d\\text{-block}: \\ce{Zn, Cd, Hg}',
          takeaway: 'Notice **Scandium ($3d^1$)** passes in its neutral atom even though $\\ce{Sc^3+}$ is $d^0$, while **Copper ($3d^{10}$)** passes in $\\ce{Cu^2+}$ ($3d^9$)!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-5-1-2',
          trap: 'Excluding $\\ce{Cu, Ag, Au}$ from transition elements because neutral $\\ce{Cu}$ has $3d^{10}$, OR excluding $\\ce{Sc}$ because $\\ce{Sc^3+}$ is $3d^0$.',
          correction: 'The IUPAC/NCERT test uses **OR**: incomplete $(n-1)d$ in **neutral atom OR any stable ion**! Only Group 12 (**Zn, Cd, Hg, Cn**) fails in BOTH atom and $+2$ ion (except rare $\\ce{HgF4}$ Matrix gas).',
        },
      ],
      rapidSummary: [
        'Group 11 (Cu, Ag, Au) = TRUE transition metals (Cu²⁺ d⁹, Ag²⁺ d⁹, Au³⁺ d⁸).',
        'Group 12 (Zn, Cd, Hg) = d-block metals, NOT transition metals (soft, low m.p., diamagnetic d¹⁰ ions, no d–d colour).',
      ],
    },
    {
      id: 'mod-5-1-3',
      code: '1.3',
      title: 'f-Block Position: Inner-Transition Series Inside Group 3',
      shortTitle: 'f-Block Position',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Placed separately in two 14-element horizontal rows beneath the main table solely for visual compactness, **Lanthanoids ($Z=58\\text{–}71$)** and **Actinoids ($Z=90\\text{–}103$)** both belong formally to **Group 3** in Periods 6 and 7.',
      keyPoints: [
        {
          id: 'kp-5-1-3a',
          text: '**Inner-Transition Nomenclature:** The differentiating electron enters the antipenultimate $(n-2)f$ subshell — two shells inside the valence $ns$ shell ($4f$ inside $6s$ for lanthanoids; $5f$ inside $7s$ for actinoids).',
        },
        {
          id: 'kp-5-1-3b',
          text: '**La & Ac vs Lu & Lr Boundary Note:** NCERT groups $\\text{La}(57)$ as the Group 3 prototype with $14$ lanthanoids $\\text{Ce}(58)\\text{–Lu}(71)$, and $\\text{Ac}(89)$ with $14$ actinoids $\\text{Th}(90)\\text{–Lr}(103)$ — sharing strikingly uniform Group-3-like $+3$ chemistry.',
        },
      ],
      rapidSummary: [
        'All 28 f-block elements sit electronically in Group 3 (Periods 6 and 7).',
        '7 f-orbitals accommodate 14 elements per series: 4f (Ce 58 – Lu 71) and 5f (Th 90 – Lr 103).',
      ],
    },
    {
      id: 'mod-5-1-4',
      code: '1.4',
      title: 'Inter-Block Architectural Contrast: Main-Group vs d-Block vs f-Block',
      shortTitle: 'Block Contrast',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Differentiating electron shell depth dictates chemical behaviour: $s/p$ electrons occupy the outermost shell ($n$), $d$ electrons sit in the penultimate shell ($n-1$), and $f$ electrons sit deeply buried in $(n-2)$.',
      tables: [
        {
          title: 'Outer-Shell Architecture Across Periodic Blocks',
          headers: ['Feature', 's/p Main Block', 'd-Block (Transition)', 'f-Block (Inner Transition)'],
          rows: [
            { cells: ['Last Electron Enters', 'Outermost $ns$ or $np$', 'Penultimate $(n-1)d$', 'Antipenultimate $(n-2)f$'] },
            { cells: ['Valence Orbital Span', 'Outermost shell only', '$(n-1)d + ns$ comparable E', '$(n-2)f, (n-1)d, ns$ (mainly $4f$ core-like)'] },
            { cells: ['Horizontal Similarity', 'Sharp Group-to-Group jumps', 'Strong horizontal similarity', 'Extreme chemical twin similarity (all $+3$)'] },
            { cells: ['Group Numbers', '1–2, 13–18', '3–12', 'All belong to Group 3'] },
          ],
        },
      ],
      rapidSummary: [
        'Greater horizontal similarity than vertical similarity characterizes both d-block and especially f-block rows.',
        'Valence orbitals are partially shielded (n−1)d vs deeply buried (n−2)f.',
      ],
    },
  ],
  masterSummary: [
    'd-block spans Groups 3–12 (Periods 4–7); true transition elements must have incomplete d orbitals in the neutral atom OR in at least one stable cation.',
    'Cu, Ag, Au ARE transition elements; Zn, Cd, Hg are non-transition d-block elements.',
    '4f Lanthanoids (Ce–Lu) and 5f Actinoids (Th–Lr) reside formally in Group 3 of Periods 6 and 7.',
  ],
  revisionChecklist: [
    'Write atomic number ranges of 3d, 4d, 5d, and 6d series without hesitation.',
    'Justify why Ag/Cu are transition elements while Cd/Zn/Hg are excluded.',
    'Identify Group 3 position of La, Ac, lanthanoids, and actinoids.',
  ],
};
