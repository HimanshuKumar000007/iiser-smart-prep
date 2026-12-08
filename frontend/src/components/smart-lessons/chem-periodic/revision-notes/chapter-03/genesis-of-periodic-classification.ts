import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_GENESIS: ChemTopicData = {
  id: 'ch3-topic-01',
  number: 1,
  title: 'Genesis of Periodic Classification',
  shortTitle: 'Genesis of Classification',
  priority: 'High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '7 Modules (1.1–1.7)',
  syllabusCoverage: [
    'Lavoisier & early metal/non-metal classification',
    "Döbereiner's Law of Triads & limitations",
    "de Chancourtois' Telluric Helix & Newlands' Law of Octaves",
    'Lothar Meyer Atomic Volume vs Atomic Mass curves',
    "Mendeleev's Periodic Law, structure, Eka-predictions & anomalous pairs",
    'Defects of Mendeleev table motivating atomic number order',
  ],
  overviewSummary:
    'Traces how chemists sought numerical order among elements: from atomic-weight triads and octaves, through Lothar Meyer atomic-volume periodicity and Mendeleev’s predictive table, to the inversions that demanded atomic number ordering.',
  modules: [
    {
      id: 'mod-3-1-1',
      code: '1.1',
      title: "Lavoisier Classification & Döbereiner's Law of Triads",
      shortTitle: 'Triads Rule',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Johann Döbereiner (1817–1829) noticed several groups of three chemically similar elements (triads) where the atomic weight of the middle element closely matched the arithmetic mean of the other two.',
      definitions: [
        {
          term: "Döbereiner's Triad",
          definition:
            'A group of three elements arranged in increasing atomic weight sharing similar chemical properties, such that $A_{\\text{mid}} \\approx \\frac{A_1 + A_3}{2}$.',
        },
        {
          term: 'Lavoisier Binary Split',
          definition:
            'Earliest systematic grouping of elements into only Metals and Non-metals; failed cleanly for metalloids and transition diversity.',
        },
      ],
      formulas: [
        {
          id: 'f-3-1-1',
          title: 'Triad Arithmetic Mean Condition',
          latex: 'A_{\\text{middle}} \\approx \\frac{A_1 + A_3}{2}',
          symbols: '$A_1, A_{\\text{middle}}, A_3$: atomic weights in ascending order',
          units: '$\\text{u}$ (atomic mass units)',
          condition: 'Valid only for selected 3-element families; fails for most known elements',
        },
      ],
      tables: [
        {
          title: 'Verified Triads vs Notable Non-Triad Traps',
          headers: ['Triad / Set', 'Atomic Weights (u)', 'Mean of Extremes', 'Actual Middle', 'Verdict'],
          rows: [
            { cells: ['Li, Na, K', '7, 23, 39', '$(7+39)/2 = 23$', '23', 'Classic Triad'], isLatexCell: [false, false, true, false, false] },
            { cells: ['Ca, Sr, Ba', '40, 88, 137', '$(40+137)/2 = 88.5$', '87.6 (~88)', 'Classic Triad'], isLatexCell: [false, false, true, false, false] },
            { cells: ['Cl, Br, I', '35.5, 80, 127', '$(35.5+127)/2 = 81.25$', '80', 'Classic Triad'], isLatexCell: [false, false, true, false, false] },
            { cells: ['F, Cl, Br (Trap!)', '19, 35.5, 80', '$(19+80)/2 = 49.5$', '35.5', 'Fails (error = 14 u)'], isLatexCell: [false, false, true, false, false] },
            { cells: ['Fe, Co, Ni (Trap!)', '55.85, 58.93, 58.69', 'Nearly equal masses', '—', 'Not a mass triad'], isLatexCell: [false, false, false, false, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-1-1',
          title: 'Checking Triad Validity & Unmatched Sets',
          prompt:
            'If elements $X, Y, Z$ form a Döbereiner triad with $A_X = 32$ and $A_Z = 127.6$ (chalcogen family: S, Se, Te), estimate $A_Y$ and compare with observed Se ($78.96\\text{ u}$).',
          steps: [
            'Arithmetic mean $= (32.0 + 127.6)/2 = 159.6/2 = 79.8\\text{ u}$.',
            'Actual atomic mass of Se is $78.96\\text{ u}$ ($|\\Delta| \\approx 0.84\\text{ u}$), confirming S–Se–Te fits the triad pattern closely.',
          ],
          finalAnswerLatex: 'A_{\\text{Se, pred}} = 79.8\\text{ u}',
          takeaway: 'Remember S–Se–Te and P–As–Sb alongside Li–Na–K, Ca–Sr–Ba, and Cl–Br–I; beware the F–Cl–Br trap.',
          isQuickCore: true,
        },
      ],
      interactiveTool: 'triad-mendeleev-tester',
      traps: [
        {
          id: 't-3-1-1',
          trap: 'Assuming F, Cl, Br is a Döbereiner triad because all three are halogens.',
          correction: 'Only Cl, Br, I form the halogen triad: $(19 + 80)/2 = 49.5 \\neq 35.5$.',
        },
      ],
      rapidSummary: [
        'Döbereiner rule: middle atomic mass ≈ arithmetic mean of outer two.',
        'Could classify only a tiny fraction of elements; dismissed by contemporaries as coincidence.',
      ],
    },
    {
      id: 'mod-3-1-2',
      code: '1.2',
      title: "de Chancourtois' Telluric Helix & Newlands' Law of Octaves",
      shortTitle: 'Octaves & Helix',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A.E.B. de Chancourtois (1862) wrapped elements helically on a cylinder of circumference 16 mass units, while John Newlands (1865) observed properties repeating every eighth element like musical notes.',
      keyPoints: [
        {
          id: 'kp-3-1-2a',
          text: 'de Chancourtois’s Telluric Helix (1862): plotted elements on a cylinder tilted at $45^\\circ$ with period $16$; chemically similar elements fell vertically above one another.',
          isExtension: true,
        },
        {
          id: 'kp-3-1-2b',
          text: "Newlands' Law of Octaves (1865): when elements are arranged by increasing atomic weight, every eighth element resembles the first (e.g., $\\text{Li} \\leftrightarrow \\text{Na} \\leftrightarrow \\text{K}$; $\\text{Be} \\leftrightarrow \\text{Mg} \\leftrightarrow \\text{Ca}$).",
        },
        {
          id: 'kp-3-1-2c',
          text: 'Exact scope limit: Newlands’s octaves held ONLY up to Calcium ($Z = 20$, $A_r \\approx 40$). Beyond Ca, $3d$ transition metals distorted the 8-interval cycle.',
        },
        {
          id: 'kp-3-1-2d',
          text: 'Discovery of Noble Gases broke the 8th-interval rule everywhere: Li to Na became a 9th step once Ne (zero group) entered the table.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-1-2',
          title: 'Cutoff Element of Newlands Law',
          prompt: 'Which element marks the breakdown boundary of Newlands’ Law of Octaves, and why?',
          steps: [
            'From Li to Ca, only s- and p-block elements occur, so valence shells repeat in cycles of 8 (in the pre-noble-gas list of 7 per period).',
            'Immediately after Ca ($Z=20$), Scandium ($Z=21$) starts the $3d$ block of 10 elements, stretching Period 4 from 8 to 18.',
          ],
          finalAnswerLatex: '\\text{Valid only up to Calcium } (Z=20,\\; A_r \\approx 40\\text{ u})',
          takeaway: 'Newlands forced Co & Ni into the same slot with F/Cl/Br — highlighting why fixed 7-column octave grids failed beyond Ca.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-1-2',
          trap: 'Saying Newlands left gaps for undiscovered elements.',
          correction: 'Newlands left NO gaps and assumed only 56 elements existed; Mendeleev introduced deliberate predictive gaps.',
        },
      ],
      rapidSummary: [
        'Octaves worked only up to Ca (Z = 20) before 3d metals & noble gases broke the 7-note cycle.',
        'First recognition of periodicity led to Royal Society Davy Medal (1887) for Newlands.',
      ],
    },
    {
      id: 'mod-3-1-3',
      code: '1.3',
      title: "Lothar Meyer's Atomic Volume Curves",
      shortTitle: 'Lothar Meyer Curve',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Independently in 1869, Lothar Meyer plotted atomic volume ($\\text{atomic weight} / \\text{density}$) against atomic weight and discovered repeating wave-like peaks and troughs linking physical properties directly to family position.',
      formulas: [
        {
          id: 'f-3-1-3',
          title: 'Atomic Volume Formula',
          latex: 'V_{\\text{atomic}} = \\frac{\\text{Atomic Mass } (\\text{g mol}^{-1})}{\\text{Density in solid/condensed state } (\\text{g cm}^{-3})}',
          symbols: '$V_{\\text{atomic}}$: volume occupied by one mole of atoms',
          units: '$\\text{cm}^3\\text{ mol}^{-1}$',
          condition: 'Meyer plotted physical properties (atomic volume, boiling/melting point) vs atomic weight',
        },
      ],
      diagrams: ['lothar-meyer-curve'],
      diagramCaptions: {
        'lothar-meyer-curve':
          'Lothar Meyer curve mapping element families to geometric curve positions: peaks = alkali metals, ascending = halogens, descending = alkaline earths, troughs = transition & dense elements.',
      },
      tables: [
        {
          title: 'Position on Lothar Meyer Curve (High-Yield Memorization)',
          headers: ['Curve Region', 'Element Family', 'Examples'],
          rows: [
            { cells: ['Sharp Maxima (Peaks)', 'Alkali Metals (most electropositive)', 'Li, Na, K, Rb, Cs'] },
            { cells: ['Descending Slopes', 'Alkaline Earth Metals', 'Be, Mg, Ca, Sr, Ba'] },
            { cells: ['Ascending Slopes', 'Halogens & Electronegative Non-metals', 'F, Cl, Br, I'] },
            { cells: ['Broad Minima (Troughs)', 'Dense Metalloids & Transition Metals', 'B, C, Al, Si, Fe, Co, Ni, Ru–Pd, Os–Pt'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-3-1-3',
          trap: 'Swapping descending vs ascending curve positions for Halogens and Alkaline Earth metals.',
          correction: 'Halogens sit on the ASCENDING slope rising toward alkali peaks; Alkaline Earths sit on the DESCENDING slope dropping from alkali peaks.',
        },
      ],
      rapidSummary: [
        'Meyer focused on physical periodicity (atomic volume); Mendeleev focused on chemical periodicity (oxide & hydride stoichiometry).',
        'Peaks = Alkali metals; Ascending = Halogens; Descending = Alkaline earths; Troughs = Transition/Carbon.',
      ],
    },
    {
      id: 'mod-3-1-4',
      code: '1.4',
      title: "Mendeleev's Periodic Law & Structural Design",
      shortTitle: 'Mendeleev Table',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dmitri Mendeleev (1869) stated that physical and chemical properties of elements are periodic functions of their atomic weights, using oxide ($\\text{R}_2\\text{O}$ to $\\text{R}_2\\text{O}_7$) and hydride formulae to organize 63 elements into 8 vertical groups and horizontal series.',
      definitions: [
        {
          term: "Mendeleev's Periodic Law",
          definition:
            'The physical and chemical properties of elements are a periodic function of their **atomic weights** ($A_r$).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-3-1-4a',
          text: 'Original 1871 table contained **Groups I to VIII**, each group divided into **A** and **B** subgroups (except VIII, which held transition triads like Fe–Co–Ni, Ru–Rh–Pd, Os–Ir–Pt).',
        },
        {
          id: 'kp-3-1-4b',
          text: '**Zero Group** was added ONLY later after Ramsay discovered inert gases (He, Ne, Ar, Kr, Xe) without disturbing Mendeleev’s existing layout.',
        },
        {
          id: 'kp-3-1-4c',
          text: 'Mendeleev prioritized **chemical similarity over strict atomic-weight order** whenever the two clashed — giving the courage to swap Ar/K, Co/Ni, and Te/I.',
        },
      ],
      tables: [
        {
          title: 'Mendeleev Group Oxide & Hydride Formula Pattern',
          headers: ['Mendeleev Group', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'],
          rows: [
            { cells: ['Highest Oxide', '$\\ce{R2O}$', '$\\ce{RO}$', '$\\ce{R2O3}$', '$\\ce{RO2}$', '$\\ce{R2O5}$', '$\\ce{RO3}$', '$\\ce{R2O7}$', '$\\ce{RO4}$'], isLatexCell: [false, true, true, true, true, true, true, true, true] },
            { cells: ['Hydride', '$\\ce{RH}$', '$\\ce{RH2}$', '$\\ce{RH3}$', '$\\ce{RH4}$', '$\\ce{RH3}$', '$\\ce{RH2}$', '$\\ce{RH}$', '—'], isLatexCell: [false, true, true, true, true, true, true, true, false] },
          ],
        },
      ],
      rapidSummary: [
        'Mendeleev arranged 63 elements in 8 groups (+ Zero group later) using oxide & hydride valency.',
        'Key innovation: chemical property alignment took precedence over imperfect atomic mass values.',
      ],
    },
    {
      id: 'mod-3-1-5',
      code: '1.5',
      title: 'Mendeleev Triumphs: Eka-Predictions & Atomic Weight Corrections',
      shortTitle: 'Eka-Predictions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Rather than forcing elements into gaps left by undiscovered species, Mendeleev boldly reserved vacant spaces and predicted exact atomic weights, densities, and oxide/chloride formulae with uncanny accuracy.',
      keyPoints: [
        {
          id: 'kp-3-1-5a',
          text: 'Corrected wrong equivalent-weight assignments using $\\text{Atomic Mass} = \\text{Equivalent Weight} \\times \\text{Valency}$: Beryllium corrected from $+3$ ($13.5$) to $+2$ ($9.0$); also corrected Indium, Gold, Platinum, and Uranium.',
        },
      ],
      tables: [
        {
          title: "NCERT Classic: Mendeleev's Predicted Eka-Elements vs Discovered Elements",
          headers: ['Predicted Name', 'Discovered Element', 'Predicted Mass', 'Observed Mass', 'Oxide / Chloride Match'],
          rows: [
            { cells: ['Eka-boron', 'Scandium ($\\text{Sc}, Z=21$)', '44 u', '44.96 u', '$\\ce{Sc2O3},\\; \\ce{ScCl3}$'], isLatexCell: [false, true, false, false, true] },
            { cells: ['Eka-aluminium', 'Gallium ($\\text{Ga}, Z=31$)', '68 u', '69.72 u (m.p. 302.9 K!)', '$\\ce{Ga2O3},\\; \\ce{GaCl3}$'], isLatexCell: [false, true, false, false, true] },
            { cells: ['Eka-silicon', 'Germanium ($\\text{Ge}, Z=32$)', '72 u', '72.63 u', '$\\ce{GeO2},\\; \\ce{GeCl4}$'], isLatexCell: [false, true, false, false, true] },
            { cells: ['Eka-manganese', 'Technetium ($\\text{Tc}, Z=43$)', '~99 u', '[98] u', '$\\ce{Tc2O7}$'], isLatexCell: [false, true, false, false, true] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-1-5',
          title: 'Beryllium Atomic Weight Correction Trap',
          prompt:
            'Be has equivalent weight $4.5\\text{ u}$. Before Mendeleev, Be was thought to be trivalent (giving atomic mass $13.5\\text{ u}$ between C and N). Why did Mendeleev re-assign Be to valency 2?',
          steps: [
            'No vacant space existed between C ($12$) and N ($14$).',
            'Setting valency $= 2$ gives $4.5 \\times 2 = 9.0\\text{ u}$, placing Be cleanly between Li ($7$) and B ($11$) matching alkaline-earth $\\ce{BeO}$ properties.',
          ],
          finalAnswerLatex: 'A_{\\text{Be}} = 4.5 \\times 2 = 9.0\\text{ u} \\quad (\\text{Valency } 2,\\; \\text{Group II})',
          takeaway: 'Recall the classic corrected elements: **U, Be, In, Au, Pt** (mnemonic: *U Be In A Pit*).',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-1-5',
          trap: 'Confusing Eka-aluminium (Gallium) with Eka-silicon (Germanium).',
          correction: 'Alphabetical & periodic order: Boron → Sc (Eka-B), Aluminium → Ga (Eka-Al, liquid on warm hand m.p. 29.8 °C), Silicon → Ge (Eka-Si).',
        },
      ],
      rapidSummary: [
        'Eka-B → Sc, Eka-Al → Ga, Eka-Si → Ge, Eka-Mn → Tc proved Mendeleev’s predictive power.',
        'Valency corrections solved misplaced elements (Be, In, U, Au, Pt).',
      ],
    },
    {
      id: 'mod-3-1-6',
      code: '1.6',
      title: 'Anomalous Weight Pairs & Limitations of Mendeleev Table',
      shortTitle: 'Mendeleev Defects',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Strict ordering by atomic weight created four inverted element pairs and left isotopes, lanthanoids, hydrogen, and dissimilar subgroup pairings unexplained.',
      keyPoints: [
        {
          id: 'kp-3-1-6a',
          text: '**Four Anomalous Weight Pairs (heavier precedes lighter):** $\\ce{Ar (39.95)} \\to \\ce{K (39.10)}$, $\\ce{Co (58.93)} \\to \\ce{Ni (58.69)}$, $\\ce{Te (127.60)} \\to \\ce{I (126.90)}$, and $\\ce{Th (232.04)} \\to \\ce{Pa (231.04)}$.',
        },
        {
          id: 'kp-3-1-6b',
          text: '**Unresolved Hydrogen Position:** H resembles Group I alkali metals ($+1$, oxide $\\ce{H2O}$, cathode liberation) AND Group VII halogens ($\\ce{H2}$ gas, $\\ce{H-}$ hydride, high IE).',
        },
        {
          id: 'kp-3-1-6c',
          text: '**No Position for Isotopes:** Distinct atomic masses ($^{35}\\text{Cl}, ^{37}\\text{Cl}$ or $^1\\text{H}, ^2\\text{H}, ^3\\text{H}$) should require separate slots under an atomic-weight law, yet exhibit identical chemical properties.',
        },
        {
          id: 'kp-3-1-6d',
          text: '**Dissimilar Grouped / Similar Separated:** Reactive alkali metals (Li, Na, K) shared Group I with inert coinage metals (Cu, Ag, Au), while chemically twin Pt & Au fell in Groups VIII and IB.',
        },
        {
          id: 'kp-3-1-6e',
          text: '**No Justification for Periodicity Cause or Lanthanoids/Actinoids:** 14 rare earths could not fit individual slots in the 8-group grid.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-1-6',
          title: 'Why Isotopes Break Mendeleev’s Law',
          prompt: 'Why did Soddy’s discovery of isotopes directly contradict Mendeleev’s Periodic Law statement?',
          steps: [
            'Isotopes of the same element (e.g., $^{35}\\text{Cl}$ and $^{37}\\text{Cl}$) have different atomic weights ($35$ vs $37$), so atomic-weight periodicity predicts different slots and properties.',
            'Because both have identical proton count $Z=17$ and electron configuration, chemical properties are identical — proving $Z$, not $A_r$, governs periodicity.',
          ],
          finalAnswerLatex: '\\text{Identical } Z \\implies \\text{single slot regardless of } A_r',
          takeaway: 'Remember the four inverted pairs by weight: **Ar–K, Co–Ni, Te–I, Th–Pa**.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '4 mass inversions: Ar/K, Co/Ni, Te/I, Th/Pa — resolved only when Moseley introduced Z.',
        'Dissimilar A/B subgroups (Na vs Cu) and missing isotope/lanthanoid homes remained fatal flaws.',
      ],
    },
    {
      id: 'mod-3-1-7',
      code: '1.7',
      title: 'Historical Timeline & Comparative Scorecard',
      shortTitle: 'Genesis Synthesis',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A rapid side-by-side synthesis contrasting the chronological basis, periodicity criterion, and breaking point of every pre-modern classification attempt.',
      tables: [
        {
          title: 'Genesis of Periodic Classification — Complete Revision Matrix',
          headers: ['Scientist (Year)', 'Classification Basis', 'Major Success', 'Primary Limitation'],
          rows: [
            { cells: ['Döbereiner (1817)', 'Triad atomic mass mean', 'First link between $A_r$ & properties', 'Covered only ~3 classic triads'], isLatexCell: [false, false, true, false] },
            { cells: ['de Chancourtois (1862)', 'Helix cylinder (period 16)', 'Grouped similar elements vertically', 'Ignored; poor diagram visibility'] },
            { cells: ['Newlands (1865)', 'Octaves (period of 8)', 'Coined periodic repetition concept', 'Broke down after Ca (Z=20); no gaps'] },
            { cells: ['Lothar Meyer (1869)', 'Atomic volume curve', 'Physical curve matching alkali/halogens', 'Lacked predictive table equations'] },
            { cells: ['Mendeleev (1869)', 'Atomic weight + oxide/hydride valency', 'Gaps + Eka-Sc/Ga/Ge predictions', 'Isotopes, H position, Ar–K/Co–Ni/Te–I inversions'] },
            { cells: ['Moseley (1913)', 'Atomic number $Z$ ($\\sqrt{\\nu} \\propto Z$)', 'Fixed ALL mass inversions & isotopes', 'Requires QM for orbital subshell blocks'], isLatexCell: [false, true, false, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-1-7',
          title: 'Multi-Concept Matching Check',
          prompt:
            'Contrast Mendeleev’s fundamental periodic parameter with Lothar Meyer’s graphical curve parameter.',
          steps: [
            'Both plotted or ordered against **atomic weight** in 1869.',
            'Meyer emphasized **physical periodicity** (atomic volume $A_r/\\rho$ maxima/minima), while Mendeleev emphasized **chemical periodicity** (highest oxide & hydride stoichiometry) and bold empty-slot predictions.',
          ],
          finalAnswerLatex: '\\text{Independent variable (1869): } A_r \\longrightarrow \\text{Corrected (1913): } Z',
          takeaway: 'Every 1869 pioneer worked with atomic weight; 1913 Moseley shifted the independent axis to nuclear charge $Z$.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Pre-1913: all tables ordered by atomic weight ($A_r$). Post-1913: ordered by proton number ($Z$).',
        'Memorize Lothar Meyer peak/slope assignments, Newlands Ca cutoff, and the 4 Eka-predictions.',
      ],
    },
  ],
  masterSummary: [
    'Triads hold only for limited 3-element families; F–Cl–Br is NOT a triad.',
    'Newlands Octaves failed after Calcium (Z = 20) and broke further when noble gases arrived.',
    'Lothar Meyer peaks = Alkali metals; ascending = Halogens; descending = Alkaline earths.',
    'Mendeleev predicted Sc (Eka-B), Ga (Eka-Al), Ge (Eka-Si), Tc (Eka-Mn) and swapped Ar/K, Co/Ni, Te/I, Th/Pa.',
  ],
  revisionChecklist: [
    'Can identify valid triads vs traps using arithmetic mean.',
    'Recall Lothar Meyer curve positions without confusing ascending and descending slopes.',
    'Match Eka-boron, Eka-aluminium, Eka-silicon, and Eka-manganese to Sc, Ga, Ge, Tc.',
  ],
};
