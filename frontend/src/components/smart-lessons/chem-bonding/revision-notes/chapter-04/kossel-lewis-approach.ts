import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_KOSSEL_LEWIS: ChemTopicData = {
  id: 'ch4-topic-01',
  number: 1,
  title: 'Kössel–Lewis Approach to Chemical Bonding',
  shortTitle: 'Kössel–Lewis & Octet',
  priority: 'High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '6 Modules (1.1–1.6)',
  syllabusCoverage: [
    'Kössel electrovalency vs Lewis electron-pair covalency',
    'Lewis symbols, step-by-step octet structures & formal charge formula',
    'Resonance structures, hybrid bond order & resonance energy',
    'Octet exceptions: incomplete octet, expanded valence, odd-electron radicals, Xe/Kr compounds',
  ],
  overviewSummary:
    'Establishes electron-transfer electrovalency and electron-pair covalency, formal-charge selection among candidate Lewis diagrams, delocalized resonance hybrids, and every NCERT/IAT exception to the Octet Rule.',
  modules: [
    {
      id: 'mod-4-1-1',
      code: '1.1',
      title: 'Kössel–Lewis Approach, Octet Rule & Electrovalency vs Covalency',
      shortTitle: 'Octet Foundation',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Atoms achieve stable noble-gas octet ($ns^2 np^6$, or $1s^2$ duplet for H/Li/He) either by **electron transfer** (Kössel ionic bonding) or **mutual electron sharing** (Lewis covalent bonding).',
      definitions: [
        {
          term: 'Octet Rule (Kössel–Lewis, 1916)',
          definition:
            'Atoms combine either by transferring valence electrons or sharing electron pairs in order to attain a valence shell of **8 electrons** (2 electrons for Hydrogen).',
        },
        {
          term: 'Electrovalency vs Covalency',
          definition:
            'Electrovalency equals unit charges gained/lost on the ion ($\\ce{Ca^2+}: 2$, $\\ce{Cl-}: 1$); covalency equals electron pairs shared by an atom.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-4-1-1a',
          text: '**Kössel Postulates:** Highly electronegative halogens (Grp 17) and highly electropositive alkali metals (Grp 1) are separated by noble gases (Grp 18) $\\implies$ electron transfer stabilizes ions via electrostatic Coulombic attraction.',
        },
        {
          id: 'kp-4-1-1b',
          text: '**Lewis Symbols:** Dots around an element symbol denote ONLY valence electrons (Group valence $= G$ for Grps 1–2, $G-10$ for Grps 13–18); the **group valence** equals either dots or $8 - \\text{dots}$.',
        },
      ],
      rapidSummary: [
        'Lewis dots show valence electrons only; core shells are chemically inert.',
        'Electron transfer builds ionic salts; mutual pair sharing builds covalent molecules.',
      ],
    },
    {
      id: 'mod-4-1-2',
      code: '1.2',
      title: 'Lewis Structures, Coordinate Bonds & Formal Charge Formula',
      shortTitle: 'Formal Charge',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Drawing the correct Lewis skeleton prioritizes keeping formal charges nearest zero while matching net ion charge ($Q = \\sum FC$), treating dative (coordinate) bonds identically once formed.',
      formulas: [
        {
          id: 'f-4-1-2',
          title: 'Formal Charge & Total Valence Electron Count',
          latex: 'FC = V - L - \\frac{B}{2}, \\qquad N_{\\text{val}} = \\sum V_i - q_{\\text{net}}',
          symbols: '$V$: free valence $e^-$; $L$: non-bonding (lone) $e^-$; $B$: total shared bonding $e^-$',
          units: 'elementary charge units ($e$)',
          condition: 'Between resonance candidates, the lowest-$|FC|$ structure (negative $FC$ on highest EN atom) dominates stability',
        },
      ],
      interactiveTool: 'formal-charge-octet-checker',
      workedExamples: [
        {
          id: 'ex-4-1-2',
          title: 'Computing Formal Charges in Ozone ($\\ce{O3}$) & Carbonate ($\\ce{CO3^2-}$)',
          prompt:
            'Calculate the formal charges on each oxygen atom in $\\ce{O=O-O}$ (ozone) and verify $\\sum FC = 0$.',
          steps: [
            'Central oxygen ($=\\overset{+}{\\text{O}}-$): 1 lone pair ($L=2$) + 3 bonds ($B=6$) $\\implies FC = 6 - 2 - 6/2 = +1$.',
            'Double-bonded terminal oxygen ($=\\text{O}$): 2 lone pairs ($L=4$) + 2 bonds ($B=4$) $\\implies FC = 6 - 4 - 4/2 = 0$.',
            'Single-bonded terminal oxygen ($-\\text{O}^-$): 3 lone pairs ($L=6$) + 1 bond ($B=2$) $\\implies FC = 6 - 6 - 2/2 = -1$. Sum $= +1 + 0 - 1 = 0$.',
          ],
          finalAnswerLatex: 'FC(\\text{central}) = +1,\\; FC(=\\text{O}) = 0,\\; FC(-\\text{O}) = -1',
          takeaway: 'Formal charge is bookkeeping assuming 50–50 covalent sharing — NEVER confuse it with actual oxidation state (all O atoms in $\\ce{O3}$ don’t have $+1/-1$ real charges evenly!).',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-1-2',
          trap: 'Writing 5 bonds on Nitrogen (e.g., pentavalent N with 10 electrons in $\\ce{HNO3}$ or $\\ce{N2O5}$).',
          correction: 'Period 2 Nitrogen has ONLY 4 orbitals ($2s, 2p$); max covalency is **4**. Draw N with 4 bonds ($FC = +1$) and one $\\text{N}^+–\\text{O}^-$ dative link!',
        },
      ],
      rapidSummary: [
        'FC = V − nonbonding e⁻ − (bonding e⁻ / 2). Sum of all FCs equals net molecular charge.',
        'Coordinate bonds (donor lone pair → empty acceptor) become indistinguishable from ordinary covalent bonds once formed (e.g. NH₄⁺).',
      ],
    },
    {
      id: 'mod-4-1-3',
      code: '1.3',
      title: 'Resonance Structures, Bond Order Averaging & Resonance Energy',
      shortTitle: 'Resonance',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whenever a single Lewis formula fails to explain equal experimental bond lengths (as in $\\ce{O3}$, $\\ce{CO3^2-}$, $\\ce{NO3-}$, $\\ce{C6H6}$), true electron distribution is a **resonance hybrid** lower in energy than every canonical form.',
      diagrams: ['lewis-resonance-carbonate'],
      interactiveTool: 'lewis-resonance-explorer',
      formulas: [
        {
          id: 'f-4-1-3',
          title: 'Resonance Bond Order & Resonance Energy',
          latex: '\\text{BO}_{\\text{avg}} = \\frac{\\text{Total bonds shared across equivalent links}}{\\text{Number of sigma links}}, \\qquad E_{\\text{res}} = E_{\\text{most stable canonical}} - E_{\\text{hybrid}} > 0',
          symbols: 'Canonical forms must share identical nuclear positions and equal numbers of paired/unpaired $e^-$',
          units: 'dimensionless BO; $E_{\\text{res}}$ in $\\text{kJ mol}^{-1}$',
          condition: 'Equivalent contributors yield identical experimental bond lengths (intermediate between single and double)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-1-3',
          title: 'Bond Order Ordering Across $\\ce{ClO-}, \\ce{ClO2-}, \\ce{ClO3-}, \\ce{ClO4-}$ & Oxoanions',
          prompt:
            'Compare the Cl–O bond order and bond length order in $\\ce{ClO4-}$, $\\ce{ClO3-}$, $\\ce{SO4^2-}$, and $\\ce{CO3^2-}$.',
          steps: [
            'In $\\ce{ClO4-}$: 3 $\\pi$ bonds + 4 $\\sigma$ bonds across 4 links $\\implies BO = 7/4 = 1.75$.',
            'In $\\ce{ClO3-}$: 2 $\\pi$ + 3 $\\sigma$ across 3 links $\\implies BO = 5/3 = 1.67$.',
            'In $\\ce{SO4^2-}$: $6/4 = 1.50$; in $\\ce{CO3^2-}$ / $\\ce{NO3-}$: $4/3 = 1.33$. Higher $BO \\implies$ shorter, stronger bond!',
          ],
          finalAnswerLatex: '\\text{BO}: \\ce{ClO4-}(1.75) > \\ce{ClO3-}(1.67) > \\ce{SO4^2-}(1.50) > \\ce{CO3^2-}(1.33)',
          takeaway: 'Resonance contributors are imaginary mental drawings — there is NO rapid tautomer flipping between forms!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-1-3',
          trap: 'Moving a Hydrogen atom between resonance forms (confusing tautomerism with resonance).',
          correction: 'Canonical structures differ ONLY in $\\pi$/lone-pair electron placement; **all atomic nuclei remain fixed**!',
        },
      ],
      rapidSummary: [
        'Equivalent contributors delocalize charge and make all equivalent bonds identical in length & energy.',
        'More equivalent zero/low-FC resonance structures = higher resonance stabilization.',
      ],
    },
    {
      id: 'mod-4-1-4',
      code: '1.4',
      title: 'Incomplete Octet (Electron-Deficient) Compounds',
      shortTitle: 'Incomplete Octet',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Central atoms with fewer than 4 valence electrons (Li, Be, B, Al) remain with $< 8$ valence electrons in neutral monomeric covalent halides/hydrides, making them potent **Lewis acids**.',
      keyPoints: [
        {
          id: 'kp-4-1-4a',
          text: '**Classic Electron-Deficient Species:** $\\ce{LiCl}$ ($2e^-$ covalent character), $\\ce{BeH2 / BeCl2}$ ($4e^-$ around Be), $\\ce{BH3 / BF3 / BCl3 / AlCl3}$ ($6e^-$ around B/Al).',
        },
        {
          id: 'kp-4-1-4b',
          text: '**Octet Completion Strategies:** (1) Adduct formation ($\\text{H}_3\\text{N}:\\to\\text{BF}_3$, $\\text{F}^- + \\text{BF}_3 \\to \\text{BF}_4^-$); (2) Halogen/H bridging dimerization ($\\ce{Al2Cl6}$, $\\ce{B2H6}$ banana bonds, solid polymeric $(\\ce{BeCl2})_n$); (3) Intramolecular $p\\pi\\text{–}p\\pi$ back-bonding in $\\ce{BF3}$!',
        },
      ],
      rapidSummary: [
        'Incomplete octet atoms (4e⁻ Be, 6e⁻ B/Al) act as strong Lewis acids (electron pair acceptors).',
        'Lewis acidity anomaly: BF₃ < BCl₃ < BBr₃ < BI₃ because F→B pπ–pπ back-bonding stabilizes BF₃!',
      ],
    },
    {
      id: 'mod-4-1-5',
      code: '1.5',
      title: 'Expanded Valence (Hypervalent) Species',
      shortTitle: 'Expanded Octet',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Period 3 and heavier main-group elements frequently hold 10, 12, or 14 valence electrons around the central atom in textbook Lewis diagrams ($\\ce{PF5}, \\ce{SF6}, \\ce{H2SO4}, \\ce{IF7}$).',
      tables: [
        {
          title: 'NCERT Expanded-Octet Examples & Period 2 Contrasts',
          headers: ['Species', 'Central Valence $e^-$', 'Exists?', 'Period 2 Analogue Contrast'],
          rows: [
            { cells: ['$\\ce{PF5} / \\ce{PCl5}$', '10 $e^-$ (5 bonds)', 'Yes', '$\\ce{NCl5}$ / $\\ce{NF5}$ **DO NOT EXIST** (max 4 orbitals)'], isLatexCell: [true, true, false, false] },
            { cells: ['$\\ce{SF6}$', '12 $e^-$ (6 bonds)', 'Yes', '$\\ce{OF6}$ **DOES NOT EXIST** (O limited to 4; only $\\ce{OF2}$)'], isLatexCell: [true, true, false, false] },
            { cells: ['$\\ce{H2SO4}$', '12 $e^-$ (2 S=O, 2 S–OH)', 'Yes', 'Zero formal charges in 6-bond Lewis drawing'], isLatexCell: [true, true, false, false] },
            { cells: ['$\\ce{IF7}$', '14 $e^-$ (7 bonds)', 'Yes', '$\\ce{FCl7}$ impossible'], isLatexCell: [true, true, false, false] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-4-1-5a',
          text: '**Modern Quantum Note (IISER IAT Extension):** Rather than invoking high-energy $3d$ promotion in $\\ce{SF6}$, modern calculations show hypervalency stabilizes via ionic charge separation + three-centre four-electron ($3c\\text{–}4e$) MO delocalization.',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Expanded octet (> 8 e⁻) occurs ONLY in Period 3+ atoms (P, S, Cl, Br, I, Xe) — never C, N, O, F.',
        'Always verify OF₂ vs SF₆, NCl₅ vs PCl₅, and BF₄⁻ vs AlF₆³⁻.',
      ],
    },
    {
      id: 'mod-4-1-6',
      code: '1.6',
      title: 'Odd-Electron Radicals & Noble-Gas Compounds Exception',
      shortTitle: 'Radicals & Xe',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Molecules with an odd total valence electron count cannot pair every electron in an octet, while heavy noble gases (Kr, Xe) violate the assumption that filled $np^6$ shells are totally inert.',
      keyPoints: [
        {
          id: 'kp-4-1-6a',
          text: '**Classic Odd-Electron Species (All Paramagnetic!):** $\\ce{NO}$ ($11\\text{ val } e^-$), $\\ce{NO2}$ ($17\\text{ val } e^-$ — dimerizes to diamagnetic $\\ce{N2O4}$!), $\\ce{ClO2}$ ($19\\text{ val } e^-$), $\\ce{O2-}$ ($13\\text{ val } e^-$), $\\ce{CH3^.}$ radical ($7\\text{ val } e^-$).',
        },
        {
          id: 'kp-4-1-6b',
          text: '**Noble Gas Reactivity:** Xenon reacts directly with high-EN $\\text{F}$ and $\\text{O}$ to form isolable compounds ($\\ce{XeF2, XeF4, XeF6, XeOF4, XeO3}$) because Xe $IE_1$ ($1170\\text{ kJ/mol}$) closely matches $\\text{O}_2$ ($1175\\text{ kJ/mol}$!).',
        },
        {
          id: 'kp-4-1-6c',
          text: '**Other Octet Rule Shortfalls:** Does NOT explain molecular shapes (angles), relative stability/energies, or paramagnetism of $\\ce{O2}$.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-1-6',
          title: 'Spotting Odd-Electron Paramagnetic Molecules',
          prompt: 'Which among $\\ce{NO, NO2, CO, SO2, ClO2}$ have odd total valence electrons?',
          steps: [
            '$\\ce{NO}: 5 + 6 = 11\\; e^-$ (odd); $\\ce{NO2}: 5 + 12 = 17\\; e^-$ (odd); $\\ce{ClO2}: 7 + 12 = 19\\; e^-$ (odd).',
            '$\\ce{CO}: 4 + 6 = 10\\; e^-$ (even); $\\ce{SO2}: 6 + 12 = 18\\; e^-$ (even).',
          ],
          finalAnswerLatex: '\\ce{NO}\\;(11e^-),\\quad \\ce{NO2}\\;(17e^-),\\quad \\ce{ClO2}\\;(19e^-)',
          takeaway: 'Any species with an ODD electron count is automatically **paramagnetic** (at least 1 unpaired electron)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Odd-electron species (NO, NO₂, ClO₂) cannot achieve complete pairing → inherently paramagnetic.',
        'Xe compounds (XeF₂, XeF₄, XeF₆, XeO₃) disprove absolute octet inertness.',
      ],
    },
  ],
  masterSummary: [
    'FC = V − L − B/2; best Lewis structure minimizes |FC| and places negative charge on highest EN.',
    'Resonance lowers energy below individual canonical drawings and equalizes symmetric bond lengths.',
    'Octet rule fails cleanly in 3 regimes: incomplete (BeCl₂, BF₃), odd-electron (NO, NO₂, ClO₂), and expanded (PF₅, SF₆, XeF₄).',
  ],
  revisionChecklist: [
    'Count total valence electrons cleanly including ion charges and determine formal charges on every atom.',
    'Predict fractional bond orders for O₃ (1.5), CO₃²⁻/NO₃⁻ (1.33), SO₄²⁻ (1.5), ClO₄⁻ (1.75), C₆H₆ (1.5).',
    'Classify any molecule instantly as complete, electron-deficient, odd-electron, or expanded valence.',
  ],
};
