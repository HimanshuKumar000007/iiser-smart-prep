import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_DALTON: ChemTopicData = {
  id: 'chem-ch1-topic-02',
  number: 2,
  title: "Dalton's Atomic Theory, Atoms, Molecules, Elements and Compounds",
  shortTitle: "Dalton's Theory & Entities",
  priority: 'Medium',
  estimatedMinutes: 18,
  syllabusCoverage: [
    "Dalton's historical atomic postulates",
    'Limitations, subatomic particles, isotopes, isobars, nuclear vs chemical reactions',
    'Atomic representation (A, Z, X) and simple ions',
    'Molecules of elements vs compounds & atomicity',
    'Formula units vs discrete molecules',
    'Conceptual applications & entity counting',
  ],
  overviewSummary:
    "Dalton explained classical combination laws by modeling matter as indestructible element-specific atoms rearranging in fixed whole-number ratios. Modern chemistry retains atomic rearrangement for chemical reactions while qualifying Dalton via subatomic structure, isotopes, isobars, and ionic crystal lattices.",
  modules: [
    {
      id: 'c1-t2-m1',
      code: '2.1',
      title: "Dalton's Atomic Theory — Historical Postulates",
      shortTitle: "Dalton's Postulates",
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Proposed by John Dalton (1808) in A New System of Chemical Philosophy, the atomic theory unified Conservation of Mass and Definite Proportions by treating chemical change strictly as atomic rearrangement without creating or destroying element-specific atoms.',
      keyPoints: [
        { id: 't2-m1-k1', text: '**Matter consists of atoms:** All matter is composed of extremely tiny indivisible particles called atoms.' },
        { id: 't2-m1-k2', text: '**Historical element uniformity:** All atoms of a given element were historically postulated to share identical mass and chemical properties.' },
        { id: 't2-m1-k3', text: '**Elemental distinctness:** Atoms of different elements possess distinct masses and chemical behavior.' },
        { id: 't2-m1-k4', text: '**Compound formation:** Compounds arise when atoms of different elements combine in simple fixed whole-number ratios (in ordinary stoichiometric compounds).' },
        { id: 't2-m1-k5', text: '**Rearrangement principle:** Chemical reactions neither create nor destroy atoms — they only reorganize bonding partners.' },
      ],
      traps: [
        {
          id: 't2-m1-trap1',
          trap: 'Assuming Dalton explained gaseous volume laws (Gay-Lussac volumes).',
          correction: "Dalton actually rejected Gay-Lussac's Law of Combining Volumes because he lacked Avogadro's distinction between atoms and diatomic molecules.",
        },
      ],
    },
    {
      id: 'c1-t2-m2',
      code: '2.2',
      title: 'Limitations and Modern Scientific Corrections',
      shortTitle: 'Limitations & Corrections',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Discovery of electrons, protons, and neutrons dismantled atomic indivisibility. Isotopes proved atoms of the same element can have different masses, isobars proved different elements can share the same mass number, and nuclear reactions interconvert elements.',
      keyPoints: [
        { id: 't2-m2-k1', text: '**Divisibility:** Atoms contain subatomic protons ($+1$), neutrons ($0$), and electrons ($-1$). Ordinary chemical reactions rearrange valence electrons while preserving nuclei.' },
        { id: 't2-m2-k2', text: '**Isotopes (same $Z$, different $A/n$):** Hydrogen isotopes ($^1_1\\mathrm{H}$ protium, $^2_1\\mathrm{H}$ deuterium, $^3_1\\mathrm{H}$ tritium) and Carbon isotopes ($^{12}_6\\mathrm{C}$ with $6n$ vs. $^{14}_6\\mathrm{C}$ with $8n$) show atoms of ONE element can differ in mass.' },
        { id: 't2-m2-k3', text: '**Isobars (same $A$, different $Z$):** $^{40}_{18}\\mathrm{Ar}$ ($18p, 22n$) and $^{40}_{20}\\mathrm{Ca}$ ($20p, 20n$) are distinct elements sharing identical total nucleon mass number $A=40$.' },
        { id: 't2-m2-k4', text: '**Nuclear vs. Chemical:** Ordinary chemical reactions conserve atomic identities and involve eV-scale energies; nuclear fission/fusion transmutates elements and releases MeV-scale energy via $\\Delta E = \\Delta m c^2$.' },
        { id: 't2-m2-k5', text: '**Non-stoichiometric crystals:** Certain transition-metal solids (Berthollides like wüstite $\\ce{Fe_{0.95}O}$) exhibit fractional lattice defect ratios rather than small whole integers.', isExtension: true },
      ],
      tables: [
        {
          title: 'Dalton (1808) vs. Modern Atomic Interpretation',
          headers: ['Historical Postulate', 'Modern Status & Qualification'],
          rows: [
            { cells: ['Atoms are indivisible', 'Refuted — composed of $p^+, n^0, e^-$ (though indivisible in ordinary chemistry)'] },
            { cells: ['Same element = identical mass', 'Modified — isotopes share $Z$ (chemical identity) but differ in neutrons ($^{12}\\mathrm{C}, ^{14}\\mathrm{C}$)'] },
            { cells: ['Different elements differ completely', 'Modified — isobars share mass number $A$ ($^{40}_{18}\\mathrm{Ar}, ^{40}_{20}\\mathrm{Ca}$)'] },
            { cells: ['Atoms combine in simple integer ratios', 'Holds for stoichiometric molecules (Daltonides); complex biomolecules & non-stoichiometric crystals violate small ratios'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t2-m3',
      code: '2.3',
      title: 'Concept of Atom & Nuclide Notation',
      shortTitle: 'Atom & AZX Notation',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An element’s identity is defined uniquely by its atomic number $Z$ (number of nuclear protons), never by neutron or electron count. Standard nuclear notation $^{A}_{Z}\\mathrm{X}$ encodes proton count $Z$ and nucleon mass number $A = Z + n$.',
      formulas: [
        {
          id: 't2-m3-azx',
          title: 'Nuclide Identity Relations',
          latex: String.raw`^{A}_{Z}\mathrm{X}^{q}: \quad p = Z, \quad n = A - Z, \quad e^- = Z - q`,
          symbols: String.raw`$Z$: atomic number; $A$: mass number; $q$: net ionic charge`,
          condition: String.raw`Neutral atom has $q = 0 \implies e^- = Z$`,
          commonMistake: String.raw`Adding charge $q$ to electrons for cations — a $+2$ cation has LOST 2 electrons ($Z - 2$).`,
        },
      ],
      diagrams: ['nuclear-notation-isotopes'],
      workedExamples: [
        {
          id: 't2-ex-1',
          title: 'Subatomic Count in Ions & Nuclides',
          prompt: String.raw`Determine proton, neutron, and electron counts in (a) $^{27}_{13}\\mathrm{Al}^{3+}$ and (b) $^{32}_{16}\\mathrm{S}^{2-}$.`,
          steps: [
            String.raw`For $^{27}_{13}\\mathrm{Al}^{3+}$: $Z = 13$ protons, $n = 27 - 13 = 14$ neutrons, $e^- = 13 - (+3) = 10$ electrons.`,
            String.raw`For $^{32}_{16}\\mathrm{S}^{2-}$: $Z = 16$ protons, $n = 32 - 16 = 16$ neutrons, $e^- = 16 - (-2) = 18$ electrons.`,
          ],
          finalAnswerLatex: String.raw`^{27}\mathrm{Al}^{3+}: (13p,14n,10e^-); \qquad ^{32}\mathrm{S}^{2-}: (16p,16n,18e^-)`,
          takeaway: 'Changing electrons creates ions while preserving element identity (Z stays fixed).',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t2-m4',
      code: '2.4',
      title: 'Molecules and Atomicity',
      shortTitle: 'Molecules & Atomicity',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A molecule is the smallest electrically neutral covalently bonded particle capable of independent existence. Atomicity denotes the total number of atoms within one molecule — spanning monoatomic noble gases (1) up to octatomic sulfur rings (8) and polyatomic compounds.',
      definitions: [
        {
          term: 'Atomicity',
          definition: 'Number of atoms present in a single molecule of an element or covalent compound.',
        },
      ],
      diagrams: ['atomicity-gallery'],
      tables: [
        {
          title: 'Representative Atomicity Classification',
          headers: ['Category', 'Molecules of Elements', 'Molecules of Compounds', 'Atomicity / Total Atoms'],
          rows: [
            { cells: ['Monoatomic', '$\\ce{He, Ne, Ar}$', '—', '1'] },
            { cells: ['Diatomic', '$\\ce{H2, N2, O2, Cl2}$', '$\\ce{HCl, CO}$', '2'] },
            { cells: ['Triatomic', '$\\ce{O3}$ (ozone)', '$\\ce{H2O, CO2}$', '3'] },
            { cells: ['Tetra- / Polyatomic', '$\\ce{P4}$ (4), $\\ce{S8}$ (8)', '$\\ce{NH3}$ (4), $\\ce{CH4}$ (5)', '4 to 8+'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 't2-ex-2',
          title: 'Atom Counting with Stoichiometric Coefficients & Brackets',
          prompt: String.raw`Count individual atoms and total atoms in $3\\,\\ce{Ca(NO3)2}$.`,
          steps: [
            String.raw`Per formula unit of $\ce{Ca(NO3)2}$: $1$ Ca atom + $2 \times 1 = 2$ N atoms + $2 \times 3 = 6$ O atoms = $9$ atoms per unit.`,
            String.raw`Multiply by leading coefficient $3$: $3$ Ca, $6$ N, $18$ O $\implies 3 \times 9 = 27$ total atoms.`,
          ],
          finalAnswerLatex: String.raw`3\,\ce{Ca(NO3)2} \implies 3\,\mathrm{Ca} + 6\,\mathrm{N} + 18\,\mathrm{O} = \boxed{27\text{ atoms total}}`,
          takeaway: 'Outside bracket subscript multiplies every atom inside the parentheses; leading coefficient multiplies the entire formula entity.',
        },
      ],
    },
    {
      id: 'c1-t2-m5',
      code: '2.5',
      title: 'Elements, Compounds and Ionic Formula Units',
      shortTitle: 'Formula Units vs Molecules',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A molecular formula specifies actual constituent atom counts inside a discrete molecule (e.g., $\\ce{O2, H2O, CO2}$), whereas an ionic formula unit (e.g., $\\ce{NaCl}$) gives only the simplest ion-charge ratio inside a continuous 3D crystal lattice.',
      keyPoints: [
        { id: 't2-m5-k1', text: String.raw`Formula capitalization rule: **Co** = Cobalt element ($Z=27$), whereas **CO** = Carbon Monoxide molecular compound ($1\text{ C} + 1\text{ O}$).` },
        { id: 't2-m5-k2', text: String.raw`Empirical formula gives simplest whole-number ratio of atoms ($\ce{HO}$ for $\ce{H2O2}$, $\ce{CH2O}$ for $\ce{C6H12O6}$); ionic formula units like $\ce{NaCl}$ already equal empirical ratios.` },
      ],
      diagrams: ['molecular-vs-ionic-lattice'],
      traps: [
        {
          id: 't2-m5-trap1',
          trap: String.raw`Referring to crystalline $\ce{NaCl}$ as "an $\ce{NaCl}$ molecule".`,
          correction: String.raw`Crystalline $\ce{NaCl}$ lacks discrete molecules; call $\ce{NaCl}$ one **formula unit** representing 1:1 $\ce{Na^+}$ and $\ce{Cl^-}$ ions.`,
        },
        {
          id: 't2-m5-trap2',
          trap: String.raw`Thinking $\ce{O2}$ and $\ce{O3}$ are compounds because their atomicity exceeds 1.`,
          correction: 'Molecules made strictly of identical atoms belong to pure **elements**, not compounds.',
        },
      ],
    },
    {
      id: 'c1-t2-m6',
      code: '2.6',
      title: 'IISER Conceptual Applications & Identity Explorer',
      shortTitle: 'Entity Explorer',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Test elemental vs. compound identity, isotopes vs. isobars, atomicity counting, and molecular vs. ionic particle distinctions interactively.',
      interactiveTool: 'atomic-identity-explorer',
      workedExamples: [
        {
          id: 't2-ex-3',
          title: 'Isoelectronic & Mass Comparison Trap',
          prompt: String.raw`Compare $1$ molecule of $\ce{O3}$, $1$ molecule of $\ce{CO2}$, and $1$ formula unit of $\ce{NaCl}$ by atom count and composition class.`,
          steps: [
            String.raw`$\ce{O3}$: $3$ atoms, molecule of an element (triatomic oxygen).`,
            String.raw`$\ce{CO2}$: $3$ atoms ($1\text{ C} + 2\text{ O}$), molecular compound.`,
            String.raw`$\ce{NaCl}$: $2$ ions per lattice formula unit ($1\text{ Na}^+ + 1\text{ Cl}^-$), ionic solid — NOT a neutral covalent molecule.`,
          ],
          finalAnswerLatex: String.raw`\text{Atom counts}: \ce{O3}(3) = \ce{CO2}(3) > \ce{NaCl}(2\text{ lattice ions})`,
          takeaway: String.raw`Same atomicity (3) does not imply same substance class ($\ce{O3}$ is an element, $\ce{CO2}$ is a compound).`,
        },
      ],
    },
  ],
  masterSummary: [
    "Dalton's enduring core for chemistry: reactions rearrange atoms without altering nuclear Z.",
    'Isotopes share Z (same element, e.g. ¹²C vs ¹⁴C); Isobars share A (different elements, e.g. ⁴⁰Ar vs ⁴⁰Ca).',
    'Atomicity counts atoms per molecule: monoatomic (He), diatomic (N₂, HCl), triatomic (O₃, CO₂), polyatomic (P₄, S₈, CH₄).',
    'Case sensitivity matters rigorously: Co (Cobalt element) ≠ CO (Carbon monoxide compound).',
  ],
  revisionChecklist: [
    'Can distinguish historical Dalton postulates from modern subatomic/isotopic corrections.',
    'Can compute protons, neutrons, and electrons for any $^{A}_{Z}\\mathrm{X}^q$ ion.',
    'Can separate molecules of elements (O₃, S₈) from molecular compounds (H₂O) and ionic formula units (NaCl).',
  ],
};
