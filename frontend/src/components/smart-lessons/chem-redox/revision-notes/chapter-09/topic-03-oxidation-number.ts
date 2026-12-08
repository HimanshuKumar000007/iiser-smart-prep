import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_OXIDATION_NUMBER: ChemTopicData = {
  id: 'ch9-topic-03',
  number: 3,
  title: 'Oxidation Number: Rules, Structural Exceptions & Stock Notation',
  shortTitle: 'Oxidation Number Rules',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '6 Modules (3.1–3.6)',
  syllabusCoverage: [
    'Definition of Oxidation Number & Priority Assignment Ladder (F, Group 1/2, H, O, Charge Sum)',
    'Critical Oxygen Exceptions: Peroxides (−1), Superoxides (−½), Ozonides (−⅓), OF₂ (+2) & O₂F₂ (+1)',
    'Hydrogen Hydride Rule (−1) vs Covalency Charge-Splitting & Zero Neutral-Ligand Cases (CO in [Ni(CO)₄])',
    'Fractional / Mixed-Valence Oxide Averages: Fe₃O₄ (+2, +3) & Mn₃O₄ / Pb₃O₄',
    'Mandatory Structural Peroxo/Chain Exceptions: CrO₅ (+6), H₂SO₅ (+6), H₂S₂O₈ (+6), S₄O₆²⁻ (+5, 0) & CaOCl₂ (+1, −1)',
    'IUPAC Stock Notation Naming & Oxidation State Limits Across s/p/d Blocks',
  ],
  overviewSummary:
    'Provides ironclad rules for oxidation numbers, demystifies peroxide/superoxide/fluoride overrides, prevents impossible formal states (+10 Cr or +8 S) using Lewis peroxide/disulfide topology, and masters IUPAC Stock naming.',
  modules: [
    {
      id: 'mod-9-3-1',
      code: '3.1',
      title: 'The Priority Rules Ladder & Electronegativity Splitting Principle',
      shortTitle: 'Priority Assignment Rules',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Oxidation Number (ON)** represents the **hypothetical formal charge** on an atom if ALL heteronuclear bonds ($A-B$) were cleaved completely toward the **more electronegative atom** ($\\text{homonuclear } A-A \\text{ bonds split } 0$); follow the **strict priority ladder** whenever rules collide!',
      diagrams: ['oxidation-number-priority-ladder'],
      interactiveTool: 'oxidation-number-solver-lab',
      rapidSummary: [
        'Hierarchy: Uncombined Element (0) = F (−1 strictly) > Group 1 (+1) / Group 2 (+2) / Al (+3) > H (+1 nonmetals, −1 metal hydrides) > O (−2 normal) > Σ nᵢ xᵢ = Q.',
        'Valency stays UNSIGNED and integral, whereas Oxidation Number carries +/− sign and can be zero or fractional!',
      ],
    },
    {
      id: 'mod-9-3-2',
      code: '3.2',
      title: 'Classic Oxygen, Hydrogen & Halogen Exception Catalogue',
      shortTitle: 'O, H & Halogen Exceptions',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Group 1/2/F priority OVERRIDES normal oxygen $-2$ and hydrogen $+1$: forming **peroxides ($-1$)**, **superoxides ($-1/2$)**, **oxyfluorides ($+2$ in $\\ce{OF2}$, $+1$ in $\\ce{O2F2}$)**, and **active metal hydrides ($-1$ in $\\ce{NaH, LiAlH4, CaH2}$)**!',
      tables: [
        {
          title: 'High-Frequency Oxygen & Hydrogen Oxidation Number Exceptions',
          headers: ['Species', 'Target', 'Exact ON', 'Override Reason'],
          rows: [
            { cells: ['$\\ce{H2O2, Na2O2, BaO2}$', '$\\text{O}$', '**$-1$**', 'Peroxide $\\text{O}-\\text{O}$ bond (Na $+1$ / H $+1$ overrides O!)'] },
            { cells: ['$\\ce{KO2, RbO2, CsO2}$', '$\\text{O}$', '**$-1/2$**', 'Superoxide $\\ce{O2-}$ ion pairs with fixed Group 1 $+1$ metal!'] },
            { cells: ['$\\ce{KO3}$ ($\\ce{O3-}$)', '$\\text{O}$', '**$-1/3$**', 'Ozonide anion shares $-1$ equally over 3 oxygen atoms'] },
            { cells: ['$\\ce{OF2}$  |  $\\ce{O2F2}$', '$\\text{O}$', '**$+2$  |  $+1$**', 'Fluorine ($EN=4.0$) strictly **$-1$**, forcing O positive!'] },
            { cells: ['$\\ce{NaH, CaH2, LiAlH4, NaBH4}$', '$\\text{H}$', '**$-1$**', 'Active Group 1/2 ($+1/+2$) / Al, B less electronegative than H!'] },
            { cells: ['$\\ce{[Ni(CO)4], [Fe(CO)5]}$', '$\\text{Ni / Fe}$', '**$0$**', 'Neutral carbon monoxide ligand ($\\ce{CO}=0$) leaves metal zero!'] },
          ],
        },
      ],
      rapidSummary: [
        'Fluorine is ALWAYS −1 in EVERY compound (NEVER positive — F is the single highest EN element!).',
        'Remember Metal Carbonyls [Ni(CO)₄], [Fe(CO)₅], [Cr(CO)₆] hold neutral metal at 0 oxidation state!',
      ],
    },
    {
      id: 'mod-9-3-3',
      code: '3.3',
      title: 'Fractional & Mixed-Valence Averages ($\\ce{Fe3O4, Mn3O4, C3O2, Br3O8}$)',
      shortTitle: 'Fractional & Average ON',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A fractional formula average like **$+8/3$ in $\\ce{Fe3O4}$** does NOT mean fractional electrons exist on one iron atom — it signals **mixed-valence crystal sites ($\\ce{FeO \\cdot Fe2O3}$: one $\\text{Fe}^{2+}$ and two $\\text{Fe}^{3+}$)** or asymmetric carbon chains like **$\\ce{C3O2}$ ($\\text{O}=\\text{C}=\\text{C}=\\text{C}=\\text{O}$: $+2, 0, +2$)**!',
      keyPoints: [
        {
          id: 'kp-9-3-3a',
          text: '**Two More Classic Fractional Averages:** Carbon suboxide **$\\ce{C3O2}$** averages $+4/3$ across sites $(+2,\\;0,\\;+2)$; tribromooctaoxide **$\\ce{Br3O8}$** averages $+16/3$ across terminal $(+6)$ and central $(+4)$ Br atoms: $(6 + 4 + 6)/3 = +16/3$!',
        },
      ],
      rapidSummary: [
        'Fe₃O₄ = Fe(II)O·Fe(III)₂O₃ → individual Fe sites are +2 and +3, average = +8/3.',
        'Mn₃O₄ & Pb₃O₄ behave analogously (+2, +4 or +2, +3 averages), NEVER physically fractional charges!',
      ],
    },
    {
      id: 'mod-9-3-4',
      code: '3.4',
      title: 'Structural Peroxo & Chain Traps ($\\ce{CrO5, H2SO5, H2S2O8, S4O6^{2-}, CaOCl2}$)',
      shortTitle: 'Structural Bond Exceptions',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whenever blind algebraic $\\text{O}=-2$ gives an oxidation state **exceeding the atom’s Group Maximum valence electrons** (e.g. $+10$ on Group 6 $\\ce{Cr}$, $+8$ on Group 16 $\\ce{S}$), the molecule hides **$-\\text{O}-\\text{O}-$ peroxide bonds ($-1$ each)** or **homonuclear $A-A$ chains ($0$)**!',
      diagrams: ['structural-peroxide-exceptions'],
      workedExamples: [
        {
          id: 'ex-9-3-4',
          title: 'Resolving Impossible $+10$ in $\\ce{CrO5}$ (Butterfly) & Average $+2.5$ in $\\ce{S4O6^{2-}}$',
          prompt:
            'Find the exact oxidation state(s) of (a) $\\text{Cr}$ in $\\ce{CrO5}$ and (b) every individual $\\text{S}$ atom in tetrathionate $\\ce{S4O6^{2-}}$ and bleaching powder $\\ce{CaOCl2}$.',
          steps: [
            '(a) Naïve $\\text{Cr} + 5(-2) = 0 \\implies +10$ exceeds Cr’s $6$ valence electrons! Butterfly structure has **ONE double-oxo ($-2$)** + **TWO peroxo rings ($4\\times(-1) = -4$)** $\\implies x + (-2) + 4(-1) = 0 \\implies \\mathbf{\\text{Cr} = +6}$!',
            '(b) In $\\ce{O3S-S-S-SO3^{2-}}$, two inner bridging sulfur atoms connect ONLY to other S atoms (**ON $= \\mathbf{0}$**), while each outer S bonds to 3 oxygens (**ON $= \\mathbf{+5}$**): site distribution is **$(+5,\\;0,\\;0,\\;+5)$**, average $+10/4 = +2.5$!',
            '(c) Bleaching powder is ionic salt $\\ce{Ca^{2+}(OCl^-)(Cl^-)}$: hypochlorite Cl has **$\\mathbf{+1}$** and chloride Cl has **$\\mathbf{-1}$** (formula average $0$)!',
          ],
          finalAnswerLatex: '\\ce{CrO5}: +6 \\; | \\; \\ce{S4O6^{2-}}: (+5, 0, 0, +5) \\; | \\; \\ce{CaOCl2}: (+1, -1)',
          takeaway: 'Identically: **Caro’s Acid ($\\ce{H2SO5}$) has $1$ peroxo link ($\\text{S}=+6$)**, **Marshall’s Acid ($\\ce{H2S2O8}$) has $1$ peroxo bridge ($\\text{S}=+6$)**, and **$\\ce{NH4NO3}$ holds $\\text{N} = -3\\;(\\ce{NH4+})$ and $+5\\;(\\ce{NO3-})$**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Impossible Group-exceeding state → Check for Peroxo (−O−O−) bridges FIRST: CrO₅ (+6), H₂SO₅ (+6), H₂S₂O₈ (+6), K₃CrO₈ (+5!).',
        'S₂O₃²⁻ (thiosulfate) has +5 central S and −1 terminal S (average +2); Ca(OCl)Cl has +1 & −1 Cl!',
      ],
    },
    {
      id: 'mod-9-3-5',
      code: '3.5',
      title: 'Carbon Oxidation Numbers in Organic Functional Groups (Bond-Cleavage Rule)',
      shortTitle: 'Organic Carbon ON',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Each $\\text{C}-\\text{H}$ bond gives Carbon **$-1$**, each $\\text{C}-\\text{C}$ gives **$0$**, and each $\\text{C}-\\text{O}/\\text{N}/\\text{X}$ gives **$+1$** — showing instantly why methane ($-4$) oxidizes progressively through methanol ($-2$), formaldehyde ($0$), formic acid ($+2$), up to $\\ce{CO2}$ ($+4$)!',
      rapidSummary: [
        'Check organic redox quickly: Ethane C (−3) → Ethene (−2) → Ethyne (−1); Methanol C (−2) → CH₂O (0) → HCOOH (+2) → CO₂ (+4).',
      ],
    },
    {
      id: 'mod-9-3-6',
      code: '3.6',
      title: 'IUPAC Stock Notation ($\\text{Roman Numerals}$) & Maximum Oxidation State Caps',
      shortTitle: 'Stock Notation',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alfred Stock’s notation writes metallic/central oxidation numbers in Roman numerals inside parentheses directly following the element symbol: **$\\ce{FeO} = \\text{Fe(II)O}$, $\\ce{Fe2O3} = \\text{Fe}_2\\text{(III)O}_3$, $\\ce{HAuCl4} = \\text{HAu(III)Cl}_4$, and $\\ce{SnCl4} = \\text{Sn(IV)Cl}_4$**.',
      keyPoints: [
        {
          id: 'kp-9-3-6a',
          text: '**Why Oxidation State Never Exceeds Group Max:** An element can NEVER formally lose more outer valence electrons than it holds — capping $\\text{S} \\le +6$, $\\text{N/P} \\le +5$, $\\text{Cl} \\le +7$, $\\text{Cr} \\le +6$, $\\text{Mn} \\le +7$, and $\\text{Ru/Os} \\le +8$ ($\\ce{OsO4}$)!',
        },
      ],
      rapidSummary: [
        'Cu₂O → Cu₂(I)O; CuO → Cu(II)O; MnO₂ → Mn(IV)O₂; SnCl₂ → Sn(II)Cl₂; K₂Cr₂O₇ → K₂Cr₂(VI)O₇.',
      ],
    },
  ],
  masterSummary: [
    'Priority ladder: F (−1 strictly) > Group 1/2 (+1/+2) > H (+1, −1 hydrides) > O (−2, −1 peroxide, −½ superoxide, +2 OF₂).',
    'Never exceed valence Group max! Peroxide bonds explain CrO₅ (+6), H₂SO₅ (+6), H₂S₂O₈ (+6); mixed sites explain Fe₃O₄, S₄O₆²⁻, CaOCl₂, NH₄NO₃.',
    'Stock notation tags Roman numeral oxidation states directly in compound formulas.',
  ],
  revisionChecklist: [
    'Assign exact oxidation numbers in OF₂, O₂F₂, KO₂, NaH, Fe₃O₄, CrO₅, H₂SO₅, H₂S₂O₈, S₄O₆²⁻, and CaOCl₂ cleanly.',
    'Spot whenever a naïve calculation breaks Group maximum oxidation state and draw peroxide/S−S chains.',
  ],
};
