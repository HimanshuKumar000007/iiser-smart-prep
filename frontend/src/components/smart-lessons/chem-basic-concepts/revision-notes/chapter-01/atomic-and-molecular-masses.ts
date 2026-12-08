import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_MASSES: ChemTopicData = {
  id: 'chem-ch1-topic-04',
  number: 4,
  title: 'Atomic and Molecular Masses',
  shortTitle: 'Atomic & Molecular Masses',
  priority: 'High',
  estimatedMinutes: 22,
  syllabusCoverage: [
    'Carbon-12 scale and unified atomic mass unit (1 u ≈ 1.66054 × 10⁻²⁷ kg)',
    'Atomic mass (u) vs. relative atomic mass vs. single-atom mass (g/kg) vs. molar mass (g/mol)',
    'Rounded examination atomic mass reference table (17 elements)',
    'Weighted-average atomic mass & reverse isotopic abundance calculations',
    'Molecular mass vs. relative molecular mass',
    'Ionic formula mass with nested brackets and hydrate water parsing',
  ],
  overviewSummary:
    'The Carbon-12 scale anchors atomic and molecular masses through the unified atomic mass unit ($1\\,\\mathrm{u} = 1.66054 \\times 10^{-27}\\,\\mathrm{kg}$). Naturally occurring elements carry weighted-average atomic masses over stable isotopes, while covalent species use molecular mass and extended ionic crystals use formula mass.',
  modules: [
    {
      id: 'c1-t4-m1',
      code: '4.1',
      title: 'Atomic Mass Unit ($\\mathrm{u}$) and Scale Distinctions',
      shortTitle: 'Carbon-12 & Unified u',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Since 1961, IUPAC anchors atomic masses to Carbon-12 ($^{12}\mathrm{C}$ assigned exact mass $12\,\mathrm{u}$). One unified atomic mass unit ($1\,\mathrm{u}$ or Dalton) equals exactly one-twelfth the mass of a single neutral unbound $^{12}\mathrm{C}$ atom: $1\,\mathrm{u} \approx 1.66054 \times 10^{-27}\,\mathrm{kg}$.`,
      definitions: [
        {
          term: 'Unified Atomic Mass Unit ($1\\,\\mathrm{u}$)',
          symbol: String.raw`1\,\mathrm{u} = \frac{1}{12} m\bigl(^{12}\mathrm{C}\text{ atom}\bigr)`,
          definition: String.raw`Microscopic mass unit equal to $1.66054 \times 10^{-27}\,\mathrm{kg} = 1.66054 \times 10^{-24}\,\mathrm{g} \approx 1/N_A\text{ grams}$.`,
        },
        {
          term: 'Relative Atomic Mass ($A_r$)',
          symbol: String.raw`A_r = \frac{m_{\text{atom}}}{1\,\mathrm{u}}`,
          definition: String.raw`Pure **dimensionless** ratio comparing average mass of atoms of an element to $1/12$th the mass of a $^{12}\mathrm{C}$ atom.`,
        },
      ],
      formulas: [
        {
          id: 't4-m1-u-kg',
          title: 'Unified Atomic Mass Conversion',
          latex: String.raw`1\,\mathrm{u} \approx 1.66054 \times 10^{-27}\,\mathrm{kg} = 1.66054 \times 10^{-24}\,\mathrm{g} \approx \frac{1\,\mathrm{g}}{N_A}`,
          meaning: 'Bridges single-atom Dalton scale ($\\mathrm{u}$) to macroscopic laboratory SI grams/kilograms.',
        },
      ],
      diagrams: ['carbon12-amu-scale'],
      tables: [
        {
          title: 'Four Distinct Mass Quantities — Never Confuse Their Units!',
          headers: ['Quantity', 'Physical Meaning', 'Unit', 'Carbon-12 Example'],
          rows: [
            { cells: ['Relative Atomic Mass ($A_r$)', 'Dimensionless mass ratio relative to $1\\,\\mathrm{u}$', 'Dimensionless', '$12$ (no units)'] },
            { cells: ['Atomic Mass', 'Mass of 1 atom in Daltons', '$\\mathrm{u}$ (or Da / amu)', '$12\\,\\mathrm{u}$'] },
            { cells: ['Single Atom Mass (SI)', 'Physical mass of 1 individual atom', '$\\mathrm{g}$ or $\\mathrm{kg}$', '$1.9926 \\times 10^{-23}\\,\\mathrm{g}$'] },
            { cells: ['Molar Mass ($M$)', 'Mass of $1\\,\\mathrm{mol}$ ($N_A$) of atoms', '$\\mathrm{g\\,mol^{-1}}$', '$12\\,\\mathrm{g\\,mol^{-1}}$'] },
          ],
        },
      ],
      traps: [
        {
          id: 't4-m1-trap1',
          trap: String.raw`Saying "$16\text{ g}$ is the mass of one oxygen atom" instead of "$16\text{ u}$".`,
          correction: String.raw`$16\text{ u}$ ($2.66 \times 10^{-23}\text{ g}$) is the mass of **one** O atom; $16\text{ g}$ is the mass of **$1$ mole ($6.022 \times 10^{23}$) O atoms**!`,
        },
      ],
    },
    {
      id: 'c1-t4-m2',
      code: '4.2',
      title: 'Atomic Mass & Rounded Exam Reference Table',
      shortTitle: 'Exam Atomic Masses',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Examination stoichiometry uses standard rounded atomic masses for high-frequency elements. Cl (35.5 u) and Cu (63.5 u) retain half-integer values due to natural isotopic mixtures.',
      tables: [
        {
          title: 'Standard Rounded Exam-Use Atomic Masses (u)',
          caption: 'Note: These are standard rounded values for examination numericals (Zn is also tabulated as 65.4 u in high-precision IUPAC tables).',
          headers: ['Element', 'Exam Mass (u)', 'Element', 'Exam Mass (u)', 'Element', 'Exam Mass (u)'],
          rows: [
            { cells: ['H (Hydrogen)', '1', 'Na (Sodium)', '23', 'K (Potassium)', '39'] },
            { cells: ['C (Carbon)', '12', 'Mg (Magnesium)', '24', 'Ca (Calcium)', '40'] },
            { cells: ['N (Nitrogen)', '14', 'Al (Aluminium)', '27', 'Fe (Iron)', '56'] },
            { cells: ['O (Oxygen)', '16', 'P (Phosphorus)', '31', 'Cu (Copper)', '63.5'] },
            { cells: ['S (Sulfur)', '32', 'Cl (Chlorine)', '35.5', 'Zn (Zinc)', '65'] },
            { cells: ['Br (Bromine)', '80', 'Ag (Silver)', '108', '—', '—'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t4-m3',
      code: '4.3',
      title: 'Average Atomic Mass and Isotopic Abundance',
      shortTitle: 'Isotopic Abundance',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Because elements exist as natural mixtures of isotopes, the tabulated atomic mass is an abundance-weighted mean: $\bar{A} = \sum_i m_i f_i$, where fractional abundances $f_i = (\%_i)/100$ strictly satisfy $\sum f_i = 1$.`,
      formulas: [
        {
          id: 't4-m3-weighted-avg',
          title: 'Weighted-Average Atomic Mass',
          latex: String.raw`\bar{A} = \sum_{i} f_i \, m_i = \frac{\sum_{i} (\%_i) \, m_i}{100}`,
          symbols: String.raw`$f_i$: fractional abundance; $\%_i$: percentage abundance; $m_i$: isotopic mass ($\mathrm{u}$)`,
          condition: String.raw`$\sum f_i = 1 \iff \sum \%_i = 100\%$`,
          commonMistake: String.raw`Computing simple arithmetic mean $(35+37)/2 = 36$ when abundances are unequal ($75\%$ vs. $25\%$).`,
        },
      ],
      derivations: [
        {
          id: 't4-m3-der',
          title: 'Two-Isotope Inverse Abundance Formula',
          steps: [
            String.raw`Let fraction of isotope 1 ($m_1$) be $x$, so fraction of isotope 2 ($m_2$) is $1 - x$.`,
            String.raw`Weighted average: $\bar{A} = x m_1 + (1 - x) m_2 = m_2 + x(m_1 - m_2)$.`,
          ],
          conclusionLatex: String.raw`x = \frac{\bar{A} - m_2}{m_1 - m_2}, \qquad \%_1 = 100x`,
        },
      ],
      interactiveTool: 'isotopic-abundance-calculator',
      workedExamples: [
        {
          id: 't4-ex-1',
          title: 'Chlorine Natural Isotopic Average',
          prompt: String.raw`Natural chlorine comprises $75\%$ $^{35}\mathrm{Cl}$ (mass $35\,\mathrm{u}$) and $25\%$ $^{37}\mathrm{Cl}$ (mass $37\,\mathrm{u}$). Calculate its average atomic mass.`,
          steps: [
            String.raw`Convert % to fractions: $f_1 = 0.75$, $f_2 = 0.25$ (sum $= 1.00$).`,
            String.raw`$\bar{A} = 35(0.75) + 37(0.25) = 26.25 + 9.25$.`,
          ],
          finalAnswerLatex: String.raw`\bar{A}(\ce{Cl}) = \boxed{35.5\,\mathrm{u}}`,
          takeaway: String.raw`Notice the average lies 3× closer to 35 than to 37 because $^{35}\mathrm{Cl}$ is 3× as abundant.`,
          isQuickCore: true,
        },
        {
          id: 't4-ex-2',
          title: 'Reverse Problem: Finding Boron Isotopic Abundances',
          prompt: String.raw`Boron ($A_{\text{avg}} = 10.8\,\mathrm{u}$) consists of $^{10}\mathrm{B}$ ($10\,\mathrm{u}$) and $^{11}\mathrm{B}$ ($11\,\mathrm{u}$). Find the percentage abundance of each isotope.`,
          steps: [
            String.raw`Let $^{10}\mathrm{B}$ have fraction $x$, so $^{11}\mathrm{B}$ has fraction $1 - x$.`,
            String.raw`$10x + 11(1 - x) = 10.8 \implies 11 - x = 10.8 \implies x = 0.20$.`,
          ],
          finalAnswerLatex: String.raw`^{10}\mathrm{B} = \boxed{20\%}, \qquad ^{11}\mathrm{B} = \boxed{80\%}`,
          takeaway: 'Two-isotope mixture percentages follow a rapid alligation (lever-rule) shortcut: distance ratio equals inverse mass difference.',
        },
      ],
    },
    {
      id: 'c1-t4-m4',
      code: '4.4',
      title: 'Molecular Mass and Relative Molecular Mass',
      shortTitle: 'Molecular Mass',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Molecular mass is the sum of atomic masses (in $\\mathrm{u}$) of all atoms constituent in one discrete molecule. Relative molecular mass ($M_r$) carries the exact same numerical value but is a dimensionless ratio.',
      formulas: [
        {
          id: 't4-m4-molmass',
          title: 'Molecular Mass Additive Rule',
          latex: String.raw`M_{\text{molecule}} = \sum_{j} n_j A_j \quad (\mathrm{u})`,
          symbols: String.raw`$n_j$: subscript of element $j$; $A_j$: atomic mass in $\mathrm{u}$`,
        },
      ],
      workedExamples: [
        {
          id: 't4-ex-3',
          title: 'Six Benchmark Molecular Masses',
          prompt: 'Verify the molecular masses of H₂O, CO₂, NH₃, CH₄, H₂SO₄, and Glucose (C₆H₁₂O₆).',
          steps: [
            String.raw`$\ce{H2O}$: $2(1) + 16 = 18\,\mathrm{u}$. $\quad \ce{CO2}$: $12 + 2(16) = 44\,\mathrm{u}$.`,
            String.raw`$\ce{NH3}$: $14 + 3(1) = 17\,\mathrm{u}$. $\quad \ce{CH4}$: $12 + 4(1) = 16\,\mathrm{u}$.`,
            String.raw`$\ce{H2SO4}$: $2(1) + 32 + 4(16) = 98\,\mathrm{u}$. $\quad \ce{C6H12O6}$: $6(12) + 12(1) + 6(16) = 180\,\mathrm{u}$.`,
          ],
          finalAnswerLatex: String.raw`18,\; 44,\; 17,\; 16,\; 98,\; 180\;\mathrm{u}`,
          takeaway: 'Memorize 18 (H₂O), 44 (CO₂), 98 (H₂SO₄), and 180 (glucose) for instant speed in mole problems.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t4-m5',
      code: '4.5',
      title: 'Formula Mass for Ionic & Lattice Compounds',
      shortTitle: 'Formula Mass',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ionic compounds form continuous 3D lattices rather than isolated covalent molecules; therefore, we compute their **formula mass** over the empirical formula unit. Multipliers outside brackets scale every subscript inside.',
      interactiveTool: 'formula-mass-calculator',
      workedExamples: [
        {
          id: 't4-ex-4',
          title: 'Formula Masses with Brackets (NaCl, CaCO₃, Na₂CO₃, Al₂(SO₄)₃)',
          prompt: String.raw`Compute formula masses of $\ce{NaCl}$, $\ce{CaCO3}$, $\ce{Na2CO3}$, and $\ce{Al2(SO4)3}$.`,
          steps: [
            String.raw`$\ce{NaCl}$: $23 + 35.5 = 58.5\,\mathrm{u}$.`,
            String.raw`$\ce{CaCO3}$: $40 + 12 + 3(16) = 100\,\mathrm{u}$.`,
            String.raw`$\ce{Na2CO3}$: $2(23) + 12 + 3(16) = 106\,\mathrm{u}$.`,
            String.raw`$\ce{Al2(SO4)3}$: $2(27) + 3 \times [32 + 4(16)] = 54 + 3(96) = 54 + 288 = 342\,\mathrm{u}$.`,
          ],
          finalAnswerLatex: String.raw`58.5\,\mathrm{u},\; 100\,\mathrm{u},\; 106\,\mathrm{u},\; \boxed{342\,\mathrm{u}}`,
          takeaway: 'Treat polyatomic sulfate (96 u), carbonate (60 u), nitrate (62 u), and hydroxide (17 u) as single blocks to cut arithmetic errors in half!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't4-m5-trap1',
          trap: 'Multiplying only oxygen inside $\\ce{Al2(SO4)3}$ by $3$ while forgetting sulfur.',
          correction: 'The subscript $3$ outside parentheses multiplies EVERY atom inside: $3\\text{ S}$ atoms and $3 \\times 4 = 12\\text{ O}$ atoms.',
        },
      ],
    },
    {
      id: 'c1-t4-m6',
      code: '4.6',
      title: 'Advanced IISER Mass & Hydrate Calculations',
      shortTitle: 'IISER Mass Problems',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Solve hydrated crystal formula masses, unknown metal atomic masses from oxide/chloride formula units, and weighted-average isotope problems with three isotopes.',
      workedExamples: [
        {
          id: 't4-ex-5',
          title: 'Hydrated Salt Formula Mass (Blue Vitriol)',
          prompt: String.raw`Calculate formula mass of hydrated copper(II) sulfate $\ce{CuSO4.5H2O}$ ($\mathrm{Cu}=63.5,\,\mathrm{S}=32,\,\mathrm{O}=16,\,\mathrm{H}=1$).`,
          steps: [
            String.raw`Anhydrous $\ce{CuSO4}$ mass $= 63.5 + 32 + 4(16) = 159.5\,\mathrm{u}$.`,
            String.raw`$5$ water molecules contribute $5 \times 18 = 90\,\mathrm{u}$.`,
            String.raw`Total formula mass $= 159.5 + 90$.`,
          ],
          finalAnswerLatex: String.raw`\text{Formula mass}(\ce{CuSO4.5H2O}) = \boxed{249.5\,\mathrm{u}}`,
          takeaway: 'Dot notation in hydrates means stoichiometric ADDITION ($+5\\times 18$), NEVER multiplication!',
          isExtension: true,
        },
        {
          id: 't4-ex-6',
          title: 'Reverse Atomic Mass of Unknown Element M',
          prompt: String.raw`An oxide of metal $M$ has formula $M_2\mathrm{O}_3$ and formula mass $102\,\mathrm{u}$. Identify the atomic mass and element $M$.`,
          steps: [
            String.raw`Set up algebraic formula mass: $2 A_M + 3(16) = 102$.`,
            String.raw`$2 A_M + 48 = 102 \implies 2 A_M = 54 \implies A_M = 27\,\mathrm{u}$ (Aluminium).`,
          ],
          finalAnswerLatex: String.raw`A_M = \boxed{27\,\mathrm{u}}\; (\ce{Al2O3})`,
          takeaway: 'Set unknown atomic mass $A_M$ as linear variable and subtract known ligand masses.',
        },
      ],
    },
  ],
  masterSummary: [
    String.raw`$1\,\mathrm{u} = \frac{1}{12}m(^{12}\mathrm{C}) \approx 1.66054 \times 10^{-27}\,\mathrm{kg}$.`,
    String.raw`Average atomic mass $\bar{A} = \sum (\text{fraction} \times m_i)$ with fractions summing strictly to $1$.`,
    String.raw`Relative mass ($A_r, M_r$) is dimensionless; entity mass is in $\mathrm{u}$; molar mass $M$ is in $\mathrm{g\,mol^{-1}}$.`,
    String.raw`Block shortcuts: $\ce{H2O}=18$, $\ce{CO2}=44$, $\ce{H2SO4}=98$, $\ce{CaCO3}=100$, $\ce{Na2CO3}=106$, $\ce{C6H12O6}=180$, $\ce{Al2(SO4)3}=342$.`,
  ],
  revisionChecklist: [
    'Can distinguish $u$, dimensionless $A_r$, single-atom mass in grams, and molar mass in g/mol.',
    'Can solve forward and reverse 2-isotope abundance problems accurately.',
    String.raw`Can parse nested parentheses $\ce{Al2(SO4)3}$ and middle-dot hydrates $\ce{CuSO4.5H2O}$ without error.`,
  ],
};
