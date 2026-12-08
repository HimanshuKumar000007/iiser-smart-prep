import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_BLOCKS: ChemTopicData = {
  id: 'ch3-topic-04',
  number: 4,
  title: 'Electronic Configurations & Types of Elements: s-, p-, d-, f- Blocks',
  shortTitle: 's, p, d, f Blocks',
  priority: 'High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '7 Modules (4.1–4.7)',
  syllabusCoverage: [
    's-block elements: Alkali & Alkaline Earth general properties & covalent exceptions',
    'p-block elements: Representative diversity, nonmetals, metalloids & inert gases',
    'd-block elements vs IUPAC definition of Transition Elements (Zn, Cd, Hg exclusion)',
    'Characteristic d-block properties: variable states, colour, paramagnetism, catalysis',
    'f-block elements: Lanthanoids & Actinoids comparison + transuranic series',
    'Representative, Noble, Inner-transition, Bridge & Typical element taxonomy',
    'Metallic vs Non-metallic & Metalloid transitions across blocks',
  ],
  overviewSummary:
    'Categorizes all 118 elements by the differentiating orbital block (s, p, d, f), contrasting bulk metallic/non-metallic reactivity, transition-metal definitions, inner-transition redox trends, and transuranic boundaries.',
  modules: [
    {
      id: 'mod-3-4-1',
      code: '4.1',
      title: 's-Block Elements (Groups 1 & 2)',
      shortTitle: 's-Block Metals',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Group 1 (alkali metals, $ns^1$) and Group 2 (alkaline earth metals, $ns^2$) house highly electropositive reactive metals whose low ionization enthalpies give clean $+1$ and $+2$ cations.',
      keyPoints: [
        {
          id: 'kp-3-4-1a',
          text: 'All s-block elements (excluding H and He) are soft metals with low melting/boiling points, low electronegativity, and predominantly **ionic** compounds.',
        },
        {
          id: 'kp-3-4-1b',
          text: '**Two Key Covalent Exceptions in s-block:** Lithium compounds ($\\ce{LiCl}$, $\\ce{LiBr}$) and nearly all Beryllium compounds ($\\ce{BeCl2}$, $\\ce{BeO}$, $\\ce{BeH2}$) are appreciably covalent due to extreme charge density $q/r$ (Fajan’s rule).',
        },
        {
          id: 'kp-3-4-1c',
          text: '**Characteristic Flame Colours:** Thermal excitation produces visible flames for all except **Be and Mg**, whose valence $s$ electrons are too tightly held ($IE$ too high) for Bunsen-flame excitation.',
        },
      ],
      interactiveTool: 'spdf-block-explorer',
      traps: [
        {
          id: 't-3-4-1',
          trap: 'Saying ALL alkali and alkaline earth metals show flame tests in a Bunsen burner.',
          correction: 'Be and Mg give NO flame colour in an ordinary Bunsen flame because their ionization/excitation energies exceed flame thermal energy.',
        },
      ],
      rapidSummary: [
        'Group 1 (ns¹) → +1 state; Group 2 (ns²) → +2 state; zero metallic bond strength makes them soft.',
        'Never found free in nature because reactivity increases rapidly down both groups.',
      ],
    },
    {
      id: 'mod-3-4-2',
      code: '4.2',
      title: 'p-Block Elements (Groups 13–18)',
      shortTitle: 'p-Block Diversity',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Spanning Groups 13–18 ($ns^2\\, np^{1–6}$), the $p$-block is the ONLY block containing metals, metalloids, reactive non-metals, and noble gases together within a single block.',
      keyPoints: [
        {
          id: 'kp-3-4-2a',
          text: 'Contains both the most reactive non-metals (Halogens Grp 17, Chalcogens Grp 16) with highly negative $\\Delta_{eg}H$ AND inert Noble Gases (Grp 18) with positive $\\Delta_{eg}H$.',
        },
        {
          id: 'kp-3-4-2b',
          text: 'Non-metallic character increases moving left → right across a period (toward Group 17) and decreases moving down any p-block group (e.g., Group 14 shifts non-metal C → metalloids Si, Ge → metals Sn, Pb).',
        },
        {
          id: 'kp-3-4-2c',
          text: '**Group 18 Helium Note:** Placed at the top of Group 18 chemically despite having $1s^2$ rather than $ns^2\\, np^6$.',
        },
      ],
      rapidSummary: [
        's- + p-block elements together (excluding Group 18 in some texts) form Representative / Main-Group elements.',
        'Form primarily covalent compounds among themselves and ionic salts with s-block metals.',
      ],
    },
    {
      id: 'mod-3-4-3',
      code: '4.3',
      title: 'd-Block Elements vs Transition Metal Criteria',
      shortTitle: 'd-Block & Zn Trap',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Group 3–12 elements with outermost $(n-1)d^{1–10}\\, ns^{0–2}$ form the $d$-block, acting as the electropositive-to-electronegative bridge between $s$- and $p$-blocks.',
      definitions: [
        {
          term: 'Transition Element (Strict IUPAC/NCERT Definition)',
          definition:
            'An element whose atom has an **incompletely filled $d$-subshell** in its ground state OR in any one of its **common oxidation states**.',
        },
      ],
      tables: [
        {
          title: 'Why Cu/Ag/Au Are Transition Metals While Zn/Cd/Hg Are NOT',
          headers: ['Element', 'Ground State', 'Common Ion Config', 'd-Block?', 'Transition Element?'],
          rows: [
            { cells: ['Copper (Cu, 29)', '$3d^{10}\\, 4s^1$ (full $d$)', '$\\ce{Cu^2+}: 3d^9$ (incomplete!)', 'Yes (Grp 11)', '**Yes** (via $+2$ state)'], isLatexCell: [false, true, true, false, false] },
            { cells: ['Silver (Ag, 47)', '$4d^{10}\\, 5s^1$', '$\\ce{Ag^2+}: 4d^9$', 'Yes (Grp 11)', '**Yes**'], isLatexCell: [false, true, true, false, false] },
            { cells: ['Zinc (Zn, 30)', '$3d^{10}\\, 4s^2$', '$\\ce{Zn^2+}: 3d^{10}$ (full!)', 'Yes (Grp 12)', '**NO** (pseudo-transition)'], isLatexCell: [false, true, true, false, false] },
            { cells: ['Cadmium / Mercury', '$nd^{10}\\, (n+1)s^2$', '$\\ce{Cd^2+}, \\ce{Hg^2+}: d^{10}$ (full!)', 'Yes (Grp 12)', '**NO** (soft/low m.p.)'], isLatexCell: [false, true, true, false, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-4-3',
          title: 'Applying IUPAC Transition Element Criteria',
          prompt:
            'Evaluate the statement: "All transition elements are d-block elements, and all d-block elements are transition elements."',
          steps: [
            'First half ("All transition elements are d-block") is **TRUE** (incomplete $d$ character puts them in Groups 3–11/12).',
            'Second half is **FALSE**: Group 12 (**Zn, Cd, Hg, Cn**) belong to the d-block yet possess filled $d^{10}$ shells in both ground and stable oxidation states (even $\\ce{Hg2^2+}$ retains $(5d^{10})^2$ with $6s\\text{–}6s$ sigma bond!).',
          ],
          finalAnswerLatex: '\\text{Transition} \\subsetneq \\text{d-Block} \\quad (\\text{Zn, Cd, Hg excluded})',
          takeaway: 'Every IAT exam tests Cu/Ag/Au (**YES, transition** via $M^{2+}/M^{3+}$) vs Zn/Cd/Hg (**d-block, NOT transition**).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Four d-block series: 3d (Sc–Zn), 4d (Y–Cd), 5d (La, Hf–Hg), 6d (Ac, Rf–Cn).',
        'Zn, Cd, Hg are d-block elements without characteristic coloured ions or variable d-vacancy.',
      ],
    },
    {
      id: 'mod-3-4-4',
      code: '4.4',
      title: 'Characteristic Properties of d-Block Elements',
      shortTitle: 'd-Block Traits',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Comparable energies of $(n-1)d$ and $ns$ orbitals allow multiple valence electrons to participate in bonding, producing rich coordination chemistry, colour, magnetism, and catalysis.',
      keyPoints: [
        {
          id: 'kp-3-4-4a',
          text: '**Variable Oxidation States:** Highest in middle of series (e.g., Mn reaches $+7$ in $\\ce{MnO4-}$, Os & Ru reach $+8$ in $\\ce{OsO4, RuO4}$).',
        },
        {
          id: 'kp-3-4-4b',
          text: '**Coloured Ions & Complexes:** Partially filled $d$-orbitals split in crystal fields permitting visible $d\\text{–}d$ electronic transitions ($\\ce{Cu^2+}$ blue, $\\ce{Fe^2+}$ pale green; whereas $d^0$ $\\ce{Sc^3+/Ti^4+}$ and $d^{10}$ $\\ce{Zn^2+}$ are colourless!).',
        },
        {
          id: 'kp-3-4-4c',
          text: '**Paramagnetism:** Unpaired $d$-electrons yield spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ (max $5.92\\text{ BM}$ for $d^5$ $\\ce{Mn^2+/Fe^3+}$).',
        },
        {
          id: 'kp-3-4-4d',
          text: '**Catalysis, Alloys & Interstitial Compounds:** Variable oxidation states + surface adsorption make Fe, Ni, Pt, Pd, $\\ce{V2O5}$ top industrial catalysts.',
        },
      ],
      rapidSummary: [
        'Colourless vs Coloured shortcut: d⁰ and d¹⁰ ions lack d–d transitions (generally colourless in aqua form).',
        'Close radii + metallic bonding yield high tensile strength and interstitial carbides/nitrides.',
      ],
    },
    {
      id: 'mod-3-4-5',
      code: '4.5',
      title: 'f-Block (Inner-Transition) & Transuranic Elements',
      shortTitle: 'f-Block & Transuranics',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In $f$-block elements, three outermost shells $(n-2), (n-1), n$ may remain incomplete as the differentiating electron enters deep anti-penultimate $(n-2)f$ orbitals.',
      tables: [
        {
          title: 'Lanthanoids vs Actinoids Comparison',
          headers: ['Feature', 'Lanthanoids (4f, Z = 58–71)', 'Actinoids (5f, Z = 90–103)'],
          rows: [
            { cells: ['Anchor Element', 'Lanthanum ($\\text{La}, Z=57$)', 'Actinium ($\\text{Ac}, Z=89$)'], isLatexCell: [false, true, true] },
            { cells: ['Oxidation States', 'Dominant $+3$; rare $+2$ ($\\text{Eu}^{2+}, \\text{Yb}^{2+}$) & $+4$ ($\\text{Ce}^{4+}$)', 'Wide $+3, +4, +5, +6, +7$ (small $5f\\text{–}6d\\text{–}7s$ gap)'] },
            { cells: ['Shielding & Binding', 'Deep $4f$ tight, high complex shielding poor', '$5f$ more extended/less shielded → greater complexation'] },
            { cells: ['Radioactivity', 'All non-radioactive EXCEPT **Promethium (Pm, 61)**', '**ALL radioactive**; $Z \\ge 93$ (**Np–Og**) are **transuranic**'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-4-5',
          title: 'Counting Only Radioactive Lanthanoid & Transuranic Start',
          prompt:
            'Name (a) the only radioactive lanthanoid in Period 6, and (b) the first transuranic element.',
          steps: [
            '(a) All naturally abundant lanthanoids are stable except **Promethium (Pm, Z = 61)**, synthesized artificially.',
            '(b) Elements occurring beyond Uranium ($Z = 92$) are called **transuranic elements**; the first is **Neptunium (Np, Z = 93)**.',
          ],
          finalAnswerLatex: '(a)\\; \\text{Pm } (Z=61), \\qquad (b)\\; \\text{Np } (Z=93)',
          takeaway: 'Transuranic ($Z \\ge 93$) includes late actinoids (93–103) AND all superheavy 6d/7p elements (104–118).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'All f-block members sit chemically within Group 3 (Period 6 & 7) and are silvery-reactive metals.',
        'Pm (61) is radioactive; ALL actinoids (89–103) are radioactive.',
      ],
    },
    {
      id: 'mod-3-4-6',
      code: '4.6',
      title: 'Classification Taxonomy & Interactive 118-Element Lookup',
      shortTitle: '118-Element Map',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Beyond $s/p/d/f$ blocks, exams also ask Bohr’s 4-tier shell-completion classification (Inert, Representative, Transition, Inner-Transition) and special terms like Bridge and Typical elements.',
      keyPoints: [
        {
          id: 'kp-3-4-6a',
          text: '**Bohr Classification by Incomplete Shells:** (1) **Inert Gases** (all shells complete); (2) **Representative** (only outermost shell incomplete: $s$- + $p$-block excl. Grp 18); (3) **Transition** (outermost two shells $n$ & $n-1$ incomplete); (4) **Inner-Transition** (outermost three shells $n, n-1, n-2$ incomplete).',
        },
        {
          id: 'kp-3-4-6b',
          text: '**Typical Elements (Period 3):** Na, Mg, Al, Si, P, S, Cl summarize properties of their respective groups (Period 2 elements show small-size anomalies).',
        },
      ],
      interactiveTool: 'interactive-118-table-probe',
      rapidSummary: [
        'Bohr completeness count: Representative = 1 outer incomplete shell, d = 2 incomplete, f = 3 incomplete.',
        'Period 3 typical elements best represent main-group trends free from Period 2 size anomalies.',
      ],
    },
    {
      id: 'mod-3-4-7',
      code: '4.7',
      title: 'Periodic Distribution of Metallic & Non-Metallic Character',
      shortTitle: 'Metal/Nonmetal Trends',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Tendency to lose electrons (electropositivity / metallic character) peaks at the bottom-left (**Cs / Fr**), while tendency to attract electrons (non-metallic character) peaks at the top-right (**F**).',
      keyPoints: [
        {
          id: 'kp-3-4-7a',
          text: '**Bottom-Left Maximum Electropositive Metal:** Caesium (Cs, non-radioactive max) / Francium (Fr, radioactive). **Top-Right Maximum Electronegative Non-metal:** Fluorine (F).',
        },
        {
          id: 'kp-3-4-7b',
          text: '**Metalloid Boundary:** Shifting diagonally from B → Si → Ge/As → Sb/Te → At cleanly separates metallic blocks ($s, d, f$, heavy $p$) from non-metallic upper-right $p$-block.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-4-7',
          title: 'Ranking Mixed Elements by Metallic Character',
          prompt: 'Arrange B, Al, Mg, K in decreasing order of metallic character (NCERT Exercise Classic).',
          steps: [
            'K (Period 4, Grp 1) has the lowest ionization energy → most metallic.',
            'Mg (Period 3, Grp 2) sits left of Al (Period 3, Grp 13) → Mg > Al.',
            'Al lies below B in Group 13 → Al > B (boron is a metalloid/borderline nonmetal).',
          ],
          finalAnswerLatex: '\\text{K} > \\text{Mg} > \\text{Al} > \\text{B}',
          takeaway: 'Combine left-to-right decrease and top-to-bottom increase simultaneously on every comparison.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Metallic character increases left ← right-to-left and top ↓ bottom.',
        'All s-, d-, f-block metals except H & He are metals; only p-block spans all three classes.',
      ],
    },
  ],
  masterSummary: [
    'All s-block (excl. H, He), d-block, and f-block elements are metals; p-block spans metals, metalloids, nonmetals & noble gases.',
    'Zn, Cd, Hg, Cn are d-block yet NOT transition elements (filled d¹⁰ in ground and ionic states).',
    'Lanthanoids favour +3 (Pm 61 radioactive); Actinoids show wide states and are ALL radioactive (Z ≥ 93 transuranic).',
  ],
  revisionChecklist: [
    'State immediately why Cu is a transition metal while Zn is not.',
    'Identify how many shells are incomplete in Representative (1), Transition (2), and Inner-transition (3) classes.',
    'Rank any 4 elements cleanly in metallic vs non-metallic character.',
  ],
};
