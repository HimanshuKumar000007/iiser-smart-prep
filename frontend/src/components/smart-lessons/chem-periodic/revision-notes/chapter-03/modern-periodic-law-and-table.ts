import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_MODERN_TABLE: ChemTopicData = {
  id: 'ch3-topic-02',
  number: 2,
  title: 'Modern Periodic Law and Present Form of the Periodic Table',
  shortTitle: 'Modern Periodic Table',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '7 Modules (2.1–2.7)',
  syllabusCoverage: [
    "Moseley's X-ray frequency law & Modern Periodic Law",
    'Long-form periodic table: 7 periods (2, 8, 8, 18, 18, 32, 32) & 18 groups',
    'IUPAC group families & trivial names (Chalcogens, Pnictogens, etc.)',
    'IUPAC systematic nomenclature for Z > 100 & official names (101–118)',
    'Metals, Non-metals, Metalloid staircase & Hydrogen/Helium placement',
    'Diagonal relationship & Bridge elements across Period 2 and Period 3',
  ],
  overviewSummary:
    'Establishes atomic number Z as the true periodic variable via Moseley’s X-ray law, maps the 7-period × 18-group architecture, teaches IUPAC systematic Z > 100 naming, and clarifies H, He, metalloids, and diagonal pairs.',
  modules: [
    {
      id: 'mod-3-2-1',
      code: '2.1',
      title: "Moseley's X-Ray Experiment & Modern Periodic Law",
      shortTitle: 'Modern Periodic Law',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Henry Moseley (1913) measured characteristic $K_\\alpha$ X-ray frequencies from metal targets and discovered a strict linear relation between $\\sqrt{\\nu}$ and atomic number $Z$, not atomic weight.',
      definitions: [
        {
          term: 'Modern Periodic Law',
          definition:
            'The physical and chemical properties of elements are periodic functions of their **atomic numbers ($Z$)**.',
        },
      ],
      formulas: [
        {
          id: 'f-3-2-1',
          title: "Moseley's Law",
          latex: '\\sqrt{\\nu} = a(Z - b)',
          symbols: '$\\nu$: frequency of characteristic X-ray ($K_\\alpha$), $Z$: atomic number, $a, b$: line-series constants ($b \\approx 1$ for $K_\\alpha$)',
          units: '$\\sqrt{\\nu}$ in $\\text{s}^{-1/2}$ ($\\text{Hz}^{1/2}$); $Z$ dimensionless',
          condition: 'Characteristic X-rays originate from inner-shell transitions ($n=2 \\to 1$ for $K_\\alpha$)',
          commonMistake: 'Plotting $\\nu$ vs $Z$ directly is parabolic ($\\nu \\propto (Z-b)^2$), NOT linear! Only $\\sqrt{\\nu}$ vs $Z$ is a straight line.',
        },
      ],
      diagrams: ['moseley-xray-law'],
      interactiveTool: 'moseley-law-explorer',
      workedExamples: [
        {
          id: 'ex-3-2-1',
          title: 'Resolving Te–I Inversion via Z',
          prompt:
            'Tellurium ($A_r = 127.60$) is heavier than Iodine ($A_r = 126.90$). How did Moseley’s law verify placing Te before I?',
          steps: [
            'Measuring characteristic X-rays gave $\\sqrt{\\nu}$ values corresponding to $Z_{\\text{Te}} = 52$ and $Z_{\\text{I}} = 53$.',
            'Since $52 < 53$, Te belongs to Group 16 (chalcogens) and I to Group 17 (halogens) automatically by Modern Periodic Law.',
          ],
          finalAnswerLatex: 'Z_{\\text{Te}} = 52 < Z_{\\text{I}} = 53',
          takeaway: 'Remember that plotting $\\sqrt{\\nu}$ vs $Z$ is linear, whereas $\\sqrt{\\nu}$ vs atomic weight breaks into zig-zag inversions.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-2-1',
          trap: 'Confusing $\\nu$ vs $Z$ with $\\sqrt{\\nu}$ vs $Z$ in graph MCQs.',
          correction: 'The straight-line plot has $\\sqrt{\\nu}$ on the y-axis and $Z$ on the x-axis (intercept on Z-axis $= b$).',
        },
      ],
      rapidSummary: [
        'Moseley (1913): √ν = a(Z − b) proved nuclear charge Z is the fundamental atomic identifier.',
        'Automatically eliminated isotope slot conflicts and all 4 anomalous mass pairs.',
      ],
    },
    {
      id: 'mod-3-2-2',
      code: '2.2',
      title: 'Long Form Structure: 7 Periods & Period Magic Numbers',
      shortTitle: '7 Periods',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The Modern (Long Form) Periodic Table contains 7 horizontal periods (Principal Quantum Number $n = 1$ to $7$ of the outermost shell) and 18 vertical groups.',
      tables: [
        {
          title: 'Classification of All 7 Periods in the Long Form Periodic Table',
          headers: ['Period ($n$)', 'Type Name', 'Elements Span ($Z$)', 'Total Count', 'Valence Subshells Filled'],
          rows: [
            { cells: ['1', 'Very Short Period', 'H (1) – He (2)', '2', '$1s$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['2', 'Short Period', 'Li (3) – Ne (10)', '8', '$2s, 2p$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['3', 'Short Period', 'Na (11) – Ar (18)', '8', '$3s, 3p$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['4', 'Long Period', 'K (19) – Kr (36)', '18', '$4s, 3d, 4p$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['5', 'Long Period', 'Rb (37) – Xe (54)', '18', '$5s, 4d, 5p$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['6', 'Very Long Period', 'Cs (55) – Rn (86)', '32', '$6s, 4f, 5d, 6p$'], isLatexCell: [false, false, false, false, true] },
            { cells: ['7', 'Very Long (Complete)', 'Fr (87) – Og (118)', '32', '$7s, 5f, 6d, 7p$'], isLatexCell: [false, false, false, false, true] },
          ],
        },
      ],
      diagrams: ['modern-periodic-skeleton'],
      diagramCaptions: {
        'modern-periodic-skeleton':
          'Long-form periodic table architecture showing Groups 1–18, Periods 1–7, and detached 4f/5f series below Group 3.',
      },
      workedExamples: [
        {
          id: 'ex-3-2-2',
          title: 'Period Number vs Valence Principal Quantum Number',
          prompt:
            'If a hypothetical Period 8 started after Oganesson ($Z = 118$), filling $8s, 5g, 6f, 7d, 8p$, how many elements would Period 8 contain?',
          steps: [
            'Orbital capacities: $s=2,\\; g=18,\\; f=14,\\; d=10,\\; p=6$.',
            'Total $= 2 + 18 + 14 + 10 + 6 = 50$ elements ($2n^2$ when doubled, matching $2\\times 5^2 = 50$ for the $n$-shell cycle rule!).',
          ],
          finalAnswerLatex: '\\text{Period 8 length} = 2 + 18 + 14 + 10 + 6 = 50',
          takeaway: 'Notice the symmetric magic pattern: $2, 8, 8, 18, 18, 32, 32, (50, 50)$ given by $2\\lfloor(n+2)/2\\rfloor^2$!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Period number = highest principal quantum number n in the neutral atom ground state.',
        'All 7 periods are now completely populated up to Z = 118 (Oganesson).',
      ],
    },
    {
      id: 'mod-3-2-3',
      code: '2.3',
      title: '18 Groups & Essential Chemical Families',
      shortTitle: '18 Groups & Families',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'IUPAC numbered groups strictly 1 to 18 (replacing old Roman I–VIII A/B conventions which differed between USA and Europe). Elements in the same group share identical outer valence configurations and homologous chemistry.',
      tables: [
        {
          title: 'Key IUPAC Group Numbers, Old Roman Names & Family Titles',
          headers: ['IUPAC Group', 'Old Symbol', 'Family / Common Name', 'General Valence Shell'],
          rows: [
            { cells: ['1', 'IA', 'Alkali Metals (excl. H)', '$ns^1$'], isLatexCell: [false, false, false, true] },
            { cells: ['2', 'IIA', 'Alkaline Earth Metals', '$ns^2$'], isLatexCell: [false, false, false, true] },
            { cells: ['11', 'IB', 'Coinage Metals (Cu, Ag, Au)', '$(n-1)d^{10}\\, ns^1$'], isLatexCell: [false, false, false, true] },
            { cells: ['13', 'IIIA', 'Boron Family (Icosagens)', '$ns^2\\, np^1$'], isLatexCell: [false, false, false, true] },
            { cells: ['14', 'IVA', 'Carbon Family (Crystallogens)', '$ns^2\\, np^2$'], isLatexCell: [false, false, false, true] },
            { cells: ['15', 'VA', 'Pnictogens (Nitrogen Family)', '$ns^2\\, np^3$'], isLatexCell: [false, false, false, true] },
            { cells: ['16', 'VIA', 'Chalcogens (Ore-forming, O Family)', '$ns^2\\, np^4$'], isLatexCell: [false, false, false, true] },
            { cells: ['17', 'VIIA', 'Halogens (Salt-forming, F–At)', '$ns^2\\, np^5$'], isLatexCell: [false, false, false, true] },
            { cells: ['18', 'Zero / VIIIA', 'Noble Gases / Aerogens', '$ns^2\\, np^6$ ($1s^2$ He)'], isLatexCell: [false, false, false, true] },
          ],
        },
      ],
      traps: [
        {
          id: 't-3-2-3',
          trap: 'Calling Group 15 "Chalcogens" or Group 16 "Pnictogens".',
          correction: 'Group 15 = **Pnictogens** (choking gases, N₂); Group 16 = **Chalcogens** (ore formers: O, S oxides/sulfides); Group 17 = **Halogens** (salt formers).',
        },
      ],
      rapidSummary: [
        'Groups 1–2 & 13–18 = Representative / Main-group elements (excl. Group 18 inert gases in strict older books).',
        'Know Pnictogens (15), Chalcogens (16), Halogens (17), Aerogens (18), Coinage (11).',
      ],
    },
    {
      id: 'mod-3-2-4',
      code: '2.4',
      title: 'IUPAC Systematic Nomenclature for Elements (Z > 100)',
      shortTitle: 'Z > 100 Naming',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'To avoid priority naming disputes before official IUPAC ratification, superheavy elements with $Z \\ge 101$ are assigned temporary systematic names built strictly from numerical Latin/Greek roots + `-ium`.',
      tables: [
        {
          title: 'IUPAC Digit Roots & Critical Superheavy Examples',
          headers: ['Digit', 'Root', 'Symbol Letter', 'Selected Z', 'Systematic Name (Symbol) → Official IUPAC'],
          rows: [
            { cells: ['0 / 1 / 2', 'nil / un / bi', 'n / u / b', 'Z = 102', 'Unnilbium (Unb) → Nobelium (No)'] },
            { cells: ['3 / 4 / 5', 'tri / quad / pent', 't / q / p', 'Z = 104', 'Unnilquadium (Unq) → Rutherfordium (Rf)'] },
            { cells: ['6 / 7 / 8', 'hex / sept / oct', 'h / s / o', 'Z = 113', 'Ununtrium (Uut) → Nihonium (Nh)'] },
            { cells: ['9', 'enn', 'e', 'Z = 118', 'Ununoctium (Uuo) → Oganesson (Og)'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-3-2-4a',
          text: '**Two Official Elision Rules:** (1) Drop final `-i` of `bi` or `tri` before `-ium` (`bi + ium → bium`, `tri + ium → trium`); (2) Drop final `-n` of `enn` before `nil` (`enn + nil → ennil`, e.g., $Z=190$ = Unennilium).',
        },
        {
          id: 'kp-3-2-4b',
          text: '**Recent Official Period 7 Additions (2016):** $Z=113$ Nihonium (Nh), $Z=115$ Moscovium (Mc), $Z=117$ Tennessine (Ts), $Z=118$ Oganesson (Og).',
        },
      ],
      interactiveTool: 'iupac-superheavy-namer',
      workedExamples: [
        {
          id: 'ex-3-2-4',
          title: 'NCERT Must-Know Match: Unnilennium & Ununpentium',
          prompt:
            'Write the systematic IUPAC name, temporary symbol, and official name/group for $Z = 109$ and $Z = 115$.',
          steps: [
            '$Z = 109 \\to 1\\;(\\text{un}) + 0\\;(\\text{nil}) + 9\\;(\\text{enn}) + \\text{ium} = \\text{Unnilennium (Une)} \\to$ Meitnerium (Mt), Group 9.',
            '$Z = 115 \\to 1\\;(\\text{un}) + 1\\;(\\text{un}) + 5\\;(\\text{pent}) + \\text{ium} = \\text{Ununpentium (Uup)} \\to$ Moscovium (Mc), Group 15 (Pnictogen homologue of Bi).',
          ],
          finalAnswerLatex: 'Z=109: \\text{ Une (Mt)},\\quad Z=115: \\text{ Uup (Mc)}',
          takeaway: 'Watch spelling carefully: `quad` (NOT `quat`), `sept` (NOT `hept`), `biium/triium` drop one `i`.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Roots: 0-nil, 1-un, 2-bi, 3-tri, 4-quad, 5-pent, 6-hex, 7-sept, 8-oct, 9-enn.',
        'Always drop double i in bium/trium and double n in ennil.',
      ],
    },
    {
      id: 'mod-3-2-5',
      code: '2.5',
      title: 'Metals, Non-Metals & the Metalloid Staircase',
      shortTitle: 'Metals & Metalloids',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Roughly 78% of known elements are metals on the left/centre/bottom of the table; non-metals cluster in the upper-right; semimetals (metalloids) straddle the diagonal staircase line.',
      keyPoints: [
        {
          id: 'kp-3-2-5a',
          text: '**Core NCERT Metalloids (Semi-metals):** Boron (B — sometimes borderline nonmetal), Silicon (Si), Germanium (Ge), Arsenic (As), Antimony (Sb), Tellurium (Te) (plus Polonium Po & Astatine At often classed as borderline/radioactive).',
        },
        {
          id: 'kp-3-2-5b',
          text: '**Liquid Elements Near Ambient T:** Mercury ($\\text{Hg}$, metal, m.p. $234\\text{ K}$) and Bromine ($\\text{Br}_2$, non-metal, m.p. $266\\text{ K}$) at $298\\text{ K}$; Gallium ($303\\text{ K}$), Caesium ($302\\text{ K}$), Francium, Rubidium ($312\\text{ K}$) melt just above room temperature.',
        },
        {
          id: 'kp-3-2-5c',
          text: '**Metallic vs Non-metallic Trends:** Metallic character **increases down a group** (IE ↓) and **decreases across a period** (IE ↑, EN ↑). Non-metallic character shows the exact inverse.',
        },
      ],
      traps: [
        {
          id: 't-3-2-5',
          trap: 'Assuming Group 13 Aluminium (Al) or Group 14 Tin/Lead (Sn, Pb) are metalloids because they sit near the staircase.',
          correction: 'Al, Ga, In, Tl, Sn, and Pb are **post-transition metals** (though Al₂O₃, ZnO, SnO₂, PbO are amphoteric oxides!).',
        },
      ],
      rapidSummary: [
        '~78% of elements are metals; non-metals inhabit the top-right p-block (+ H).',
        'Classic staircase metalloids: B (borderline), Si, Ge, As, Sb, Te.',
      ],
    },
    {
      id: 'mod-3-2-6',
      code: '2.6',
      title: 'Position Anomalies: Hydrogen, Helium & Detached f-Block',
      shortTitle: 'H & He Positions',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two elements — Hydrogen ($1s^1$) and Helium ($1s^2$) — break strict one-to-one mapping between subshell block and group chemistry; meanwhile the 28 $f$-block elements sit detached to preserve table compactness.',
      keyPoints: [
        {
          id: 'kp-3-2-6a',
          text: '**Hydrogen ($1s^1$):** Resembles Group 1 alkali metals (valence $ns^1$, forms $\\ce{H+}$ in aqueous acids, reducing agent) AND Group 17 halogens (1 $e^-$ short of He configuration, diatomic $\\ce{H2}$ gas, forms $\\ce{H-}$ hydride, high $IE_1 = 1312\\text{ kJ/mol}$). Placed centrally/above Group 1 separately.',
        },
        {
          id: 'kp-3-2-6b',
          text: '**Helium ($1s^2$, $Z=2$):** Last electron enters the $1s$ subshell (**s-block electronically**), yet placed in **Group 18** above Ne because its completely filled valence shell ($n=1$ full at 2 electrons!) yields highest $IE_1$ ($2372\\text{ kJ/mol}$) and chemical inertness.',
        },
        {
          id: 'kp-3-2-6c',
          text: '**Detached 4f & 5f Rows:** Placing Lanthanoids (Ce 58 – Lu 71) and Actinoids (Th 90 – Lr 103) inside the main body would widen the table to 32 columns; placing them below preserves chemical alignment across periods.',
        },
      ],
      traps: [
        {
          id: 't-3-2-6',
          trap: 'Calling Helium a "p-block element" because it resides in Group 18.',
          correction: 'Helium has configuration $1s^2$ (no $1p$ orbital exists!). Its differentiating electron is $s$, while its Group 18 placement reflects closed-shell inertness.',
        },
      ],
      rapidSummary: [
        'H stands unique (between Group 1 & 17 affinity); He is electronically s-type yet chemically Group 18.',
        '28 f-block members extract cleanly from Periods 6 & 7 so the main table stays 18 columns wide.',
      ],
    },
    {
      id: 'mod-3-2-7',
      code: '2.7',
      title: 'Diagonal Relationship & Bridge Elements',
      shortTitle: 'Diagonal Pairs',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Second-period elements (Li, Be, B) strongly resemble their diagonal third-period neighbours down and to the right (Mg, Al, Si) because moving down (+shell, larger radius) cancels moving right (+nuclear charge, smaller radius).',
      definitions: [
        {
          term: 'Diagonal Relationship',
          definition:
            'Similarity in chemical behaviour between Period 2 elements and diagonal Period 3 neighbours (**Li–Mg**, **Be–Al**, **B–Si**) driven by nearly equal **ionic potential / polarizing power ($\\phi = q/r$)** and **electronegativity**.',
        },
      ],
      diagrams: ['diagonal-relationship-matrix'],
      tables: [
        {
          title: 'Key Evidence for Diagonal Pairs (IISER IAT Favourites)',
          headers: ['Diagonal Pair', 'Property Reason', 'Shared Chemical Signatures'],
          rows: [
            { cells: ['Li ↔ Mg', '$r_{\\text{Li}^+} \\approx 76\\text{ pm},\\; r_{\\text{Mg}^{2+}} \\approx 72\\text{ pm}$', 'Harder metals; form covalent halides (LiCl, MgCl₂ soluble in ethanol); direct nitrides $\\ce{Li3N}, \\ce{Mg3N2}$; no solid bicarbonates; carbonates decompose to $\\ce{M2O/MO + CO2}$'], isLatexCell: [false, true, false] },
            { cells: ['Be ↔ Al', 'Charge/radius ratio matches closely', 'Rendered passive by conc. $\\ce{HNO3}$; form amphoteric oxides ($\\ce{BeO, Al2O3}$); covalent bridged chlorides ($\\ce{BeCl2, Al2Cl6}$) in vapour/anhydrous phase; form $\\ce{Be2C/Al4C3}$ yielding methane'], isLatexCell: [false, false, false] },
            { cells: ['B ↔ Si', 'Similar EN (2.04 vs 1.90) & small size', 'Non-metals/metalloids; form only covalent volatile hydrides (boranes/silanes); form acidic oxides ($\\ce{B2O3, SiO2}$) dissolving in fused alkali; form polymeric halides/borates/silicates'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-2-7',
          title: 'Diagnosing Diagonal Similarity Pairings',
          prompt: 'Which hydroxide pair dissolves in excess aqueous NaOH despite belonging to different groups?',
          steps: [
            'Across Period 2/3, $\\text{Be(OH)}_2$ (Group 2) and $\\text{Al(OH)}_3$ (Group 13) form a classic diagonal pair.',
            'High polarizing power makes both amphoteric: $\\ce{Be(OH)2 + 2OH- -> [Be(OH)4]^2-}$ and $\\ce{Al(OH)3 + OH- -> [Al(OH)4]-}$.',
          ],
          finalAnswerLatex: '\\ce{Be(OH)2} \\text{ and } \\ce{Al(OH)3} \\;(\\text{Diagonal Pair})',
          takeaway: 'C–P do NOT show a strong NCERT diagonal pair; stop at **Li–Mg, Be–Al, B–Si**.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Diagonal pairs: Li–Mg, Be–Al, B–Si (nearly matching polarizing power q/r and EN).',
        'Period 3 elements (formerly Mendeleev "Bridge elements") link A & B subgroups.',
      ],
    },
  ],
  masterSummary: [
    'Moseley law: √ν = a(Z − b) — straight line against atomic number Z, fixing Te–I, Co–Ni, Ar–K.',
    'Long form: 7 periods (2, 8, 8, 18, 18, 32, 32) and 18 IUPAC groups.',
    'IUPAC Z > 100 uses roots 0=nil..9=enn + -ium with bi/tri elision and enn+nil elision.',
    'Diagonal relationship holds for Li–Mg, Be–Al, B–Si via matching charge/radius ratio & EN.',
  ],
  revisionChecklist: [
    'Name and write 3-letter symbols for any Z between 101 and 120 using IUPAC rules.',
    'Explain why He (1s²) sits in Group 18 while H (1s¹) spans Group 1 and Group 17 behaviour.',
    'Quote exact reactions distinguishing Be/Al diagonal behaviour from Mg/Ca.',
  ],
};
